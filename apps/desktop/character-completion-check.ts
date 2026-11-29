import type { BrowserWindow } from 'electron';
import { mkdir, rename } from 'node:fs/promises';
import { join } from 'node:path';
import type { ProjectSession } from '../../packages/project-session';

export async function checkCharacterCompletion(
  window: BrowserWindow,
  session: ProjectSession,
  directory: string,
  routes: string[],
) {
  const evaluate = (script: string) => window.webContents.executeJavaScript(script);
  const step = (action: string, route?: string) =>
    evaluate(`window.broadcastCheckStep(${JSON.stringify(action)},${JSON.stringify(route)})`);
  const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
  const wait = async (script: string, code: string, budget = 20000) => {
    const deadline = Date.now() + budget;
    do {
      const value = await evaluate(script);
      if (value) return value;
      await pause(80);
    } while (Date.now() < deadline);
    throw Error(code);
  };
  const click = async (selector: string) => {
    const el = `document.querySelector(${JSON.stringify(selector)})`;
    await wait(`${el} && !${el}.disabled && true`, 'E_CHARACTER_ACTION');
    await evaluate(`${el}.click()`);
  };
  await mkdir(join(directory, 'reopened'), { recursive: true });
  await evaluate(`(() => {
    window.characterCheckMediaCalls = 0;
    for (const key of ['enumerateDevices', 'getUserMedia']) {
      const media = navigator.mediaDevices;
      const original = media[key].bind(media);
      media[key] = (...args) => { window.characterCheckMediaCalls++; return original(...args); };
    }
  })()`);
  const records = [];
  for (const route of routes) {
    const generated = route === 'generated-image';
    const prepared = await step(generated ? 'prepare-generated' : 'prepare-character', route);
    if (!prepared.saved || (generated && !prepared.generated)) throw Error('E_CHARACTER_SAVE');
    await evaluate("window.studio.projects.command({type:'close'}).then(() => true)");
    const name = route + '.2dsketch';
    const moved = join(directory, 'reopened', name);
    await rename(join(directory, name), moved);
    if (!(await session.openFile(moved))) throw Error('E_CHARACTER_REOPEN');
    await click('[data-run-open]');
    await click('[data-run-start]');
    await wait('!!document.querySelector(".character-chat")', 'E_CHARACTER_RUN');
    const live = await step('state');
    const identity = session.aiCharacter(live.runId);
    if (identity?.name !== '라온') throw Error('E_CHARACTER_IDENTITY_NAME');
    if (identity.source !== route) throw Error('E_CHARACTER_IDENTITY_SOURCE');
    if (identity.appearance !== '짧은 검은 머리와 파란 재킷')
      throw Error('E_CHARACTER_IDENTITY_APPEARANCE');
    if (!identity.persona?.includes('친절한 안내자')) throw Error('E_CHARACTER_IDENTITY_PERSONA');
    if (!identity.motion.length) throw Error('E_CHARACTER_IDENTITY_MOTION');
    await wait(
      'document.querySelector(".character-chat select")?.value === "bundled"',
      'E_CHARACTER_DEFAULT_MODEL',
    );
    const started = Date.now();
    await click('.character-chat fieldset .primary');
    await wait(
      'document.querySelectorAll(".character-chat [role=log] li").length === 1',
      'E_CHARACTER_GREETING',
      95000,
    );
    const greetingMs = Date.now() - started;
    await evaluate(`(() => {
      const input = document.querySelector('.character-chat form input');
      input.focus();
      input.dispatchEvent(new CompositionEvent('compositionstart', { bubbles: true }));
      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', isComposing: true, bubbles: true }));
      input.dispatchEvent(new CompositionEvent('compositionend', { bubbles: true }));
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(input, '안녕, 이름이 뭐야?');
      input.dispatchEvent(new Event('input', { bubbles: true }));
    })()`);
    await click('.character-chat form [type=submit]');
    await wait(
      'document.querySelectorAll(".character-chat [role=log] li").length === 3',
      'E_CHARACTER_FOLLOWUP',
      95000,
    );
    if (!(await evaluate('document.activeElement === document.querySelector(".character-chat form input")')))
      throw Error('E_CHARACTER_FOCUS');
    records.push({ route, movedAndReopened: true, identity: true, greetingMs, followup: true });
    await click('[data-run-close]');
    await wait('!document.querySelector("[data-run-panel]")', 'E_CHARACTER_STOP');
  }
  const deviceCalls = await evaluate('window.characterCheckMediaCalls');
  if (deviceCalls !== 0) throw Error('E_CHARACTER_DEVICES');
  return { passed: true, records, deviceCalls, bundledModel: true };
}
