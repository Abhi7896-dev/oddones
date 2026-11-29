import React, { useEffect, useRef } from 'react';

/**
 * Dynamic 3D Perspective Canvas Engine for ODD ON≡
 * Projects shaded 3D architectural monoliths, luminous acoustic ≡ bars,
 * and perspective depth grids that morph & shift color smoothly on navigation.
 */
export default function DimensionalBackground({
  activeView = 'home',
  activeCategory = 'all',
  mousePos = { x: 600, y: 300 },
}) {
  const canvasRef = useRef(null);
  const targetSceneRef = useRef({
    camX: 0,
    camY: 0,
    camZ: 500,
    rotX: 0.16,
    rotY: -0.24,
    rotZ: 0.03,
    monolithScaleY: 1.0,
    monolithSpread: 1.0,
    accentR: 212,
    accentG: 164,
    accentB: 78,
    glowR: 168,
    glowG: 112,
    glowB: 38,
    spinBoost: 0,
  });

  const mouseRef = useRef(mousePos);
  useEffect(() => {
    mouseRef.current = mousePos;
  }, [mousePos]);

  useEffect(() => {
    const key =
      activeView === 'collection'
        ? activeCategory === 'specials'
          ? 'specials'
          : activeCategory === 'originals'
          ? 'originals'
          : 'collection'
        : activeView;

    const presets = {
      home: {
        camX: 0,
        camY: 0,
        camZ: 500,
        rotX: 0.16,
        rotY: -0.24,
        rotZ: 0.03,
        monolithScaleY: 1.0,
        monolithSpread: 1.0,
        accentR: 212,
        accentG: 164,
        accentB: 78,
        glowR: 168,
        glowG: 112,
        glowB: 38,
      },
      specials: {
        camX: -45,
        camY: -18,
        camZ: 410,
        rotX: 0.28,
        rotY: 0.48,
        rotZ: -0.07,
        monolithScaleY: 1.48,
        monolithSpread: 0.84,
        accentR: 232,
        accentG: 172,
        accentB: 68,
        glowR: 190,
        glowG: 115,
        glowB: 30,
      },
      originals: {
        camX: 48,
        camY: 14,
        camZ: 540,
        rotX: -0.12,
        rotY: -0.62,
        rotZ: 0.06,
        monolithScaleY: 0.76,
        monolithSpread: 1.28,
        accentR: 235,
        accentG: 224,
        accentB: 202,
        glowR: 175,
        glowG: 160,
        glowB: 135,
      },
      collection: {
        camX: 14,
        camY: -8,
        camZ: 480,
        rotX: 0.18,
        rotY: 0.22,
        rotZ: 0.02,
        monolithScaleY: 1.12,
        monolithSpread: 1.06,
        accentR: 212,
        accentG: 164,
        accentB: 78,
        glowR: 168,
        glowG: 112,
        glowB: 38,
      },
      lookbook: {
        camX: -24,
        camY: 20,
        camZ: 450,
        rotX: -0.16,
        rotY: 0.78,
        rotZ: -0.05,
        monolithScaleY: 1.25,
        monolithSpread: 1.14,
        accentR: 218,
        accentG: 136,
        accentB: 82,
        glowR: 175,
        glowG: 86,
        glowB: 45,
      },
      maison: {
        camX: 0,
        camY: -10,
        camZ: 440,
        rotX: 0.06,
        rotY: 0.0,
        rotZ: 0.0,
        monolithScaleY: 1.55,
        monolithSpread: 0.92,
        accentR: 232,
        accentG: 199,
        accentB: 126,
        glowR: 185,
        glowG: 145,
        glowB: 70,
      },
    };

    const next = presets[key] || presets.home;
    targetSceneRef.current = {
      ...next,
      spinBoost: 0.06,
    };
  }, [activeView, activeCategory]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let animId;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const cur = {
      camX: 0,
      camY: 0,
      camZ: 500,
      rotX: 0.16,
      rotY: -0.24,
      rotZ: 0.03,
      monolithScaleY: 1.0,
      monolithSpread: 1.0,
      accentR: 212,
      accentG: 164,
      accentB: 78,
      glowR: 168,
      glowG: 112,
      glowB: 38,
      spinAccum: 0,
    };

    // 3D Acoustic ≡ Slabs (signature ODD ON≡ geometry)
    const acousticSlabs = [
      { yOffset: -92, zOffset: -45, w: 280, h: 16, d: 34 },
      { yOffset: 0, zOffset: 10, w: 320, h: 16, d: 34 },
      { yOffset: 92, zOffset: 65, w: 260, h: 16, d: 34 },
    ];

    // Flanking 3D Architectural Monolith Prisms
    const monoliths = [
      { x: -320, y: 0, z: -110, w: 74, h: 350, d: 74 },
      { x: 320, y: 20, z: -85, w: 74, h: 320, d: 74 },
      { x: -165, y: -35, z: -240, w: 50, h: 250, d: 50 },
      { x: 185, y: 35, z: -220, w: 50, h: 270, d: 50 },
    ];

    const particles = Array.from({ length: 48 }, (_, i) => ({
      x: ((i * 197) % 1000) - 500,
      y: ((i * 313) % 700) - 350,
      z: ((i * 149) % 600) - 300,
      size: (i % 3) * 0.7 + 0.9,
      speed: (i % 5) * 0.14 + 0.18,
    }));

    const project = (x, y, z, rx, ry, rz) => {
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;

      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;

      const cosZ = Math.cos(rz);
      const sinZ = Math.sin(rz);
      const x3 = x1 * cosZ - y2 * sinZ;
      const y3 = x1 * sinZ + y2 * cosZ;

      const fov = 680;
      const dz = z2 + cur.camZ;
      if (dz <= 40) return null;
      const scale = fov / dz;

      return {
        x: width * 0.5 + (x3 - cur.camX) * scale,
        y: height * 0.5 + (y3 - cur.camY) * scale,
        scale,
        depth: dz,
      };
    };

    const drawBox3D = (cx, cy, cz, w, h, d, rx, ry, rz, strokeColor, frontFill, sideFill, lineWidth = 1.1) => {
      const hw = w * 0.5;
      const hh = h * 0.5;
      const hd = d * 0.5;

      const corners = [
        [-hw, -hh, -hd],
        [hw, -hh, -hd],
        [hw, hh, -hd],
        [-hw, hh, -hd],
        [-hw, -hh, hd],
        [hw, -hh, hd],
        [hw, hh, hd],
        [-hw, hh, hd],
      ].map(([vx, vy, vz]) => project(cx + vx, cy + vy, cz + vz, rx, ry, rz));

      if (corners.some((c) => !c)) return;

      // Translucent front & side faces for realistic 3D volume
      if (frontFill) {
        ctx.fillStyle = frontFill;
        ctx.beginPath();
        ctx.moveTo(corners[4].x, corners[4].y);
        ctx.lineTo(corners[5].x, corners[5].y);
        ctx.lineTo(corners[6].x, corners[6].y);
        ctx.lineTo(corners[7].x, corners[7].y);
        ctx.closePath();
        ctx.fill();
      }

      if (sideFill) {
        ctx.fillStyle = sideFill;
        ctx.beginPath();
        ctx.moveTo(corners[1].x, corners[1].y);
        ctx.lineTo(corners[5].x, corners[5].y);
        ctx.lineTo(corners[6].x, corners[6].y);
        ctx.lineTo(corners[2].x, corners[2].y);
        ctx.closePath();
        ctx.fill();
      }

      const edges = [
        [0, 1], [1, 2], [2, 3], [3, 0],
        [4, 5], [5, 6], [6, 7], [7, 4],
        [0, 4], [1, 5], [2, 6], [3, 7],
      ];

      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = lineWidth;
      ctx.beginPath();
      for (const [a, b] of edges) {
        ctx.moveTo(corners[a].x, corners[a].y);
        ctx.lineTo(corners[b].x, corners[b].y);
      }
      ctx.stroke();
    };

    let t = 0;
    const render = () => {
      t += 0.008;
      const target = targetSceneRef.current;

      const lerp = 0.05;
      cur.camX += (target.camX - cur.camX) * lerp;
      cur.camY += (target.camY - cur.camY) * lerp;
      cur.camZ += (target.camZ - cur.camZ) * lerp;
      cur.rotX += (target.rotX - cur.rotX) * lerp;
      cur.rotY += (target.rotY - cur.rotY) * lerp;
      cur.rotZ += (target.rotZ - cur.rotZ) * lerp;
      cur.monolithScaleY += (target.monolithScaleY - cur.monolithScaleY) * lerp;
      cur.monolithSpread += (target.monolithSpread - cur.monolithSpread) * lerp;
      cur.accentR += (target.accentR - cur.accentR) * lerp;
      cur.accentG += (target.accentG - cur.accentG) * lerp;
      cur.accentB += (target.accentB - cur.accentB) * lerp;
      cur.glowR += (target.glowR - cur.glowR) * lerp;
      cur.glowG += (target.glowG - cur.glowG) * lerp;
      cur.glowB += (target.glowB - cur.glowB) * lerp;

      cur.spinAccum += target.spinBoost;
      target.spinBoost *= 0.92;

      const mx = ((mouseRef.current?.x || width * 0.5) / width - 0.5) * 0.22;
      const my = ((mouseRef.current?.y || height * 0.5) / height - 0.5) * 0.14;

      const rx = cur.rotX - my + Math.sin(t * 0.6) * 0.035;
      const ry = cur.rotY + mx + Math.cos(t * 0.45) * 0.06 + cur.spinAccum * 0.42;
      const rz = cur.rotZ;

      ctx.clearRect(0, 0, width, height);

      const r = Math.round(cur.accentR);
      const g = Math.round(cur.accentG);
      const b = Math.round(cur.accentB);
      const gr = Math.round(cur.glowR);
      const gg = Math.round(cur.glowG);
      const gb = Math.round(cur.glowB);

      // 0. Volumetric 3D Core Aura behind the acoustic sculpture
      const centerProj = project(0, 0, 0, rx, ry, rz);
      if (centerProj) {
        const grad = ctx.createRadialGradient(
          centerProj.x,
          centerProj.y,
          10,
          centerProj.x,
          centerProj.y,
          Math.max(width, height) * 0.42
        );
        grad.addColorStop(0, `rgba(${gr}, ${gg}, ${gb}, 0.14)`);
        grad.addColorStop(0.45, `rgba(${gr}, ${gg}, ${gb}, 0.045)`);
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      // 1. 3D Perspective Floor Architectural Grid
      ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, 0.11)`;
      ctx.lineWidth = 0.85;
      for (let gx = -520; gx <= 520; gx += 130) {
        const p1 = project(gx * cur.monolithSpread, 240, -420, rx, ry, rz);
        const p2 = project(gx * cur.monolithSpread, 240, 260, rx, ry, rz);
        if (p1 && p2) {
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }
      for (let gz = -390; gz <= 260; gz += 130) {
        const p1 = project(-520 * cur.monolithSpread, 240, gz, rx, ry, rz);
        const p2 = project(520 * cur.monolithSpread, 240, gz, rx, ry, rz);
        if (p1 && p2) {
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }

      // 2. Flanking 3D Architectural Monoliths
      for (const m of monoliths) {
        drawBox3D(
          m.x * cur.monolithSpread,
          m.y,
          m.z,
          m.w,
          m.h * cur.monolithScaleY,
          m.d,
          rx,
          ry,
          rz,
          `rgba(${r}, ${g}, ${b}, 0.28)`,
          `rgba(${r}, ${g}, ${b}, 0.04)`,
          `rgba(${r}, ${g}, ${b}, 0.07)`,
          1.0
        );
      }

      // 3. Signature Floating 3D Acoustic ≡ Bars
      acousticSlabs.forEach((slab, idx) => {
        const driftY = Math.sin(t * 1.1 + idx * 1.3) * 10;
        drawBox3D(
          0,
          slab.yOffset + driftY,
          slab.zOffset,
          slab.w * cur.monolithSpread,
          slab.h,
          slab.d,
          rx,
          ry,
          rz,
          `rgba(${r}, ${g}, ${b}, 0.48)`,
          `rgba(${r}, ${g}, ${b}, 0.08)`,
          `rgba(${r}, ${g}, ${b}, 0.14)`,
          1.25
        );
      });

      // 4. Floating 3D Depth Particles
      for (const p of particles) {
        const py = ((p.y + t * 18 * p.speed + 350) % 700) - 350;
        const proj = project(p.x * cur.monolithSpread, py, p.z, rx, ry, rz);
        if (!proj) continue;
        const alpha = Math.max(0.08, Math.min(0.45, (650 - proj.depth) / 1100));
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(proj.x, proj.y, p.size * proj.scale, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[1] mix-blend-screen opacity-90"
    />
  );
}
