import { motion } from 'framer-motion';
import { CalendarHeart, ChevronDown, Heart, MapPin, Sparkles } from 'lucide-react';
import { WEDDING_CONFIG } from '../config/wedding';
import type { Translations } from '../locales/en';
import {
  JasmineSpray,
  KolamDivider,
  KolamMedallion,
  MonogramCrest,
} from './artwork/WeddingArtwork';
import { ParticleCanvas } from './ParticleCanvas';

interface GuestWelcomeProps {
  guestName: string;
  t: Translations;
  lang: 'en' | 'ta';
  introComplete: boolean;
}

export function GuestWelcome({
  guestName,
  t,
  lang,
  introComplete,
}: GuestWelcomeProps) {
  const groomFullDisplay =
    lang === 'ta'
      ? WEDDING_CONFIG.couple.groomFullTamil
      : WEDDING_CONFIG.couple.groomFull;

  const brideFullDisplay =
    lang === 'ta'
      ? WEDDING_CONFIG.couple.brideFullTamil
      : WEDDING_CONFIG.couple.brideFull;

  const dateDisplay =
    lang === 'ta'
      ? WEDDING_CONFIG.weddingDate.displayTa
      : WEDDING_CONFIG.weddingDate.displayEn;

  const placeDisplay = lang === 'ta' ? 'நாமக்கல், தமிழ்நாடு' : 'Namakkal, Tamil Nadu';

  return (
    <section
      id="welcome"
      className="welcome-section"
      aria-label={t.nav.sections.welcome}
    >
      {/* Ambient floating jasmine petals & golden sparkles across landing hero */}
      <ParticleCanvas mode="petals-gold" active={introComplete} />

      <KolamMedallion className="welcome-kolam-bg" />

      <div className="section-inner">
        <motion.div
          className="welcome-arch-card"
          initial={{ opacity: 0, y: 28, scale: 0.97 }}
          animate={
            introComplete
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 0, y: 28, scale: 0.97 }
          }
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <JasmineSpray className="welcome-jasmine-left" />
          <JasmineSpray className="welcome-jasmine-right" />

          {/* Signature MD Logo crown */}
          <motion.div
            className="welcome-crown-logo"
            initial={{ opacity: 0, scale: 0.88 }}
            animate={introComplete ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.88 }}
            transition={{ duration: 0.75, delay: 0.12 }}
          >
            <MonogramCrest size={126} variant="ivory" />
          </motion.div>

          {/* Personalized Guest Badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={introComplete ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.65, delay: 0.2 }}
          >
            <span className="welcome-invite-badge">
              <Sparkles size={13} aria-hidden="true" />
              <span>
                {guestName ? t.welcome.eyebrowPersonalized : t.reveal.chapterLabel}
              </span>
            </span>
          </motion.div>

          {/* Honored Guest Name or Warm Family Greeting */}
          <motion.h1
            className="welcome-guest-name"
            initial={{ opacity: 0, y: 16 }}
            animate={introComplete ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.82, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            {guestName || t.welcome.defaultGuest}
          </motion.h1>

          <div style={{ maxWidth: 250, margin: '0 auto 1.05rem' }}>
            <KolamDivider color="#C88A6B" />
          </div>

          <motion.p
            className="welcome-message"
            initial={{ opacity: 0, y: 10 }}
            animate={introComplete ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.7, delay: 0.36 }}
          >
            {t.welcome.message}
          </motion.p>

          {/* Flexbox side-by-side names & dashed heart connector */}
          <motion.div
            className="welcome-couple-strip"
            initial={{ opacity: 0, y: 14 }}
            animate={introComplete ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.75, delay: 0.44 }}
          >
            <div className="welcome-couple-flex">
              <span className="welcome-couple-person">{groomFullDisplay}</span>
              <span className="welcome-heart-connector" aria-hidden="true">
                <span className="welcome-dashed-line" />
                <Heart size={15} className="welcome-heart-icon" fill="currentColor" />
                <span className="welcome-dashed-line" />
              </span>
              <span className="welcome-couple-person">{brideFullDisplay}</span>
            </div>
            <p className="welcome-couple-meta">
              <span>{dateDisplay}</span>
              <span aria-hidden="true">·</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                <MapPin size={12} aria-hidden="true" />
                {placeDisplay}
              </span>
            </p>
          </motion.div>

          {/* Quick Jump Editorial Actions */}
          <motion.div
            className="welcome-hero-ctas"
            initial={{ opacity: 0, y: 12 }}
            animate={introComplete ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.7, delay: 0.52 }}
          >
            <a href="#events" className="btn-primary">
              <CalendarHeart size={16} aria-hidden="true" />
              <span>{t.events.heading}</span>
            </a>
            <a href="#countdown" className="btn-outline">
              <span>{t.reveal.saveTheDate}</span>
            </a>
          </motion.div>

          <a href="#couple" className="scroll-cue">
            <span>{t.welcome.scrollCue}</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown size={17} aria-hidden="true" />
            </motion.span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
