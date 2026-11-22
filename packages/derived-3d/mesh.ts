import type { Volume } from './model';

// Two indexed skins share their boundary vertices with the rim, including holes.
// Distance inside the silhouette controls thickness. UVs refer to the original front.
export function volumeMesh(volume: Volume, aspect: number) {
  const rows = volume.rows,
    h = rows.length,
    w = rows[0]!.length,
    stride = w + 1,
    skin = stride * (h + 1);
  const inside = (x: number, y: number) => rows[y]?.[x] === '1';
  const distance = new Uint16Array(skin);
  let filled = 0,
    edges = 0;
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      if (!inside(x, y)) continue;
      filled++;
      for (const [dx, dy] of directions) if (!inside(x + dx, y + dy)) edges++;
    }
  const vertices = new Float32Array(skin * 2 * 5);
  for (let y = 1; y < h; y++)
    for (let x = 1; x < w; x++) {
      const i = y * stride + x;
      if (inside(x, y) && inside(x - 1, y) && inside(x, y - 1) && inside(x - 1, y - 1))
        distance[i] = 1 + Math.min(distance[i - 1]!, distance[i - stride]!);
    }
  for (let y = h - 1; y > 0; y--)
    for (let x = w - 1; x > 0; x--) {
      const i = y * stride + x;
      distance[i] = Math.min(distance[i]!, 1 + distance[i + 1]!, 1 + distance[i + stride]!);
    }
  const xs = Math.min(1, aspect),
    ys = Math.min(1, 1 / aspect);
  for (let i = 0; i < skin; i++) {
    const u = (i % stride) / w,
      v = Math.floor(i / stride) / h;
    const depth =
      volume.depth *
      (0.12 + 0.88 * Math.sqrt(Math.min(1, distance[i]! / Math.max(2, Math.min(w, h) * 0.13))));
    for (let side = 0; side < 2; side++) {
      const j = (side * skin + i) * 5;
      vertices[j] = (2 * u - 1) * xs;
      vertices[j + 1] = (1 - 2 * v) * ys;
      vertices[j + 2] = side ? -depth : depth;
      vertices[j + 3] = u;
      vertices[j + 4] = v;
    }
  }
  const frontCount = filled * 6;
  const indices = new Uint16Array((filled * 2 + edges) * 6);
  let front = 0,
    back = frontCount,
    rim = 2 * frontCount;
  function quad(offset: number, a: number, b: number, c: number, d: number) {
    indices[offset] = a;
    indices[offset + 1] = b;
    indices[offset + 2] = c;
    indices[offset + 3] = a;
    indices[offset + 4] = c;
    indices[offset + 5] = d;
    return offset + 6;
  }
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      if (!inside(x, y)) continue;
      const a = y * stride + x,
        b = a + 1,
        c = b + stride,
        d = a + stride;
      front = quad(front, a, d, c, b);
      back = quad(back, a + skin, b + skin, c + skin, d + skin);
      if (!inside(x, y - 1)) rim = quad(rim, a, b, b + skin, a + skin);
      if (!inside(x + 1, y)) rim = quad(rim, b, c, c + skin, b + skin);
      if (!inside(x, y + 1)) rim = quad(rim, c, d, d + skin, c + skin);
      if (!inside(x - 1, y)) rim = quad(rim, d, a, a + skin, d + skin);
    }
  return { vertices, indices, frontCount };
}
const directions = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
] as const;
