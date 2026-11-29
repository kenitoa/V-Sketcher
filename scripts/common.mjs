import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { resolve, dirname, delimiter } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { createTempArea } from '../tools/temp-area.cjs';
export const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const python = resolve(root, '.venv-product/Scripts/python.exe');
export function packageTestPath() {
  const area = createTempArea('package');
  process.on('exit', () => area.dispose());
  return area.path('한글 경로 with spaces');
}
export function electronPath() {
  delete process.env.ELECTRON_OVERRIDE_DIST_PATH;
  process.env.electron_config_cache = resolve(root, '.local/caches/electron');
  return createRequire(import.meta.url)('electron');
}
export function run(executable, args, options = {}) {
  const env = { ...process.env };
  delete env.ELECTRON_RUN_AS_NODE;
  // A spread of process.env is case-sensitive, unlike Windows environment lookup.
  // Keep the inherited spelling so spawning tools does not introduce two PATH entries.
  const pathKey =
    process.platform === 'win32'
      ? Object.keys(env).find((key) => key.toUpperCase() === 'PATH') ?? 'Path'
      : 'PATH';
  env[pathKey] = [dirname(process.execPath), env[pathKey]].filter(Boolean).join(delimiter);
  const result = spawnSync(executable, args, {
    cwd: root,
    stdio: 'inherit',
    windowsHide: true,
    env,
    ...options,
  });
  if (result.error) throw result.error;
  if (result.status !== 0)
    throw new Error(`Task failed (${result.status}): ${args[0] ?? executable}`);
  return result;
}
export function bin(name, key, args = []) {
  const directory = resolve(root, 'node_modules', name);
  const pkg = JSON.parse(readFileSync(resolve(directory, 'package.json'), 'utf8'));
  const executable = typeof pkg.bin === 'string' ? pkg.bin : pkg.bin[key];
  return run(process.execPath, [resolve(directory, executable), ...args]);
}
