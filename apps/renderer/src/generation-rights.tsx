import { useState } from 'react';
import type { GenerationReceipt, RightsEntry } from '../../../packages/generation';

const labels: Record<string, string> = {
  E_OPT_IN: '동의와 사용 기한을 확인하세요.',
  E_EXPIRED: '오늘 이후의 기한을 선택하세요.',
  E_PROOF: '16 MiB 이하의 권한 증빙 파일을 선택하세요.',
  E_EXISTING_RECEIPT: '이 원화에 다른 동의 또는 철회 기록이 있습니다.',
  E_ORIGINAL_RIGHTS_LEDGER_REQUIRED: '기존 권한 원장을 복구해야 합니다.',
  E_RIGHTS_CANCELLED: '증빙 선택을 취소했습니다.',
  E_GEN_BUSY: '진행 중인 요청이 끝나면 다시 시도하세요.',
  E_RIGHTS_ENV: '제품용 Python 환경을 확인하세요.',
  E_GEN_STALE: '채택 원화가 변경됐습니다.',
};
export function GenerationRights({
  projectId,
  source,
}: {
  projectId: string;
  source: GenerationReceipt | undefined;
}) {
  const [page, setPage] = useState(0),
    [more, setMore] = useState(false);
  const [agree, setAgree] = useState(false),
    [expires, setExpires] = useState(''),
    [pending, setPending] = useState(false),
    [entries, setEntries] = useState<RightsEntry[]>([]),
    [error, setError] = useState(''),
    [opened, setOpened] = useState(false);
  async function request(action: 'list' | 'grant' | 'withdraw', args?: object, offset = page) {
    if (pending) return;
    setPending(true);
    setError('');
    try {
      const result = await window.studio.generation.rights(action, { ...args, offset });
      if (result.error) setError(labels[result.error] ?? '권한 원장 처리에 실패했습니다.');
      else {
        setEntries(result.entries);
        setMore(!!result.hasMore);
        setPage(offset);
        setAgree(false);
      }
    } catch {
      setError('권한 원장을 열지 못했습니다.');
    } finally {
      setPending(false);
    }
  }
  return (
    <details
      onToggle={(e) => {
        if (e.currentTarget.open && !opened) {
          setOpened(true);
          void request('list');
        }
      }}
    >
      <summary>학습 자료 제공·철회</summary>
      <p>
        이 PC의 별도 학습 저장소를 사용합니다. 제공할 때만 채택 PNG와 입력 설명을 복사합니다. 권한
        증빙은 해시만 기록합니다.
      </p>
      {source && (
        <fieldset disabled={pending}>
          <legend>채택한 원화 한 장 · 로컬 학습 용도</legend>
          <p>
            {source.prompt} · 시드 {source.seed} · 원화 {source.pngSha.slice(0, 12)}
          </p>
          <label>
            사용 기한{' '}
            <input
              type="date"
              value={expires}
              min={new Date().toISOString().slice(0, 10)}
              onChange={(e) => setExpires(e.target.value)}
            />
          </label>
          <label>
            <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />{' '}
            이 원화와 설명을 지정 기한까지 학습용으로 제공할 권한이 있으며 이에 동의합니다.
          </label>
          <button
            disabled={!expires || !agree}
            onClick={() =>
              void request(
                'grant',
                { projectId, candidateId: source.candidateId, agree, expires },
                0,
              )
            }
          >
            증빙 선택 후 등록
          </button>
        </fieldset>
      )}
      {opened && (
        <button disabled={pending} onClick={() => void request('list')}>
          영수증 새로고침
        </button>
      )}
      {error && <p role="alert">{error}</p>}
      {!pending && !error && opened && !entries.length && <p>등록된 영수증이 없습니다.</p>}
      {entries.map((entry) => (
        <p key={entry.receipt}>
          원화 {entry.sha.slice(0, 12)} · {entry.expires}까지 · 영수증 {entry.receipt} ·{' '}
          {entry.status === 'active' ? '동의 중' : entry.status === 'expired' ? '만료' : '철회됨'}{' '}
          {entry.status === 'active' && (
            <button
              disabled={pending}
              onClick={() => void request('withdraw', { receipt: entry.receipt })}
            >
              철회하고 학습 사본 삭제
            </button>
          )}
        </p>
      ))}
      {page > 0 && (
        <button disabled={pending} onClick={() => void request('list', {}, page - 25)}>
          이전 영수증
        </button>
      )}
      {more && (
        <button disabled={pending} onClick={() => void request('list', {}, page + 25)}>
          다음 영수증
        </button>
      )}
    </details>
  );
}
