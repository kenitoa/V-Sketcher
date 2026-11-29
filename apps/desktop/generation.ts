import { spawn, type ChildProcessWithoutNullStreams } from 'node:child_process';
import { createHash, randomInt, randomUUID } from 'node:crypto';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { createInterface } from 'node:readline';
import { dialog, ipcMain, nativeImage, shell, type BrowserWindow, type IpcMainInvokeEvent } from 'electron';
import type { ProjectSession } from '../../packages/project-session';
import {
  ADAPTER,
  ARTWORK_MODEL,
  ARTWORK_RECIPE,
  ARTWORK_REVISION,
  ARTWORK_WEIGHTS_SHA,
  COMPARISON_ADAPTER,
  COMPARISON_MODEL,
  BASE,
  MODEL,
  RECIPE,
  describe,
  type Candidate,
  type GenerationReceipt,
  type GenerationView,
} from '../../packages/generation';
import type { ProductArtwork } from './product-artwork';

type Saved = { png: Buffer; thumbnail: Buffer; card: Candidate; receipt: GenerationReceipt };
export function installGeneration(
  win: BrowserWindow,
  session: ProjectSession,
  root: string,
  research: boolean,
  artwork: ProductArtwork,
  shellBusy: () => boolean,
  trusted: (event: IpcMainInvokeEvent) => void,
) {
  const store = new Map<string, Saved>();
  let selected: string | null = null,
    requestId: string | null = null,
    phase = 'idle',
    error: string | null = null;
  let index = 0,
    step = 0,
    filtered = 0,
    child: ChildProcessWithoutNullStreams | null = null;
  let product: { controller: AbortController; done: Promise<void> } | null = null;
  let stoppingChild: ChildProcessWithoutNullStreams | null = null;
  let choosing = false;
  let owner: string | null = null;
  const available = research || artwork.available;
  const view = (): GenerationView => ({
    available,
    research,
    ...(artwork.available ? { artwork: { ready: artwork.ready } } : {}),
    running: !!(child || product),
    phase,
    error,
    index,
    step,
    filtered,
    selected,
    requestId,
    candidates: [...store.values()].map((s) => s.card),
  });
  function stop(reason = 'cancelled') {
    if (product && !product.controller.signal.aborted) {
      phase = reason;
      product.controller.abort();
    }
    if (!child || child.killed || stoppingChild === child) return;
    phase = reason;
    const stopping = child;
    stoppingChild = stopping;
    if (process.platform === 'win32' && stopping.pid) {
      // The Windows venv launcher owns the CUDA interpreter as a child.
      const killer = spawn(
        join(process.env.SystemRoot ?? 'C:/Windows', 'System32/taskkill.exe'),
        ['/PID', String(stopping.pid), '/T', '/F'],
        { windowsHide: true, stdio: 'ignore' },
      );
      killer.once('error', () => stopping.kill());
    } else stopping.kill();
  }
  function discard() {
    stop();
    store.clear();
    owner = selected = requestId = error = null;
    index = step = filtered = 0;
    phase = 'idle';
  }
  const unsubscribe = session.subscribe(() => {
    if (owner && owner !== session.generationSession()) discard();
    else if ((child || product) && session.runtimeBusy()) stop();
  });
  function retain(png: Buffer, details: Omit<GenerationReceipt, 'candidateId' | 'pngSha' | 'adoptedRevision'>) {
    const image = nativeImage.createFromBuffer(png);
    const size = image.getSize();
    if (size.width !== 512 || size.height !== 512) throw Error('E_GEN_FAILED');
    const candidateId = randomUUID();
    const receipt: GenerationReceipt = {
      ...details,
      candidateId,
      pngSha: createHash('sha256').update(png).digest('hex'),
      adoptedRevision: 0,
    };
    for (const [key, old] of store)
      if (old.card.requestId !== receipt.requestId && key !== selected) store.delete(key);
    store.set(candidateId, {
      png,
      thumbnail: image.resize({ width: 192 }).toPNG(),
      receipt,
      card: {
        model: receipt.model,
        id: candidateId,
        requestId: receipt.requestId,
        prompt: receipt.prompt,
        seed: receipt.seed,
        thumbnail: 'assets/generation/' + candidateId + '/thumb.png',
      },
    });
  }
  function start(prompt: unknown, model: unknown, requestedSeed: unknown) {
    if (child || product || choosing) throw Error('E_GEN_BUSY');
    if (session.runtimeBusy() || shellBusy()) throw Error('E_GEN_RUNNING');
    if (model !== ARTWORK_MODEL && model !== MODEL && model !== COMPARISON_MODEL)
      throw Error('E_GEN_VERSION');
    if (
      !(artwork.available && model === ARTWORK_MODEL) &&
      !(research && (model === MODEL || model === COMPARISON_MODEL))
    ) throw Error('E_GEN_VERSION');
    const conditioning = describe(prompt);
    const python = join(process.env.LOCALAPPDATA ?? '', '2DSketcher/ml38/env/Scripts/python.exe');
    if (model === ARTWORK_MODEL ? !artwork.ready : !existsSync(python))
      throw Error(model === ARTWORK_MODEL ? 'E_GEN_FILES' : 'E_GEN_ENV');
    const origin = session.generationSession();
    if (!origin) throw Error('E_GEN_STALE');
    if (
      requestedSeed !== undefined &&
      (typeof requestedSeed !== 'number' ||
        !Number.isSafeInteger(requestedSeed) ||
        requestedSeed < 0 ||
        requestedSeed > 0xffffffff)
    )
      throw Error('E_GEN_SEED');
    const previousRequestId = requestId,
      id = randomUUID(),
      seeds =
        typeof requestedSeed === 'number'
          ? [requestedSeed, (requestedSeed + 1) >>> 0]
          : [randomInt(0x100000000), randomInt(0x100000000)];
    if (seeds[1] === seeds[0]) seeds[1] = (seeds[0]! + 1) >>> 0;
    requestId = id;
    owner = origin;
    const current = () => requestId === id && owner === session.generationSession();
    phase = 'queued';
    error = null;
    step = 0;
    index = 0;
    filtered = 0;
    const createdAt = new Date().toISOString();
    if (model === ARTWORK_MODEL) {
      const controller = new AbortController();
      const timer = setTimeout(() => {
        if (!current()) return;
        error = 'E_GEN_TIMEOUT';
        stop('failed');
      }, 300000);
      phase = 'verify';
      const done = artwork.render(conditioning, seeds, controller.signal, (png, position) => {
        if (!current() || controller.signal.aborted) return;
        retain(png, {
          requestId: id, previousRequestId, prompt: prompt as string, conditioning,
          model, recipe: ARTWORK_RECIPE, baseRevision: ARTWORK_REVISION, adapterSha: null,
          weightsSha: ARTWORK_WEIGHTS_SHA, seed: seeds[position]!, createdAt,
        });
      }, (position) => {
        if (!current() || controller.signal.aborted) return;
        phase = 'render';
        index = position;
      }).then(() => {
        if (current() && !controller.signal.aborted) phase = 'ready';
      }).catch((failure: unknown) => {
        if (!current() || controller.signal.aborted) return;
        const code = failure instanceof Error ? failure.message : '';
        error = /^E_GEN_(FILES|INTEGRITY)$/.test(code) ? code : 'E_GEN_FAILED';
        phase = 'failed';
      }).finally(() => {
        clearTimeout(timer);
        product = null;
        if (!requestId) phase = 'idle';
      });
      product = { controller, done };
      return;
    }
    const proc = spawn(python, ['-I', '-u', join(root, 'worker/generation.py')], {
      cwd: root,
      windowsHide: true,
      stdio: 'pipe',
      env: { ...process.env, PYTHONUTF8: '1' },
    });
    child = proc;
    const done = new Set<number>();
    const lines = createInterface({ input: proc.stdout });
    proc.stderr.resume(); // Library messages may contain local paths.
    const timer = setTimeout(() => {
      if (!current()) return;
      error = 'E_GEN_TIMEOUT';
      stop('failed');
    }, 300000);
    lines.on('line', (line) => {
      if (child !== proc || !current() || phase === 'cancelled' || phase === 'failed') return;
      try {
        if (line.length > 2200000) throw Error();
        const m = JSON.parse(line);
        if (m.phase === 'error') {
          error =
            typeof m.code === 'string' &&
            /^E_GEN_(ENV|FILES|VERSION|DEVICE|INTEGRITY|MEMORY|FAILED|REQUEST|PROMPT)$/.test(m.code)
              ? m.code
              : 'E_GEN_FAILED';
          phase = 'failed';
          return;
        }
        if (m.phase === 'verify' || m.phase === 'load') {
          phase = m.phase;
          return;
        }
        if (m.index !== 0 && m.index !== 1) throw Error();
        index = m.index;
        if (m.phase === 'render') {
          phase = 'render';
          step = m.step;
          return;
        }
        if (done.has(index)) throw Error();
        if (m.phase === 'filtered') {
          filtered++;
          done.add(index);
          return;
        }
        if (m.phase !== 'image' || typeof m.png !== 'string') throw Error();
        retain(Buffer.from(m.png, 'base64'), {
          requestId: id,
          previousRequestId,
          prompt: prompt as string,
          conditioning,
          model,
          recipe: RECIPE,
          baseRevision: BASE,
          adapterSha: model === MODEL ? ADAPTER : COMPARISON_ADAPTER,
          seed: seeds[index]!,
          createdAt,
        });
        done.add(index);
      } catch {
        error = 'E_GEN_FAILED';
        stop('failed');
      }
    });
    proc.stdin.on('error', () => {});
    proc.on('error', () => {
      if (!current()) return;
      error = 'E_GEN_ENV';
      phase = 'failed';
    });
    proc.once('close', (code) => {
      clearTimeout(timer);
      lines.close();
      if (child !== proc) return;
      stoppingChild = null;
      child = null;
      if (!current()) {
        phase = 'idle';
        return;
      }
      if (phase === 'cancelled' || phase === 'failed') return;
      if (code !== 0 || done.size !== 2) {
        phase = 'failed';
        error = 'E_GEN_FAILED';
        return;
      }
      phase = filtered === 2 ? 'filtered' : 'ready';
    });
    proc.stdin.end(JSON.stringify({ model, conditioning, seeds, ownerPid: process.pid }) + '\n');
  }
  ipcMain.handle(
    'generation:local',
    async (event, action: string, args: Record<string, unknown> = {}) => {
      trusted(event);
      try {
        if (args.sessionId !== undefined && args.sessionId !== session.generationSession())
          throw Error('E_GEN_STALE');
        if (action !== 'view' && !available) throw Error('E_GEN_UNAVAILABLE');
        if (action === 'weights-info') {
          await shell.openExternal(
            'https://huggingface.co/stable-diffusion-v1-5/stable-diffusion-v1-5/blob/' +
            ARTWORK_REVISION + '/v1-5-pruned-emaonly.safetensors',
          );
        } else if (action === 'weights') {
          if (!artwork.available) throw Error('E_GEN_UNAVAILABLE');
          if (choosing || product || child) throw Error('E_GEN_BUSY');
          choosing = true;
          try {
            const chosen = await dialog.showOpenDialog(win, {
              title: 'Stable Diffusion 1.5 가중치 선택',
              properties: ['openFile'],
              filters: [{ name: 'Stable Diffusion 1.5', extensions: ['safetensors'] }],
            });
            if (!chosen.canceled && chosen.filePaths[0]) await artwork.select(chosen.filePaths[0]);
          } finally {
            choosing = false;
          }
        } else if (action === 'start') start(args.prompt, args.model, args.seed);
        else if (action === 'cancel') stop();
        else if (action === 'discard') discard();
        else if (action === 'select' || action === 'adopt') {
          if (!owner || owner !== session.generationSession()) throw Error('E_GEN_STALE');
          const found = typeof args.id === 'string' ? store.get(args.id) : undefined;
          if (!found) throw Error('E_GEN_STALE');
          if (action === 'adopt')
            session.importGenerated(args.projectId, args.revision, found.png, found.receipt);
          selected = found.card.id;
        } else if (action !== 'view') throw Error('E_GEN_REQUEST');
        return { view: view() };
      } catch (e) {
        const code =
          e instanceof Error && /^E_[A-Z0-9_]+$/.test(e.message) ? e.message : 'E_GEN_FAILED';
        return { view: view(), error: code };
      }
    },
  );
  win.once('closed', () => {
    discard();
    unsubscribe();
    ipcMain.removeHandler('generation:local');
  });
  async function releaseForRuntime(): Promise<boolean> {
    if (product) {
      const current = product;
      stop();
      return new Promise((resolve) => {
        const timer = setTimeout(() => resolve(false), 8000);
        void current.done.then(() => {
          clearTimeout(timer);
          resolve(true);
        });
      });
    }
    const worker = child;
    if (!worker) return true;
    return new Promise((resolve) => {
      const closed = () => {
        clearTimeout(timer);
        resolve(true);
      };
      const timer = setTimeout(() => {
        worker.off('close', closed);
        resolve(false);
      }, 8000);
      worker.once('close', closed);
      stop();
    });
  }
  function resource(id: string, original: boolean): Buffer | undefined {
    if (!owner || owner !== session.generationSession()) return undefined;
    const entry = store.get(id);
    return original ? entry?.png : entry?.thumbnail;
  }
  return { resource, releaseForRuntime };
}
