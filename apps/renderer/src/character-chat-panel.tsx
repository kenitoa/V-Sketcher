import { useEffect, useReducer, useRef, useState } from 'react';
import { BUILTIN_CHAT_MODEL, CHAT_LIMITS, validChatPort, validProfile } from '../../../packages/execution/character-chat';
import type { CharacterDialogue } from './character-dialogue';

const errors: Record<string, string> = {
  save: '캐릭터 설정을 저장하지 못했습니다. 현재 작업본과 저장 위치를 확인한 뒤 다시 시도하세요.',
  context: '현재 메시지와 캐릭터 설정이 모델의 대화 용량을 초과했습니다. 메시지를 줄이거나 더 긴 대화를 지원하는 모델을 선택하세요.',
  connection: '로컬 모델 서버에 연결할 수 없습니다. 서버가 실행 중인지와 포트 번호를 확인하세요.',
  model: '모델을 사용할 수 없습니다. 서버에 설치된 대화 모델의 ID를 확인하세요.',
  empty: '서버에 표시할 모델이 없습니다. 대화 모델을 준비한 뒤 다시 조회하세요.',
  response: '모델이 읽을 수 있는 대사를 반환하지 않았습니다. 다시 시도하거나 모델을 변경하세요.',
  timeout: '모델 응답 시간이 초과됐습니다. 서버 상태를 확인하고 다시 시도하세요.',
  cancelled: '연결 상태가 바뀌었습니다. 다시 시도하세요.',
  port: '서버 포트는 1~65535 사이의 정수로 입력하세요.',
  unavailable: '내장 대화 모델 파일을 찾지 못했습니다. 포터블 ZIP을 전체 압축 해제하거나 외부 서버를 선택하세요.',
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
export function CharacterChatPanel({ chat, name, savePersona, derived = false }: {
  chat: CharacterDialogue; name: string; derived?: boolean;
  savePersona: (source: string, previous: string, value: string) => Promise<boolean>;
}) {
  const [, refresh] = useReducer((n) => n + 1, 0);
  const log = useRef<HTMLOListElement>(null);
  const message = useRef<HTMLInputElement>(null);
  const [external, setExternal] = useState(chat.profile.port !== 0);
  useEffect(() => chat.subscribe(refresh), [chat]);
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [chat.history]);
  useEffect(() => {
    if (chat.connected && !chat.pending && document.activeElement === document.body)
      message.current?.focus();
  }, [chat.connected, chat.pending]);
  const p = chat.profile;
  return (
    <section className="character-chat" aria-label="AI 캐릭터 대화">
      <h3>{name} · AI 대화</h3>
      {!chat.connected && (
        <fieldset disabled={!!chat.pending}>
          <legend>로컬 대화 모델</legend>
          <label>
            연결 방식
            <select value={external ? 'external' : 'bundled'} onChange={(event) => {
              const useExternal = event.target.value === 'external';
              setExternal(useExternal);
              p.port = useExternal ? 11434 : 0;
              p.model = useExternal ? '' : BUILTIN_CHAT_MODEL;
              chat.error = '';
              chat.models = [];
              chat.notify();
            }}>
              <option value="bundled">내장 모델 · {BUILTIN_CHAT_MODEL}</option>
              <option value="external">외부 로컬 서버</option>
            </select>
          </label>
          {external && (
            <>
              <label>
                서버 포트
                <input type="number" min={1} max={65535} value={p.port || ''}
                  onChange={(e) => {
                    p.port = Number(e.target.value);
                    chat.models = [];
                    chat.error = '';
                    chat.notify();
                  }}
                />
              </label>
              {!validChatPort(p.port) && <small>{errors.port}</small>}
              <button disabled={!validChatPort(p.port)} onClick={() => void chat.findModels()}>모델 목록 조회</button>
              <label>
                모델 ID
                <input list="character-models" maxLength={160} value={p.model}
                  onChange={(e) => {
                    p.model = e.target.value;
                    chat.notify();
                  }}
                />
              </label>
              <datalist id="character-models">
                {chat.models.map((v) => <option key={v} value={v} />)}
              </datalist>
            </>
          )}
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
          {derived && chat.personaChanged && <small>다른 PC로 옮기려면 변경 후 3D 파일을 다시 저장하세요.</small>}
          <button className="primary" disabled={!validProfile(p) || (external && !validChatPort(p.port))} onClick={() => void chat.say(savePersona)}>
            {chat.personaChanged ? (derived ? '3D 작업본에 저장하고 인사하기' : '프로젝트 저장하고 인사하기') : '연결하고 먼저 인사하기'}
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
              ref={message}
              value={chat.draft}
              maxLength={CHAT_LIMITS.message}
              readOnly={!!chat.pending}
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
      {chat.error && <p role="alert" data-chat-error={chat.error}>{errors[chat.error]}</p>}
    </section>
  );
}
