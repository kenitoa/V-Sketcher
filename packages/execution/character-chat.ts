export const CHAT_LIMITS = { message: 800, persona: 600, reply: 800, turns: 6 } as const;
export type ChatLine = { role: 'user' | 'assistant'; content: string };
export type ChatProfile = { port: number; model: string; persona: string };
export type Gesture = 'nod' | 'tilt' | 'still';
export type CharacterReply = { text: string; gesture: Gesture };
export interface CharacterMotion {
  motion(now: number, key: 'mouth' | 'head_roll'): number | undefined;
}
export type ChatResult<T> =
  | { ok: true; value: T }
  | { ok: false; error: 'connection' | 'model' | 'response' | 'timeout' | 'cancelled' };
export interface CharacterChatAPI {
  models: (source: string, id: string, port: number) => Promise<ChatResult<string[]>>;
  reply: (
    source: string,
    id: string,
    profile: ChatProfile,
    history: ChatLine[],
    message: string | null,
  ) => Promise<ChatResult<CharacterReply>>;
  cancel: (id: string) => void;
}
export const defaultChatProfile = (): ChatProfile => ({
  port: 11434,
  model: '',
  persona: '다정하고 호기심이 많아요. 상대의 이야기를 듣고 짧고 자연스럽게 대답해요.',
});
export function validModel(value: unknown): value is string {
  return (
    typeof value === 'string' &&
    value.length > 0 &&
    value.length <= 160 &&
    value === value.trim() &&
    !/[\u0000-\u001f\u007f]/u.test(value)
  );
}
export function validProfile(value: unknown): value is ChatProfile {
  const p = value as ChatProfile | null;
  return (
    !!p &&
    Number.isInteger(p.port) &&
    p.port >= 1 &&
    p.port <= 65535 &&
    validModel(p.model) &&
    typeof p.persona === 'string' &&
    p.persona.length <= CHAT_LIMITS.persona
  );
}
export function parseReply(value: unknown): CharacterReply | null {
  if (typeof value !== 'string') return null;
  const content = value.trim();
  const tag = /^\[(nod|tilt|still)\]\s*/i.exec(content);
  const text = content
    .slice(tag?.[0].length ?? 0)
    .trim()
    .slice(0, CHAT_LIMITS.reply);
  return text ? { text, gesture: (tag?.[1]?.toLowerCase() ?? 'still') as Gesture } : null;
}
export function speakingDuration(text: string): number {
  return Math.max(2200, text.length * 115);
}
export function speakingMotion(
  reply: CharacterReply,
  elapsed: number,
  key: 'mouth' | 'head_roll',
): number {
  if (elapsed < 0 || elapsed >= speakingDuration(reply.text)) return 0;
  if (key === 'mouth') return 0.18 + 0.62 * Math.abs(Math.sin(elapsed / 96));
  if (reply.gesture === 'tilt') return 0.3 * Math.sin(Math.min(elapsed / 450, Math.PI / 2));
  return reply.gesture === 'nod' ? 0.22 * Math.sin(elapsed / 200) : 0;
}
