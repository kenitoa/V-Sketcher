// Run the normal desktop entry in an isolated profile. Only file chooser destinations
// are supplied by the test. Crash the renderer while a real regeneration is in flight.
const { app, dialog } = require('electron');
const { join, resolve } = require('node:path');
const fs = require('node:fs');
const { createHash } = require('node:crypto');
const assert = require('node:assert/strict');
const root = resolve(__dirname, '..');
const arg = (name) =>
  process.argv
    .find((v) => v.startsWith('--' + name + '='))
    ?.split('=')
    .slice(1)
    .join('=');
const work = arg('derived-work'),
  mode = arg('derived-mode');
const original = join(work, 'original.2dsketch'),
  detached = join(work, 'detached-source.bin'),
  portable = join(work, 'portable.sketch3d'),
  moved = join(work, '이동한 캐릭터.sketch3d');
const hash = (path) => createHash('sha256').update(fs.readFileSync(path)).digest('hex');
const dialogChoice = { save: null, open: null };
app.setAppPath(root);
dialog.showSaveDialog = async (_window, options) =>
  options.filters?.[0]?.extensions.includes('glb')
    ? { canceled: !dialogChoice.save, filePath: dialogChoice.save ?? '' }
    : {
        canceled: false,
        filePath: options.filters?.[0]?.extensions.includes('sketch3d') ? portable : original,
      };
dialog.showOpenDialog = async (_window, options) =>
  options.filters?.[0]?.extensions.includes('glb')
    ? { canceled: !dialogChoice.open, filePaths: dialogChoice.open ? [dialogChoice.open] : [] }
    : {
        canceled: false,
        filePaths: [mode === 'author-reopen' ? portable : moved],
      };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const progress = (label) => fs.writeFileSync(join(work, 'step.txt'), mode + '-' + label);
