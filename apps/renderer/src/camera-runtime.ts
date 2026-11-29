import type { Project } from '../../../packages/project-model';
import type { MotionPlayer } from '../../../packages/motion';
import {
  TargetLock,
  NeutralCalibration,
  TrackingMapper,
  assertDetection,
  cameraError,
  type Detection,
  type Calibration,
  type Box,
  type Face,
} from '../../../packages/tracking';
type CameraSink = Pick<MotionPlayer, 'cameraLive' | 'synthetic' | 'feedCamera'> & {
  controls: Pick<MotionPlayer['controls'], 'clearInput' | 'recoveryEnabled'>;
};
function encodeTrackingFrame(canvas: HTMLCanvasElement): Uint8Array {
  // Tracking needs a fresh frame. Chromium can defer toBlob JPEG work until renderer idle.
  // Capture is already bounded to 640 × 480, so encode the same frame synchronously.
  const prefix = 'data:image/jpeg;base64,';
  const maxBytes = 220 * 1024;
  const url = canvas.toDataURL('image/jpeg', 0.65);
  if (!url.startsWith(prefix) || url.length > prefix.length + Math.ceil(maxBytes / 3) * 4)
    throw new Error('E_TRACKING_RESULT');
  const raw = atob(url.slice(prefix.length));
  if (raw.length > maxBytes || !raw.startsWith('\xff\xd8\xff')) throw new Error('E_TRACKING_RESULT');
  const bytes = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
  return bytes;
}
export type FrameTiming = {
  frameWaitMs: number;
  jpegMs: number;
  ipcMs: number;
  inferenceMs: number;
};
export class CameraRuntime<T extends CameraSink = MotionPlayer> {
  owner: string | null = null;
  private closing: Promise<unknown> = Promise.resolve();
  private listeners = new Set<() => void>();
  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }
  private notify(): void {
    queueMicrotask(() => this.listeners.forEach((fn) => fn()));
  }
  readonly previewCanvas = document.createElement('canvas');
  readonly video = document.createElement('video');
  readonly target = new TargetLock();
  readonly calibration = new NeutralCalibration();
  private mapper = new TrackingMapper();
  state: 'idle' | 'connecting' | 'open' | 'failed' = 'idle';
  errorCode: string | null = null;
  workerStartReason = 'none';
  result: Detection | null = null;
  selected: Face | null = null;
  profile: Calibration | null = null;
  profileKey = '';
  frames = 0;
  stale = 0;
  lastFrame = 0;
  resolution = '';
  deviceId = '';
  sourceLabel = '';
  mirror = true;
  showPreview = false;
  reviewPrompt = '';
  reviewCanStart = false;
  reviewStartRequested = false;
  private generation = 0;
  private stream: MediaStream | null = null;
  private frameCallback: number | null = null;
  private readTimer: ReturnType<typeof setTimeout> | null = null;
  private sequence = 0;
  frameTimingObserver: ((timing: FrameTiming) => void) | null = null;
  private project: Project | null = null;
  private settingsKey = '';
  constructor(
    readonly player: T,
    private readonly mapShell?: (
      mapper: TrackingMapper,
      face: Face,
      profile: Calibration | null,
      time: number,
    ) => Map<string, number>,
  ) {
    this.video.muted = true;
    this.video.playsInline = true;
    this.video.autoplay = true;
  }
  setProject(p: Project | null, generation: string): void {
    const key = JSON.stringify(p?.tracking ?? null);
    if (this.project?.projectId !== p?.projectId || this.session !== generation) {
      this.stop();
      this.session = generation;
    }
    if (this.settingsKey !== key) {
      this.mapper.reset();
      this.settingsKey = key;
    }
    this.project = p;
  }
  private session = '';
  private mappingSince = 0;
  adoptProject(p: Project, session: string, restart = false): void {
    const key = JSON.stringify(p.tracking ?? null);
    if (restart || key !== this.settingsKey) {
      this.mapper.reset();
      this.player.controls.clearInput('camera');
      this.calibration.cancel();
    }
    if (restart) {
      this.mappingSince = performance.now();
      this.target.reset();
      this.selected = null;
    }
    this.project = p;
    this.session = session;
    this.settingsKey = key;
  }
  resources(): { liveTracks: number; state: string } {
    return {
      liveTracks: this.stream?.getTracks().filter((t) => t.readyState === 'live').length ?? 0,
      state: this.state,
    };
  }
  stopped(): Promise<unknown> {
    return this.closing;
  }
  async devices(): Promise<MediaDeviceInfo[]> {
    try {
      return (await navigator.mediaDevices.enumerateDevices()).filter(
        (d) => d.kind === 'videoinput',
      );
    } catch {
      this.errorCode = 'E_CAMERA_PERMISSION';
      return [];
    }
  }
  async start(deviceId: string): Promise<void> {
    this.stop();
    const generation = ++this.generation;
    this.state = 'connecting';
    this.errorCode = null;
    this.notify();
    this.frames = 0;
    this.stale = 0;
    this.result = null;
    this.selected = null;
    this.target.reset();
    this.mapper.reset();
    this.profile = null;
    this.profileKey = '';
    let stream: MediaStream | null = null;
    try {
      await this.closing;
      if (generation !== this.generation) return;
      const ready = await window.studio.tracking.begin(this.owner);
      if (generation !== this.generation) return;
      this.workerStartReason = ready.reason ?? 'none';
      if (!ready.ok) throw new Error(ready.errorCode ?? 'E_TRACKING_WORKER');
      stream = await navigator.mediaDevices.getUserMedia({
        video: {
          ...(deviceId ? { deviceId: { exact: deviceId } } : {}),
          width: { ideal: 640 },
          height: { ideal: 480 },
          frameRate: { ideal: 20, max: 30 },
        },
        audio: false,
      });
      if (generation !== this.generation) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      this.stream = stream;
      this.video.srcObject = stream;
      await this.video.play();
      if (generation !== this.generation) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      const track = stream.getVideoTracks()[0]!;
      const s = track.getSettings();
      this.deviceId = s.deviceId ?? deviceId;
      this.sourceLabel = track.label;
      this.resolution = `${s.width ?? this.video.videoWidth}×${s.height ?? this.video.videoHeight}`;
      const data = new TextEncoder().encode(
        'tracking-1|' + (s.deviceId ?? deviceId) + '|' + this.resolution,
      );
      const profileKey = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', data)))
        .map((v) => v.toString(16).padStart(2, '0'))
        .join('');
      if (generation !== this.generation) return;
      const profiles = await window.studio.tracking.profiles();
      if (generation !== this.generation) return;
      this.profileKey = profileKey;
      if (!profiles.ok) this.errorCode = 'E_TRACKING_CALIBRATION';
      this.profile = profiles.profiles.find((p) => p.profileKey === profileKey) ?? null;
      track.onended = () => {
        if (generation === this.generation) this.fail('E_CAMERA_READ');
      };
      this.state = 'open';
      this.player.controls.recoveryEnabled = true;
      this.player.cameraLive = true;
      this.player.synthetic.camera = false;
      this.lastFrame = performance.now();
      this.notify();
      this.waitForFrame(generation);
    } catch (error) {
      stream?.getTracks().forEach((t) => t.stop());
      if (generation !== this.generation) return;
      this.fail(
        error instanceof Error &&
        ['E_TRACKING_WORKER', 'E_TRACKING_TIMEOUT', 'E_CAMERA_PERMISSION'].includes(error.message)
          ? error.message
          : cameraError(error instanceof DOMException ? error.name : 'unknown'),
      );
    }
  }
  private fail(code: string): void {
    this.stop();
    this.state = 'failed';
    this.errorCode = code;
  }
  stop(): void {
    ++this.generation;
    if (this.frameCallback !== null) this.video.cancelVideoFrameCallback(this.frameCallback);
    this.frameCallback = null;
    this.clearReadTimer();
    this.stream?.getTracks().forEach((t) => {
      t.onended = null;
      t.stop();
    });
    this.stream = null;
    this.video.pause();
    this.video.srcObject = null;
    this.previewCanvas.width = this.previewCanvas.height = 1;
    this.deviceId = '';
    this.sourceLabel = '';
    this.player.cameraLive = false;
    this.player.controls.clearInput('camera');
    this.mapper.reset();
    this.calibration.cancel();
    this.result = null;
    this.selected = null;
    this.target.reset();
    this.state = 'idle';
    this.notify();
    this.closing = Promise.allSettled([this.closing, window.studio.tracking.end(this.owner)]).then(
      () => undefined,
    );
  }
  select(box: Box): void {
    this.calibration.cancel();
    this.target.select(box, performance.now());
    this.mapper.reset();
    this.player.controls.clearInput('camera');
  }
  beginCalibration(): void {
    if (this.state === 'open' && this.selected) this.calibration.start(performance.now());
  }
  async applyCalibration(): Promise<boolean> {
    const value = this.calibration.candidate;
    if (!value || value.profileKey !== this.profileKey) return false;
    const generation = this.generation;
    const reply = await window.studio.tracking.saveCalibration(value);
    if (generation !== this.generation) return false;
    if (!reply.ok) {
      this.errorCode = 'E_TRACKING_CALIBRATION';
      return false;
    }
    this.profile = structuredClone(value);
    this.mapper.reset();
    this.calibration.cancel();
    this.errorCode = null;
    return true;
  }
  private clearReadTimer(): void {
    if (this.readTimer !== null) clearTimeout(this.readTimer);
    this.readTimer = null;
  }
  private watchForFrame(generation: number, waitMs: number, allowGrace: boolean): void {
    const deadline = performance.now() + waitMs;
    this.readTimer = setTimeout(() => {
      if (generation !== this.generation) return;
      // An overloaded renderer may deliver this timer before an already available video frame.
      if (allowGrace && performance.now() - deadline >= 500) {
        this.watchForFrame(generation, 250, false);
        return;
      }
      this.fail('E_CAMERA_READ');
    }, waitMs);
  }
  private waitForFrame(generation: number): void {
    if (generation !== this.generation || this.state !== 'open') return;
    const waitingSince = this.frameTimingObserver ? performance.now() : null;
    this.frameCallback = this.video.requestVideoFrameCallback((now) => {
      if (generation !== this.generation) return;
      this.frameCallback = null;
      this.clearReadTimer();
      const encodingSince = waitingSince === null ? null : performance.now();
      void this.capture(generation, now, waitingSince, encodingSince);
    });
    this.watchForFrame(generation, 3000, true);
  }
  requestTrackingFrame(sequence: number, jpeg: Uint8Array, owner: string | null) {
    return window.studio.tracking.frame(sequence, jpeg, owner);
  }
  private async capture(
    generation: number,
    captured: number,
    waitingSince: number | null,
    encodingSince: number | null,
  ): Promise<void> {
    try {
      const { videoWidth, videoHeight } = this.video;
      if (videoWidth === 0 || videoHeight === 0) return;
      const ratio = Math.min(1, 640 / videoWidth, 480 / videoHeight);
      const canvas = this.previewCanvas;
      const captureWidth = Math.round(videoWidth * ratio);
      const captureHeight = Math.round(videoHeight * ratio);
      if (canvas.width !== captureWidth) canvas.width = captureWidth;
      if (canvas.height !== captureHeight) canvas.height = captureHeight;
      canvas
        .getContext('2d', { alpha: false, colorSpace: 'srgb' })!
        .drawImage(this.video, 0, 0, canvas.width, canvas.height);
      const bytes = encodeTrackingFrame(canvas);
      if (generation !== this.generation) return;
      const ipcSince = encodingSince === null ? null : performance.now();
      const reply = await this.requestTrackingFrame(++this.sequence, bytes, this.owner);
      if (generation !== this.generation) return;
      const completed = ipcSince === null ? null : performance.now();
      if (captured < this.mappingSince) {
        this.stale++;
        return;
      }
      if (!reply.ok || !reply.result) throw new Error('E_TRACKING_RESULT');
      assertDetection(reply.result);
      if (
        waitingSince !== null &&
        encodingSince !== null &&
        ipcSince !== null &&
        completed !== null
      ) {
        this.frameTimingObserver?.({
          frameWaitMs: encodingSince - waitingSince,
          jpegMs: ipcSince - encodingSince,
          ipcMs: completed - ipcSince,
          inferenceMs: reply.result.inferenceMs,
        });
      }
      this.result = reply.result;
      this.frames++;
      this.lastFrame = performance.now();
      this.selected = this.target.update(this.result.faces, this.lastFrame);
      this.calibration.sample(
        this.selected,
        this.selected?.brightness ?? this.result.brightness,
        captured,
        this.profileKey,
      );
      if (this.selected && (this.project || this.mapShell)) {
        const values = this.mapShell
          ? this.mapShell(this.mapper, this.selected, this.profile, captured)
          : this.mapper.map(this.project!, this.selected.values, this.profile, captured);
        if (performance.now() - captured <= 300) this.player.feedCamera(values, captured);
        else this.stale++;
      }
      this.errorCode = null;
    } catch {
      if (generation === this.generation) this.fail('E_TRACKING_RESULT');
    } finally {
      this.waitForFrame(generation);
    }
  }
}
