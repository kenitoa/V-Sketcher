import test from 'node:test';
import { watch } from 'node:fs';
import { readdir } from 'node:fs/promises';
import { glbHash, saveGlb } from '../packages/derived-3d/glb-file';
import { checkExternal } from '../packages/derived-3d/export-profile';
import assert from 'node:assert/strict';
import { readFile, writeFile, mkdir, rename } from 'node:fs/promises';
import { join } from 'node:path';
import { DerivedStore } from '../packages/derived-3d/storage';
import {
  gridSize,
  silhouette,
  sourceSnapshot,
  validate,
  type DerivedProject,
} from '../packages/derived-3d/model';
import { volumeMesh } from '../packages/derived-3d/mesh';
import { ShellSignals, shellRange, readiness, shellScene } from '../packages/derived-3d/runtime';
import { TrackingMapper, defaultTracking } from '../packages/tracking';
import {
  bindingIssues,
  checkPresets,
  checkRig,
  deformVertices,
  neutralPose,
  originalAppearance,
  prepareRig,
  resolvePose,
  type PosePreset,
} from '../packages/derived-3d/authoring';
import { inspectGeometry, inspectExtremes } from '../packages/derived-3d/inspection';
import { scratchPath } from './temp';
import { createProject } from '../packages/project-model';

