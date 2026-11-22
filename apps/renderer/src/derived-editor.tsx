import { useEffect, useMemo, useRef, useState } from 'react';
import {
  bindingIssues,
  channels,
  landmarks,
  prepareRig,
  resolvePose,
  settings,
  type Appearance,
  type AuthorState,
  type Channel,
  type Landmark,
  type Pose,
  type PosePreset,
  type Region,
  type Surface,
} from '../../../packages/derived-3d/authoring';
import { inspectExtremes } from '../../../packages/derived-3d/inspection';
import type { DerivedProject, Volume } from '../../../packages/derived-3d/model';
import { Modal } from './ui-foundations';
import { DerivedPreview } from './derived-preview';

const names = {
  eye_left: '왼눈',
  eye_right: '오른눈',
  mouth: '입',
  head_yaw: '고개 좌우',
  head_roll: '고개 기울기',
  neck: '목',
};
function Slider({
  label,
  value,
  min,
  max,
  step = 0.01,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (n: number) => void;
}) {
  return (
    <label>
      {label} <output>{Number(value.toFixed(2))}</output>
      <input
        aria-label={label}
        type="range"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(e) => onChange(e.currentTarget.valueAsNumber)}
      />
    </label>
  );
}
function usePreviewPose(input: Partial<Pose>, preset: PosePreset | undefined) {
  const target = useMemo(() => resolvePose(input, preset), [input, preset]);
  const [pose, setPose] = useState<Pose>(target),
    shown = useRef(pose),
    previous = useRef(preset);
  useEffect(() => {
    const duration =
      preset === previous.current
        ? 0
        : (preset?.transitionMs ?? previous.current?.transitionMs ?? 0);
    previous.current = preset;
    const start = performance.now(),
      from = shown.current;
    let frame = 0;
    const advance = (time: number) => {
      const t = duration ? Math.min(1, Math.max(0, (time - start) / duration)) : 1,
        w = t * t * (3 - 2 * t);
      const next = { ...target };
      if (t < 1) for (const k of channels) next[k] = from[k] + (target[k] - from[k]) * w;
      shown.current = next;
      setPose(next);
      if (t < 1) frame = requestAnimationFrame(advance);
    };
    advance(start);
    return () => cancelAnimationFrame(frame);
  }, [target, preset]);
  return pose;
}
interface Props {
  project: DerivedProject;
  volume: Volume;
  image: Blob;
  url: string;
  busy: boolean;
  error: string;
  close: () => void;
  commit: (s: AuthorState) => Promise<boolean>;
}
export function DerivedEditor({ project, volume, image, url, busy, error, close, commit }: Props) {
  const [saved, setSaved] = useState(() => settings(project));
  const [history, setHistory] = useState<{
    past: AuthorState[];
    now: AuthorState;
    future: AuthorState[];
  }>({ past: [], now: saved, future: [] });
  const { now, past, future } = history,
    dirty = now !== saved,
    rig = now.rig.state === 'prepared' ? now.rig : null;
  const [region, setRegion] = useState<Region>('head'),
    [point, setPoint] = useState<Landmark>('eye_left'),
    [angle, setAngle] = useState(0),
    [before, setBefore] = useState(false);
  const [input, setInput] = useState<Partial<Pose>>({}),
    [active, setActive] = useState(''),
    [selected, select] = useState(''),
    [newName, setNewName] = useState('');
  const [message, setMessage] = useState(''),
    [exitPrompt, setExitPrompt] = useState(false);
  const [inspection, setInspection] = useState<Awaited<ReturnType<typeof inspectExtremes>> | null>(
      null,
    ),
    [scanning, setScanning] = useState(false);
  const scan = useRef<AbortController | null>(null),
    drag = useRef(false),
    group = useRef('');
  const presets = now.expressions.state === 'prepared' ? now.expressions.presets : [],
    preset = presets.find((p) => p.id === selected);
  const visible = before ? (past.at(-1) ?? saved) : now,
    visibleRig = visible.rig.state === 'prepared' ? visible.rig : null;
  const visiblePreset =
    visible.expressions.state === 'prepared'
      ? visible.expressions.presets.find((p) => p.id === active)
      : undefined;
  const pose = usePreviewPose(input, visiblePreset);
  const fallback: Surface = { depth: 1, color: volume.backColor, material: 'paint' };
  const surface = now.appearance[region] ?? fallback;
  const issues = rig ? bindingIssues(volume, rig) : [];
  const aspect = project.texture.width / project.texture.height;
  useEffect(() => {
    scan.current?.abort();
    setInspection(null);
    setScanning(false);
    return () => scan.current?.abort();
  }, [
    rig,
    now.appearance.width,
    now.appearance.headWidth,
    now.appearance.head?.depth,
    now.appearance.body?.depth,
    volume,
  ]);
  function edit(next: AuthorState, impact: string, key = '') {
    const merge = drag.current && key !== '' && group.current === key;
    group.current = key;
    setHistory((h) => ({
      past: merge ? h.past : [...h.past.slice(-23), h.now],
      now: next,
      future: [],
    }));
    setMessage(impact);
    setBefore(false);
  }
  function appearance(change: Partial<Appearance>, geometry: boolean, key: string) {
    edit(
      { ...now, appearance: { ...now.appearance, ...change } },
      geometry
        ? '형상과 움직임에 사용할 정점을 다시 계산했습니다. 표정 값과 원화 텍스처를 유지합니다.'
        : '표면 재질을 갱신했습니다. 움직임 기준점과 표정 값을 유지합니다.',
      key,
    );
  }
  function setSurface(change: Partial<Surface>) {
    appearance(
      { [region]: { ...surface, ...change } },
      change.depth !== undefined,
      region + Object.keys(change)[0],
    );
  }
  function prepare() {
    edit(
      {
        ...now,
        rig: prepareRig(volume),
        expressions:
          now.expressions.state === 'prepared'
            ? now.expressions
            : { state: 'prepared', presets: [] },
      },
      '윤곽에 눈·입·목 기준점을 배치했습니다. 원화와 위치를 비교하세요.',
    );
  }
  function movePoint(xy: [number, number], key = '') {
    if (!rig || xy.some((n) => n < 0 || n > 1)) return;
    edit(
      { ...now, rig: { ...rig, points: { ...rig.points, [point]: xy } } },
      '이 기준점에 연결된 움직임을 다시 계산했습니다.',
      key,
    );
  }
  async function inspect() {
    if (!rig) return;
    scan.current?.abort();
    const controller = new AbortController();
    scan.current = controller;
    setScanning(true);
    try {
      const result = await inspectExtremes(volume, aspect, now.appearance, rig, controller.signal);
      if (!controller.signal.aborted) setInspection(result);
    } catch {
      if (!controller.signal.aborted) setMessage('자세 검사를 마치지 못했습니다. 다시 시도하세요.');
    } finally {
      if (!controller.signal.aborted) setScanning(false);
    }
  }
  function replacePreset(next: PosePreset, key = '') {
    edit(
      {
        ...now,
        expressions: {
          state: 'prepared',
          presets: presets.map((p) => (p.id === next.id ? next : p)),
        },
      },
      '표정 설정을 수정했습니다.',
      key,
    );
  }
  function addPreset() {
    const name = newName.trim();
    if (!name || presets.length >= 64) return;
    const next: PosePreset = { id: crypto.randomUUID(), name, transitionMs: 200, values: {} };
    for (const k of channels) next.values[k] = { value: pose[k], locked: true };
    edit(
      { ...now, expressions: { state: 'prepared', presets: [...presets, next] } },
      '현재 보이는 자세로 표정을 만들었습니다.',
    );
    select(next.id);
    setNewName('');
  }
  async function save(leave = false) {
    if (busy) return;
    if (!dirty || (await commit(now))) {
      setSaved(now);
      setMessage('보정을 저장했습니다.');
      setExitPrompt(false);
      if (leave) close();
    }
  }
  function leave() {
    if (!busy) {
      if (dirty) setExitPrompt(true);
      else close();
    }
  }
  return (
    <Modal titleId="derived-edit-title" className="derived-panel derived-editor" onClose={leave}>
      <h2 id="derived-edit-title">3D 외형·움직임 편집</h2>
      <p>
        {project.name} · {dirty ? '저장할 변경 있음' : '저장됨'}
      </p>
      <fieldset
        disabled={busy}
        onPointerDown={() => {
          drag.current = true;
          group.current = '';
        }}
        onPointerUp={() => {
          drag.current = false;
        }}
        onPointerCancel={() => {
          drag.current = false;
        }}
        onKeyDown={() => {
          drag.current = false;
        }}
      >
        <div className="derived-workspace">
          <div className="derived-comparison">
            <div className="derived-views">
              <figure>
                <div className="derived-reference">
                  <img src={url} alt="기준점과 비교할 정면 원화" />
                  {visibleRig && (
                    <svg
                      viewBox={'0 0 ' + project.texture.width + ' ' + project.texture.height}
                      aria-label="정면 움직임 기준점"
                      onClick={(e) => {
                        const matrix = e.currentTarget.getScreenCTM();
                        if (!matrix || busy || before) return;
                        const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(
                          matrix.inverse(),
                        );
                        movePoint([p.x / project.texture.width, p.y / project.texture.height]);
                      }}
                    >
                      {landmarks.map((k) => (
                        <circle
                          key={k}
                          cx={visibleRig.points[k][0] * project.texture.width}
                          cy={visibleRig.points[k][1] * project.texture.height}
                          r={Math.min(project.texture.width, project.texture.height) * 0.014}
                          fill={k === point ? '#ffd66b' : '#44e7ff'}
                          stroke="#19202c"
                          strokeWidth={
                            Math.min(project.texture.width, project.texture.height) * 0.005
                          }
                        />
                      ))}
                    </svg>
                  )}
                </div>
                <figcaption>
                  정면 원화 {rig && '· 그림을 눌러 선택한 기준점(노란색)을 옮깁니다.'}
                </figcaption>
              </figure>
              <DerivedPreview
                volume={volume}
                image={image}
                width={project.texture.width}
                height={project.texture.height}
                angle={angle}
                appearance={visible.appearance}
                rig={visibleRig}
                pose={pose}
                label={before ? '직전 보정 상태' : '현재 보정 상태'}
              />
            </div>
            <div className="derived-tools">
              {(
                [
                  ['정면', 0],
                  ['왼쪽 측면', 90],
                  ['후면', 180],
                  ['오른쪽 측면', 270],
                ] as const
              ).map(([label, a]) => (
                <button key={a} aria-pressed={angle === a} onClick={() => setAngle(a)}>
                  {label}
                </button>
              ))}
              <Slider
                label="회전 각도"
                value={angle}
                min={0}
                max={360}
                step={1}
                onChange={setAngle}
              />
              <button
                disabled={!past.length && !dirty}
                aria-pressed={before}
                onClick={() => setBefore(!before)}
              >
                {before ? '현재 보정 보기' : '직전 보정과 비교'}
              </button>
            </div>
          </div>
          <div className="derived-controls">
            <h3>비율과 추정 표면</h3>
            <div className="derived-tools">
              <Slider
                label="전체 너비"
                value={now.appearance.width}
                min={0.75}
                max={1.25}
                onChange={(width) => appearance({ width }, true, 'width')}
              />
              <Slider
                label="머리 너비"
                value={now.appearance.headWidth}
                min={0.75}
                max={1.25}
                onChange={(headWidth) => appearance({ headWidth }, true, 'headWidth')}
              />
              <Slider
                label="원화 채도"
                value={now.appearance.saturation}
                min={0}
                max={1.5}
                onChange={(saturation) => appearance({ saturation }, false, 'saturation')}
              />
            </div>
            <div className="derived-tools">
              <label>
                추정 영역
                <select value={region} onChange={(e) => setRegion(e.target.value as Region)}>
                  <option value="head">머리 측후면</option>
                  <option value="body">몸통 측후면</option>
                </select>
              </label>
              <Slider
                label="영역 두께"
                value={surface.depth}
                min={0.5}
                max={1.6}
                onChange={(depth) => setSurface({ depth })}
              />
              <label>
                영역 색
                <input
                  type="color"
                  aria-label="영역 색"
                  value={surface.color}
                  onChange={(e) => setSurface({ color: e.target.value })}
                />
              </label>
              <label>
                표면 대체
                <select
                  aria-label="표면 대체"
                  value={surface.material}
                  onChange={(e) => setSurface({ material: e.target.value as Surface['material'] })}
                >
                  <option value="paint">선택한 색</option>
                  <option value="projection">정면 원화 투영</option>
                </select>
              </label>
              <button
                disabled={!now.appearance[region]}
                onClick={() => appearance({ [region]: null }, true, '')}
              >
                영역 기본값 복원
              </button>
            </div>
            <h3>움직임 구조</h3>
            <p>
              정면 윤곽에서 기준점을 추정합니다. 눈과 입은 원화 표면을 변형하며, 입
              안쪽·뒷머리·의상의 독립 움직임은 지원하지 않습니다.
            </p>
            <button onClick={prepare}>
              {rig
                ? '기준점 자동 재배치'
                : now.rig.state === 'draft'
                  ? '기존 초안을 자동 구조로 교체'
                  : '움직임 자동 준비'}
            </button>
            {rig && (
              <>
                <div className="derived-tools">
                  <label>
                    보정 기준점
                    <select
                      aria-label="보정 기준점"
                      value={point}
                      onChange={(e) => setPoint(e.target.value as Landmark)}
                    >
                      {landmarks.map((k) => (
                        <option key={k} value={k}>
                          {names[k]}
                        </option>
                      ))}
                    </select>
                  </label>
                  {(['가로 위치', '세로 위치'] as const).map((label, axis) => (
                    <Slider
                      key={axis}
                      label={label}
                      min={0}
                      max={1}
                      step={0.005}
                      value={rig.points[point][axis]!}
                      onChange={(value) => {
                        const xy: [number, number] = [...rig.points[point]];
                        xy[axis] = value;
                        movePoint(xy, point + axis);
                      }}
                    />
                  ))}
                  <Slider
                    label="변형 강도"
                    min={0.15}
                    max={1}
                    value={rig.strength}
                    onChange={(strength) =>
                      edit(
                        { ...now, rig: { ...rig, strength } },
                        '움직임의 변형 강도를 바꿨습니다.',
                        'strength',
                      )
                    }
                  />
                </div>
                {issues.length > 0 && (
                  <p>
                    연결 확인 필요 · {issues.map((k) => names[k]).join(', ')}. 기준점을 원화 위의
                    해당 부위로 옮기세요.
                  </p>
                )}
                <h3>움직임 시험</h3>
                <p>
                  슬라이더로 추적 입력을 모의합니다. 현재 적용값 ·{' '}
                  {channels.map((k) => names[k] + ' ' + pose[k].toFixed(2)).join(' / ')}
                </p>
                <div className="derived-tools">
                  {channels.map((k) => (
                    <Slider
                      key={k}
                      label={names[k] + ' 입력'}
                      min={k.startsWith('head') ? -1 : 0}
                      max={1}
                      value={input[k] ?? pose[k]}
                      onChange={(n) => setInput({ ...input, [k]: n })}
                    />
                  ))}
                  <button onClick={() => setInput({})}>모의 추적 입력 해제</button>
                </div>
                <button disabled={scanning} onClick={() => void inspect()}>
                  {scanning ? '자세 검사 중' : '극단 자세 검사'}
                </button>
                {inspection && (
                  <div data-inspection>
                    <p>
                      다섯 자세의 표면 늘어짐·접힘과 앞뒤 표면 관통을 검사했습니다. 문제 부위의
                      기준점이나 변형 강도를 조정한 뒤 다시 검사하세요.
                    </p>
                    <ul>
                      {inspection.results.map((r) => (
                        <li key={r.name}>
                          {r.name} · 늘어짐 {r.stretches} · 접힘 {r.folds} · 관통 {r.penetrations}{' '}
                          <button
                            onClick={() => {
                              setActive('');
                              setBefore(false);
                              setInput(r.pose);
                            }}
                          >
                            {r.name} 보기
                          </button>
                        </li>
                      ))}
                    </ul>
                    <p>
                      기준점 연결 ·{' '}
                      {inspection.bindings.map((k) => names[k]).join(', ') || '이상 없음'}
                    </p>
                  </div>
                )}
                <h3>표정</h3>
                <p>
                  잠근 값이 모의 추적 입력보다 우선합니다. 잠금을 풀면 입력이 없는 채널에만 표정
                  값을 적용합니다.
                </p>
                <div className="derived-tools">
                  <label>
                    새 표정 이름
                    <input
                      aria-label="새 표정 이름"
                      maxLength={120}
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                    />
                  </label>
                  <button disabled={!newName.trim() || presets.length >= 64} onClick={addPreset}>
                    현재 자세로 표정 추가
                  </button>
                  <label>
                    편집할 표정
                    <select
                      aria-label="편집할 표정"
                      value={preset?.id ?? ''}
                      onChange={(e) => select(e.target.value)}
                    >
                      <option value="">표정 선택</option>
                      {presets.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                {preset && (
                  <>
                    <div className="derived-tools">
                      <label>
                        표정 이름
                        <input
                          aria-label="표정 이름"
                          maxLength={120}
                          value={preset.name}
                          onChange={(e) => {
                            if (e.target.value.trim())
                              replacePreset({ ...preset, name: e.target.value });
                          }}
                        />
                      </label>
                      <Slider
                        label="전환 시간(ms)"
                        min={0}
                        max={3000}
                        step={50}
                        value={preset.transitionMs}
                        onChange={(transitionMs) =>
                          replacePreset({ ...preset, transitionMs }, 'transition')
                        }
                      />
                    </div>
                    {channels.map((k) => {
                      const val = preset.values[k];
                      const change = (value: PosePreset['values'][Channel]) => {
                        const values = { ...preset.values };
                        if (value) values[k] = value;
                        else delete values[k];
                        replacePreset({ ...preset, values }, 'value' + k);
                      };
                      return (
                        <div className="derived-channel" key={k}>
                          <label>
                            <input
                              type="checkbox"
                              checked={!!val}
                              disabled={!!val && Object.keys(preset.values).length === 1}
                              onChange={() =>
                                change(val ? undefined : { value: pose[k], locked: true })
                              }
                            />
                            {names[k]} 포함
                          </label>
                          {val && (
                            <>
                              <Slider
                                label={names[k] + ' 표정 값'}
                                value={val.value}
                                min={k.startsWith('head') ? -1 : 0}
                                max={1}
                                onChange={(value) => change({ ...val, value })}
                              />
                              <label>
                                <input
                                  type="checkbox"
                                  checked={val.locked}
                                  onChange={() => change({ ...val, locked: !val.locked })}
                                />
                                값 잠금
                              </label>
                            </>
                          )}
                        </div>
                      );
                    })}
                    <div className="derived-tools">
                      <button onClick={() => setActive(preset.id)}>선택 표정 적용</button>
                      <button
                        onClick={() => {
                          edit(
                            {
                              ...now,
                              expressions: {
                                state: 'prepared',
                                presets: presets.filter((p) => p.id !== preset.id),
                              },
                            },
                            '표정을 삭제했습니다.',
                          );
                        }}
                      >
                        선택 표정 삭제
                      </button>
                    </div>
                  </>
                )}
                <p>적용 중인 표정 · {visiblePreset?.name ?? '기본 자세'}</p>
                <button disabled={!visiblePreset} onClick={() => setActive('')}>
                  표정 해제
                </button>
              </>
            )}
          </div>
        </div>
        <hr />
        <div className="derived-tools">
          <button
            disabled={!past.length}
            onClick={() => {
              setBefore(false);
              setHistory({ past: past.slice(0, -1), now: past.at(-1)!, future: [now, ...future] });
              setMessage('직전 편집을 취소했습니다.');
            }}
          >
            실행 취소
          </button>
          <button
            disabled={!future.length}
            onClick={() => {
              setBefore(false);
              setHistory({ past: [...past, now], now: future[0]!, future: future.slice(1) });
              setMessage('편집을 다시 적용했습니다.');
            }}
          >
            다시 실행
          </button>
          <button disabled={!dirty} onClick={() => void save()}>
            보정 저장
          </button>
          <button onClick={leave}>제작으로 돌아가기</button>
        </div>
        {exitPrompt && (
          <div className="derived-tools">
            <span>저장할 변경이 있습니다.</span>
            <button onClick={() => void save(true)}>저장하고 돌아가기</button>
            <button onClick={close}>변경 버리고 돌아가기</button>
            <button onClick={() => setExitPrompt(false)}>계속 편집</button>
          </div>
        )}
      </fieldset>
      <p role="status">{busy ? '저장 중' : message}</p>
      {error && <p role="alert">{error}</p>}
    </Modal>
  );
}
