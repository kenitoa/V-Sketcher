import {
  app,
  dialog,
  ipcMain,
  nativeImage,
  type BrowserWindow,
  type IpcMainInvokeEvent,
} from 'electron';
import { randomUUID } from 'node:crypto';
import { glbHash, saveGlb, externalBytes } from '../../packages/derived-3d/glb-file';
import { checkExternal } from '../../packages/derived-3d/export-profile';
import { shellScene, shellTexture } from '../../packages/derived-3d/runtime';
import { validId } from '../../packages/derived-3d/model';
import type { ShellSource } from '../../packages/broadcast';
import { join } from 'node:path';
import { DerivedStore } from '../../packages/derived-3d/storage';
import { maxPngBytes, sourceSnapshot, type Change } from '../../packages/derived-3d/model';
import type { Project } from '../../packages/project-model';
import type { CharacterIdentity } from '../../packages/execution/character-chat';
export class DerivedExecution {
  current: { owner: string; projectId: string; character: CharacterIdentity; source: ShellSource } | null = null;
  preparing: string | null = null;
  generation = 0;
  source(id: string) {
    return this.current?.source.id === id ? this.current.source : null;
  }
}
export function installDerivedProjects(
  window: BrowserWindow,
  trusted: (e: IpcMainInvokeEvent) => void,
  current: () => Project | null,
  execution: DerivedExecution,
  busy2D: () => boolean,
  releaseGenerator: () => Promise<boolean>,
  end: (owner: string) => Promise<void>,
  testDestination?: string,
  characterCheckFile?: string,
) {
  const store = new DerivedStore(join(app.getPath('userData'), 'derived-3d'), (png) => {
    if (
      nativeImage
        .createFromBuffer(Buffer.from(png.buffer, png.byteOffset, png.byteLength))
        .isEmpty()
    )
      throw Error('E_3D_PNG');
  });
  function on<T extends unknown[], R>(action: string, fn: (...args: T) => Promise<R>) {
    ipcMain.handle('derived:' + action, async (e, ...args) => {
      trusted(e);
      try {
        return { ok: true, value: await fn(...(args as T)) };
      } catch (error) {
        const message = error instanceof Error ? error.message : '';
        return {
          ok: false,
          code: /^E_(3D_[A-Z_]+|SAVE_BUSY)$/.test(message) ? message : 'E_3D_IO',
        };
      }
    });
  }
  async function stop(owner: string) {
    if (execution.preparing === owner) {
      execution.preparing = null;
      ++execution.generation;
    }
    if (execution.current?.owner !== owner) return false;
    execution.current = null;
    await end(owner);
    return true;
  }
  window.webContents.on('render-process-gone', () => {
    ++execution.generation;
    execution.preparing = null;
    if (execution.current) void stop(execution.current.owner);
  });
  on('stop-run', stop);
  on('activate', async (id: string, revision: number, owner: string, base: string | null) => {
    if (!validId(id) || !validId(owner) || !Number.isSafeInteger(revision))
      throw Error('E_3D_FORMAT');
    const prior = execution.current,
      generation = execution.generation;
    if (
      busy2D() ||
      execution.preparing !== null ||
      (prior
        ? prior.source.id !== base || prior.projectId !== id || prior.owner !== owner
        : base !== null)
    )
      throw Error('E_3D_BUSY');
    execution.preparing = owner;
    try {
      const { project, png } = await store.load(id);
      if (project.revision !== revision) throw Error('E_3D_STALE');
      const scene = shellScene(project);
      if (generation !== execution.generation || !(await releaseGenerator()))
        throw Error('E_3D_BUSY');
      if (busy2D() || generation !== execution.generation || prior !== execution.current)
        throw Error('E_3D_BUSY');
      const source: ShellSource = {
        continuity: prior?.source.continuity ?? randomUUID(),
        scene,
        assets: prior?.source.assets.has(shellTexture(scene))
          ? prior.source.assets
          : new Map([[shellTexture(scene), png]]),
        revision,
        id: randomUUID(),
      };
      execution.current = {
        owner,
        projectId: id,
        character: {
          name: project.name,
          source: 'derived-3d',
          ...(project.character ?? project.source?.character),
          motion: ['eye_left', 'eye_right', 'mouth', 'head_yaw', 'head_roll'],
        },
        source,
      };
      return source.id;
    } finally {
      if (execution.generation === generation && execution.preparing === owner)
        execution.preparing = null;
    }
  });
  let exportJob: { id: string; abort: AbortController } | null = null;
  window.webContents.on('render-process-gone', () => exportJob?.abort.abort());
  window.once('closed', () => exportJob?.abort.abort());
  const filters = [{ name: 'glTF 2.0 Binary', extensions: ['glb'] }];
  on('external-check', async (id: string, revision: number) =>
    store.withRevision(id, revision, async (project) => ({
      ...checkExternal(project),
      confirmation: await store.confirmation(id),
    })),
  );
  on('cancel-glb', async (job: string) => {
    if (exportJob?.id !== job) return false;
    exportJob.abort.abort();
    return true;
  });
  on('export-glb', async (id: string, revision: number, job: string) => {
    if (exportJob || !validId(job)) throw Error('E_3D_BUSY');
    const abort = new AbortController();
    exportJob = { id: job, abort };
    try {
      const choice = testDestination
        ? { canceled: false, filePath: testDestination }
        : await dialog.showSaveDialog(window, {
            title: 'Blender용 GLB 저장',
            defaultPath: '캐릭터.glb',
            filters,
          });
      if (choice.canceled || !choice.filePath || abort.signal.aborted) return null;
      const path = choice.filePath,
        expected = await glbHash(path);
      return await store.withRevision(id, revision, (project, png) =>
        saveGlb(path, expected, project, png, abort.signal),
      );
    } finally {
      exportJob = null;
    }
  });
  on('confirm-glb', async (id: string, revision: number) => {
    const choice = await dialog.showOpenDialog(window, {
      title: 'Blender에서 확인한 GLB 선택',
      properties: ['openFile'],
      filters,
    });
    if (choice.canceled || !choice.filePaths[0]) return null;
    const hash = await glbHash(choice.filePaths[0]);
    return store.withRevision(id, revision, async (project, png) => {
      const { receipt } = externalBytes(project, png);
      if (receipt.sha256 !== hash) throw Error('E_3D_MISMATCH');
      return store.confirmExternal(receipt);
    });
  });
  on('list', () => store.list());
  on('load', (id: string) => store.load(id));
  on(
    'create',
    async (name: string, link: { id: string; revision: number } | null, png: Uint8Array) => {
      if (!(png instanceof Uint8Array) || png.byteLength > maxPngBytes) throw Error('E_3D_SIZE');
      const p = current();
      if (link !== null && (!p || link.id !== p.projectId || link.revision !== p.revision))
        throw Error('E_3D_STALE');
      return store.create(name, link && p ? sourceSnapshot(p) : null, png);
    },
  );
  on('update', async (id: string, rev: number, change: Change) => {
    const project = await store.update(id, rev, change);
    const live = execution.current;
    if (change.kind === 'character' && live?.projectId === id)
      Object.assign(live.character, project.character);
    return project;
  });
  on('save', async (id: string, rev: number) => {
    const result = characterCheckFile ? { canceled: false, filePath: characterCheckFile } : await dialog.showSaveDialog(window, {
      title: '3D 프로젝트 저장',
      defaultPath: '캐릭터.sketch3d',
      filters: [{ name: '3D 파생 프로젝트', extensions: ['sketch3d'] }],
    });
    if (result.canceled || !result.filePath) return false;
    await store.exportFile(id, rev, result.filePath);
    return true;
  });
  on('open', async () => {
    const result = characterCheckFile ? { canceled: false, filePaths: [characterCheckFile] } : await dialog.showOpenDialog(window, {
      title: '3D 프로젝트 열기',
      properties: ['openFile'],
      filters: [{ name: '3D 파생 프로젝트', extensions: ['sketch3d'] }],
    });
    return result.canceled || !result.filePaths[0] ? null : store.importFile(result.filePaths[0]);
  });
}
