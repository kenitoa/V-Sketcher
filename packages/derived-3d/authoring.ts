import type { DerivedProject, Volume } from './model';
import { NEUTRAL, type Parameters } from '../scene-core';

export const channels = ['eye_left', 'eye_right', 'mouth', 'head_yaw', 'head_roll'] as const;
export type Channel = (typeof channels)[number];
export const landmarks = ['eye_left', 'eye_right', 'mouth', 'neck'] as const;
export type Landmark = (typeof landmarks)[number];
export type Point = [number, number];
export type Region = 'head' | 'body';
export interface Surface {
  depth: number;
  color: string;
  material: 'paint' | 'projection';
}
export interface Appearance {
  width: number;
  headWidth: number;
  saturation: number;
  head: Surface | null;
  body: Surface | null;
}
export interface ShellRig {
  state: 'prepared';
  method: 'shell/1';
  points: Record<Landmark, Point>;
  strength: number;
}
export interface PosePreset {
  id: string;
  name: string;
  transitionMs: number;
  values: Partial<Record<Channel, { value: number; locked: boolean }>>;
}
export type AuthorState = Pick<DerivedProject, 'rig' | 'expressions'> & { appearance: Appearance };
export const originalAppearance: Appearance = {
  width: 1,
  headWidth: 1,
  saturation: 1,
  head: null,
  body: null,
};
export const neutralPose = NEUTRAL;
export type Pose = Parameters;
export function settings(p: DerivedProject): AuthorState {
  return { appearance: p.appearance ?? originalAppearance, rig: p.rig, expressions: p.expressions };
}
const bounded = (x: number, lo: number, hi: number) => Number.isFinite(x) && x >= lo && x <= hi;
function check(ok: unknown): asserts ok {
  if (!ok) throw Error('E_3D_AUTHOR');
}
export function checkAppearance(s: Appearance) {
  check(
    s &&
      bounded(s.width, 0.75, 1.25) &&
      bounded(s.headWidth, 0.75, 1.25) &&
      bounded(s.saturation, 0, 1.5),
  );
  for (const region of [s.head, s.body])
    if (region !== null)
      check(
        region &&
          bounded(region.depth, 0.5, 1.6) &&
          typeof region.color === 'string' &&
          /^#[a-f\d]{6}$/i.test(region.color) &&
          ['paint', 'projection'].includes(region.material),
      );
}
export function checkRig(r: ShellRig) {
  check(r.method === 'shell/1' && bounded(r.strength, 0.15, 1) && r.points);
  for (const k of landmarks) {
    const pt = r.points[k];
    check(Array.isArray(pt) && pt.length === 2 && bounded(pt[0], 0, 1) && bounded(pt[1], 0, 1));
  }
}
export function checkPresets(ps: PosePreset[]) {
  check(Array.isArray(ps) && ps.length <= 64);
  const ids = new Set<string>();
  for (const p of ps) {
    check(
      p &&
        typeof p.id === 'string' &&
        /^[a-zA-Z0-9_-]{1,64}$/.test(p.id) &&
        !ids.has(p.id) &&
        typeof p.name === 'string' &&
        p.name.trim().length &&
        p.name.length <= 120 &&
        Number.isInteger(p.transitionMs) &&
        bounded(p.transitionMs, 0, 3000) &&
        p.values,
    );
    ids.add(p.id);
    const keys = Object.keys(p.values) as Channel[];
    check(
      keys.length > 0 &&
        keys.every(
          (k) =>
            channels.includes(k) &&
            p.values[k] &&
            bounded(p.values[k]!.value, k.startsWith('head') ? -1 : 0, 1) &&
            typeof p.values[k]!.locked === 'boolean',
        ),
    );
  }
}
export function resolvePose(input: Partial<Pose>, preset?: PosePreset): Pose {
  const result = { ...neutralPose };
  for (const k of channels) {
    const value = preset?.values[k];
    result[k] = value?.locked ? value.value : (input[k] ?? value?.value ?? neutralPose[k]);
  }
  return result;
}
export function bounds(v: Volume) {
  const rows = v.rows,
    w = rows[0]!.length,
    h = rows.length;
  let left = w,
    right = 0,
    top = h,
    bottom = 0;
  for (let y = 0; y < h; y++) {
    const row = rows[y]!,
      x = row.indexOf('1');
    if (x < 0) continue;
    left = Math.min(left, x);
    right = Math.max(right, row.lastIndexOf('1') + 1);
    top = Math.min(top, y);
    bottom = y + 1;
  }
  return { left: left / w, width: (right - left) / w, top: top / h, height: (bottom - top) / h };
}
export function onShell(v: Volume, [x, y]: Point) {
  const h = v.rows.length,
    w = v.rows[0]!.length;
  return v.rows[Math.min(h - 1, Math.floor(y * h))]?.[Math.min(w - 1, Math.floor(x * w))] === '1';
}
export function prepareRig(v: Volume): ShellRig {
  const b = bounds(v),
    at = (x: number, y: number): Point => [b.left + x * b.width, b.top + y * b.height];
  return {
    state: 'prepared',
    method: 'shell/1',
    strength: 0.75,
    points: {
      eye_left: at(0.56, 0.23),
      eye_right: at(0.44, 0.23),
      mouth: at(0.5, 0.31),
      neck: at(0.5, 0.405),
    },
  };
}
export function bindingIssues(v: Volume, r: ShellRig) {
  const issues = landmarks.filter((k) => !onShell(v, r.points[k]));
  const { eye_left: l, eye_right: e, mouth: m, neck: n } = r.points;
  if (l[0] <= e[0] || Math.hypot(l[0] - e[0], l[1] - e[1]) < 0.025)
    issues.push('eye_left', 'eye_right');
  if (m[1] <= Math.min(l[1], e[1])) issues.push('mouth');
  if (n[1] <= m[1]) issues.push('neck');
  return [...new Set(issues)];
}
const clamp = (x: number) => Math.max(0, Math.min(1, x));
function falloff(u: number, v: number, center: Point, rx: number, ry: number) {
  const du = (u - center[0]) / rx,
    dv = (v - center[1]) / ry,
    q = clamp(1 - du * du - dv * dv);
  return q * q;
}
/** Front and rear share the same parametric skin. Keep UVs and the indexed rim intact. */
export function deformVertices(
  rest: Float32Array,
  out: Float32Array,
  volume: Volume,
  shape: Appearance,
  rig: ShellRig | null,
  pose: Pose,
  aspect: number,
) {
  const b = bounds(volume),
    neck = rig?.points.neck ?? [b.left + b.width * 0.5, b.top + b.height * 0.405];
  const xs = Math.min(1, aspect),
    ys = Math.min(1, 1 / aspect),
    pivotX = (2 * neck[0]! - 1) * xs,
    pivotY = (1 - 2 * neck[1]!) * ys;
  const headCut = b.top + b.height * 0.405,
    strength = rig?.strength ?? 0;
  const yaw = pose.head_yaw * 0.43 * strength,
    roll = pose.head_roll * 0.26 * strength;
  const spread = rig
    ? Math.max(0.04, Math.abs(rig.points.eye_left[0] - rig.points.eye_right[0]))
    : 0.1;
  const skin = rest.length / 2;
  for (let i = 0; i < rest.length; i += 5) {
    const u = rest[i + 3]!,
      v = rest[i + 4]!,
      blend = clamp(0.5 + (headCut - v) / (0.12 * b.height)),
      head = blend * blend * (3 - 2 * blend);
    let x = pivotX + (rest[i]! - pivotX) * shape.width * (1 + head * (shape.headWidth - 1)),
      y = rest[i + 1]!,
      z = rest[i + 2]!;
    const depth = (shape.body?.depth ?? 1) * (1 - head) + (shape.head?.depth ?? 1) * head;
    if (i >= skin) z *= depth;
    if (rig) {
      if (i < skin) {
        for (const k of eyeKeys) {
          const pt = rig.points[k],
            w = falloff(u, v, pt, spread * 0.53, b.height * 0.054);
          y += 2 * ys * (v - pt[1]) * w * (1 - pose[k]) * 0.92 * strength;
        }
        const pt = rig.points.mouth,
          w = falloff(u, v, pt, spread * 0.56, b.height * 0.064);
        y -=
          ys *
          b.height *
          0.045 *
          w *
          pose.mouth *
          strength *
          (0.5 + clamp((v - pt[1]) / (b.height * 0.027)));
      }
      const blend = clamp(0.5 + (neck[1]! - v) / (0.23 * b.height)),
        w = blend * blend * (3 - 2 * blend);
      if (w > 0 && (yaw || roll)) {
        const a = yaw * w,
          c = Math.cos(a),
          s = Math.sin(a),
          dx = x - pivotX,
          dy = y - pivotY;
        const turned = dx * c + z * s;
        z = z * c - dx * s;
        const tilt = roll * w,
          ct = Math.cos(tilt),
          st = Math.sin(tilt);
        x = pivotX + turned * ct - dy * st;
        y = pivotY + turned * st + dy * ct;
      }
    }
    out[i] = x;
    out[i + 1] = y;
    out[i + 2] = z;
    out[i + 3] = u;
    out[i + 4] = v;
  }
}
const eyeKeys = ['eye_left', 'eye_right'] as const;
