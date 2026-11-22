import { createRequire } from 'node:module';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, renameSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { createTempArea } from '../tools/temp-area.cjs';
import { electronPath } from './common.mjs';
const area = createTempArea('derived-check');
try {
  const report = { appVersion: JSON.parse(readFileSync('package.json', 'utf8')).version };
  const modes = ['seed', 'interrupt', 'recover'];
  if (process.argv.includes('--author') || process.argv.includes('--runtime'))
    modes.push('author', 'author-reopen');
  if (process.argv.includes('--runtime')) modes.push('runtime');
  if (process.argv.includes('--external'))
    modes.push('external-first', 'external-second', 'external-confirm');
  for (const mode of modes) {
    if (mode === 'recover')
      renameSync(area.path('original.2dsketch'), area.path('detached-source.bin'));
    const env = { ...process.env };
    delete env.ELECTRON_RUN_AS_NODE;
    const p = spawnSync(
      electronPath(),
      [
        'tools/derived-ui-check.cjs',
        '--profile-dir=' + area.path('profile'),
        '--derived-work=' + area.path(),
        '--derived-mode=' + mode,
        ...(process.argv.includes('--soak') ? ['--shell-soak'] : []),
        ...(process.argv.includes('--export-load') ? ['--export-load'] : []),
      ],
      {
        env,
        windowsHide: true,
        encoding: 'utf8',
        timeout: mode === 'runtime' ? (process.argv.includes('--soak') ? 2150000 : 240000) : 100000,
      },
    );
    if (p.status !== 0) {
      const known = p.stderr?.match(/E_(?:UI|OBS|TEST)_[A-Za-z0-9_가-힣· ]{1,80}/)?.[0];
      const step = readFileSync(area.path('step.txt'), 'utf8');
      throw Error((known ?? 'E_3D_UI_' + mode.toUpperCase()) + ' ' + step);
    }
    report[mode] = JSON.parse(readFileSync(area.path(mode + '.json'), 'utf8'));
    if (mode === 'external-first' || mode === 'external-second') {
      const name = mode.slice('external-'.length);
      mkdirSync(area.path('moved'), { recursive: true });
      const file = join(area.path('moved'), name + '.glb');
      renameSync(area.path(name + '.glb'), file);
      const bytes = readFileSync(file);
      if (mode === 'external-first') {
        const id = JSON.parse(bytes.toString('utf8', 20, 20 + bytes.readUInt32LE(12))).asset.extras
          .projectId;
        const peaks = { chunks: [], joined: [] };
        for (let n = 0; n < 3; n++)
          for (const method of ['chunks', 'joined']) {
            const child = spawnSync(
              process.execPath,
              ['tools/derived-glb-memory.cjs', area.path('profile'), id, method],
              { encoding: 'utf8', windowsHide: true },
            );
            if (child.status !== 0) throw Error('E_GLB_MEMORY_CHECK');
            const metric = JSON.parse(child.stdout);
            if (metric.sha256 !== report[mode].sha256) throw Error('E_GLB_MEMORY_HASH');
            peaks[method].push(metric.maxRssKiB);
          }
        report.serializationMemory = {
          scope: 'mesh conversion and SHA-256 in independent Node processes',
          bytes: bytes.length,
          peakKiB: peaks,
        };
      }
      const validator = createRequire(resolve('.local/research31/package.json'))('gltf-validator');
      const checked = await validator.validateBytes(bytes);
      if (checked.issues.numErrors)
        throw Error(
          'E_GLB_VALIDATION_' +
            checked.issues.messages
              .slice(0, 4)
              .map((m) => m.code)
              .join('_'),
        );
      const blender = spawnSync(
        resolve('.local/research31/blender-4.5.3-windows-x64/blender.exe'),
        [
          '--background',
          '--factory-startup',
          '--threads',
          '2',
          '--python-exit-code',
          '1',
          '--python',
          resolve('tools/derived-glb-blender.py'),
          '--',
          file,
          area.path(name + '-blender.json'),
        ],
        { encoding: 'utf8', windowsHide: true, timeout: 180000 },
      );
      if (blender.status !== 0) {
        const output = (blender.stdout ?? '') + (blender.stderr ?? '');
        const line =
          [...output.matchAll(/derived-glb-blender\.py", line (\d+)/g)].at(-1)?.[1] ?? 'unknown';
        throw Error(
          'E_GLB_BLENDER_' +
            line +
            '_' +
            (output.match(
              /(?:AssertionError|KeyError|ValueError|RuntimeError|TypeError|UnicodeEncodeError)/,
            )?.[0] ?? blender.status),
        );
      }
      const result = JSON.parse(readFileSync(area.path(name + '-blender.json'), 'utf8'));
      if (
        result.sha256 !== report[mode].sha256 ||
        result.sha256 !== createHash('sha256').update(bytes).digest('hex')
      )
        throw Error('E_GLB_IDENTITY');
      if (name === 'second' && result.rearPixelSha256 === report.firstExternal.rearPixelSha256)
        throw Error('E_GLB_MATERIAL_NOT_UPDATED');
      report[name + 'External'] = {
        ...result,
        appExitedBeforeImport: true,
        movedBeforeImport: true,
        validatorErrors: checked.issues.numErrors,
        validatorWarnings: checked.issues.numWarnings,
      };
    }
  }
  if (report['external-confirm']) {
    const first = report['external-first'],
      second = report['external-second'],
      confirmed = report['external-confirm'];
    if (
      first.sourceSha256 !== second.sourceSha256 ||
      first.sourceSha256 !== confirmed.sourceSha256 ||
      first.sha256 === second.sha256 ||
      confirmed.sha256 !== second.sha256 ||
      confirmed.revision !== second.revision ||
      !second.previousFilePreserved
    )
      throw Error('E_GLB_ROUND_TRIP');
  }
  const destination = process.argv.slice(2).find((arg) => !arg.startsWith('--'));
  if (destination) {
    const out = resolve(destination);
    mkdirSync(out, { recursive: true });
    writeFileSync(
      join(out, 'desktop.json'),
      JSON.stringify({ passed: true, ...report }, null, 2) + '\n',
      { flag: 'wx' },
    );
  }
  console.log(
    report['external-confirm']
      ? 'FT-22 and independent Blender playback passed.'
      : 'Derived project creation, cancellation, renderer termination, restart and portable reopening passed.',
  );
} finally {
  area.dispose();
}
