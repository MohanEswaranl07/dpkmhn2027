import { motion } from 'framer-motion';
import { WEDDING_CONFIG } from '../config/wedding';
import type { Translations } from '../locales/en';
import {
  JasmineSpray,
  KolamDivider,
  MonogramCrest,
} from './artwork/WeddingArtwork';

interface CoupleRevealProps {
  t: Translations;
  lang: 'en' | 'ta';
}

export function CoupleReveal({ t, lang }: CoupleRevealProps) {
  const groom = lang === 'ta' ? WEDDING_CONFIG.couple.groomTamil : WEDDING_CONFIG.couple.groomFirst;
  const bride = lang === 'ta' ? WEDDING_CONFIG.couple.brideTamil : WEDDING_CONFIG.couple.brideFirst;
  const dateDisplay =
    lang === 'ta' ? WEDDING_CONFIG.weddingDate.displayTa : WEDDING_CONFIG.weddingDate.displayEn;

  return (
    <section
      id="couple"
      className="reveal-section silk-sheen"
      aria-label={t.nav.sections.couple}
    >
      <div className="reveal-glow" aria-hidden="true" />
      <JasmineSpray className="reveal-jasmine-top-left" />
      <JasmineSpray className="reveal-jasmine-bottom-right" />

      <div className="section-inner">
        <div className="reveal-content">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <MonogramCrest size={196} variant="ivory" />
          </motion.div>

          <motion.p
            className="eyebrow"
            style={{ marginTop: '1.35rem' }}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, delay: 0.08 }}
          >
            {t.reveal.chapterLabel}
          </motion.p>

          <div className="couple-name-block">
            <motion.h2
              className="couple-name"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.85, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            >
              {groom}
            </motion.h2>

            <motion.span
              className="couple-ampersand"
              aria-label={t.reveal.ampersandAria}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.65, delay: 0.24 }}
            >
              &amp;
            </motion.span>

            <motion.h2
              className="couple-name"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.85, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              {bride}
            </motion.h2>
          </div>

          <motion.figure
            className="couple-portrait-frame"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="couple-portrait-inner">
              <img
                src={WEDDING_CONFIG.assets.couplePortrait}
                alt={`${groom} & ${bride}`}
                className="couple-portrait-img"
                loading="lazy"
              />
            </div>
          </motion.figure>

          <motion.p
            className="couple-tagline"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.75, delay: 0.42 }}
          >
            {t.reveal.tagline}
          </motion.p>

          <div style={{ width: 'min(260px, 70vw)', margin: '0.85rem auto 0' }}>
            <KolamDivider />
          </div>

          <motion.div
            className="save-date-ribbon"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.75, delay: 0.48 }}
          >
            <span className="save-date-value">{dateDisplay}</span>
            <span className="save-date-label">{t.reveal.saveTheDate}</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
