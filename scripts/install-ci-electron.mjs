import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { createRequire } from 'node:module';
import { run, root } from './common.mjs';

const require = createRequire(import.meta.url);
const pkgPath = require.resolve('electron/package.json');
const dir = dirname(pkgPath);
const installed = JSON.parse(readFileSync(pkgPath, 'utf8')).version;
const { packages } = JSON.parse(readFileSync(join(root, 'package-lock.json'), 'utf8'));
const pinned = packages['node_modules/electron'].version;
const checksums = JSON.parse(readFileSync(join(dir, 'checksums.json'), 'utf8'));
const archive = `electron-v${pinned}-win32-x64.zip`;
if (process.platform !== 'win32' || process.arch !== 'x64' ||
    installed !== pinned || !/^[a-f0-9]{64}$/i.test(checksums[archive] ?? ''))
  throw new Error('E_ELECTRON_PIN');

const env = { ...process.env, electron_config_cache: resolve(root, '.local/caches/electron') };
for (const key of Object.keys(env)) {
  if (/^(?:npm_config_)?electron_(?:override_dist_path|use_remote_checksums|mirror|nightly_mirror|custom_dir|custom_filename|install_(?:platform|arch))$|^(?:npm_config_(?:platform|arch)|electron_run_as_node)$/i.test(key))
    delete env[key];
}
// Use the npm-lockfile-verified Electron package's official checksum-validating
// installer before the UI tests, not a lazy download inside a smoke test.
run(process.execPath, [join(dir, 'install.js')], { env, timeout: 180000 });
const version = readFileSync(join(dir, 'dist', 'version'), 'utf8').trim().replace(/^v/, '');
const launcher = readFileSync(join(dir, 'path.txt'), 'utf8');
if (version !== pinned || launcher !== 'electron.exe' ||
    !existsSync(join(dir, 'dist', launcher)))
  throw new Error('E_ELECTRON_DIST');
console.log(`Verified installed Electron ${pinned} (Windows x64)`);
