import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { CalendarPlus, MapPin } from 'lucide-react';
import { WEDDING_CONFIG } from '../config/wedding';
import type { Translations } from '../locales/en';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { downloadEventIcs } from '../utils/calendar';
import { getEventStatus } from '../utils/time';
import {
  JasmineSpray,
  KolamDivider,
  KuthuvilakkuLamp,
} from './artwork/WeddingArtwork';

interface EventDetailsProps {
  nowMs: number;
  t: Translations;
  lang: 'en' | 'ta';
}

export function EventDetails({ nowMs, t, lang }: EventDetailsProps) {
  const ceremony = WEDDING_CONFIG.events.ceremony;
  const reception = WEDDING_CONFIG.events.reception;
  const ceremonyRef = useRef<HTMLElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const isCeremonyInView = useInView(ceremonyRef, { once: true, amount: 0.35 });
  const lampsLit = reducedMotion || isCeremonyInView;

  const ceremonyStatus = getEventStatus(ceremony, nowMs);
  const receptionStatus = getEventStatus(reception, nowMs);

  const statusLabel = {
    upcoming: t.events.status.upcoming,
    live: t.events.status.live,
    completed: t.events.status.completed,
  };

  return (
    <section
      id="events"
      className="events-section"
      aria-label={t.nav.sections.events}
    >
      {/* Editorial Section Heading */}
      <div className="events-intro paper-texture">
        <div className="section-inner">
          <h2 className="section-heading">{t.events.heading}</h2>
          <div style={{ maxWidth: 240, margin: '0.9rem auto 0' }}>
            <KolamDivider />
          </div>
        </div>
      </div>

      {/* Distinct Design 1: Sacred Temple Sanctuary (Peacock Teal + Temple Art + Brass Lamps) */}
      <article
        ref={ceremonyRef}
        className={`ceremony-band teal-silk${lampsLit ? ' is-divine-lit' : ''}`}
        aria-labelledby="ceremony-title"
      >
        <img
          src={WEDDING_CONFIG.assets.weddingTemple}
          alt=""
          className="ceremony-temple-art"
          loading="lazy"
          aria-hidden="true"
        />
        <div className="ceremony-temple-scrim" aria-hidden="true" />
        <div className="ceremony-divine-glow" aria-hidden="true" />

        <div className="section-inner">
          <motion.div
            className="ceremony-layout"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="ceremony-center-col">
              <div className="ceremony-diya-wrap">
                <KuthuvilakkuLamp className="ceremony-diya" lit={lampsLit} />
              </div>

              {ceremonyStatus !== 'upcoming' && (
                <span
                  className={`event-status-badge status-${ceremonyStatus}-dark`}
                  aria-live="polite"
                >
                  <span className="status-dot" aria-hidden="true" />
                  <span>{statusLabel[ceremonyStatus]}</span>
                </span>
              )}

              <p
                className="eyebrow"
                style={{ color: 'var(--rosegold-light)', marginTop: '0.2rem' }}
              >
                {t.events.ceremony.tag}
              </p>

              <h3 id="ceremony-title" className="event-title-dark">
                {t.events.ceremony.title}
              </h3>

              <p style={{ margin: '0.2rem 0 0', color: 'rgba(255,249,241,0.9)', fontSize: '0.96rem' }}>
                {ceremony.dayDisplay[lang]}, {ceremony.dateDisplay[lang]}
              </p>

              <p className="event-timing-dark">{ceremony.timeDisplay[lang]}</p>

              <div style={{ maxWidth: 210, margin: '0 auto 1.35rem' }}>
                <KolamDivider color="#E9BEA3" />
              </div>

              <p className="event-meta-label-dark">{t.events.ceremony.venueLabel}</p>
              <p className="event-venue-dark">{ceremony.venueName[lang]}</p>
              <p className="event-address-dark">
                {ceremony.addressLines[lang].join(', ')}
              </p>

              <div className="event-actions-row">
                <a
                  href={ceremony.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold"
                >
                  <MapPin size={16} aria-hidden="true" />
                  <span>{t.events.getDirections}</span>
                </a>
                <button
                  type="button"
                  className="btn-outline-light"
                  onClick={() => downloadEventIcs(ceremony, lang)}
                >
                  <CalendarPlus size={16} aria-hidden="true" />
                  <span>{t.events.addToCalendar}</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </article>

      {/* Distinct Design 2: Airy Floral & Golden Celebration Pavilion (Full Background Reception Hall like Temple) */}
      <article className="reception-band" aria-labelledby="reception-title">
        <img
          src={WEDDING_CONFIG.assets.receptionHall}
          alt=""
          className="reception-bg-art"
          loading="lazy"
          aria-hidden="true"
        />
        <div className="reception-bg-scrim" aria-hidden="true" />
        <JasmineSpray className="reception-jasmine-left" />
        <JasmineSpray className="reception-jasmine-right" flip />

        <div className="section-inner">
          <motion.div
            className="reception-centered"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            {receptionStatus !== 'upcoming' && (
              <span
                className={`event-status-badge status-${receptionStatus}-light`}
                aria-live="polite"
              >
                <span className="status-dot" aria-hidden="true" />
                <span>{statusLabel[receptionStatus]}</span>
              </span>
            )}

            <p className="eyebrow" style={{ marginTop: '1rem' }}>
              {t.events.reception.tag}
            </p>

            <h3 id="reception-title" className="event-title-light">
              {t.events.reception.title}
            </h3>

            <p
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.18rem, 2.8vw, 1.48rem)',
                color: 'var(--ink)',
                margin: '0.35rem 0 0.25rem',
              }}
            >
              {reception.dayDisplay[lang]}, {reception.dateDisplay[lang]}
            </p>

            <p
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.42rem, 3.4vw, 1.95rem)',
                fontWeight: 600,
                color: 'var(--teal)',
                margin: '0.2rem 0 1.15rem',
              }}
            >
              {reception.timeDisplay[lang]}
            </p>

            <div style={{ maxWidth: 210, margin: '0 auto 1.15rem' }}>
              <KolamDivider color="#C88A6B" />
            </div>

            <p className="event-meta-label-light">{t.events.reception.venueLabel}</p>
            <p
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.32rem, 3.2vw, 1.72rem)',
                fontWeight: 600,
                color: 'var(--ink)',
                margin: 0,
                lineHeight: 1.25,
              }}
            >
              {reception.venueName[lang]}
            </p>
            <p style={{ margin: '0.3rem 0 0', color: 'var(--ink-muted)', fontSize: '0.96rem' }}>
              {reception.addressLines[lang].join(', ')}
            </p>

            <div className="event-actions-row">
              <a
                href={reception.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <MapPin size={16} aria-hidden="true" />
                <span>{t.events.getDirections}</span>
              </a>
              <button
                type="button"
                className="btn-outline"
                onClick={() => downloadEventIcs(reception, lang)}
              >
                <CalendarPlus size={16} aria-hidden="true" />
                <span>{t.events.addToCalendar}</span>
              </button>
            </div>
          </motion.div>
        </div>
      </article>
    </section>
  );
}
