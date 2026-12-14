import { useEffect, useRef } from 'react';
import type { ThemeMode } from '../App';

interface TrailPoint {
  x: number;
  y: number;
  bornAt: number;
}

interface BlowParticle {
  angle: number;
  speed: number;
  radius: number;
  isStar: boolean;
  colorIndex: number;
  alpha: number;
  spin: number;
}

interface StarPalette {
  core: string;
  coreRgb: string;
  mid: string;
  midRgb: string;
  glowRgb: string;
  innerGlowRgb: string;
  stroke: string;
  particles: string[];
}

type CursorStarMode = 'waiting' | 'follow' | 'blow' | 'idle';

const LIGHT_PALETTE: StarPalette = {
  core: '#FFFBEB',
  coreRgb: '255, 251, 235',
  mid: '#FBBF24',
  midRgb: '251, 191, 36',
  glowRgb: '245, 158, 11',
  innerGlowRgb: '254, 240, 138',
  stroke: '#D97706',
  particles: ['#FFFBEB', '#FDE047', '#FBBF24', '#F59E0B', '#D97706'],
};

const DARK_PALETTE: StarPalette = {
  core: '#FFF0F6',
  coreRgb: '255, 240, 246',
  mid: '#FF4D88',
  midRgb: '255, 77, 136',
  glowRgb: '255, 1, 79',
  innerGlowRgb: '255, 158, 196',
  stroke: '#BE185D',
  particles: ['#FFF0F6', '#FF9EC4', '#FF4D88', '#FF014F', '#E11D48'],
};

const TRAIL_LIFETIME = 0.42;
const STOP_SETTLE_SECONDS = 0.16;
const MOUSE_BLOW_DURATION = 1.15;

function getPalette(theme: ThemeMode): StarPalette {
  return theme === 'dark' ? DARK_PALETTE : LIGHT_PALETTE;
}

function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  outerR: number,
  innerR: number,
  rotation: number,
  fill: string,
  stroke?: string,
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (i * Math.PI) / 4;
    const px = Math.cos(angle) * r;
    const py = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  ctx.restore();
}

function drawDiamondFlare(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  horizontalLen: number,
  verticalLen: number,
  alpha: number,
  palette: StarPalette,
) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);

  const hGrad = ctx.createLinearGradient(-horizontalLen, 0, horizontalLen, 0);
  hGrad.addColorStop(0, `rgba(${palette.glowRgb}, 0)`);
  hGrad.addColorStop(0.5, `rgba(${palette.coreRgb}, 0.95)`);
  hGrad.addColorStop(1, `rgba(${palette.glowRgb}, 0)`);
  ctx.fillStyle = hGrad;
  ctx.beginPath();
  ctx.moveTo(-horizontalLen, 0);
  ctx.quadraticCurveTo(0, -2.4, horizontalLen, 0);
  ctx.quadraticCurveTo(0, 2.4, -horizontalLen, 0);
  ctx.fill();

  const vGrad = ctx.createLinearGradient(0, -verticalLen, 0, verticalLen);
  vGrad.addColorStop(0, `rgba(${palette.glowRgb}, 0)`);
  vGrad.addColorStop(0.5, `rgba(${palette.coreRgb}, 0.95)`);
  vGrad.addColorStop(1, `rgba(${palette.glowRgb}, 0)`);
  ctx.fillStyle = vGrad;
  ctx.beginPath();
  ctx.moveTo(0, -verticalLen);
  ctx.quadraticCurveTo(2.4, 0, 0, verticalLen);
  ctx.quadraticCurveTo(-2.4, 0, 0, -verticalLen);
  ctx.fill();

  ctx.restore();
}

function drawStarWithHalo(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  rotation: number,
  alpha: number,
  palette: StarPalette,
) {
  ctx.save();
  ctx.globalAlpha = alpha;

  const haloRadius = 22 * scale;
  const halo = ctx.createRadialGradient(x, y, 1, x, y, haloRadius);
  halo.addColorStop(0, `rgba(${palette.innerGlowRgb}, 0.92)`);
  halo.addColorStop(0.45, `rgba(${palette.midRgb}, 0.45)`);
  halo.addColorStop(1, `rgba(${palette.glowRgb}, 0)`);
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(x, y, haloRadius, 0, Math.PI * 2);
  ctx.fill();

  drawFourPointStar(
    ctx,
    x,
    y,
    11.0 * scale,
    4.0 * scale,
    rotation,
    palette.mid,
    palette.stroke,
  );
  drawFourPointStar(ctx, x, y, 5.8 * scale, 2.0 * scale, rotation, palette.core);
  ctx.restore();
}

