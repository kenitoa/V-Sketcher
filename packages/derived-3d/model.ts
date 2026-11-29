import type { Project } from '../project-model';
import {
  checkAppearance,
  checkRig,
  checkPresets,
  type Appearance,
  type ShellRig,
  type PosePreset,
  type AuthorState,
} from './authoring';

export const maxPngBytes = 16 * 1024 * 1024;
export const maxManifestBytes = 512 * 1024;
export const gridLimit = 80;
export type Source = ReturnType<typeof sourceSnapshot>;
export function sourceSnapshot(p: Project) {
  const originals = new Set(p.inputAssetIds);
  const used = new Set(p.parts.flatMap((part) => part.textures.map((t) => t.assetId)));
  return {
    projectId: p.projectId,
    revision: p.revision,
    name: p.displayName,
    route: p.sourceType,
    ...(p.character ? { character: { ...p.character } } : {}),
    artwork: p.assets
      .filter((a) => originals.has(a.id) || used.has(a.id))
      .map((a) => ({
        id: a.id,
        sha256: a.fingerprint.sha256,
      })),
    parts: p.parts.map((part) => ({
      id: part.id,
      name: part.displayName,
      role: part.role,
      visible: part.visible,
    })),
  };
}
export interface Volume {
  method: 'silhouette-volume/1';
  reference: string;
  rows: string[];
  depth: number;
  backColor: string;
  clipped: boolean;
  corrected?: boolean;
}
type Vec3 = [number, number, number];
type RigDraft = {
  state: 'draft';
  bones: { id: string; parent: string | null; rest: Vec3 }[];
  weights: { vertex: number; bone: string; weight: number }[];
};
type ExpressionDraft = {
  state: 'draft';
  poses: { id: string; offsets: { bone: string; translation: Vec3 }[] }[];
};
export interface DerivedProject {
  format: '2dsketcher-derived/1';
  id: string;
  name: string;
  revision: number;
  source: Source | null;
  character?: NonNullable<Project['character']>;
  texture: { sha256: string; width: number; height: number };
  applied: Volume | null;
  candidate: { baseRevision: number; volume: Volume } | null;
  appearance?: Appearance;
  rig: { state: 'unprepared' } | RigDraft | ShellRig;
  expressions:
    { state: 'unprepared' } | ExpressionDraft | { state: 'prepared'; presets: PosePreset[] };
}
export type Change =
  | { kind: 'character'; value: NonNullable<Project['character']> }
  | { kind: 'stage'; volume: Volume }
  | { kind: 'apply' }
  | { kind: 'discard' }
  | { kind: 'author'; value: AuthorState }
  | { kind: 'correct'; depth: number; backColor: string };
