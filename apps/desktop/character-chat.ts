import {
  CHAT_LIMITS,
  parseReply,
  validModel,
  validProfile,
  type CharacterReply,
  type ChatLine,
  type ChatProfile,
  type ChatResult,
} from '../../packages/execution/character-chat';

// Bound the response as it arrives, including chunked responses without a Content-Length.
async function readJson(response: Response): Promise<unknown> {
  if (!response.body) throw Error('response');
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let size = 0,
    text = '';
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 64 * 1024) throw Error('response');
      text += decoder.decode(value, { stream: true });
    }
    return JSON.parse(text + decoder.decode());
  } finally {
    await reader.cancel().catch(() => {});
  }
}

export class LocalCharacterModel {
  private pending: { id: string; controller: AbortController } | undefined;
  constructor(private characterName: (source: string) => string | null) {}
  cancel(id?: string): void {
    if (this.pending && (id === undefined || this.pending.id === id)) {
      this.pending.controller.abort();
      this.pending = undefined;
    }
  }
  private async call<T>(
    source: string,
    id: string,
    port: number,
    path: string,
    body: unknown,
    decode: (data: unknown) => T | null,
  ): Promise<ChatResult<T>> {
    if (
      typeof source !== 'string' ||
      !this.characterName(source) ||
      typeof id !== 'string' ||
      !/^[a-f0-9-]{36}$/.test(id) ||
      !Number.isInteger(port) ||
      port < 1 ||
      port > 65535 ||
      this.pending
    )
      return { ok: false, error: 'cancelled' };
    const controller = new AbortController();
    this.pending = { id, controller };
    const timeout = AbortSignal.timeout(body ? 90000 : 5000);
    const signal = AbortSignal.any([controller.signal, timeout]);
    try {
      const response = await fetch(`http://127.0.0.1:${port}/v1/${path}`, {
        method: body ? 'POST' : 'GET',
        redirect: 'error',
        signal,
        ...(body
          ? { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }
          : {}),
      });
      if (!response.ok) {
        await response.body?.cancel();
        return {
          ok: false,
          error: [400, 404, 422].includes(response.status) ? 'model' : 'connection',
        };
      }
      const value = decode(await readJson(response));
      if (controller.signal.aborted || !this.characterName(source))
        return { ok: false, error: 'cancelled' };
      return value === null ? { ok: false, error: 'response' } : { ok: true, value };
    } catch (error) {
      return {
        ok: false,
        error: timeout.aborted
          ? 'timeout'
          : controller.signal.aborted
            ? 'cancelled'
            : error instanceof TypeError
              ? 'connection'
              : 'response',
      };
    } finally {
      if (this.pending?.controller === controller) this.pending = undefined;
    }
  }
  models(source: string, id: string, port: number) {
    return this.call(source, id, port, 'models', null, (json) => {
      const data = (json as { data?: { id?: unknown }[] } | null)?.data;
      return Array.isArray(data)
        ? data
            .map((v) => v?.id)
            .filter(validModel)
            .slice(0, 64)
        : null;
    });
  }
  async reply(
    source: string,
    id: string,
    profile: ChatProfile,
    history: ChatLine[],
    message: string | null,
  ): Promise<ChatResult<CharacterReply>> {
    const name = typeof source === 'string' ? this.characterName(source) : null;
    if (
      !name ||
      !validProfile(profile) ||
      !Array.isArray(history) ||
      history.length > CHAT_LIMITS.turns * 2 ||
      history.some(
        (v) =>
          !v ||
          !['user', 'assistant'].includes(v.role) ||
          typeof v.content !== 'string' ||
          v.content.length > CHAT_LIMITS.message,
      ) ||
      (message !== null &&
        (typeof message !== 'string' || !message.trim() || message.length > CHAT_LIMITS.message))
    )
      return { ok: false, error: 'model' };
    return this.call(
      source,
      id,
      profile.port,
      'chat/completions',
      {
        model: profile.model,
        stream: false,
        max_tokens: 320,
        messages: [
          {
            role: 'system',
            content: `너는 사용자와 직접 대화하는 AI 캐릭터 "${name}"야. 성격과 말투: ${profile.persona}\n한국어로 짧게 한두 문장으로 말해. 대사 앞에 몸짓 [nod], [tilt], [still] 중 하나를 붙여.`,
          },
          ...history.map(({ role, content }) => ({ role, content })),
          {
            role: 'user',
            content: message ?? '새로 찾아온 사용자에게 네 이름으로 먼저 인사하고 말을 걸어 줘.',
          },
        ],
      },
      (json) =>
        parseReply(
          (json as { choices?: { message?: { content?: unknown } }[] } | null)?.choices?.[0]
            ?.message?.content,
        ),
    );
  }
}
