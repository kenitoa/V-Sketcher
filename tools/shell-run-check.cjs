const assert = require('node:assert/strict');
const { BrowserWindow, clipboard } = require('electron');
const fs = require('node:fs'),
  path = require('node:path');
module.exports = async function ({
  js,
  click,
  until,
  sleep,
  work,
  progress,
  openPanel,
  selected,
  item,
  soak,
  exportDuringRun,
}) {
  const text = () => js("document.querySelector('[data-shell-run]').textContent");
  const action = async (selector) => {
    const q = 'document.querySelector(' + JSON.stringify(selector) + ')';
    await until(q + ' && !' + q + '.disabled', 'ACTION');
    await js(q + '.click()');
  };
  const readDevices = async () => {
    for (let n = 0; n < 100; n++) {
      const summary = await js("document.querySelector('[data-shell-input]').textContent");
      const input = summary.match(/카메라 (\d+)프레임 · 음성 (\d+)블록/);
      if (input && Number(input[1]) > 0 && Number(input[2]) > 0) return summary;
      await sleep(200);
    }
    throw Error('E_UI_DEVICE_FRAMES');
  };
  const broadcast = () => js('window.studio.broadcast.view()');
  const expr = async (i) =>
    js(
      `(()=>{const e=document.querySelector('[aria-label="실행 표정"]');e.selectedIndex=${i};e.dispatchEvent(new Event('change',{bubbles:true}));})()`,
    );
  let url;
  const copy = clipboard.writeText;
  clipboard.writeText = (s) => {
    url = s;
  };
  let recording = false,
    external;
  try {
    progress('start');
    await click('3D 실행 시작');
    await click('출력 준비');
    await until(
      "document.querySelector('[data-output-copy]')&&!document.querySelector('[data-output-copy]').disabled",
      'OUTPUT',
    );
    await action('[data-output-copy]');
    assert.match(url, /^http:\/\/127\.0\.0\.1:/);
    const state = async () => await (await fetch(url + 'state')).json();
    const first = await broadcast();
    const graphicsRenderer = await js(
      `(()=>{const gl=document.querySelector('.shell-run-preview canvas').getContext('webgl2');const info=gl.getExtension('WEBGL_debug_renderer_info');return info?gl.getParameter(info.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER);})()`,
    );
    const quality = (value) =>
      js(
        `(()=>{const e=document.querySelector('[aria-label="실행 품질"]');e.value='${value}';e.dispatchEvent(new Event('change',{bubbles:true}));})()`,
      );
    await quality(15);
    await sleep(250);
    const firstFrame = (await state()).frame.seq;
    const qualityStart = performance.now();
    await sleep(2000);
    const reducedFps =
      (((await state()).frame.seq - firstFrame) * 1000) / (performance.now() - qualityStart);
    assert(reducedFps > 12 && reducedFps < 18, 'E_UI_RENDER_QUALITY');
    await quality(30);
    progress('obs-open');
    external = await require('./shell-obs-check.cjs').open(work, url, progress);
    const { obs, shot } = external;
    const waitImage = async (predicate, label) => {
      for (let i = 0; i < 100; i++) {
        const image = await shot();
        if (predicate(image)) return image;
        await sleep(70);
      }
      throw Error('E_UI_IMAGE_' + label);
    };
    const neutral = await waitImage((v) => v.visible > 500 && v.clear > 2000, 'NEUTRAL');
    await expr(1);
    await sleep(500);
    const expressive = await waitImage(
      (v) => v.visible > 500 && v.hash !== neutral.hash,
      'EXPRESSION',
    );
    await expr(0);
    await sleep(400);
    await waitImage((v) => v.hash === neutral.hash, 'RELEASE');
    await click('캐릭터 숨김');
    await waitImage((v) => v.visible === 0, 'HIDDEN');
    await click('캐릭터 다시 표시');
    await waitImage((v) => v.hash === neutral.hash, 'SHOWN');
    const appWindow = BrowserWindow.getAllWindows().find((w) =>
      w.webContents.getURL().startsWith('sketcher://app/'),
    );
    appWindow.focus();
    await js("document.querySelector('[data-shell-run] button:not(:disabled)').focus()");
    const sendSlot = (keyCode) => {
      for (const type of ['keyDown', 'keyUp'])
        appWindow.webContents.sendInputEvent({
          type,
          keyCode,
          modifiers: ['control', 'alt', 'shift'],
        });
    };
    sendSlot('1');
    await waitImage((v) => v.hash === expressive.hash, 'EXPRESSION_SHORTCUT');
    sendSlot('0');
    await waitImage((v) => v.hash === neutral.hash, 'RELEASE_SHORTCUT');
    progress('devices');
    await click('카메라 연결');
    await click('마이크 연결');
    await sleep(8000);
    const deviceState = await readDevices();
    await click('카메라 중지');
    await click('마이크 중지');
    progress('detector');
    const fixture = fs.readFileSync('tools/fixtures/camera/astronaut.png').toString('base64');
    await js(`(async()=>{const photo=await createImageBitmap(new Blob([Uint8Array.fromBase64('${fixture}')],{type:'image/png'}));
      const canvas=document.createElement('canvas');canvas.width=640;canvas.height=480;const ctx=canvas.getContext('2d');let counter=0;
      window.shellFixture={angle:0,blank:false};const draw=()=>{ctx.fillStyle='#888';ctx.fillRect(0,0,640,480);ctx.save();ctx.translate(320,240);ctx.rotate(window.shellFixture.angle);
        if(!window.shellFixture.blank)ctx.drawImage(photo,-240,-240,480,480);ctx.restore();ctx.fillStyle=++counter%2?'red':'blue';ctx.fillRect(0,476,4,4);};draw();
      const timer=setInterval(draw,45);let tone;
      Object.defineProperty(navigator.mediaDevices,'getUserMedia',{configurable:true,value:async(constraints)=>{
        if(constraints.audio){const context=new AudioContext();const oscillator=context.createOscillator(),gain=context.createGain(),destination=context.createMediaStreamDestination();
          gain.gain.value=.32;oscillator.connect(gain);gain.connect(destination);oscillator.start();await context.resume();tone=context;return destination.stream;}
        const stream=canvas.captureStream(20);window.shellFixture.track=stream.getVideoTracks()[0];return stream;}});
      window.endShellFixture=async()=>{clearInterval(timer);photo.close();delete navigator.mediaDevices.getUserMedia;if(tone)await tone.close();};})()`);
    await click('카메라 연결');
    await until(
      "document.querySelector('[data-shell-input]').textContent.includes('얼굴 검출')",
      'FACE_FIXTURE',
    );
    await click('정면 중립 측정');
    await click('중립 보정 적용');
    await sleep(550);
    const calibrated = await shot(),
      detectorStart = performance.now();
    await js('window.shellFixture.angle=.22');
    let trackedRoll = 0;
    for (let n = 0; n < 50; n++) {
      trackedRoll = (await state()).frame?.parameters.head_roll ?? 0;
      if (Math.abs(trackedRoll) > 0.12) break;
      await sleep(100);
    }
    assert(Math.abs(trackedRoll) > 0.12, 'E_UI_FACE_MAPPING');
    await waitImage((v) => v.visible > 500 && v.hash !== calibrated.hash, 'DETECTOR_TO_OBS');
    const detectorToObsMs = Math.round(performance.now() - detectorStart);
    await obs.request('SetRecordDirectory', { recordDirectory: external.recDir });
    await obs.request('StartRecord');
    recording = true;
    await sleep(450);
    assert((await obs.request('GetRecordStatus')).outputActive, 'E_UI_LATENCY_RECORD_START');
    // Compare the entire rendered character. Its outer outline can stay still while the face moves.
    const reference = async (angle) => {
      await js('window.shellFixture.angle=' + angle);
      await sleep(1100);
      return {
        pixels: (await shot(true)).pixels,
        roll: (await state()).frame.parameters.head_roll,
      };
    };
    const straight = await reference(0),
      tilted = await reference(0.22);
    let energy = 0;
    for (let i = 0; i < straight.pixels.length; i++)
      energy += (tilted.pixels[i] - straight.pixels[i]) ** 2;
    assert(energy > 0 && Math.abs(tilted.roll - straight.roll) > 0.12, 'E_UI_ROLL_REFERENCES');
    const projection = (image) => {
      let sum = 0;
      for (let i = 0; i < image.length; i++)
        sum += (image[i] - straight.pixels[i]) * (tilted.pixels[i] - straight.pixels[i]);
      return sum / energy;
    };
    const trackingLags = [],
      onsetLags = [],
      missedTurns = [];
    for (let n = 0; n < 20; n++) {
      const turn = n % 2 === 0 ? -1 : 1,
        range = tilted.roll - straight.roll;
      const before = performance.now();
      let origin, priorRoll;
      // Start only once both the mapper and the external image show the preceding pose.
      while (performance.now() - before < 5000) {
        const [initial, image] = await Promise.all([state(), shot(true)]);
        origin = projection(image.pixels);
        priorRoll = initial.frame?.parameters.head_roll;
        if (
          priorRoll !== undefined &&
          (origin - 0.5) * turn < -0.28 &&
          ((priorRoll - straight.roll) / range - 0.5) * turn < -0.28
        )
          break;
        await sleep(35);
      }
      assert(
        priorRoll !== undefined &&
          (origin - 0.5) * turn < -0.28 &&
          ((priorRoll - straight.roll) / range - 0.5) * turn < -0.28,
        'E_UI_START_POSE',
      );
      let onset = null,
        halfway = null;
      let lastRoll = priorRoll,
        lastImage = origin;
      const start = performance.now();
      await js('window.shellFixture.angle=' + (turn === 1 ? 0.22 : 0));
      while (performance.now() - start < 4000) {
        const [packet, image] = await Promise.all([state(), shot(true)]);
        const roll = packet.frame?.parameters.head_roll;
        if (roll !== undefined) {
          const moved = projection(image.pixels),
            elapsed = Math.round(performance.now() - start);
          lastRoll = roll;
          lastImage = moved;
          if (
            onset === null &&
            ((roll - priorRoll) / range) * turn > 0.1 &&
            (moved - origin) * turn > 0.1
          )
            onset = elapsed;
          if (
            onset !== null &&
            ((roll - straight.roll) / range - 0.5) * turn > 0 &&
            (moved - 0.5) * turn > 0
          ) {
            halfway = elapsed;
            break;
          }
        }
        await sleep(8);
      }
      if (onset === null || halfway === null)
        missedTurns.push({ trial: n + 1, turn, priorRoll, lastRoll, origin, lastImage });
      // A missed deadline is an unbounded observation, not a fast response.
      onsetLags.push(onset);
      trackingLags.push(halfway);
    }
    const latencyRecording = await obs.request('StopRecord');
    recording = false;
    assert.equal(
      path.dirname(path.resolve(latencyRecording.outputPath)),
      path.resolve(external.recDir),
    );
    await js('window.shellFixture.angle=0');
    await sleep(800);
    await click('마이크 연결');
    const mouthValue = async (test, label) => {
      for (let n = 0; n < 60; n++) {
        const current = (await state()).frame?.parameters.mouth;
        if (current !== undefined && test(current)) return current;
        await sleep(70);
      }
      throw Error('E_UI_MOUTH_' + label);
    };
    const micMouth = await mouthValue((v) => v > 0.25, 'TONE');
    const mouthPriority = (source) =>
      js(
        `(()=>{const e=document.querySelector('[aria-label="입 입력 우선"]');e.value='${source}';e.dispatchEvent(new Event('change',{bubbles:true}));})()`,
      );
    await mouthPriority('camera');
    const cameraMouth = await mouthValue((v) => v < micMouth * 0.5, 'CAMERA');
    await mouthPriority('microphone');
    await mouthValue((v) => v > 0.25, 'RESTORE');
    await click('마이크 중지');
    await js('window.shellFixture.blank=true');
    await sleep(1200);
    assert(Math.abs((await state()).frame.parameters.head_roll) < 0.01, 'E_UI_FACE_LOSS');
    await js(
      "window.shellFixture.track.stop();window.shellFixture.track.dispatchEvent(new Event('ended'));",
    );
    await until(
      "document.querySelector('[data-shell-run]').textContent.includes('연결 실패')",
      'TRACK_ENDED',
    );
    await click('카메라 중지');
    await js('window.endShellFixture()');
    await click('기본 자세 고정');
    await waitImage((v) => v.hash === neutral.hash, 'NEUTRAL_HOLD');
    await click('기본 자세 해제');
    await click('카메라 연결');
    await click('마이크 연결');
    await sleep(3000);
    const reconnected = await readDevices();
    await click('카메라 중지');
    await click('마이크 중지');
    progress('edit');
    await click('외형·움직임 편집');
    const change = async (label, value) =>
      js(
        `(()=>{const e=document.querySelector('[aria-label="'+${JSON.stringify(label)}+'"]');Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(e,${JSON.stringify(String(value))});e.dispatchEvent(new Event('input',{bubbles:true}));})()`,
      );
    await change('전체 너비', 0.83);
    await click('보정 저장');
    await click('제작으로 돌아가기');
    assert.equal((await broadcast()).sourceId, first.sourceId);
    assert.equal((await shot()).hash, neutral.hash);
    await action('[data-output-preview]');
    let receiver;
    for (let n = 0; n < 100; n++) {
      receiver = BrowserWindow.getAllWindows().find((w) => w.webContents.getURL() === url);
      if (
        receiver &&
        (await receiver.webContents.executeJavaScript(
          "document.documentElement.dataset.output==='rendering'",
        ))
      )
        break;
      await sleep(100);
    }
    assert(receiver, 'E_UI_OUTPUT_WINDOW');
    const inspectReceiver = (script) => receiver.webContents.executeJavaScript(script);
    await inspectReceiver(
      `(()=>{const c=document.querySelector('canvas');c.dataset.beforeSwap='yes';window.rejects=0;const original=fetch.bind(window);window.fetch=(resource,options)=>{if(String(resource).startsWith('scene/')){window.rejects++;return Promise.reject(Error('fixture'));}return original(resource,options);};})()`,
    );
    await click('저장한 보정 반영');
    await until(
      `window.studio.broadcast.view().then(v=>v.sourceId&&v.sourceId!=='${first.sourceId}')`,
      'HOT_SWAP',
    );
    const corrected = await waitImage(
      (v) => v.visible > 500 && v.hash !== neutral.hash,
      'CORRECTED',
    );
    let retained = false;
    for (let n = 0; n < 40 && !retained; n++) {
      retained = await inspectReceiver(
        "window.rejects>0&&document.querySelector('canvas')?.dataset.beforeSwap==='yes'&&document.documentElement.dataset.output==='rendering'",
      );
      if (!retained) await sleep(50);
    }
    assert(retained, 'E_UI_RECEIVER_FALLBACK');
    receiver.close();
    await click('외형·움직임 편집');
    await change('가로 위치', 0);
    await click('보정 저장');
    await click('제작으로 돌아가기');
    assert((await text()).includes('실행 차단'));
    assert.equal((await shot()).hash, corrected.hash);
    await click('외형·움직임 편집');
    await change('가로 위치', 0.57);
    await click('보정 저장');
    await click('제작으로 돌아가기');
    await click('저장한 보정 반영');
    await sleep(600);
    progress('recovery');
    await action('[data-output-stop]');
    await waitImage((v) => v.visible === 0, 'STOP');
    await action('[data-output-start]');
    await waitImage((v) => v.visible > 500, 'RECONNECT');
    const lags = [];
    const originalSettings = (await broadcast()).settings;
    await js(
      `window.studio.broadcast.configure(${JSON.stringify({ ...originalSettings, width: 1280, height: 720, scale: 0.66, x: 0.2, crop: { left: 0.1, right: 0.1, top: 0.18, bottom: 0.22 } })})`,
    );
    const placed = await waitImage(
      (v) => v.visible > 100 && v.visible < corrected.visible * 0.75,
      'PLACEMENT',
    );
    await js('window.studio.broadcast.restore()');
    await waitImage((v) => v.hash === corrected.hash, 'RESTORE_PLACEMENT');
    for (let n = 0; n < 8; n++) {
      const hidden = n % 2 === 0;
      const start = performance.now();
      await js(
        `[...document.querySelectorAll('[data-shell-run] button')].find(b=>b.textContent===${JSON.stringify(hidden ? '캐릭터 숨김' : '캐릭터 다시 표시')}).click()`,
      );
      await waitImage((v) => (hidden ? v.visible === 0 : v.visible > 500), 'LATENCY');
      lags.push(Math.round(performance.now() - start));
    }
    progress('switch');
    await click('3D 실행 종료');
    await waitImage((v) => v.visible === 0, 'FINAL_STOP');
    assert.equal((await broadcast()).state, 'OFF');
    await action('.derived-panel .close');
    await action('[data-run-open]');
    await action('[data-run-start]');
    await until(
      "['normal','limited'].includes(document.querySelector('[data-run-panel]')?.dataset.runState)",
      '2D',
    );
    await action('[data-output-start]');
    await waitImage((v) => v.visible > 500, '2D_RECEIVER');
    const twoD = await broadcast(),
      scene2D = await (await fetch(url + 'scene/' + twoD.sourceId + '.json')).json();
    assert(Array.isArray(scene2D.layers));
    await action('[data-run-edit]');
    await openPanel();
    await selected(item.id);
    await click('3D 실행 시작');
    await until("!!document.querySelector('.shell-run-preview canvas')", 'BACK_3D');
    await action('[data-output-start]');
    await waitImage((v) => v.visible > 500, 'SWITCH_OUTPUT');
    const back = await broadcast();
    assert.notEqual(back.sourceId, twoD.sourceId);
    assert.equal(
      (await (await fetch(url + 'scene/' + back.sourceId + '.json')).json()).kind,
      'shell/1',
    );
    let benchmark = null;
    if (soak) {
      progress('recording');
      await click('카메라 연결');
      await click('마이크 연결');
      await sleep(6000);
      const videos = await obs.request('GetVideoSettings');
      assert(
        videos.outputWidth === 1280 &&
          videos.outputHeight === 720 &&
          videos.fpsNumerator / videos.fpsDenominator === 30,
      );
      const encoderParam = await obs.request('GetProfileParameter', {
        parameterCategory: 'SimpleOutput',
        parameterName: 'RecEncoder',
      });
      const encoder = encoderParam.parameterValue ?? encoderParam.currentParameterValue;
      assert.equal(encoder, 'x264', 'E_UI_ENCODER_' + Object.keys(encoderParam).join('_'));
      await obs.request('SetRecordDirectory', { recordDirectory: external.recDir });
      await obs.request('StartRecord');
      recording = true;
      await js(
        "Array.from(document.querySelectorAll('[data-shell-run] label')).find(e=>e.textContent.includes('자동 깜빡임')).querySelector('input').click()",
      );
      const sample = async () => ({
        seconds: Math.round((performance.now() - start) / 1000),
        obs: await obs.request('GetStats'),
        seq: (await state()).frame?.seq ?? null,
        devices: await js("document.querySelector('[data-shell-input]').textContent"),
        tree: await require('./media-tree-sample.cjs').sample(),
      });
      const start = performance.now(),
        samples = [await sample()];
      const exports = [];
      let interruptions = 0;
      while (performance.now() - start < 1800000) {
        if (exportDuringRun && [1, 11, 21].includes(samples.length)) {
          const prior = await broadcast();
          const result = await exportDuringRun(exports.length + 1);
          assert.equal((await broadcast()).sourceId, prior.sourceId);
          assert((await obs.request('GetRecordStatus')).outputActive);
          if (exports.length) assert.equal(result.sha256, exports[0].sha256);
          exports.push(result);
        }
        await sleep(Math.min(60000, Math.max(0, 1800000 - (performance.now() - start))));
        if (!(await obs.request('GetRecordStatus')).outputActive || !(await state()).frame)
          interruptions++;
        samples.push(await sample());
      }
      const status = await obs.request('GetRecordStatus'),
        stopped = await obs.request('StopRecord');
      recording = false;
      assert.equal(path.dirname(path.resolve(stopped.outputPath)), path.resolve(external.recDir));
      const a = samples[0],
        b = samples.at(-1);
      benchmark = {
        elapsedSeconds: (performance.now() - start) / 1000,
        encoder,
        outputSize: [1280, 720],
        sourceSize: [1920, 1080],
        recordedBytes: fs.statSync(stopped.outputPath).size,
        outputDurationMs: status.outputDuration,
        interruptions,
        ...(exportDuringRun ? { onAirExports: exports } : {}),
        sourceFps:
          a.seq !== null && b.seq !== null ? (b.seq - a.seq) / (b.seconds - a.seconds) : null,
        devicesAtStart: a.devices,
        devicesAtEnd: b.devices,
        outputFrames: b.obs.outputTotalFrames - a.obs.outputTotalFrames,
        skippedFrames: b.obs.outputSkippedFrames - a.obs.outputSkippedFrames,
        minObsFps: Math.min(...samples.map((v) => v.obs.activeFps)),
        peakPrivateMiB: Math.max(...samples.map((v) => v.tree.privateBytes)) / 2 ** 20,
        privateGrowthPercent: 100 * (b.tree.privateBytes / a.tree.privateBytes - 1),
        samples: samples.map((v) => ({
          s: v.seconds,
          fps: v.obs.activeFps,
          renderMs: v.obs.averageFrameRenderTime,
          privateMiB: v.tree.privateBytes / 2 ** 20,
          gpuDedicatedMiB: v.tree.gpuDedicatedBytes / 2 ** 20,
          gpuSharedMiB: v.tree.gpuSharedBytes / 2 ** 20,
        })),
      };
    }
    await click('3D 실행 종료');
    await waitImage((v) => v.visible === 0, 'CLEAN_STOP');
    return {
      obs: external.version,
      graphicsRenderer,
      reducedFps,
      failedReceiverKeptPriorCanvas: true,
      cameraTrackEndedAndReconnected: true,
      neutral,
      focusedExpressionShortcut: true,
      simultaneousControlledMouth: { microphonePreferred: micMouth, cameraPreferred: cameraMouth },
      expressionChanged: expressive.hash !== neutral.hash,
      transparentHideAndRecovery: true,
      validatedSwap: true,
      invalidEditKeptOnAir: true,
      deviceState,
      reconnected,
      fixtureNeutralCalibration: true,
      fixtureTrackedRoll: trackedRoll,
      controlledDetectorToObsMs: detectorToObsMs,
      rollReference: {
        straight: straight.roll,
        tilted: tilted.roll,
        pixelDifferenceEnergy: energy,
      },
      controlledTrackingOnsetSamplesMs: onsetLags,
      controlledTrackingOnsetP95Ms: onsetLags
        .slice()
        .sort((a, b) => (a ?? Infinity) - (b ?? Infinity))[18],
      missedTurns,
      responseDeadlineMs: 4000,
      controlledTrackingToObsSamplesMs: trackingLags,
      controlledTrackingToObsP95Ms: trackingLags
        .slice()
        .sort((a, b) => (a ?? Infinity) - (b ?? Infinity))[18],
      placedVisiblePixels: placed.visible,
      fixtureLossToNeutral: true,
      appCommandToObsScreenshotMs: lags,
      controlLatencyP95Ms: lags
        .slice()
        .sort((a, b) => a - b)
        .at(-1),
      switch2D3D: true,
      benchmark,
    };
  } finally {
    clipboard.writeText = copy;
    if (recording) await external.obs.request('StopRecord').catch(() => {});
    await external?.close();
  }
};
