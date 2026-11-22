// Exercise the normal single-image editor in a disposable Electron profile.
const fs = require('node:fs');
const { join, resolve } = require('node:path');
const { createHash } = require('node:crypto');
const { spawnSync } = require('node:child_process');
const root = resolve(__dirname, '..');
function hash(path) {
  const digest = createHash('sha256');
  const buffer = Buffer.allocUnsafe(256 * 1024);
  const file = fs.openSync(path, 'r');
  try {
    let count;
    while ((count = fs.readSync(file, buffer)) > 0) digest.update(buffer.subarray(0, count));
  } finally {
    fs.closeSync(file);
  }
  return digest.digest('hex');
}
const pause = (ms) => new Promise((done) => setTimeout(done, ms));

// This function runs in the renderer, through the same preload and controls as the editor.
async function exercise(exportInp, removeEdges) {
  const api = window.studio.projects;
  const delay = (ms) => new Promise((done) => setTimeout(done, ms));
  const wait = async (read, label, budget = 30000) => {
    const end = performance.now() + budget;
    do {
      const value = await read();
      if (value) return value;
      await delay(35);
    } while (performance.now() < end);
    throw Error('E_WAIT_' + label);
  };
  let actions = 0;
  const command = async (value) => {
    actions++;
    const { view } = await api.command(value);
    if (view.errorCode) throw Error(view.errorCode);
    return view;
  };
  const started = performance.now();
  const report = { channels: {}, prepared: false, savedAndReopened: false };
  try {
    await command({ type: 'new', sourceType: 'single-image', name: '생성 후보 제작 시험' });
    await command({ type: 'import-image' });
    const draft = await wait(async () => {
      const { input } = await api.view();
      if (input?.errorCode) throw Error(input.errorCode);
      return !input?.busy && input?.draft;
    }, 'INPUT');
    const select = async (rect) => {
      await command({
        type: 'input-apply',
        draftId: draft.id,
        selection: {
          rect,
          masks: [],
          occluded: false,
          backgroundTolerance: removeEdges ? 20 : null,
        },
      });
      return wait(async () => {
        const v = await api.view();
        return !v.input?.busy && (v.project.inputPreparation || v.input?.errorCode) && v;
      }, 'APPLY');
    };
    if (removeEdges) {
      actions++;
      report.backgroundTolerance = 20;
    }
    let view = await select({ x: 0, y: 0, ...draft.probe.size });
    if (view.input?.errorCode === 'E_INPUT_MULTIPLE_SELECTED') {
      report.multiplePeople = true;
      const faces = draft.probe.candidates.filter((c) => c.method === 'face');
      faces.sort((a, b) => b.rect.width * b.rect.height - a.rect.width * a.rect.height);
      if (faces.length) view = await select(faces[0].rect);
    }
    if (!view.project.inputPreparation) throw Error(view.input?.errorCode || 'E_SELECTION');
    await command({
      type: 'structure-start',
      expectedRevision: view.project.revision,
      completion: 'estimated',
    });
    await wait(async () => !(await api.view()).structure?.busy, 'STRUCTURE');
    view = await api.view();
    report.structure = view.structure?.report?.status ?? 'failed';
    if (!view.structure?.canApply)
      throw Error(view.structure?.errorCode || 'E_STRUCTURE_UNAVAILABLE');
    view = await command({ type: 'structure-apply', expectedRevision: view.project.revision });
    report.prepared = true;
    report.prepActions = actions;
    report.prepSeconds = (performance.now() - started) / 1000;
    await command({
      type: 'motion-settings',
      expectedRevision: view.project.revision,
      strength: 1,
      smoothingMs: 0,
      pose: [],
    });
    view = await command({ type: 'save-as' });
    const id = view.project.projectId;
    const recent = view.recent[0].id;
    view = await command({ type: 'recent', id: recent });
    report.savedAndReopened = view.project?.projectId === id;
    const step = await wait(() => document.querySelector('[data-step="motion"]'), 'EDITOR');
    step.click();
    await wait(() => document.querySelector('[data-motion-key]'), 'CONTROLS');
    for (const key of ['eye_left', 'eye_right', 'mouth', 'head_yaw', 'head_roll']) {
      const selector = '[data-motion-key="' + key + '"]';
      const slider = document.querySelector(selector);
      const cycles = { supported: !!slider && !slider.disabled, cycles: 0 };
      report.channels[key] = cycles;
      if (!cycles.supported) continue;
      const extreme = key.startsWith('eye') ? 0 : 2;
      const button = (n) => document.querySelector('[data-motion-point="' + key + '-' + n + '"]');
      for (let i = 0; i < 10; i++) {
        button(extreme).click();
        const neutral = key.startsWith('eye') ? 1 : 0;
        await wait(
          () => Math.abs(Number(document.querySelector(selector).value) - neutral) > 0.1,
          'EXTREME',
          1500,
        );
        button(1).click();
        await wait(
          () => Math.abs(Number(document.querySelector(selector).value) - neutral) < 0.01,
          'NEUTRAL',
          1500,
        );
        cycles.cycles++;
      }
    }
    if (exportInp) {
      const project = (await api.view()).project;
      const options = {
        targetId: 'inochi-session-0.8.7-inp',
        parameterMap: project.parameters.map((p) => ({
          parameterId: p.id,
          targetName: p.previewKey ?? p.semantic ?? p.id,
        })),
      };
      let check = await window.studio.compatibility.inspect(
        'working',
        project.projectId,
        project.revision,
        options,
      );
      if (!check.ok || check.result.status === 'BLOCKED')
        throw Error(check.errorCode || 'E_PREFLIGHT');
      if (check.result.status === 'WARNING') {
        report.exportWarnings = check.result.issues.map((v) => v.code);
        check = await window.studio.compatibility.acknowledge(
          check.result.id,
          check.result.signature,
          check.result.warningScope,
          options,
        );
        if (!check.ok) throw Error(check.errorCode || 'E_ACK');
      }
      const prepared = await window.studio.avatar.prepare(
        crypto.randomUUID(),
        check.result.id,
        options,
        true,
      );
      if (!prepared.ok) throw Error(prepared.errorCode || 'E_EXPORT');
      const { ticket } = prepared;
      const saved = await window.studio.avatar.save(ticket.id, ticket.sha256);
      if (!saved.receipt) throw Error(saved.errorCode || 'E_EXPORT_SAVE');
      report.inp = { sha256: saved.receipt.sha256, bytes: saved.receipt.bytes };
    }
  } catch (error) {
    report.error = /^E_[A-Z0-9_]+$/.test(error.message) ? error.message : 'E_EDITOR_TRIAL';
  }
  report.actions = actions;
  report.wallSeconds = (performance.now() - started) / 1000;
  return report;
}

