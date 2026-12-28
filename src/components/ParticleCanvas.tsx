import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

type ParticleMode = 'petals-gold' | 'fireworks' | 'confetti' | 'hearts';

interface ParticleCanvasProps {
  mode: ParticleMode;
  active?: boolean;
  /** Incrementing trigger fires a new burst (used for confetti or fireworks) */
  burstKey?: number;
  className?: string;
}

interface PetalParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vRot: number;
  color: string;
  alpha: number;
  kind: 'petal' | 'spark';
  swayOffset: number;
}

interface FireworkSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  size: number;
  color: string;
}

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  rot: number;
  vRot: number;
  color: string;
  alpha: number;
}

interface FloatingHeart {
  x: number;
  y: number;
  vy: number;
  size: number;
  swayAmp: number;
  swaySpeed: number;
  swayOffset: number;
  alpha: number;
  color: string;
  outline: boolean;
  rot: number;
}

const PETAL_COLORS = ['#FFFDFA', '#F7D9CD', '#E9BEA3', '#D6ECE6', '#C88A6B'];
const FIREWORK_COLORS = ['#FFF9F1', '#F5D0B5', '#E9BEA3', '#7BC4BC'];
const CONFETTI_COLORS = ['#0E4D52', '#C88A6B', '#F7D9CD', '#2E6F67', '#E9BEA3'];
const HEART_COLORS = ['#E4B2A0', '#D99487', '#E9BEA3', '#C88A6B', '#F2CFC3'];

/**
 * Lightweight DPR-aware HTML5 canvas particle engine.
 * Automatically pauses off-screen via IntersectionObserver and honors prefers-reduced-motion.
 */