function requireValue(ok: unknown, code = 'E_3D_FORMAT'): asserts ok {
  if (!ok) throw new Error(code);
}
const id = (s: unknown) => typeof s === 'string' && /^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(s);
const hash = (s: unknown) => typeof s === 'string' && /^[a-f0-9]{64}$/.test(s);
const title = (s: unknown) => typeof s === 'string' && s.trim().length > 0 && s.length <= 120;
const revision = (n: number) => Number.isSafeInteger(n) && n >= 0;
const dimensions = (n: number) => Number.isInteger(n) && n >= 32 && n <= 4096;
export const validId = (s: unknown): s is string =>
  typeof s === 'string' &&
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(s);
export function gridSize(width: number, height: number) {
  const scale = gridLimit / Math.max(width, height);
  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale)),
  };
}
export function pngSize(bytes: Uint8Array) {
  requireValue(
    bytes.length >= 33 &&
      bytes.length <= maxPngBytes &&
      [137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82].every(
        (v, i) => bytes[i] === v,
      ),
    'E_3D_PNG',
  );
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const width = view.getUint32(16),
    height = view.getUint32(20);
  requireValue(dimensions(width) && dimensions(height), 'E_3D_SIZE');
  return { width, height };
}
function checkMaterial(depth: number, color: string) {
  requireValue(
    Number.isFinite(depth) &&
      depth >= 0.05 &&
      depth <= 0.45 &&
      typeof color === 'string' &&
      /^#[0-9a-f]{6}$/i.test(color),
  );
}
export function checkVolume(v: Volume, texture: DerivedProject['texture']) {
  const grid = gridSize(texture.width, texture.height);
  requireValue(
    v &&
      v.method === 'silhouette-volume/1' &&
      v.reference === texture.sha256 &&
      Array.isArray(v.rows) &&
      v.rows.length === grid.height &&
      v.rows.every(
        (row) => typeof row === 'string' && row.length === grid.width && /^[01]+$/.test(row),
      ) &&
      v.rows.some((row) => row.includes('1')) &&
      typeof v.clipped === 'boolean' &&
      (v.corrected === undefined || typeof v.corrected === 'boolean'),
  );
  checkMaterial(v.depth, v.backColor);
}
function checkMotionDraft(p: DerivedProject) {
  const bones = new Set<string>();
  const vector = (v: Vec3) => Array.isArray(v) && v.length === 3 && v.every(Number.isFinite);
  if (p.rig?.state === 'draft') {
    const rig = p.rig;
    requireValue(
      p.applied &&
        Array.isArray(rig.bones) &&
        rig.bones.length <= 256 &&
        Array.isArray(rig.weights) &&
        rig.weights.length <= 32000,
    );
    for (const b of rig.bones) {
      requireValue(
        b &&
          id(b.id) &&
          !bones.has(b.id) &&
          (b.parent === null || bones.has(b.parent)) &&
          vector(b.rest),
      );
      bones.add(b.id);
    }
    const g = gridSize(p.texture.width, p.texture.height),
      count = (g.width + 1) * (g.height + 1) * 2;
    requireValue(
      rig.weights.every(
        (w) =>
          w &&
          revision(w.vertex) &&
          w.vertex < count &&
          bones.has(w.bone) &&
          Number.isFinite(w.weight) &&
          w.weight > 0 &&
          w.weight <= 1,
      ),
    );
  } else if (p.rig?.state === 'prepared') {
    requireValue(p.applied);
    checkRig(p.rig);
  } else requireValue(p.rig?.state === 'unprepared');
  if (p.expressions?.state === 'draft') {
    const poses = p.expressions.poses;
    requireValue(
      p.rig.state === 'draft' &&
        Array.isArray(poses) &&
        poses.length <= 64 &&
        poses.every(
          (pose) =>
            pose &&
            id(pose.id) &&
            Array.isArray(pose.offsets) &&
            pose.offsets.length <= 256 &&
            pose.offsets.every((o) => o && bones.has(o.bone) && vector(o.translation)),
        ) &&
        new Set(poses.map((v) => v.id)).size === poses.length,
    );
  } else if (p.expressions?.state === 'prepared') {
    requireValue(p.rig.state === 'prepared');
    checkPresets(p.expressions.presets);
  } else requireValue(p.expressions?.state === 'unprepared');
}
export function validate(p: DerivedProject) {
  requireValue(
    p &&
      p.format === '2dsketcher-derived/1' &&
      validId(p.id) &&
      title(p.name) &&
      revision(p.revision),
  );
  requireValue(
    p.texture &&
      hash(p.texture.sha256) &&
      dimensions(p.texture.width) &&
      dimensions(p.texture.height),
  );
  const s = p.source;
  if (s !== null) {
    requireValue(
      s &&
        id(s.projectId) &&
        revision(s.revision) &&
        title(s.name) &&
        ['parts', 'single-image', 'split-image'].includes(s.route) &&
        Array.isArray(s.artwork) &&
        s.artwork.length <= 1024 &&
        s.artwork.every((a) => a && id(a.id) && hash(a.sha256)) &&
        Array.isArray(s.parts) &&
        s.parts.length <= 1024 &&
        s.parts.every(
          (a) => a && id(a.id) && title(a.name) && title(a.role) && typeof a.visible === 'boolean',
        ),
    );
  }
  for (const character of [s?.character, p.character])
    if (character !== undefined)
      requireValue(character && typeof character.appearance === 'string' && character.appearance.length <= 600 &&
        typeof character.persona === 'string' && character.persona.length <= 600);
  if (p.applied !== null) checkVolume(p.applied, p.texture);
  if (p.appearance !== undefined) {
    requireValue(p.applied);
    checkAppearance(p.appearance);
  }
  checkMotionDraft(p);
  if (p.candidate !== null) {
    requireValue(
      p.candidate && revision(p.candidate.baseRevision) && p.candidate.baseRevision < p.revision,
    );
    checkVolume(p.candidate.volume, p.texture);
  }
}
export function changed(p: DerivedProject, expected: number, change: Change): DerivedProject {
  requireValue(p.revision === expected, 'E_3D_STALE');
  const next = { ...p, revision: expected + 1 };
  switch (change.kind) {
    case 'character':
      requireValue(change.value && typeof change.value.appearance === 'string' && change.value.appearance.length <= 600 &&
        typeof change.value.persona === 'string' && change.value.persona.length <= 600);
      next.character = { appearance: change.value.appearance.trim(), persona: change.value.persona.trim() };
      // Editing dialogue metadata does not invalidate a pending geometry candidate.
      if (p.candidate?.baseRevision === expected - 1)
        next.candidate = { ...p.candidate, baseRevision: expected };
      break;
    case 'author':
      requireValue(p.applied && change.value && change.value.appearance);
      next.appearance = change.value.appearance;
      next.rig = change.value.rig;
      next.expressions = change.value.expressions;
      break;
    case 'stage':
      next.candidate = { baseRevision: expected, volume: change.volume };
      break;
    case 'apply':
      requireValue(p.candidate && p.candidate.baseRevision === expected - 1, 'E_3D_STALE');
      next.applied = p.candidate.volume;
      next.candidate = null;
      break;
    case 'discard':
      requireValue(p.candidate);
      next.candidate = null;
      break;
    case 'correct':
      requireValue(p.applied);
      next.applied = {
        ...p.applied,
        depth: change.depth,
        backColor: change.backColor,
        corrected: true,
      };
      break;
    default:
      throw Error('E_3D_FORMAT');
  }
  validate(next);
  return next;
}

