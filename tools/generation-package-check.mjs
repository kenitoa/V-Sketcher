// Build an unsigned candidate into a disposable directory and exercise same-PC upgrade and rollback.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { createRequire } from 'node:module';
import { packager } from '@electron/packager';
import MakerZIP from '@electron-forge/maker-zip';
import { listPackage } from '@electron/asar';
import { extractNew } from './portable-lifecycle.mjs';
import { root } from '../scripts/common.mjs';
import { createTempArea } from './temp-area.cjs';
const require = createRequire(import.meta.url),
  forge = require('../forge.config.cjs');
const source = resolve(process.argv[2]),
  destination = resolve(process.argv[3]);
assert(fs.existsSync(source) && !fs.existsSync(destination));
const area = createTempArea('generation-package');
const env = { ...process.env };
delete env.ELECTRON_RUN_AS_NODE;
const pinned = join(root, '.local/toolchain/node-v24.22.3-win-x64/node.exe');
function sha(file) {
  const hash = createHash('sha256'),
    buffer = Buffer.allocUnsafe(256 * 1024),
    fd = fs.openSync(file, 'r');
  try {
    let n;
    while ((n = fs.readSync(fd, buffer)) > 0) hash.update(buffer.subarray(0, n));
  } finally {
    fs.closeSync(fd);
  }
  return hash.digest('hex');
}
function execute(bin, args, timeout = 180000, custom = env) {
  const packageCheck = args[0]?.endsWith('package-check.mjs');
  const checkReport = args.find((arg) => arg.startsWith('--self-check-report='));
  const stage = checkReport
    ? /[\\/]([a-z-]+)\.json$/.exec(checkReport)?.[1]
    : args.includes('--background')
      ? 'blender'
      : packageCheck
        ? 'full'
        : 'prepare';
  const p = spawnSync(bin, args, {
    cwd: root,
    env: custom,
    stdio: packageCheck ? ['ignore', 'ignore', 'pipe'] : 'ignore',
    encoding: 'utf8',
    windowsHide: true,
    timeout,
  });
  if (p.status !== 0) {
    if (packageCheck) {
      const line = p.stderr?.match(/package-check\.mjs:(\d+):/);
      console.error(
        'E_PACKAGE_CHECK_LINE_' + (line?.[1] ?? 'UNKNOWN'),
        p.stderr?.match(/^E_[A-Z0-9_]+$/m)?.[0] ?? 'E_PACKAGE_ASSERTION',
      );
    }
    const file = args
      .find((a) => String(a).startsWith('--self-check-report='))
      ?.split('=')
      .slice(1)
      .join('=');
    if (file && fs.existsSync(file)) {
      const row = JSON.parse(fs.readFileSync(file));
      console.error(
        /^E_[A-Z0-9_]+$/.test(row.errorCode) ? row.errorCode : 'E_PACKAGE_SELFCHECK',
        row.stage?.replace(/[^a-z-]/gi, ''),
      );
    }
    throw Error(
      'E_TRIAL_' +
        (stage ?? 'process').toUpperCase() +
        '_' +
        (p.error?.code ?? p.status ?? 'FAILED'),
    );
  }
}
async function makeCandidate() {
  execute(pinned, ['scripts/build.mjs', '--mode=release']);
  const cache = join(process.env.LOCALAPPDATA, 'electron/Cache'),
    archive = 'electron-v45.3.3-win32-x64.zip';
  const zip = fs
    .readdirSync(cache, { withFileTypes: true })
    .filter((x) => x.isDirectory())
    .map((x) => join(cache, x.name, archive))
    .find((x) => fs.existsSync(x));
  assert(zip, 'E_TRIAL_OFFLINE_ELECTRON');
  const [built] = await packager({
    ...forge.packagerConfig,
    dir: root,
    out: area.path('build'),
    name: '2DSketcher',
    platform: 'win32',
    arch: 'x64',
    electronVersion: '45.3.3',
    electronZipDir: dirname(zip),
    quiet: true,
  });
  const launcher = listPackage(join(built, 'resources/app.asar')).some((file) =>
    file.replaceAll('\\', '/').includes('/node_modules/.bin/'),
  );
  assert(!launcher, 'E_TRIAL_DEV_LAUNCHERS');
  await forge.hooks.postPackage(forge, { outputPaths: [built] });
  const [candidateZip] = await new MakerZIP({}).make({
    dir: built,
    makeDir: area.path('make'),
    appName: '2DSketcher',
    packageJSON: JSON.parse(fs.readFileSync(join(root, 'package.json'))),
    targetArch: 'x64',
    targetPlatform: 'win32',
  });
  return candidateZip;
}
try {
  const options = process.argv.slice(4);
  const existing = options.find((arg) => !arg.startsWith('--'));
  const candidateZip = existing ? resolve(existing) : await makeCandidate();
  const retain = options.find((arg) => arg.startsWith('--retain-zip='));
  if (retain) {
    const file = resolve(retain.slice('--retain-zip='.length));
    fs.mkdirSync(dirname(file), { recursive: true });
    fs.copyFileSync(candidateZip, file, fs.constants.COPYFILE_EXCL);
  }
  const { folder: bundle } = await extractNew(candidateZip, area.path(), 'candidate');
  const exe = join(bundle, '2DSketcher.exe'),
    asar = join(bundle, 'resources/app.asar'),
    profile = area.path('profile');
  const entries = listPackage(asar);
  const bundledFiles = fs.readdirSync(bundle, { recursive: true });
  assert(
    ![...entries, ...bundledFiles].some((n) =>
      /\.safetensors$|generation_rights\.py$|training\.sqlite$|rights\.sqlite$/i.test(n),
    ),
  );
  const support = JSON.parse(fs.readFileSync(join(bundle, 'resources/release/support.json')));
  assert(support.status.publicDistributionApproved === false);
  const releaseDocs = [
    'release/USER-GUIDE.md',
    'release/support.json',
    'release/EXAMPLE-USAGE.md',
    'release/FEEDBACK.md',
    'notices/NOTICE.md',
    'notices/model-source.json',
    'notices/dependency-inventory.json',
    'notices/asset-provenance.json',
    'notices/split-provenance.json',
    'notices/parts-catalog.json',
  ];
  const noticeDigests = Object.fromEntries(
    releaseDocs.map((file) => [file, sha(join(bundle, 'resources', file))]),
  );
  const guide = fs.readFileSync(join(bundle, 'resources/release/USER-GUIDE.md'), 'utf8');
  assert(guide.includes('설명으로 생성한 캐릭터 열기') && guide.includes('Blender 4.5.3'));
  assert(
    support.projects.generateInPortable === false &&
      support.projects.withGenerationHistory === '1.10',
  );
  const priorReceipt = JSON.parse(
    fs.readFileSync(join(root, 'evidence/candidates/0.25.0/package.json')),
  );
  const oldArchive = join(root, priorReceipt.zip.file);
  assert.equal(sha(oldArchive), priorReceipt.zip.sha256);
  const old = await extractNew(oldArchive, area.path(), 'previous');
  const cleanEnv = { ...env, PATH: join(process.env.SystemRoot, 'System32') };
  for (const key of Object.keys(cleanEnv))
    if (/^(?:NODE|NPM|ELECTRON|PYTHON|VIRTUAL_ENV|CONDA)/i.test(key)) delete cleanEnv[key];
  function test(bin, name, flags) {
    const result = area.path(name + '.json');
    execute(
      bin,
      ['--profile-dir=' + profile, '--self-check-report=' + result, ...flags],
      240000,
      cleanEnv,
    );
    const row = JSON.parse(fs.readFileSync(result));
    assert(
      row.passed &&
        row.packaged &&
        row.channel === 'release' &&
        row.workerStopped &&
        row.worker.frozen,
    );
    return row;
  }
  const oldExe = join(old.folder, '2DSketcher.exe'),
    before = test(oldExe, 'before', ['--settings-only=true']);
  const file = join(profile, 'project-a.2dsketch');
  const oldSaves = join(profile, 'default-saves');
  const previousProject = fs.readdirSync(oldSaves).find((name) => name.endsWith('.2dsketch'));
  assert(previousProject, 'E_TRIAL_PREVIOUS_PROJECT');
  fs.copyFileSync(join(oldSaves, previousProject), file, fs.constants.COPYFILE_EXCL);
  const previousSha = sha(file);
  const reopen = ['--guide-only=true', '--guide-reopen-existing=true'];
  const upgraded = test(exe, 'updated', reopen);
  assert(upgraded.guide.existingProjectEditedSavedAndReopened && sha(file) === previousSha);
  fs.renameSync(file, area.path('previous.2dsketch'));
  fs.copyFileSync(source, file, fs.constants.COPYFILE_EXCL);
  const originalSha = sha(file);
  const knownCopies = new Set(fs.readdirSync(profile));
  const gen = test(exe, 'generated', [...reopen, '--verify-external-glb=true']);
  assert(
    gen.guide.existingProjectEditedSavedAndReopened &&
      gen.guide.generationAvailable === false &&
      sha(file) === originalSha,
  );
  assert(gen.guide.external?.exported && gen.guide.external?.sourceReady);
  const glb = fs.readdirSync(profile).find((n) => /^glb-check-.*\.glb$/.test(n));
  const newCopy = fs
    .readdirSync(profile)
    .find((name) => !knownCopies.has(name) && /^upgrade-.*\.2dsketch$/.test(name));
  assert(newCopy, 'E_TRIAL_GENERATION_COPY');
  const provenance = area.path('provenance.json');
  execute(join(root, '.venv-product/Scripts/python.exe'), [
    join(root, 'tools/generation-native-revisions.py'),
    '--compare-saves',
    source,
    join(profile, newCopy),
    provenance,
  ]);
  const blenderOut = area.path('blender.json');
  const blenderName = 'blender-4.5.3-windows-x64';
  let blender = join(root, '.local/research31', blenderName, 'blender.exe');
  if (!fs.existsSync(blender)) {
    const zip = join(root, '.local/research31', blenderName + '.zip');
    assert(
      sha(zip) === '6b657c8bdd3a7b65b07b9e1ae17eb4be7dd4aa23121da7f3d3354fc2551330a7',
      'E_TRIAL_BLENDER_ARCHIVE',
    );
    execute(join(process.env.SystemRoot, 'System32/tar.exe'), ['-xf', zip, '-C', area.path()]);
    blender = area.path(blenderName + '/blender.exe');
  }
  execute(blender, [
    '--background',
    '--factory-startup',
    '--threads',
    '2',
    '--python-exit-code',
    '1',
    '--python',
    join(root, 'tools/derived-glb-blender.py'),
    '--',
    join(profile, glb),
    blenderOut,
  ]);
  assert(JSON.parse(fs.readFileSync(blenderOut)).passed === true);
  fs.renameSync(file, area.path('retained-generation.2dsketch'));
  fs.copyFileSync(area.path('previous.2dsketch'), file, fs.constants.COPYFILE_EXCL);
  const rolled = test(oldExe, 'rollback', reopen);
  assert(rolled.guide.existingProjectEditedSavedAndReopened && sha(file) === previousSha);
  const out = {
    scope: 'local unsigned portable candidate; existing Windows installation',
    oldVersion: before.appVersion,
    candidateVersion: gen.appVersion,
    asarSha: sha(asar),
    oldZipSha: priorReceipt.zip.sha256,
    candidateZipSha: sha(candidateZip),
    noticeDigests,
    freshProfile: true,
    priorProjectUpdate: true,
    previousBinaryRollback: true,
    adoptedProjectSchema: '1.10',
    adoptedProjectPreserved: true,
    generatedCopyReopened: true,
    savedProvenance: JSON.parse(fs.readFileSync(provenance)),
    generationAvailable: gen.guide.generationAvailable,
    researchWeightsInPackage: false,
    guideThreeRoutes: gen.guide.threeRouteChoices,
    glbCheckedInBlender: true,
    bundledWorker: true,
    releaseApproved: support.status.publicDistributionApproved,
    cleanWindows: false,
  };
  fs.mkdirSync(dirname(destination), { recursive: true });
  // Preserve the completed, byte-identified upgrade checks even if a later native regression fails.
  const upgradeReceipt = destination.replace(/\.json$/, '.upgrade.json');
  assert.notEqual(upgradeReceipt, destination);
  fs.writeFileSync(upgradeReceipt, JSON.stringify(out, null, 2) + '\n', { flag: 'wx' });
  const packageCheckDir = area.path('package-check');
  execute(
    pinned,
    [
      join(root, 'scripts/package-check.mjs'),
      '--bundle-dir=' + bundle,
      '--evidence-dir=' + packageCheckDir,
      '--work-dir=' + area.path('포터블 검사 with spaces'),
    ],
    65 * 60_000, // Two native self-checks may each run for up to 30 minutes.
  );
  const fullCheck = JSON.parse(fs.readFileSync(join(packageCheckDir, 'package-audit.json')));
  assert(fullCheck.passed && fullCheck.isolation.freshProfiles === 2);
  out.fullPackagedSelfChecks = fullCheck.reports;
  fs.writeFileSync(destination, JSON.stringify(out, null, 2) + '\n', { flag: 'wx' });
} catch (error) {
  const folder = area.path('package-check');
  if (fs.existsSync(folder)) {
    const failures = fs
      .readdirSync(folder)
      .filter((file) => /^packaged-run-[12]\.json$/.test(file))
      .map((file) => {
        const row = JSON.parse(fs.readFileSync(join(folder, file)));
        const clean = (value) =>
          typeof value === 'string' && /^[A-Za-z0-9_-]{1,80}$/.test(value) ? value : null;
        return {
          file,
          passed: row.passed,
          code: clean(row.detail ?? row.code),
          stage: clean(row.stage),
          sections: Object.fromEntries(
            Object.entries(row)
              .filter(
                ([key, value]) => /^[A-Za-z]+$/.test(key) && typeof value?.passed === 'boolean',
              )
              .map(([key, value]) => [key, value.passed]),
          ),
          renderer: row.renderer
            ? Object.fromEntries(
                Object.entries(row.renderer).filter(
                  ([key, value]) =>
                    /^[A-Za-z]+$/.test(key) && ['number', 'boolean'].includes(typeof value),
                ),
              )
            : null,
        };
      });
    fs.mkdirSync(dirname(destination), { recursive: true });
    fs.writeFileSync(
      destination.replace(/\.json$/, '.failure.json'),
      JSON.stringify({ failures }, null, 2) + '\n',
      { flag: 'wx' },
    );
  }
  console.error(/^E_[A-Z0-9_]+$/.test(error.message) ? error.message : 'E_TRIAL_PACKAGE');
  process.exitCode = 1;
} finally {
  area.dispose();
}
