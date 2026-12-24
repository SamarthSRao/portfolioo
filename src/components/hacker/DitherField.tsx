"use client";

import { useEffect, useRef } from "react";

const VERT = `
attribute vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

// Ported directly from rycerzes/website (shaders.ts + RetroEffect.ts)
const FRAG = `
precision highp float;
uniform vec2 resolution;
uniform float time;
uniform float waveSpeed;
uniform float waveFrequency;
uniform float waveAmplitude;
uniform vec3 baseColor;
uniform vec3 waveColor;
uniform vec2 mousePos;
uniform int enableMouseInteraction;
uniform float mouseRadius;
uniform float colorNum;
uniform float pixelSize;

vec4 mod289(vec4 x) { return x - floor(x * (1.0/289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
vec2 fade(vec2 t) { return t*t*t*(t*(t*6.0-15.0)+10.0); }

float cnoise(vec2 P) {
  vec4 Pi = floor(P.xyxy) + vec4(0.0,0.0,1.0,1.0);
  vec4 Pf = fract(P.xyxy) - vec4(0.0,0.0,1.0,1.0);
  Pi = mod289(Pi);
  vec4 ix = Pi.xzxz;
  vec4 iy = Pi.yyww;
  vec4 fx = Pf.xzxz;
  vec4 fy = Pf.yyww;
  vec4 i = permute(permute(ix) + iy);
  vec4 gx = fract(i * (1.0/41.0)) * 2.0 - 1.0;
  vec4 gy = abs(gx) - 0.5;
  vec4 tx = floor(gx + 0.5);
  gx = gx - tx;
  vec2 g00 = vec2(gx.x, gy.x);
  vec2 g10 = vec2(gx.y, gy.y);
  vec2 g01 = vec2(gx.z, gy.z);
  vec2 g11 = vec2(gx.w, gy.w);
  vec4 norm = taylorInvSqrt(vec4(dot(g00,g00), dot(g01,g01), dot(g10,g10), dot(g11,g11)));
  g00 *= norm.x; g01 *= norm.y; g10 *= norm.z; g11 *= norm.w;
  float n00 = dot(g00, vec2(fx.x, fy.x));
  float n10 = dot(g10, vec2(fx.y, fy.y));
  float n01 = dot(g01, vec2(fx.z, fy.z));
  float n11 = dot(g11, vec2(fx.w, fy.w));
  vec2 fade_xy = fade(Pf.xy);
  vec2 n_x = mix(vec2(n00, n01), vec2(n10, n11), fade_xy.x);
  return 2.3 * mix(n_x.x, n_x.y, fade_xy.y);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amp = 1.0;
  float freq = waveFrequency;
  for (int i = 0; i < 4; i++) {
    value += amp * abs(cnoise(p));
    p *= freq;
    amp *= waveAmplitude;
  }
  return value;
}

float pattern(vec2 p) {
  vec2 p2 = p - time * waveSpeed;
  return fbm(p + fbm(p2));
}

float bayer4(vec2 coord) {
  float x = mod(coord.x, 4.0);
  float y = mod(coord.y, 4.0);
  int idx = int(x) + int(y) * 4;
  if (idx == 0) return 0.0/16.0;
  if (idx == 1) return 8.0/16.0;
  if (idx == 2) return 2.0/16.0;
  if (idx == 3) return 10.0/16.0;
  if (idx == 4) return 12.0/16.0;
  if (idx == 5) return 4.0/16.0;
  if (idx == 6) return 14.0/16.0;
  if (idx == 7) return 6.0/16.0;
  if (idx == 8) return 3.0/16.0;
  if (idx == 9) return 11.0/16.0;
  if (idx == 10) return 1.0/16.0;
  if (idx == 11) return 9.0/16.0;
  if (idx == 12) return 15.0/16.0;
  if (idx == 13) return 7.0/16.0;
  if (idx == 14) return 13.0/16.0;
  return 5.0/16.0;
}

void main() {
  vec2 pixelCoord = floor(gl_FragCoord.xy / pixelSize);
  vec2 snappedFrag = pixelCoord * pixelSize + pixelSize * 0.5;
  vec2 uv = snappedFrag / resolution.xy;
  uv -= 0.5;
  uv.x *= resolution.x / resolution.y;

  float f = pattern(uv);
  if (enableMouseInteraction == 1) {
    vec2 mouseNDC = (mousePos / resolution - 0.5) * vec2(1.0, -1.0);
    mouseNDC.x *= resolution.x / resolution.y;
    float dist = length(uv - mouseNDC);
    float effect = 1.0 - smoothstep(0.0, mouseRadius, dist);
    f -= 0.5 * effect;
  }

  vec3 col = mix(baseColor, waveColor, clamp(f, 0.0, 1.0));
  float threshold = bayer4(pixelCoord);
  float stepSize = 1.0 / (colorNum - 1.0);
  col += (threshold - 0.5) * stepSize;
  col = floor(col * (colorNum - 1.0) + 0.5) / (colorNum - 1.0);
  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export default function DitherField() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { alpha: false, antialias: false });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type);
      if (!s) return null;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );
    const aPos = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "resolution");
    const uTime = gl.getUniformLocation(prog, "time");
    const uSpeed = gl.getUniformLocation(prog, "waveSpeed");
    const uFreq = gl.getUniformLocation(prog, "waveFrequency");
    const uAmp = gl.getUniformLocation(prog, "waveAmplitude");
    const uBaseColor = gl.getUniformLocation(prog, "baseColor");
    const uColor = gl.getUniformLocation(prog, "waveColor");
    const uMouse = gl.getUniformLocation(prog, "mousePos");
    const uMouseOn = gl.getUniformLocation(prog, "enableMouseInteraction");
    const uMouseR = gl.getUniformLocation(prog, "mouseRadius");
    const uColorNum = gl.getUniformLocation(prog, "colorNum");
    const uPixelSize = gl.getUniformLocation(prog, "pixelSize");

    const applyThemeColors = () => {
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      if (isLight) {
        gl.uniform3f(uBaseColor, 1.0, 1.0, 1.0);
        gl.uniform3f(uColor, 0.8, 0.88, 1.0);
      } else {
        gl.uniform3f(uBaseColor, 0.0117, 0.0078, 0.0196);
        gl.uniform3f(uColor, (203 / 255) * 0.38, (166 / 255) * 0.38, (247 / 255) * 0.38);
      }
    };

    // ctp.mauve (#cba6f7) * 0.38 in dark mode; soft blue on white in light mode
    gl.uniform1f(uSpeed, 0.05);
    gl.uniform1f(uFreq, 3.0);
    gl.uniform1f(uAmp, 0.3);
    applyThemeColors();
    gl.uniform1i(uMouseOn, 1);
    gl.uniform1f(uMouseR, 1.0);
    gl.uniform1f(uColorNum, 4.0);
    gl.uniform1f(uPixelSize, 2.0);

    const observer = new MutationObserver(() => applyThemeColors());
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    let mx = -9999;
    let my = -9999;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.floor(window.innerWidth * dpr);
      const h = Math.floor(window.innerHeight * dpr);
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
      gl.uniform2f(uRes, w, h);
    };

    const onMove = (e: PointerEvent) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      mx = e.clientX * dpr;
      my = e.clientY * dpr;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const start = performance.now();

    const render = (now: number) => {
      gl.uniform1f(uTime, reduced ? 0 : (now - start) * 0.001);
      gl.uniform2f(uMouse, mx, my);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (!reduced) {
        raf = requestAnimationFrame(render);
      }
    };

    raf = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
