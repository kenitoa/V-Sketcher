// Exercise the installed face detector and reconnection UI without retaining video frames.
module.exports = async function checkTracking() {
  const media = navigator.mediaDevices,
    streams = [];
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const find = async (fn, code, ms = 15000) => {
    const end = performance.now() + ms;
    do {
      const v = fn();
      if (v) return v;
      await sleep(100);
    } while (performance.now() < end);
    throw Error('E_TRIAL_' + code);
  };
  const click = async (attr) =>
    (
      await find(() => {
        const el = document.querySelector('[' + attr + ']');
        return el && !el.disabled && el;
      }, 'INPUT_CONTROL')
    ).click();
  const state = () => document.querySelector('[data-camera-state]')?.textContent ?? '';
  const working = () => !!document.querySelector('[data-camera-target]');
  const originalProject = (await window.studio.projects.view()).project;
  await click('data-step="motion"');
  await click('data-camera-open');
  const actual = { opened: false, detectedFace: false };
  await click('data-camera-start');
  try {
    await find(
      () => state().includes('영상 수신') || state().includes('입력 중단'),
      'DEVICE',
      12000,
    );
    actual.opened = state().includes('영상 수신');
    if (actual.opened) {
      const end = performance.now() + 4500;
      while (performance.now() < end && !working()) await sleep(150);
      actual.detectedFace = working();
    }
  } catch {
    actual.timedOut = true;
  }
  if (!document.querySelector('[data-camera-stop]').disabled) await click('data-camera-stop');
  const descriptor = Object.getOwnPropertyDescriptor(media, 'getUserMedia');
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 480;
  const ctx = canvas.getContext('2d'),
    image = new Image();
  const preview = await (await fetch('assets/preview-project.json')).json();
  const texture = preview.assets.find((a) => a.id === preview.inputAssetIds[0]);
  image.src = 'assets/preview/' + texture.fingerprint.sha256 + '.png';
  await image.decode();
  let dark = false,
    tick = 0;
  function draw() {
    ctx.fillStyle = dark ? 'black' : '#777';
    ctx.fillRect(0, 0, 640, 480);
    if (!dark) ctx.drawImage(image, 300, 50, 650, 650, 80, 0, 480, 480);
    ctx.fillStyle = ++tick % 2 ? '#f00' : '#00f';
    ctx.fillRect(0, 476, 4, 4);
    for (const s of streams)
      for (const track of s.getVideoTracks()) if (track.readyState === 'live') track.requestFrame();
  }
  const timer = setInterval(draw, 50);
  draw();
  Object.defineProperty(media, 'getUserMedia', {
    configurable: true,
    value: async () => {
      const s = canvas.captureStream(20);
      streams.push(s);
      return s;
    },
  });
  try {
    await click('data-camera-start');
    await find(working, 'FIXTURE_FACE');
    await click('data-camera-target');
    await find(() => state().includes('선택 대상 추적 중'), 'SELECTED');
    dark = true;
    await find(() => state().includes('얼굴 0명'), 'LOSS');
    dark = false;
    await find(working, 'RESTORED');
    await click('data-camera-target');
    await find(() => state().includes('선택 대상 추적 중'), 'RESELECTED');
    await click('data-camera-stop');
    await click('data-camera-start');
    await find(working, 'RECONNECTED');
    await click('data-camera-target');
    await find(() => state().includes('선택 대상 추적 중'), 'RETRACKED');
    const p = (await window.studio.projects.view()).project;
    if (p.projectId !== originalProject.projectId || p.revision !== originalProject.revision)
      throw Error('E_TRIAL_TRACK_PROJECT');
    return {
      physicalCamera: actual,
      controlledVideo: {
        detected: true,
        selected: true,
        blankLost: true,
        faceRecovered: true,
        reconnected: true,
      },
      projectRevision: p.revision,
    };
  } finally {
    clearInterval(timer);
    if (descriptor) Object.defineProperty(media, 'getUserMedia', descriptor);
    else delete media.getUserMedia;
    for (const s of streams) for (const t of s.getTracks()) t.stop();
    if (!document.querySelector('[data-camera-stop]')?.disabled) await click('data-camera-stop');
  }
};
