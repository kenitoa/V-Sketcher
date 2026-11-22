const fs = require('node:fs'),
  path = require('node:path'),
  net = require('node:net');
const { randomBytes, createHash } = require('node:crypto');
const { spawn } = require('node:child_process');
const { nativeImage } = require('electron');
const assert = require('node:assert/strict');
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
exports.open = async function (work, url, progress, sourceRoot) {
  const { OBSClient } = await import('./obs-client.mjs');
  const targetState = '.local/phase27-target-state.json';
  const archived = fs.existsSync(targetState)
    ? path.join(JSON.parse(fs.readFileSync(targetState, 'utf8')).directory, 'obs')
    : null;
  const portableRoot =
    sourceRoot ??
    (archived && fs.existsSync(path.join(archived, 'bin/64bit/obs64.exe'))
      ? archived
      : path.resolve('experiments/phase04/tools/obs'));
  const root = path.join(work, 'obs');
  const copied = require('node:child_process').spawnSync(
    'robocopy.exe',
    [portableRoot, root, '/E', '/MT:12', '/R:1', '/W:1', '/XJ', '/NFL', '/NDL', '/NP'],
    { windowsHide: true, stdio: 'ignore' },
  );
  assert(copied.status !== null && copied.status < 8, 'E_UI_OBS_COPY');
  const config = path.join(root, 'config/obs-studio'),
    profiles = path.join(config, 'basic/profiles');
  const profile = path.join(profiles, fs.readdirSync(profiles)[0], 'basic.ini'),
    recDir = path.join(work, 'recording');
  fs.mkdirSync(recDir);
  let ini = fs.readFileSync(profile, 'utf8');
  const set = (section, key, value) => {
    const re = new RegExp('(^\\[' + section + '\\][^\\[]*)', 'm');
    assert(re.test(ini));
    ini = ini.replace(re, (block) => {
      const line = new RegExp('^' + key + '=.*$', 'm');
      return line.test(block)
        ? block.replace(line, key + '=' + value)
        : block.trimEnd() + '\n' + key + '=' + value + '\n\n';
    });
  };
  for (const [key, value] of Object.entries({
    FilePath: recDir,
    RecFormat2: 'mkv',
    RecQuality: 'Small',
    RecEncoder: 'x264',
  }))
    set('SimpleOutput', key, value);
  fs.writeFileSync(profile, ini);
  // Set up only the owned portable collection before launch. No existing capture or audio source is loaded.
  const scenes = path.join(config, 'basic/scenes'),
    file = path.join(
      scenes,
      fs.readdirSync(scenes).find((n) => n.endsWith('.json')),
    );
  const collection = JSON.parse(fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, ''));
  const browser = collection.sources.find((s) => s.id === 'browser_source');
  const active = collection.sources.find(
    (s) => s.id === 'scene' && s.settings.items.some((i) => i.source_uuid === browser.uuid),
  );
  const item = active.settings.items.find((i) => i.source_uuid === browser.uuid);
  const scene = 'Shell validation',
    source = 'Shell character';
  browser.name = source;
  browser.settings = {
    url,
    width: 1920,
    height: 1080,
    fps: 30,
    reroute_audio: false,
    shutdown: false,
  };
  browser.muted = true;
  active.name = scene;
  item.name = source;
  item.visible = true;
  active.settings.items = [item];
  for (const key of Object.keys(collection))
    if (/^(DesktopAudioDevice|AuxAudioDevice)\d+$/.test(key)) delete collection[key];
  collection.sources = [browser, active];
  collection.groups = [];
  collection.scene_order = [{ name: scene }];
  collection.current_scene = collection.current_program_scene = scene;
  fs.writeFileSync(file, JSON.stringify(collection));
  const server = net.createServer();
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const port = server.address().port;
  await new Promise((r) => server.close(r));
  const password = randomBytes(32).toString('hex');
  fs.writeFileSync(
    path.join(config, 'plugin_config/obs-websocket/config.json'),
    JSON.stringify({
      server_enabled: true,
      server_port: port,
      auth_required: true,
      server_password: password,
      first_load: false,
      alerts_enabled: false,
    }),
  );
  const child = spawn(
    path.join(root, 'bin/64bit/obs64.exe'),
    [
      '--portable',
      '--multi',
      '--disable-updater',
      '--disable-shutdown-check',
      '--disable-missing-files-check',
      '--minimize-to-tray',
    ],
    { cwd: path.join(root, 'bin/64bit'), stdio: 'ignore', windowsHide: true },
  );
  let obs;
  const close = async () => {
    obs?.close();
    if (child.exitCode === null) {
      const exited = new Promise((r) => child.once('exit', r));
      child.kill();
      await Promise.race([exited, pause(2000)]);
    }
  };
  try {
    for (let i = 0; i < 100; i++) {
      try {
        obs = await OBSClient.connect({ port, password });
        break;
      } catch {
        if (child.exitCode !== null) break;
        await pause(300);
      }
    }
    assert(obs, 'E_UI_OBS_CONNECT');
    const request = obs.request.bind(obs);
    obs.request = async (kind, args) => {
      progress(kind);
      try {
        return await request(kind, args);
      } catch (e) {
        throw Error((e.message.match(/^E_OBS_[A-Z0-9_]+$/)?.[0] ?? 'E_UI_OBS_RPC') + '_' + kind);
      }
    };
    let version;
    for (let i = 0; i < 60; i++) {
      try {
        version = await obs.request('GetVersion');
        await obs.request('GetStreamStatus');
        break;
      } catch {
        await pause(300);
      }
    }
    assert.equal(version.obsVersion, '33.0.1');
    assert(!(await obs.request('GetStreamStatus')).outputActive);
    const devices = await obs.request('GetSpecialInputs');
    for (const name of Object.values(devices))
      if (name) {
        await obs.request('SetInputMute', { inputName: name, inputMuted: true });
        assert((await obs.request('GetInputMute', { inputName: name })).inputMuted);
      }
    assert.equal((await obs.request('GetCurrentProgramScene')).currentProgramSceneName, scene);
    async function shot(withPixels = false) {
      const result = await obs.request('GetSourceScreenshot', {
        sourceName: source,
        imageFormat: 'png',
        imageWidth: 320,
        imageHeight: 180,
      });
      const png = Buffer.from(result.imageData.split(',')[1], 'base64'),
        image = nativeImage.createFromBuffer(png),
        pixels = image.toBitmap();
      let visible = 0,
        clear = 0;
      for (let i = 3; i < pixels.length; i += 4) {
        if (pixels[i] > 150) visible++;
        else if (pixels[i] === 0) clear++;
      }
      return {
        visible,
        clear,
        ...(withPixels ? { pixels } : {}),
        hash: createHash('sha256').update(pixels).digest('hex'),
      };
    }
    return { obs, shot, close, recDir, version: version.obsVersion };
  } catch (e) {
    await close();
    throw e;
  }
};
