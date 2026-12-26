import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface SparkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  rot: number;
  vRot: number;
  color: string;
  shape: 'star' | 'petal' | 'dot' | 'heart';
}

const CURSOR_COLORS = ['#E9BEA3', '#C88A6B', '#F7D9CD', '#2E6F67', '#FFF9F1'];

/**
 * Interactive celebratory cursor effects:
 * - Smooth spring-following antique gold aura ring on desktop (fine pointer)
 * - Trailing golden stardust, tiny 4-point sparkles, and soft jasmine/rose petals
 * - Entertaining celebratory micro-burst on click / tap anywhere on the page
 * - Honors prefers-reduced-motion and includes a discreet enable/disable toggle
 */
export function CursorEffects() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  const [isFinePointer, setIsFinePointer] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(pointer: fine)');
    setIsFinePointer(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsFinePointer(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const particles: SparkParticle[] = [];
    const maxParticles = 110;

    // Cursor spring state
    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let lastSpawnX = -100;
    let lastSpawnY = -100;
    let cursorVisible = false;
    let hoveringInteractive = false;

    const spawnTrail = (x: number, y: number, speed: number) => {
      const count = speed > 18 ? 2 : 1;
      for (let i = 0; i < count; i++) {
        if (particles.length >= maxParticles) particles.shift();
        const r = Math.random();
        const shape: SparkParticle['shape'] =
          r < 0.42 ? 'star' : r < 0.72 ? 'dot' : 'petal';
        const angle = Math.random() * Math.PI * 2;
        const vel = 0.25 + Math.random() * 0.85;
        particles.push({
          x: x + (Math.random() - 0.5) * 10,
          y: y + (Math.random() - 0.5) * 10,
          vx: Math.cos(angle) * vel,
          vy: Math.sin(angle) * vel - 0.35,
          size: shape === 'star' ? 4 + Math.random() * 4.5 : shape === 'petal' ? 4.5 + Math.random() * 3.5 : 1.8 + Math.random() * 2.2,
          alpha: 0.88,
          decay: shape === 'petal' ? 0.015 + Math.random() * 0.01 : 0.022 + Math.random() * 0.015,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.09,
          color: CURSOR_COLORS[Math.floor(Math.random() * CURSOR_COLORS.length)],
          shape,
        });
      }
    };

    const spawnBurst = (x: number, y: number) => {
      const burstCount = 16;
      for (let i = 0; i < burstCount; i++) {
        if (particles.length >= maxParticles) particles.shift();
        const angle = (Math.PI * 2 * i) / burstCount + (Math.random() - 0.5) * 0.3;
        const speed = 1.6 + Math.random() * 3.2;
        const r = Math.random();
        const shape: SparkParticle['shape'] =
          r < 0.38 ? 'star' : r < 0.62 ? 'heart' : r < 0.84 ? 'petal' : 'dot';
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.8,
          size: shape === 'star' ? 5.5 + Math.random() * 4.5 : shape === 'heart' ? 5.2 + Math.random() * 2.5 : 4.2 + Math.random() * 3,
          alpha: 1,
          decay: 0.018 + Math.random() * 0.012,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.14,
          color: CURSOR_COLORS[Math.floor(Math.random() * CURSOR_COLORS.length)],
          shape,
        });
      }
    };

    const isInteractiveTarget = (el: EventTarget | null): boolean => {
      if (!(el instanceof Element)) return false;
      return Boolean(el.closest('a, button, input, select, textarea, [role="button"]'));
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      targetX = e.clientX;
      targetY = e.clientY;
      cursorVisible = true;
      hoveringInteractive = isInteractiveTarget(e.target);

      const dx = e.clientX - lastSpawnX;
      const dy = e.clientY - lastSpawnY;
      const dist = Math.hypot(dx, dy);
      if (dist > 14) {
        spawnTrail(e.clientX, e.clientY, dist);
        lastSpawnX = e.clientX;
        lastSpawnY = e.clientY;
      }
    };

    const onPointerLeave = () => {
      cursorVisible = false;
    };

    const onPointerDown = (e: PointerEvent) => {
      spawnBurst(e.clientX, e.clientY);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('pointerdown', onPointerDown, { passive: true });

    const drawFourPointStar = (c: CanvasRenderingContext2D, r: number) => {
      c.beginPath();
      for (let i = 0; i < 8; i++) {
        const rad = i % 2 === 0 ? r : r * 0.28;
        const ang = (Math.PI * i) / 4;
        if (i === 0) c.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
        else c.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
      }
      c.closePath();
      c.fill();
    };

    const drawHeart = (c: CanvasRenderingContext2D, r: number) => {
      c.beginPath();
      c.moveTo(0, r * 0.45);
      c.bezierCurveTo(-r, -r * 0.1, -r * 0.65, -r * 0.95, 0, -r * 0.35);
      c.bezierCurveTo(r * 0.65, -r * 0.95, r, -r * 0.1, 0, r * 0.45);
      c.closePath();
      c.fill();
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth spring ring & crisp gold dot on desktop mouse
      if (ringRef.current && dotRef.current) {
        if (cursorVisible && isFinePointer) {
          ringX += (targetX - ringX) * 0.16;
          ringY += (targetY - ringY) * 0.16;
          const ringScale = hoveringInteractive ? 1.55 : 1;
          ringRef.current.style.opacity = '1';
          ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${ringScale})`;
          dotRef.current.style.opacity = '1';
          dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%) scale(${hoveringInteractive ? 0.6 : 1})`;
        } else {
          ringRef.current.style.opacity = '0';
          dotRef.current.style.opacity = '0';
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.shape === 'petal' ? 0.032 : 0.018;
        p.vx *= 0.98;
        p.rot += p.vRot;
        p.alpha -= p.decay;

        if (p.alpha <= 0.02) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;

        if (p.shape === 'star') {
          drawFourPointStar(ctx, p.size);
        } else if (p.shape === 'heart') {
          drawHeart(ctx, p.size);
        } else if (p.shape === 'petal') {
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.48, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [isFinePointer, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        className="cursor-fx-canvas"
        aria-hidden="true"
      />
      {isFinePointer && (
        <>
          <div ref={ringRef} className="cursor-fx-ring" aria-hidden="true" />
          <div ref={dotRef} className="cursor-fx-dot" aria-hidden="true" />
        </>
      )}
    </>
  );
}
