import {
  bindingIssues,
  deformVertices,
  neutralPose,
  type Appearance,
  type ShellRig,
} from './authoring';
import { volumeMesh } from './mesh';
import type { Volume } from './model';

type Mesh = ReturnType<typeof volumeMesh>;
// Compare the indexed skin triangles actually in use, including the closed rim.
export function inspectGeometry(mesh: Mesh, rest: Float32Array, posed: Float32Array) {
  let stretches = 0,
    folds = 0,
    penetrations = 0;
  const rear = posed.length / 2;
  const normal = (v: Float32Array, a: number, b: number, c: number, out: Float64Array) => {
    const x = v[b]! - v[a]!,
      y = v[b + 1]! - v[a + 1]!,
      z = v[b + 2]! - v[a + 2]!;
    const u = v[c]! - v[a]!,
      t = v[c + 1]! - v[a + 1]!,
      w = v[c + 2]! - v[a + 2]!;
    out[0] = y * w - z * t;
    out[1] = z * u - x * w;
    out[2] = x * t - y * u;
    out[3] = x * x + y * y + z * z;
    out[4] = u * u + t * t + w * w;
    out[5] = (x - u) ** 2 + (y - t) ** 2 + (z - w) ** 2;
  };
  const original = new Float64Array(6),
    current = new Float64Array(6);
  const separation = (k: number) =>
    current[0]! * (posed[k]! - posed[k + rear]!) +
    current[1]! * (posed[k + 1]! - posed[k + rear + 1]!) +
    current[2]! * (posed[k + 2]! - posed[k + rear + 2]!);
  for (let i = 0; i < mesh.indices.length; i += 3) {
    const a = 5 * mesh.indices[i]!,
      b = 5 * mesh.indices[i + 1]!,
      c = 5 * mesh.indices[i + 2]!;
    normal(rest, a, b, c, original);
    normal(posed, a, b, c, current);
    if (
      current[3]! > 6.25 * original[3]! ||
      current[4]! > 6.25 * original[4]! ||
      current[5]! > 6.25 * original[5]!
    )
      stretches++;
    const dot =
      original[0]! * current[0]! + original[1]! * current[1]! + original[2]! * current[2]!;
    if (dot <= 0.025 * (original[0]! ** 2 + original[1]! ** 2 + original[2]! ** 2)) folds++;
    if (i < mesh.frontCount) {
      if (Math.min(separation(a), separation(b), separation(c)) <= 0) penetrations++;
    }
  }
  return { stretches, folds, penetrations };
}
export async function inspectExtremes(
  volume: Volume,
  aspect: number,
  appearance: Appearance,
  rig: ShellRig,
  signal: AbortSignal,
) {
  const mesh = volumeMesh(volume, aspect),
    rest = new Float32Array(mesh.vertices.length),
    posed = new Float32Array(rest.length);
  deformVertices(mesh.vertices, rest, volume, appearance, rig, neutralPose, aspect);
  const results = [];
  for (const [name, change] of [
    ['왼눈 감기', { eye_left: 0 }],
    ['오른눈 감기', { eye_right: 0 }],
    ['입 열기', { mouth: 1 }],
    ['고개 왼쪽', { head_yaw: -1, head_roll: -1, eye_left: 0, mouth: 1 }],
    ['고개 오른쪽', { head_yaw: 1, head_roll: 1, eye_right: 0, mouth: 1 }],
  ] as const) {
    await new Promise((resolve) => setTimeout(resolve, 0));
    signal.throwIfAborted();
    deformVertices(
      mesh.vertices,
      posed,
      volume,
      appearance,
      rig,
      { ...neutralPose, ...change },
      aspect,
    );
    results.push({
      name,
      pose: { ...neutralPose, ...change },
      ...inspectGeometry(mesh, rest, posed),
    });
  }
  return { bindings: bindingIssues(volume, rig), results };
}
