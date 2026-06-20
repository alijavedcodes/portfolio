"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

const FRAG = `
precision highp float;
uniform float u_time;
uniform vec2 u_res;
uniform vec2 u_mouse;

vec2 hash22(vec2 p){
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
}
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(dot(hash22(i), f), dot(hash22(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0)), u.x),
    mix(dot(hash22(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0)), dot(hash22(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0)), u.x),
    u.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++){ v += a * noise(p); p *= 2.0; a *= 0.5; }
  return v;
}
void main(){
  vec2 uv = gl_FragCoord.xy / u_res.xy;
  vec2 p = uv;
  p.x *= u_res.x / u_res.y;
  p *= 2.2;
  float t = u_time * 0.07;
  vec2 m = (u_mouse - 0.5) * 0.45;

  vec2 q = vec2(fbm(p + vec2(0.0, t)), fbm(p + vec2(5.2, 1.3) - vec2(0.0, t)));
  vec2 r = vec2(fbm(p + 2.0 * q + vec2(1.7, 9.2) + m), fbm(p + 2.0 * q + vec2(8.3, 2.8) - m));
  float n = clamp(fbm(p + 2.4 * r) * 0.6 + 0.5, 0.0, 1.0);
  float rr = clamp(r.x * 0.5 + 0.5, 0.0, 1.0);
  float qq = clamp(q.y * 0.5 + 0.5, 0.0, 1.0);

  vec3 base = vec3(0.031, 0.039, 0.063);
  vec3 c1 = vec3(0.20, 0.42, 1.00);   // electric blue
  vec3 c2 = vec3(0.56, 0.36, 1.00);   // violet
  vec3 c3 = vec3(0.12, 0.85, 0.92);   // cyan
  vec3 c4 = vec3(0.88, 0.30, 0.96);   // magenta

  vec3 col = mix(c1, c2, smoothstep(0.25, 0.65, n));
  col = mix(col, c3, smoothstep(0.45, 0.85, rr));
  col = mix(col, c4, smoothstep(0.60, 0.95, qq) * 0.55);

  float vfade = smoothstep(0.0, 0.95, uv.y);          // strong at top, fades to base
  float intensity = (0.28 + 0.72 * n) * vfade * 0.92;
  vec3 finalCol = base + col * intensity;
  gl_FragColor = vec4(finalCol, 1.0);
}
`;

export default function ShaderBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false });
    if (!gl) {
      canvas.style.display = "none"; // CSS fallback (sibling) shows instead
      return;
    }

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        console.error("shader error:", gl.getShaderInfoLog(s));
      }
      return s;
    };

    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      canvas.style.display = "none";
      return;
    }
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(prog, "u_time");
    const uRes = gl.getUniformLocation(prog, "u_res");
    const uMouse = gl.getUniformLocation(prog, "u_mouse");

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const resize = () => {
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener("resize", resize);

    const mouse = [0.5, 0.6];
    const target = [0.5, 0.6];
    const onMove = (e: MouseEvent) => {
      target[0] = e.clientX / window.innerWidth;
      target[1] = 1 - e.clientY / window.innerHeight;
    };
    window.addEventListener("mousemove", onMove);

    let raf = 0;
    let running = true; // pause the loop when the hero is scrolled out of view
    const start = performance.now();
    const draw = (now: number) => {
      mouse[0] += (target[0] - mouse[0]) * 0.04;
      mouse[1] += (target[1] - mouse[1]) * 0.04;
      gl.uniform1f(uTime, reduce ? 6.0 : (now - start) / 1000);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform2f(uMouse, mouse[0], mouse[1]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!reduce && running) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    const io = new IntersectionObserver(
      ([entry]) => {
        const was = running;
        running = entry.isIntersecting;
        if (running && !was && !reduce) raf = requestAnimationFrame(draw);
      },
      { threshold: 0 }
    );
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, [reduce]);

  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[135vh] overflow-hidden">
      {/* CSS fallback (only visible if WebGL is unavailable) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(90% 60% at 50% 0%, rgba(91,140,255,0.30), transparent 70%), radial-gradient(60% 50% at 80% 10%, rgba(154,124,255,0.25), transparent 70%)",
        }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" />
      {/* fine grid texture, masked toward the top */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
          backgroundSize: "62px 62px",
          maskImage: "radial-gradient(110% 60% at 50% 0%, #000 35%, transparent 78%)",
          WebkitMaskImage: "radial-gradient(110% 60% at 50% 0%, #000 35%, transparent 78%)",
        }}
      />
      {/* contrast wash so headline stays legible over the gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(8,10,16,0.55) 0%, rgba(8,10,16,0.15) 30%, rgba(8,10,16,0.55) 78%, #080a10 100%)",
        }}
      />
    </div>
  );
}
