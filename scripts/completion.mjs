// One entry point for the remaining 26–31 work. Local files only; never publishes.
import {
  createReadStream,
  existsSync,
  readFileSync,
  writeFileSync,
  mkdirSync,
  readdirSync,
  realpathSync,
  statSync,
  statfsSync,
  copyFileSync,
} from 'node:fs';
import { resolve, join, relative, isAbsolute, dirname } from 'node:path';
import { createHash } from 'node:crypto';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import {
  characterTasks,
  privacyCheck,
  evaluateReceipt,
  evaluateStudy,
  assessTasks,
  emptyMeasurements,
} from '../tools/completion-controls.mjs';
import { packageReceipts } from '../tools/candidate-receipts.mjs';
import { compileProbe } from '../tools/completion-native.mjs';
import { createTempArea } from '../tools/temp-area.cjs';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
process.chdir(root);
const read = (p) => JSON.parse(readFileSync(p, 'utf8'));
const need = (v, code) => {
  if (!v) throw Error(code);
};
const hash = async (p) => {
  const h = createHash('sha256');
  for await (const chunk of createReadStream(p)) h.update(chunk);
  return h.digest('hex');
};
const within = (parent, path) => {
  const r = relative(parent, path);
  return !!r && !isAbsolute(r) && !r.split(/[\\/]/).includes('..');
};
const fresh = (p) => {
  need(within(root, p) && !existsSync(p), 'E_COMPLETION_OUTPUT');
  mkdirSync(p, { recursive: true });
  return p;
};
const save = (p, v) => writeFileSync(p, JSON.stringify(v, null, 2) + '\n', { flag: 'wx' });
const zip = resolve(
  'out/make/zip/win32/x64/2DSketcher-win32-x64-' + read('package.json').version + '.zip',
);
async function candidate() {
  need(existsSync(zip), 'E_COMPLETION_PACKAGE_MISSING');
  const c = { version: read('package.json').version, sha256: await hash(zip) };
  need(packageReceipts().get(c.version) === c.sha256, 'E_COMPLETION_PACKAGE_STALE');
  return c;
}
const routeInstructions = {
  physical2d: '실제 사람·웹캠/마이크 각 2종, 권한/점유·복수 얼굴·소음·물리 손실/복귀를 관찰한다.',
  integration: '초기 AC 15개·FT 21개와 원화/추적 결함을 수정 후 해당 경로로 재검증한다.',
  endurance: '각 제작 경로 2시간, 실제 장치·OBS x264 녹화와 1초 자원/프레임 표본을 수집한다.',
  cycles: '실제 장치·프로젝트 전환과 프로세스 트리/GPU/비정상 종료 임시 파일 누적을 검사한다.',
  latency:
    '카메라 프레임 ID→OBS draw ACK와 120FPS 이상 독립 물리 계측을 각각 90사건 이상 수집한다.',
  load: '지원 입력 30개×3회와 최대 입력·실제 장치/편집 동시 부하·품질 복원을 검사한다.',
  risk: '현재 후보의 데이터/개인정보/외부/성능 미해결 위험이 0인지 검토한다.',
  usability:
    '관찰 화면으로 실제 초보자 30명·경로별 첫 사용 10명, 7/14일 창과 실패/도움을 함께 기록한다.',
  guidance: '관찰된 막힘→변경 빌드→같은 과제의 새 직접 관찰을 연결한다.',
  cleanWindows:
    '시험 키트를 새 Windows에서 실행하고 별도 OS 준비 증거와 업데이트·프로젝트 보존 관찰을 연결한다.',
  trial: '실제 제한 시험 수신·동의한 피드백을 환경/설치/첫 제작·AI 대화/외부별로 분류한다.',
  fixes: '실제 시험 결함을 재현·수정하고 영향받은 제작 경로와 외부 대상을 재검증한다.',
  release:
    '기존 release-controls의 모든 AC/M0/PERF/RUN/ART/OUT/UX/권리/서명 게이트를 같은 후보에 연결한다.',
  candidate: '전체 포터블 회귀·인벤토리·세 경로 저장·재열기·AI 대화·공식 외부 구동·실제 서명을 재검증한다.',
  distribution: '승인된 후보의 실제 다운로드/설치/서명과 공개 안내·지원 경로를 확인한다.',
  feedback: '실제 배포 이후 동의한 오류/환경/초보자 막힘과 실패 사례를 수집한다.',
  update: '실제 배포 후 우선 결함을 수정하고 회귀/복구/안내를 갖춘 업데이트 제공을 확인한다.',
  threeD:
    '얼굴·눈·입·몸통·양팔을 각각 관찰하고 원화 부위 준비·반대 부위 격리·실제 OBS와 손실 복귀를 확인한다.',
};
async function plan(out, c) {
  const text = readFileSync('docs/Todo', 'utf8');
  const open = [...text.matchAll(/^- \[ \] (T-\d+)\b/gm)].map((m) => m[1]);
  const rows = characterTasks.map((t) => ({
    ...t,
    todoOpen: open.includes(t.id),
    instructions: routeInstructions[t.kind],
    template: 'templates/' + (t.kind === 'usability' ? 'study' : t.id) + '.json',
  }));
  save(join(out, 'plan.json'), {
    format: '2dsketcher-completion-plan/1',
    candidate: c,
    tasks: rows,
    taskCount: rows.length,
    openTaskCount: rows.filter((t) => t.todoOpen).length,
    automaticPublication: false,
    automaticTodoChanges: false,
    m0: 'HOLD',
    release: 'HOLD',
  });
  mkdirSync(join(out, 'templates'));
  for (const t of rows.filter((t) => t.kind !== 'usability'))
    save(join(out, 'templates', t.id + '.json'), {
      format: '2dsketcher-completion/1',
      candidate: c,
      taskId: t.id,
      kind: t.kind,
      origin: null,
      collectedAt: null,
      review: { verdict: null, role: null },
      artifacts: [],
      measurements: emptyMeasurements(t.kind),
    });
  save(join(out, 'templates', 'study.json'), {
    format: '2dsketcher-study-index/1',
    candidate: c,
    records: [],
    observationComplete: false,
  });
}
async function kit(out, c) {
  const disk = statfsSync(out);
  need(disk.bavail * disk.bsize >= statSync(zip).size * 2 + 2 * 1024 ** 3, 'E_COMPLETION_SPACE');
  await plan(out, c);
  copyFileSync(zip, join(out, 'candidate.zip'));
  const compare = new Intl.Collator('en', { numeric: true });
  const receipts = packageReceipts();
  const versions = new Set([...receipts.keys(), '0.22.0']);
  let previous = null;
  for (const version of [...versions].sort(compare.compare).reverse()) {
    if (!/^\d+\.\d+\.\d+$/.test(version) || compare.compare(version, c.version) >= 0) continue;
    const old = join(dirname(zip), '2DSketcher-win32-x64-' + version + '.zip');
    const digest =
      version === '0.22.0'
        ? read('evidence/phase29/run-05/review.json').zip.sha256
        : receipts.get(version);
    if (!existsSync(old) || !digest) continue;
    previous = { version, sha256: await hash(old) };
    need(previous.sha256 === digest, 'E_COMPLETION_PREVIOUS_HASH');
    copyFileSync(old, join(out, 'previous.zip'));
    break;
  }
  const html = readFileSync('tools/completion-console.html', 'utf8').replace(
    '__CANDIDATE__',
    JSON.stringify(c),
  );
  writeFileSync(join(out, 'Observation.html'), html, { flag: 'wx' });
  const native = createTempArea('completion-native');
  try {
    copyFileSync(compileProbe(native.path()), join(out, 'Run-CleanWindows.exe'));
  } finally {
    native.dispose();
  }
  writeFileSync(
    join(out, 'Run-CleanWindows.cmd'),
    '@echo off\r\n"%~dp0Run-CleanWindows.exe" %*\r\n',
    { flag: 'wx' },
  );
  for (const name of ['29-observation-protocol.md', '05-release-gates.md'])
    copyFileSync(join('docs/planning', name), join(out, name));
  const instructions = `# 캐릭터 제작 검증 키트

후보 ${c.version} · SHA-256 ${c.sha256}

1. Observation.html에서 익명 참여자의 첫 경로, 첫 움직임, 저장·재열기, 저장한 캐릭터와의 첫 대화를 기록합니다. 막힘·도움·중단도 기록하고 7일·14일 관찰창을 지킵니다.
2. 독립된 시험용 Windows에서 Run-CleanWindows.cmd를 실행합니다. 세 제작 경로와 내장 AI 대화, 이전 버전 프로젝트의 업데이트·복귀를 검사합니다. 로컬 원화 생성도 검사하려면 고정된 v1-5-pruned-emaonly.safetensors를 키트 폴더에 놓거나 --artwork-weights 옵션에 파일 경로를 지정합니다.
3. OS를 새로 준비한 기록, OS 빌드와 그래픽 드라이버를 실행 결과와 연결합니다. probe 결과의 updateVerified는 실제 사본 편집·재열기와 원본 보존 결과입니다. 독립 OS 확인은 별도로 기록합니다.
4. 26~31단계에서 남은 측정은 plan.json과 templates 폴더를 사용합니다. 개인 경로와 원시 영상·음성을 제외한 결과 파일을 evidence 아래에 보관하고 tools/complete.cmd review 명령에 결과 폴더를 전달합니다.
`;
  writeFileSync(join(out, 'README.md'), instructions, { flag: 'wx' });
  const files = [];
  for (const name of readdirSync(out).filter((n) => statSync(join(out, n)).isFile()))
    files.push({ name, sha256: await hash(join(out, name)) });
  save(join(out, 'kit-manifest.json'), {
    format: '2dsketcher-completion-kit/1',
    candidate: c,
    previous,
    files,
    published: false,
    signed: false,
  });
}
async function review(input, out, c) {
  const base = realpathSync(resolve(input));
  need(within(root, base) && !within(out, base), 'E_COMPLETION_INPUT');
  const reports = [],
    studies = [],
    invalid = [],
    sources = [];
  const files = [];
  const walk = (dir) => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      need(!e.isSymbolicLink(), 'E_COMPLETION_LINK');
      const p = join(dir, e.name);
      if (e.isDirectory()) walk(p);
      else if (e.name.endsWith('.json')) files.push(p);
      need(files.length <= 500, 'E_COMPLETION_FILES');
    }
  };
  walk(base);
  for (const p of files) {
    try {
      need(statSync(p).size <= 2 * 1024 * 1024, 'E_COMPLETION_SIZE');
      const r = read(p);
      if (r.format !== '2dsketcher-completion/1') continue;
      const source = {
        id: 'record-' + String(files.indexOf(p) + 1).padStart(3, '0'),
        sha256: await hash(p),
      };
      if (r.kind === 'novice-session') {
        studies.push(r);
        sources.push(source);
        continue;
      }
      const evaluated = evaluateReceipt(r, c);
      for (const a of r.artifacts) {
        const ap = realpathSync(resolve(a.path));
        need(within(resolve('evidence'), ap), 'E_COMPLETION_ARTIFACT_ROOT');
        need((await hash(ap)) === a.sha256, 'E_COMPLETION_ARTIFACT_HASH');
        if (ap.endsWith('.json')) {
          need(statSync(ap).size <= 8 * 1024 * 1024, 'E_COMPLETION_SIZE');
          privacyCheck(read(ap));
        }
      }
      evaluated.artifactHashesVerified = true;
      reports.push(evaluated);
      sources.push(source);
    } catch (e) {
      invalid.push({
        file: 'record-' + String(files.indexOf(p) + 1).padStart(3, '0'),
        code: /^E_[A-Z_]+$/.test(e.message) ? e.message : 'E_COMPLETION_INVALID',
      });
    }
  }
  let study = { passed: false, participants: 0 };
  try {
    study = evaluateStudy(studies, c);
  } catch (e) {
    invalid.push({
      file: 'study',
      code: /^E_[A-Z_]+$/.test(e.message) ? e.message : 'E_COMPLETION_STUDY',
    });
  }
  // Conflicting receipts cannot turn a failure into a pass by adding a later success.
  const conflicted = new Set(reports.filter((r) => !r.passed).map((r) => r.taskId));
  const accepted = reports.filter((r) => !conflicted.has(r.taskId));
  const tasks = assessTasks(accepted, study),
    allPassed = !invalid.length && tasks.every((t) => t.status === 'PASS');
  save(join(out, 'review.json'), {
    candidate: c,
    tasks,
    study,
    invalid,
    sources,
    allCharacterTasksPassed: allPassed,
    operatorAttestationsRequireRealObservation: true,
    automaticTodoChanges: false,
    published: false,
  });
  console.log(
    'Completion review: ' +
      tasks.filter((t) => t.status === 'PASS').length +
      '/' + tasks.length + ' PASS; invalid records ' +
      invalid.length,
  );
  if (!allPassed) process.exitCode = 2;
}
async function local(out) {
  const disk = statfsSync(out);
  need(disk.bavail * disk.bsize >= 2 * 1024 ** 3, 'E_COMPLETION_SPACE');
  const specs = [
    [
      'required',
      process.env.ComSpec ?? 'C:\\Windows\\System32\\cmd.exe',
      ['/d', '/c', 'tools\\dev.cmd run check'],
    ],
    ['completion-console', process.execPath, ['scripts/completion-console-check.mjs']],
  ];
  const results = [];
  for (const [id, cmd, args] of specs) {
    const log = join(out, id + '.log');
    const { openSync, closeSync } = await import('node:fs');
    const fd = openSync(log, 'wx');
    try {
      const code = await new Promise((yes, no) => {
        const child = spawn(cmd, args, {
          cwd: root,
          env: process.env,
          windowsHide: true,
          stdio: ['ignore', fd, fd],
        });
        child.once('error', no);
        child.once('exit', yes);
      });
      results.push({ id, exitCode: code, passed: code === 0 });
      if (code !== 0) break;
    } finally {
      closeSync(fd);
    }
  }
  save(join(out, 'local.json'), {
    stages: results,
    passed: results.length === specs.length && results.every((r) => r.passed),
    humanObservation: false,
    cleanWindows: false,
    published: false,
  });
  need(results.length === specs.length && results.every((r) => r.passed), 'E_COMPLETION_LOCAL');
}
try {
  const action = process.argv[2] ?? 'plan';
  need(['plan', 'kit', 'review', 'local'].includes(action), 'E_COMPLETION_COMMAND');
  const c = await candidate();
  const stamp = new Date().toISOString().replaceAll(/[:.]/g, '-');
  const output = resolve(
    action === 'kit'
      ? '.local/completion26-31/kit-' + stamp
      : action === 'local'
        ? '.local/completion26-31/check-' + stamp
        : 'evidence/completion26-31/' + action + '-' + stamp,
  );
  fresh(output);
  if (action === 'review') {
    need(process.argv[3], 'E_COMPLETION_INPUT');
    await review(process.argv[3], output, c);
  } else if (action === 'local') await local(output);
  else if (action === 'kit') await kit(output, c);
  else await plan(output, c);
  console.log('Completion ' + action + ' ready: ' + relative(root, output).replaceAll('\\', '/'));
} catch (error) {
  console.error(/^E_[A-Z_]+$/.test(error.message) ? error.message : 'E_COMPLETION_FAILED');
  process.exitCode = 1;
}
