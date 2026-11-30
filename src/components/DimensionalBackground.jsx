import React, { useEffect, useRef } from 'react';

/**
 * Dynamic 3D Perspective Canvas Engine for ODD ON≡
 * Renders distinct 3D geometric sculptures & motion choreography per page:
 * - home: Floating Acoustic ≡ Horizon + Orbital Rings
 * - specials: Sculptural 3D Octahedra & Vertical Monoliths
 * - originals: Parametric 3D Woven Loom Wave Mesh
 * - lookbook: Orbiting 3D Gallery Aperture Frames
 * - maison: Poised 3D Geodesic Polyhedron + Sanctuary Pillars
 */
export default function DimensionalBackground({
  activeView = 'home',
  activeCategory = 'all',
  mousePos = { x: 600, y: 300 },
}) {
  const canvasRef = useRef(null);
  const modeRef = useRef('home');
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
          : 'home'
        : activeView;
    modeRef.current = key;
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

    const palettes = {
      home: { r: 221, g: 214, b: 203 },
      specials: { r: 232, g: 225, b: 213 },
      originals: { r: 196, g: 189, b: 178 },
      lookbook: { r: 212, g: 205, b: 194 },
      maison: { r: 242, g: 237, b: 228 },
    };

    const curColor = { r: 221, g: 214, b: 203 };

    const project = (x, y, z, rx, ry, rz, camZ = 520) => {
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
      const dz = z2 + camZ;
      if (dz <= 40) return null;
      const scale = fov / dz;

      return {
        x: width * 0.5 + x3 * scale,
        y: height * 0.5 + y3 * scale,
        scale,
        depth: dz,
      };
    };

    const drawEdges = (pts, edges, stroke, lineWidth = 1.0) => {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth;
      ctx.beginPath();
      for (const [a, b] of edges) {
        if (!pts[a] || !pts[b]) continue;
        ctx.moveTo(pts[a].x, pts[a].y);
        ctx.lineTo(pts[b].x, pts[b].y);
      }
      ctx.stroke();
    };

    const drawOctahedron = (cx, cy, cz, size, rx, ry, rz, stroke, fill) => {
      const verts = [
        [0, -size * 1.35, 0],
        [size, 0, 0],
        [0, 0, size],
        [-size, 0, 0],
        [0, 0, -size],
        [0, size * 1.35, 0],
      ].map(([vx, vy, vz]) => project(cx + vx, cy + vy, cz + vz, rx, ry, rz));

      if (verts.some((v) => !v)) return;

      if (fill) {
        ctx.fillStyle = fill;
        ctx.beginPath();
        ctx.moveTo(verts[0].x, verts[0].y);
        ctx.lineTo(verts[1].x, verts[1].y);
        ctx.lineTo(verts[2].x, verts[2].y);
        ctx.closePath();
        ctx.fill();
      }

      const edges = [
        [0, 1], [0, 2], [0, 3], [0, 4],
        [5, 1], [5, 2], [5, 3], [5, 4],
        [1, 2], [2, 3], [3, 4], [4, 1],
      ];
      drawEdges(verts, edges, stroke, 1.15);
    };

    const drawRing3D = (cx, cy, cz, radius, segments, rx, ry, rz, stroke) => {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 0.95;
      ctx.beginPath();
      let started = false;
      for (let i = 0; i <= segments; i++) {
        const a = (i / segments) * Math.PI * 2;
        const p = project(
          cx + Math.cos(a) * radius,
          cy + Math.sin(a) * radius,
          cz,
          rx,
          ry,
          rz
        );
        if (!p) continue;
        if (!started) {
          ctx.moveTo(p.x, p.y);
          started = true;
        } else {
          ctx.lineTo(p.x, p.y);
        }
      }
      ctx.stroke();
    };

    const drawFrame3D = (cx, cy, cz, w, h, rx, ry, rz, stroke, fill) => {
      const hw = w * 0.5;
      const hh = h * 0.5;
      const pts = [
        [-hw, -hh, 0],
        [hw, -hh, 0],
        [hw, hh, 0],
        [-hw, hh, 0],
      ].map(([vx, vy, vz]) => project(cx + vx, cy + vy, cz + vz, rx, ry, rz));

      if (pts.some((p) => !p)) return;
      if (fill) {
        ctx.fillStyle = fill;
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        ctx.lineTo(pts[1].x, pts[1].y);
        ctx.lineTo(pts[2].x, pts[2].y);
        ctx.lineTo(pts[3].x, pts[3].y);
        ctx.closePath();
        ctx.fill();
      }
      drawEdges(pts, [[0, 1], [1, 2], [2, 3], [3, 0]], stroke, 1.0);
    };

    const particles = Array.from({ length: 40 }, (_, i) => ({
      x: ((i * 197) % 900) - 450,
      y: ((i * 313) % 640) - 320,
      z: ((i * 149) % 520) - 260,
      size: (i % 3) * 0.6 + 0.8,
      speed: (i % 5) * 0.12 + 0.15,
    }));

    let t = 0;
    const render = () => {
      t += 0.008;
      const mode = modeRef.current || 'home';
      const targetPal = palettes[mode] || palettes.home;

      curColor.r += (targetPal.r - curColor.r) * 0.05;
      curColor.g += (targetPal.g - curColor.g) * 0.05;
      curColor.b += (targetPal.b - curColor.b) * 0.05;

      const r = Math.round(curColor.r);
      const g = Math.round(curColor.g);
      const b = Math.round(curColor.b);

      const mx = ((mouseRef.current?.x || width * 0.5) / width - 0.5) * 0.22;
      const my = ((mouseRef.current?.y || height * 0.5) / height - 0.5) * 0.14;

      ctx.clearRect(0, 0, width, height);

      // Soft ambient 3D core glow
      const grad = ctx.createRadialGradient(
        width * 0.5 + mx * 140,
        height * 0.48 + my * 100,
        15,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.45
      );
      grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.11)`);
      grad.addColorStop(0.5, `rgba(${r}, ${g}, ${b}, 0.03)`);
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // ── DISTINCT 3D GEOMETRY PER PAGE ──
      if (mode === 'specials') {
        // SPECIALS: Floating Sculptural 3D Octahedra (diamond prisms)
        const rotY = t * 0.35 + mx;
        const rotX = 0.25 - my;
        drawOctahedron(-240, Math.sin(t) * 18, -60, 75, rotX, rotY, 0.1, `rgba(${r},${g},${b},0.34)`, `rgba(${r},${g},${b},0.05)`);
        drawOctahedron(250, Math.cos(t * 0.9) * 20, -40, 88, -rotX, -rotY * 0.8, -0.1, `rgba(${r},${g},${b},0.34)`, `rgba(${r},${g},${b},0.05)`);
        drawOctahedron(0, -10 + Math.sin(t * 0.7) * 12, -180, 125, rotX * 0.5, rotY * 0.6, 0, `rgba(${r},${g},${b},0.22)`, `rgba(${r},${g},${b},0.03)`);
      } else if (mode === 'originals') {
        // ORIGINALS: Parametric 3D Woven Silk/Loom Wave Mesh
        const cols = 14;
        const rows = 8;
        const spacingX = 68;
        const spacingZ = 56;
        const rx = 0.55 - my * 0.6;
        const ry = mx * 0.7 + Math.sin(t * 0.3) * 0.12;

        const grid = [];
        for (let iz = 0; iz < rows; iz++) {
          const rowPts = [];
          for (let ix = 0; ix < cols; ix++) {
            const wx = (ix - (cols - 1) * 0.5) * spacingX;
            const wz = (iz - (rows - 1) * 0.5) * spacingZ;
            const wy =
              110 +
              Math.sin(ix * 0.55 + t * 1.4) * 24 +
              Math.cos(iz * 0.7 + t * 1.1) * 18;
            rowPts.push(project(wx, wy, wz, rx, ry, 0, 560));
          }
          grid.push(rowPts);
        }

        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, 0.24)`;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        for (let iz = 0; iz < rows; iz++) {
          for (let ix = 0; ix < cols; ix++) {
            const p = grid[iz][ix];
            if (!p) continue;
            if (ix < cols - 1 && grid[iz][ix + 1]) {
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(grid[iz][ix + 1].x, grid[iz][ix + 1].y);
            }
            if (iz < rows - 1 && grid[iz + 1][ix]) {
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(grid[iz + 1][ix].x, grid[iz + 1][ix].y);
            }
          }
        }
        ctx.stroke();
      } else if (mode === 'lookbook') {
        // LOOKBOOK: Orbiting 3D Gallery Aperture Frames
        for (let i = 0; i < 4; i++) {
          const angle = t * 0.32 + (i * Math.PI) / 2;
          const fx = Math.cos(angle) * 220;
          const fz = Math.sin(angle) * 150 - 80;
          const fy = Math.sin(t * 0.8 + i) * 22;
          drawFrame3D(
            fx,
            fy,
            fz,
            150,
            205,
            -my * 0.8,
            angle + mx,
            0.05 * (i % 2 === 0 ? 1 : -1),
            `rgba(${r},${g},${b},0.32)`,
            `rgba(${r},${g},${b},0.035)`
          );
        }
      } else if (mode === 'maison') {
        // MAISON: Poised Geodesic Rings + Sanctuary Vertical Axes
        const rx = 0.35 - my;
        const ry = t * 0.25 + mx;
        drawRing3D(0, 0, -40, 210, 48, rx, ry, 0, `rgba(${r},${g},${b},0.28)`);
        drawRing3D(0, 0, -40, 165, 48, rx + 0.8, -ry * 1.1, 0.4, `rgba(${r},${g},${b},0.22)`);
        drawRing3D(0, 0, -40, 120, 48, -rx, ry * 0.7, -0.5, `rgba(${r},${g},${b},0.32)`);
      } else {
        // HOME: Signature Floating 3D Acoustic ≡ Bars + Orbital Ring
        const rx = 0.18 - my;
        const ry = -0.22 + mx + Math.sin(t * 0.4) * 0.12;
        drawRing3D(0, 0, -60, 260, 56, 1.15 - my * 0.5, t * 0.18 + mx, 0.1, `rgba(${r},${g},${b},0.16)`);
        [-88, 0, 88].forEach((yOff, idx) => {
          const w = idx === 1 ? 260 : 300;
          const h = 10;
          const d = 22;
          const drift = Math.sin(t * 1.1 + idx * 1.3) * 8;
          const hw = w * 0.5;
          const hh = h * 0.5;
          const hd = d * 0.5;
          const corners = [
            [-hw, -hh, -hd], [hw, -hh, -hd], [hw, hh, -hd], [-hw, hh, -hd],
            [-hw, -hh, hd], [hw, -hh, hd], [hw, hh, hd], [-hw, hh, hd],
          ].map(([vx, vy, vz]) => project(vx, yOff + drift + vy, vz, rx, ry, 0));
          if (!corners.some((c) => !c)) {
            drawEdges(
              corners,
              [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]],
              `rgba(${r},${g},${b},0.42)`,
              1.15
            );
          }
        });
      }

      // Depth dust motes across all pages
      for (const p of particles) {
        const py = ((p.y + t * 18 * p.speed + 320) % 640) - 320;
        const proj = project(p.x, py, p.z, -my * 0.4, mx * 0.4, 0, 520);
        if (!proj) continue;
        const alpha = Math.max(0.08, Math.min(0.4, (650 - proj.depth) / 1150));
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
