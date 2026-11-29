import test from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { randomUUID } from 'node:crypto';
import { LocalCharacterModel } from '../apps/desktop/character-chat';
import { CharacterDialogue } from '../apps/renderer/src/character-dialogue';
import { defaultRunPreferences, needsCamera, needsMicrophone } from '../packages/execution';
import {
  BUILTIN_CHAT_MODEL,
  defaultChatProfile,
  type CharacterChatAPI,
  type ChatResult,
  type CharacterReply,
} from '../packages/execution/character-chat';
import { ShellSignals } from '../packages/derived-3d/runtime';
import { MotionPlayer } from '../packages/motion';
import { readProject } from '../packages/project-model';
import { readFile } from 'node:fs/promises';

test('AI run greets through a loopback chat server, animates the character and retains only recent turns', async () => {
  const requests: { messages: { role: string; content: string }[] }[] = [];
  const server = createServer(async (req, res) => {
    if (req.url === '/v1/models') {
      res.end('{"data":[{"id":"local-test"}]}');
      return;
    }
    if (req.method !== 'POST' || req.url !== '/v1/chat/completions') {
      res.writeHead(404).end();
      return;
    }
    let raw = '';
    for await (const chunk of req) raw += chunk;
    requests.push(JSON.parse(raw));
    res.end(JSON.stringify({ choices: [{ message: { content: '[tilt] 안녕하세요!' } }] }));
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  try {
    const port = (server.address() as AddressInfo).port;
    const model = new LocalCharacterModel((id) => (id === 'source'
      ? { name: '보라', source: 'parts', appearance: '보라색 머리', motion: ['mouth'] }
      : null));
    const saved = new Map<string, string>();
    const chat = new CharacterDialogue(
      {
        models: model.models.bind(model),
        reply: model.reply.bind(model),
        cancel: model.cancel.bind(model),
      },
      {
        getItem: (key) => saved.get(key) ?? null,
        setItem: (key, value) => {
          saved.set(key, value);
        },
      },
    );
    assert.equal(defaultRunPreferences().mode, 'ai');
    assert.ok(!needsCamera('ai') && !needsMicrophone('ai'));
    chat.bind('source', 'project');
    chat.profile.port = port;
    await chat.findModels();
    assert.deepEqual(chat.models, ['local-test']);
    await chat.say();
    assert.equal(chat.connected, true);
    assert.match(requests[0]!.messages[0]!.content, /보라/);
    assert.match(requests[0]!.messages[0]!.content, /보라색 머리/);
    assert.match(requests[0]!.messages.at(-1)!.content, /먼저 인사/);
    const now = performance.now() + 200;
    assert.equal(chat.caption(now), '안녕하세요, 보라입니다.');
    assert.ok(new ShellSignals().frame(now, chat).head_roll > 0);
    const project = readProject(await readFile('assets/product/preview-project.json', 'utf8'));
    assert.ok(project.mode === 'read-write');
    const player = new MotionPlayer();
    player.setProject(project.project);
    player.character = chat;
    player.frame(now);
    assert.ok(player.frame(now + 100).parameters.mouth > 0);
    for (let i = 1; i <= 8; i++) {
      chat.draft = '메시지 ' + i;
      await chat.say();
    }
    assert.equal(chat.history.length, 12);
    assert.ok(requests.every((r) => r.messages.length <= 14));
    assert.deepEqual(
      requests[1]!.messages.slice(1).map((m) => m.content),
      ['먼저 인사하고 상대에게 말을 걸어 주세요.', '안녕하세요, 보라입니다.', '메시지 1'],
    );
    chat.draft = '이름이 뭐예요? 자기 이름만 답해 주세요.';
    await chat.say();
    assert.equal(chat.history.at(-1)?.content, '보라');
    chat.draft = '그 사람 이름이 뭐예요?';
    await chat.say();
    assert.equal(chat.history.at(-1)?.content, '안녕하세요!');
    assert.ok(![...saved.values()].join('').includes('메시지'));
    chat.bind('', '');
    assert.deepEqual(chat.history, []);
    assert.equal(chat.caption(now), '');
    chat.bind('new-run', 'project');
    assert.equal(chat.profile.model, 'local-test');
    chat.bind('other-run', 'other');
    assert.equal(chat.profile.model, BUILTIN_CHAT_MODEL);
  } finally {
    server.closeAllConnections();
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
});

test('cancel, retry and switching characters discard late text and motion', async () => {
  let finish!: (r: ChatResult<CharacterReply>) => void;
  const cancelled: string[] = [];
  const api: CharacterChatAPI = {
    models: async () => ({ ok: true, value: [] }),
    reply: () =>
      new Promise((resolve) => {
        finish = resolve;
      }),
    cancel: (id) => cancelled.push(id),
  };
  const chat = new CharacterDialogue(api, { getItem: () => null, setItem: () => {} });
  chat.bind('one', 'first');
  chat.profile.model = 'local';
  chat.profile.port = 11434;
  const first = chat.say();
  finish({ ok: false, error: 'connection' });
  await first;
  assert.equal(chat.error, 'connection');
  assert.equal(chat.connected, false);
  const retry = chat.say();
  finish({ ok: true, value: { text: 'hello', gesture: 'tilt' } });
  await retry;
  chat.draft = '다시 보낼 내용';
  const pending = chat.say();
  chat.cancel();
  finish({ ok: false, error: 'cancelled' });
  await pending;
  assert.equal(chat.draft, '다시 보낼 내용');
  const late = chat.say();
  chat.bind('two', 'second');
  finish({ ok: true, value: { text: 'stale', gesture: 'tilt' } });
  await late;
  assert.equal(cancelled.length, 2);
  assert.deepEqual(chat.history, []);
  assert.equal(chat.motion(performance.now(), 'mouth'), undefined);
});

test('invalid replies, oversized responses and stopped runs do not produce a character line', async () => {
  let response = '{}';
  const server = createServer((_req, res) => res.end(response));
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  try {
    const model = new LocalCharacterModel((id) => (id === 'live'
      ? { name: 'character', source: 'parts', motion: [] } : null));
    const profile = {
      ...defaultChatProfile(),
      port: (server.address() as AddressInfo).port,
      model: 'local',
    };
    const reply = (id: string) => model.reply(id, randomUUID(), profile, [], null);
    assert.equal((await reply('stopped')).ok, false);
    assert.deepEqual(await reply('live'), { ok: false, error: 'response' });
    response = ' '.repeat(65537);
    assert.deepEqual(await reply('live'), { ok: false, error: 'response' });
  } finally {
    server.closeAllConnections();
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
});

test('short external context retires complete turns and preserves the current question and identity', async () => {
  const sizes: number[] = [];
  let tooSmall = false;
  const server = createServer(async (req, res) => {
    let raw = '';
    for await (const chunk of req) raw += chunk;
    const { messages } = JSON.parse(raw) as { messages: { role: string; content: string }[] };
    assert.match(messages[0]!.content, /하린/);
    assert.equal(messages.at(-1)!.content, '지금 질문');
    sizes.push(messages.length);
    if (messages.length > 4 || tooSmall) {
      res.writeHead(400).end(JSON.stringify({ error: { type: 'exceed_context_size_error' } }));
    } else {
      assert.deepEqual(messages.slice(1, -1).map(m => m.content), ['최근 질문', '최근 답']);
      res.end(JSON.stringify({ choices: [{ message: { content: '[still] 답변' } }] }));
    }
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  try {
    const model = new LocalCharacterModel(() => ({ name: '하린', source: 'parts', motion: [] }));
    const profile = { ...defaultChatProfile(), port: (server.address() as AddressInfo).port };
    const history = [
      { role: 'assistant', content: '인사' }, { role: 'user', content: '옛 질문' },
      { role: 'assistant', content: '옛 답' }, { role: 'user', content: '최근 질문' },
      { role: 'assistant', content: '최근 답' },
    ] as const;
    assert.ok((await model.reply('live', randomUUID(), profile, [...history], '지금 질문')).ok);
    assert.deepEqual(sizes, [8, 6, 4]);
    tooSmall = true;
    assert.deepEqual(await model.reply('live', randomUUID(), profile, [], '지금 질문'), { ok: false, error: 'context' });
  } finally {
    server.closeAllConnections();
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
});

test('legacy machine persona is offered for saving and a failed file save does not start a conversation', async () => {
  const values = new Map([['character-profile/A', JSON.stringify({ ...defaultChatProfile(), persona: '옛 말투' })]]);
  let replies = 0;
  const chat = new CharacterDialogue({
    models: async () => ({ ok: true, value: [] }), cancel() {},
    reply: async () => { replies++; return { ok: true, value: { text: '안녕', gesture: 'still' } }; },
  }, { getItem: key => values.get(key) ?? null, setItem: (key, value) => { values.set(key, value); } });
  chat.bind('first-run', 'A');
  assert.equal(chat.personaChanged, true);
  await chat.say(async () => false);
  assert.equal(chat.error, 'save');
  assert.equal(replies, 0);
  await chat.say(async (source, previous, value) => source === 'first-run' && previous === '' && value === '옛 말투');
  assert.equal(replies, 1);
  assert.equal(chat.personaChanged, false);
  assert.equal(JSON.parse(values.get('character-profile/A')!).persona, undefined);
  chat.bind('', '');
  chat.bind('new-run', 'A', '파일에 저장한 말투');
  assert.equal(chat.profile.persona, '파일에 저장한 말투');
});

test('applying the saved persona to a new render revision keeps its greeting in flight', async () => {
  let finish!: (value: ChatResult<CharacterReply>) => void;
  const chat = new CharacterDialogue({
    models: async () => ({ ok: true, value: [] }),
    reply: () => new Promise(resolve => { finish = resolve; }),
    cancel() { assert.fail('the character is still active'); },
  }, { getItem: () => null, setItem() {} });
  chat.bind('owner/session', 'character', '기존 설정');
  chat.profile.persona = '새 설정';
  const greeting = chat.say(async () => {
    chat.bind('owner/session', 'character', '새 설정');
    return true;
  });
  await Promise.resolve();
  chat.bind('owner/session', 'character', '새 설정');
  finish({ ok: true, value: { text: '반가워요', gesture: 'still' } });
  await greeting;
  assert.equal(chat.connected, true);
  chat.bind('owner/session', 'character', '다른 설정');
  assert.equal(chat.connected, false);
  assert.equal(chat.profile.persona, '다른 설정');
});
