// Read a real archived 3D writer and exercise its file in the current desktop app.
const fs = require('node:fs');
const path = require('node:path');
const { createHash, randomUUID } = require('node:crypto');
const { pipeline } = require('node:stream/promises');
const { spawnSync } = require('node:child_process');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const wait = (ms) => new Promise((done) => setTimeout(done, ms));
async function hash(file) {
  const h = createHash('sha256');
  for await (const chunk of fs.createReadStream(file)) h.update(chunk);
  return h.digest('hex');
}
async function extractOld(work) {
  const receipt = JSON.parse(
    fs.readFileSync(path.join(root, 'evidence/candidates/0.23.1/package.json')),
  );
  const archive = path.join(root, receipt.zip.file);
  assert.equal(await hash(archive), receipt.zip.sha256);
  await new Promise((resolve, reject) =>
    require('yauzl').open(archive, { lazyEntries: true }, (err, zip) => {
      if (err) return reject(err);
      zip.once('error', reject);
      zip.once('end', () => reject(Error('E_ARCHIVE_ENTRY')));
      zip.on('entry', (entry) => {
        if (!/(^|\/)resources\/app\.asar$/.test(entry.fileName)) return zip.readEntry();
        zip.openReadStream(entry, (err, stream) => {
          if (err) {
            zip.close();
            return reject(err);
          }
          pipeline(stream, fs.createWriteStream(path.join(work, 'legacy.asar'), { flags: 'wx' }))
            .then(resolve, reject)
            .finally(() => zip.close());
        });
      });
      zip.readEntry();
    }),
  );
}
async function desktop(work) {
  const { app, nativeImage, dialog } = require('electron');
  app.setAppPath(root);
  const old = (name) =>
    require(path.join(work, 'legacy.asar/dist/electron/packages/derived-3d', name));
  const current = (name) => require(path.join(root, 'dist/electron/packages/derived-3d', name));
  const original = path.join(work, 'legacy.sketch3d'),
    updated = path.join(work, 'edited.sketch3d');
  let toOpen = original,
    toSave = updated;
  dialog.showOpenDialog = async () => ({ canceled: false, filePaths: [toOpen] });
  dialog.showSaveDialog = async () => ({ canceled: false, filePath: toSave });
  app.once('browser-window-created', (_, win) =>
    win.webContents.once('did-finish-load', async () => {
      try {
        win.hide();
        win.webContents.setBackgroundThrottling(false);
        await wait(650);
        const writer = new (old('storage').DerivedStore)(path.join(work, 'old-library'));
        const art = JSON.parse(
          fs.readFileSync(path.join(root, 'assets/product/preview-project.json')),
        );
        const src = art.assets.find((a) => a.id === art.inputAssetIds[0]);
        const png = fs.readFileSync(
          path.join(root, 'assets/product/preview', src.fingerprint.sha256 + '.png'),
        );
        let p = await writer.create('이전 버전 파생 프로젝트', null, png);
        const size = old('model').gridSize(p.texture.width, p.texture.height);
        const bitmap = nativeImage.createFromBuffer(png).resize(size).toBitmap();
        for (let i = 0; i < bitmap.length; i += 4) {
          const blue = bitmap[i];
          bitmap[i] = bitmap[i + 2];
          bitmap[i + 2] = blue;
        }
        const volume = old('model').silhouette(
          new Uint8ClampedArray(bitmap.buffer, bitmap.byteOffset, bitmap.byteLength),
          size.width,
          size.height,
          p.texture.sha256,
          0.25,
        );
        p = await writer.update(p.id, p.revision, { kind: 'stage', volume });
        p = await writer.update(p.id, p.revision, { kind: 'apply' });
        await writer.exportFile(p.id, p.revision, original);
        const oldSha = await hash(original);
        const exec = (code) => win.webContents.executeJavaScript(code);
        const invoke = async (name, ...args) => {
          const reply = await exec(
            'window.studio.derived.' + name + '(...' + JSON.stringify(args) + ')',
          );
          if (!reply.ok) throw Error(reply.code);
          return reply.value;
        };
        const imported = await invoke('open');
        assert.equal(imported.project.texture.sha256, p.texture.sha256);
        const id = p.id;
        const edited = await invoke('update', id, p.revision, {
          kind: 'author',
          value: {
            appearance: current('authoring').originalAppearance,
            rig: current('authoring').prepareRig(p.applied),
            expressions: { state: 'prepared', presets: [] },
          },
        });
        const checkpoint = await invoke('update', id, edited.revision, {
          kind: 'correct',
          depth: 0.28,
          backColor: '#715577',
        });
        const cache = path.join(app.getPath('userData'), 'derived-3d', id, 'project.json');
        // Damage only this disposable profile's current checkpoint; the portable originals stay intact.
        fs.writeFileSync(cache, '{');
        const restored = await invoke('load', id);
        assert(restored.recovered && restored.project.revision === edited.revision);
        const retry = await invoke('update', id, edited.revision, {
          kind: 'correct',
          depth: 0.28,
          backColor: '#715577',
        });
        assert.deepEqual(retry, checkpoint);
        await invoke('save', id, retry.revision);
        toOpen = updated;
        const reopened = await invoke('open');
        assert.deepEqual(reopened.project, retry);
        const pngHash = p.texture.sha256;
        await exec("window.studio.projects.command({type:'new',sourceType:'single-image',name:'원화 생성 검사'})");
        const generate = () =>
          exec(
            "window.studio.generation.action('start',{model:'sd14-portrait-r4-v1',prompt:'안경',seed:38011})",
          );
        const generationView = () => exec('window.studio.generation.view()');
        assert(!(await generate()).error);
        const end = Date.now() + 150000;
        while ((await generationView()).phase !== 'render') {
          const v = await generationView();
          if (!v.running || Date.now() > end) throw Error(v.error || 'E_GPU_RENDER');
          await wait(100);
        }
        const owner = randomUUID();
        await assert.rejects(invoke('activate', id, retry.revision - 1, owner, null), /E_3D_STALE/);
        assert.equal((await generationView()).running, true);
        const start = Date.now();
        await invoke('activate', id, retry.revision, owner, null);
        const elapsed = Date.now() - start,
          stopped = await generationView();
        assert.equal(stopped.running, false);
        assert.equal(stopped.phase, 'cancelled');
        assert.equal((await generate()).error, 'E_GEN_RUNNING');
        await invoke('stopRun', owner);
        assert(!(await generate()).error);
        await exec("window.studio.generation.action('cancel')");
        toSave = path.join(work, 'first.glb');
        const first = await invoke('exportGlb', id, retry.revision, randomUUID());
        const next = await invoke('update', id, retry.revision, {
          kind: 'correct',
          depth: 0.35,
          backColor: '#884444',
        });
        toSave = path.join(work, 'second.glb');
        const second = await invoke('exportGlb', id, next.revision, randomUUID());
        assert.equal(await hash(path.join(work, 'first.glb')), first.sha256);
        assert.equal(await hash(toSave), second.sha256);
        assert.notEqual(first.sha256, second.sha256);
        assert.equal(await hash(original), oldSha);
        fs.writeFileSync(
          path.join(work, 'result.json'),
          JSON.stringify(
            {
              previousWriter: '0.23.1',
              sourceSha: pngHash,
              oldFileSha: oldSha,
              originalPreserved: true,
              oldRevision: p.revision,
              recoveredRevision: restored.project.revision,
              resavedRevision: reopened.project.revision,
              firstExport: first,
              secondExport: second,
              gpuHandoff: {
                from: 'render',
                staleRequestPreservedWorker: true,
                workerClosedBefore3D: true,
                milliseconds: elapsed,
                rejectedDuring3D: true,
                restartedAfterStop: true,
              },
            },
            null,
            2,
          ) + '\n',
          { flag: 'wx' },
        );
        app.exit(0);
      } catch (e) {
        console.error(
          /^E_[A-Z0-9_]+$/.test(e.message) ? e.message : 'E_COMPAT_' + (e.code ?? e.name),
        );
        app.exit(1);
      }
    }),
  );
  require(path.join(root, 'dist/electron/apps/desktop/main.js'));
}
async function run() {
  if (process.versions.electron)
    return desktop(process.argv.find((a) => a.startsWith('--work=')).slice(7));
  const destination = path.resolve(process.argv[2]);
  assert(!fs.existsSync(destination));
  const area = require('./temp-area.cjs').createTempArea('closeout-compat');
  try {
    await extractOld(area.path());
    const env = { ...process.env };
    delete env.ELECTRON_RUN_AS_NODE;
    const r = spawnSync(
      require('electron'),
      [__filename, '--work=' + area.path(), '--profile-dir=' + area.path('profile')],
      { env, windowsHide: true, stdio: 'inherit', timeout: 240000 },
    );
    assert.equal(r.status, 0);
    fs.mkdirSync(path.dirname(destination), { recursive: true });
    fs.copyFileSync(area.path('result.json'), destination, fs.constants.COPYFILE_EXCL);
  } finally {
    area.dispose();
  }
}
run().catch((e) => {
  console.error(/^E_[A-Z0-9_]+$/.test(e.message) ? e.message : 'E_COMPAT_CHECK');
  process.exitCode = 1;
});
