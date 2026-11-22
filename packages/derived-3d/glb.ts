import {
  bounds,
  deformVertices,
  neutralPose,
  resolvePose,
  type Pose,
  type Surface,
} from './authoring';
import { externalProfile, usageNotice } from './export-profile';
import { volumeMesh } from './mesh';
import type { DerivedProject } from './model';
import { shellScene } from './runtime';

const align = (n: number) => Math.ceil(n / 4) * 4;
const components = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT4: 16 };
type ArrayData = Uint8Array | Uint16Array | Float32Array;
class Binary {
  length = 0;
  chunks: Buffer[] = [];
  views: { buffer: number; byteOffset: number; byteLength: number; target?: number }[] = [];
  accessors: Record<string, unknown>[] = [];
  view(data: Uint8Array, target?: number) {
    const start = this.length;
    const bytes = Buffer.from(data.buffer, data.byteOffset, data.byteLength);
    this.chunks.push(bytes);
    const pad = align(bytes.length) - bytes.length;
    if (pad) this.chunks.push(Buffer.alloc(pad));
    this.length += bytes.length + pad;
    return (
      this.views.push({
        buffer: 0,
        byteOffset: start,
        byteLength: bytes.length,
        ...(target ? { target } : {}),
      }) - 1
    );
  }
  accessor(data: ArrayData, type: keyof typeof components, target?: number, range = false) {
    const size = components[type];
    const descriptor: Record<string, unknown> = {
      bufferView: this.view(new Uint8Array(data.buffer, data.byteOffset, data.byteLength), target),
      componentType:
        data instanceof Float32Array ? 5126 : data instanceof Uint16Array ? 5123 : 5121,
      count: data.length / size,
      type,
    };
    if (range) {
      const min = Array<number>(size).fill(Infinity),
        max = Array<number>(size).fill(-Infinity);
      for (let i = 0; i < data.length; i++) {
        const k = i % size;
        min[k] = Math.min(min[k]!, data[i]!);
        max[k] = Math.max(max[k]!, data[i]!);
      }
      descriptor.min = min;
      descriptor.max = max;
    }
    return this.accessors.push(descriptor) - 1;
  }
}
function headRotation(p: Pose, strength: number) {
  const yaw = (p.head_yaw * 0.43 * strength) / 2,
    roll = (p.head_roll * 0.26 * strength) / 2;
  return [
    -Math.sin(roll) * Math.sin(yaw),
    Math.cos(roll) * Math.sin(yaw),
    Math.sin(roll) * Math.cos(yaw),
    Math.cos(roll) * Math.cos(yaw),
  ];
}
function rearMaterial(name: string, s: Surface | null, fallback: string) {
  const color = s?.color ?? fallback;
  const linear = (at: number) => {
    const v = parseInt(color.slice(at, at + 2), 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  const paint =
    s?.material === 'projection'
      ? { baseColorTexture: { index: 0 } }
      : { baseColorFactor: [linear(1), linear(3), linear(5), 1] };
  return {
    name,
    doubleSided: true,
    pbrMetallicRoughness: { ...paint, metallicFactor: 0, roughnessFactor: 1 },
  };
}
/** All binary views borrow their typed arrays. The caller writes chunks without concatenating the PNG and mesh. */
export function glbChunks(project: DerivedProject, png: Uint8Array) {
  const scene = shellScene(project),
    { volume, appearance, rig } = scene,
    aspect = scene.width / scene.height;
  const mesh = volumeMesh(volume, aspect),
    count = mesh.vertices.length / 5;
  const buffer = new Binary(),
    working = new Float32Array(mesh.vertices.length);
  const positions = new Float32Array(count * 3),
    uv = new Float32Array(count * 2);
  const joints = new Uint8Array(count * 4),
    weights = new Float32Array(count * 4);
  const box = bounds(volume),
    neck = rig.points.neck;
  const pivot = [
    (2 * neck[0] - 1) * Math.min(1, aspect),
    (1 - 2 * neck[1]) * Math.min(1, 1 / aspect),
    0,
  ];
  deformVertices(mesh.vertices, working, volume, appearance, rig, neutralPose, aspect);
  for (let i = 0; i < count; i++) {
    const k = i * 5,
      v = working[k + 4]!;
    positions[i * 3] = working[k]!;
    positions[i * 3 + 1] = working[k + 1]!;
    positions[i * 3 + 2] = working[k + 2]!;
    uv[i * 2] = working[k + 3]!;
    uv[i * 2 + 1] = v;
    const t = Math.max(0, Math.min(1, 0.5 + (neck[1] - v) / (0.23 * box.height))),
      w = t * t * (3 - 2 * t);
    joints[i * 4 + 1] = w > 0 ? 1 : 0;
    weights[i * 4] = 1 - w;
    weights[i * 4 + 1] = w;
  }
  const vertex = 34962,
    index = 34963;
  const attributes = {
    POSITION: buffer.accessor(positions, 'VEC3', vertex, true),
    TEXCOORD_0: buffer.accessor(uv, 'VEC2', vertex),
    JOINTS_0: buffer.accessor(joints, 'VEC4', vertex),
    WEIGHTS_0: buffer.accessor(weights, 'VEC4', vertex),
  };
  const targets = (['eye_left', 'eye_right', 'mouth'] as const).map((key) => {
    deformVertices(
      mesh.vertices,
      working,
      volume,
      appearance,
      rig,
      { ...neutralPose, [key]: key === 'mouth' ? 1 : 0 },
      aspect,
    );
    const delta = new Float32Array(positions.length);
    for (let i = 0; i < count; i++)
      for (let k = 0; k < 3; k++) delta[3 * i + k] = working[5 * i + k]! - positions[3 * i + k]!;
    return { POSITION: buffer.accessor(delta, 'VEC3', vertex, true) };
  });
  const primitives = [
    {
      attributes,
      targets,
      material: 0,
      indices: buffer.accessor(mesh.indices.subarray(0, mesh.frontCount), 'SCALAR', index),
    },
  ];
  const split = box.top + box.height * 0.405;
  const isHead = (i: number) =>
    (uv[2 * mesh.indices[i]! + 1]! +
      uv[2 * mesh.indices[i + 1]! + 1]! +
      uv[2 * mesh.indices[i + 2]! + 1]!) /
      3 <
    split;
  const rear = new Uint16Array(mesh.indices.length - mesh.frontCount);
  let head = 0,
    body = rear.length;
  for (let i = mesh.frontCount; i < mesh.indices.length; i += 3) {
    const isUpper = isHead(i);
    const at = isUpper ? head : body - 3;
    for (let k = 0; k < 3; k++) rear[at + k] = mesh.indices[i + k]!;
    if (isUpper) head += 3;
    else body -= 3;
  }
  for (const [material, indices] of [
    [1, rear.subarray(0, head)],
    [2, rear.subarray(body)],
  ] as const) {
    if (indices.length)
      primitives.push({
        attributes,
        targets,
        material,
        indices: buffer.accessor(indices, 'SCALAR', index),
      });
  }
  const inverse = new Float32Array(32);
  for (let i = 0; i < 32; i++) if ((i % 16) % 5 === 0) inverse[i] = 1;
  inverse[28] = -pivot[0]!;
  inverse[29] = -pivot[1]!;
  const bind = buffer.accessor(inverse, 'MAT4');
  const image = buffer.view(png);
  const clip = (name: string, pose: Pose, duration: number) => {
    const times = buffer.accessor(
      new Float32Array([0, Math.max(0.001, duration / 1000)]),
      'SCALAR',
      undefined,
      true,
    );
    const face = buffer.accessor(
      new Float32Array([0, 0, 0, 1 - pose.eye_left, 1 - pose.eye_right, pose.mouth]),
      'SCALAR',
    );
    const rotation = buffer.accessor(
      new Float32Array([0, 0, 0, 1, ...headRotation(pose, rig.strength)]),
      'VEC4',
    );
    return {
      name,
      samplers: [
        { input: times, output: face },
        { input: times, output: rotation },
      ],
      channels: [
        { sampler: 0, target: { node: 0, path: 'weights' } },
        { sampler: 1, target: { node: 2, path: 'rotation' } },
      ],
    };
  };
  const animations = [clip('Head turn', { ...neutralPose, head_yaw: 1 }, 500)];
  if (project.expressions.state === 'prepared')
    for (const p of project.expressions.presets)
      animations.push(clip(p.name, resolvePose({}, p), p.transitionMs));
  const document = {
    asset: {
      version: '2.0',
      generator: '2DSketcher',
      extras: {
        profile: externalProfile,
        projectId: project.id,
        revision: project.revision,
        usage: usageNotice,
      },
    },
    scene: 0,
    scenes: [{ nodes: [0, 1] }],
    nodes: [
      { name: 'Character', mesh: 0, skin: 0 },
      { name: 'Body', children: [2] },
      { name: 'Neck', translation: pivot },
    ],
    skins: [{ joints: [1, 2], skeleton: 1, inverseBindMatrices: bind }],
    meshes: [
      {
        name: 'Character',
        primitives,
        weights: [0, 0, 0],
        extras: { targetNames: ['blinkLeft', 'blinkRight', 'aa'] },
      },
    ],
    extensionsUsed: ['KHR_materials_unlit'],
    materials: [
      {
        name: 'Front artwork',
        alphaMode: 'BLEND',
        doubleSided: true,
        extensions: { KHR_materials_unlit: {} },
        pbrMetallicRoughness: {
          baseColorTexture: { index: 0 },
          metallicFactor: 0,
          roughnessFactor: 1,
        },
      },
      rearMaterial('Head surface', appearance.head, volume.backColor),
      rearMaterial('Body surface', appearance.body, volume.backColor),
    ],
    textures: [{ source: 0 }],
    images: [{ bufferView: image, mimeType: 'image/png' }],
    animations,
    accessors: buffer.accessors,
    bufferViews: buffer.views,
    buffers: [{ byteLength: buffer.length }],
  };
  const json = Buffer.from(JSON.stringify(document)),
    jsonSize = align(json.length);
  const header = Buffer.alloc(20);
  header.write('glTF');
  header.writeUInt32LE(2, 4);
  header.writeUInt32LE(28 + jsonSize + buffer.length, 8);
  header.writeUInt32LE(jsonSize, 12);
  header.write('JSON', 16);
  const bin = Buffer.alloc(8);
  bin.writeUInt32LE(buffer.length);
  bin.write('BIN', 4);
  return [header, json, Buffer.alloc(jsonSize - json.length, 32), bin, ...buffer.chunks];
}
