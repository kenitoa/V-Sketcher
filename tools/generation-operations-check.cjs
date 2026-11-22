// Exercise only isolated local profiles. Receipts contain measurements, never capability URLs or frames.
const fs = require('node:fs'),
  path = require('node:path'),
  { spawnSync } = require('node:child_process');
const root = path.resolve(__dirname, '..'),
  delay = (ms) => new Promise((r) => setTimeout(r, ms));
const assert = (v, code) => {
  if (!v) throw Error('E_TRIAL_' + code);
};
const code = (e) => (/^E_[A-Z0-9_]+$/.test(e.message) ? e.message : 'E_TRIAL_UNKNOWN');
const write = (file, data) =>
  fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n', { flag: 'wx' });

async function studio(work) {
  const { app, dialog, clipboard } = require('electron');
  app.setAppPath(root);
  let exports = 0,
    url;
  clipboard.writeText = (value) => {
    url = value;
  };
  dialog.showSaveDialog = async (_win, opts) => ({
    canceled: false,
    filePath: path.join(
      work,
      opts.filters?.[0]?.extensions.includes('inp')
        ? `revision-${++exports}.inp`
        : 'project.2dsketch',
    ),
  });
  dialog.showMessageBox = async () => ({ response: 1 });
  app.once('browser-window-created', (_, win) =>
    win.webContents.once('did-finish-load', async () => {
      const renderer = require('./generation-operations-renderer.cjs').toString();
      const run = (action, arg) =>
        win.webContents.executeJavaScript(
          '(' + renderer + ')(' + JSON.stringify(action) + ',' + JSON.stringify(arg ?? null) + ')',
        );
      const report = {},
        models = ['sd14-portrait-r4-v1', 'sd14-portrait-r8-v1', 'sd14-portrait-r4-v1'];
      let obs,
        outputStarted = false;
      try {
        win.hide();
        win.webContents.setBackgroundThrottling(false);
        await delay(700);
        report.models = [await run('generate', models[0])];
        const first = report.models[0].candidates[0];
        const project = await run('prepare', first);
        report.pngSha = first.sha;
        report.exports = [await run('export')];
        report.editedRevision = await run('edit');
        for (const model of models.slice(1)) report.models.push(await run('generate', model));
        const reopen = await run('reopen', project.recent);
        assert(
          reopen.source.candidateId === first.id &&
            reopen.source.model === models[0] &&
            reopen.source.pngSha === first.sha &&
            reopen.opacity === 0.85 &&
            reopen.revision === report.editedRevision,
          'REOPEN',
        );
        assert(
          report.models[1].candidates.length && report.models[1].candidates[0].sha !== first.sha,
          'UPDATE',
        );
        assert(
          report.models[2].candidates.length === report.models[0].candidates.length &&
            report.models[2].candidates.every(
              (c, i) => c.sha === report.models[0].candidates[i].sha,
            ),
          'ROLLBACK',
        );
        report.reopened = {
          revision: reopen.revision,
          model: reopen.source.model,
          sourceSha: reopen.source.pngSha,
          opacity: reopen.opacity,
          edits: reopen.source.edits.length,
          expressions: reopen.expressions,
        };
        report.exports.push(await run('export'));
        assert(
          report.exports[0].sha256 !== report.exports[1].sha256 &&
            report.exports[1].revision === reopen.revision &&
            report.exports.every((x) => x.sourceSha === first.sha),
          'REEXPORT',
        );
        report.execution = await run('startOutput');
        outputStarted = true;
        assert(report.execution.generationBusyCode === 'E_GEN_RUNNING', 'RUNTIME_GUARD');
        assert(typeof url === 'string' && new URL(url).hostname === '127.0.0.1', 'SOURCE');
        const page = await (await fetch(url)).text();
        assert(
          page === fs.readFileSync(path.join(root, 'dist/renderer/output.html'), 'utf8') &&
            !/<(?:input|button|textarea|select|iframe)\b/i.test(page),
          'EDITOR_IN_OUTPUT',
        );
        obs = await require('./shell-obs-check.cjs').open(
          work,
          url,
          () => {},
          path.join(root, 'experiments/phase04/tools/obs'),
        );
        const shot = async (accept) => {
          for (let i = 0; i < 30; i++) {
            const s = await obs.shot(true);
            if (accept(s)) return s;
            await delay(150);
          }
          throw Error('E_TRIAL_OBS_FRAME');
        };
        const visible = (s) => s.visible > 150 && s.clear > 150;
        const base = await shot(visible);
        function summary(s) {
          let x0 = 320,
            x1 = -1,
            y0 = 180,
            y1 = -1,
            partial = 0;
          for (let i = 0; i < 320 * 180; i++) {
            const a = s.pixels[i * 4 + 3];
            if (a > 0 && a < 255) partial++;
            if (a > 150) {
              const x = i % 320,
                y = Math.floor(i / 320);
              x0 = Math.min(x0, x);
              x1 = Math.max(x1, x);
              y0 = Math.min(y0, y);
              y1 = Math.max(y1, y);
            }
          }
          return {
            hash: s.hash,
            visible: s.visible,
            clear: s.clear,
            partial,
            boxFill: s.visible / ((x1 - x0 + 1) * (y1 - y0 + 1)),
          };
        }
        function changed(a, b) {
          let count = 0;
          for (let i = 0; i < a.length; i += 4) {
            for (let c = i; c < i + 4; c++) {
              if (Math.abs(a[c] - b[c]) > 8) {
                count++;
                break;
              }
            }
          }
          return count;
        }
        const states = { neutral: summary(base) };
        for (const [label, action] of [
          ['head', 'expression-1'],
          ['face', 'expression-2'],
        ]) {
          await run('pose', action);
          await delay(650);
          const s = await shot((s) => visible(s) && changed(base.pixels, s.pixels) > 20);
          states[label] = { ...summary(s), changedFromNeutral: changed(base.pixels, s.pixels) };
          await run('pose', 'release');
          await delay(700);
          const restored = await shot((s) => s.hash === base.hash);
          states[label].neutralRestored = restored.hash === base.hash;
        }
        await run('pose', 'hide');
        await shot((s) => s.clear === 57600);
        await run('pose', 'hide');
        await shot((s) => s.hash === base.hash);
        assert(
          states.neutral.boxFill < 0.98 &&
            states.neutral.partial > 0 &&
            states.head.hash !== states.face.hash,
          'TRANSPARENCY',
        );
        report.obs = {
          version: obs.version,
          characterOnlyPage: true,
          hiddenFullyTransparent: true,
          states,
        };
      } catch (e) {
        report.error = code(e);
        console.error(report.error);
      } finally {
        if (obs) await obs.close();
        if (outputStarted) {
          try {
            await run('closeOutput');
            report.tracking = await win.webContents.executeJavaScript(
              '(' + require('./generation-tracking-check.cjs').toString() + ')()',
            );
          } catch (e) {
            report.tracking = { error: code(e) };
          }
        }
        write(path.join(work, 'studio.json'), report);
        app.exit(0);
      }
    }),
  );
  require(path.join(root, 'dist/electron/apps/desktop/main.js'));
}

