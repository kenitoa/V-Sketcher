import { useEffect, useMemo, useRef, useState } from 'react';
import { shortcutSlot } from '../../../packages/expression-control';
import { readiness } from '../../../packages/derived-3d/runtime';
import type { DerivedProject } from '../../../packages/derived-3d/model';
import type { ShellRun } from './shell-run';
import { BroadcastPanel } from './broadcast-panel';
import { CharacterChatPanel, DialogueCaption } from './character-chat-panel';
export function ShellRunPanel({
  run: r,
  project,
  image,
  release2D,
  savePersona,
}: {
  run: ShellRun;
  project: DerivedProject;
  image: Blob;
  release2D: () => Promise<void>;
  savePersona: (source: string, previous: string, value: string) => Promise<boolean>;
}) {
  const [, refresh] = useState(0),
    host = useRef<HTMLDivElement>(null);
  const [cam, setCam] = useState(''),
    [mic, setMic] = useState(''),
    [devices, setDevices] = useState<MediaDeviceInfo[]>([]);
  const checks = useMemo(() => readiness(project), [project]);
  const [deviceOptions, setDeviceOptions] = useState(false);
  useEffect(() => {
    let alive = true;
    const list = () =>
      void navigator.mediaDevices
        .enumerateDevices()
        .then((v) => {
          if (alive) setDevices(v);
        })
        .catch(() => {});
    if (deviceOptions) {
      list();
      navigator.mediaDevices?.addEventListener('devicechange', list);
    }
    const timer = deviceOptions ? setInterval(() => refresh((n) => n + 1), 400) : undefined;
    const off = r.subscribe(() => refresh((n) => n + 1));
    return () => {
      alive = false;
      clearInterval(timer);
      off();
      if (deviceOptions) navigator.mediaDevices?.removeEventListener('devicechange', list);
    };
  }, [r, deviceOptions]);
  useEffect(() => {
    const h = host.current;
    if (h) h.appendChild(r.host);
    return () => {
      if (h?.contains(r.host)) r.host.remove();
    };
  }, [r, r.live !== null]);
  const live = r.live;
  return (
    <section
      data-shell-run
      onKeyDown={(event) => {
        if (!live) return;
        const target = event.target as HTMLElement;
        const slot = shortcutSlot(
          event.nativeEvent,
          target.isContentEditable || !!target.closest('input,textarea,select'),
        );
        if (slot === null) return;
        const id = slot === 0 ? '' : live.presets[slot - 1]?.id;
        if (id === undefined) return;
        event.preventDefault();
        r.expression(id);
      }}
    >
      <h3>3D 실행·방송</h3>
      {checks.blocks.map((v) => (
        <p key={v}>실행 차단 · {v}</p>
      ))}
      {checks.warnings.map((v) => (
        <p key={v}>주의 · {v}</p>
      ))}
      <p>
        작업본 r{project.revision} · {live ? '실행본 r' + live.revision : '실행 대기'}
        {live &&
          (live.projectId !== project.id
            ? ' · 다른 캐릭터가 실행 중입니다. 캐릭터를 바꾸려면 실행을 종료하세요.'
            : live.revision !== project.revision
              ? ' · 새 보정 있음'
              : '')}
      </p>
      <button
        disabled={
          r.busy ||
          !!checks.blocks.length ||
          (!!live && (live.projectId !== project.id || live.revision === project.revision))
        }
        onClick={() => void r.apply(project, image, release2D)}
      >
        {live ? '저장한 보정 반영' : '3D 실행 시작'}
      </button>
      {r.error && <p role="alert">{r.error}</p>}
      {live && (
        <>
          <button onClick={() => void r.stop()}>3D 실행 종료</button>
          <div ref={host} className="shell-run-preview" />
          {!r.hidden && <DialogueCaption chat={r.chat} />}
          <CharacterChatPanel key={live.projectId} chat={r.chat} name={live.name} savePersona={savePersona} derived />
          <div className="derived-tools">
            <label>
              실행 품질
              <select
                aria-label="실행 품질"
                value={r.fps}
                onChange={(e) => {
                  r.fps = Number(e.target.value) as 15 | 30;
                  r.notify();
                }}
              >
                <option value="30">30 FPS</option>
                <option value="15">15 FPS</option>
              </select>
            </label>
            <label>
              실행 표정
              <select
                aria-label="실행 표정"
                value={r.activeExpression}
                onChange={(e) => r.expression(e.target.value)}
              >
                <option value="">표정 해제</option>
                {live.presets.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <input
                type="checkbox"
                checked={r.signals.blink}
                onChange={(e) => {
                  r.signals.blink = e.target.checked;
                  r.notify();
                }}
              />
              자동 깜빡임
            </label>
            <button
              aria-pressed={r.signals.hold}
              onClick={() => {
                r.signals.hold = !r.signals.hold;
                r.notify();
              }}
            >
              {r.signals.hold ? '기본 자세 해제' : '기본 자세 고정'}
            </button>
            <button
              aria-pressed={r.hidden}
              onClick={() => {
                r.hidden = !r.hidden;
                r.notify();
              }}
            >
              {r.hidden ? '캐릭터 다시 표시' : '캐릭터 숨김'}
            </button>
          </div>
          {live.presets.length > 0 && (
            <p>
              실행 패널에서 Ctrl+Alt+Shift와 1~3을 함께 눌러 해당 순서의 표정을 적용하고 0으로
              해제할 수 있습니다.
            </p>
          )}
          <details onToggle={e => setDeviceOptions(e.currentTarget.open)}>
            <summary>선택 장치 · 얼굴과 음성 입력</summary>
            <label>
              입 입력 우선
              <select
                aria-label="입 입력 우선"
                value={r.signals.mouth}
                onChange={(e) => {
                  r.signals.mouth = e.target.value as 'camera' | 'microphone';
                  r.notify();
                }}
              >
                <option value="microphone">마이크</option>
                <option value="camera">카메라</option>
              </select>
            </label>
            <p>
              잠근 표정 값이 입력보다 우선합니다. 입은 선택한 장치의 입력이 끊기면 다른 장치를
              사용합니다. 얼굴 입력이 300ms 이상 없으면 기본 자세 또는 적용 중인 표정으로 돌아갑니다.
            </p>
            <div className="derived-tools">
              {(['camera', 'microphone'] as const).map((kind) => {
                const camera = kind === 'camera',
                  d = camera ? r.camera : r.mic,
                  label = camera ? '카메라' : '마이크',
                  id = camera ? cam : mic;
                return (
                  <div key={kind}>
                    <label>
                      {label}
                      <select value={id} onChange={(e) => (camera ? setCam : setMic)(e.target.value)}>
                        <option value="">기본 장치</option>
                        {devices
                          .filter(
                            (v) => v.kind === (camera ? 'videoinput' : 'audioinput') && v.deviceId,
                          )
                          .map((v, i) => (
                            <option key={v.deviceId} value={v.deviceId}>
                              {v.label || label + ' ' + (i + 1)}
                            </option>
                          ))}
                      </select>
                    </label>
                    <button
                      disabled={d.state === 'connecting' || d.state === 'open'}
                      onClick={() => void d.start(id)}
                    >
                      {label} 연결
                    </button>
                    <button disabled={d.state === 'idle'} onClick={() => void d.stop()}>
                      {label} 중지
                    </button>
                    <span>
                      {d.state === 'failed'
                        ? '연결 실패 · 장치와 권한 확인 후 재연결'
                        : d.state === 'open'
                          ? '연결됨'
                          : d.state === 'connecting'
                            ? '연결 중'
                            : '꺼짐'}
                    </span>
                  </div>
                );
              })}
            </div>
            <p data-shell-input>
              얼굴 {r.camera.selected ? '검출' : '대기'} · 카메라 {r.camera.frames}프레임 · 음성{' '}
              {r.mic.blocks}블록 · 입 반응 {r.mic.mouth.toFixed(2)}
            </p>
            <button disabled={!r.camera.selected} onClick={() => r.camera.beginCalibration()}>
              정면 중립 측정
            </button>
            <button
              disabled={!r.camera.calibration.candidate}
              onClick={() => void r.camera.applyCalibration()}
            >
              중립 보정 적용
            </button>
            {r.camera.calibration.state === 'collecting' && (
              <p>{r.camera.calibration.reason || '정면을 보고 입을 다문 채 잠시 기다리세요.'}</p>
            )}
            {r.camera.calibration.state === 'failed' && (
              <p role="alert">{r.camera.calibration.reason}</p>
            )}
            {r.camera.state === 'open' && r.camera.profile && <p>이 카메라의 중립 보정 적용됨</p>}
            {r.camera.result && r.camera.result.faces.length > 1 && (
              <label>
                추적할 얼굴
                <select
                  defaultValue=""
                  onChange={(e) => {
                    const face = r.camera.result?.faces[Number(e.target.value)];
                    if (face) r.camera.select(face.box);
                  }}
                >
                  <option value="" disabled>
                    얼굴 선택
                  </option>
                  {r.camera.result.faces.map((f, i) => (
                    <option key={i} value={i}>
                      {i + 1} · 화면 가로 위치 {Math.round(f.box.x * 100)}%
                    </option>
                  ))}
                </select>
              </label>
            )}
          </details>
          <BroadcastPanel runtime={{ active: true, lease: { requestId: live.id } }} />
        </>
      )}
    </section>
  );
}
