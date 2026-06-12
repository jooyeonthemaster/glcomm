"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * three.js 파티클 필드 — 압도적 배경 연출의 베이스 레이어.
 * mode:
 *  "dust"  — 따뜻한 먼지 입자가 느리게 부유 (라이트 씬 히어로/피날레)
 *  "storm" — 어둠 속에서 빠르고 불안하게 소용돌이 (위협 씬)
 *  "web"   — 입자 + 근접 입자간 라인 연결 (관계/네트워크 씬)
 * 마우스 패럴랙스 내장. 부모가 relative 필수 — absolute 로 채운다.
 */
export default function Particles({
  mode = "dust",
  color = "#d04a02",
  density = 320,
  opacity = 0.55,
  className = "",
}: {
  mode?: "dust" | "storm" | "web";
  color?: string;
  density?: number;
  opacity?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const W = el.clientWidth || window.innerWidth;
    const H = el.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 100);
    camera.position.z = 14;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.appendChild(renderer.domElement);

    // 결정적 의사난수 (hydration/리렌더 무관)
    const rand = (i: number, salt: number) =>
      (((i * 9301 + salt * 49297) % 233280) / 233280) * 2 - 1;

    const N = density;
    const positions = new Float32Array(N * 3);
    const speeds = new Float32Array(N);
    const spread = mode === "web" ? 11 : 16;
    for (let i = 0; i < N; i++) {
      positions[i * 3] = rand(i, 1) * spread;
      positions[i * 3 + 1] = rand(i, 2) * spread * 0.62;
      positions[i * 3 + 2] = rand(i, 3) * 6;
      speeds[i] = 0.18 + Math.abs(rand(i, 4)) * 0.85;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const c = new THREE.Color(color);
    const mat = new THREE.PointsMaterial({
      color: c,
      size: mode === "storm" ? 0.07 : 0.085,
      transparent: true,
      opacity,
      sizeAttenuation: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const points = new THREE.Points(geo, mat);
    scene.add(points);

    // web 모드: 근접 입자 라인
    let lines: THREE.LineSegments | null = null;
    let linePositions: Float32Array | null = null;
    if (mode === "web") {
      const maxLinks = N * 4;
      linePositions = new Float32Array(maxLinks * 6);
      const lineGeo = new THREE.BufferGeometry();
      lineGeo.setAttribute(
        "position",
        new THREE.BufferAttribute(linePositions, 3)
      );
      const lineMat = new THREE.LineBasicMaterial({
        color: c,
        transparent: true,
        opacity: opacity * 0.35,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      lines = new THREE.LineSegments(lineGeo, lineMat);
      scene.add(lines);
    }

    let mouseX = 0;
    let mouseY = 0;
    const onMouse = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMouse);

    let raf = 0;
    let t = 0;
    const speed = mode === "storm" ? 2.4 : 0.55;

    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (document.hidden) return;
      t += 0.004 * speed;

      const pos = geo.attributes.position.array as Float32Array;
      for (let i = 0; i < N; i++) {
        const ix = i * 3;
        if (mode === "storm") {
          pos[ix] += Math.sin(t * 2 + i) * 0.008 * speeds[i];
          pos[ix + 1] += 0.014 * speeds[i];
          if (pos[ix + 1] > spread * 0.62) pos[ix + 1] = -spread * 0.62;
        } else {
          pos[ix + 1] += Math.sin(t + i * 0.7) * 0.0016 * speeds[i];
          pos[ix] += Math.cos(t * 0.6 + i * 1.3) * 0.0014 * speeds[i];
        }
      }
      geo.attributes.position.needsUpdate = true;

      if (mode === "web" && lines && linePositions) {
        let li = 0;
        const limit = 2.4;
        for (let i = 0; i < N && li < linePositions.length - 6; i++) {
          for (let j = i + 1; j < Math.min(i + 24, N); j++) {
            const dx = pos[i * 3] - pos[j * 3];
            const dy = pos[i * 3 + 1] - pos[j * 3 + 1];
            const dz = pos[i * 3 + 2] - pos[j * 3 + 2];
            if (dx * dx + dy * dy + dz * dz < limit * limit) {
              linePositions[li++] = pos[i * 3];
              linePositions[li++] = pos[i * 3 + 1];
              linePositions[li++] = pos[i * 3 + 2];
              linePositions[li++] = pos[j * 3];
              linePositions[li++] = pos[j * 3 + 1];
              linePositions[li++] = pos[j * 3 + 2];
              if (li >= linePositions.length - 6) break;
            }
          }
        }
        for (let z = li; z < linePositions.length; z++) linePositions[z] = 0;
        (lines.geometry.attributes.position as THREE.BufferAttribute).needsUpdate =
          true;
      }

      // 마우스 패럴랙스 (부드럽게 추적)
      points.rotation.y += (mouseX * 0.08 - points.rotation.y) * 0.03;
      points.rotation.x += (mouseY * 0.05 - points.rotation.x) * 0.03;
      if (lines) {
        lines.rotation.copy(points.rotation);
      }

      renderer.render(scene, camera);
    };
    tick();

    const onResize = () => {
      const w = el.clientWidth || window.innerWidth;
      const h = el.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouse);
      geo.dispose();
      mat.dispose();
      if (lines) {
        lines.geometry.dispose();
        (lines.material as THREE.Material).dispose();
      }
      renderer.dispose();
      el.removeChild(renderer.domElement);
    };
  }, [mode, color, density, opacity]);

  return (
    <div
      ref={ref}
      className={`pointer-events-none absolute inset-0 ${className}`}
      aria-hidden
    />
  );
}
