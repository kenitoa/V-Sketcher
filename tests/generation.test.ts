import test from 'node:test';
import assert from 'node:assert/strict';
import { describe, EXAMPLE } from '../packages/generation';
test('Korean descriptions bind colors to the requested part and reject conflicting or unsupported clauses', () => {
  assert.match(describe(EXAMPLE), /a blue jacket, short black hair, brown eyes, glasses/);
  assert.equal(describe('검정 짧은 머리와 갈색 눈, 안경을 쓴 파랑 재킷'), describe(EXAMPLE));
  for (const input of ['', ' '.repeat(201), '\n', true])
    assert.throws(() => describe(input), /E_GEN_PROMPT/);
  assert.throws(() => describe('긴 머리, 짧은 머리'), /E_GEN_CONFLICT/);
  assert.throws(() => describe('갈색 눈, 두 명'), /E_GEN_UNSUPPORTED/);
  assert.throws(() => describe('파란 재킷, 빨간 재킷'), /E_GEN_CONFLICT/);
  assert.match(
    describe('셀 채색, 정면에 가까운 상반신 캐릭터 한 명, 짧은 갈색 머리, 둥글게 부푼 곱슬머리'),
    /short brown hair, voluminous curly hair/,
  );
});