if (process.versions.electron) {
  studio(process.argv.find((a) => a.startsWith('--work=')).slice(7));
} else {
  const dest = path.resolve(process.argv[2]);
  if (fs.existsSync(dest)) throw Error('E_RECEIPT_EXISTS');
  const area = require('./temp-area.cjs').createTempArea('generation-40');
  try {
    const work = area.path(),
      env = { ...process.env };
    delete env.ELECTRON_RUN_AS_NODE;
    const r = spawnSync(
      require('electron'),
      [__filename, '--work=' + work, '--profile-dir=' + area.path('profile')],
      { env, windowsHide: true, stdio: 'inherit', timeout: 700000 },
    );
    assert(r.status === 0, 'DESKTOP_EXIT');
    const report = JSON.parse(fs.readFileSync(area.path('studio.json')));
    if (report.exports?.length) {
      const n = spawnSync(
        path.join(root, '.venv-product/Scripts/python.exe'),
        [path.join(__dirname, 'generation-native-revisions.py'), work],
        { windowsHide: true, stdio: 'inherit', timeout: 120000 },
      );
      if (n.status === 0)
        report.native = JSON.parse(fs.readFileSync(area.path('native-check.json')));
      else report.native = { error: 'E_TRIAL_NATIVE' };
    }
    if (process.argv.includes('--package') && report.reopened) {
      const probe = spawnSync(
        process.execPath,
        [
          path.join(__dirname, 'generation-package-check.mjs'),
          area.path('project.2dsketch'),
          area.path('package.json'),
        ],
        { windowsHide: true, stdio: 'inherit', timeout: 85 * 60_000 },
      );
      if (probe.status !== 0) {
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        for (const suffix of ['upgrade', 'failure']) {
          const proof = area.path('package.' + suffix + '.json');
          if (fs.existsSync(proof))
            fs.copyFileSync(
              proof,
              dest + '.package.' + suffix + '.json',
              fs.constants.COPYFILE_EXCL,
            );
        }
      }
      report.packaged =
        probe.status === 0
          ? JSON.parse(fs.readFileSync(area.path('package.json')))
          : { error: 'E_TRIAL_PACKAGE' };
    }
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    write(dest, report);
    if (
      report.error ||
      !report.native?.rows?.every((r) => r.opened) ||
      report.tracking?.error ||
      report.packaged?.error
    )
      process.exitCode = 1;
  } finally {
    area.dispose();
  }
}
