import { spawn } from 'node:child_process';
import { createHash, randomUUID } from 'node:crypto';
import { createReadStream, existsSync } from 'node:fs';
import { link, lstat, mkdir, mkdtemp, readFile, rename, rm, symlink, unlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { basename, dirname, isAbsolute, join } from 'node:path';
import { ARTWORK_WEIGHTS_BYTES, ARTWORK_WEIGHTS_SHA } from '../../packages/generation';

type Weights = { file: string; stamp: string };
export class ProductArtwork {
  private file: string | null = null;
  private verified: Weights | null = null;
  constructor(private directory: string, private settings: string) {}

  get available(): boolean {
    return existsSync(join(this.directory, 'sd-cli.exe'));
  }

  get ready(): boolean {
    return this.file !== null && existsSync(this.file);
  }

  async load(): Promise<void> {
    try {
      if ((await lstat(this.settings)).size > 8192) return;
      const file: unknown = JSON.parse(await readFile(this.settings, 'utf8'));
      if (typeof file === 'string' && isAbsolute(file) && !file.startsWith('\\\\')) this.file = file;
    } catch {
      // First use and invalid machine preferences both lead to model selection.
    }
  }

  private async verify(file: string, signal?: AbortSignal): Promise<void> {
    if (!isAbsolute(file) || file.startsWith('\\\\')) throw Error('E_GEN_FILES');
    const stamp = async () => {
      const info = await lstat(file).catch(() => null);
      if (!info?.isFile() || info.size !== ARTWORK_WEIGHTS_BYTES) throw Error('E_GEN_INTEGRITY');
      return [info.dev, info.ino, info.mtimeMs, info.ctimeMs].join(':');
    };
    const before = await stamp();
    if (this.verified?.file === file && this.verified.stamp === before) return;
    const hash = createHash('sha256');
    for await (const bytes of createReadStream(file, { signal, highWaterMark: 1024 * 1024 }))
      hash.update(bytes);
    if (hash.digest('hex') !== ARTWORK_WEIGHTS_SHA || before !== (await stamp()))
      throw Error('E_GEN_INTEGRITY');
    this.verified = { file, stamp: before };
  }

  async select(file: string): Promise<void> {
    await this.verify(file);
    const temporary = this.settings + '.' + randomUUID();
    await mkdir(dirname(this.settings), { recursive: true });
    try {
      await writeFile(temporary, JSON.stringify(file), { flag: 'wx' });
      await rename(temporary, this.settings);
      this.file = file;
    } finally {
      await unlink(temporary).catch(() => {});
    }
  }

  async render(
    conditioning: string,
    seeds: readonly number[],
    signal: AbortSignal,
    image: (png: Buffer, index: number) => void,
    progress: (index: number) => void,
  ): Promise<void> {
    const weights = this.file;
    if (!weights || !this.ready) throw Error('E_GEN_FILES');
    await this.verify(weights, signal);
    signal.throwIfAborted();
    const work = await mkdtemp(join(tmpdir(), '2dsketcher-art-'));
    try {
      let model = 'weights.safetensors';
      try {
        await link(weights, join(work, model));
      } catch {
        // A Windows junction also accommodates weights on another local volume.
        await symlink(dirname(weights), join(work, 'weights-folder'), 'junction');
        model = join('weights-folder', basename(weights));
      }
      for (const [index, seed] of seeds.entries()) {
        signal.throwIfAborted();
        progress(index);
        const filename = index + '.png';
        const output = join(work, filename);
        const child = spawn(join(this.directory, 'sd-cli.exe'), [
          '--model', model, '--prompt', conditioning,
          '--negative-prompt', 'multiple people, cropped head, profile, text, watermark, nsfw',
          '--seed', String(seed), '--steps', '20', '--cfg-scale', '7.5',
          '--sampling-method', 'euler', '--width', '512', '--height', '512',
          '--type', 'f16', '--mmap', '--output', filename,
        ], { cwd: work, stdio: 'ignore', windowsHide: true, signal });
        child.on('error', () => {});
        const exit = await new Promise<number | null>((resolve) => child.once('close', resolve));
        signal.throwIfAborted();
        if (exit !== 0 || (await lstat(output)).size > 2 * 1024 * 1024) throw Error('E_GEN_FAILED');
        image(await readFile(output), index);
        await unlink(output);
      }
    } finally {
      await rm(work, { recursive: true, force: true });
    }
  }
}
