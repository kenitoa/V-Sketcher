import { createHash } from 'node:crypto';
import { createReadStream } from 'node:fs';
import { lstat, open, realpath, rename, unlink } from 'node:fs/promises';
import { dirname, extname, resolve } from 'node:path';
import { lockForStaging } from '../project-storage/atomic';
import type { DerivedProject } from './model';
import { externalProfile } from './export-profile';
import { glbChunks } from './glb';

export async function glbHash(path: string) {
  try {
    const s = await lstat(path);
    if (!s.isFile() || s.isSymbolicLink() || s.size > 268435456) throw Error('E_3D_TARGET');
    const digest = createHash('sha256');
    for await (const chunk of createReadStream(path)) digest.update(chunk);
    return digest.digest('hex');
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === 'ENOENT') return null;
    throw e;
  }
}
export function externalBytes(project: DerivedProject, png: Uint8Array) {
  const chunks = glbChunks(project, png),
    digest = createHash('sha256');
  let bytes = 0;
  for (const chunk of chunks) {
    bytes += chunk.length;
    digest.update(chunk);
  }
  return {
    chunks,
    receipt: {
      projectId: project.id,
      revision: project.revision,
      profile: externalProfile,
      sha256: digest.digest('hex'),
      bytes,
    },
  };
}
export async function saveGlb(
  path: string,
  expected: string | null,
  project: DerivedProject,
  png: Uint8Array,
  signal: AbortSignal,
) {
  const target = resolve(path);
  if (
    extname(target).toLowerCase() !== '.glb' ||
    target.startsWith('\\\\') ||
    (await realpath(dirname(target))).toLowerCase() !== dirname(target).toLowerCase()
  )
    throw Error('E_3D_TARGET');
  const boundary = () => {
    if (signal.aborted) throw Error('E_3D_CANCEL');
  };
  boundary();
  const stage = await lockForStaging(target);
  let created = false;
  try {
    if ((await glbHash(target)) !== expected) throw Error('E_3D_CONFLICT');
    const { chunks, receipt } = externalBytes(project, png);
    const f = await open(stage.path, 'wx');
    created = true;
    try {
      for (const chunk of chunks) {
        boundary();
        await f.writeFile(chunk);
      }
      await f.sync();
    } finally {
      await f.close();
    }
    if ((await glbHash(stage.path)) !== receipt.sha256) throw Error('E_3D_VERIFY');
    if ((await glbHash(target)) !== expected) throw Error('E_3D_CONFLICT');
    boundary();
    await rename(stage.path, target);
    created = false;
    return receipt;
  } finally {
    try {
      if (created) await unlink(stage.path);
    } finally {
      await stage.release();
    }
  }
}
