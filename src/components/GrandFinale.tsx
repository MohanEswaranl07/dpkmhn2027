import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUp,
  Check,
  Download,
  Link2,
  Phone,
  RotateCcw,
  Share2,
} from 'lucide-react';
import { WEDDING_CONFIG } from '../config/wedding';
import type { Translations } from '../locales/en';
import { downloadInvitationCard } from '../utils/invitationCard';
import {
  buildPersonalizedUrl,
  buildWhatsAppShareUrl,
  copyToClipboard,
  getBaseInvitationUrl,
} from '../utils/url';
import { KolamDivider, MonogramCrest } from './artwork/WeddingArtwork';
import { ParticleCanvas } from './ParticleCanvas';

interface GrandFinaleProps {
  guestName: string;
  t: Translations;
  lang: 'en' | 'ta';
  onReplayIntro: () => void;
}

function WhatsAppOutlineIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      <path d="M9.6 8.9c.2-.4.5-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4 0 .6l-.4.5c-.1.1-.2.3-.1.5.3.6 1 1.4 1.8 1.9.2.1.4.1.6-.1l.6-.6c.2-.2.4-.2.6-.1l1.5.7c.2.1.4.3.4.5 0 .4-.2 1.1-.6 1.5-.4.4-1.1.7-2 .5-1.1-.2-2.5-.9-3.8-2.2-1.2-1.2-2-2.6-2.2-3.7-.1-.8.2-1.4.5-1.6z" />
    </svg>
  );
}

