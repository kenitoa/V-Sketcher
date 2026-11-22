const assert = require('node:assert/strict');
// Read pixels at the end of the app's real WebGL draw, before Chromium clears the canvas.
async function snapshot(name) {
  const canvas = document.querySelector('.derived-editor canvas'),
    gl = canvas.getContext('webgl2'),
    old = gl.drawElements;
  const saved = (window.authorFrames ??= new Map());
  const range = document.querySelector('[aria-label="회전 각도"]');
  const set = (n) => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(range, String(n));
    range.dispatchEvent(new Event('input', { bubbles: true }));
  };
  const capture = (n) =>
    new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(Error('E_UI_AUTHOR_FRAME')), 4000);
      gl.drawElements = function (...args) {
        old.apply(gl, args);
        if (args[3] === 0) {
          const result = new Uint8Array(canvas.width * canvas.height * 4);
          gl.readPixels(0, 0, canvas.width, canvas.height, gl.RGBA, gl.UNSIGNED_BYTE, result);
          clearTimeout(timer);
          gl.drawElements = old;
          resolve(result);
        }
      };
      set(n);
    });
  try {
    await capture(Number(range.value) === 1 ? 2 : 1);
    const values = await capture(0);
    const baseline = saved.get('neutral');
    let changed = 0;
    if (baseline)
      for (let i = 0; i < values.length; i += 4)
        if (
          Math.abs(values[i] - baseline[i]) +
            Math.abs(values[i + 1] - baseline[i + 1]) +
            Math.abs(values[i + 2] - baseline[i + 2]) +
            Math.abs(values[i + 3] - baseline[i + 3]) >
          6
        )
          changed++;
    if (name === 'neutral') saved.set(name, values);
    return changed;
  } finally {
    gl.drawElements = old;
  }
}
module.exports = async function ({ js, click, until, id, reopen }) {
  const read = (label) =>
    js('document.querySelector(' + JSON.stringify('[aria-label="' + label + '"]') + ').value');
  const set = async (label, value, select = false) => {
    const selector = JSON.stringify('[aria-label="' + label + '"]');
    await js(
      `(()=>{const e=document.querySelector(${selector});Object.getOwnPropertyDescriptor(${select ? 'HTMLSelectElement' : 'HTMLInputElement'}.prototype,'value').set.call(e,${JSON.stringify(String(value))});e.dispatchEvent(new Event('${select ? 'change' : 'input'}',{bubbles:true}));})()`,
    );
  };
  const frame = (name) => js('(' + snapshot.toString() + ')(' + JSON.stringify(name) + ')');
  const stored = () => js(`window.studio.derived.load('${id}').then(r=>r.value.project)`);
  if (reopen) {
    assert.equal(await read('전체 너비'), '1.13');
    assert.equal(await read('영역 두께'), '1.32');
    assert.equal(await read('표면 대체'), 'projection');
    const p = await stored();
    assert.equal(p.expressions.presets[0].name, '윈크');
    assert.equal(p.rig.state, 'prepared');
    assert.equal(p.rig.points.eye_left[0], 0.57);
    await set('편집할 표정', p.expressions.presets[0].id, true);
    assert.equal(await read('왼눈 표정 값'), '0');
    await click('선택 표정 적용');
    await until(
      "document.querySelector('.derived-editor').textContent.includes('적용 중인 표정 · 윈크')",
      'PERSISTED_PRESET',
    );
    return {
      portableReopenedAfterRestart: true,
      width: p.appearance.width,
      region: p.appearance.head,
      landmark: p.rig.points.eye_left,
      preset: p.expressions.presets[0].name,
    };
  }
  for (const [label, deg] of [
    ['왼쪽 측면', 90],
    ['후면', 180],
    ['오른쪽 측면', 270],
    ['정면', 0],
  ]) {
    await click(label);
    assert.equal(await read('회전 각도'), String(deg));
  }
  await set('전체 너비', 1.13);
  await set('영역 두께', 1.32);
  await set('표면 대체', 'projection', true);
  await click('직전 보정과 비교');
  await click('현재 보정 보기');
  await click('영역 기본값 복원');
  assert.equal(await read('영역 두께'), '1');
  await click('실행 취소');
  assert.equal(await read('영역 두께'), '1.32');
  await click('다시 실행');
  assert.equal(await read('영역 두께'), '1');
  await click('실행 취소');
  await click('움직임 자동 준비');
  await set('가로 위치', 0.57);
  await frame('neutral');
  await js(`(()=>{const gl=document.querySelector('.derived-editor canvas').getContext('webgl2');
    window.authorUploads={bufferData:0,bufferSubData:0,texImage2D:0};
    for(const k of Object.keys(window.authorUploads)){const old=gl[k];gl[k]=function(...args){window.authorUploads[k]++;return old.apply(gl,args);};}})()`);
  await click('후면');
  await set('원화 채도', 1.02);
  await frame('material');
  assert.deepEqual(await js('window.authorUploads'), {
    bufferData: 0,
    bufferSubData: 0,
    texImage2D: 0,
  });
  await set('원화 채도', 1);
  await frame('neutral');
  await set('왼눈 입력', 0);
  const blinkPixels = await frame('blink');
  assert(blinkPixels > 3, 'E_UI_AUTHOR_BLINK');
  const uploads = await js('window.authorUploads');
  assert.equal(uploads.bufferData, 0);
  assert.equal(uploads.texImage2D, 0);
  assert(uploads.bufferSubData > 0);
  await set('입 입력', 0.75);
  await set('새 표정 이름', '윈크');
  await click('현재 자세로 표정 추가');
  await click('선택 표정 적용');
  await set('왼눈 입력', 0.9);
  await until(
    "document.querySelector('.derived-editor').textContent.includes('현재 적용값 · 왼눈 0.00')",
    'LOCKED',
  );
  await click('표정 해제');
  await until(
    "document.querySelector('.derived-editor').textContent.includes('현재 적용값 · 왼눈 0.90')",
    'RELEASED',
  );
  await set('새 표정 이름', '두 번째 자세');
  await click('현재 자세로 표정 추가');
  await click('선택 표정 적용');
  const first = await js('document.querySelector(\'[aria-label="편집할 표정"]\').options[1].value');
  await set('편집할 표정', first, true);
  await click('선택 표정 적용');
  await until(
    "document.querySelector('.derived-editor').textContent.includes('현재 적용값 · 왼눈 0.00')",
    'SWITCH',
  );
  await set('가로 위치', 0);
  await click('극단 자세 검사');
  await until(
    "document.querySelector('[data-inspection]')?.textContent.includes('기준점 연결 · 왼눈')",
    'BAD_BINDING',
  );
  await set('가로 위치', 0.57);
  await click('극단 자세 검사');
  await until("document.querySelectorAll('[data-inspection] li').length===5", 'RECHECK');
  const inspection = await js("document.querySelector('[data-inspection]').textContent");
  await click('보정 저장');
  await until(
    "document.querySelector('.derived-editor [role=status]')?.textContent==='보정을 저장했습니다.'",
    'SAVE_AUTHOR',
  );
  const p = await stored();
  assert.equal(p.appearance.head.material, 'projection');
  assert.equal(p.expressions.presets[0].values.eye_left.value, 0);
  await click('제작으로 돌아가기');
  await click('3D 파일로 저장');
  await until(
    "document.querySelector('.derived-panel').textContent.includes('파일을 저장했습니다')",
    'EXPORT_AUTHOR',
  );
  return {
    views: [0, 90, 180, 270],
    regionRestoreUndoRedo: true,
    blinkPixels,
    poseBufferUpdates: uploads.bufferSubData,
    textureReuploads: uploads.texImage2D,
    meshReallocations: uploads.bufferData,
    lockedPoseAndRelease: true,
    inspection,
    exportedRevision: p.revision,
  };
};