async function openBroadcast() {
  async function wait(selector) {
    const end = performance.now() + 9000;
    while (performance.now() < end) {
      const element = document.querySelector(selector);
      if (element && !element.disabled) return element;
      await new Promise((r) => setTimeout(r, 65));
    }
    throw Error('E_OUTPUT_CONTROL');
  }
  for (const attr of ['data-run-open', 'data-run-start', 'data-output-start'])
    (await wait('[' + attr + ']')).click();
  await wait('[data-output-state="SOURCE_READY"]');
  await window.studio.broadcast.copyURL();
}

async function desktop(work, folder, output, one) {
  const { app, dialog, clipboard } = require('electron');
  app.setAppPath(root);
  const rows = JSON.parse(fs.readFileSync(join(folder, 'rows.json')));
  const metrics = JSON.parse(fs.readFileSync(join(folder, 'metrics.json')));
  if (hash(join(folder, 'rows.json')) !== metrics.rowsSha) throw Error('E_RECORD_HASH');
  let selected = rows;
  if (metrics.split === 'final') {
    const evaluation = JSON.parse(
      fs.readFileSync(join(root, 'experiments/phase37/v1/evaluation.json')),
    );
    selected = rows.filter(
      (r) => evaluation.editing.includes(r.id) && r.seed === evaluation.seeds[0],
    );
  }
  const removeEdges = process.argv.includes('--edge-background');
  if (removeEdges && (metrics.split !== 'validation' || !one)) throw Error('E_VALIDATION_PILOT');
  if (one) selected = selected.filter((r) => r.status === 'generated').slice(0, 1);
  let input, inp, sourceURL, external;
  const broadcasting = process.argv.includes('--broadcast');
  if (broadcasting)
    clipboard.writeText = (value) => {
      sourceURL = value;
    };
  dialog.showOpenDialog = async () => ({ canceled: false, filePaths: [input] });
  dialog.showSaveDialog = async (_window, options) => ({
    canceled: false,
    filePath: options.filters?.[0]?.extensions.includes('inp') ? inp : join(work, 'trial.2dsketch'),
  });
  dialog.showMessageBox = async () => ({ response: 1 });
  app.once('browser-window-created', (_, win) =>
    win.webContents.once('did-finish-load', async () => {
      const results = [];
      try {
        win.webContents.setBackgroundThrottling(false);
        win.hide();
        await pause(700);
        for (const row of selected) {
          const trial = { id: row.id, status: row.status };
          if (row.status === 'generated') {
            if (!/^clip_\d{5}-\d+\.png$/.test(row.file)) throw Error('E_FILE');
            input = join(folder, row.file);
            inp = join(work, 'trial.inp');
            if (hash(input) !== row.pngSha) throw Error('E_SOURCE_HASH');
            const exporting = process.argv.includes('--export-inp');
            Object.assign(
              trial,
              await win.webContents.executeJavaScript(
                '(' + exercise.toString() + ')(' + exporting + ',' + removeEdges + ')',
              ),
            );
            if (trial.inp) {
              if (hash(inp) !== trial.inp.sha256) throw Error('E_INP_BYTES');
              fs.copyFileSync(
                inp,
                join(folder, row.file.replace(/\.png$/, '.inp')),
                fs.constants.COPYFILE_EXCL,
              );
              fs.unlinkSync(inp);
            }
            if (broadcasting && trial.savedAndReopened) {
              try {
                sourceURL = null;
                await win.webContents.executeJavaScript('(' + openBroadcast.toString() + ')()');
                if (!/^http:\/\/127\.0\.0\.1:\d+\//.test(sourceURL)) throw Error('E_LOCAL_SOURCE');
                if (!external)
                  external = await require('./shell-obs-check.cjs').open(
                    work,
                    'about:blank',
                    () => {},
                    join(root, 'experiments/phase04/tools/obs'),
                  );
                const setURL = (url) =>
                  external.obs.request('SetInputSettings', {
                    inputName: 'Shell character',
                    inputSettings: { url },
                    overlay: true,
                  });
                await setURL('about:blank');
                for (let n = 0; n < 18; n++) {
                  await pause(180);
                  if ((await external.shot()).visible === 0) break;
                  if (n === 17) throw Error('E_OBS_SOURCE_RESET');
                }
                await setURL(sourceURL);
                await pause(1200);
                for (let n = 0; n < 16; n++) {
                  const shot = await external.shot(true);
                  if (shot.visible > 150 && shot.clear > 150) {
                    const { pixels, ...summary } = shot;
                    let left = 320,
                      right = -1,
                      top = 180,
                      bottom = -1;
                    for (let i = 0; i < 320 * 180; i++) {
                      if (pixels[4 * i + 3] <= 150) continue;
                      const x = i % 320,
                        y = Math.floor(i / 320);
                      left = Math.min(left, x);
                      right = Math.max(right, x);
                      top = Math.min(top, y);
                      bottom = Math.max(bottom, y);
                    }
                    const fill = shot.visible / ((right - left + 1) * (bottom - top + 1));
                    trial.obs = {
                      version: external.version,
                      ...summary,
                      visibleBoxFill: fill,
                      opaqueRectangle: fill > 0.995,
                    };
                    break;
                  }
                  await pause(250);
                }
                if (!trial.obs) throw Error('E_OBS_EMPTY');
              } catch (error) {
                trial.obsError = /^E_[A-Z0-9_]+$/.test(error.message)
                  ? error.message
                  : 'E_BROADCAST_TRIAL';
              } finally {
                await win.webContents.executeJavaScript(`(async()=>{
                document.querySelector('[data-output-stop]')?.click();
                await new Promise(r=>setTimeout(r,200));
                document.querySelector('[data-run-close]')?.click();
                await new Promise(r=>setTimeout(r,250));
              })()`);
              }
            }
          }
          results.push(trial);
          console.log(trial.id, trial.error ?? trial.status);
        }
        fs.writeFileSync(output, JSON.stringify(results, null, 2) + '\n', { flag: 'wx' });
        await external?.close();
        app.exit(0);
      } catch (error) {
        console.error(/^E_[A-Z_]+$/.test(error.message) ? error.message : 'E_DESKTOP_TRIAL');
        await external?.close();
        app.exit(1);
      }
    }),
  );
  require(join(root, 'dist/electron/apps/desktop/main.js'));
}

if (process.versions.electron) {
  const arg = (n) => process.argv.find((x) => x.startsWith('--' + n + '=')).slice(n.length + 3);
  desktop(arg('work'), arg('inputs'), arg('result'), process.argv.includes('--one'));
} else {
  const { createTempArea } = require('./temp-area.cjs');
  const folder = resolve(process.argv[2]);
  const one = process.argv.includes('--one');
  const removeEdges = process.argv.includes('--edge-background');
  const output = join(
    folder,
    removeEdges ? 'project-edge-pilot.json' : one ? 'project-pilot.json' : 'project-check.json',
  );
  if (fs.existsSync(output)) throw Error('E_REPORT_EXISTS');
  const area = createTempArea('generation-project');
  try {
    const env = { ...process.env };
    delete env.ELECTRON_RUN_AS_NODE;
    const result = spawnSync(
      require('electron'),
      [
        __filename,
        '--work=' + area.path(),
        '--profile-dir=' + area.path('profile'),
        '--inputs=' + folder,
        '--result=' + output,
        ...(one ? ['--one'] : []),
        ...(removeEdges ? ['--edge-background'] : []),
        ...(process.argv.includes('--broadcast') ? ['--broadcast'] : []),
        ...(process.argv.includes('--export-inp') ? ['--export-inp'] : []),
      ],
      { cwd: root, env, windowsHide: true, timeout: 1200000, stdio: 'inherit' },
    );
    if (result.status !== 0 || !fs.existsSync(output)) process.exitCode = 1;
  } finally {
    area.dispose();
  }
}
