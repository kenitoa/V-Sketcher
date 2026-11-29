import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { createReadStream, existsSync, mkdirSync, readFileSync, renameSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { createTempArea } from '../tools/temp-area.cjs';
import { extractNew } from '../tools/portable-lifecycle.mjs';
import { electronPath, root } from './common.mjs';

const value = (name) => process.argv.find((arg) => arg.startsWith('--' + name + '='))?.split('=').slice(1).join('=');
const development = process.argv.includes('--development');
const weights = value('weights');
const zip = value('zip');
const check = value('check') ?? (weights ? 'all' : 'routes');
assert.ok(['all', 'generated', 'routes'].includes(check));
assert.ok(check === 'routes' || (weights && existsSync(resolve(weights))), 'Artwork model path required');
const area = createTempArea('character-acceptance');
try {
  const reportPath = area.path('report.json');
  const profile = area.path('profile');
  if (weights) {
    mkdirSync(join(profile, 'machine'), { recursive: true });
    writeFileSync(join(profile, 'machine', 'artwork-model.json'), JSON.stringify(resolve(weights)));
  }
  const env = Object.fromEntries(
    Object.entries(process.env).filter(([name]) => !/^(PYTHON|NODE|NPM|ELECTRON|VIRTUAL_ENV)/i.test(name)),
  );
  if (!development) {
    const system = process.env.SystemRoot ?? 'C:/Windows';
    env.PATH = [join(system, 'System32'), system].join(';');
  }
  let executable = development
    ? electronPath()
    : resolve(value('exe') ?? 'out/2DSketcher-win32-x64/2DSketcher.exe');
  if (zip) {
    assert.ok(!development);
    const unpacked = area.path('한글 경로 with spaces');
    mkdirSync(unpacked);
    const extracted = await extractNew(resolve(zip), unpacked, '2DSketcher');
    executable = join(extracted.folder, '2DSketcher.exe');
  }
  function runProfile(folder, mode, extra = []) {
    const result = spawnSync(executable, [
      ...(development ? [root] : []),
      '--profile-dir=' + folder,
      '--character-check=' + mode,
      '--self-check-report=' + reportPath,
      ...extra,
    ], { cwd: area.path(), env, encoding: 'utf8', timeout: 600000, windowsHide: true });
    if (result.error) throw result.error;
    const report = JSON.parse(readFileSync(reportPath, 'utf8'));
    console.log(JSON.stringify(report.passed ? report.character : {
      passed: false, stage: report.stage, code: report.code,
      detail: String(report.detail).match(/E_[A-Z_]+/)?.[0],
    }, null, 2));
    assert.equal(result.status, 0);
    assert.equal(report.passed, true);
    assert.equal(report.packaged, !development);
    if (!development) assert.equal(report.worker.frozen, true);
    return report;
  }
  const report = runProfile(profile, check);
  if (zip) {
    const digest = createHash('sha256');
    for await (const chunk of createReadStream(zip)) digest.update(chunk);
    report.zip = { bytes: statSync(zip).size, sha256: digest.digest('hex') };
  }
  if (check !== 'generated') {
    const moved = area.path('옮겨 온 캐릭터');
    mkdirSync(moved);
    renameSync(join(profile, 'reopened/parts.2dsketch'), join(moved, 'parts.2dsketch'));
    renameSync(join(profile, '캐릭터.sketch3d'), join(moved, '캐릭터.sketch3d'));
    report.reopened = runProfile(area.path('second-profile'), 'reopen', ['--character-reopen-dir=' + moved]).character;
  }
  if (value('report')) writeFileSync(resolve(value('report')), JSON.stringify(report, null, 2) + '\n', { flag: 'wx' });
} finally {
  area.dispose();
}