function sample(width: number, height: number, ref: string) {
  const rgba = new Uint8ClampedArray(width * height * 4);
  for (let y = 1; y < height - 1; y++)
    for (let x = 1; x < width - 1; x++)
      if (x !== Math.floor(width / 2) || y !== Math.floor(height / 2))
        rgba.set([192, 70, 90, 255], 4 * (y * width + x));
  return silhouette(rgba, width, height, ref, 0.25);
}
function candidate(p: DerivedProject) {
  const g = gridSize(p.texture.width, p.texture.height);
  return sample(g.width, g.height, p.texture.sha256);
}
test('independent and inherited 3D profiles survive transfer and metadata edits preserve a pending shape', async () => {
  const root = scratchPath('3d-character'), store = new DerivedStore(join(root, 'writer'));
  const png = await readFile('assets/product/parts/eyes-a-clean.png');
  const original = createProject('원본', 'parts');
  original.character = { appearance: '파란 재킷', persona: '원본 말투' };
  for (const source of [null, sourceSnapshot(original)]) {
    const p = await store.create('하린', source, png);
    await store.update(p.id, 0, { kind: 'stage', volume: candidate(p) });
    const value = { appearance: '은색 머리', persona: '별을 보는 안내자' };
    await store.update(p.id, 1, { kind: 'character', value });
    const ready = await store.update(p.id, 2, { kind: 'apply' });
    assert.deepEqual(ready.source, source);
    const path = join(root, p.id + '.sketch3d');
    await store.exportFile(p.id, ready.revision, path);
    const copy = await new DerivedStore(join(root, 'reader')).importFile(path);
    assert.deepEqual(copy.project.character, value);
    await assert.rejects(store.update(p.id, 3, { kind: 'character', value: { ...value, persona: 'x'.repeat(601) } }), /FORMAT/);
  }
});
test('prepared shell maps calibrated detector samples, resolves competing mouth inputs and expires stale packets', () => {
  const signals = new ShellSignals(),
    mapper = new TrackingMapper(),
    config = defaultTracking();
  const raw = { eye_left: 0.5, eye_right: 1, mouth: 0.4, head_yaw: 15, head_roll: -10 };
  const calibration = {
    version: 1 as const,
    profileKey: 'a'.repeat(64),
    neutral: { ...raw },
    sampleCount: 30,
    durationMs: 2000,
    createdAt: new Date().toISOString(),
  };
  const mapped = mapper.mapChannels(raw, calibration, 100, config, shellRange);
  signals.feedCamera(mapped, 100);
  assert.deepEqual(signals.frame(100), neutralPose);
  signals.feedCamera(
    mapper.mapChannels(
      { ...raw, head_yaw: 30, eye_right: 0.1 },
      calibration,
      170,
      config,
      shellRange,
    ),
    170,
  );
  assert(signals.frame(170).head_yaw > 0 && signals.frame(170).eye_right < 1);
  signals.feedMicrophone(new Map([['mouth', 0.9]]), 171);
  assert.equal(signals.frame(200).mouth, 0.9);
  signals.mouth = 'camera';
  assert.equal(signals.frame(200).mouth, 0);
  signals.controls.clearInput('camera');
  assert.equal(signals.frame(210).mouth, 0.9);
  signals.expression(
    {
      id: 'calm',
      name: '입 고정',
      transitionMs: 100,
      values: { mouth: { value: 0.25, locked: true } },
    },
    220,
  );
  assert.equal(signals.frame(320).mouth, 0.25);
  signals.expression(undefined, 330);
  assert.equal(signals.frame(430).mouth, 0.9);
  assert.deepEqual(signals.frame(500), neutralPose);
  signals.blink = true;
  assert.equal(signals.frame(1700).eye_left, 0);
  signals.hold = true;
  assert.deepEqual(signals.frame(1700), neutralPose);
});
test('shell controls deform independent front regions, preserve UVs and leave the lower body stable', async () => {
  const v = sample(80, 80, 'a'.repeat(64)),
    mesh = volumeMesh(v, 1),
    rig = prepareRig(v),
    out = new Float32Array(mesh.vertices.length);
  assert.deepEqual(bindingIssues(v, rig), []);
  const vertex = (x: number, y: number) => 5 * (Math.round(y * 80) * 81 + Math.round(x * 80));
  for (const k of ['eye_left', 'eye_right', 'mouth', 'head_yaw', 'head_roll'] as const) {
    deformVertices(
      mesh.vertices,
      out,
      v,
      originalAppearance,
      rig,
      { ...neutralPose, [k]: k.startsWith('eye') ? 0 : 1 },
      1,
    );
    let movement = 0;
    for (let i = 0; i < out.length; i += 5) {
      const delta =
        Math.abs(out[i]! - mesh.vertices[i]!) +
        Math.abs(out[i + 1]! - mesh.vertices[i + 1]!) +
        Math.abs(out[i + 2]! - mesh.vertices[i + 2]!);
      movement += delta;
      assert.equal(out[i + 3], mesh.vertices[i + 3]);
      assert.equal(out[i + 4], mesh.vertices[i + 4]);
      if (out[i + 4]! > 0.62) assert(delta < 1e-6);
      if ((k === 'eye_left' && out[i + 3]! < 0.5) || (k === 'eye_right' && out[i + 3]! > 0.5))
        assert(delta < 1e-6);
    }
    assert(movement > 0.001, k);
  }
  const body = vertex(0.65, 0.8),
    head = vertex(0.65, 0.2),
    rear = out.length / 2;
  deformVertices(
    mesh.vertices,
    out,
    v,
    {
      ...originalAppearance,
      headWidth: 1.2,
      head: { color: '#123456', material: 'paint', depth: 1.4 },
    },
    rig,
    neutralPose,
    1,
  );
  assert.equal(out[body], mesh.vertices[body]);
  assert(out[head]! > mesh.vertices[head]!);
  assert.equal(out[head + 2], mesh.vertices[head + 2]);
  assert(out[head + rear + 2]! < mesh.vertices[head + rear + 2]!);
  assert.deepEqual(inspectGeometry(mesh, mesh.vertices, mesh.vertices), {
    stretches: 0,
    folds: 0,
    penetrations: 0,
  });
  const faulty = mesh.vertices.slice();
  faulty[head] = mesh.vertices[head]! + 3;
  faulty[head + rear + 2] = mesh.vertices[head + 2]! + 3;
  const defect = inspectGeometry(mesh, mesh.vertices, faulty);
  assert(defect.stretches && defect.folds && defect.penetrations);
  const crossed = { ...rig, points: { ...rig.points, eye_left: rig.points.eye_right } };
  const result = await inspectExtremes(
    v,
    1,
    originalAppearance,
    crossed,
    new AbortController().signal,
  );
  assert.equal(result.results.length, 5);
  assert(result.bindings.includes('eye_left'));
  assert.deepEqual(bindingIssues(v, prepareRig(v)), []);
});
test('expression locks override mapped input, defaults fill missing channels and invalid edits are rejected', () => {
  const preset: PosePreset = {
    id: 'wave',
    name: '윙크',
    transitionMs: 200,
    values: { eye_left: { value: 0, locked: true }, mouth: { value: 0.6, locked: false } },
  };
  checkPresets([preset]);
  assert.deepEqual(resolvePose({ eye_left: 0.8, eye_right: 0.2, mouth: 0.1 }, preset), {
    ...neutralPose,
    eye_left: 0,
    eye_right: 0.2,
    mouth: 0.1,
  });
  assert.equal(resolvePose({}, preset).mouth, 0.6);
  assert.deepEqual(resolvePose({}), neutralPose);
  assert.throws(() => checkPresets([preset, preset]));
  assert.throws(() => checkPresets([{ ...preset, values: { mouth: { value: 2, locked: true } } }]));
  const rig = prepareRig(sample(80, 80, 'a'.repeat(64)));
  assert.throws(() => checkRig({ ...rig, strength: NaN }));
});
test('closed front, rear and rim include a hole and retain the front UVs', () => {
  const v = sample(10, 10, 'f'.repeat(64)),
    m = volumeMesh(v, 1);
  assert.equal(v.backColor, '#c0465a');
  assert.equal(v.clipped, false);
  assert.equal(m.frontCount, 63 * 6);
  assert.equal(m.indices.length, 2 * m.frontCount + (32 + 4) * 6);
  const directed = new Map<string, number>();
  for (let i = 0; i < m.indices.length; i += 3) {
    for (let k = 0; k < 3; k++) {
      const a = m.indices[i + k]!,
        b = m.indices[i + ((k + 1) % 3)]!;
      const key = [Math.min(a, b), Math.max(a, b)].join(',');
      directed.set(key, (directed.get(key) ?? 0) + (a < b ? 1 : -1));
    }
  }
  assert([...directed.values()].every((v) => v === 0));
  assert(Math.max(...m.vertices.filter((_, i) => i % 5 === 2)) > 0.03);
  assert.throws(() => silhouette(new Uint8ClampedArray(400), 10, 10, v.reference, 0.2), /EMPTY/);
  assert.throws(
    () => silhouette(new Uint8ClampedArray(400).fill(255), 10, 10, v.reference, 0.2),
    /BACKGROUND/,
  );
});
test('derived checkpoints, stale generation, portable relocation and independent original', async () => {
  const root = scratchPath('derived-work'),
    store = new DerivedStore(join(root, 'first'));
  const png = await readFile('assets/product/parts/eyes-a-clean.png');
  const original = createProject('원본', 'parts');
  const before = JSON.stringify(original);
  const p = await store.create('3D 저장본', sourceSnapshot(original), png);
  assert(readiness(p).blocks.length >= 2);
  const v = candidate(p);
  const staged = await store.update(p.id, 0, { kind: 'stage', volume: v });
  assert.equal(staged.applied, null);
  assert.equal(
    (await new DerivedStore(join(root, 'first')).load(p.id)).project.candidate?.baseRevision,
    0,
  );
  await assert.rejects(store.update(p.id, 0, { kind: 'stage', volume: v }), /STALE/);
  await store.update(p.id, 1, { kind: 'apply' });
  await store.update(p.id, 2, { kind: 'stage', volume: { ...v, depth: 0.3 } });
  const corrected = await store.update(p.id, 3, {
    kind: 'correct',
    depth: 0.1,
    backColor: '#1100aa',
  });
  await assert.rejects(store.update(p.id, 4, { kind: 'apply' }), /STALE/);
  assert.deepEqual((await store.load(p.id)).project, corrected);
  const prepared = {
    ...corrected,
    rig: prepareRig(v),
    applied: { ...corrected.applied!, editorNote: 'private-note' },
  };
  const scene = shellScene(prepared);
  assert.equal(scene.volume.rows, prepared.applied.rows);
  assert(!JSON.stringify(scene).includes('private-note'));
  assert(!('expressions' in scene) && !('source' in scene));
  const motionDraft: DerivedProject = {
    ...corrected,
    rig: {
      state: 'draft',
      bones: [{ id: 'root', parent: null, rest: [0, 0, 0] }],
      weights: [{ vertex: 1, bone: 'root', weight: 1 }],
    },
    expressions: {
      state: 'draft',
      poses: [{ id: 'nod', offsets: [{ bone: 'root', translation: [0, 0.1, 0] }] }],
    },
  };
  validate(motionDraft);
  assert.throws(() => validate({ ...motionDraft, rig: { state: 'unprepared' } }), /FORMAT/);
  assert.throws(
    () =>
      validate({
        ...motionDraft,
        rig: { state: 'draft', bones: [], weights: [{ vertex: 1, bone: 'missing', weight: 1 }] },
      }),
    /FORMAT/,
  );
  const path = join(root, '캐릭터.sketch3d');
  await store.exportFile(p.id, 4, path);
  const moved = join(root, '이동');
  await mkdir(moved);
  const destination = join(moved, '새 이름.sketch3d');
  await rename(path, destination);
  const other = new DerivedStore(join(root, 'second'));
  const copy = await other.importFile(destination);
  assert.deepEqual(copy.project, corrected);
  assert.deepEqual(copy.png, png);
  await store.update(p.id, 4, { kind: 'discard' });
  const older = await store.importFile(destination);
  assert.notEqual(older.project.id, p.id);
  assert.equal((await store.load(p.id)).project.revision, 5);
  await writeFile(join(root, 'first', p.id, 'project.json'), '{');
  const recovered = await store.load(p.id);
  assert.equal(recovered.recovered, true);
  assert.deepEqual(recovered.project, corrected);
  const data = await readFile(destination);
  for (const damaged of [data.subarray(0, 40), data.subarray(0, -1)]) {
    await writeFile(path, damaged);
    await assert.rejects(other.importFile(path));
  }
  assert.equal((await other.list()).length, 1);
  assert.equal(JSON.stringify(original), before);
});

