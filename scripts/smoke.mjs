import { mkdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { run, root, electronPath } from './common.mjs';
const trackingOnly = process.argv.includes('--tracking-only');
const target = resolve(root, trackingOnly ? '.local/smoke/tracking' : '.local/smoke/development');
mkdirSync(target, { recursive: true });
const report = resolve(target, 'report.json');
const startedAt = Date.now();
try {
  run(
    electronPath(),
    [
      '.',
      ...(trackingOnly ? ['--tracking-only=true'] : []),
      `--runtime-changes-screenshot=${resolve(target, 'runtime-changes.png')}`,
      `--execution-screenshot=${resolve(target, 'execution.png')}`,
      `--input-recovery-screenshot=${resolve(target, 'input-recovery.png')}`,
      `--tracking-screenshot=${resolve(target, 'tracking.png')}`,
      `--expression-screenshot=${resolve(target, 'expressions.png')}`,
      `--expression-extremes=${resolve(target, 'expression-extremes.png')}`,
      `--detail-screenshot=${resolve(target, 'detail.png')}`,
      `--detail-extremes=${resolve(target, 'detail-extremes.png')}`,
      `--split-screenshot=${resolve(target, 'split.png')}`,
      `--split-extremes=${resolve(target, 'split-extremes.png')}`,
      `--correction-screenshot=${resolve(target, 'correction.png')}`,
      `--correction-extremes=${resolve(target, 'correction-extremes.png')}`,
      `--structure-screenshot=${resolve(target, 'structure.png')}`,
      `--structure-extremes=${resolve(target, 'structure-extremes.png')}`,
      `--profile-dir=${resolve(target, 'profile-' + Date.now())}`,
      `--self-check-report=${report}`,
      `--screenshot=${resolve(target, 'studio.png')}`,
      `--project-screenshot=${resolve(target, 'project.png')}`,
      `--editor-screenshot=${resolve(target, 'editor.png')}`,
      `--parts-screenshot=${resolve(target, 'parts.png')}`,
      `--parts-extremes=${resolve(target, 'parts-extremes.png')}`,
      `--parts-contact=${resolve(target, 'parts-contact.png')}`,
      `--input-screenshot=${resolve(target, 'input.png')}`,
      `--motion-screenshot=${resolve(target, 'motion.png')}`,
      `--workflow-screenshot=${resolve(target, 'workflow.png')}`,
    ],
    { timeout: trackingOnly ? 600000 : 1800000 },
  );
} catch (error) {
  if (existsSync(report) && statSync(report).mtimeMs >= startedAt) {
    const { passed, stage, code, detail, diagnostic } = JSON.parse(readFileSync(report, 'utf8'));
    const safe = (value) =>
      typeof value === 'string' && /^[A-Za-z0-9_-]{1,80}$/.test(value) ? value : undefined;
    const count = (value) => Number.isSafeInteger(value) && value >= 0 && value <= 100000 ? value : undefined;
    const tracking = diagnostic?.trackingStage === 'calibration' && Array.isArray(diagnostic.attempts)
      ? {
          route: safe(diagnostic.route),
          mode: safe(diagnostic.mode),
          attempts: diagnostic.attempts.slice(0, 6).map((attempt) => ({
            frames: count(attempt?.frames),
            maxSamples: count(attempt?.maxSamples),
            exit: safe(attempt?.exit),
            reason: safe(attempt?.reason),
            timing: {
              count: count(attempt?.timing?.count),
              frameWaitMs: count(attempt?.timing?.frameWaitMs),
              jpegMs: count(attempt?.timing?.jpegMs),
              ipcMs: count(attempt?.timing?.ipcMs),
              inferenceMs: count(attempt?.timing?.inferenceMs),
            },
          })),
        }
      : diagnostic && {
          route: safe(diagnostic.route),
          step: safe(
            typeof diagnostic.trackingStage === 'string'
              ? diagnostic.trackingStage.match(/^\[(data-camera-[a-z-]+)/)?.[1] ??
                  diagnostic.trackingStage
              : undefined,
          ),
          state: safe(diagnostic.state),
          error: safe(diagnostic.error),
          target: safe(diagnostic.target),
          calibration: safe(diagnostic.calibration),
          faces: count(diagnostic.faces),
          frames: count(diagnostic.frames),
          samples: count(diagnostic.samples),
        };
    console.error(
      'Electron self-check result:',
      JSON.stringify({ passed: passed === true, stage: safe(stage), code: safe(code), detail: safe(detail), tracking }),
    );
  } else {
    console.error('Electron exited before writing a fresh self-check report.');
  }
  throw error;
}
if (!existsSync(report)) throw new Error('Self-check report missing');
const data = JSON.parse(readFileSync(report, 'utf8'));
if (!data.passed) throw new Error(JSON.stringify(data));
console.log(JSON.stringify(data, null, 2));
