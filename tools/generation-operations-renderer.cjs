// Executed in the test renderer through the same preload API as the project editor.
module.exports = async function operations(action, arg) {
  const api = window.studio,
    projects = api.projects,
    g = api.generation;
  const wait = async (read, code, ms = 30000) => {
    const end = performance.now() + ms;
    do {
      const value = await read();
      if (value) return value;
      await new Promise((done) => setTimeout(done, 100));
    } while (performance.now() < end);
    throw Error('E_TRIAL_' + code);
  };
  const assert = (v, code) => {
    if (!v) throw Error('E_TRIAL_' + code);
  };
  const view = () => projects.view();
  const current = async () => (await view()).project;
  const cmd = async (c) => {
    const r = await projects.command(c);
    if (r.view.errorCode) throw Error(r.view.errorCode);
    return r.view;
  };
  const call = async (name, args) => {
    const r = await g.action(name, args);
    if (r.error) throw Error(r.error);
    return r.view;
  };
  const input = (p) => p.assets.find((a) => a.id === p.inputAssetIds[0]);
  const click = async (selector) =>
    (
      await wait(() => {
        const el = document.querySelector(selector);
        return el && !el.disabled && el;
      }, 'CONTROL')
    ).click();
  if (action === 'generate') {
    const prompt = '짧은 검은 머리, 갈색 눈, 파란 재킷, 안경';
    const start = performance.now();
    await call('start', { model: arg, prompt, seed: 38011 });
    const state = await wait(
      async () => {
        const s = await g.view();
        return !s.running && s;
      },
      'INFERENCE',
      310000,
    );
    if (state.error) throw Error(state.error);
    const candidates = state.candidates.filter((c) => c.requestId === state.requestId);
    const hashes = [];
    for (const c of candidates) {
      const data = await (await fetch('assets/generation/' + c.id + '/original.png')).arrayBuffer();
      const digest = await crypto.subtle.digest('SHA-256', data);
      hashes.push({
        id: c.id,
        seed: c.seed,
        sha: Array.from(new Uint8Array(digest), (n) => n.toString(16).padStart(2, '0')).join(''),
      });
    }
    return {
      model: arg,
      candidates: hashes,
      filtered: state.filtered,
      seconds: (performance.now() - start) / 1000,
    };
  }
  if (action === 'prepare') {
    let v = await cmd({ type: 'new', sourceType: 'single-image', name: '생성 캐릭터 운영 시험' });
    await call('adopt', {
      id: arg.id,
      projectId: v.project.projectId,
      revision: v.project.revision,
    });
    const d = await wait(async () => {
      const i = (await view()).input;
      return !i.busy && i.draft;
    }, 'DRAFT');
    const rect = d.probe.candidates.find((r) => r.method === 'face')?.rect ?? {
      x: 0,
      y: 0,
      ...d.probe.size,
    };
    await cmd({
      type: 'input-apply',
      draftId: d.id,
      selection: { rect, masks: [], backgroundTolerance: 20, occluded: false },
    });
    v = await wait(async () => {
      const s = await view();
      return !s.input.busy && s;
    }, 'CROP');
    assert(input(v.project)?.generation?.pngSha === arg.sha, 'PNG');
    await cmd({
      type: 'structure-start',
      expectedRevision: v.project.revision,
      completion: 'estimated',
    });
    v = await wait(async () => {
      const s = await view();
      return !s.structure.busy && s;
    }, 'RIG');
    assert(v.structure.canApply, 'RIG');
    await cmd({ type: 'structure-apply', expectedRevision: v.project.revision });
    v = await cmd({ type: 'save-as' });
    return {
      recent: v.recent[0].id,
      source: input(v.project).generation,
      revision: v.project.revision,
    };
  }
  if (action === 'export') {
    const p = await current(),
      opts = {
        targetId: 'inochi-session-0.8.7-inp',
        parameterMap: p.parameters.map((v) => ({
          parameterId: v.id,
          targetName: v.previewKey ?? v.semantic ?? v.id,
        })),
      };
    let check = await api.compatibility.inspect('working', p.projectId, p.revision, opts);
    if (!check.ok || check.result.status === 'BLOCKED')
      throw Error(check.errorCode || 'E_TRIAL_PREFLIGHT');
    if (check.result.status === 'WARNING') {
      check = await api.compatibility.acknowledge(
        check.result.id,
        check.result.signature,
        check.result.warningScope,
        opts,
      );
      if (!check.ok) throw Error(check.errorCode);
    }
    const result = await api.avatar.prepare(crypto.randomUUID(), check.result.id, opts, true);
    if (!result.ok) throw Error(result.errorCode || 'E_TRIAL_EXPORT');
    const saved = await api.avatar.save(result.ticket.id, result.ticket.sha256);
    if (!saved.receipt) throw Error(saved.errorCode || 'E_TRIAL_SAVE');
    const r = saved.receipt;
    assert(r.basis.revision === p.revision && r.basis.projectId === p.projectId, 'EXPORT_REVISION');
    return {
      sourceSha: input(p).fingerprint.sha256,
      revision: r.basis.revision,
      sha256: r.sha256,
      bytes: r.bytes,
      target: r.targetVersion,
    };
  }
  if (action === 'edit') {
    let p = await current();
    p = (
      await cmd({
        type: 'edit',
        target: 'part-opacity',
        id: p.parts[0].id,
        parameterId: null,
        value: 0.85,
        expectedRevision: p.revision,
        groupId: null,
      })
    ).project;
    // Exaggerated held pose makes the motion and mouth change measurable at 320px in OBS.
    for (const [name, keys] of [
      ['고개 회전', ['head_yaw', 'head_roll']],
      ['입과 눈 표정', ['mouth', 'eye_left', 'eye_right']],
    ]) {
      const values = keys.map((key) => {
        const par = p.parameters.find((v) => v.previewKey === key);
        return {
          parameterId: par.id,
          value: key.startsWith('eye') ? par.min : par.max,
          locked: true,
        };
      });
      p = (
        await cmd({
          type: 'expression-edit',
          expectedRevision: p.revision,
          operation: {
            kind: 'save',
            id: null,
            name,
            values,
            transitionMs: 0,
            releaseMs: 0,
            release: 'live-input',
          },
        })
      ).project;
    }
    const base = p.expressionSettings ?? {
      version: 1,
      mouth: 'camera',
      alternate: true,
      autoBlink: false,
      releaseMs: 250,
    };
    p = (
      await cmd({
        type: 'expression-edit',
        expectedRevision: p.revision,
        operation: {
          kind: 'settings',
          value: { ...base, shortcuts: [p.expressions.at(-2).id, p.expressions.at(-1).id, null] },
        },
      })
    ).project;
    await cmd({ type: 'save' });
    return p.revision;
  }
  if (action === 'reopen') {
    const v = await cmd({ type: 'recent', id: arg });
    return {
      source: input(v.project).generation,
      revision: v.project.revision,
      opacity: v.project.parts[0].opacity,
      expressions: v.project.expressions.length,
    };
  }
  if (action === 'startOutput') {
    await click('[data-run-open]');
    await click('[data-run-start]');
    await click('[data-output-start]');
    await wait(() => document.querySelector('[data-output-state="SOURCE_READY"]'), 'OUTPUT');
    await api.broadcast.copyURL();
    const p = await current();
    return {
      revision: p.revision,
      sourceSha: input(p).fingerprint.sha256,
      generationBusyCode: (
        await g.action('start', { model: 'sd14-portrait-r4-v1', prompt: '안경' })
      ).error,
    };
  }
  if (action === 'pose') {
    await click('[data-run-action="' + arg + '"]');
    return;
  }
  if (action === 'closeOutput') {
    await click('[data-output-stop]');
    await click('[data-run-close]');
    return;
  }
};
