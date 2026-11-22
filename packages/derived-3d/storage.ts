import type { ExternalReceipt } from './export-profile';
import { externalProfile } from './export-profile';
import { createHash, randomUUID } from 'node:crypto';
import { open, readdir, mkdir, mkdtemp, rename, stat, unlink, rmdir } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { lockForStaging } from '../project-storage/atomic';
import {
  changed,
  maxManifestBytes,
  maxPngBytes,
  pngSize,
  validate,
  validId,
  type Change,
  type DerivedProject,
  type Source,
} from './model';

const magic = Buffer.from('2DSK3D01');
const hash = (b: Uint8Array) => createHash('sha256').update(b).digest('hex');
async function bounded(path: string, max: number) {
  const file = await open(path, 'r');
  try {
    const n = (await file.stat()).size;
    if (!n || n > max) throw Error('E_3D_SIZE');
    const data = Buffer.allocUnsafe(n);
    let pos = 0;
    while (pos < n) {
      const { bytesRead } = await file.read(data, pos, n - pos, pos);
      if (!bytesRead) throw Error('E_3D_FORMAT');
      pos += bytesRead;
    }
    return data;
  } finally {
    await file.close();
  }
}
function metadata(p: DerivedProject) {
  validate(p);
  const data = Buffer.from(JSON.stringify(p));
  if (data.length > maxManifestBytes) throw Error('E_3D_SIZE');
  return data;
}
function checkTexture(p: DerivedProject, bytes: Uint8Array) {
  const { width, height } = pngSize(bytes);
  if (p.texture.width !== width || p.texture.height !== height || hash(bytes) !== p.texture.sha256)
    throw Error('E_3D_RESOURCE');
}
async function replace(path: string, prepare: () => Promise<Buffer[]>) {
  const stage = await lockForStaging(path);
  let created = false;
  try {
    const chunks = await prepare();
    const handle = await open(stage.path, 'wx');
    created = true;
    try {
      for (const bytes of chunks) await handle.writeFile(bytes);
      await handle.sync();
    } finally {
      await handle.close();
    }
    await rename(stage.path, path);
    created = false;
  } finally {
    try {
      if (created) await unlink(stage.path);
    } finally {
      await stage.release();
    }
  }
}
export class DerivedStore {
  constructor(
    private root: string,
    private verifyImage?: (png: Uint8Array) => void,
  ) {}
  private dir(id: string) {
    if (!validId(id)) throw Error('E_3D_FORMAT');
    return join(this.root, id);
  }
  private async manifest(id: string, file: string): Promise<DerivedProject> {
    const p = JSON.parse(
      (await bounded(join(this.dir(id), file), maxManifestBytes)).toString('utf8'),
    ) as DerivedProject;
    validate(p);
    if (p.id !== id) throw Error('E_3D_FORMAT');
    return p;
  }
  private async checkpoint(id: string) {
    try {
      return { project: await this.manifest(id, 'project.json'), recovered: false };
    } catch {
      return { project: await this.manifest(id, 'previous.json'), recovered: true };
    }
  }
  async list() {
    await mkdir(this.root, { recursive: true });
    const items: { id: string; name: string; revision: number }[] = [];
    for (const item of await readdir(this.root, { withFileTypes: true })) {
      if (!item.isDirectory() || !validId(item.name)) continue;
      try {
        const { project: p } = await this.checkpoint(item.name);
        items.push({ id: p.id, name: p.name, revision: p.revision });
      } catch {
        items.push({ id: item.name, name: '복구할 저장본 확인 필요', revision: 0 });
      }
    }
    return items.sort((a, b) => a.name.localeCompare(b.name));
  }
  async load(id: string) {
    const { project, recovered } = await this.checkpoint(id);
    const png = await bounded(join(this.dir(id), 'front.png'), maxPngBytes);
    checkTexture(project, png);
    return { project, png, recovered };
  }
  private async install(project: DerivedProject, png: Uint8Array) {
    const json = metadata(project);
    checkTexture(project, png);
    this.verifyImage?.(png);
    await mkdir(this.root, { recursive: true });
    const staging = await mkdtemp(join(this.root, '.creating-'));
    try {
      for (const [name, data] of [
        ['front.png', png],
        ['project.json', json],
      ] as const) {
        const f = await open(join(staging, name), 'wx');
        try {
          await f.writeFile(data);
          await f.sync();
        } finally {
          await f.close();
        }
      }
      await rename(staging, this.dir(project.id));
    } catch (error) {
      for (const name of ['front.png', 'project.json'])
        await unlink(join(staging, name)).catch(() => {});
      await rmdir(staging).catch(() => {});
      throw error;
    }
    return project;
  }
  async create(name: string, source: Source | null, png: Uint8Array) {
    const size = pngSize(png);
    return this.install(
      {
        format: '2dsketcher-derived/1',
        id: randomUUID(),
        name,
        revision: 0,
        source,
        texture: { sha256: hash(png), ...size },
        applied: null,
        candidate: null,
        rig: { state: 'unprepared' },
        expressions: { state: 'unprepared' },
      },
      png,
    );
  }
  async update(id: string, expected: number, change: Change) {
    let next: DerivedProject;
    await replace(join(this.dir(id), 'project.json'), async () => {
      const { project } = await this.checkpoint(id);
      next = changed(project, expected, change);
      await replace(join(this.dir(id), 'previous.json'), async () => [metadata(project)]);
      return [metadata(next)];
    });
    return next!;
  }
  async withRevision<T>(
    id: string,
    revision: number,
    action: (project: DerivedProject, png: Buffer) => Promise<T>,
  ) {
    const guard = await lockForStaging(join(this.dir(id), 'project.json'));
    try {
      const { project, png } = await this.load(id);
      if (project.revision !== revision) throw Error('E_3D_STALE');
      return await action(project, png);
    } finally {
      await guard.release();
    }
  }
  async confirmation(id: string): Promise<(ExternalReceipt & { confirmedAt: string }) | null> {
    try {
      const value = JSON.parse(
        (await bounded(join(this.dir(id), 'external-confirmation.json'), 4096)).toString('utf8'),
      );
      if (
        value.projectId !== id ||
        value.profile !== externalProfile ||
        !Number.isSafeInteger(value.revision) ||
        value.revision < 0 ||
        !/^[0-9a-f]{64}$/.test(value.sha256) ||
        !Number.isSafeInteger(value.bytes) ||
        value.bytes < 1 ||
        typeof value.confirmedAt !== 'string' ||
        !Number.isFinite(Date.parse(value.confirmedAt))
      )
        return null;
      return {
        projectId: id,
        profile: externalProfile,
        revision: value.revision,
        sha256: value.sha256,
        bytes: value.bytes,
        confirmedAt: value.confirmedAt,
      };
    } catch (e) {
      if ((e as NodeJS.ErrnoException).code === 'ENOENT') return null;
      throw e;
    }
  }
  async confirmExternal(receipt: ExternalReceipt) {
    const record = { ...receipt, confirmedAt: new Date().toISOString() };
    await replace(join(this.dir(receipt.projectId), 'external-confirmation.json'), async () => [
      Buffer.from(JSON.stringify(record)),
    ]);
    return record;
  }
  async exportFile(id: string, expected: number, path: string) {
    if (extname(path).toLowerCase() !== '.sketch3d') throw Error('E_3D_EXTENSION');
    await replace(path, async () => {
      const { project, png } = await this.load(id);
      if (project.revision !== expected) throw Error('E_3D_STALE');
      const json = metadata(project),
        header = Buffer.alloc(44);
      magic.copy(header);
      header.writeUInt32LE(json.length, 8);
      createHash('sha256').update(json).digest().copy(header, 12);
      return [header, json, png];
    });
  }
  async importFile(path: string) {
    const all = await bounded(path, 44 + maxManifestBytes + maxPngBytes);
    if (all.length < 44 || !all.subarray(0, 8).equals(magic)) throw Error('E_3D_FORMAT');
    const length = all.readUInt32LE(8);
    if (length > maxManifestBytes || length + 44 >= all.length) throw Error('E_3D_FORMAT');
    const json = all.subarray(44, 44 + length),
      png = all.subarray(44 + length);
    if (!createHash('sha256').update(json).digest().equals(all.subarray(12, 44)))
      throw Error('E_3D_FORMAT');
    const p = JSON.parse(json.toString('utf8')) as DerivedProject;
    validate(p);
    checkTexture(p, png);
    try {
      await stat(this.dir(p.id));
      const current = await this.load(p.id);
      if (JSON.stringify(current.project) === JSON.stringify(p)) return current;
      // A moved or older portable snapshot becomes a separate working copy on collision.
      p.id = randomUUID();
      p.name = p.name.slice(0, 110) + ' (사본)';
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
    }
    await this.install(p, png);
    return { project: p, png, recovered: false };
  }
}
