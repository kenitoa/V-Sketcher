import { useEffect, useRef, useState } from 'react';
import {
  externalProfile,
  type ExternalCheck,
  type ExternalReceipt,
} from '../../../packages/derived-3d/export-profile';
type Confirmation = ExternalReceipt & { confirmedAt: string };
const messages: Record<string, string> = {
  E_3D_STALE: '저장본이 바뀌었습니다. 최신 리비전으로 다시 검사하세요.',
  E_3D_READY: '형상과 움직임 기준점을 확인하고 다시 검사하세요.',
  E_3D_CANCEL: '내보내기를 취소했습니다.',
  E_3D_MISMATCH: '선택한 파일이 현재 저장본의 GLB와 다릅니다. 최신 파일을 Blender에서 확인하세요.',
  E_3D_CONFLICT: '저장 중 대상 파일이 변경되었습니다. 다른 이름으로 저장하거나 다시 시도하세요.',
  E_3D_TARGET: '로컬 폴더의 일반 .glb 파일을 선택하세요.',
  E_SAVE_BUSY: '다른 저장이 진행 중입니다. 잠시 후 다시 시도하세요.',
  E_3D_RESOURCE: '원화 파일이 손상되었습니다. 정상 저장본을 다시 여세요.',
};
export function DerivedExportPanel({
  id,
  revision,
  repair,
  check,
  setCheck,
}: {
  id: string;
  revision: number;
  repair: () => void;
  check: ExternalCheck | null;
  setCheck: (value: ExternalCheck | null) => void;
}) {
  const api = window.studio.derived;
  const [receipt, setReceipt] = useState<ExternalReceipt | null>(null);
  const [confirmed, setConfirmed] = useState<Confirmation | null>(null),
    [observed, setObserved] = useState(false);
  const [busy, setBusy] = useState(''),
    [message, setMessage] = useState('');
  const job = useRef(''),
    alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      if (job.current) void api.cancelGlb(job.current);
    };
  }, [api]);
  useEffect(() => {
    setObserved(false);
    setMessage('');
  }, [revision]);
  const fresh = check?.revision === revision;
  async function perform(action: 'check' | 'save' | 'confirm') {
    if (busy) return;
    setBusy(action);
    setMessage('');
    try {
      if (action === 'check') {
        const r = await api.externalCheck(id, revision);
        if (!r.ok) throw Error(r.code);
        if (alive.current) {
          setCheck(r.value);
          setConfirmed(r.value.confirmation);
        }
      } else if (action === 'save') {
        job.current = crypto.randomUUID();
        const r = await api.exportGlb(id, revision, job.current);
        if (!r.ok) throw Error(r.code);
        if (alive.current) {
          if (r.value) setReceipt(r.value);
          setMessage(
            r.value
              ? 'GLB를 저장했습니다. Blender에서 파일 → 가져오기 → glTF 2.0을 선택하세요.'
              : '저장을 취소했습니다.',
          );
        }
      } else {
        const r = await api.confirmGlb(id, revision);
        if (!r.ok) throw Error(r.code);
        if (alive.current && r.value) {
          setConfirmed(r.value);
          setObserved(false);
        }
      }
    } catch (e) {
      if (alive.current) {
        setMessage(
          messages[e instanceof Error ? e.message : ''] ??
            '작업을 마치지 못했습니다. 원화·저장 위치와 여유 공간을 확인하세요.',
        );
        if (action === 'check') setCheck(null);
      }
    } finally {
      job.current = '';
      if (alive.current) setBusy('');
    }
  }
  return (
    <section data-external-glb>
      <h3>외부 3D 내보내기</h3>
      <p>
        {externalProfile} · 형상·원화·측후면 재질, 몸통·목 뼈, 눈·입 셰이프 키와 표정 애니메이션을
        한 파일에 저장합니다. 카메라·마이크 연결과 전신 추적은 포함되지 않습니다.
      </p>
      <p>원화의 이용 조건을 확인하세요. 기본 원화는 로컬 개발·시험용입니다.</p>
      <button disabled={!!busy} onClick={() => void perform('check')}>
        GLB 호환성 검사
      </button>
      {check && (
        <>
          <strong data-glb-status>
            {!fresh
              ? '오래된 검사'
              : check.blocks.length
                ? '차단'
                : check.warnings.length
                  ? '경고'
                  : '통과'}{' '}
            · r{check.revision}
          </strong>
          {fresh && [...check.blocks, ...check.warnings].map((m) => <p key={m}>{m}</p>)}
          {fresh && check.blocks.length + check.warnings.length > 0 && (
            <button disabled={!!busy} onClick={repair}>
              형상·움직임 수정으로 이동
            </button>
          )}
        </>
      )}
      <button
        disabled={!!busy || !fresh || !!check?.blocks.length}
        onClick={() => void perform('save')}
      >
        외부 GLB 저장
      </button>
      {busy === 'save' && (
        <button onClick={() => void api.cancelGlb(job.current)}>GLB 저장 취소</button>
      )}
      {receipt && (
        <p>
          저장한 GLB · r{receipt.revision} · SHA-256 {receipt.sha256.slice(0, 12)}
        </p>
      )}
      {fresh && !check.blocks.length && (
        <>
          <label>
            <input
              type="checkbox"
              checked={observed}
              onChange={(e) => setObserved(e.target.checked)}
            />
            Blender에서 파일을 열어 외형·표정·고개 동작을 확인했습니다.
          </label>
          <button disabled={!!busy || !observed} onClick={() => void perform('confirm')}>
            확인한 GLB 대조·기록
          </button>
        </>
      )}
      {confirmed && (
        <p>
          사용자 확인 · {confirmed.profile} · r{confirmed.revision} ·{' '}
          {confirmed.revision === revision ? '현재 저장본' : '이전 저장본'} · SHA-256{' '}
          {confirmed.sha256.slice(0, 12)}
        </p>
      )}
      {message && <p role="status">{message}</p>}
    </section>
  );
}
