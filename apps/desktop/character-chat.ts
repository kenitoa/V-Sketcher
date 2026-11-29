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

export const CHARACTER_CONTEXT = 8192;
const replyTokens = 320;
const greeting = '먼저 인사하고 상대에게 말을 걸어 주세요.';
const nameQuestion = /^(?:(?:안녕(?:하세요)?)[,!?.\s]*)?(?:(?:너의|네|니|너|당신의|캐릭터의|자기)\s*)?이름(?:이|은|을)?\s*(?:뭐(?:예요|에요|야|죠)?|무엇(?:인가요|입니까|이야)|알려\s*줘(?:요)?)[?!.\s]*(?:(?:자기\s*)?이름만\s*(?:답해|말해|알려)\s*(?:주세요|줘요|줘)[?!.\s]*)?$/u;
type Message = { role: 'system' | 'user' | 'assistant'; content: string };
type ChatBody = { model: string; stream: false; temperature: number; max_tokens: number; messages: Message[] };

function dropOldestTurn(messages: Message[]): boolean {
  // History always precedes the current user message and optional assistant prefill.
  if (messages[1]?.role !== 'user' || messages[2]?.role !== 'assistant' || messages[3]?.role !== 'user')
    return false;
  messages.splice(1, 2);
  return true;
}

function boundBundledPrompt(messages: Message[]) {
  // Byte-level BPE cannot use more tokens than UTF-8 bytes. Reserve ChatML framing and output.
  const cost = (m: Message) => Buffer.byteLength(m.content) + 16;
  let budget = messages.reduce((sum, m) => sum + cost(m), replyTokens + 16);
  while (budget > CHARACTER_CONTEXT && messages.length > 3) {
    const removed = cost(messages[1]!) + cost(messages[2]!);
    if (!dropOldestTurn(messages)) break;
    budget -= removed;
  }
}

async function responseError(response: Response) {
  if (response.status === 404) return 'model';
  if (![400, 413, 422].includes(response.status)) return 'connection';
  const json = await readJson(response).catch(() => null) as
    { error?: { type?: string; code?: string; message?: string } } | null;
  const error = json?.error;
  if (response.status === 413 || [error?.type, error?.code, error?.message].some(value =>
    typeof value === 'string' && /context[_ ](?:length|size|window)|too many tokens/i.test(value)))
    return 'context';
  return /model/i.test(String(error?.code ?? '') + ' ' + String(error?.message ?? '')) ? 'model' : 'response';
}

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
    body: ChatBody | null,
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
      for (;;) {
        const response = await fetch(`http://127.0.0.1:${endpoint.port}/v1/${path}`, {
          method: body ? 'POST' : 'GET',
          redirect: 'error',
          signal,
          headers,
          ...(body ? { body: JSON.stringify(body) } : {}),
        });
        if (!response.ok) {
          const error = await responseError(response);
          await response.body?.cancel().catch(() => {});
          if (error === 'context' && body && dropOldestTurn(body.messages)) continue;
          return { ok: false, error };
        }
        const value = decode(await readJson(response));
        if (controller.signal.aborted || !this.character(source))
          return { ok: false, error: 'cancelled' };
        return value === null ? { ok: false, error: 'response' } : { ok: true, value };
      }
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
    const persona = character.persona || profile.persona;
    const introduction = `안녕하세요, ${character.name}입니다.`;
    const messages: Message[] = [{
      role: 'system',
      content: [
        `당신의 이름은 ${character.name}입니다. 사용자가 이름을 물으면 "${character.name}"이라고 답하세요.`,
        `나의 외형: ${character.appearance || '정해지지 않음'}`,
        `나의 성격과 말투: ${persona}`,
        `표현할 수 있는 동작: ${character.motion.join(', ')}`,
        '이 설정대로 직접 대화하세요. 한국어 한두 문장으로 답하고 대사 앞에 [tilt] 또는 [still]을 붙이세요.',
      ].join('\n'),
    }];
    if (history[0]?.role === 'assistant') messages.push({ role: 'user', content: greeting });
    messages.push(...history, { role: 'user', content: message ?? `${greeting} 자기소개 다음에는 짧은 질문 하나만 하세요.` });
    const prefix = message === null && profile.port === 0 ? `[still] ${introduction}` : '';
    if (prefix) messages.push({ role: 'assistant', content: prefix });
    if (profile.port === 0) boundBundledPrompt(messages);
    return this.call(
      source,
      id,
      profile.port,
      'chat/completions',
      {
        model: profile.model,
        stream: false,
        temperature: 0.2,
        max_tokens: replyTokens,
        messages,
      },
      (json) => {
        const content = (json as { choices?: { message?: { content?: unknown } }[] } | null)
          ?.choices?.[0]?.message?.content;
        if (typeof content !== 'string') return null;
        const reply = parseReply(prefix && !content.trimStart().startsWith(prefix) ? prefix + ' ' + content.trim() : content);
        if (reply && message === null && !reply.text.includes(character.name)) {
          const rest = reply.text.replace(/^안녕하세요[!.?,\s]*/u, '').replace(/\[(?:name|이름)\]/gi, () => character.name);
          reply.text = (introduction + ' ' + rest).trimEnd().slice(0, CHAT_LIMITS.reply);
        } else if (reply && message && nameQuestion.test(message.trim())) {
          if (/이름만\s/u.test(message)) reply.text = character.name;
          else if (!reply.text.includes(character.name)) reply.text = `제 이름은 ${character.name}입니다.`;
        }
        return reply;
      },
    );
  }
}
