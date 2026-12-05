import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { createReadStream, createWriteStream } from 'node:fs';
import { link, mkdtemp, rm, stat, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { pipeline } from 'node:stream/promises';
import { fileURLToPath } from 'node:url';

const [zipArgument, expectedDigest, outputArgument, iconArgument] = process.argv.slice(2);
if (!zipArgument || !outputArgument || !/^[a-f0-9]{64}$/.test(expectedDigest ?? '')) {
  throw new Error('Usage: node tools/build-windows-portable.mjs <release ZIP> <ZIP SHA-256> <new EXE> [icon]');
}

const zip = resolve(zipArgument);
const output = resolve(outputArgument);
const { size } = await stat(zip);
const scratch = await mkdtemp(join(dirname(output), '.portable-build-'));
try {
  const manifest = join(scratch, 'PortablePackage.cs');
  await writeFile(
    manifest,
    `internal static class PortablePackage { internal const long Bytes = ${size}L; internal const string Sha256 = "${expectedDigest}"; }\n`,
  );
  const stub = join(scratch, 'launcher.exe');
  const compiler = join(process.env.WINDIR, 'Microsoft.NET/Framework64/v4.0.30319/csc.exe');
  const build = spawnSync(
    compiler,
    [
      '/nologo', '/target:winexe', '/platform:x64', '/optimize+', '/warnaserror+',
      '/reference:System.Windows.Forms.dll', '/reference:System.Drawing.dll',
      '/reference:System.IO.Compression.dll', `/out:${stub}`,
      ...(iconArgument ? [`/win32icon:${resolve(iconArgument)}`] : []),
      fileURLToPath(new URL('./windows-launcher.cs', import.meta.url)),
      manifest,
    ],
    { stdio: 'inherit', windowsHide: true },
  );
  if (build.error) throw build.error;
  if (build.status !== 0) throw new Error('Windows launcher compilation failed.');

  const artifact = join(scratch, 'portable.exe');
  const hash = createHash('sha256');
  let bytes = 0;
  async function* appendPackage() {
    yield* createReadStream(stub);
    for await (const chunk of createReadStream(zip, { highWaterMark: 1024 * 1024 })) {
      hash.update(chunk);
      bytes += chunk.length;
      yield chunk;
    }
  }
  await pipeline(appendPackage(), createWriteStream(artifact, { flags: 'wx' }));
  if (bytes !== size || hash.digest('hex') !== expectedDigest) {
    throw new Error('The portable app ZIP does not match the expected SHA-256.');
  }
  // Publish on the same volume without replacing an existing user file.
  await link(artifact, output);
  console.log(`Created standalone app (${(await stat(output)).size} bytes).`);
} finally {
  await rm(scratch, { recursive: true, force: true });
}
