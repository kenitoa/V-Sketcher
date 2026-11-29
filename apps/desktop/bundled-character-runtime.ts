import { spawn, type ChildProcess } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { existsSync } from 'node:fs';
import { createServer } from 'node:net';
import { availableParallelism } from 'node:os';
import { join } from 'node:path';
import { setTimeout as pause } from 'node:timers/promises';
import { BUILTIN_CHAT_MODEL } from '../../packages/execution/character-chat';
import { CHARACTER_CONTEXT, readJson } from './character-chat';

type Endpoint = { port: number; key: string };
type Instance = Endpoint & { process: ChildProcess; ready: boolean };

async function loopbackPort(): Promise<number> {
  const socket = createServer();
  return new Promise((resolve, reject) => {
    socket.once('error', reject);
    socket.listen(0, '127.0.0.1', () => {
      const address = socket.address();
      socket.close((error) => {
        if (error || !address || typeof address === 'string') reject(error);
        else resolve(address.port);
      });
    });
  });
}

export class BundledCharacterRuntime {
  private instance: Instance | null = null;
  private idle: ReturnType<typeof setTimeout> | undefined;
  constructor(private directory: string) {}

  get available(): boolean {
    return (
      existsSync(join(this.directory, 'llama-server.exe')) &&
      existsSync(join(this.directory, 'qwen2.5-0.5b-instruct-q4_k_m.gguf'))
    );
  }

  async endpoint(signal: AbortSignal): Promise<Endpoint> {
    clearTimeout(this.idle);
    let instance = this.instance;
    if (!instance) {
      const port = await loopbackPort();
      signal.throwIfAborted();
      const key = randomBytes(24).toString('hex');
      const child = spawn(
        join(this.directory, 'llama-server.exe'),
        [
          '--model', 'qwen2.5-0.5b-instruct-q4_k_m.gguf',
          '--alias', BUILTIN_CHAT_MODEL,
          '--host', '127.0.0.1', '--port', String(port),
          '--api-key', key, '--no-webui',
          '--ctx-size', String(CHARACTER_CONTEXT), '--parallel', '1', '--n-gpu-layers', '0', '--fit', 'off',
          '--threads', String(Math.min(4, availableParallelism())),
        ],
        { cwd: this.directory, windowsHide: true, stdio: 'ignore' },
      );
      const launched = { process: child, port, key, ready: false };
      this.instance = instance = launched;
      const forget = () => {
        if (this.instance === launched) this.instance = null;
      };
      child.once('error', forget);
      child.once('exit', forget);
    }
    if (!instance.ready) {
      while (this.instance === instance) {
        signal.throwIfAborted();
        try {
          const response = await fetch(`http://127.0.0.1:${instance.port}/v1/models`, {
            headers: { Authorization: 'Bearer ' + instance.key },
            redirect: 'error',
            signal: AbortSignal.any([signal, AbortSignal.timeout(900)]),
          });
          if (response.ok) {
            const body = (await readJson(response)) as { data?: { id: string }[] } | null;
            if (Array.isArray(body?.data) && body.data.some((model) => model?.id === BUILTIN_CHAT_MODEL)) {
              instance.ready = true;
              break;
            }
          } else await response.body?.cancel();
        } catch {
          signal.throwIfAborted();
        }
        await pause(160, undefined, { signal });
      }
    }
    if (!instance.ready) throw new TypeError('local model unavailable');
    return instance;
  }

  release(): void {
    clearTimeout(this.idle);
    if (this.instance) {
      this.idle = setTimeout(() => this.close(), 60_000);
      this.idle.unref();
    }
  }

  close(): void {
    clearTimeout(this.idle);
    this.instance?.process.kill();
    this.instance = null;
  }
}