function drawTaperedTail(
  ctx: CanvasRenderingContext2D,
  trail: TrailPoint[],
  scale: number,
  alphaScale: number,
  palette: StarPalette,
) {
  if (trail.length < 2) return;
  ctx.save();
  ctx.globalAlpha = alphaScale;
  for (let i = 1; i < trail.length; i++) {
    const t = i / trail.length;
    const prev = trail[i - 1];
    const curr = trail[i];
    ctx.beginPath();
    ctx.moveTo(prev.x, prev.y);
    ctx.lineTo(curr.x, curr.y);
    ctx.lineCap = 'round';
    ctx.lineWidth = Math.max(0.75, t * 5.0 * scale);
    ctx.strokeStyle = `rgba(${palette.glowRgb}, ${Math.pow(t, 1.35) * 0.65})`;
    ctx.stroke();

    if (t > 0.45) {
      ctx.beginPath();
      ctx.moveTo(prev.x, prev.y);
      ctx.lineTo(curr.x, curr.y);
      ctx.lineWidth = Math.max(0.5, (t - 0.35) * 3.1 * scale);
      ctx.strokeStyle = `rgba(${palette.innerGlowRgb}, ${Math.pow(t, 1.2) * 0.9})`;
      ctx.stroke();
    }
  }
  ctx.restore();
}

function createBlowParticles(): BlowParticle[] {
  const count = 20;
  return Array.from({ length: count }, (_, idx) => {
    const baseAngle = (idx / count) * Math.PI * 2;
    const jitter = ((idx % 3) - 1) * 0.14;
    return {
      angle: baseAngle + jitter,
      speed: 36 + (idx % 5) * 18,
      radius: idx % 4 === 0 ? 4.8 : 2.0 + (idx % 3) * 0.85,
      isStar: idx % 4 === 0,
      colorIndex: idx % 5,
      alpha: 0.95,
      spin: (idx % 2 === 0 ? 1 : -1) * (1.3 + (idx % 3) * 0.55),
    };
  });
}

