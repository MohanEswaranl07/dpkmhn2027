import { useEffect, useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowDown, ArrowUp } from 'lucide-react';
import { CoupleReveal } from './components/CoupleReveal';
import { CursorEffects } from './components/CursorEffects';
import { EnvelopeIntro } from './components/EnvelopeIntro';
import { EventDetails } from './components/EventDetails';
import { GrandFinale } from './components/GrandFinale';
import { GuestWelcome } from './components/GuestWelcome';
import { MusicControl } from './components/MusicControl';
import { PersonalLetter } from './components/PersonalLetter';
import { WeddingCountdown } from './components/WeddingCountdown';
import { WeddingFunWheel } from './components/WeddingFunWheel';
import { useAudio } from './hooks/useAudio';
import { useClock } from './hooks/useClock';
import { useLanguage } from './hooks/useLanguage';
import { getGuestNameFromUrl } from './utils/url';

const SECTION_IDS = [
  'welcome',
  'couple',
  'countdown',
  'events',
  'mission',
  'letter',
  'finale',
] as const;

type SectionId = (typeof SECTION_IDS)[number];

export function App() {
  const { lang, t } = useLanguage();
  const nowMs = useClock();
  const audio = useAudio();

  const [guestName] = useState<string>(() => getGuestNameFromUrl());
  const [introVisible, setIntroVisible] = useState<boolean>(true);
  const [showBackToTop, setShowBackToTop] = useState<boolean>(false);
  const [showScrollMoreCue, setShowScrollMoreCue] = useState<boolean>(true);
  const [activeSection, setActiveSection] = useState<SectionId>('welcome');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  // Track scroll position for back-to-top and "scroll for more" mobile cue
  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 420);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setShowScrollMoreCue(window.scrollY < maxScroll - 140);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Track active section for minimal desktop progress dots
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      { threshold: [0.25, 0.55] },
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleOpenComplete = () => {
    setIntroVisible(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleReplayIntro = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setIntroVisible(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      {/* Interactive sparkle & petal cursor entertainment */}
      <CursorEffects />

      {/* Slim scroll progress indicator */}
      {!introVisible && (
        <div className="scroll-progress-track" aria-hidden="true">
          <motion.div className="scroll-progress-fill" style={{ scaleX }} />
        </div>
      )}

      {/* Minimal vertical section progress dots on wide desktops */}
      {!introVisible && (
        <nav className="section-dots" aria-label="Invitation sections">
          {SECTION_IDS.map((id) => (
            <button
              key={id}
              type="button"
              className="section-dot-btn"
              aria-label={t.nav.sections[id]}
              aria-current={activeSection === id ? 'true' : undefined}
              onClick={() => {
                document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
              }}
            />
          ))}
        </nav>
      )}

      {/* Section 01 — Cinematic Envelope Opening */}
      <EnvelopeIntro
        visible={introVisible}
        t={t}
        lang={lang}
        onOpenComplete={handleOpenComplete}
        onUserInteract={audio.startAfterInteraction}
      />

      {/* Main Vertical Editorial Experience */}
      <main aria-hidden={introVisible || undefined}>
        <GuestWelcome
          guestName={guestName}
          t={t}
          lang={lang}
          introComplete={!introVisible}
        />
        <CoupleReveal t={t} lang={lang} />
        <WeddingCountdown nowMs={nowMs} t={t} lang={lang} />
        <EventDetails nowMs={nowMs} t={t} lang={lang} />
        <WeddingFunWheel guestName={guestName} t={t} lang={lang} />
        <PersonalLetter t={t} />
        <GrandFinale
          guestName={guestName}
          t={t}
          lang={lang}
          onReplayIntro={handleReplayIntro}
        />
      </main>

      {/* Minimal transparent mute/unmute control */}
      {!introVisible && (
        <MusicControl
          isMuted={audio.isMuted}
          missingHintVisible={audio.missingHintVisible}
          onToggleMute={audio.toggleMute}
          t={t}
        />
      )}

      {/* Subtle pulsing scroll-down indicator so mobile guests always know there is more below */}
      {!introVisible && showScrollMoreCue && (
        <button
          type="button"
          className="scroll-more-pill"
          aria-label="Scroll down to view more"
          onClick={() => {
            const idx = SECTION_IDS.indexOf(activeSection);
            const nextId = SECTION_IDS[Math.min(idx + 1, SECTION_IDS.length - 1)];
            if (nextId && nextId !== activeSection) {
              document.getElementById(nextId)?.scrollIntoView({ behavior: 'smooth' });
            } else {
              window.scrollBy({ top: Math.round(window.innerHeight * 0.72), behavior: 'smooth' });
            }
          }}
        >
          <ArrowDown size={15} strokeWidth={2} aria-hidden="true" />
        </button>
      )}

      {/* Minimal transparent back-to-top button */}
      {!introVisible && showBackToTop && (
        <button
          type="button"
          className="back-to-top-btn floating-transparent-btn"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label={t.nav.backToTop}
        >
          <ArrowUp size={15} strokeWidth={1.8} aria-hidden="true" />
        </button>
      )}
    </MotionConfig>
  );
}

export default App;
