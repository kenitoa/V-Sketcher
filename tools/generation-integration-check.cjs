// Local development build with the installed, frozen research model.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
async function trial() {
  const g = window.studio.generation,
    projects = window.studio.projects;
  const wait = async (fn, code, seconds = 90) => {
    const end = performance.now() + seconds * 1000;
    while (performance.now() < end) {
      const v = await fn();
      if (v) return v;
      await new Promise((r) => setTimeout(r, 120));
    }
    throw Error('E_TRIAL_' + code);
  };
  const assert = (v, code) => {
    if (!v) throw Error('E_TRIAL_' + code);
  };
  const cmd = async (c) => {
    const r = await projects.command(c);
    if (r.view.errorCode) throw Error(r.view.errorCode);
    return r.view;
  };
  const ui = async (s) => {
    const el = await wait(
      () => {
        const e = document.querySelector(s);
        return e && !e.disabled && e;
      },
      'CONTROL',
      20,
    );
    el.click();
  };
  const model = 'sd14-portrait-r4-v1',
    prompt = '짧은 검은 머리, 갈색 눈, 파란 재킷, 안경';
  const mark = (stage) => console.info('GEN39_STAGE_' + stage);
  const output = { model, local: true, trainingCollection: false };
  mark('CREATE');
  await cmd({ type: 'new', sourceType: 'single-image', name: '로컬 생성 연결 시험' });
  await ui('[data-step="prepare"]');
  await ui('.generation-panel summary');
  assert(
    (await g.action('start', { model: 'missing', prompt })).error === 'E_GEN_VERSION',
    'VERSION',
  );
  assert(
    (await g.action('start', { model, prompt: '지원하지 않는 조건' })).error ===
      'E_GEN_UNSUPPORTED',
    'UNSUPPORTED',
  );
  assert(
    (await g.action('start', { model, prompt: '파란 눈, 갈색 눈' })).error === 'E_GEN_CONFLICT',
    'CONFLICT',
  );
  const seedControl = document.querySelector('[data-generation-seed]');
  seedControl.closest('details').open = true;
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(
    seedControl,
    '38011',
  );
  seedControl.dispatchEvent(new Event('input', { bubbles: true }));
  await new Promise((r) => setTimeout(r, 80));
  await ui('[data-generation-start]');
  await wait(async () => (await g.view()).running, 'START');
  assert((await g.action('start', { model, prompt })).error === 'E_GEN_BUSY', 'DUPLICATE');
  mark('FIRST');
  await wait(async () => !(await g.view()).running, 'FINISH', 310);
  let state = await g.view();
  assert(state.candidates.length > 0, state.error || 'NO_IMAGE');
  mark('SELECT');
  output.firstCandidates = state.candidates.length;
  output.firstFiltered = state.filtered;
  const first = state.candidates[0];
  const firstThumb = document.querySelector('[data-generation-candidate] img');
  if (firstThumb) {
    await firstThumb.decode();
    assert(firstThumb.naturalWidth === 192, 'THUMB');
  }
  await ui('[data-generation-candidate]');
  await wait(async () => (await g.view()).selected === first.id, 'SELECT');
  const original = await fetch('assets/generation/' + first.id + '/original.png');
  assert(original.ok, 'FULL_IMAGE');
  output.originalPreviewBytes = (await original.blob()).size;
  await ui('[data-generation-start]');
  await wait(async () => (await g.view()).running, 'RETRY');
  mark('REGENERATE');
  await wait(
    async () => {
      const s = await g.view();
      return s.candidates.some((c) => c.requestId !== first.requestId) || !s.running;
    },
    'PARTIAL',
    310,
  );
  state = await g.view();
  if (state.running) await g.action('cancel');
  await wait(async () => !(await g.view()).running, 'CANCEL');
  state = await g.view();
  assert(
    state.selected === first.id && state.candidates.some((c) => c.id === first.id),
    'SELECTION',
  );
  output.regeneration = {
    phase: state.phase,
    completedBeforeStop: state.candidates.filter((c) => c.requestId === state.requestId).length,
    previousSelectionPreserved: true,
  };
  mark('ADOPT');
  let completed = false;
  for (const c of state.candidates) {
    const p = (await projects.view()).project;
    await g.action('select', { id: c.id });
    assert(
      (await g.action('adopt', { id: c.id, projectId: p.projectId, revision: p.revision + 1 }))
        .error === 'E_GEN_STALE',
      'STALE',
    );
    const before = (await projects.view()).input?.draft?.id;
    if (c.id === first.id) await ui('[data-generation-adopt]');
    else
      assert(
        !(await g.action('adopt', { id: c.id, projectId: p.projectId, revision: p.revision }))
          .error,
        'ADOPT',
      );
    const draft = await wait(async () => {
      const i = (await projects.view()).input;
      return !i?.busy && i?.draft?.id !== before && i?.draft;
    }, 'DRAFT');
    const rect = draft.probe.candidates.find((r) => r.method === 'face')?.rect ?? {
      x: 0,
      y: 0,
      ...draft.probe.size,
    };
    await cmd({
      type: 'input-apply',
      draftId: draft.id,
      selection: { rect, masks: [], backgroundTolerance: 20, occluded: false },
    });
    let v = await wait(async () => {
      const v = await projects.view();
      return !v.input?.busy && v;
    }, 'INPUT');
    if (v.input.errorCode) {
      mark('INPUTFAIL');
      continue;
    }
    const input = v.project.assets.find((a) => a.id === v.project.inputAssetIds[0]);
    assert(
      input?.generation?.candidateId === c.id &&
        input.generation.pngSha === input.fingerprint.sha256,
      'SOURCE',
    );
    await cmd({
      type: 'structure-start',
      expectedRevision: v.project.revision,
      completion: 'estimated',
    });
    v = await wait(async () => {
      const v = await projects.view();
      return !v.structure?.busy && v;
    }, 'RIG');
    if (!v.structure?.canApply) {
      mark('RIGFAIL');
      continue;
    }
    v = await cmd({ type: 'structure-apply', expectedRevision: v.project.revision });
    v = await cmd({
      type: 'edit',
      target: 'part-opacity',
      id: v.project.parts[0].id,
      parameterId: null,
      value: 0.85,
      expectedRevision: v.project.revision,
      groupId: null,
    });
    v = await cmd({
      type: 'motion-settings',
      expectedRevision: v.project.revision,
      strength: 0.75,
      smoothingMs: 120,
      pose: [],
    });
    mark('SAVE');
    v = await cmd({ type: 'save-as' });
    const recent = v.recent[0].id;
    await g.action('discard');
    assert(!(await g.view()).candidates.length, 'DISCARD');
    v = await cmd({ type: 'recent', id: recent });
    const restored = v.project.assets.find((a) => a.id === v.project.inputAssetIds[0]);
    assert(
      restored.generation.candidateId === c.id &&
        restored.generation.prompt === prompt &&
        restored.generation.edits.length >= 2,
      'REOPEN',
    );
    assert(
      v.project.parts[0].opacity === 0.85 && v.project.motion.settings.strength === 0.75,
      'EDITS',
    );
    const recipe = restored.generation.recipe;
    assert(
      recipe?.sampler === 'DDIM' &&
        recipe.promptVersion === 'ko-appearance-v1' &&
        recipe.resolution === 512 &&
        recipe.steps === 20 &&
        recipe.guidance === 7.5,
      'RECIPE',
    );
    output.recipe = recipe;
    const rights = g.rights.bind(g);
    assert((await rights('list')).entries.length === 0, 'DEFAULT_NO_TRAINING');
    const grant = { projectId: v.project.projectId, candidateId: c.id, expires: '2099-12-31' };
    assert(
      (await rights('grant', { ...grant, agree: false })).error === 'E_OPT_IN',
      'RIGHTS_OPT_IN',
    );
    const granted = await rights('grant', { ...grant, agree: true });
    const record = granted.entries.find((row) => row.sha === input.fingerprint.sha256);
    assert(!granted.error && record?.status === 'active', 'RIGHTS_GRANT');
    const withdrawn = await rights('withdraw', { receipt: record.receipt });
    assert(
      withdrawn.entries.some((row) => row.receipt === record.receipt && row.status === 'withdrawn'),
      'RIGHTS_WITHDRAW',
    );
    assert((await projects.view()).project.inputAssetIds[0] === restored.id, 'RIGHTS_PROJECT');
    output.disposableConsentTest = {
      defaultSamples: 0,
      explicitGrant: true,
      withdrawn: true,
      projectPreserved: true,
    };
    Object.assign(output, {
      schema: v.project.schemaVersion,
      rig: v.structure?.report?.status,
      seed: c.seed,
      pngSha: restored.fingerprint.sha256,
      savedRevision: v.project.revision,
      adoptedRevision: restored.generation.adoptedRevision,
      editEvents: restored.generation.edits.length,
      reopened: true,
      partOpacity: v.project.parts[0].opacity,
      motionStrength: v.project.motion.settings.strength,
    });
    completed = true;
    break;
  }
  assert(completed, 'RIG_UNAVAILABLE');
  return output;
}
if (process.versions.electron) {
  const { app, dialog } = require('electron');
  const arg = (key) =>
    process.argv.find((a) => a.startsWith('--' + key + '=')).slice(key.length + 3);
  app.setAppPath(root);
  const proof = path.join(arg('work'), 'qa-proof.txt');
  fs.writeFileSync(
    proof,
    'Isolated consent workflow test for the generated QA output. Test profile only.',
  );
  dialog.showOpenDialog = async (_win, opts) => ({
    canceled: opts.title !== '학습 권한 증빙 선택',
    filePaths: opts.title === '학습 권한 증빙 선택' ? [proof] : [],
  });
  dialog.showSaveDialog = async () => ({
    canceled: false,
    filePath: path.join(arg('work'), 'trial.2dsketch'),
  });
  dialog.showMessageBox = async () => ({ response: 1 });
  app.once('browser-window-created', (_, win) =>
    win.webContents.once('did-finish-load', async () => {
      win.hide();
      win.webContents.setBackgroundThrottling(false);
      win.webContents.on('console-message', (entry) => {
        if (/^GEN39_STAGE_[A-Z]+$/.test(entry.message)) console.log(entry.message);
      });
      await new Promise((r) => setTimeout(r, 650));
      try {
        const base = process.env.LOCALAPPDATA;
        try {
          process.env.LOCALAPPDATA = arg('work');
          const absent = await win.webContents.executeJavaScript(
            "window.studio.generation.action('start',{model:'sd14-portrait-r4-v1',prompt:'안경'})",
          );
          if (absent.error !== 'E_GEN_ENV') throw Error('E_TRIAL_ABSENT_ENVIRONMENT');
        } finally {
          process.env.LOCALAPPDATA = base;
        }
        const result = await win.webContents.executeJavaScript('(' + trial.toString() + ')()');
        fs.writeFileSync(
          arg('receipt'),
          JSON.stringify({ ...result, uninstalledRuntimeRecovered: true }, null, 2) + '\n',
          { flag: 'wx' },
        );
        app.exit(0);
      } catch (e) {
        console.error(
          e.message.match(/E_(?:TRIAL_|GEN_|INPUT_|[A-Z])[A-Z0-9_]+/)?.[0] ?? 'E_TRIAL',
        );
        app.exit(1);
      }
    }),
  );
  require(path.join(root, 'dist/electron/apps/desktop/main.js'));
} else {
  const receipt = path.resolve(process.argv[2]);
  if (fs.existsSync(receipt)) throw Error('E_RECEIPT_EXISTS');
  fs.mkdirSync(path.dirname(receipt), { recursive: true });
  const area = require('./temp-area.cjs').createTempArea('generation-39');
  try {
    const env = { ...process.env };
    delete env.ELECTRON_RUN_AS_NODE;
    const r = require('node:child_process').spawnSync(
      require('electron'),
      [
        __filename,
        '--work=' + area.path(),
        '--receipt=' + receipt,
        '--profile-dir=' + area.path('profile'),
      ],
      { cwd: root, env, windowsHide: true, stdio: 'inherit', timeout: 600000 },
    );
    if (r.status !== 0 || !fs.existsSync(receipt)) process.exitCode = 1;
  } finally {
    area.dispose();
  }
}
