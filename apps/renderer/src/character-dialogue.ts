import {
  CHAT_LIMITS,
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
  bind(source: string, project: string, persona?: string) {
    if (source === this.source) return;
    this.source = source;
    if (project === this.project) {
      if (persona !== undefined) this.profile.persona = persona || defaultChatProfile().persona;
      this.cancel();
      return;
    }
    this.project = project;
    this.models = [];
    this.profile = defaultChatProfile();
    if (project) {
      try {
        const stored: unknown = JSON.parse(
          this.storage.getItem('character-profile/' + project) ?? 'null',
        );
        if (validProfile(stored)) this.profile = stored;
      } catch {
        /* Storage is optional in a temporary studio session. */
      }
    }
    if (persona) this.profile.persona = persona;
    this.disconnect();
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
  async say() {
    const greeting = !this.connected;
    const message = greeting ? null : this.draft.trim();
    if (!validProfile(this.profile) || (!greeting && !message)) return;
    const reply = await this.request((id) =>
      this.api.reply(this.source, id, this.profile, this.history, message),
    );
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
        this.storage.setItem('character-profile/' + this.project, JSON.stringify(this.profile));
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
