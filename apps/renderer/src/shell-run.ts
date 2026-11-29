import { CameraRuntime } from './camera-runtime';
import { CharacterDialogue } from './character-dialogue';
import { MicrophoneRuntime } from './microphone-runtime';
import { ShellSurface } from './shell-surface';
import {
  ShellSignals,
  shellRange,
  shellScene,
  type ShellScene,
} from '../../../packages/derived-3d/runtime';
import { defaultTracking } from '../../../packages/tracking';
import { neutralPose, type PosePreset } from '../../../packages/derived-3d/authoring';
import type { DerivedProject } from '../../../packages/derived-3d/model';

type Live = {
  id: string;
  name: string;
  projectId: string;
  revision: number;
  scene: ShellScene;
  surface: ShellSurface;
  presets: PosePreset[];
};
function dispose(s: ShellSurface) {
  s.dispose();
  s.gl.getExtension('WEBGL_lose_context')?.loseContext();
}
export class ShellRun {
  readonly chat = new CharacterDialogue(window.studio.character, localStorage);
  readonly signals = new ShellSignals();
  readonly tracking = defaultTracking();
  readonly camera = new CameraRuntime(this.signals, (mapper, face, profile, time) =>
    mapper.mapChannels(face.values, profile, time, this.tracking, shellRange),
  );
  readonly mic = new MicrophoneRuntime(this.signals, true);
  readonly host = document.createElement('div');
  live: Live | null = null;
  busy = false;
  error = '';
  hidden = false;
  fps: 15 | 30 = 30;
  activeExpression = '';
  frames = 0;
  private owner = '';
  private epoch = 0;
  private animation = 0;
  private nextPaint = 0;
  private listeners = new Set<() => void>();
  subscribe = (fn: () => void) => {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  };
  notify() {
    this.listeners.forEach((f) => f());
  }
  expression(id: string) {
    const preset = this.live?.presets.find((p) => p.id === id);
    this.activeExpression = preset?.id ?? '';
    this.signals.expression(preset, performance.now());
    this.notify();
  }
  async apply(p: DerivedProject, image: Blob, release2D: () => Promise<void>) {
    if (this.busy) return;
    const epoch = ++this.epoch,
      prior = this.live;
    this.error = '';
    this.busy = true;
    this.notify();
    let surface: ShellSurface | undefined;
    const owner = this.owner || crypto.randomUUID();
    this.owner = owner;
    this.camera.owner = this.mic.owner = owner;
    try {
      if (prior && p.id !== prior.projectId) throw Error('E_3D_BUSY');
      const scene = shellScene(p);
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = 480;
      canvas.setAttribute('aria-label', '3D 실행 캐릭터');
      surface = new ShellSurface(canvas);
      await surface.load(image, scene.width, scene.height);
      surface.draw({ ...scene, pose: neutralPose, angle: 0 });
      if (surface.gl.getError() !== 0 || surface.gl.isContextLost()) throw Error('E_3D_RESOURCE');
      if (epoch !== this.epoch) return;
      if (!prior) await release2D();
      if (epoch !== this.epoch) return;
      const reply = await window.studio.derived.activate(
        p.id,
        p.revision,
        owner,
        prior?.id ?? null,
      );
      if (!reply.ok) throw Error(reply.code);
      if (epoch !== this.epoch) {
        await window.studio.derived.stopRun(owner);
        return;
      }
      this.live = {
        id: reply.value,
        name: p.name,
        projectId: p.id,
        revision: p.revision,
        scene,
        surface,
        presets: p.expressions.state === 'prepared' ? p.expressions.presets : [],
      };
      surface = undefined;
      this.chat.bind(reply.value, p.id, (p.character ?? p.source?.character)?.persona);
      this.camera.owner = this.mic.owner = owner;
      this.host.replaceChildren(canvas);
      if (prior) dispose(prior.surface);
      this.expression(this.activeExpression);
      if (!this.animation) {
        this.frames = 0;
        this.nextPaint = 0;
        this.tick(performance.now());
      }
    } catch (e) {
      if (epoch === this.epoch) {
        const code = e instanceof Error ? e.message : '';
        this.error =
          code === 'E_3D_STALE'
            ? '저장 리비전이 바뀌었습니다. 최신 저장본을 다시 여세요.'
            : code === 'E_3D_BUSY'
              ? '다른 실행이 준비 중입니다. 잠시 후 다시 시도하세요.'
              : code === 'E_3D_READY'
                ? '실행 준비 검사에서 차단 항목을 확인하세요.'
                : '원화 리소스를 읽거나 3D 화면을 준비하지 못했습니다. 정상 저장본과 그래픽 장치를 확인하세요.';
      }
    } finally {
      if (surface) dispose(surface);
      if (epoch === this.epoch) {
        this.busy = false;
        this.notify();
      }
    }
  }
  private tick = (time: number) => {
    const live = this.live;
    if (!live) return;
    if (time + 1 >= this.nextPaint) {
      const step = 1000 / this.fps;
      this.nextPaint = this.nextPaint > time - step ? this.nextPaint + step : time + step;
      const pose = this.signals.frame(time, this.chat),
        gl = live.surface.gl;
      try {
        if (this.hidden) {
          gl.disable(gl.SCISSOR_TEST);
          gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        } else live.surface.draw({ ...live.scene, angle: 0, pose });
      } catch {
        this.error = '3D 렌더링 장치를 사용할 수 없습니다. 실행을 다시 시작하세요.';
        void this.stop();
        return;
      }
      const caption = this.chat.caption(time);
      window.studio.broadcast.frame({
        sourceId: live.id,
        seq: ++this.frames,
        parameters: pose,
        hidden: this.hidden,
        ...(!this.hidden && caption ? { caption } : {}),
      });
    }
    this.animation = requestAnimationFrame(this.tick);
  };
  async stop() {
    this.chat.bind('', '');
    ++this.epoch;
    const owner = this.owner;
    this.owner = '';
    cancelAnimationFrame(this.animation);
    this.animation = 0;
    if (this.live) dispose(this.live.surface);
    this.live = null;
    this.host.replaceChildren();
    this.hidden = false;
    this.signals.hold = this.signals.blink = false;
    this.signals.mouth = 'microphone';
    this.activeExpression = '';
    this.signals.expression(undefined, 0);
    this.busy = false;
    if (owner) {
      this.camera.stop();
      await Promise.allSettled([
        this.camera.stopped(),
        this.mic.stop(),
        window.studio.derived.stopRun(owner),
      ]);
    }
    this.notify();
  }
}
