import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { WEDDING_CONFIG } from '../config/wedding';
import type { Translations } from '../locales/en';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { JasmineSpray, MonogramCrest } from './artwork/WeddingArtwork';
import { ParticleCanvas } from './ParticleCanvas';

interface EnvelopeIntroProps {
  visible: boolean;
  t: Translations;
  lang: 'en' | 'ta';
  onOpenComplete: () => void;
  onUserInteract: () => void;
}

type Stage = 'sealed' | 'breaking' | 'opening' | 'flash' | 'done';

export function EnvelopeIntro({
  visible,
  t,
  lang,
  onOpenComplete,
  onUserInteract,
}: EnvelopeIntroProps) {
  const [stage, setStage] = useState<Stage>('sealed');
  const [burstKey, setBurstKey] = useState(0);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (visible) {
      setStage('sealed');
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [visible]);

  const handleOpen = () => {
    if (stage !== 'sealed') return;
    onUserInteract();

    if (reducedMotion) {
      setStage('done');
      onOpenComplete();
      return;
    }

    setStage('breaking');
    setBurstKey((n) => n + 1);
    window.setTimeout(() => setStage('opening'), 320);
    window.setTimeout(() => setStage('flash'), 1620);
    window.setTimeout(() => {
      setStage('done');
      onOpenComplete();
    }, 2050);
  };

  const handleSkip = () => {
    onUserInteract();
    setStage('done');
    onOpenComplete();
  };

  const isFlapOpen = stage === 'opening' || stage === 'flash' || stage === 'done';
  const isSealBroken = stage !== 'sealed';

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="envelope-intro"
          className="envelope-overlay teal-silk"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }}
          role="dialog"
          aria-modal="true"
          aria-label={t.envelope.prelude}
        >
          {/* Subtle rotating halo ring in background */}
          <motion.div
            className="envelope-ambient-ring"
            animate={{ scale: [1, 1.06, 1], opacity: [0.5, 0.9, 0.5] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden="true"
          />

          {/* Ambient drifting petals & rose-gold dust */}
          <ParticleCanvas mode="petals-gold" active={visible} />

          {/* Celebratory confetti burst the instant the seal breaks */}
          <ParticleCanvas mode="confetti" active={visible && burstKey > 0} burstKey={burstKey} />

          <button
            type="button"
            className="envelope-skip-btn"
            onClick={handleSkip}
          >
            {t.envelope.skipIntro}
          </button>

          <div className="envelope-stage">
            <motion.p
              className="envelope-prelude"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: stage === 'flash' ? 0 : 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              {t.envelope.prelude}
            </motion.p>

            <motion.div
              className="envelope-wrapper"
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={
                stage === 'flash'
                  ? { opacity: 0, scale: 1.08, y: -18 }
                  : { opacity: 1, scale: 1, y: 0 }
              }
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Luminous golden glow blooming behind the rising card */}
              <motion.div
                className="envelope-light-burst"
                initial={false}
                animate={
                  isFlapOpen
                    ? { opacity: 0.9, scale: 1.15 }
                    : { opacity: 0, scale: 0.4 }
                }
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                aria-hidden="true"
              />

              {/* Shockwave halo ring expanding from broken wax seal */}
              <AnimatePresence>
                {isSealBroken && (
                  <motion.div
                    className="envelope-shockwave"
                    initial={{ opacity: 0.95, scale: 0.7, x: '-50%', y: '-50%' }}
                    animate={{ opacity: 0, scale: 3.1, x: '-50%', y: '-50%' }}
                    transition={{ duration: 0.78, ease: [0.16, 1, 0.3, 1] }}
                    aria-hidden="true"
                  />
                )}
              </AnimatePresence>

              {/* Delicate jasmine florals embracing envelope corners */}
              <JasmineSpray className="envelope-jasmine-left" />
              <JasmineSpray className="envelope-jasmine-right" />

              {/* Envelope body & inner teal silk liner */}
              <div className="envelope-back">
                <div className="envelope-liner" />
              </div>

              {/* Rising embossed invitation card */}
              <motion.div
                className="envelope-inner-card"
                initial={false}
                animate={
                  stage === 'opening' || stage === 'flash'
                    ? { y: '-56%', scale: 1.08 }
                    : { y: 0, scale: 1 }
                }
                transition={{ duration: 1.05, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              >
                <MonogramCrest size={82} variant="ivory" />
                <p className="envelope-card-names">
                  {lang === 'ta'
                    ? `${WEDDING_CONFIG.couple.groomTamil} & ${WEDDING_CONFIG.couple.brideTamil}`
                    : `${WEDDING_CONFIG.couple.groomFirst} & ${WEDDING_CONFIG.couple.brideFirst}`}
                </p>
                <p className="envelope-card-date">
                  {lang === 'ta'
                    ? WEDDING_CONFIG.weddingDate.displayTa
                    : WEDDING_CONFIG.weddingDate.displayEn}
                </p>
              </motion.div>

              {/* Folded cream pocket */}
              <div className="envelope-pocket">
                <div className="envelope-pocket-left" />
                <div className="envelope-pocket-right" />
                <div className="envelope-pocket-bottom" />
              </div>

              {/* Hinged top flap with rose-gold hairline trim */}
              <motion.div
                className="envelope-flap"
                initial={false}
                animate={{
                  rotateX: isFlapOpen ? -174 : 0,
                  zIndex: isFlapOpen ? 2 : 6,
                }}
                transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="envelope-flap-face">
                  <svg
                    viewBox="0 0 460 180"
                    preserveAspectRatio="none"
                    className="envelope-flap-trim"
                    aria-hidden="true"
                  >
                    <path
                      d="M4 2 L230 176 L456 2"
                      fill="none"
                      stroke="#C88A6B"
                      strokeWidth="1.3"
                      strokeOpacity="0.65"
                    />
                  </svg>
                </div>
              </motion.div>

              {/* Interactive Royal Peacock Teal Wax Seal */}
              <motion.button
                type="button"
                className="wax-seal-btn"
                onClick={handleOpen}
                aria-label={t.envelope.sealAria}
                initial={false}
                animate={
                  isSealBroken
                    ? { scale: 1.45, opacity: 0, rotate: 16, y: '-50%' }
                    : { scale: 1, opacity: 1, rotate: 0, y: '-50%' }
                }
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                style={{ x: '-50%' }}
              >
                <img
                  src={WEDDING_CONFIG.assets.mdLogoLight}
                  alt=""
                  className="wax-seal-logo"
                  aria-hidden="true"
                />
              </motion.button>
            </motion.div>

            <motion.div
              className="envelope-cta"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: isSealBroken ? 0 : 1, y: isSealBroken ? 8 : 0 }}
              transition={{ duration: 0.45 }}
            >
              <button
                type="button"
                className="envelope-tap-btn"
                onClick={handleOpen}
                disabled={stage !== 'sealed'}
              >
                {t.envelope.tapToOpen}
              </button>
              <p className="envelope-subhint">{t.envelope.openingHint}</p>
            </motion.div>
          </div>

          {/* Smooth radiant champagne veil transition into hero */}
          <AnimatePresence>
            {stage === 'flash' && (
              <motion.div
                className="envelope-reveal-flash"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.42, ease: 'easeInOut' }}
                aria-hidden="true"
              />
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
