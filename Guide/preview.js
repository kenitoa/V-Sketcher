(() => {
  "use strict";

  const engineLabel = document.querySelector("#engine-label");
  const stage = document.querySelector("#stage");
  const canvas = stage.querySelector("canvas");
  const comparison = stage.querySelector(".comparison");
  const range = document.querySelector("#split");
  const modes = document.querySelector(".modes");
  const gl = canvas.getContext("webgl", {
    alpha: true, depth: false, stencil: false, premultipliedAlpha: true
  });
  if (!gl) return;

  // Coordinates follow the silhouette and facial features of the square portrait.
  const rows = [
    [[.38,.032],[.45,.017],[.51,.008],[.59,.018],[.65,.048]],
    [[.248,.105],[.34,.092],[.455,.064],[.57,.073],[.68,.081],[.727,.134]],
    [[.195,.207],[.271,.18],[.37,.162],[.49,.138],[.6,.16],[.719,.184],[.8,.22]],
    [[.164,.307],[.257,.274],[.368,.256],[.483,.239],[.604,.237],[.744,.27],[.818,.321]],
    [[.19,.407],[.29,.367],[.385,.337],[.493,.35],[.58,.319],[.69,.343],[.77,.408]],
    [[.282,.47],[.342,.416],[.409,.402],[.49,.414],[.574,.377],[.646,.382],[.72,.447]],
    [[.376,.506],[.416,.47],[.486,.445],[.56,.447],[.628,.444],[.666,.492]],
    [[.425,.552],[.461,.504],[.508,.49],[.566,.498],[.611,.53]],
    [[.452,.587],[.51,.558],[.562,.557],[.6,.578]]
  ];
  const jacket = [
    [[.22,.548],[.326,.526],[.417,.563],[.49,.645],[.563,.658],[.638,.579],[.71,.533],[.789,.573]],
    [[.177,.651],[.265,.619],[.38,.656],[.479,.715],[.577,.721],[.661,.652],[.762,.624],[.826,.683]],
    [[.132,.769],[.227,.72],[.347,.761],[.475,.791],[.553,.817],[.663,.748],[.776,.738],[.858,.783]],
    [[.054,.9],[.195,.844],[.314,.865],[.44,.877],[.536,.928],[.674,.84],[.798,.846],[.923,.899]],
    [[.012,1],[.159,1],[.313,1],[.435,1],[.527,1],[.69,1],[.835,1],[.983,1]]
  ];

  const positions = [];
  const triangles = [];
  const edges = [];
  const edgeKeys = new Set();
  function addTriangle(a, b, c) {
    triangles.push(a, b, c);
    for (const [from, to] of [[a, b], [b, c], [c, a]]) {
      const key = Math.min(from, to) * 256 + Math.max(from, to);
      if (!edgeKeys.has(key)) {
        edgeKeys.add(key);
        edges.push(from, to);
      }
    }
  }
  function addSurface(surface) {
    let previous = [];
    for (const row of surface) {
      const current = row.map(([x, y]) => {
        const index = positions.length / 2;
        positions.push(x, y);
        return index;
      });
      let a = 0;
      let b = 0;
      while (previous.length && (a < previous.length - 1 || b < current.length - 1)) {
        const advanceTop = b === current.length - 1 ||
          (a < previous.length - 1 && (a + 1) / previous.length <= (b + 1) / current.length);
        if (advanceTop) {
          addTriangle(previous[a], previous[a + 1], current[b]);
          a++;
        } else {
          addTriangle(previous[a], current[b], current[b + 1]);
          b++;
        }
      }
      previous = current;
    }
  }
  addSurface(rows);
  addSurface(jacket);

  let mode = "compare";
  let renderer;
  function makeShader(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      throw new Error("Preview shader compilation failed");
    }
    return shader;
  }
  function upload(target, data) {
    const buffer = gl.createBuffer();
    gl.bindBuffer(target, buffer);
    gl.bufferData(target, data, gl.STATIC_DRAW);
    return buffer;
  }
  function prepare() {
    const program = gl.createProgram();
    const vertex = makeShader(gl.VERTEX_SHADER, `
      attribute vec2 position;
      uniform float pointSize;
      void main() {
        gl_Position = vec4(position.x * 2.0 - 1.0, 1.0 - position.y * 2.0, 0.0, 1.0);
        gl_PointSize = pointSize;
      }`);
    const fragment = makeShader(gl.FRAGMENT_SHADER, `
      precision mediump float;
      uniform vec4 color;
      void main() { gl_FragColor = color; }`);
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      throw new Error("Preview program linking failed");
    }
    gl.useProgram(program);
    upload(gl.ARRAY_BUFFER, new Float32Array(positions));
    const position = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    return {
      color: gl.getUniformLocation(program, "color"),
      pointSize: gl.getUniformLocation(program, "pointSize"),
      faces: upload(gl.ELEMENT_ARRAY_BUFFER, new Uint8Array(triangles)),
      lines: upload(gl.ELEMENT_ARRAY_BUFFER, new Uint8Array(edges))
    };
  }
  function draw() {
    if (!renderer || gl.isContextLost()) return;
    const bounds = canvas.getBoundingClientRect();
    if (!bounds.width) return;
    const size = Math.max(1, Math.round(Math.min(bounds.width * devicePixelRatio, 900)));
    if (canvas.width !== size || canvas.height !== size) {
      canvas.width = canvas.height = size;
    }
    gl.viewport(0, 0, size, size);
    gl.disable(gl.SCISSOR_TEST);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    if (mode === "original") return;
    if (mode === "compare") {
      const rect = stage.getBoundingClientRect();
      const boundary = rect.left + rect.width * range.valueAsNumber / 100;
      const x = Math.max(0, Math.min(size, Math.round((boundary - bounds.left) / bounds.width * size)));
      gl.enable(gl.SCISSOR_TEST);
      gl.scissor(x, 0, size - x, size);
    }
    gl.enable(gl.BLEND);
    gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.uniform4f(renderer.color, .17, .27, .72, .35);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, renderer.faces);
    gl.drawElements(gl.TRIANGLES, triangles.length, gl.UNSIGNED_BYTE, 0);
    gl.uniform4f(renderer.color, .79, .98, 1, .83);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, renderer.lines);
    gl.drawElements(gl.LINES, edges.length, gl.UNSIGNED_BYTE, 0);
    gl.uniform4f(renderer.color, 1, 1, 1, .96);
    gl.uniform1f(renderer.pointSize, Math.max(2, 2.7 * size / bounds.width));
    gl.drawArrays(gl.POINTS, 0, positions.length / 2);
  }
  function refresh() {
    const available = Boolean(renderer);
    modes.hidden = !available;
    comparison.hidden = !available || mode !== "compare";
    canvas.hidden = !available;
    engineLabel.textContent = available ? "WEBGL" : "PREVIEW";
    stage.style.setProperty("--split", range.value + "%");
    range.setAttribute("aria-valuetext", "원화 " + range.value + "%");
    for (const button of modes.children) {
      button.setAttribute("aria-pressed", String(button.dataset.mode === mode));
    }
    draw();
  }
  function initialize() {
    try { renderer = prepare(); }
    catch { renderer = null; }
    refresh();
  }
  modes.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button) return;
    mode = button.dataset.mode;
    refresh();
  });
  range.addEventListener("input", refresh);
  canvas.addEventListener("webglcontextlost", event => {
    event.preventDefault();
    renderer = null;
    refresh();
  });
  canvas.addEventListener("webglcontextrestored", initialize);
  new ResizeObserver(draw).observe(stage);
  initialize();
})();
