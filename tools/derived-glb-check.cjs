const assert = require('node:assert/strict');
const fs = require('node:fs');
const { join } = require('node:path');
const { clipboard } = require('electron');
module.exports = async ({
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
}) => {
  await openPanel();
  const items = await list();
  let item;
  for (const candidate of items) {
    if (
      await js(
        `window.studio.derived.load(${JSON.stringify(candidate.id)}).then(r=>!!r.value?.project.source)`,
      )
    ) {
      item = candidate;
      break;
    }
  }
  assert(item);
  await selected(item.id);
  const source = join(work, 'detached-source.bin'),
    sourceHash = hash(source);
  const check = () => click('GLB 호환성 검사');
  const includes = (text) =>
    "document.querySelector('[data-external-glb]').textContent.includes(" +
    JSON.stringify(text) +
    ')';
  const project = () => js(`window.studio.derived.load('${item.id}').then(r=>r.value.project)`);
  const change = async (label, value) =>
    js(
      `(()=>{const e=document.querySelector('[aria-label="'+${JSON.stringify(label)}+'"]');Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(e,${JSON.stringify(String(value))});e.dispatchEvent(new Event('input',{bubbles:true}));})()`,
    );
  const confirm = async () => {
    await until("!!document.querySelector('[data-external-glb] input')", 'CHECKBOX');
    await js("document.querySelector('[data-external-glb] input').click()");
    await click('확인한 GLB 대조·기록');
  };
  await check();
  if (mode === 'external-first') {
    await until(includes('차단'), 'BLOCKED');
    await click('형상·움직임 수정으로 이동');
    await click('움직임 자동 준비');
    await change('왼눈 입력', 0);
    await change('새 표정 이름', '윙크');
    await click('현재 자세로 표정 추가');
    await click('보정 저장');
    await until(
      "document.querySelector('.derived-editor [role=status]')?.textContent==='보정을 저장했습니다.'",
      'SAVE_RIG',
    );
    await click('제작으로 돌아가기');
    await check();
    const nativePath = join(work, 'first.glb');
    dialogChoice.save = null;
    await click('외부 GLB 저장');
    await until(includes('저장을 취소했습니다'), 'CANCEL');
    assert(!fs.existsSync(nativePath));
    dialogChoice.save = nativePath;
    await click('외부 GLB 저장');
    await until(includes('GLB를 저장했습니다'), 'EXPORT');
    const p = await project();
    // Receive this exact revised project in the external broadcaster before the desktop exits.
    await click('3D 실행 시작');
    await click('출력 준비');
    await until(
      "document.querySelector('[data-output-copy]')&&!document.querySelector('[data-output-copy]').disabled",
      'READY',
    );
    let url;
    const original = clipboard.writeText;
    clipboard.writeText = (s) => {
      url = s;
    };
    let external;
    try {
      await click('OBS 연결 주소 복사');
      assert.match(url, /^http:\/\/127\.0\.0\.1:/);
      external = await require('./shell-obs-check.cjs').open(work, url, progress);
      const probe = async (test) => {
        for (let n = 0; n < 60; n++) {
          const v = await external.shot();
          if (test(v)) return v;
          await new Promise((r) => setTimeout(r, 80));
        }
        throw Error('E_UI_OBS_IMAGE');
      };
      const neutral = await probe((v) => v.visible > 500 && v.clear > 1000);
      await js(
        `(()=>{const e=document.querySelector('[aria-label="실행 표정"]');e.selectedIndex=1;e.dispatchEvent(new Event('change',{bubbles:true}));})()`,
      );
      await probe((v) => v.visible > 500 && v.hash !== neutral.hash);
      await click('3D 실행 종료');
      await probe((v) => v.visible === 0);
    } finally {
      clipboard.writeText = original;
      await external?.close();
    }
    assert.equal(hash(source), sourceHash);
    return {
      revision: p.revision,
      sha256: hash(nativePath),
      sourceSha256: sourceHash,
      source2DPreserved: true,
      sourceLinked: true,
      blockedBeforeRig: true,
      saveDialogCancel: true,
      obsCharacterExpressionAndStop: true,
    };
  }
  if (mode === 'external-second') {
    dialogChoice.open = join(work, 'moved', 'first.glb');
    await confirm();
    await until(includes('현재 저장본'), 'CONFIRM_FIRST');
    const before = await project();
    await change('측후면 색', '#24ad58');
    await click('깊이·측후면 색 보정 저장');
    await until(includes('오래된 검사'), 'STALE');
    assert(
      await js(
        "[...document.querySelectorAll('[data-external-glb] button')].some(b=>b.textContent==='외부 GLB 저장'&&b.disabled)",
      ),
    );
    await check();
    await until(includes('이전 저장본'), 'OLD_CONFIRM');
    await confirm();
    await until(includes('현재 저장본의 GLB와 다릅니다'), 'REJECT_OLD');
    dialogChoice.save = join(work, 'second.glb');
    await click('외부 GLB 저장');
    await until(includes('GLB를 저장했습니다'), 'EXPORT');
    const after = await project();
    assert.equal(after.revision, before.revision + 1);
    assert.equal(hash(source), sourceHash);
    return {
      revision: after.revision,
      sha256: hash(dialogChoice.save),
      sourceSha256: sourceHash,
      staleCheckBlocked: true,
      oldFileRejected: true,
      previousFilePreserved:
        hash(dialogChoice.open) ===
        JSON.parse(fs.readFileSync(join(work, 'external-first.json'))).sha256,
    };
  }
  dialogChoice.open = join(work, 'moved', 'second.glb');
  await confirm();
  await until(includes('현재 저장본'), 'CONFIRM_SECOND');
  const p = await project();
  const info = await js(
    `window.studio.derived.externalCheck('${p.id}',${p.revision}).then(r=>r.value.confirmation)`,
  );
  assert.equal(info.sha256, hash(dialogChoice.open));
  assert.equal(info.revision, p.revision);
  return {
    revision: info.revision,
    sha256: info.sha256,
    confirmedAt: info.confirmedAt,
    sourceSha256: sourceHash,
  };
};