// Executed in the app renderer. Read in the draw task before Chromium clears the buffer.
async function measureMaterial() {
  const canvas = document.querySelector('.derived-panel canvas');
  const image = document.querySelector('.derived-panel img');
  await image.decode();
  const gl = canvas.getContext('webgl2'),
    draw = gl.drawElements.bind(gl);
  const slider = document.querySelector('[aria-label="검토 각도"]');
  const width = canvas.width,
    height = canvas.height;
  const side = async (angle) => {
    let capture;
    const next = new Promise((resolve) => {
      capture = resolve;
    });
    gl.drawElements = (...args) => {
      draw(...args);
      if (args[3] !== 0) return;
      const pixels = new Uint8Array(width * height * 4);
      gl.readPixels(0, 0, width, height, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
      capture(pixels);
    };
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(
      slider,
      String(angle),
    );
    slider.dispatchEvent(new Event('input', { bubbles: true }));
    let timeout;
    try {
      return await Promise.race([
        next,
        new Promise((_, reject) => {
          timeout = setTimeout(() => reject(Error('E_UI_DRAW')), 4000);
        }),
      ]);
    } finally {
      clearTimeout(timeout);
      gl.drawElements = draw;
    }
  };
  const front = await side(0),
    rear = await side(180),
    oblique = await side(72);
  const ref = document.createElement('canvas');
  ref.width = width;
  ref.height = height;
  const ctx = ref.getContext('2d', { willReadFrequently: true });
  const scale = 0.9 * Math.min(width / image.naturalWidth, height / image.naturalHeight),
    w = image.naturalWidth * scale,
    h = image.naturalHeight * scale;
  ctx.drawImage(image, (width - w) / 2, (height - h) / 2, w, h);
  const reference = ctx.getImageData(0, 0, width, height).data;
  let samples = 0,
    frontError = 0,
    rearDifference = 0,
    obliquePixels = 0;
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      const source = (y * width + x) * 4,
        i = ((height - 1 - y) * width + x) * 4,
        mirrored = ((height - 1 - y) * width + (width - 1 - x)) * 4;
      if (oblique[i + 3] > 0) obliquePixels++;
      if (reference[source + 3] < 245 || front[i + 3] < 245 || rear[mirrored + 3] < 245) continue;
      for (let k = 0; k < 3; k++) {
        frontError += Math.abs(front[i + k] - reference[source + k]);
        rearDifference += Math.abs(rear[mirrored + k] - front[i + k]);
      }
      samples++;
    }
  return {
    samples,
    frontMeanRgbError: frontError / (3 * samples),
    frontRearMeanRgbDifference: rearDifference / (3 * samples),
    obliquePixels,
  };
}
async function exercise(w) {
  progress('load');
  const js = (s) => w.webContents.executeJavaScript(s);
  const until = async (s, label) => {
    for (let i = 0; i < 220; i++) {
      if (await js(s)) return;
      await sleep(40);
    }
    throw Error('E_UI_' + label);
  };
  const click = async (label) => {
    if (mode === 'runtime' || mode.startsWith('external-')) progress(label);
    const button = `[...document.querySelectorAll('.derived-panel button')].find(b=>b.textContent===${JSON.stringify(label)}&&!b.matches(':disabled'))`;
    await js('new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))');
    await until(
      '(()=>{const b=' + button + ';if(!b)return false;b.click();return true;})()',
      'BUTTON_' + label,
    );
  };
  const openPanel = async () => {
    await until("document.querySelector('[data-derived-open]:not(:disabled)')!==null", 'TOOLBAR');
    await js("document.querySelector('[data-derived-open]').click()");
    await until("!!document.querySelector('.derived-panel')", 'PANEL');
  };
  const list = () => js('window.studio.derived.list().then(r=>r.value)');
  const selected = async (id) => {
    await until(
      `Array.from(document.querySelector('.derived-panel select').options).some(o=>o.value===${JSON.stringify(id)})`,
      'LIBRARY_ITEM',
    );
    await js(
      `(()=>{const e=document.querySelector('.derived-panel select');e.value=${JSON.stringify(id)};e.dispatchEvent(new Event('change',{bubbles:true}));})()`,
    );
    await until("!!document.querySelector('[data-derived-generate]')", 'RESTORE');
  };
  const saved = async (id, revision) =>
    until(
      `document.querySelector('.derived-panel')?.textContent.includes('자동 저장 r${revision}') && window.studio.derived.list().then(r=>r.ok&&r.value.some(p=>p.id===${JSON.stringify(id)}&&p.revision===${revision}))`,
      'REV_' + revision,
    );
  if (mode.startsWith('external-'))
    return require('./derived-glb-check.cjs')({
      js,
      click,
      until,
      openPanel,
      list,
      selected,
      work,
      mode,
      hash,
      progress,
      dialogChoice,
    });
  if (mode === 'runtime') {
    const model = await js(
      "window.studio.projects.command({type:'new',name:'34 실행 전환',sourceType:'parts'}).then(r=>window.studio.projects.command({type:'parts-start',expectedRevision:r.view.project.revision})).then(()=>window.studio.projects.command({type:'save-as'})).then(r=>!r.view.errorCode&&r.view.project.projectId)",
    );
    assert(model);
    await openPanel();
    const item = (await list()).find((i) => i.name === '보완 그림 3D');
    assert(item);
    await selected(item.id);
    return require('./shell-run-check.cjs')({
      js,
      click,
      until,
      sleep,
      work,
      progress,
      openPanel,
      selected,
      item,
      soak: process.argv.includes('--shell-soak'),
      exportDuringRun: process.argv.includes('--export-load')
        ? async (index) => {
            const file = join(work, 'on-air-' + index + '.glb');
            dialogChoice.save = file;
            const start = performance.now();
            await click('GLB 호환성 검사');
            await click('외부 GLB 저장');
            await until(
              "document.querySelector('[data-external-glb]').textContent.includes('GLB를 저장했습니다')",
              'ON_AIR_SAVE',
            );
            const result = {
              ms: Math.round(performance.now() - start),
              bytes: fs.statSync(file).size,
              sha256: hash(file),
            };
            fs.unlinkSync(file);
            return result;
          }
        : undefined,
    });
  }
  if (mode === 'author' || mode === 'author-reopen') {
    await openPanel();
    const item = (await list()).find((i) => i.name === '보완 그림 3D');
    assert(item);
    if (mode === 'author-reopen') await click('3D 파일 열기');
    else await selected(item.id);
    await click('외형·움직임 편집');
    return require('./derived-author-check.cjs')({
      js,
      click,
      until,
      id: item.id,
      reopen: mode === 'author-reopen',
    });
  }
  const before = mode === 'seed' ? null : hash(mode === 'recover' ? detached : original);
  if (mode === 'seed') {
    const reply = await js(
      `(async()=>{const api=window.studio.projects;let r=await api.command({type:'new',name:'32 검증',sourceType:'parts'});r=await api.command({type:'parts-start',expectedRevision:r.view.project.revision});r=await api.command({type:'save-as'});return {id:r.view.project.projectId,revision:r.view.project.revision,error:r.view.errorCode};})()`,
    );
    assert(!reply.error);
    const sourceHash = hash(original);
    await openPanel();
    await click('현재 2D에서 파생');
    await until("!!document.querySelector('[data-derived-generate]')", 'CREATE');
    const [item] = await list();
    assert(item);
    // Cancel at an actual progress notification before the candidate commit.
    await js(
      `(()=>{const observer=new MutationObserver(()=>{const b=[...document.querySelectorAll('.derived-panel button')].find(b=>b.textContent==='제작 취소');if(b){observer.disconnect();b.click();}});observer.observe(document.querySelector('.derived-panel'),{subtree:true,childList:true});document.querySelector('[data-derived-generate]').click();})()`,
    );
    await until(
      "document.querySelector('.derived-panel').textContent.includes('제작을 취소했습니다')",
      'CANCEL',
    );
    await saved(item.id, 0);
    await click('입체 후보 제작');
    await click('후보 선택 적용');
    await saved(item.id, 2);
    const material = await js('(' + measureMaterial.toString() + ')()');
    assert(
      material.obliquePixels > 100 &&
        material.samples > 1000 &&
        material.frontMeanRgbError < 12 &&
        material.frontRearMeanRgbDifference > 15,
      'E_UI_VOLUME_MATERIAL',
    );
    await click('후보 다시 제작');
    await saved(item.id, 3);
    await js(
      `(()=>{const e=document.querySelector('input[aria-label="측후면 색"]');Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(e,'#8044aa');e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));})()`,
    );
    await click('깊이·측후면 색 보정 저장');
    await saved(item.id, 4);
    await until(
      "[...document.querySelectorAll('.derived-panel button')].some(b=>b.textContent==='후보 선택 적용'&&b.disabled)",
      'STALE',
    );
    await click('후보 버리기');
    await saved(item.id, 5);
    await click('3D 파일로 저장');
    await until(
      "document.querySelector('.derived-panel').textContent.includes('파일을 저장했습니다')",
      'SAVE',
    );
    fs.renameSync(portable, moved);
    assert.equal(hash(original), sourceHash);
    const linked = await js(
      `window.studio.derived.load('${item.id}').then(r=>r.value.project.source)`,
    );
    assert.equal(linked.projectId, reply.id);
    assert.equal(linked.revision, reply.revision);
    return {
      source2DPreserved: true,
      sourceRevision: linked.revision,
      linkedArtAssets: linked.artwork.length,
      linkedParts: linked.parts.length,
      cancelBeforeCommit: true,
      material,
      portableWritten: true,
      staleSelectionBlockedAfterCorrection: true,
    };
  }
  await openPanel();
  progress('panel');
  const [item] = await list();
  assert(item);
  if (mode === 'interrupt') {
    await selected(item.id);
    await saved(item.id, 5);
    progress('restored');
    // Hold the asynchronous bitmap decode once it has begun, then terminate this renderer.
    await js(
      `(()=>{const decode=window.createImageBitmap.bind(window);window.createImageBitmap=async(...args)=>{if(!(args[1]?.resizeWidth<=80))return decode(...args);await decode(...args).then(b=>b.close());document.documentElement.dataset.decoding='yes';return new Promise(()=>{});};document.querySelector('[data-derived-generate]').click();})()`,
    );
    await until("document.documentElement.dataset.decoding==='yes'", 'DECODING');
    progress('decoding');
    const pid = w.webContents.getOSProcessId();
    assert(pid > 0 && pid !== process.pid);
    process.kill(pid, 'SIGKILL');
    for (let i = 0; i < 100; i++) {
      try {
        process.kill(pid, 0);
      } catch (e) {
        if (e.code === 'ESRCH') break;
        throw e;
      }
      await sleep(25);
    }
    assert.throws(() => process.kill(pid, 0), { code: 'ESRCH' });
    progress('terminated');
    assert.equal(hash(original), before);
    return { rendererTerminatedDuringRegeneration: true };
  }
  assert(!fs.existsSync(original));
  await selected(item.id);
  await saved(item.id, 5);
  const p = await js(`window.studio.derived.load('${item.id}').then(r=>r.value.project)`);
  assert(p.applied?.backColor === '#8044aa' && p.applied.corrected && !p.candidate);
  await click('3D 파일 열기');
  await until(
    "!!document.querySelector('.derived-panel canvas') && !document.querySelector('.derived-panel [role=alert]') && !document.querySelector('.derived-panel button[data-derived-generate]').disabled",
    'MOVED',
  );
  assert.equal(hash(detached), before);
  // Exercise the standalone file input with an opaque unsupported image, then usable artwork.
  const importPng = async (bad) => {
    await js(`(async()=>{let blob;if(${bad}){const c=document.createElement('canvas');c.width=c.height=64;const ctx=c.getContext('2d');ctx.fillRect(0,0,64,64);blob=await new Promise(r=>c.toBlob(r));}else{const {png}=(await window.studio.derived.load('${item.id}')).value;blob=new Blob([new Uint8Array(png)],{type:'image/png'});}
    const f=new DataTransfer();f.items.add(new File([blob],'${bad ? '불투명' : '보완 그림'}.png',{type:'image/png'}));const input=document.querySelector('.derived-panel input[type=file]');input.files=f.files;input.dispatchEvent(new Event('change',{bubbles:true}));})()`);
    await until(
      `document.querySelector('.derived-panel h3')?.textContent==='${bad ? '불투명' : '보완 그림'} 3D'`,
      'IMPORT_PNG',
    );
    await click('입체 후보 제작');
  };
  await importPng(true);
  await until(
    "document.querySelector('.derived-panel [role=alert]')?.textContent.includes('배경이 윤곽')",
    'BACKGROUND',
  );
  await importPng(false);
  await click('후보 선택 적용');
  await until(
    "document.querySelector('.derived-panel').textContent.includes('리그 미준비') && [...document.querySelectorAll('.derived-panel button')].some(b=>b.textContent==='외형·움직임 편집'&&!b.disabled)",
    'SUPPLEMENT',
  );
  return {
    autosaveAfterFreshLaunch: true,
    interruptedCandidateStored: false,
    portableMovedAndReopened: true,
    original2DRequiredToReopen: false,
    standalonePngCreated: true,
    opaqueImageRejected: true,
    retryWithCorrectedReference: true,
  };
}
app.once('browser-window-created', (_, w) =>
  w.webContents.once('did-finish-load', () => {
    void exercise(w)
      .then((result) => {
        fs.writeFileSync(join(work, mode + '.json'), JSON.stringify(result), { flag: 'wx' });
        app.quit();
      })
      .catch((e) => {
        if (mode === 'runtime')
          console.error(
            'E_TEST_' +
              (e.code ?? e.name) +
              ' ' +
              (String(e.stack).match(/(?:shell-(?:obs|run)-check\.cjs):(\d+)/)?.[1] ?? '') +
              ' ' +
              (e.message.match(/E_(?:UI|OBS)_[a-zA-Z0-9_가-힣· ]+/)?.[0] ?? ''),
          );
        else console.error(e.message);
        app.exit(1);
      });
  }),
);
require(join(root, 'dist/electron/apps/desktop/main.js'));