export function GrandFinale({
  guestName,
  t,
  lang,
  onReplayIntro,
}: GrandFinaleProps) {
  const [copiedMode, setCopiedMode] = useState<'none' | 'current' | 'general'>('none');
  const [downloading, setDownloading] = useState(false);

  const generalUrl = getBaseInvitationUrl();
  const currentShareUrl = guestName ? buildPersonalizedUrl(guestName) : generalUrl;
  const shareMessage = guestName
    ? t.finale.shareMessagePersonalized
    : t.finale.shareMessageGeneral;

  const whatsappCurrentHref = buildWhatsAppShareUrl(shareMessage, currentShareUrl);
  const whatsappGeneralHref = buildWhatsAppShareUrl(
    t.finale.shareMessageGeneral,
    generalUrl,
  );

  const canNativeShare =
    typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const handleCopy = async (mode: 'current' | 'general') => {
    const url = mode === 'general' ? generalUrl : currentShareUrl;
    const ok = await copyToClipboard(url);
    if (ok) {
      setCopiedMode(mode);
      window.setTimeout(() => setCopiedMode('none'), 2600);
    }
  };

  const handleNativeShare = async () => {
    if (!canNativeShare) return;
    try {
      await navigator.share({
        title: WEDDING_CONFIG.seo.title,
        text: shareMessage,
        url: currentShareUrl,
      });
    } catch {
      // Guest dismissed share sheet — ignore cleanly
    }
  };

  const handleDownloadCard = async () => {
    setDownloading(true);
    try {
      await downloadInvitationCard({ guestName, lang });
    } finally {
      window.setTimeout(() => setDownloading(false), 600);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="finale"
      className="finale-section teal-silk"
      aria-label={t.nav.sections.finale}
    >
      <ParticleCanvas mode="fireworks" active />
      <ParticleCanvas mode="petals-gold" active />

      <div className="section-inner">
        <motion.div
          className="finale-inner"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <MonogramCrest size={126} variant="gold" />

          <p className="eyebrow" style={{ color: 'var(--rosegold-light)', marginTop: '1.35rem' }}>
            {t.finale.eyebrow}
          </p>

          <p className="finale-line-primary">{t.finale.line1}</p>
          <p className="finale-line-secondary">{t.finale.line2}</p>
          <p className="finale-line-see-you">{t.finale.line3}</p>

          <div style={{ maxWidth: 230, margin: '0 auto 1.4rem' }}>
            <KolamDivider color="#E9BEA3" />
          </div>

          <p className="finale-names">
            {lang === 'ta'
              ? `${WEDDING_CONFIG.couple.groomTamil} & ${WEDDING_CONFIG.couple.brideTamil}`
              : `${WEDDING_CONFIG.couple.groomFirst} & ${WEDDING_CONFIG.couple.brideFirst}`}
          </p>
          <p className="finale-date">{WEDDING_CONFIG.weddingDate.shortNumeric}</p>

          <div className="finale-share-rule">{t.finale.shareDivider}</div>

          <div className="finale-actions-flex" role="group" aria-label={t.finale.shareDivider}>
            <a
              href={whatsappCurrentHref}
              target="_blank"
              rel="noopener noreferrer"
              className="finale-icon-link finale-share-icon"
              aria-label={t.finale.shareWhatsApp}
              title={t.finale.shareWhatsApp}
            >
              <WhatsAppOutlineIcon size={22} />
            </a>

            <button
              type="button"
              className="finale-icon-link finale-share-icon"
              onClick={() => handleCopy('current')}
              aria-label={copiedMode === 'current' ? t.finale.copied : t.finale.copyLink}
              title={copiedMode === 'current' ? t.finale.copied : t.finale.copyLink}
            >
              {copiedMode === 'current' ? (
                <Check size={22} strokeWidth={1.9} aria-hidden="true" />
              ) : (
                <Link2 size={22} strokeWidth={1.75} aria-hidden="true" />
              )}
            </button>

            {canNativeShare && (
              <button
                type="button"
                className="finale-icon-link finale-share-icon"
                onClick={handleNativeShare}
                aria-label={t.finale.nativeShare}
                title={t.finale.nativeShare}
              >
                <Share2 size={21} strokeWidth={1.75} aria-hidden="true" />
              </button>
            )}

            <button
              type="button"
              className="finale-icon-link finale-share-icon"
              onClick={handleDownloadCard}
              disabled={downloading}
              aria-label={downloading ? t.finale.downloading : t.finale.downloadCard}
              title={downloading ? t.finale.downloading : t.finale.downloadCard}
            >
              <Download size={22} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>

          {copiedMode === 'current' && (
            <p className="finale-copied-feedback" role="status">
              {t.finale.copied}
            </p>
          )}

          {guestName && (
            <div style={{ marginTop: '1rem' }}>
              <p className="finale-personal-note">
                {t.finale.personalShareNote.replace('{name}', guestName)}
              </p>
              <div className="finale-secondary-links" style={{ marginTop: '0.6rem' }}>
                <a
                  href={whatsappGeneralHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="finale-text-link"
                >
                  <WhatsAppOutlineIcon size={14} />
                  <span>{t.finale.shareGeneralWhatsApp}</span>
                </a>
                <button
                  type="button"
                  className="finale-text-link"
                  onClick={() => handleCopy('general')}
                >
                  {copiedMode === 'general' ? (
                    <Check size={14} strokeWidth={1.9} aria-hidden="true" />
                  ) : (
                    <Link2 size={14} strokeWidth={1.8} aria-hidden="true" />
                  )}
                  <span>
                    {copiedMode === 'general'
                      ? t.finale.copied
                      : t.finale.copyGeneralLink}
                  </span>
                </button>
              </div>
            </div>
          )}

          <div className="finale-contact-block">
            <div className="finale-share-rule finale-contact-rule">
              {t.finale.contactDivider}
            </div>
            <div className="finale-contact-flex">
              <div className="finale-contact-group">
                <span className="finale-contact-name">{t.finale.groomContact}</span>
                <a
                  href={WEDDING_CONFIG.contacts.groom.telHref}
                  className="finale-contact-phone-text"
                >
                  {WEDDING_CONFIG.contacts.groom.display}
                </a>
                <div className="finale-contact-icons">
                  <a
                    href={WEDDING_CONFIG.contacts.groom.telHref}
                    className="finale-icon-link"
                    aria-label={t.finale.callAria.replace('{name}', t.finale.groomContact)}
                  >
                    <Phone size={18} strokeWidth={1.7} aria-hidden="true" />
                  </a>
                  <a
                    href={WEDDING_CONFIG.contacts.groom.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="finale-icon-link"
                    aria-label={t.finale.whatsappAria.replace('{name}', t.finale.groomContact)}
                  >
                    <WhatsAppOutlineIcon size={18} />
                  </a>
                </div>
              </div>

              <span className="finale-contact-separator" aria-hidden="true">
                <span className="finale-separator-diamond" />
              </span>

              <div className="finale-contact-group">
                <span className="finale-contact-name">{t.finale.brideContact}</span>
                <a
                  href={WEDDING_CONFIG.contacts.bride.telHref}
                  className="finale-contact-phone-text"
                >
                  {WEDDING_CONFIG.contacts.bride.display}
                </a>
                <div className="finale-contact-icons">
                  <a
                    href={WEDDING_CONFIG.contacts.bride.telHref}
                    className="finale-icon-link"
                    aria-label={t.finale.callAria.replace('{name}', t.finale.brideContact)}
                  >
                    <Phone size={18} strokeWidth={1.7} aria-hidden="true" />
                  </a>
                  <a
                    href={WEDDING_CONFIG.contacts.bride.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="finale-icon-link"
                    aria-label={t.finale.whatsappAria.replace('{name}', t.finale.brideContact)}
                  >
                    <WhatsAppOutlineIcon size={18} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="finale-secondary-links">
            <button
              type="button"
              className="finale-text-link"
              onClick={onReplayIntro}
            >
              <RotateCcw size={14} aria-hidden="true" />
              <span>{t.finale.replayIntro}</span>
            </button>
            <button
              type="button"
              className="finale-text-link"
              onClick={scrollToTop}
            >
              <ArrowUp size={14} aria-hidden="true" />
              <span>{t.finale.backToTop}</span>
            </button>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
