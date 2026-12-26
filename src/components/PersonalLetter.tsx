import { motion } from 'framer-motion';
import type { Translations } from '../locales/en';
import { JasmineSpray, KolamDivider } from './artwork/WeddingArtwork';

interface PersonalLetterProps {
  t: Translations;
}

export function PersonalLetter({ t }: PersonalLetterProps) {
  return (
    <section
      id="letter"
      className="letter-section"
      aria-label={t.nav.sections.letter}
    >
      <div className="section-inner">
        <motion.article
          className="letter-sheet"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <JasmineSpray className="letter-corner-jasmine" flip />

          <div style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
            <p className="eyebrow">{t.letter.eyebrow}</p>
            <h2 className="section-heading">{t.letter.heading}</h2>
            <div style={{ maxWidth: 200, margin: '0.95rem auto 0' }}>
              <KolamDivider />
            </div>
          </div>

          <div className="letter-body">
            {t.letter.paragraphs.map((paragraph, idx) => (
              <motion.p
                key={idx}
                className="letter-paragraph"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  delay: Math.min(idx * 0.1, 0.32),
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {paragraph}
              </motion.p>
            ))}

            <motion.div
              className="letter-closing-block"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.35 }}
            >
              <p className="letter-closing">{t.letter.closing}</p>
              <p className="letter-signature">{t.letter.signature}</p>
            </motion.div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
