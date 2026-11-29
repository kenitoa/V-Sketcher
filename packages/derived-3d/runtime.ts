import { checkVolume, validate, type DerivedProject, type Volume } from './model';
import {
  bindingIssues,
  channels,
  checkAppearance,
  checkPresets,
  checkRig,
  neutralPose,
  originalAppearance,
  resolvePose,
  type Channel,
  type Appearance,
  type Pose,
  type PosePreset,
  type ShellRig,
  type Surface,
} from './authoring';

export interface ShellScene {
  kind: 'shell/1';
  width: number;
  height: number;
  volume: Volume;
  appearance: Appearance;
  rig: ShellRig;
}
export function readiness(p: DerivedProject) {
  const blocks: string[] = [],
    warnings: string[] = [];
  if (!p.applied) blocks.push('먼저 입체 후보를 적용하세요.');
  if (p.rig.state !== 'prepared') blocks.push('외형·움직임 편집에서 움직임을 준비하고 저장하세요.');
  if (p.applied) {
    try {
      checkVolume(p.applied, p.texture);
    } catch {
      blocks.push('형상 격자·기본 재질 또는 원화 연결이 손상됐습니다.');
    }
  }
  if (p.appearance) {
    try {
      checkAppearance(p.appearance);
    } catch {
      blocks.push('표면의 색·재질 또는 비율을 확인하세요.');
    }
  }
  if (p.rig.state === 'prepared') {
    try {
      checkRig(p.rig);
    } catch {
      blocks.push('움직임 기준점 또는 강도를 확인하세요.');
    }
  }
  if (p.expressions.state === 'prepared') {
    try {
      checkPresets(p.expressions.presets);
    } catch {
      blocks.push('표정 범위·값 또는 잠금 설정을 확인하세요.');
    }
  }
  if (!blocks.length) {
    try {
      validate(p);
    } catch {
      blocks.push('원화 리소스와 프로젝트 정보를 확인하세요.');
    }
  }
  if (
    !blocks.length &&
    p.applied &&
    p.rig.state === 'prepared' &&
    bindingIssues(p.applied, p.rig).length
  )
    blocks.push('움직임 기준점 연결을 보정하세요.');
  if (p.expressions.state !== 'prepared' || !p.expressions.presets.length)
    warnings.push('저장 표정이 없습니다. 추적과 기본 자세를 사용할 수 있습니다.');
  if (p.candidate) warnings.push('검토 중인 후보는 실행에 포함되지 않습니다.');
  return { blocks, warnings };
}
export function shellScene(p: DerivedProject): ShellScene {
  if (readiness(p).blocks.length || !p.applied || p.rig.state !== 'prepared')
    throw Error('E_3D_READY');
  const { method, reference, rows, depth, backColor, clipped } = p.applied;
  const { width, headWidth, saturation, head, body } = p.appearance ?? originalAppearance;
  const { eye_left, eye_right, mouth, neck } = p.rig.points;
  const surface = (s: Surface | null) =>
    s ? { depth: s.depth, color: s.color, material: s.material } : null;
  // Project files may carry editor-only metadata. Only the render fields cross the output boundary.
  return {
    kind: 'shell/1',
    width: p.texture.width,
    height: p.texture.height,
    volume: { method, reference, rows, depth, backColor, clipped },
    appearance: { width, headWidth, saturation, head: surface(head), body: surface(body) },
    rig: {
      state: 'prepared',
      method: p.rig.method,
      strength: p.rig.strength,
      points: { eye_left, eye_right, mouth, neck },
    },
  };
}
export function assertShell(s: ShellScene) {
  if (
    s.kind !== 'shell/1' ||
    ![s.width, s.height].every((n) => Number.isInteger(n) && n >= 32 && n <= 4096) ||
    !/^([a-f0-9]{64})$/.test(s.volume.reference)
  )
    throw Error('E_3D_FORMAT');
  checkVolume(s.volume, { width: s.width, height: s.height, sha256: s.volume.reference });
  checkAppearance(s.appearance);
  checkRig(s.rig);
}
export const shellTexture = (s: ShellScene) => 'assets/' + s.volume.reference + '.png';
const ranges = Object.fromEntries(
  channels.map((k) => [
    k,
    { id: k, min: k.startsWith('head') ? -1 : 0, max: 1, baseline: neutralPose[k] },
  ]),
) as Record<Channel, { id: string; min: number; max: number; baseline: number }>;
export const shellRange = (key: Channel) => ranges[key];
type Input = 'camera' | 'microphone';
export class ShellSignals {
  cameraLive = false;
  microphoneLive = false;
  synthetic = { camera: false, microphone: false, paused: false };
  readonly controls = {
    recoveryEnabled: true,
    clearInput: (source: Input) => {
      delete this.packets[source];
    },
  };
  private packets: Partial<Record<Input, { values: ReadonlyMap<string, number>; time: number }>> =
    {};
  private preset: PosePreset | undefined;
  private fade: { from: Pose; start: number; duration: number } | null = null;
  blink = false;
  hold = false;
  mouth: 'microphone' | 'camera' = 'microphone';
  private feed(source: Input, values: ReadonlyMap<string, number>, time: number) {
    if (!Number.isFinite(time) || time < 0 || time <= (this.packets[source]?.time ?? -1))
      return false;
    this.packets[source] = { values, time };
    return true;
  }
  feedCamera(v: ReadonlyMap<string, number>, t: number) {
    return this.feed('camera', v, t);
  }
  feedMicrophone(v: ReadonlyMap<string, number>, t: number) {
    return this.feed('microphone', v, t);
  }
  expression(next: PosePreset | undefined, time: number) {
    const from = this.frame(time),
      duration = next?.transitionMs ?? this.preset?.transitionMs ?? 0;
    this.preset = next;
    this.fade = duration ? { from, start: time, duration } : null;
  }
  frame(time: number, character?: import('../execution/character-chat').CharacterMotion): Pose {
    if (this.hold) return neutralPose;
    const input: Partial<Pose> = {};
    const fresh = (source: Input) => {
      const v = this.packets[source];
      return v && time >= v.time && time - v.time <= 300 ? v.values : undefined;
    };
    const camera = fresh('camera'),
      mic = fresh('microphone');
    for (const k of channels) {
      const value =
        k === 'mouth'
          ? this.mouth === 'microphone'
            ? (mic?.get(k) ?? camera?.get(k))
            : (camera?.get(k) ?? mic?.get(k))
          : camera?.get(k);
      const ai = k === 'mouth' || k === 'head_roll' ? character?.motion(time, k) : undefined;
      if (ai !== undefined) input[k] = ai;
      else if (value !== undefined && Number.isFinite(value))
        input[k] = Math.min(1, Math.max(ranges[k].min, value));
      else if (this.blink && k.startsWith('eye'))
        input[k] = Math.min(1, Math.abs((time % 3400) - 1700) / 100);
    }
    const pose = resolvePose(input, this.preset);
    if (this.fade) {
      const t = Math.min(1, Math.max(0, (time - this.fade.start) / this.fade.duration)),
        w = t * t * (3 - 2 * t);
      if (t >= 1) this.fade = null;
      else
        for (const k of channels) pose[k] = this.fade.from[k] + (pose[k] - this.fade.from[k]) * w;
    }
    return pose;
  }
}