// The input is an area-sampled transparent front view. Keep holes and disconnected parts.
export function silhouette(
  rgba: Uint8ClampedArray,
  width: number,
  height: number,
  reference: string,
  depth: number,
): Volume {
  requireValue(
    width > 0 &&
      height > 0 &&
      width <= gridLimit &&
      height <= gridLimit &&
      rgba.length === width * height * 4,
  );
  const rows: string[] = [];
  requireValue(width >= height / 6 && width <= height * 2.5, 'E_3D_COMPOSITION');
  let occupied = 0,
    clipped = false,
    red = 0,
    green = 0,
    blue = 0,
    weight = 0;
  for (let y = 0; y < height; y++) {
    let row = '';
    for (let x = 0; x < width; x++) {
      const i = 4 * (y * width + x),
        alpha = rgba[i + 3]!;
      const filled = alpha >= 32;
      row += filled ? '1' : '0';
      if (!filled) continue;
      occupied++;
      if (x === 0 || x === width - 1 || y === 0 || y === height - 1) clipped = true;
      red += rgba[i]! * alpha;
      green += rgba[i + 1]! * alpha;
      blue += rgba[i + 2]! * alpha;
      weight += alpha;
    }
    rows.push(row);
  }
  requireValue(occupied >= 12, 'E_3D_EMPTY');
  requireValue(occupied < width * height * 0.985, 'E_3D_BACKGROUND');
  const backColor =
    '#' +
    [red, green, blue]
      .map((c) =>
        Math.round(c / weight)
          .toString(16)
          .padStart(2, '0'),
      )
      .join('');
  checkMaterial(depth, backColor);
  return { method: 'silhouette-volume/1', reference, rows, depth, backColor, clipped };
}
