import { app, dialog, ipcMain, type BrowserWindow, type IpcMainInvokeEvent } from 'electron';
import { spawn } from 'node:child_process';
import { join } from 'node:path';
import { existsSync } from 'node:fs';
import type { ProjectSession } from '../../packages/project-session';
import type { RightsEntry } from '../../packages/generation';

async function rightsWorker(
  root: string,
  store: string,
  action: string,
  data: object,
): Promise<unknown> {
  const python = join(root, '.venv-product/Scripts/python.exe');
  if (!existsSync(python)) throw Error('E_RIGHTS_ENV');
  return new Promise((resolve, reject) => {
    const child = spawn(
      python,
      ['-I', '-u', join(root, 'worker/generation_rights.py'), store, action],
      { windowsHide: true, stdio: ['pipe', 'pipe', 'ignore'] },
    );
    let message = '';
    child.stdout.setEncoding('utf8').on('data', (text) => {
      message += text;
      if (message.length > 1024 * 1024) child.kill();
    });
    child.once('error', () => reject(Error('E_RIGHTS_ENV')));
    child.once('close', () => {
      try {
        const result = JSON.parse(message);
        if (result.error) throw Error(result.error);
        resolve(result.value);
      } catch (e) {
        reject(e);
      }
    });
    child.stdin.on('error', () => {});
    child.stdin.end(JSON.stringify(data) + '\n');
  });
}
export function installGenerationRights(
  win: BrowserWindow,
  session: ProjectSession,
  root: string,
  available: boolean,
  trusted: (event: IpcMainInvokeEvent) => void,
) {
  const store = join(app.getPath('userData'), 'generation-rights');
  let busy = false;
  ipcMain.handle(
    'generation:rights',
    async (event, action: unknown, args: Record<string, unknown> = {}) => {
      trusted(event);
      if (!available) return { entries: [], error: 'E_GEN_UNAVAILABLE' };
      if (busy) return { entries: [], error: 'E_GEN_BUSY' };
      busy = true;
      try {
        if (action === 'grant') {
          if (
            args.agree !== true ||
            typeof args.expires !== 'string' ||
            !/^\d{4}-\d{2}-\d{2}$/.test(args.expires)
          )
            throw Error('E_OPT_IN');
          session.generationForConsent(args.projectId, args.candidateId);
          const picked = await dialog.showOpenDialog(win, {
            title: '학습 권한 증빙 선택',
            properties: ['openFile'],
          });
          if (picked.canceled || !picked.filePaths[0]) throw Error('E_RIGHTS_CANCELLED');
          const source = session.generationForConsent(args.projectId, args.candidateId);
          await rightsWorker(root, store, action, {
            ...source,
            agree: true,
            expires: args.expires,
            proof: picked.filePaths[0],
          });
        } else if (action === 'withdraw') {
          if (typeof args.receipt !== 'string' || !/^[a-f0-9]{32}$/.test(args.receipt))
            throw Error('E_RECEIPT');
          await rightsWorker(root, store, action, { receipt: args.receipt });
        } else if (action !== 'list') throw Error('E_RIGHTS');
        const offset =
          Number.isSafeInteger(args.offset) && Number(args.offset) >= 0 ? Number(args.offset) : 0;
        const entries = (await rightsWorker(root, store, 'list', { offset })) as RightsEntry[];
        return { entries: entries.slice(0, 25), hasMore: entries.length > 25 };
      } catch (e) {
        const message = e instanceof Error ? e.message : '';
        return { entries: [], error: /^E_[A-Z0-9_]+$/.test(message) ? message : 'E_RIGHTS' };
      } finally {
        busy = false;
      }
    },
  );
  win.once('closed', () => ipcMain.removeHandler('generation:rights'));
}