test('GLB save protects prior bytes across cancellation and target conflicts and reopens the verified revision', async () => {
  const root = scratchPath('glb-conflict');
  await mkdir(root, { recursive: true });
  const store = new DerivedStore(join(root, 'library'));
  const png = await readFile('assets/product/parts/eyes-a-clean.png');
  const source = await store.create('독립 시험', null, png);
  const volume = candidate(source);
  await store.update(source.id, 0, { kind: 'stage', volume });
  const applied = await store.update(source.id, 1, { kind: 'apply' });
  assert(checkExternal(applied).blocks.length);
  const project = { ...applied, rig: prepareRig(volume) };
  assert.equal(checkExternal(project).blocks.length, 0);
  const file = join(root, 'avatar.glb'),
    active = new AbortController().signal;
  const first = await saveGlb(file, null, project, png, active);
  assert.equal(first.sha256, await glbHash(file));
  const changed = {
    ...project,
    revision: project.revision + 1,
    applied: { ...volume, depth: 0.15 },
  };
  await assert.rejects(saveGlb(file, null, changed, png, active), /CONFLICT/);
  const cancel = new AbortController();
  const observer = watch(root, (_event, name) => {
    if (name?.endsWith('.tmp')) cancel.abort();
  });
  try {
    await assert.rejects(saveGlb(file, first.sha256, changed, png, cancel.signal), /CANCEL/);
  } finally {
    observer.close();
  }
  assert.equal(await glbHash(file), first.sha256);
  assert.deepEqual((await readdir(root)).sort(), ['avatar.glb', 'library']);
  const next = await saveGlb(file, first.sha256, changed, png, active);
  assert.notEqual(next.sha256, first.sha256);
  const bytes = await readFile(file);
  assert.equal(bytes.length, bytes.readUInt32LE(8));
  const spec = JSON.parse(bytes.toString('utf8', 20, 20 + bytes.readUInt32LE(12)));
  assert.equal(spec.asset.extras.revision, changed.revision);
  assert.equal(spec.images[0].uri, undefined);
  assert.equal(spec.skins[0].joints.length, 2);
  assert(!JSON.stringify(spec).includes('독립 시험'));
  assert.equal((await store.load(source.id)).project.revision, applied.revision);
});