function renderMouseBlow(
  ctx: CanvasRenderingContext2D,
  bx: number,
  by: number,
  blowTime: number,
  particles: BlowParticle[],
  trail: TrailPoint[],
  palette: StarPalette,
) {
  const progress = Math.min(1, blowTime / MOUSE_BLOW_DURATION);
  const easeOut = 1 - Math.pow(1 - progress, 3);

  if (trail.length > 1 && progress < 0.3) {
    drawTaperedTail(ctx, trail, 0.85, 1 - progress / 0.3, palette);
  }

  if (progress < 0.5) {
    const flashAlpha = (1 - progress / 0.5) * 0.9;
    const flashR = 12 + easeOut * 38;
    const flash = ctx.createRadialGradient(bx, by, 1, bx, by, flashR);
    flash.addColorStop(0, `rgba(${palette.coreRgb}, ${flashAlpha})`);
    flash.addColorStop(0.5, `rgba(${palette.midRgb}, ${flashAlpha * 0.65})`);
    flash.addColorStop(1, `rgba(${palette.glowRgb}, 0)`);
    ctx.fillStyle = flash;
    ctx.beginPath();
    ctx.arc(bx, by, flashR, 0, Math.PI * 2);
    ctx.fill();
  }

  const ringAlpha = Math.max(0, 1 - progress) * 0.72;
  ctx.beginPath();
  ctx.arc(bx, by, 8 + easeOut * 62, 0, Math.PI * 2);
  ctx.strokeStyle = `rgba(${palette.glowRgb}, ${ringAlpha})`;
  ctx.lineWidth = Math.max(0.75, 2.2 * (1 - progress));
  ctx.stroke();

  if (progress > 0.08) {
    const innerProgress = Math.min(1, (progress - 0.08) / 0.92);
    ctx.beginPath();
    ctx.arc(bx, by, 5 + innerProgress * 42, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(${palette.innerGlowRgb}, ${Math.max(0, 1 - innerProgress) * 0.55})`;
    ctx.lineWidth = 1.3;
    ctx.stroke();
  }

  const flareAlpha = Math.max(0, 1 - progress * 1.35);
  if (flareAlpha > 0.02) {
    drawDiamondFlare(
      ctx,
      bx,
      by,
      14 + Math.sin(progress * Math.PI) * 24,
      14 + Math.sin(progress * Math.PI) * 24,
      flareAlpha,
      palette,
    );
  }

  const particleFade = Math.max(0, 1 - Math.pow(progress, 1.45));
  for (const p of particles) {
    const dist = p.speed * easeOut * 1.1;
    const px = bx + Math.cos(p.angle) * dist;
    const py = by + Math.sin(p.angle) * dist + progress * 10;
    const particleColor = palette.particles[p.colorIndex % palette.particles.length];

    ctx.save();
    ctx.globalAlpha = p.alpha * particleFade;
    if (p.isStar) {
      drawFourPointStar(
        ctx,
        px,
        py,
        p.radius * (1 - progress * 0.35),
        p.radius * 0.4,
        p.spin * blowTime,
        particleColor,
        palette.stroke,
      );
    } else {
      const tailDist = Math.max(0, dist - 7 * (1 - progress));
      const tx = bx + Math.cos(p.angle) * tailDist;
      const ty = by + Math.sin(p.angle) * tailDist + progress * 8;
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(px, py);
      ctx.strokeStyle = particleColor;
      ctx.lineWidth = p.radius;
      ctx.lineCap = 'round';
      ctx.stroke();
    }
    ctx.restore();
  }
}

/** Global cursor-following tail star (gold in light theme, pink in dark theme) that blows when stopped. */
export function GoldenWaveStar({ theme = 'light' }: { theme?: ThemeMode }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const themeRef = useRef<ThemeMode>(theme);
  themeRef.current = theme;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReducedMotion) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    const updateSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    updateSize();
    window.addEventListener('resize', updateSize);

    let mode: CursorStarMode = 'waiting';
    let targetX = 0;
    let targetY = 0;
    let starX = 0;
    let starY = 0;
    let lastMoveTime = 0;
    let blowStartTime = 0;
    let travelDistance = 0;

    const mouseTrail: TrailPoint[] = [];
    const blowParticles = createBlowParticles();

    const onMouseMove = (e: MouseEvent) => {
      const nextX = e.clientX;
      const nextY = e.clientY;
      const now = performance.now() / 1000;

      if (mode === 'waiting') {
        starX = nextX;
        starY = nextY;
        mouseTrail.length = 0;
        travelDistance = 0;
      } else if (
        mode === 'idle' &&
        Math.hypot(nextX - targetX, nextY - targetY) < 4
      ) {
        return;
      } else {
        travelDistance += Math.hypot(nextX - targetX, nextY - targetY);
      }

      targetX = nextX;
      targetY = nextY;
      lastMoveTime = now;
      mode = 'follow';
    };

    const onMouseOut = () => {
      mode = 'waiting';
      mouseTrail.length = 0;
      travelDistance = 0;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseOut);
    window.addEventListener('blur', onMouseOut);

    let rafId = 0;
    const startTime = performance.now() / 1000;
    let prevTime = startTime;

    const render = (nowMs: number) => {
      const now = nowMs / 1000;
      const dt = Math.min(0.05, Math.max(0.001, now - prevTime));
      prevTime = now;
      const elapsed = now - startTime;
      const palette = getPalette(themeRef.current);

      ctx.clearRect(0, 0, width, height);

      if (mode === 'follow') {
        const followFactor = 1 - Math.exp(-15 * dt);
        starX += (targetX - starX) * followFactor;
        starY += (targetY - starY) * followFactor;

        const waveOffset = Math.sin(elapsed * 9) * 3.5;
        const drawX = starX + waveOffset;
        const drawY = starY;

        const lastPoint = mouseTrail[mouseTrail.length - 1];
        if (
          !lastPoint ||
          Math.hypot(drawX - lastPoint.x, drawY - lastPoint.y) >= 1.5
        ) {
          mouseTrail.push({ x: drawX, y: drawY, bornAt: now });
        }
        while (
          mouseTrail.length > 0 &&
          (now - mouseTrail[0].bornAt > TRAIL_LIFETIME || mouseTrail.length > 32)
        ) {
          mouseTrail.shift();
        }

        // Opacity ramps smoothly from low to high while moving
        const followAlpha = Math.min(1, 0.25 + (travelDistance / 140) * 0.75);
        drawTaperedTail(ctx, mouseTrail, 0.95, followAlpha, palette);
        drawStarWithHalo(
          ctx,
          drawX,
          drawY,
          0.95,
          elapsed * 2.4,
          followAlpha,
          palette,
        );

        const distToTarget = Math.hypot(targetX - starX, targetY - starY);
        if (
          now - lastMoveTime >= STOP_SETTLE_SECONDS &&
          distToTarget < 4
        ) {
          mode = 'blow';
          blowStartTime = now;
          travelDistance = 0;
        }
      } else if (mode === 'blow') {
        const blowTime = now - blowStartTime;
        renderMouseBlow(
          ctx,
          targetX,
          targetY,
          blowTime,
          blowParticles,
          mouseTrail,
          palette,
        );
        if (blowTime >= MOUSE_BLOW_DURATION) {
          mode = 'idle';
          mouseTrail.length = 0;
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', updateSize);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseOut);
      window.removeEventListener('blur', onMouseOut);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] w-screen h-screen"
    />
  );
}
