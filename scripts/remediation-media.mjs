import { build } from 'vite';
import { mkdirSync, copyFileSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { spawnSync } from 'node:child_process';
import assert from 'node:assert/strict';
import { electronPath } from './common.mjs';
import { createTempArea } from '../tools/temp-area.cjs';
const out = resolve(process.argv[2]);
assert.ok(!existsSync(out), 'E_REMEDIATION_EXISTS');
mkdirSync(out, { recursive: true });
const area = createTempArea('media-cycles');
process.on('exit', () => area.dispose());
const work = area.path(),
  content = join(work, 'content');
mkdirSync(content, { recursive: true });
await build({
  configFile: false,
  root: resolve('.'),
  publicDir: false,
  base: './',
  logLevel: 'silent',
  build: {
    outDir: content,
    emptyOutDir: false,
    rolldownOptions: { input: resolve('tools/remediation-media.html') },
  },
});
copyFileSync(join(content, 'tools/remediation-media.html'), join(content, 'index.html'));
copyFileSync('assets/product/preview-project.json', join(content, 'project.json'));
if (process.argv.includes('--resource-probe')) {
  const directory = process.argv.find((v) => v.startsWith('--projects-dir='))?.slice(15);
  assert.ok(directory, 'E_MEDIA_PROJECTS_DIRECTORY');
  const { readBundle } = await import('../.local/test-js/packages/project-storage/archive.js');
  const textures = join(content, 'assets/preview');
  mkdirSync(textures, { recursive: true });
  for (const [route, name] of [
    ['parts', 'parts'],
    ['single-image', 'single'],
    ['split-image', 'split'],
  ]) {
    const bundle = await readBundle(join(directory, 'broadcast-' + name + '.2dsketch'), false);
    assert.ok(
      !bundle.issues.length && bundle.project.sourceType === route && bundle.project.parts.length,
    );
    writeFileSync(join(content, route + '.json'), JSON.stringify(bundle.project));
    for (const asset of bundle.project.assets) {
      const file = join(
        textures,
        asset.fingerprint.sha256 + (asset.mediaType === 'image/png' ? '.png' : '.jpg'),
      );
      if (!existsSync(file))
        writeFileSync(file, bundle.resources.get(asset.storage.path), { flag: 'wx' });
    }
  }
}
copyFileSync('tools/fixtures/camera/astronaut.png', join(content, 'fixture.png'));
mkdirSync(join(content, 'assets'), { recursive: true });
copyFileSync(
  'dist/renderer/assets/audio-level-worklet.js',
  join(content, 'assets/audio-level-worklet.js'),
);
const env = { ...process.env };
delete env.ELECTRON_RUN_AS_NODE;
const cycles = process.argv.includes('--source-probe') ? 6 : 60;
const result = spawnSync(
  electronPath(),
  [
    'tools/remediation-media-main.cjs',
    '--content=' + content,
    '--profile=' + join(work, 'profile'),
    '--report=' + join(out, 'media.json'),
    '--cycles=' + cycles,
    '--tree=' + process.argv.includes('--resource-probe'),
  ],
  { env, windowsHide: true, stdio: 'ignore', timeout: 900000 },
);
assert.equal(result.status, 0, 'E_REMEDIATION_MEDIA');
const report = JSON.parse(readFileSync(join(out, 'media.json')));
assert.equal(report.passed, true);
assert.equal(report.physicalDeviceCycles, cycles);
writeFileSync(join(out, 'fixture-source.json'), readFileSync('tools/fixtures/camera/source.json'));
console.log(
  'Product media classes: positive controls and ' +
    cycles +
    ' real device open/close cycles passed.',
);
