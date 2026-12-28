import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { CalendarPlus, Heart } from 'lucide-react';
import { WEDDING_CONFIG } from '../config/wedding';
import type { Translations } from '../locales/en';
import { downloadMultipleEventsIcs } from '../utils/calendar';
import {
  getFebruary2027Calendar,
  getWeddingCountdown,
  getWeddingPhase,
  padTwo,
} from '../utils/time';

interface WeddingCountdownProps {
  nowMs: number;
  t: Translations;
  lang: 'en' | 'ta';
}

export function WeddingCountdown({ nowMs, t, lang }: WeddingCountdownProps) {
  const countdown = getWeddingCountdown(nowMs);
  const phase = getWeddingPhase(nowMs);
  const weeks = useMemo(() => getFebruary2027Calendar(), []);

  const statusText = t.countdown.states[phase];

  const units = [
    { key: 'days', value: String(countdown.days).padStart(2, '0'), label: t.countdown.days },
    { key: 'hours', value: padTwo(countdown.hours), label: t.countdown.hours },
    { key: 'minutes', value: padTwo(countdown.minutes), label: t.countdown.minutes },
    { key: 'seconds', value: padTwo(countdown.seconds), label: t.countdown.seconds },
  ];

  return (
    <section
      id="countdown"
      className="countdown-section"
      aria-label={t.nav.sections.countdown}
    >
      <div className="section-inner">
        <div className="countdown-grid">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="eyebrow">{t.countdown.eyebrow}</p>
            <h2 className="section-heading">{t.countdown.heading}</h2>

            <div className="countdown-timer-row" role="timer" aria-live="off">
              {units.map((unit) => (
                <div key={unit.key} className="countdown-unit">
                  <span className="countdown-num">{unit.value}</span>
                  <span className="countdown-label">{unit.label}</span>
                </div>
              ))}
            </div>

            <p className="countdown-status-line" aria-live="polite">
              {statusText}
            </p>
            <p className="countdown-tz">{t.countdown.timezoneNote}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="calendar-sheet">
              <div className="calendar-header">
                <h3 className="calendar-month">{t.countdown.calendarMonth}</h3>
              </div>

              <table className="calendar-table" aria-label={t.countdown.calendarMonth}>
                <thead>
                  <tr>
                    {t.countdown.calendarWeekdays.map((wd, idx) => (
                      <th key={`${wd}-${idx}`} scope="col">
                        {wd}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {weeks.map((week, wIdx) => (
                    <tr key={`week-${wIdx}`}>
                      {week.map((day, dIdx) => {
                        const isWeddingDay = day === WEDDING_CONFIG.weddingDate.day;
                        return (
                          <td key={`d-${wIdx}-${dIdx}`}>
                            {day === null ? (
                              ''
                            ) : isWeddingDay ? (
                              <span
                                className="calendar-day-highlight"
                                aria-label={`${day} ${t.countdown.calendarMonth} — ${t.countdown.calendarHighlightLabel}`}
                              >
                                {day}
                              </span>
                            ) : (
                              day
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>

              <p className="calendar-caption">
                <Heart size={13} fill="currentColor" aria-hidden="true" />
                <span>
                  {WEDDING_CONFIG.weddingDate.day} · {t.countdown.calendarHighlightLabel}
                </span>
              </p>

              <div className="calendar-save-wrap">
                <button
                  type="button"
                  className="btn-primary calendar-save-btn"
                  onClick={() =>
                    downloadMultipleEventsIcs(
                      [WEDDING_CONFIG.events.ceremony, WEDDING_CONFIG.events.reception],
                      lang,
                    )
                  }
                >
                  <CalendarPlus size={16} aria-hidden="true" />
                  <span>{t.reveal.saveTheDate}</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
