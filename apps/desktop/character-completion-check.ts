import type { BrowserWindow } from 'electron';
import { mkdir, rename } from 'node:fs/promises';
import { join } from 'node:path';
import type { ProjectSession } from '../../packages/project-session';
import { ARTWORK_MODEL, EXAMPLE } from '../../packages/generation';
import { defaultChatProfile, dialogueSource } from '../../packages/execution/character-chat';

export async function checkCharacterCompletion(
  window: BrowserWindow,
  session: ProjectSession,
  directory: string,
  routes: string[],
  transferred?: string,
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
  const button = async (label: string) => {
    const el = `Array.from(document.querySelectorAll('.derived-panel button,.derived-editor button')).find(b => b.textContent.trim() === ${JSON.stringify(label)} && !b.disabled)`;
    await wait(`!!(${el})`, 'E_CHARACTER_DERIVED_BUTTON');
    await evaluate(`(${el}).click()`);
  };
  const field = async (selector: string, value: string) => {
    await wait(`!!document.querySelector(${JSON.stringify(selector)})`, 'E_CHARACTER_FIELD');
    await evaluate(`(() => {
      const el = document.querySelector(${JSON.stringify(selector)});
      Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), 'value').set.call(el, ${JSON.stringify(value)});
      el.dispatchEvent(new Event('input', { bubbles: true }));
    })()`);
  };
  const dialogue = async (fact: 'GREETING' | 'NAME' | 'APPEARANCE' | 'PERSONA',
    question: string | null, count: number, expected: string[]) => {
    if (question === null) await click('.character-chat fieldset .primary');
    else {
      await field('.character-chat form input', question);
      await click('.character-chat form [type=submit]');
    }
    const answered = await wait(`document.querySelectorAll('.character-chat [role=log] li').length === ${count}
      ? 'answered' : document.querySelector('.character-chat [role=alert]')?.getAttribute('data-chat-error')`,
      'E_CHARACTER_DIALOGUE_' + fact, 95000);
    if (answered !== 'answered') throw Error('E_CHARACTER_REPLY_' + String(answered).toUpperCase());
    // The strong element is the sender label. Only the following text is the model's line.
    const line: string = await evaluate("document.querySelector('.character-chat li:last-child').lastChild.textContent");
    if (!expected.some(fact => line.includes(fact)) || /\[(name|이름|still|tilt)\]/i.test(line))
      throw Error('E_CHARACTER_' + fact + '_FACT');
  };
  const changedPersona = '저는 별을 관찰하는 천문학자이며 한국어 존댓말을 써요.';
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
  let generationIsolated = false, longHistory = false;
  for (const route of routes) {
    const generated = route === 'generated-image';
    if (!transferred) {
      const prepared = await step(generated ? 'prepare-generated' : 'prepare-character', route);
      if (!prepared.saved || (generated && !prepared.generated)) throw Error('E_CHARACTER_SAVE');
      if (generated) {
        const result = await evaluate(`(async () => {
          const g = window.studio.generation;
          const id = (await g.view()).candidates[0]?.id;
          const sessionId = (await window.studio.projects.view()).sessionId;
          const started = await g.action('start', ${JSON.stringify({model:ARTWORK_MODEL,prompt:EXAMPLE,seed:7})});
          const {view} = await window.studio.projects.command({type:'new',name:'새 원화',sourceType:'single-image'});
          const stale = await g.action('adopt',{id,projectId:view.project.projectId,revision:view.project.revision});
          const late = await g.action('discard',{sessionId});
          const image = await fetch('assets/generation/' + id + '/original.png');
          return !!id && started.view.running && sessionId !== view.sessionId && stale.error === 'E_GEN_STALE' &&
            late.error === 'E_GEN_STALE' && !stale.view.candidates.length && !image.ok && !view.input?.draft;
        })()`);
        if (!result) throw Error('E_CHARACTER_PROJECT_ISOLATION');
        await wait("window.studio.generation.view().then(v => !v.running && !v.candidates.length && v.phase === 'idle')",
          'E_CHARACTER_GENERATOR_STOP');
        generationIsolated = true;
      }
      await evaluate("window.studio.projects.command({type:'close'}).then(() => true)");
    }
    const name = route + '.2dsketch';
    const moved = join(transferred ?? join(directory, 'reopened'), name);
    if (!transferred) await rename(join(directory, name), moved);
    if (!(await session.openFile(moved))) throw Error('E_CHARACTER_REOPEN');
    await click('[data-run-open]');
    await click('[data-run-start]');
    await wait('!!document.querySelector(".character-chat")', 'E_CHARACTER_RUN');
    const live = await step('state');
    const identity = session.aiCharacter(live.runId);
    const expectedName = generated ? '서율' : route === 'parts' ? '하린' : route === 'single-image' ? '라온' : '다온';
    if (identity?.name !== expectedName) throw Error('E_CHARACTER_IDENTITY_NAME');
    if (identity.source !== route) throw Error('E_CHARACTER_IDENTITY_SOURCE');
    const appearance = route === 'parts' ? '은색 머리와 보라색 재킷' :
      route === 'split-image' ? '갈색 머리와 초록색 재킷' : '짧은 검은 머리와 파란 재킷';
    if (identity.appearance !== appearance)
      throw Error('E_CHARACTER_IDENTITY_APPEARANCE');
    if (!identity.persona?.includes(transferred && route === 'parts' ? changedPersona : '친절한 안내자'))
      throw Error('E_CHARACTER_IDENTITY_PERSONA');
    if (!identity.motion.length) throw Error('E_CHARACTER_IDENTITY_MOTION');
    await wait(
      'document.querySelector(".character-chat select")?.value === "bundled"',
      'E_CHARACTER_DEFAULT_MODEL',
    );
    const started = Date.now();
    if (route === 'parts' && !transferred) await field('.character-chat textarea', changedPersona);
    await dialogue('GREETING', null, 1, [expectedName]);
    const activeSource = dialogueSource(session.runtimeOwner()!.ownerId, session.view().sessionId!);
    if (route === 'parts' && session.aiCharacter(activeSource)?.persona !== changedPersona)
      throw Error('E_CHARACTER_PERSONA_SAVE');
    const greetingMs = Date.now() - started;
    await evaluate(`(() => {
      const input = document.querySelector('.character-chat form input');
      input.focus();
      input.dispatchEvent(new CompositionEvent('compositionstart', { bubbles: true }));
      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', isComposing: true, bubbles: true }));
      input.dispatchEvent(new CompositionEvent('compositionend', { bubbles: true }));
    })()`);
    await dialogue('NAME', '이름이 뭐예요? 자기 이름만 답해 주세요.', 3, [expectedName]);
    const jacket = route === 'parts' ? ['보라', '자주색'] :
      route === 'split-image' ? ['초록', '녹색', '초록빛'] : ['파란', '파랑', '파랗', '푸른', '청색'];
    await dialogue('APPEARANCE', '입고 있는 재킷은 무슨 색이에요?', 5, jacket);
    if (route === 'parts') await dialogue('PERSONA', '당신의 직업은 무엇인가요?', 7, ['천문', '별을 관찰']);
    if (!(await evaluate('document.activeElement === document.querySelector(".character-chat form input")')))
      throw Error('E_CHARACTER_FOCUS');
    if (route === 'parts' && !transferred) {
      longHistory = await evaluate(`(async () => {
        let x = 1234567;
        const dense = n => Array.from({length:n}, () => {
          x = (Math.imul(1664525,x) + 1013904223) | 0;
          return String.fromCharCode(0xac00 + ((x >>> 0) % 11172));
        }).join('');
        const history = Array.from({length:6}, () => [
          {role:'user',content:dense(800)}, {role:'assistant',content:dense(150)}
        ]).flat();
        const result = await window.studio.character.reply(${JSON.stringify(activeSource)}, crypto.randomUUID(),
          ${JSON.stringify(defaultChatProfile())}, history, dense(780) + ' 이 글을 보았나요?');
        return result.ok && !!result.value.text.trim();
      })()`);
      if (!longHistory) throw Error('E_CHARACTER_CONTEXT');
    }
    records.push({ route, movedAndReopened: true, identity: true, greetingMs, nameInGreeting: true,
      nameInReply: true, appearanceInReply: true, ...(route === 'parts' ? { personaInReply: true } : {}) });
    await click('[data-run-close]');
    await wait('!document.querySelector("[data-run-panel]")', 'E_CHARACTER_STOP');
  }
  let independent3D = false;
  if (routes.includes('parts')) {
    await click('[data-derived-open]');
    if (transferred) await button('3D 파일 열기');
    else {
      await evaluate(`(async () => {
        const manifest = await (await fetch('assets/preview-project.json')).json();
        const asset = manifest.assets.find(a => a.id === manifest.inputAssetIds[0]);
        const blob = await (await fetch('assets/preview/' + asset.fingerprint.sha256 + '.png')).blob();
        const selection = new DataTransfer();
        selection.items.add(new File([blob], '하늘.png', {type:'image/png'}));
        const input = document.querySelector('.derived-panel input[type=file]');
        input.files = selection.files;
        input.dispatchEvent(new Event('change', {bubbles:true}));
      })()`);
      await button('입체 후보 제작');
      await button('후보 선택 적용');
      await button('외형·움직임 편집');
      await button('움직임 자동 준비');
      await button('보정 저장');
      await wait("document.querySelector('.derived-editor [role=status]')?.textContent === '보정을 저장했습니다.'", 'E_CHARACTER_RIG');
      await button('제작으로 돌아가기');
    }
    await button('3D 실행 시작');
    await wait("!!document.querySelector('.character-chat textarea')", 'E_CHARACTER_3D_RUN');
    if (transferred) {
      if (await evaluate("document.querySelector('.character-chat textarea').value") !== changedPersona)
        throw Error('E_CHARACTER_3D_PORTABLE_PERSONA');
    } else await field('.character-chat textarea', changedPersona);
    await dialogue('GREETING', null, 1, ['하늘 3D']);
    await dialogue('PERSONA', '당신의 직업은 무엇인가요?', 3, ['천문', '별을 관찰']);
    await button('3D 실행 종료');
    if (!transferred) {
      await button('3D 파일로 저장');
      await wait("document.querySelector('.derived-panel > [role=status]')?.textContent.includes('파일을 저장했습니다') || Array.from(document.querySelectorAll('.derived-panel [role=status]')).some(e=>e.textContent.includes('파일을 저장했습니다'))", 'E_CHARACTER_3D_SAVE');
    }
    independent3D = true;
  }
  const deviceCalls = await evaluate('window.characterCheckMediaCalls');
  if (deviceCalls !== 0) throw Error('E_CHARACTER_DEVICES');
  return { passed: true, records, deviceCalls, bundledModel: true, independent3D,
    ...(transferred ? { freshProfile: true } : { generationIsolated, longHistory }) };
}
