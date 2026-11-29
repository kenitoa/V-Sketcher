import {
  CHAT_LIMITS,
  DEFAULT_PERSONA,
  defaultChatProfile,
  validProfile,
  speakingDuration,
  speakingMotion,
  type CharacterChatAPI,
  type CharacterReply,
  type ChatLine,
  type ChatResult,
} from '../../../packages/execution/character-chat';

export class CharacterDialogue {
  profile = defaultChatProfile();
  history: ChatLine[] = [];
  models: string[] = [];
  connected = false;
  error = '';
  draft = '';
  pending = '';
  private project = '';
  private source = '';
  private savedPersona = '';
  private speech: { reply: CharacterReply; start: number; pages: string[] } | null = null;
  private listeners = new Set<() => void>();
  constructor(
    private api: CharacterChatAPI,
    private storage: Pick<Storage, 'getItem' | 'setItem'>,
  ) {}
  subscribe = (fn: () => void) => {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  };
  notify() {
    for (const fn of this.listeners) fn();
  }
  bind(source: string, project: string, persona?: string, identityChanged = false) {
    if (source === this.source) {
      if (!identityChanged && (persona ?? '') === this.savedPersona) return;
      const savingDraft = this.pending && this.personaChanged && persona === this.profile.persona.trim();
      this.useSavedPersona(persona ?? '');
      if (identityChanged || !savingDraft) this.disconnect();
      return;
    }
    this.source = source;
    if (project === this.project) {
      if (identityChanged || (persona ?? '') !== this.savedPersona) {
        this.useSavedPersona(persona ?? '');
        this.disconnect();
        return;
      }
      this.cancel();
      return;
    }
    this.project = project;
    this.models = [];
    this.profile = defaultChatProfile();
    this.useSavedPersona(persona ?? '');
    if (project) {
      try {
        const stored: unknown = JSON.parse(
          this.storage.getItem('character-profile/' + project) ?? 'null',
        );
        if (stored && typeof stored === 'object') {
          const preferences = { ...stored, persona: this.profile.persona };
          if (validProfile(preferences)) this.profile = preferences;
          // Offer an old machine-only persona for migration when the file has none.
          if (persona === undefined && validProfile(stored) && stored.persona)
            this.profile.persona = stored.persona;
        }
      } catch {
        /* Storage is optional in a temporary studio session. */
      }
    }
    this.disconnect();
  }
  useSavedPersona(persona: string) {
    this.savedPersona = persona;
    this.profile.persona = persona || DEFAULT_PERSONA;
  }
  get personaChanged(): boolean {
    return (this.profile.persona.trim() || DEFAULT_PERSONA) !== (this.savedPersona || DEFAULT_PERSONA);
  }
  private abortRequest() {
    if (this.pending) this.api.cancel(this.pending);
    this.pending = '';
  }
  cancel() {
    this.abortRequest();
    this.notify();
  }
  disconnect() {
    this.abortRequest();
    this.connected = false;
    this.history = [];
    this.draft = '';
    this.error = '';
    this.speech = null;
    this.notify();
  }
  private async request<T>(run: (id: string) => Promise<ChatResult<T>>): Promise<T | null> {
    if (!this.source || this.pending) return null;
    const id = crypto.randomUUID();
    this.pending = id;
    this.error = '';
    this.notify();
    try {
      const result = await run(id);
      if (id !== this.pending) return null;
      if (result.ok) return result.value;
      this.error = result.error;
    } catch {
      if (id === this.pending) this.error = 'connection';
    } finally {
      if (id === this.pending) {
        this.pending = '';
        this.notify();
      }
    }
    return null;
  }
  async findModels() {
    const values = await this.request((id) => this.api.models(this.source, id, this.profile.port));
    if (!values) return;
    this.models = values;
    if (!values.length) this.error = 'empty';
    else if (!values.includes(this.profile.model)) this.profile.model = values[0]!;
    this.notify();
  }
  async say(savePersona?: (source: string, previous: string, value: string) => Promise<boolean>) {
    const greeting = !this.connected;
    const message = greeting ? null : this.draft.trim();
    if (!validProfile(this.profile) || (!greeting && !message)) return;
    const reply = await this.request(async (id) => {
      if (greeting && this.personaChanged) {
        const value = this.profile.persona.trim();
        if (!savePersona || !(await savePersona(this.source, this.savedPersona, value)))
          return { ok: false, error: 'save' } as const;
        if (id !== this.pending) return { ok: false, error: 'cancelled' } as const;
        this.useSavedPersona(value);
      }
      return this.api.reply(this.source, id, this.profile, this.history, message);
    });
    if (!reply) return;
    if (message) this.history.push({ role: 'user', content: message });
    this.history.push({ role: 'assistant', content: reply.text });
    this.history = this.history.slice(-CHAT_LIMITS.turns * 2);
    this.connected = true;
    this.draft = '';
    const pages = reply.text.match(/[\s\S]{1,46}/gu) ?? [reply.text];
    this.speech = { reply, start: performance.now(), pages };
    if (greeting) {
      try {
        const { model, port } = this.profile;
        this.storage.setItem('character-profile/' + this.project, JSON.stringify({ model, port }));
      } catch {
        /* The conversation can still proceed without saved preferences. */
      }
    }
    this.notify();
  }
  caption(now: number): string {
    const speech = this.speech;
    if (!speech) return '';
    const fraction = (now - speech.start) / speakingDuration(speech.reply.text);
    if (fraction >= 1) {
      this.speech = null;
      return '';
    }
    return speech.pages[Math.max(0, Math.floor(fraction * speech.pages.length))] ?? '';
  }
  motion(now: number, key: 'mouth' | 'head_roll'): number | undefined {
    const s = this.speech;
    if (!s || now - s.start >= speakingDuration(s.reply.text)) return undefined;
    return speakingMotion(s.reply, now - s.start, key);
  }
}
