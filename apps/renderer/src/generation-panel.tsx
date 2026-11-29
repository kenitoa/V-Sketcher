import { GenerationRights } from './generation-rights';
import { useEffect, useState } from 'react';
import {
  ARTWORK_MODEL,
  describe,
  EXAMPLE,
  MODEL,
  COMPARISON_MODEL,
  UnsupportedClause,
  vocabulary,
  type GenerationView,
} from '../../../packages/generation';
import type { Project } from '../../../packages/project-model';

const messages: Record<string, string> = {
  E_GEN_SEED: '시드는 0~4294967295 사이의 정수로 입력하세요.',
  E_GEN_PROMPT: '외형을 한국어 1~200자로 입력하세요.',
  E_GEN_UNSUPPORTED: '등록되지 않은 표현이 있습니다. 예시처럼 머리·눈·옷·액세서리를 적어 주세요.',
  E_GEN_CONFLICT: '같은 부위에 서로 다른 조건이 있습니다. 하나를 선택해 주세요.',
  E_GEN_ENV: '로컬 추론 환경이 없습니다. 38단계 설치 절차로 Python 환경을 준비하세요.',
  E_GEN_FILES: '필수 모델 파일이 없습니다. 로컬 모델의 가중치를 준비하세요.',
  E_GEN_INTEGRITY: '가중치나 설정의 해시가 다릅니다. 고정 버전 파일을 복원하세요.',
  E_GEN_VERSION: '지원하는 모델 버전을 선택하세요.',
  E_GEN_BUSY: '진행 중인 작업이 끝난 뒤 다시 시도하세요.',
  E_GEN_DEVICE: 'CUDA와 BF16을 지원하는 GPU가 필요합니다.',
  E_GEN_MEMORY: 'GPU 메모리가 부족합니다. 다른 GPU 작업을 종료하고 다시 시도하세요.',
  E_GEN_TIMEOUT: '5분 제한에 도달했습니다. 완료된 후보는 선택할 수 있습니다.',
  E_GEN_STALE: '프로젝트나 후보가 바뀌었습니다. 현재 후보를 다시 선택하세요.',
  E_GEN_RUNNING: '실행·방송을 종료한 뒤 생성할 수 있습니다.',
  E_GEN_UNAVAILABLE: '로컬 개발·시험 앱에서 사용할 수 있습니다.',
  E_GEN_FAILED: '로컬 생성에 실패했습니다. 완료된 후보를 확인하거나 다시 시도하세요.',
};
const phases: Record<string, string> = {
  idle: '',
  queued: '작업 대기',
  verify: '가중치 확인 중',
  load: '모델 로딩 중',
  render: '그림 생성 중',
  ready: '생성 완료',
  filtered: '안전 검사로 두 후보가 제외됐습니다.',
  cancelled: '생성 취소',
  failed: '생성 실패',
};
export function GenerationPanel({ project, sessionId, locked }: { project: Project; sessionId: string; locked: boolean }) {
  const [state, setState] = useState<GenerationView | null>(null),
    [text, setText] = useState(EXAMPLE);
  const [model, setModel] = useState<string>(MODEL);
  const [seed, setSeed] = useState('');
  const [expanded, setExpanded] = useState<string | null>(null);
  const [localError, setError] = useState(''),
    [pending, setPending] = useState(false),
    [adopted, setAdopted] = useState(false);
  useEffect(() => {
    let alive = true;
    void window.studio.generation.view().then((v) => {
      if (alive) {
        setState(v);
        if (v.artwork) setModel(ARTWORK_MODEL);
      }
    });
    return () => {
      alive = false;
    };
  }, []);
  useEffect(() => {
    if (!state?.running) return;
    let alive = true,
      timer: ReturnType<typeof setTimeout>;
    const poll = async () => {
      const v = await window.studio.generation.view();
      if (alive) {
        setState(v);
        if (v.running) timer = setTimeout(poll, 450);
      }
    };
    timer = setTimeout(poll, 200);
    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, [state?.running, state?.requestId]);
  const receipt = project.assets.find((a) => a.id === project.inputAssetIds[0])?.generation;
  if (!state?.available && !receipt) return null;
  let invalid = '',
    unknownClause = '';
  try {
    describe(text);
    if (seed && (!/^\d+$/.test(seed) || Number(seed) > 0xffffffff)) throw Error('E_GEN_SEED');
  } catch (e) {
    invalid = (e as Error).message;
    if (e instanceof UnsupportedClause) unknownClause = e.clause;
  }
  const act = async (action: string, args?: Record<string, unknown>) => {
    setPending(true);
    setError('');
    setAdopted(false);
    try {
      const r = await window.studio.generation.action(action, { ...args, sessionId });
      setState(r.view);
      setError(r.error ?? '');
      if (action === 'adopt' && !r.error) setAdopted(true);
    } catch {
      setError('E_GEN_FAILED');
    } finally {
      setPending(false);
    }
  };
  const code = localError || state?.error;
  return (
    <details className="generation-panel">
      <summary>설명으로 원화 생성</summary>
      {receipt && (
        <section>
          <h4>채택한 원화</h4>
          <p>{receipt.prompt}</p>
          <p>
            {receipt.model} · 시드 {receipt.seed} · 채택 리비전 {receipt.adoptedRevision} · 현재
            리비전 {project.revision}
          </p>
          {receipt.recipe && (
            <p>
              {receipt.recipe.sampler} {receipt.recipe.steps}스텝 · 가이던스{' '}
              {receipt.recipe.guidance}
              {' · '}
              {receipt.recipe.resolution}px · 설명 변환 {receipt.recipe.promptVersion}
            </p>
          )}
          {receipt.edits.length > 0 && (
            <details>
              <summary>최근 편집 이력 {receipt.edits.length}건</summary>
              <ul>
                {receipt.edits.map((e) => (
                  <li key={e.revision}>
                    r{e.revision} · {e.action}
                  </li>
                ))}
              </ul>
            </details>
          )}
        </section>
      )}
      {state?.available && (
        <>
          <p>
            선택한 로컬 모델이 원화 두 장을 순서대로 만듭니다.
          </p>
          <label>
            모델{' '}
            <select
              aria-label="생성 모델"
              value={model}
              disabled={state.running || pending}
              onChange={(e) => setModel(e.target.value)}
            >
              {state.artwork && <option value={ARTWORK_MODEL}>Stable Diffusion 1.5</option>}
              {state.research && (
                <>
                  <option value={MODEL}>SD 1.4 · 연구용 rank 4 v1</option>
                  <option value={COMPARISON_MODEL}>SD 1.4 · 연구용 rank 8 v1</option>
                </>
              )}
            </select>
          </label>
          {model === ARTWORK_MODEL && (
            <div className="edit-actions">
              {!state.artwork?.ready && <button disabled={pending} onClick={() => void act('weights-info')}>공식 가중치 받기</button>}
              <button disabled={pending || state.running} onClick={() => void act('weights')}>
                {state.artwork?.ready ? '가중치 다시 선택' : '다운로드한 가중치 선택'}
              </button>
            </div>
          )}
          <label>
            캐릭터 외형{' '}
            <textarea
              data-generation-prompt
              value={text}
              maxLength={200}
              onChange={(e) => {
                setText(e.target.value);
                setError('');
              }}
            />
          </label>
          <p>
            한국어 1~200자 · 정면 상반신 한 명. 머리 길이와 색, 눈 색, 상의 종류와 색, 액세서리를
            입력하세요. 예시: {EXAMPLE}
          </p>
          <details>
            <summary>지원하는 외형 표현</summary>
            {Object.entries(vocabulary).map(([name, words]) => (
              <p key={name}>
                {name} · {words.join(', ')}
              </p>
            ))}
          </details>
          <details>
            <summary>재현 설정</summary>
            <label>
              첫 후보 시드{' '}
              <input
                data-generation-seed
                inputMode="numeric"
                value={seed}
                maxLength={10}
                placeholder="자동"
                onChange={(e) => setSeed(e.target.value)}
              />
            </label>
            <p>비워 두면 새 시드를 사용합니다. 지정하면 다음 시드로 두 번째 후보를 만듭니다.</p>
            {!invalid && <p>모델에 전달할 설명 · {describe(text)}</p>}
          </details>
          <button
            data-generation-start
            disabled={locked || pending || state.running || !!invalid || (model === ARTWORK_MODEL && !state.artwork?.ready)}
            onClick={() =>
              void act('start', {
                model,
                prompt: text,
                ...(seed ? { seed: Number(seed) } : {}),
              })
            }
          >
            {state.requestId ? '다시 생성' : '후보 두 장 생성'}
          </button>
          {state.running && (
            <button data-generation-cancel disabled={pending} onClick={() => void act('cancel')}>
              취소
            </button>
          )}
          {(state.candidates.length > 0 || state.requestId) && (
            <button disabled={pending} onClick={() => void act('discard')}>
              임시 후보 모두 지우기
            </button>
          )}
          <p role="status">
            {phases[state.phase]}{' '}
            {state.phase === 'render' && `· 후보 ${state.index + 1}/2`}
            {state.phase === 'render' && state.step > 0 && ` · ${state.step}/20`}{' '}
            {state.filtered > 0 ? `· 안전 검사 제외 ${state.filtered}장` : ''}
          </p>
          {(invalid || code) && (
            <p role="alert">{messages[invalid || code!] ?? messages.E_GEN_FAILED}</p>
          )}
          {unknownClause && (
            <p>
              확인이 필요한 구절 · {unknownClause}
              {text.normalize('NFC').trim() !== unknownClause && (
                <button
                  onClick={() =>
                    setText(
                      text
                        .normalize('NFC')
                        .replace(unknownClause, '')
                        .replace(/^[,，·.\s]+|[,，·.\s]+$/g, ''),
                    )
                  }
                >
                  이 구절 제외
                </button>
              )}
            </p>
          )}
          <div className="generation-candidates">
            {state.candidates.map((c) => (
              <button
                key={c.id}
                data-generation-candidate
                aria-pressed={state.selected === c.id}
                disabled={pending}
                onClick={() => void act('select', { id: c.id })}
              >
                <img src={c.thumbnail} width="144" height="144" alt="생성한 정적 원화 후보" />
                <span>{c.prompt}</span>
                <span>
                  {c.model} · 시드 {c.seed}
                  {state.selected === c.id ? ' · 선택됨' : ''}
                </span>
              </button>
            ))}
          </div>
          {state.selected && (
            <button
              onClick={() => setExpanded(expanded === state.selected ? null : state.selected)}
            >
              {expanded === state.selected ? '원본 접기' : '선택한 원본 512px 보기'}
            </button>
          )}
          {expanded &&
            expanded === state.selected &&
            state.candidates.some((c) => c.id === expanded) && (
              <img
                className="generation-original"
                src={'assets/generation/' + expanded + '/original.png'}
                alt="선택한 정적 원화 원본"
              />
            )}
          {state.selected && (
            <button
              data-generation-adopt
              disabled={locked || pending}
              onClick={() =>
                void act('adopt', {
                  id: state.selected,
                  projectId: project.projectId,
                  revision: project.revision,
                })
              }
            >
              선택한 그림으로 대상·배경 보정
            </button>
          )}
          {adopted && (
            <p role="status">
              그림을 불러오는 중입니다. 아래에서 대상과 배경을 확인하고 적용하세요.
            </p>
          )}
          <p>
            결과는 정적 PNG입니다. 대상 적용 후 눈·입·고개를 준비하고 실행·방송을 따로 확인하세요.
          </p>
          <p>
            설명과 후보는 창을 닫으면 삭제됩니다. 적용한 원화와 설명은 프로젝트 저장·복구 사본에
            보존됩니다. 기본 생성에서는 외부 전송·학습 등록을 수행하지 않습니다. 저장본을 지울 때는
            복구 사본도 함께 확인하세요.
          </p>
          <GenerationRights
            key={receipt?.candidateId ?? project.projectId}
            projectId={project.projectId}
            source={receipt}
          />
        </>
      )}
    </details>
  );
}
