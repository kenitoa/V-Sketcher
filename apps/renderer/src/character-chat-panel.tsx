import { useEffect, useReducer, useRef, useState } from 'react';
import { CHAT_LIMITS, validProfile } from '../../../packages/execution/character-chat';
import type { CharacterDialogue } from './character-dialogue';

const errors: Record<string, string> = {
  connection: '로컬 모델 서버에 연결할 수 없습니다. 서버가 실행 중인지와 포트 번호를 확인하세요.',
  model: '모델을 사용할 수 없습니다. 서버에 설치된 대화 모델의 ID를 확인하세요.',
  empty: '서버에 표시할 모델이 없습니다. 대화 모델을 준비한 뒤 다시 조회하세요.',
  response: '모델이 읽을 수 있는 대사를 반환하지 않았습니다. 다시 시도하거나 모델을 변경하세요.',
  timeout: '모델 응답 시간이 초과됐습니다. 서버 상태를 확인하고 다시 시도하세요.',
  cancelled: '연결 상태가 바뀌었습니다. 다시 시도하세요.',
};
export function DialogueCaption({ chat }: { chat: CharacterDialogue }) {
  const [text, setText] = useState('');
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const update = () => {
      clearTimeout(timer);
      const caption = chat.caption(performance.now());
      setText(caption);
      if (caption) timer = setTimeout(update, 200);
    };
    update();
    const off = chat.subscribe(update);
    return () => {
      off();
      clearTimeout(timer);
    };
  }, [chat]);
  return text ? <p className="dialogue-caption">{text}</p> : null;
}
export function CharacterChatPanel({ chat, name }: { chat: CharacterDialogue; name: string }) {
  const [, refresh] = useReducer((n) => n + 1, 0);
  const log = useRef<HTMLOListElement>(null);
  useEffect(() => chat.subscribe(refresh), [chat]);
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [chat.history]);
  const p = chat.profile;
  return (
    <section className="character-chat" aria-label="AI 캐릭터 대화">
      <h3>{name} · AI 대화</h3>
      {!chat.connected && (
        <fieldset disabled={!!chat.pending}>
          <legend>로컬 대화 모델</legend>
          <label>
            서버 포트{' '}
            <input
              type="number"
              min={1}
              max={65535}
              value={p.port || ''}
              onChange={(e) => {
                p.port = Number(e.target.value);
                chat.models = [];
                chat.notify();
              }}
            />
          </label>
          <small>Ollama 기본 포트는 11434, LM Studio는 1234입니다.</small>
          <button onClick={() => void chat.findModels()}>모델 목록 조회</button>
          <label>
            모델 ID{' '}
            <input
              list="character-models"
              maxLength={160}
              value={p.model}
              onChange={(e) => {
                p.model = e.target.value;
                chat.notify();
              }}
            />
          </label>
          <datalist id="character-models">
            {chat.models.map((v) => (
              <option key={v} value={v} />
            ))}
          </datalist>
          <label>
            성격과 말투{' '}
            <textarea
              value={p.persona}
              maxLength={CHAT_LIMITS.persona}
              onChange={(e) => {
                p.persona = e.target.value;
                chat.notify();
              }}
            />
          </label>
          <button className="primary" disabled={!validProfile(p)} onClick={() => void chat.say()}>
            연결하고 먼저 인사하기
          </button>
        </fieldset>
      )}
      {!!chat.history.length && (
        <ol ref={log} role="log" aria-label="최근 대화" className="character-chat-history">
          {chat.history.map((line, i) => (
            <li key={i}>
              <strong>{line.role === 'user' ? '사용자' : name}</strong> {line.content}
            </li>
          ))}
        </ol>
      )}
      {chat.connected && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void chat.say();
          }}
        >
          <label>
            메시지{' '}
            <input
              value={chat.draft}
              maxLength={CHAT_LIMITS.message}
              disabled={!!chat.pending}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && e.nativeEvent.isComposing) e.preventDefault();
              }}
              onChange={(e) => {
                chat.draft = e.target.value;
                chat.notify();
              }}
            />
          </label>
          <button type="submit" disabled={!!chat.pending || !chat.draft.trim()}>
            보내기
          </button>
          <button type="button" onClick={() => chat.disconnect()}>
            연결 해제
          </button>
        </form>
      )}
      {chat.pending && (
        <p role="status">
          모델 응답 대기 중 <button onClick={() => chat.cancel()}>요청 취소</button>
        </p>
      )}
      {chat.error && <p role="alert">{errors[chat.error]}</p>}
    </section>
  );
}
