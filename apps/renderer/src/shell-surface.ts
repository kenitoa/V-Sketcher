import { volumeMesh } from '../../../packages/derived-3d/mesh';
import {
  bounds,
  channels,
  deformVertices,
  originalAppearance,
  neutralPose,
  type Appearance,
  type ShellRig,
  type Pose,
} from '../../../packages/derived-3d/authoring';
import type { Volume } from '../../../packages/derived-3d/model';

import type { OutputSettings } from '../../../packages/broadcast';
const vertexSource = `#version 300 es
in vec3 position; in vec2 uv; uniform float angle; out vec2 tex; out vec3 surface;
void main(){float c=cos(angle),s=sin(angle);surface=vec3(c*position.x+s*position.z,position.y,-s*position.x+c*position.z);
gl_Position=vec4(surface.xy*.9,-surface.z*.7,1.);tex=uv;}`;
const fragmentSource = `#version 300 es
precision highp float; in vec2 tex; in vec3 surface; uniform sampler2D art;
uniform vec3 headColor,bodyColor;uniform vec2 projection;uniform float split,saturation;uniform bool observed;out vec4 color;
void main(){vec4 pixel=texture(art,tex);if(observed){if(pixel.a<.04)discard;
color=vec4(mix(vec3(dot(pixel.rgb,vec3(.2126,.7152,.0722))),pixel.rgb,saturation),pixel.a);}
else{float h=1.-smoothstep(split-.025,split+.025,tex.y);
vec3 tint=mix(bodyColor,headColor,h);tint=mix(tint,pixel.rgb,mix(projection.y,projection.x,h)*pixel.a);
vec3 n=normalize(cross(dFdx(surface),dFdy(surface)));color=vec4(tint*(.55+.45*abs(dot(n,normalize(vec3(-.4,.6,1.))))),1.);}}`;
export interface ShellStyle {
  volume: Volume;
  appearance?: Appearance | undefined;
  rig?: ShellRig | null | undefined;
  pose?: Pose | undefined;
  angle: number;
}
export class ShellSurface {
  readonly gl: WebGL2RenderingContext;
  private readonly program: WebGLProgram;
  private readonly texture: WebGLTexture;
  private readonly vertex: WebGLBuffer;
  private readonly index: WebGLBuffer;
  private paint: ((style: ShellStyle, placement?: OutputSettings) => void) | null = null;
  private disposed = false;
  constructor(readonly canvas: HTMLCanvasElement) {
    const gl = canvas.getContext('webgl2', {
      alpha: true,
      antialias: true,
      premultipliedAlpha: false,
    });
    if (!gl) throw Error('E_3D_PREVIEW');
    this.gl = gl;
    this.program = gl.createProgram()!;
    this.texture = gl.createTexture()!;
    this.vertex = gl.createBuffer()!;
    this.index = gl.createBuffer()!;
  }
  async load(image: Blob, width: number, height: number) {
    if (this.disposed) throw Error('E_3D_CANCEL');
    const { gl, program, texture, vertex, index, canvas } = this;
    const aspect = width / height;
    for (const [type, source] of [
      [gl.VERTEX_SHADER, vertexSource],
      [gl.FRAGMENT_SHADER, fragmentSource],
    ] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error('E_3D_PREVIEW');
    const scale = Math.min(1, 768 / Math.max(width, height));
    const bitmap = await createImageBitmap(image, {
      resizeWidth: Math.max(1, Math.round(width * scale)),
      resizeHeight: Math.max(1, Math.round(height * scale)),
      resizeQuality: 'high',
    });
    try {
      if (this.disposed) throw Error('E_3D_CANCEL');

      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, vertex);

      for (const [name, len, offset] of [
        ['position', 3, 0],
        ['uv', 2, 12],
      ] as const) {
        const loc = gl.getAttribLocation(program, name);
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, len, gl.FLOAT, false, 20, offset);
      }
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, index);

      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bitmap);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.enable(gl.DEPTH_TEST);
      const location = (name: string) => gl.getUniformLocation(program, name);
      const rotation = location('angle'),
        observed = location('observed'),
        headColor = location('headColor'),
        bodyColor = location('bodyColor'),
        projection = location('projection'),
        split = location('split'),
        sat = location('saturation');
      const color = (loc: WebGLUniformLocation | null, hex: string) => {
        const rgb = parseInt(hex.slice(1), 16);
        gl.uniform3f(loc, (rgb >> 16) / 255, ((rgb >> 8) & 255) / 255, (rgb & 255) / 255);
      };
      let mesh: ReturnType<typeof volumeMesh> | undefined,
        working: Float32Array<ArrayBuffer> | undefined;
      let lastVolume: Volume | undefined,
        lastShape: Appearance | undefined,
        lastRig: ShellRig | null | undefined,
        lastPose: Pose | undefined;

      this.paint = (
        { volume, appearance = originalAppearance, rig = null, pose = neutralPose, angle: deg },
        placement,
      ) => {
        const topology =
          !mesh ||
          !lastVolume ||
          (volume !== lastVolume &&
            (volume.depth !== lastVolume.depth ||
              volume.rows.length !== lastVolume.rows.length ||
              volume.rows.some((row, i) => row !== lastVolume!.rows[i])));
        if (topology || !mesh) {
          mesh = volumeMesh(volume, aspect);
          gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, index);
          gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.indices, gl.STATIC_DRAW);
          gl.bindBuffer(gl.ARRAY_BUFFER, vertex);
          gl.bufferData(gl.ARRAY_BUFFER, mesh.vertices.byteLength, gl.DYNAMIC_DRAW);
          working = undefined;
        }
        const geometryChanged =
          !lastShape ||
          appearance.width !== lastShape.width ||
          appearance.headWidth !== lastShape.headWidth ||
          (appearance.head?.depth ?? 1) !== (lastShape.head?.depth ?? 1) ||
          (appearance.body?.depth ?? 1) !== (lastShape.body?.depth ?? 1);
        if (
          topology ||
          geometryChanged ||
          rig !== lastRig ||
          (rig && (!lastPose || channels.some((k) => lastPose![k] !== pose[k])))
        ) {
          let data = mesh.vertices;
          if (appearance !== originalAppearance || rig) {
            working ??= new Float32Array(data.length);
            deformVertices(data, working, volume, appearance, rig, pose, aspect);
            data = working;
          }
          gl.bindBuffer(gl.ARRAY_BUFFER, vertex);
          gl.bufferSubData(gl.ARRAY_BUFFER, 0, data);
        }
        if (volume !== lastVolume || appearance !== lastShape) {
          const b = bounds(volume);
          gl.uniform1f(split, b.top + b.height * 0.405);
          gl.uniform1f(sat, appearance.saturation);
          color(headColor, appearance.head?.color ?? volume.backColor);
          color(bodyColor, appearance.body?.color ?? volume.backColor);
          gl.uniform2f(
            projection,
            Number(appearance.head?.material === 'projection'),
            Number(appearance.body?.material === 'projection'),
          );
        }
        lastVolume = volume;
        lastShape = appearance;
        lastRig = rig;
        lastPose = pose;
        const { frontCount } = mesh,
          count = mesh.indices.length;
        gl.disable(gl.SCISSOR_TEST);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        const w = canvas.width,
          h = canvas.height,
          size = Math.min(w, h) * (placement?.scale ?? 1);
        gl.viewport(
          Math.round((w - size) / 2 + (placement?.x ?? 0) * w),
          Math.round((h - size) / 2 - (placement?.y ?? 0) * h),
          Math.round(size),
          Math.round(size),
        );
        if (placement) {
          const c = placement.crop;
          gl.enable(gl.SCISSOR_TEST);
          gl.scissor(
            Math.round(c.left * w),
            Math.round(c.bottom * h),
            Math.round((1 - c.left - c.right) * w),
            Math.round((1 - c.top - c.bottom) * h),
          );
        }
        gl.uniform1f(rotation, (deg * Math.PI) / 180);
        gl.uniform1i(observed, 0);
        gl.drawElements(gl.TRIANGLES, count - frontCount, gl.UNSIGNED_SHORT, frontCount * 2);
        gl.uniform1i(observed, 1);
        gl.drawElements(gl.TRIANGLES, frontCount, gl.UNSIGNED_SHORT, 0);
      };
    } finally {
      bitmap.close();
    }
  }
  draw(style: ShellStyle, placement?: OutputSettings) {
    if (!this.paint || this.gl.isContextLost()) throw Error('E_3D_PREVIEW');
    this.paint(style, placement);
  }
  dispose() {
    if (this.disposed) return;
    this.disposed = true;
    this.paint = null;
    const gl = this.gl;
    gl.deleteBuffer(this.vertex);
    gl.deleteBuffer(this.index);
    gl.deleteTexture(this.texture);
    gl.deleteProgram(this.program);
  }
}
