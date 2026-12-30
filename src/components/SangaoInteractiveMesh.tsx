import React, { useEffect, useRef, useState } from 'react';

interface MacroNode {
  ox: number;
  oy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  alphaMask: number;
}

interface LogoStrandNode {
  ox: number;
  oy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  /** 1 = crisp white #FBFBFB, 2 = crimson #FE0008 */
  kind: 1 | 2;
  /** Index inside fine grid for fast neighbor stroke lookup */
  col: number;
  row: number;
  isEdge: boolean;
}

interface Shockwave {
  x: number;
  y: number;
  radius: number;
  strength: number;
}

interface SangaoInteractiveMeshProps {
  className?: string;
}

/**
 * Refined dual-layer interactive sports-net weave:
 * 1) Open architectural tensioned net lines (macro lattice) across pure #000000 black
 * 2) Ultra-fine woven silk-gauge tramas & knots forming the official Sangão logo
 *    ("San" in #FE0008 crimson + "gão / Redes Esportivas / 4 sports balls" in #FBFBFB)
 * Both layers share smooth Hooke's-law spring physics that flex, ripple, and glow
 * organically in response to cursor movement and clicks.
 */
export const SangaoInteractiveMesh: React.FC<SangaoInteractiveMeshProps> = ({
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 560;
    const H = 316;

    // Layer 1: Architectural open sports-net mesh (refined 22px square tension grid)
    const MACRO_STEP = 22;
    const M_COLS = Math.floor((W - 24) / MACRO_STEP) + 1;
    const M_ROWS = Math.floor((H - 24) / MACRO_STEP) + 1;
    const M_OX = (W - (M_COLS - 1) * MACRO_STEP) / 2;
    const M_OY = (H - (M_ROWS - 1) * MACRO_STEP) / 2;

    // Layer 2: Ultra-fine logo tramas (4.2px crisp high-resolution weave)
    const FINE_STEP = 4.2;
    const F_COLS = Math.floor((W - 36) / FINE_STEP) + 1;
    const F_ROWS = Math.floor((H - 48) / FINE_STEP) + 1;
    const F_OX = (W - (F_COLS - 1) * FINE_STEP) / 2;
    const F_OY = (H - (F_ROWS - 1) * FINE_STEP) / 2;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let macroNodes: MacroNode[] = [];
    let logoNodes: LogoStrandNode[] = [];
    let fineMap: Int32Array = new Int32Array(F_COLS * F_ROWS).fill(-1);
    let rafId = 0;
    let isVisible = true;
    let disposed = false;

    const pointer = {
      x: -999,
      y: -999,
      px: -999,
      py: -999,
      vx: 0,
      vy: 0,
      active: false,
    };

    const waves: Shockwave[] = [];

    const buildMesh = (img: HTMLImageElement | null) => {
      // Build macro tension net
      const mGrid: MacroNode[] = new Array(M_ROWS * M_COLS);
      for (let r = 0; r < M_ROWS; r++) {
        for (let c = 0; c < M_COLS; c++) {
          const ox = M_OX + c * MACRO_STEP;
          const oy = M_OY + r * MACRO_STEP;
          const nx = (ox - W / 2) / (W * 0.52);
          const ny = (oy - H / 2) / (H * 0.54);
          const radial = Math.sqrt(nx * nx * 0.85 + ny * ny * 1.05);
          mGrid[r * M_COLS + c] = {
            ox,
            oy,
            x: ox,
            y: oy,
            vx: 0,
            vy: 0,
            alphaMask: Math.max(0, Math.min(1, 1.18 - radial * 0.92)),
          };
        }
      }
      macroNodes = mGrid;

      // Sample official transparent Sangão PNG into high-precision woven logo strands
      const off = document.createElement('canvas');
      off.width = W;
      off.height = H;
      const octx = off.getContext('2d', { willReadFrequently: true });
      const lNodes: LogoStrandNode[] = [];
      const fMap = new Int32Array(F_COLS * F_ROWS).fill(-1);

      if (octx && img && img.naturalWidth > 0) {
        const targetW = W * 0.84;
        const aspect = img.naturalWidth / img.naturalHeight;
        const targetH = targetW / aspect;
        const dx = (W - targetW) / 2;
        const dy = (H - targetH) / 2;
        octx.clearRect(0, 0, W, H);
        octx.drawImage(img, dx, dy, targetW, targetH);
        const pixels = octx.getImageData(0, 0, W, H).data;

        for (let r = 0; r < F_ROWS; r++) {
          for (let c = 0; c < F_COLS; c++) {
            const ox = F_OX + c * FINE_STEP;
            const oy = F_OY + r * FINE_STEP;
            let alphaSum = 0;
            let redVotes = 0;
            let whiteVotes = 0;

            for (let sy = -1; sy <= 1; sy++) {
              for (let sx = -1; sx <= 1; sx++) {
                const px = Math.max(0, Math.min(W - 1, Math.round(ox + sx)));
                const py = Math.max(0, Math.min(H - 1, Math.round(oy + sy)));
                const i = (py * W + px) * 4;
                const a = pixels[i + 3];
                if (a > 36) {
                  alphaSum += a;
                  if (pixels[i] > 160 && pixels[i + 1] < 80 && pixels[i + 2] < 80) {
                    redVotes += a;
                  } else {
                    whiteVotes += a;
                  }
                }
              }
            }

            if (alphaSum >= 125) {
              const idx = lNodes.length;
              fMap[r * F_COLS + c] = idx;
              lNodes.push({
                ox,
                oy,
                x: ox,
                y: oy,
                vx: 0,
                vy: 0,
                kind: redVotes >= whiteVotes ? 2 : 1,
                col: c,
                row: r,
                isEdge: false,
              });
            }
          }
        }

        // Detect perimeter nodes for fine woven highlight knots
        for (let i = 0; i < lNodes.length; i++) {
          const n = lNodes[i];
          const base = n.row * F_COLS + n.col;
          const left = n.col > 0 ? fMap[base - 1] : -1;
          const right = n.col + 1 < F_COLS ? fMap[base + 1] : -1;
          const up = n.row > 0 ? fMap[base - F_COLS] : -1;
          const down = n.row + 1 < F_ROWS ? fMap[base + F_COLS] : -1;
          if (left < 0 || right < 0 || up < 0 || down < 0) {
            n.isEdge = true;
          }
        }
      }

      logoNodes = lNodes;
      fineMap = fMap;
      setReady(true);
    };

    const stepPhysics = <T extends { ox: number; oy: number; x: number; y: number; vx: number; vy: number }>(
      arr: T[],
      t: number,
      pushAmp: number,
      ambientAmp: number
    ) => {
      const springK = 0.085;
      const damping = 0.82;
      const influenceR = 112;
      const influenceR2 = influenceR * influenceR;

      for (let i = 0; i < arr.length; i++) {
        const n = arr[i];
        const ambientY = Math.sin(n.ox * 0.02 - t * 1.25 + n.oy * 0.011) * ambientAmp;
        const ambientX = Math.cos(n.oy * 0.022 + t * 1.05) * (ambientAmp * 0.6);

        if (pointer.active) {
          const dx = n.x - pointer.x;
          const dy = n.y - pointer.y;
          const dist2 = dx * dx + dy * dy;
          if (dist2 < influenceR2 && dist2 > 0.01) {
            const dist = Math.sqrt(dist2);
            const falloff = 1 - dist / influenceR;
            const smooth = falloff * falloff * (3 - 2 * falloff);
            n.vx += (dx / dist) * smooth * pushAmp * 0.16 + pointer.vx * smooth * 0.15;
            n.vy += (dy / dist) * smooth * pushAmp * 0.16 + pointer.vy * smooth * 0.15;
          }
        }

        for (let w = 0; w < waves.length; w++) {
          const sw = waves[w];
          const dx = n.ox - sw.x;
          const dy = n.oy - sw.y;
          const dist = Math.sqrt(dx * dx + dy * dy) || 1;
          const band = Math.abs(dist - sw.radius);
          if (band < 28) {
            const wf = (1 - band / 28) * sw.strength * 2.1;
            n.vx += (dx / dist) * wf;
            n.vy += (dy / dist) * wf;
          }
        }

        n.vx = (n.vx + (n.ox + ambientX - n.x) * springK) * damping;
        n.vy = (n.vy + (n.oy + ambientY - n.y) * springK) * damping;
        n.x += n.vx;
        n.y += n.vy;
      }
    };

    const draw = (timeMs: number) => {
      if (disposed) return;
      const t = timeMs * 0.001;
      const influenceR = 112;
      const influenceR2 = influenceR * influenceR;

      for (let i = waves.length - 1; i >= 0; i--) {
        waves[i].radius += 5.5;
        waves[i].strength *= 0.94;
        if (waves[i].strength < 0.05 || waves[i].radius > 460) waves.splice(i, 1);
      }

      if (!prefersReduced) {
        pointer.vx *= 0.84;
        pointer.vy *= 0.84;
        stepPhysics(macroNodes, t, 18, 0.75);
        stepPhysics(logoNodes, t, 11, 0.35);
      }

      // Pure #000000 stage
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, W, H);

      // Subtle atmospheric red radial backlight behind "San"
      const centerGlow = ctx.createRadialGradient(W * 0.34, H * 0.46, 8, W * 0.44, H * 0.5, 255);
      centerGlow.addColorStop(0, 'rgba(254, 0, 8, 0.13)');
      centerGlow.addColorStop(0.55, 'rgba(254, 0, 8, 0.03)');
      centerGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = centerGlow;
      ctx.fillRect(0, 0, W, H);

      if (pointer.active) {
        const pGlow = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          4,
          pointer.x,
          pointer.y,
          influenceR * 1.25
        );
        pGlow.addColorStop(0, 'rgba(254, 0, 8, 0.24)');
        pGlow.addColorStop(0.55, 'rgba(254, 0, 8, 0.06)');
        pGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = pGlow;
        ctx.fillRect(0, 0, W, H);
      }

      ctx.lineCap = 'round';

      // LAYER 1: Refined architectural macro sports-net grid (22px open square + diamond diagonals)
      ctx.lineWidth = 0.6;
      ctx.strokeStyle = 'rgba(251, 251, 251, 0.11)';
      ctx.beginPath();
      for (let r = 0; r < M_ROWS; r++) {
        for (let c = 0; c < M_COLS; c++) {
          const idx = r * M_COLS + c;
          const a = macroNodes[idx];
          if (a.alphaMask < 0.05) continue;
          if (c + 1 < M_COLS) {
            const b = macroNodes[idx + 1];
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
          }
          if (r + 1 < M_ROWS) {
            const d = macroNodes[idx + M_COLS];
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(d.x, d.y);
          }
        }
      }
      ctx.stroke();

      // Delicate macro diagonal tramas
      ctx.lineWidth = 0.45;
      ctx.strokeStyle = 'rgba(251, 251, 251, 0.055)';
      ctx.beginPath();
      for (let r = 0; r < M_ROWS - 1; r++) {
        for (let c = 0; c < M_COLS - 1; c++) {
          const idx = r * M_COLS + c;
          const a = macroNodes[idx];
          if (a.alphaMask < 0.15) continue;
          const br = macroNodes[idx + M_COLS + 1];
          const tr = macroNodes[idx + 1];
          const bl = macroNodes[idx + M_COLS];
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(br.x, br.y);
          ctx.moveTo(tr.x, tr.y);
          ctx.lineTo(bl.x, bl.y);
        }
      }
      ctx.stroke();

      // Macro intersection knots (plus red hover energize near pointer)
      for (let i = 0; i < macroNodes.length; i++) {
        const n = macroNodes[i];
        if (n.alphaMask < 0.08) continue;
        let boost = 0;
        if (pointer.active) {
          const dx = n.x - pointer.x;
          const dy = n.y - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < influenceR2) boost = 1 - Math.sqrt(d2) / influenceR;
        }
        ctx.fillStyle =
          boost > 0.12
            ? `rgba(254, 0, 8, ${(0.35 + boost * 0.65).toFixed(2)})`
            : `rgba(251, 251, 251, ${(0.18 * n.alphaMask).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, 1.05 + boost * 1.55, 0, Math.PI * 2);
        ctx.fill();
      }

      // Pointer-energized red tension threads on macro net
      if (pointer.active) {
        ctx.lineWidth = 0.85;
        ctx.strokeStyle = 'rgba(254, 0, 8, 0.48)';
        ctx.beginPath();
        for (let r = 0; r < M_ROWS; r++) {
          for (let c = 0; c < M_COLS; c++) {
            const idx = r * M_COLS + c;
            const a = macroNodes[idx];
            const dx = a.x - pointer.x;
            const dy = a.y - pointer.y;
            if (dx * dx + dy * dy > influenceR2 * 0.92) continue;
            if (c + 1 < M_COLS) {
              const b = macroNodes[idx + 1];
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
            }
            if (r + 1 < M_ROWS) {
              const d = macroNodes[idx + M_COLS];
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(d.x, d.y);
            }
          }
        }
        ctx.stroke();
      }

      // LAYER 2: Ultra-refined fine-gauge woven tramas forming the official Sangão logo
      const drawLogoThreads = (kind: 1 | 2, strokeMain: string, strokeDiag: string) => {
        // Diagonal braided cross-stitch inside logo letters
        ctx.lineWidth = 0.55;
        ctx.strokeStyle = strokeDiag;
        ctx.beginPath();
        for (let i = 0; i < logoNodes.length; i++) {
          const n = logoNodes[i];
          if (n.kind !== kind) continue;
          const base = n.row * F_COLS + n.col;
          if (n.col + 1 < F_COLS && n.row + 1 < F_ROWS) {
            const brIdx = fineMap[base + F_COLS + 1];
            if (brIdx >= 0 && logoNodes[brIdx].kind === kind) {
              ctx.moveTo(n.x, n.y);
              ctx.lineTo(logoNodes[brIdx].x, logoNodes[brIdx].y);
            }
          }
          if (n.col > 0 && n.row + 1 < F_ROWS) {
            const blIdx = fineMap[base + F_COLS - 1];
            if (blIdx >= 0 && logoNodes[blIdx].kind === kind) {
              ctx.moveTo(n.x, n.y);
              ctx.lineTo(logoNodes[blIdx].x, logoNodes[blIdx].y);
            }
          }
        }
        ctx.stroke();

        // Crisp silk-thin orthogonal warp & weft threads forming razor-sharp lettering
        ctx.lineWidth = 0.92;
        ctx.strokeStyle = strokeMain;
        ctx.beginPath();
        for (let i = 0; i < logoNodes.length; i++) {
          const n = logoNodes[i];
          if (n.kind !== kind) continue;
          const base = n.row * F_COLS + n.col;
          if (n.col + 1 < F_COLS) {
            const rIdx = fineMap[base + 1];
            if (rIdx >= 0 && logoNodes[rIdx].kind === kind) {
              ctx.moveTo(n.x, n.y);
              ctx.lineTo(logoNodes[rIdx].x, logoNodes[rIdx].y);
            }
          }
          if (n.row + 1 < F_ROWS) {
            const dIdx = fineMap[base + F_COLS];
            if (dIdx >= 0 && logoNodes[dIdx].kind === kind) {
              ctx.moveTo(n.x, n.y);
              ctx.lineTo(logoNodes[dIdx].x, logoNodes[dIdx].y);
            }
          }
        }
        ctx.stroke();
      };

      drawLogoThreads(2, '#FE0008', 'rgba(254, 0, 8, 0.44)');
      drawLogoThreads(1, '#FBFBFB', 'rgba(251, 251, 251, 0.36)');

      // Delicate woven shimmer knots along logo edges & near cursor
      const sweepX = ((t * 140) % (W + 240)) - 120;
      for (let i = 0; i < logoNodes.length; i++) {
        const n = logoNodes[i];
        let pBoost = 0;
        if (pointer.active) {
          const dx = n.x - pointer.x;
          const dy = n.y - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < influenceR2) pBoost = 1 - Math.sqrt(d2) / influenceR;
        }
        const sheen = prefersReduced ? 0 : Math.max(0, 1 - Math.abs(n.x - sweepX) / 48);
        if (n.isEdge || pBoost > 0.25 || sheen > 0.35) {
          const r = 0.72 + pBoost * 0.75 + sheen * 0.35;
          ctx.fillStyle =
            n.kind === 2
              ? pBoost > 0.4
                ? '#FF4D54'
                : '#FE0008'
              : pBoost > 0.4
                ? '#FFFFFF'
                : 'rgba(251, 251, 251, 0.9)';
          ctx.beginPath();
          ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!prefersReduced && isVisible) {
        rafId = requestAnimationFrame(draw);
      }
    };

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (disposed) return;
      buildMesh(img);
      rafId = requestAnimationFrame(draw);
    };
    img.onerror = () => {
      if (disposed) return;
      buildMesh(null);
      rafId = requestAnimationFrame(draw);
    };
    img.src = '/images/logos/sangao-redes-branca-vermelha.png';

    const toLogical = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: ((clientX - rect.left) / Math.max(1, rect.width)) * W,
        y: ((clientY - rect.top) / Math.max(1, rect.height)) * H,
      };
    };

    const onPointerMove = (e: PointerEvent) => {
      const pt = toLogical(e.clientX, e.clientY);
      if (pointer.active) {
        pointer.vx = Math.max(-22, Math.min(22, pt.x - pointer.px));
        pointer.vy = Math.max(-22, Math.min(22, pt.y - pointer.py));
      }
      pointer.px = pt.x;
      pointer.py = pt.y;
      pointer.x = pt.x;
      pointer.y = pt.y;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.vx = 0;
      pointer.vy = 0;
    };

    const onPointerDown = (e: PointerEvent) => {
      const pt = toLogical(e.clientX, e.clientY);
      waves.push({ x: pt.x, y: pt.y, radius: 6, strength: 2.3 });
    };

    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerleave', onPointerLeave);
    canvas.addEventListener('pointerdown', onPointerDown);

    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined' && containerRef.current) {
      io = new IntersectionObserver(
        ([entry]) => {
          isVisible = entry.isIntersecting;
          if (isVisible && !prefersReduced && macroNodes.length > 0 && !rafId) {
            rafId = requestAnimationFrame(draw);
          } else if (!isVisible && rafId) {
            cancelAnimationFrame(rafId);
            rafId = 0;
          }
        },
        { threshold: 0.05 }
      );
      io.observe(containerRef.current);
    }

    return () => {
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      canvas.removeEventListener('pointerdown', onPointerDown);
      io?.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative w-full aspect-[560/316] bg-black overflow-hidden select-none touch-none ${className}`}
      role="img"
      aria-label="Tramas interativas da rede formando a logomarca Sangão Redes Esportivas"
    >
      {!ready && (
        <div className="absolute inset-0 flex items-center justify-center p-8 bg-black">
          <img
            src="/images/logos/sangao-redes-branca-vermelha.png"
            alt="Sangão Redes Esportivas"
            className="w-[82%] h-auto object-contain opacity-90"
          />
        </div>
      )}
      <canvas
        ref={canvasRef}
        className="w-full h-full block cursor-crosshair"
        aria-hidden="true"
      />
    </div>
  );
};
