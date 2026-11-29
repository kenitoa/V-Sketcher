import {
  CHAT_LIMITS,
  parseReply,
  validChatPort,
  validModel,
  validProfile,
  type CharacterReply,
  type CharacterIdentity,
  type ChatLine,
  type ChatProfile,
  type ChatResult,
} from '../../packages/execution/character-chat';
import type { BundledCharacterRuntime } from './bundled-character-runtime';

// Bound the response as it arrives, including chunked responses without a Content-Length.
export async function readJson(response: Response): Promise<unknown> {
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
  constructor(
    private character: (source: string) => CharacterIdentity | null,
    private bundled?: BundledCharacterRuntime,
  ) {}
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
      !this.character(source) ||
      typeof id !== 'string' ||
      !/^[a-f0-9-]{36}$/.test(id) ||
      this.pending
    )
      return { ok: false, error: 'cancelled' };
    if (port !== 0 && !validChatPort(port)) return { ok: false, error: 'port' };
    if (port === 0 && !this.bundled?.available) return { ok: false, error: 'unavailable' };
    const controller = new AbortController();
    this.pending = { id, controller };
    const timeout = AbortSignal.timeout(body ? 90000 : 5000);
    const signal = AbortSignal.any([controller.signal, timeout]);
    try {
      const endpoint = port === 0 ? await this.bundled!.endpoint(signal) : { port };
      const headers: Record<string, string> = {};
      if ('key' in endpoint) headers.Authorization = 'Bearer ' + endpoint.key;
      if (body) headers['Content-Type'] = 'application/json';
      const response = await fetch(`http://127.0.0.1:${endpoint.port}/v1/${path}`, {
        method: body ? 'POST' : 'GET',
        redirect: 'error',
        signal,
        headers,
        ...(body ? { body: JSON.stringify(body) } : {}),
      });
      if (!response.ok) {
        await response.body?.cancel();
        return {
          ok: false,
          error: [400, 404, 422].includes(response.status) ? 'model' : 'connection',
        };
      }
      const value = decode(await readJson(response));
      if (controller.signal.aborted || !this.character(source))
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
      if (!this.pending) this.bundled?.release();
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
    const character = typeof source === 'string' ? this.character(source) : null;
    if (
      !character ||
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
            content: `너는 사용자와 직접 대화하는 AI 캐릭터야. 다음은 현재 캐릭터의 설정이야. ${JSON.stringify({ ...character, persona: profile.persona || character.persona })}\n한국어로 짧게 한두 문장으로 말해. 대사 앞에 몸짓 [tilt], [still] 중 하나를 붙여.`,
          },
          ...(history[0]?.role === 'assistant'
            ? [{ role: 'user', content: '네 이름으로 먼저 인사하고 말을 걸어 줘.' }]
            : []),
          ...history,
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
