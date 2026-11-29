import { useEffect, useRef, useState } from 'react';
import { AvatarRenderer } from '../../../packages/avatar-renderer';
import type { PreviewScene } from '../../../packages/scene-core';
import type { SessionView } from '../../../packages/project-session/contracts';
import {
  gridSize,
  maxPngBytes,
  pngSize,
  silhouette,
  type Change,
  type DerivedProject,
} from '../../../packages/derived-3d/model';
import type { LibraryItem, ProjectFile, Reply } from '../../../packages/derived-3d/bridge';
import type { ExternalCheck } from '../../../packages/derived-3d/export-profile';
import { DerivedExportPanel } from './derived-export-panel';
import { ShellRun } from './shell-run';
import { ShellRunPanel } from './shell-run-panel';
import { DerivedPreview } from './derived-preview';
import { DerivedEditor } from './derived-editor';
import { Modal } from './ui-foundations';
import './derived.css';

const errors: Record<string, string> = {
  E_3D_COMPOSITION:
    '그림이 너무 좁거나 넓습니다. 한 캐릭터의 정면이 보이도록 여백과 구도를 조정하세요.',
  E_3D_BACKGROUND: '배경이 윤곽을 가립니다. 배경을 투명하게 만든 정면 PNG를 가져오세요.',
  E_3D_EMPTY: '윤곽을 구분하기 어렵습니다. 캐릭터가 더 크게 보이는 정면 그림을 가져오세요.',
  E_3D_SIZE: '가로·세로 32~4096픽셀, 16MiB 이하의 PNG를 사용하세요.',
  E_3D_PNG: '이 그림을 읽을 수 없습니다. 투명 배경의 PNG를 선택하세요.',
  E_3D_STALE: '제작 기준이 바뀌었습니다. 최신 자동 저장본을 열고 후보를 다시 만드세요.',
  E_3D_FORMAT: '3D 프로젝트 형식을 확인할 수 없습니다. 정상 저장본을 선택하세요.',
  E_3D_RESOURCE: '프로젝트의 정면 그림이 손상되었습니다. 다른 저장본을 선택하세요.',
  E_3D_EXTENSION: '저장 파일의 확장자를 .sketch3d로 지정하세요.',
  E_SAVE_BUSY: '다른 저장이 끝난 뒤 다시 시도하세요.',
};
function unwrap<T>(reply: Reply<T>) {
  if (!reply.ok) throw Error(reply.code);
  return reply.value;
}
async function capture(scene: PreviewScene) {
  const canvas = document.createElement('canvas'),
    [w, h] = scene.canvas,
    scale = Math.min(1, 1536 / Math.max(w, h));
  canvas.width = Math.round(w * scale);
  canvas.height = Math.round(h * scale);
  const renderer = new AvatarRenderer(canvas, scene);
  try {
    await renderer.load(document.baseURI);
    renderer.draw();
    return await new Promise<Blob>((resolve, reject) =>
      canvas.toBlob((blob) => (blob ? resolve(blob) : reject(Error('E_3D_PNG'))), 'image/png'),
    );
  } finally {
    renderer.dispose();
    renderer.gl.getExtension('WEBGL_lose_context')?.loseContext();
  }
}
const pause = () =>
  new Promise<void>((resolve) => requestAnimationFrame(() => setTimeout(resolve, 0)));
