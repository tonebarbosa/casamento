'use client';

import React, { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

const VERTEX_SHADER = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;
  varying vec2 v_uv;
  uniform float u_time;
  uniform vec2 u_resolution;

  // Smooth 2D value noise
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 1.95;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = v_uv;
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 st = vec2(uv.x * aspect, uv.y) * 1.15;

    float t = u_time * 0.08;
    float q = fbm(st + vec2(t * 0.6, -t * 0.4));
    float r = fbm(st + 1.6 * q + vec2(-t * 0.35, t * 0.5));
    float blend = smoothstep(0.15, 0.85, r);

    // Warm cotton paper (#FAF8F5), pale botanical sage (#E4E9DC), warm champagne (#EFE4CE)
    vec3 linen = vec3(0.980, 0.973, 0.961);
    vec3 sage = vec3(0.894, 0.914, 0.863);
    vec3 champagne = vec3(0.937, 0.894, 0.808);

    vec3 col = mix(linen, sage, smoothstep(0.2, 0.78, q));
    col = mix(col, champagne, blend * 0.55);

    // Subtle matte grain to avoid banding
    float grain = (hash(gl_FragCoord.xy + fract(u_time)) - 0.5) * 0.018;
    gl_FragColor = vec4(clamp(col + grain, 0.0, 1.0), 1.0);
  }
`;

/**
 * Lightweight WebGL silk-gradient ambient backdrop for inner pages,
 * layered beneath a subtle cotton-paper grain overlay.
 */
export default function AmbientBackdrop() {
  const pathname = usePathname();
  const showShader = pathname !== '/' && pathname !== '/login';
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!showShader) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
    if (!gl) return;

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, 'a_position');
    const timeLoc = gl.getUniformLocation(program, 'u_time');
    const resLoc = gl.getUniformLocation(program, 'u_resolution');

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(window.innerWidth * dpr * 0.5);
      canvas.height = Math.floor(window.innerHeight * dpr * 0.5);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    const start = performance.now();

    const render = (now: number) => {
      const elapsed = reducedMotion ? 0 : (now - start) / 1000;
      gl.useProgram(program);
      gl.enableVertexAttribArray(posLoc);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);
      gl.uniform1f(timeLoc, elapsed);
      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(rafId);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [showShader]);

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-[#FAF8F5]">
      {showShader && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full opacity-85"
          aria-hidden="true"
        />
      )}
      <div className="paper-grain absolute inset-0 opacity-[0.035]" />
    </div>
  );
}
