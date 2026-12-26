import { useCallback, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Camera,
  Crown,
  Gift,
  Heart,
  MessageSquareHeart,
  Smile,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react';
import {
  WHEEL_CATEGORIES,
  type WheelCategoryConfig,
  type WheelCategoryId,
  type WheelMessageItem,
} from '../config/wheelMessages';
import { WEDDING_CONFIG } from '../config/wedding';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import type { Translations } from '../locales/en';
import { KolamDivider } from './artwork/WeddingArtwork';
import { ParticleCanvas } from './ParticleCanvas';

interface WeddingFunWheelProps {
  guestName: string;
  t: Translations;
  lang: 'en' | 'ta';
}

interface SpinResult {
  category: WheelCategoryConfig;
  message: WheelMessageItem;
}

const SEGMENT_COUNT = WHEEL_CATEGORIES.length; // 8 equal segments
const SEGMENT_DEG = 360 / SEGMENT_COUNT; // 45 deg
const SPIN_DURATION_MS = 5800; // Gentle, slow, graceful spin
const WHEEL_SIZE = 340;
const CENTER = WHEEL_SIZE / 2;
const OUTER_RADIUS = 154;

/** Converts polar angle (0 deg = 12 o'clock, clockwise) to SVG Cartesian point */
function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeWedge(startDeg: number, endDeg: number, r: number): string {
  const start = polarToCartesian(CENTER, CENTER, r, startDeg);
  const end = polarToCartesian(CENTER, CENTER, r, endDeg);
  const largeArc = endDeg - startDeg <= 180 ? '0' : '1';
  return `M ${CENTER} ${CENTER} L ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)} Z`;
}

function CategoryIcon({
  id,
  size = 18,
  color,
}: {
  id: WheelCategoryId;
  size?: number;
  color?: string;
}) {
  const props = { size, strokeWidth: 1.8, color, 'aria-hidden': true as const };
  switch (id) {
    case 'selfie':
      return <Camera {...props} />;
    case 'nextWedding':
      return <Heart {...props} />;
    case 'gift':
      return <Gift {...props} />;
    case 'vip':
      return <Crown {...props} />;
    case 'foodie':
      return <UtensilsCrossed {...props} />;
    case 'funny':
      return <Smile {...props} />;
    case 'advice':
      return <MessageSquareHeart {...props} />;
    case 'surprise':
      return <Sparkles {...props} />;
  }
}

/**
 * Pure helper computing final rotation (deg) so the fixed top pointer (0 deg)
 * lands dead-center on segmentIndex after slow complete clockwise rotations.
 */
export function computeNextWheelRotation(
  currentRotationDeg: number,
  segmentIndex: number,
  fullTurns = 5,
): number {
  const segmentCenterDeg = segmentIndex * SEGMENT_DEG + SEGMENT_DEG / 2;
  const targetMod = (360 - segmentCenterDeg) % 360;
  const currentMod = ((currentRotationDeg % 360) + 360) % 360;
  const forwardDelta = (targetMod - currentMod + 360) % 360;
  return currentRotationDeg + fullTurns * 360 + forwardDelta;
}

export function WeddingFunWheel({ guestName, t, lang }: WeddingFunWheelProps) {
  const reducedMotion = usePrefersReducedMotion();

  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [result, setResult] = useState<SpinResult | null>(null);
  const [confettiKey, setConfettiKey] = useState(0);

  // Track seen message IDs so nothing repeats until the entire pool is exhausted
  const seenIdsRef = useRef<Set<string>>(new Set());
  const spinTimerRef = useRef<number | null>(null);

  const pickNextPair = useCallback((): {
    index: number;
    category: WheelCategoryConfig;
    message: WheelMessageItem;
  } => {
    const allPairs: {
      index: number;
      category: WheelCategoryConfig;
      message: WheelMessageItem;
    }[] = [];

    WHEEL_CATEGORIES.forEach((category, index) => {
      category.messages.forEach((message) => {
        allPairs.push({ index, category, message });
      });
    });

    let available = allPairs.filter((pair) => !seenIdsRef.current.has(pair.message.id));
    if (available.length === 0) {
      seenIdsRef.current.clear();
      available = allPairs.filter((pair) => pair.message.id !== result?.message.id);
      if (available.length === 0) available = allPairs;
    }

    const chosen = available[Math.floor(Math.random() * available.length)];
    seenIdsRef.current.add(chosen.message.id);
    return chosen;
  }, [result?.message.id]);

  const handleSpin = useCallback(() => {
    if (isSpinning) return;

    const chosen = pickNextPair();
    const turns = 3 + Math.floor(Math.random() * 2); // 3 or 4 slow, graceful full turns
    const nextRotation = computeNextWheelRotation(rotation, chosen.index, turns);

    if (reducedMotion) {
      setRotation(nextRotation);
      setResult({ category: chosen.category, message: chosen.message });
      setConfettiKey((n) => n + 1);
      return;
    }

    setIsSpinning(true);
    setResult(null);
    setRotation(nextRotation);

    if (spinTimerRef.current !== null) {
      window.clearTimeout(spinTimerRef.current);
    }

    spinTimerRef.current = window.setTimeout(() => {
      setIsSpinning(false);
      setResult({ category: chosen.category, message: chosen.message });
      setConfettiKey((n) => n + 1);
      spinTimerRef.current = null;
    }, SPIN_DURATION_MS);
  }, [isSpinning, pickNextPair, reducedMotion, rotation]);

  const subtitleText = guestName
    ? t.wheel.subtitleGuest.replace('{name}', guestName)
    : t.wheel.subtitle;

  return (
    <section id="mission" className="wheel-section" aria-label={t.nav.sections.mission}>
      <ParticleCanvas
        mode="confetti"
        active={result !== null && confettiKey > 0}
        burstKey={confettiKey}
      />

      <div className="section-inner">
        <motion.div
          className="wheel-shell"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow">{t.wheel.tagline}</p>
          <h2 className="section-heading">{t.wheel.heading}</h2>
          <p className="wheel-subtitle">{subtitleText}</p>
          <p className="wheel-instruction">{t.wheel.instruction}</p>

          {/* Interactive SVG Spinning Wheel */}
          <div className="wheel-stage">
            {/* Fixed Golden Pointer at 12 o'clock */}
            <div className="wheel-pointer" aria-hidden="true">
              <svg width="28" height="32" viewBox="0 0 28 32" fill="none">
                <defs>
                  <linearGradient id="md-pointer-gold" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#F5DC9F" />
                    <stop offset="50%" stopColor="#C89B54" />
                    <stop offset="100%" stopColor="#8F6729" />
                  </linearGradient>
                </defs>
                <path
                  d="M14 30 L3 6 C2 3.8 3.6 1.5 6 1.5 H22 C24.4 1.5 26 3.8 25 6 Z"
                  fill="url(#md-pointer-gold)"
                  stroke="#FFF9F1"
                  strokeWidth="1.5"
                />
                <circle cx="14" cy="9.5" r="2.6" fill="#0E4D52" />
              </svg>
            </div>

            {/* Tap target wrapping the wheel */}
            <button
              type="button"
              className="wheel-tap-area"
              onClick={handleSpin}
              disabled={isSpinning}
              aria-label={t.wheel.spinAria}
            >
              <div
                className="wheel-rotator"
                style={{
                  transform: `rotate(${rotation}deg)`,
                  transition: reducedMotion
                    ? 'none'
                    : isSpinning
                      ? `transform ${SPIN_DURATION_MS}ms cubic-bezier(0.18, 0.9, 0.22, 1)`
                      : 'none',
                }}
              >
                <svg
                  viewBox={`0 0 ${WHEEL_SIZE} ${WHEEL_SIZE}`}
                  className="wheel-svg"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="md-wheel-rim" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#B68A45" />
                      <stop offset="35%" stopColor="#F2D79B" />
                      <stop offset="65%" stopColor="#C88A6B" />
                      <stop offset="100%" stopColor="#9A6D30" />
                    </linearGradient>
                  </defs>

                  {/* Decorative outer golden border ring */}
                  <circle
                    cx={CENTER}
                    cy={CENTER}
                    r={OUTER_RADIUS + 10}
                    fill="none"
                    stroke="url(#md-wheel-rim)"
                    strokeWidth="5"
                  />
                  <circle
                    cx={CENTER}
                    cy={CENTER}
                    r={OUTER_RADIUS + 4}
                    fill="none"
                    stroke="#E9BEA3"
                    strokeWidth="1"
                  />

                  {/* 8 equal segments */}
                  {WHEEL_CATEGORIES.map((cat, idx) => {
                    const start = idx * SEGMENT_DEG;
                    const end = start + SEGMENT_DEG;
                    const mid = start + SEGMENT_DEG / 2;
                    const iconPt = polarToCartesian(CENTER, CENTER, 86, mid);
                    const textPt = polarToCartesian(CENTER, CENTER, 120, mid);

                    return (
                      <g key={cat.id}>
                        <path
                          d={describeWedge(start, end, OUTER_RADIUS)}
                          fill={cat.fill}
                          stroke="#D6B265"
                          strokeWidth="1.2"
                        />

                        {/* Short category label rotated along wedge radius */}
                        <g transform={`translate(${textPt.x.toFixed(2)} ${textPt.y.toFixed(2)}) rotate(${mid})`}>
                          <text
                            textAnchor="middle"
                            dominantBaseline="central"
                            fill={cat.textColor}
                            fontSize={lang === 'ta' ? '9.5' : '11.2'}
                            fontWeight="600"
                            letterSpacing={lang === 'ta' ? '0' : '0.4'}
                            fontFamily={
                              lang === 'ta'
                                ? "'Noto Sans Tamil', sans-serif"
                                : "'Plus Jakarta Sans', sans-serif"
                            }
                          >
                            {cat.shortLabel[lang]}
                          </text>
                        </g>

                        {/* Crisp icon inside segment */}
                        <g transform={`translate(${(iconPt.x - 9).toFixed(2)} ${(iconPt.y - 9).toFixed(2)})`}>
                          <foreignObject width="18" height="18" style={{ pointerEvents: 'none' }}>
                            <div
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                width: '18px',
                                height: '18px',
                              }}
                            >
                              <CategoryIcon id={cat.id} size={15} color={cat.textColor} />
                            </div>
                          </foreignObject>
                        </g>
                      </g>
                    );
                  })}

                  {/* Outer tiny pearl/gold rim dots at segment boundaries */}
                  {WHEEL_CATEGORIES.map((cat, idx) => {
                    const pt = polarToCartesian(CENTER, CENTER, OUTER_RADIUS + 4, idx * SEGMENT_DEG);
                    return (
                      <circle
                        key={`dot-${cat.id}`}
                        cx={pt.x}
                        cy={pt.y}
                        r="2.4"
                        fill="#FFF9F1"
                        stroke="#B68A45"
                        strokeWidth="0.8"
                      />
                    );
                  })}
                </svg>
              </div>

              {/* Stationary Center MD Monogram Hub */}
              <div className="wheel-hub" aria-hidden="true">
                <img
                  src={WEDDING_CONFIG.assets.mdLogoLight}
                  alt=""
                  className="wheel-hub-logo"
                />
              </div>
            </button>
          </div>

          {/* Elegant Inline Result Area Below Wheel */}
          <div className="wheel-result-slot" aria-live="polite">
            <AnimatePresence mode="wait">
              {result && (
                <motion.div
                  key={result.message.id}
                  className="wheel-result-inline"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div style={{ maxWidth: 190, margin: '0 auto 0.9rem' }}>
                    <KolamDivider color="#C88A6B" />
                  </div>

                  <div className="wheel-result-category">
                    <CategoryIcon id={result.category.id} size={16} />
                    <span>
                      {t.wheel.resultLabel} · {result.category.fullTitle[lang]}
                    </span>
                  </div>

                  {guestName && (
                    <p className="wheel-result-guest">
                      {t.wheel.guestPrefix.replace('{name}', guestName)}
                    </p>
                  )}

                  <p className="wheel-result-message">{result.message[lang]}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
