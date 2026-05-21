"use client";

import { useEffect, useRef } from "react";

/* ─── Particle shape ──────────────────────────────────────────────────────── */
interface Particle {
  ox: number; // original x
  oy: number; // original y
  x: number;
  y: number;
  vx: number; // velocity x (sand-wind direction)
  vy: number; // velocity y
  r: number;  // size
  color: [number, number, number]; // rgb
}

/* ─── Internal coordinate space (scaled to canvas SIZE at render time) ─────── */
const COORD = 500;
const SIZE  = 420; // canvas pixel size
const K     = SIZE / COORD; // scale factor

const X = (v: number) => v * K;

/* ──────────────────────────────────────────────────────────────────────────── */
/*  DRAW ANUBIS LOGO                                                            */
/*  Egyptian jackal-head profile facing left, inside a circle.                 */
/* ──────────────────────────────────────────────────────────────────────────── */
function drawAnubisLogo(ctx: CanvasRenderingContext2D, rotation: number) {
  ctx.clearRect(0, 0, SIZE, SIZE);

  // ── Apply rotation around canvas centre ──────────────────────────────────
  ctx.save();
  ctx.translate(SIZE / 2, SIZE / 2);
  ctx.rotate(rotation);
  ctx.translate(-SIZE / 2, -SIZE / 2);

  // ── Background circle ────────────────────────────────────────────────────
  ctx.beginPath();
  ctx.arc(X(250), X(250), X(232), 0, Math.PI * 2);
  ctx.fillStyle = "#0a0a0a";
  ctx.fill();

  ctx.beginPath();
  ctx.arc(X(250), X(250), X(232), 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(201,168,76,0.35)";
  ctx.lineWidth = X(1.8);
  ctx.stroke();

  // ── Gold stroke defaults ─────────────────────────────────────────────────
  ctx.strokeStyle = "#c9a84c";
  ctx.fillStyle   = "#c9a84c";
  ctx.lineCap     = "round";
  ctx.lineJoin    = "round";

  // ── Front ear (more forward / left in profile) ───────────────────────────
  ctx.lineWidth = X(2.8);
  ctx.beginPath();
  ctx.moveTo(X(148), X(168));
  ctx.lineTo(X(126), X(62));
  ctx.lineTo(X(162), X(90));
  ctx.lineTo(X(168), X(162));
  ctx.stroke();

  // ── Top bridge between ears ──────────────────────────────────────────────
  ctx.lineWidth = X(2.0);
  ctx.beginPath();
  ctx.moveTo(X(162), X(90));
  ctx.quadraticCurveTo(X(192), X(74), X(220), X(80));
  ctx.stroke();

  // ── Back ear (slightly wider, angled back) ───────────────────────────────
  ctx.lineWidth = X(2.8);
  ctx.beginPath();
  ctx.moveTo(X(205), X(152));
  ctx.lineTo(X(215), X(48));
  ctx.lineTo(X(248), X(76));
  ctx.lineTo(X(248), X(146));
  ctx.stroke();

  // ── Head outline: front-ear base → forehead → snout tip ─────────────────
  ctx.lineWidth = X(2.8);
  ctx.beginPath();
  ctx.moveTo(X(148), X(168));
  ctx.bezierCurveTo(X(140), X(186), X(125), X(205), X(108), X(222));
  ctx.bezierCurveTo(X(90),  X(238), X(72),  X(248), X(54),  X(254));
  ctx.stroke();

  // ── Snout tip (rounded end) ──────────────────────────────────────────────
  ctx.lineWidth = X(2.8);
  ctx.beginPath();
  ctx.moveTo(X(54), X(254));
  ctx.lineTo(X(54), X(275));
  ctx.stroke();

  // ── Lower jaw ───────────────────────────────────────────────────────────
  ctx.beginPath();
  ctx.moveTo(X(54), X(275));
  ctx.bezierCurveTo(X(70),  X(290), X(100), X(302), X(140), X(314));
  ctx.bezierCurveTo(X(165), X(324), X(188), X(338), X(205), X(345));
  ctx.stroke();

  // ── Upper snout shadow line (subtle) ─────────────────────────────────────
  ctx.lineWidth = X(1.5);
  ctx.globalAlpha = 0.55;
  ctx.beginPath();
  ctx.moveTo(X(54), X(254));
  ctx.lineTo(X(100), X(245));
  ctx.stroke();
  ctx.globalAlpha = 1;

  // ── Back of skull: back ear → neck → chest connection ───────────────────
  ctx.lineWidth = X(2.8);
  ctx.beginPath();
  ctx.moveTo(X(248), X(146));
  ctx.bezierCurveTo(X(280), X(158), X(300), X(182), X(308), X(218));
  ctx.bezierCurveTo(X(315), X(255), X(310), X(296), X(292), X(330));
  ctx.bezierCurveTo(X(272), X(362), X(240), X(378), X(208), X(380));
  ctx.lineTo(X(205), X(345));
  ctx.stroke();

  // ── Eye (elongated Egyptian almond) ─────────────────────────────────────
  ctx.lineWidth = X(2.1);
  ctx.beginPath();
  ctx.moveTo(X(116), X(210));
  ctx.bezierCurveTo(X(125), X(199), X(146), X(196), X(158), X(203));
  ctx.bezierCurveTo(X(168), X(210), X(166), X(221), X(156), X(226));
  ctx.bezierCurveTo(X(143), X(233), X(124), X(228), X(116), X(222));
  ctx.bezierCurveTo(X(110), X(217), X(110), X(212), X(116), X(210));
  ctx.stroke();

  // ── Kohl extension line ──────────────────────────────────────────────────
  ctx.lineWidth = X(1.6);
  ctx.beginPath();
  ctx.moveTo(X(158), X(213));
  ctx.lineTo(X(180), X(208));
  ctx.stroke();

  // ── Pupil dot ────────────────────────────────────────────────────────────
  ctx.beginPath();
  ctx.arc(X(139), X(214), X(4), 0, Math.PI * 2);
  ctx.fill();

  // ── Nostril ──────────────────────────────────────────────────────────────
  ctx.lineWidth = X(1.5);
  ctx.beginPath();
  ctx.arc(X(60), X(264), X(4), 0, Math.PI * 2);
  ctx.stroke();

  // ── Nemes headdress — horizontal stripes (right side) ───────────────────
  // Each stripe: [x1, y1, x2, y2]
  const stripes: [number, number, number, number][] = [
    [252, 202, 412, 220],
    [256, 225, 418, 244],
    [260, 248, 422, 268],
    [262, 271, 422, 292],
    [260, 294, 418, 315],
    [255, 317, 408, 338],
    [246, 340, 392, 360],
  ];

  ctx.lineWidth = X(1.6);
  ctx.globalAlpha = 0.88;
  for (const [x1, y1, x2, y2] of stripes) {
    ctx.beginPath();
    ctx.moveTo(X(x1), X(y1));
    ctx.lineTo(X(x2), X(y2));
    ctx.stroke();
  }

  // ── Right border of nemes (connecting stripe ends) ───────────────────────
  ctx.lineWidth = X(1.6);
  ctx.beginPath();
  ctx.moveTo(X(412), X(220));
  ctx.bezierCurveTo(X(428), X(250), X(428), X(295), X(412), X(320));
  ctx.bezierCurveTo(X(402), X(342), X(395), X(356), X(380), X(368));
  ctx.stroke();

  ctx.globalAlpha = 1;
  ctx.restore();
}

/* ──────────────────────────────────────────────────────────────────────────── */
/*  COMPONENT                                                                   */
/* ──────────────────────────────────────────────────────────────────────────── */
export function AnubisDisintegrateLogo() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width  = SIZE;
    canvas.height = SIZE;
    const ctx = canvas.getContext("2d")!;

    let rotation = 0;               // current logo rotation (radians)
    let particles: Particle[] = []; // sampled when disintegration starts
    let captured  = false;          // have we sampled pixels yet?
    let raf: number;

    /* Sample every STEP-th pixel from the current canvas frame */
    function captureParticles() {
      const STEP = 3;
      const { data } = ctx.getImageData(0, 0, SIZE, SIZE);
      const pts: Particle[] = [];

      for (let py = 0; py < SIZE; py += STEP) {
        for (let px = 0; px < SIZE; px += STEP) {
          const i = (py * SIZE + px) * 4;
          if (data[i + 3] < 30) continue; // skip transparent

          // Wind direction: mostly upward, randomised spread
          const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.5;
          const speed = 0.7 + Math.random() * 2.8;

          pts.push({
            ox: px, oy: py,
            x: px,  y: py,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            r: STEP * (0.55 + Math.random() * 0.55),
            color: [data[i], data[i + 1], data[i + 2]],
          });
        }
      }

      return pts;
    }

    function animate() {
      const scrollProg = Math.min(
        1,
        Math.max(0, window.scrollY / (window.innerHeight * 0.55))
      );

      ctx.clearRect(0, 0, SIZE, SIZE);

      if (scrollProg < 0.02) {
        /* ── Normal state: rotate logo slowly ──────────────────────────── */
        rotation += 0.0014;
        drawAnubisLogo(ctx, rotation);
        captured = false; // reset so next disintegration re-samples
      } else {
        /* ── Disintegration state ──────────────────────────────────────── */
        if (!captured) {
          // Draw one last frame to sample pixels from current rotation
          drawAnubisLogo(ctx, rotation);
          particles = captureParticles();
          captured  = true;
        }

        const t = Math.min(1, (scrollProg - 0.02) / 0.98); // normalise 0→1

        for (const p of particles) {
          const alpha = Math.max(0, 1 - t * 1.55);
          if (alpha <= 0) continue;

          // Move particle along its wind vector
          p.x = p.ox + p.vx * t * 170;
          p.y = p.oy + p.vy * t * 170;

          ctx.globalAlpha = alpha;
          ctx.fillStyle   = `rgb(${p.color[0]},${p.color[1]},${p.color[2]})`;
          ctx.fillRect(p.x, p.y, p.r, p.r);
        }

        ctx.globalAlpha = 1;
      }

      raf = requestAnimationFrame(animate);
    }

    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="select-none pointer-events-none"
      style={{
        width:  SIZE,
        height: SIZE,
        maxWidth:  "min(72vw, 420px)",
        maxHeight: "min(72vw, 420px)",
      }}
    />
  );
}