export function DerivedPanel({
  view,
  close,
  release2D,
}: {
  view: SessionView;
  close: () => void;
  release2D: () => Promise<void>;
}) {
  const api = window.studio.derived;
  const [run] = useState(() => new ShellRun());
  const [confirmStop, setConfirmStop] = useState(false);
  useEffect(() => {
    const off = window.studio.settings.subscribe(({ value }) => {
      if (run.live) {
        if (!value.cameraRequests && run.camera.state !== 'idle') run.camera.stop();
        if (!value.microphoneRequests && run.mic.state !== 'idle') void run.mic.stop();
      }
    });
    return () => {
      off();
      void run.stop();
    };
  }, [run]);
  const [externalCheck, setExternalCheck] = useState<ExternalCheck | null>(null);
  const [editing, setEditing] = useState(false);
  const [project, setProject] = useState<DerivedProject | null>(null),
    [image, setImage] = useState<Blob | null>(null);
  const [library, setLibrary] = useState<LibraryItem[]>([]),
    [url, setUrl] = useState('');
  const [depth, setDepth] = useState(0.2),
    [color, setColor] = useState('#808080'),
    [angle, setAngle] = useState(30);
  const [facing, setFacing] = useState('front'),
    [note, setNote] = useState(''),
    [error, setError] = useState('');
  const [busy, setBusy] = useState(''),
    [canCancel, setCanCancel] = useState(false);
  const token = useRef<AbortController | null>(null),
    alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    void api.list().then((r) => {
      if (alive.current) {
        if (r.ok) setLibrary(r.value);
        else setError('자동 저장 목록을 읽지 못했습니다.');
      }
    });
    return () => {
      alive.current = false;
      token.current?.abort();
    };
  }, []);
  useEffect(() => {
    if (!image) return;
    const u = URL.createObjectURL(image);
    setUrl(u);
    return () => URL.revokeObjectURL(u);
  }, [image]);
  async function perform(
    label: string,
    fn: (signal: AbortSignal) => Promise<void>,
    cancellable = false,
  ) {
    if (token.current) return;
    const controller = new AbortController();
    token.current = controller;
    setBusy(label);
    setCanCancel(cancellable);
    setNote('');
    setError('');
    try {
      await fn(controller.signal);
    } catch (e) {
      if (alive.current) {
        if (controller.signal.aborted)
          setNote('제작을 취소했습니다. 이전 저장 상태에서 다시 시작할 수 있습니다.');
        else
          setError(
            errors[e instanceof Error ? e.message : ''] ??
              '작업을 마치지 못했습니다. 저장 공간과 파일을 확인한 뒤 다시 시도하세요.',
          );
      }
    } finally {
      token.current = null;
      if (alive.current) {
        setBusy('');
        setCanCancel(false);
      }
    }
  }
  function display(p: DerivedProject, blob: Blob) {
    setFacing('front');
    setProject(p);
    setImage(blob);
    setDepth(p.applied?.depth ?? p.candidate?.volume.depth ?? 0.2);
    setColor(p.applied?.backColor ?? p.candidate?.volume.backColor ?? '#808080');
    setLibrary((items) => [
      ...items.filter((v) => v.id !== p.id),
      { id: p.id, name: p.name, revision: p.revision },
    ]);
  }
  function opened(file: ProjectFile) {
    display(file.project, new Blob([new Uint8Array(file.png)], { type: 'image/png' }));
    if (file.recovered) setNote('직전 정상 자동 저장본을 복구했습니다.');
  }
  async function create(file?: File) {
    await perform('참고 그림 확인 중', async (signal) => {
      if (file && file.size > maxPngBytes) throw Error('E_3D_SIZE');
      const p = view.project,
        scene = view.scene;
      const blob = file ?? (scene && p ? await capture(scene) : null);
      if (!blob) throw Error('E_3D_EMPTY');
      const png = new Uint8Array(await blob.arrayBuffer());
      pngSize(png);
      signal.throwIfAborted();
      const name = (file ? file.name.replace(/\.png$/i, '') : p!.displayName).slice(0, 110) + ' 3D';
      const doc = unwrap(
        await api.create(name, !file && p ? { id: p.projectId, revision: p.revision } : null, png),
      );
      if (alive.current) display(doc, blob);
    });
  }
  async function update(p: DerivedProject, change: Change) {
    const next = unwrap(await api.update(p.id, p.revision, change));
    if (!alive.current) return;
    setProject(next);
    setLibrary((items) =>
      items.map((i) => (i.id === p.id ? { ...i, revision: next.revision } : i)),
    );
    if (change.kind === 'apply' && next.applied) {
      setColor(next.applied.backColor);
      setDepth(next.applied.depth);
    }
  }
  async function generate() {
    if (!project || !image) return;
    const p = project,
      source = image;
    await perform(
      '정면 텍스처 읽는 중',
      async (signal) => {
        await pause();
        signal.throwIfAborted();
        const grid = gridSize(p.texture.width, p.texture.height);
        const bitmap = await createImageBitmap(source, {
          resizeWidth: grid.width,
          resizeHeight: grid.height,
          resizeQuality: 'high',
        });
        const canvas = document.createElement('canvas');
        canvas.width = grid.width;
        canvas.height = grid.height;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        try {
          if (!ctx) throw Error('E_3D_PNG');
          ctx.drawImage(bitmap, 0, 0);
        } finally {
          bitmap.close();
        }
        signal.throwIfAborted();
        setBusy('윤곽과 깊이 계산 중');
        await pause();
        signal.throwIfAborted();
        const v = silhouette(
          ctx!.getImageData(0, 0, grid.width, grid.height).data,
          grid.width,
          grid.height,
          p.texture.sha256,
          depth,
        );
        setBusy('완성된 후보 확인 중');
        await pause();
        signal.throwIfAborted();
        setCanCancel(false);
        await update(p, { kind: 'stage', volume: v });
      },
      true,
    );
  }
  const pending = project?.candidate,
    applied = project?.applied;
  if (editing && project && applied && image)
    return (
      <DerivedEditor
        key={project.id}
        project={project}
        volume={applied}
        image={image}
        url={url}
        busy={!!busy}
        error={error}
        close={() => setEditing(false)}
        commit={async (value) => {
          let ok = false;
          await perform('보정 저장 중', async () => {
            await update(project, { kind: 'author', value });
            ok = true;
          });
          return ok;
        }}
      />
    );
  return (
    <Modal
      titleId="derived-title"
      className="derived-panel"
      onClose={() => {
        if (run.live) {
          setConfirmStop(true);
          return;
        }
        token.current?.abort();
        close();
      }}
    >
      <h2 id="derived-title">3D 제작 실험</h2>
      {confirmStop && (
        <div className="derived-tools" role="group" aria-label="실행 종료 확인">
          <span>제작 화면을 닫으면 3D 실행과 방송 출력이 종료됩니다.</span>
          <button
            onClick={() => {
              void run.stop().then(close);
            }}
          >
            실행 종료하고 닫기
          </button>
          <button onClick={() => setConfirmStop(false)}>계속 실행</button>
        </div>
      )}
      <div className="derived-tools">
        <button
          disabled={!!busy || !view.project || !view.scene?.layers.length}
          onClick={() => void create()}
        >
          현재 2D에서 파생
        </button>
        <label>
          정면 PNG로 시작
          <input
            type="file"
            accept="image/png"
            disabled={!!busy}
            onChange={(e) => {
              const f = e.target.files?.[0];
              e.target.value = '';
              if (f) void create(f);
            }}
          />
        </label>
        <button
          disabled={!!busy}
          onClick={() =>
            void perform('파일 여는 중', async () => {
              const f = unwrap(await api.open());
              if (f && alive.current) opened(f);
            })
          }
        >
          3D 파일 열기
        </button>
        <label>
          자동 저장본
          <select
            value={project?.id ?? ''}
            disabled={!!busy}
            onChange={(e) => {
              const id = e.target.value;
              if (id)
                void perform('자동 저장본 여는 중', async () => {
                  const f = unwrap(await api.load(id));
                  if (alive.current) opened(f);
                });
            }}
          >
            <option value="" disabled>
              프로젝트 선택
            </option>
            {library.map((i) => (
              <option key={i.id} value={i.id}>
                {i.name} · r{i.revision}
              </option>
            ))}
          </select>
        </label>
      </div>
      {!project && (
        <p>
          투명 배경의 정면 그림 한 장으로 시작합니다. 2D 프로젝트를 선택하면 현재 외형과 리비전을
          함께 보관합니다.
        </p>
      )}
      {project && image && (
        <>
          <h3>{project.name}</h3>
          <p>
            {project.source
              ? `원본 2D · ${project.source.name} · r${project.source.revision}`
              : '독립 참고 그림'}{' '}
            · {project.texture.width} × {project.texture.height}px · 자동 저장 r{project.revision}
          </p>
          <DerivedExportPanel
            key={project.id}
            check={externalCheck?.projectId === project.id ? externalCheck : null}
            setCheck={setExternalCheck}
            id={project.id}
            revision={project.revision}
            repair={() => {
              if (applied) setEditing(true);
              else
                document
                  .querySelector<HTMLButtonElement>(
                    pending ? '[data-derived-apply]' : '[data-derived-generate]',
                  )
                  ?.focus();
            }}
          />
          <details>
            <summary>AI 캐릭터 설정</summary>
            <form key={JSON.stringify([project.id, project.character ?? project.source?.character])}
              onSubmit={(event) => {
                event.preventDefault();
                const form = new FormData(event.currentTarget);
                const value = { appearance: String(form.get('appearance')).trim(), persona: String(form.get('persona')).trim() };
                void perform('캐릭터 설정 저장 중', async () => {
                  await update(project, { kind: 'character', value });
                  if (run.live?.projectId === project.id) {
                    run.chat.useSavedPersona(value.persona);
                    run.chat.disconnect();
                  }
                });
              }}>
              <label>외형 설명<textarea name="appearance" maxLength={600}
                defaultValue={(project.character ?? project.source?.character)?.appearance ?? ''} /></label>
              <label>성격과 말투<textarea name="persona" maxLength={600}
                defaultValue={(project.character ?? project.source?.character)?.persona ?? ''} /></label>
              <button disabled={!!busy}>3D 작업본에 설정 저장</button>
            </form>
          </details>
          <ShellRunPanel run={run} project={project} image={image} release2D={release2D}
            savePersona={async (source, previous, persona) => {
              const current = project.character ?? project.source?.character;
              if (token.current || run.live?.id !== source || run.live.projectId !== project.id ||
                  previous !== (current?.persona ?? '')) return false;
              let saved = false;
              await perform('캐릭터 설정 저장 중', async () => {
                await update(project, { kind: 'character', value: { appearance: current?.appearance ?? '', persona } });
                saved = true;
              });
              return saved;
            }} />
          <div className="derived-views">
            <figure>
              <img src={url || undefined} alt="제작에 사용한 정면 원화" />
              <figcaption>관찰된 정면 · 원화 텍스처</figcaption>
            </figure>
            {applied && (
              <DerivedPreview
                volume={applied}
                appearance={project.appearance}
                rig={project.rig.state === 'prepared' ? project.rig : null}
                image={image}
                width={project.texture.width}
                height={project.texture.height}
                angle={angle}
                label="적용된 형상"
              />
            )}
            {pending && (
              <DerivedPreview
                width={project.texture.width}
                height={project.texture.height}
                volume={pending.volume}
                image={image}
                angle={angle}
                label="새 형상 후보"
              />
            )}
          </div>
          <div className="derived-tools">
            <label>
              참고 구도
              <select value={facing} disabled={!!busy} onChange={(e) => setFacing(e.target.value)}>
                <option value="front">정면</option>
                <option value="other">측면·후면·복수 인물</option>
              </select>
            </label>
            <label>
              깊이 {depth.toFixed(2)}
              <input
                type="range"
                min=".05"
                max=".45"
                step=".01"
                value={depth}
                disabled={!!busy}
                onChange={(e) => setDepth(Number(e.target.value))}
              />
            </label>
            <button
              data-derived-generate
              disabled={!!busy || facing !== 'front'}
              onClick={() => void generate()}
            >
              {pending || applied ? '후보 다시 제작' : '입체 후보 제작'}
            </button>
            {canCancel && <button onClick={() => token.current?.abort()}>제작 취소</button>}
          </div>
          {facing !== 'front' && (
            <p>한 캐릭터의 정면만 지원합니다. 정면 참고 그림을 따로 가져오세요.</p>
          )}
          {(pending || applied) && (
            <>
              <p>
                정면에는 원화의 색을 입혔습니다. 깊이·옆면·후면은 추정이며, 겹친 머리카락과 의상은
                하나의 표면으로 이어집니다.
              </p>
              {(pending?.volume.clipped || applied?.clipped) && (
                <p>
                  윤곽이 그림 가장자리에 닿습니다. 잘린 부위는 여백이 있는 정면 그림으로 다시
                  제작하세요.
                </p>
              )}
              <label>
                검토 각도 {angle}°{' '}
                <input
                  aria-label="검토 각도"
                  type="range"
                  min="0"
                  max="360"
                  value={angle}
                  onChange={(e) => setAngle(Number(e.target.value))}
                />
              </label>
              <p>
                형상·재질{' '}
                {applied ? (applied.corrected ? '보정 적용됨' : '적용됨') : '후보 검토 중'} · 정면
                텍스처 준비됨 · 리그{' '}
                {project.rig.state === 'prepared'
                  ? '준비됨'
                  : project.rig.state === 'draft'
                    ? '초안'
                    : '미준비'}{' '}
                · 표정{' '}
                {project.expressions.state === 'prepared'
                  ? project.expressions.presets.length + '개'
                  : project.expressions.state === 'draft'
                    ? '초안'
                    : '미준비'}{' '}
                · 실행 상태는 위 준비 검사에서 확인
              </p>
            </>
          )}
          {pending && (
            <div className="derived-tools">
              <button
                data-derived-apply
                disabled={!!busy || pending.baseRevision !== project.revision - 1}
                onClick={() =>
                  void perform('후보 적용 중', () => update(project, { kind: 'apply' }))
                }
              >
                후보 선택 적용
              </button>
              <button
                disabled={!!busy}
                onClick={() =>
                  void perform('후보 정리 중', () => update(project, { kind: 'discard' }))
                }
              >
                후보 버리기
              </button>
              {pending.baseRevision !== project.revision - 1 && (
                <span>보정 후에는 후보를 다시 제작하세요.</span>
              )}
            </div>
          )}
          {applied && (
            <div className="derived-tools">
              <button
                disabled={!!busy}
                onClick={() => {
                  setError('');
                  setEditing(true);
                }}
              >
                외형·움직임 편집
              </button>
              <label>
                측후면 색{' '}
                <input
                  aria-label="측후면 색"
                  type="color"
                  value={color}
                  disabled={!!busy}
                  onChange={(e) => setColor(e.target.value)}
                />
              </label>
              <button
                disabled={!!busy || (depth === applied.depth && color === applied.backColor)}
                onClick={() =>
                  void perform('보정 저장 중', () =>
                    update(project, { kind: 'correct', depth, backColor: color }),
                  )
                }
              >
                깊이·측후면 색 보정 저장
              </button>
            </div>
          )}
          <button
            disabled={!!busy}
            onClick={() =>
              void perform('3D 파일 저장 중', async () => {
                if (unwrap(await api.save(project.id, project.revision)))
                  setNote('원화 텍스처를 포함한 3D 프로젝트 파일을 저장했습니다.');
              })
            }
          >
            3D 파일로 저장
          </button>
        </>
      )}
      {(busy || note) && <p role="status">{busy || note}</p>}
      {error && <p role="alert">{error}</p>}
    </Modal>
  );
}
