/** Runs only from the explicit portable guide check, using its isolated profile and native save destination. */
export async function checkPackagedGlb() {
  const pause = () => new Promise<void>((resolve) => setTimeout(resolve, 60));
  async function wait<T>(probe: () => T | null | undefined | false) {
    const start = performance.now();
    while (performance.now() - start < 20000) {
      const found = probe();
      if (found) return found;
      await pause();
    }
    throw Error('E_GUIDE_GLB_UI');
  }
  const click = async (label: string) => {
    const button = await wait(() =>
      Array.from(document.querySelectorAll<HTMLButtonElement>('.derived-panel button')).find(
        (b) => b.textContent === label && !b.matches(':disabled'),
      ),
    );
    button.click();
  };
  const field = async (label: string, value: string) => {
    const e = await wait(() =>
      document.querySelector<HTMLInputElement>('[aria-label="' + label + '"]'),
    );
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(e, value);
    e.dispatchEvent(new Event('input', { bubbles: true }));
    await pause();
  };
  (
    await wait(() =>
      document.querySelector<HTMLButtonElement>('[data-derived-open]:not(:disabled)'),
    )
  ).click();
  await click('현재 2D에서 파생');
  await click('입체 후보 제작');
  await click('후보 선택 적용');
  await click('외형·움직임 편집');
  await click('움직임 자동 준비');
  await field('왼눈 입력', '0');
  await field('새 표정 이름', '윙크');
  await click('현재 자세로 표정 추가');
  await click('보정 저장');
  await wait(
    () =>
      document.querySelector('.derived-editor [role=status]')?.textContent ===
      '보정을 저장했습니다.',
  );
  await click('제작으로 돌아가기');
  await click('GLB 호환성 검사');
  await click('외부 GLB 저장');
  await wait(() =>
    document
      .querySelector('[data-external-glb] [role=status]')
      ?.textContent?.includes('GLB를 저장했습니다.'),
  );
  await click('3D 실행 시작');
  await click('출력 준비');
  await wait(() => document.querySelector('[data-output-copy]:not(:disabled)'));
  const output = await window.studio.broadcast.view();
  if (output.state !== 'SOURCE_READY') throw Error('E_GUIDE_GLB_OUTPUT');
  await click('3D 실행 종료');
  await wait(() => !document.querySelector('.shell-run-preview canvas'));
  (await wait(() => document.querySelector<HTMLButtonElement>('.derived-panel .close'))).click();
  await wait(() => !document.querySelector('.derived-panel'));
  return { sourceRevision: output.sourceRevision, exported: true, sourceReady: true };
}
