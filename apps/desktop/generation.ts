import { spawn, type ChildProcessWithoutNullStreams } from 'node:child_process';
import { createHash, randomInt, randomUUID } from 'node:crypto';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { createInterface } from 'node:readline';
import { ipcMain, nativeImage, type BrowserWindow, type IpcMainInvokeEvent } from 'electron';
import type { ProjectSession } from '../../packages/project-session';
import {
  ADAPTER,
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

type Saved = { png: Buffer; thumbnail: Buffer; card: Candidate; receipt: GenerationReceipt };
export function installGeneration(
  win: BrowserWindow,
  session: ProjectSession,
  root: string,
  available: boolean,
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
  const view = (): GenerationView => ({
    available,
    running: !!child,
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
    if (!child || child.killed || phase === 'cancelled') return;
    phase = reason;
    const stopping = child;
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
  const unsubscribe = session.subscribe(() => {
    if (child && session.runtimeBusy()) stop();
  });
  function start(prompt: unknown, model: unknown, requestedSeed: unknown) {
    if (child) throw Error('E_GEN_BUSY');
    if (session.runtimeBusy() || shellBusy()) throw Error('E_GEN_RUNNING');
    if (model !== MODEL && model !== COMPARISON_MODEL) throw Error('E_GEN_VERSION');
    const conditioning = describe(prompt);
    const python = join(process.env.LOCALAPPDATA ?? '', '2DSketcher/ml38/env/Scripts/python.exe');
    if (!existsSync(python)) throw Error('E_GEN_ENV');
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
    const proc = spawn(python, ['-I', '-u', join(root, 'worker/generation.py')], {
      cwd: root,
      windowsHide: true,
      stdio: 'pipe',
      env: { ...process.env, PYTHONUTF8: '1' },
    });
    child = proc;
    requestId = id;
    phase = 'queued';
    error = null;
    step = 0;
    index = 0;
    filtered = 0;
    const createdAt = new Date().toISOString();
    const done = new Set<number>();
    const lines = createInterface({ input: proc.stdout });
    proc.stderr.resume(); // Library messages may contain local paths.
    const timer = setTimeout(() => {
      error = 'E_GEN_TIMEOUT';
      stop('failed');
    }, 300000);
    lines.on('line', (line) => {
      if (child !== proc || phase === 'cancelled' || phase === 'failed') return;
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
        const png = Buffer.from(m.png, 'base64');
        const image = nativeImage.createFromBuffer(png),
          size = image.getSize();
        if (size.width !== 512 || size.height !== 512) throw Error();
        const candidateId = randomUUID(),
          pngSha = createHash('sha256').update(png).digest('hex');
        const receipt = {
          requestId: id,
          previousRequestId,
          candidateId,
          prompt: prompt as string,
          conditioning,
          model,
          recipe: RECIPE,
          baseRevision: BASE,
          adapterSha: model === MODEL ? ADAPTER : COMPARISON_ADAPTER,
          seed: seeds[index]!,
          pngSha,
          createdAt,
          adoptedRevision: 0,
        };
        for (const [key, old] of store)
          if (old.card.requestId !== id && key !== selected) store.delete(key);
        store.set(candidateId, {
          png,
          thumbnail: image.resize({ width: 192 }).toPNG(),
          receipt,
          card: {
            model,
            id: candidateId,
            requestId: id,
            prompt: receipt.prompt,
            seed: receipt.seed,
            thumbnail: 'assets/generation/' + candidateId + '/thumb.png',
          },
        });
        done.add(index);
      } catch {
        error = 'E_GEN_FAILED';
        stop('failed');
      }
    });
    proc.stdin.on('error', () => {});
    proc.on('error', () => {
      error = 'E_GEN_ENV';
      phase = 'failed';
    });
    proc.once('close', (code) => {
      clearTimeout(timer);
      lines.close();
      if (child !== proc) return;
      child = null;
      if (!requestId) {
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
    (event, action: string, args: Record<string, unknown> = {}) => {
      trusted(event);
      try {
        if (action !== 'view' && !available) throw Error('E_GEN_UNAVAILABLE');
        if (action === 'start') start(args.prompt, args.model, args.seed);
        else if (action === 'cancel') stop();
        else if (action === 'discard') {
          stop();
          store.clear();
          selected = null;
          requestId = null;
          error = null;
          if (!child) phase = 'idle';
        } else if (action === 'select' || action === 'adopt') {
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
    stop();
    store.clear();
    unsubscribe();
    ipcMain.removeHandler('generation:local');
  });
  async function releaseForRuntime(): Promise<boolean> {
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
    const entry = store.get(id);
    return original ? entry?.png : entry?.thumbnail;
  }
  return { resource, releaseForRuntime };
}