export function ParticleCanvas({
  mode,
  active = true,
  burstKey = 0,
  className = '',
}: ParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !active || reducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      const rect = parent ? parent.getBoundingClientRect() : canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting);
      },
      { threshold: 0.02 },
    );
    observer.observe(canvas);

    // Mode 1: Drifting jasmine petals & subtle gold motes
    const petals: PetalParticle[] = [];
    if (mode === 'petals-gold') {
      const count = width < 640 ? 22 : 34;
      for (let i = 0; i < count; i++) {
        const isSpark = i % 3 === 0;
        petals.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * (isSpark ? 0.25 : 0.45),
          vy: isSpark ? 0.22 + Math.random() * 0.35 : 0.5 + Math.random() * 0.75,
          size: isSpark ? 1.6 + Math.random() * 2.1 : 5 + Math.random() * 5,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.025,
          color: isSpark
            ? '#E5C689'
            : PETAL_COLORS[Math.floor(Math.random() * (PETAL_COLORS.length - 1))],
          alpha: isSpark ? 0.35 + Math.random() * 0.45 : 0.45 + Math.random() * 0.38,
          kind: isSpark ? 'spark' : 'petal',
          swayOffset: Math.random() * Math.PI * 2,
        });
      }
    }

    // Mode 2: Subtle golden fireworks + soft petals
    const sparks: FireworkSpark[] = [];
    let lastBurst = 0;
    const spawnFirework = () => {
      const ox = width * (0.18 + Math.random() * 0.64);
      const oy = height * (0.14 + Math.random() * 0.38);
      const count = width < 640 ? 22 : 32;
      const color = FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
        const speed = 0.8 + Math.random() * 2.1;
        sparks.push({
          x: ox,
          y: oy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 0.9,
          decay: 0.008 + Math.random() * 0.008,
          size: 1.4 + Math.random() * 2.2,
          color,
        });
      }
    };

    // Mode 3: Confetti celebration burst
    const confetti: ConfettiPiece[] = [];
    if (mode === 'confetti' && burstKey > 0) {
      const count = width < 640 ? 52 : 76;
      for (let i = 0; i < count; i++) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.45;
        const speed = 3.2 + Math.random() * 6.4;
        confetti.push({
          x: width / 2 + (Math.random() - 0.5) * 40,
          y: height * 0.42,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          w: 6 + Math.random() * 6,
          h: 3.5 + Math.random() * 4.5,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.16,
          color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
          alpha: 1,
        });
      }
    }

    // Mode 4: Romantic floating hearts rising gently in the couple section
    const hearts: FloatingHeart[] = [];
    if (mode === 'hearts') {
      const count = width < 640 ? 18 : 28;
      for (let i = 0; i < count; i++) {
        hearts.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vy: 0.28 + Math.random() * 0.42,
          size: 7 + Math.random() * 11,
          swayAmp: 12 + Math.random() * 18,
          swaySpeed: 0.65 + Math.random() * 0.75,
          swayOffset: Math.random() * Math.PI * 2,
          alpha: 0.16 + Math.random() * 0.28,
          color: HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)],
          outline: i % 3 === 0,
          rot: (Math.random() - 0.5) * 0.35,
        });
      }
    }

    const drawHeart = (c: CanvasRenderingContext2D, r: number) => {
      c.beginPath();
      c.moveTo(0, r * 0.45);
      c.bezierCurveTo(-r, -r * 0.12, -r * 0.66, -r * 0.96, 0, -r * 0.36);
      c.bezierCurveTo(r * 0.66, -r * 0.96, r, -r * 0.12, 0, r * 0.45);
      c.closePath();
    };

    const startTime = performance.now();

    const frame = (now: number) => {
      if (isVisible) {
        ctx.clearRect(0, 0, width, height);

        if (mode === 'petals-gold') {
          const t = (now - startTime) * 0.001;
          for (const p of petals) {
            p.x += p.vx + Math.sin(t + p.swayOffset) * 0.28;
            p.y += p.vy;
            p.rotation += p.vRot;

            if (p.y > height + 16) {
              p.y = -16;
              p.x = Math.random() * width;
            }
            if (p.x < -16) p.x = width + 16;
            if (p.x > width + 16) p.x = -16;

            ctx.save();
            ctx.globalAlpha = p.alpha;
            ctx.translate(p.x, p.y);
            ctx.fillStyle = p.color;
            if (p.kind === 'spark') {
              ctx.beginPath();
              ctx.arc(0, 0, p.size, 0, Math.PI * 2);
              ctx.fill();
            } else {
              ctx.rotate(p.rotation);
              ctx.beginPath();
              ctx.ellipse(0, 0, p.size, p.size * 0.52, 0, 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.restore();
          }
        } else if (mode === 'fireworks') {
          if (now - lastBurst > 2200) {
            spawnFirework();
            lastBurst = now;
          }
          for (let i = sparks.length - 1; i >= 0; i--) {
            const s = sparks[i];
            s.x += s.vx;
            s.y += s.vy;
            s.vy += 0.022;
            s.vx *= 0.985;
            s.alpha -= s.decay;
            if (s.alpha <= 0.02) {
              sparks.splice(i, 1);
              continue;
            }
            ctx.save();
            ctx.globalAlpha = s.alpha;
            ctx.fillStyle = s.color;
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        } else if (mode === 'confetti') {
          for (let i = confetti.length - 1; i >= 0; i--) {
            const c = confetti[i];
            c.x += c.vx;
            c.y += c.vy;
            c.vy += 0.14;
            c.vx *= 0.99;
            c.rot += c.vRot;
            c.alpha -= 0.008;
            if (c.alpha <= 0.02 || c.y > height + 30) {
              confetti.splice(i, 1);
              continue;
            }
            ctx.save();
            ctx.globalAlpha = c.alpha;
            ctx.translate(c.x, c.y);
            ctx.rotate(c.rot);
            ctx.fillStyle = c.color;
            ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
            ctx.restore();
          }
          if (confetti.length === 0) {
            ctx.clearRect(0, 0, width, height);
            return;
          }
        } else if (mode === 'hearts') {
          const t = (now - startTime) * 0.001;
          for (const h of hearts) {
            h.y -= h.vy;
            if (h.y < -h.size * 2) {
              h.y = height + h.size * 2;
              h.x = Math.random() * width;
            }
            const drawX = h.x + Math.sin(t * h.swaySpeed + h.swayOffset) * h.swayAmp;
            const pulse = 1 + Math.sin(t * 1.4 + h.swayOffset) * 0.06;

            // Gently fade near top and bottom edges
            const edgeFade = Math.min(1, Math.min(h.y / 80, (height - h.y) / 80));

            ctx.save();
            ctx.globalAlpha = h.alpha * Math.max(0, edgeFade);
            ctx.translate(drawX, h.y);
            ctx.rotate(h.rot + Math.sin(t * 0.8 + h.swayOffset) * 0.08);
            ctx.scale(pulse, pulse);
            drawHeart(ctx, h.size);
            if (h.outline) {
              ctx.strokeStyle = h.color;
              ctx.lineWidth = 1.3;
              ctx.stroke();
            } else {
              ctx.fillStyle = h.color;
              ctx.fill();
            }
            ctx.restore();
          }
        }
      }

      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      observer.disconnect();
    };
  }, [active, burstKey, mode, reducedMotion]);

  if (!active || reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
      }}
    />
  );
}
