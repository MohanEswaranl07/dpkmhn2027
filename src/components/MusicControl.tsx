import { Volume2, VolumeX } from 'lucide-react';
import type { Translations } from '../locales/en';

interface MusicControlProps {
  isMuted: boolean;
  missingHintVisible: boolean;
  onToggleMute: () => void;
  t: Translations;
}

export function MusicControl({
  isMuted,
  missingHintVisible,
  onToggleMute,
  t,
}: MusicControlProps) {
  return (
    <div className="floating-music-dock" role="region" aria-label={t.audio.ariaControl}>
      {missingHintVisible && (
        <div className="music-hint" role="status">
          {t.audio.missingNotice}
        </div>
      )}
      <button
        type="button"
        className="floating-transparent-btn"
        onClick={onToggleMute}
        aria-label={isMuted ? t.audio.unmute : t.audio.mute}
        title={isMuted ? t.audio.unmute : t.audio.mute}
      >
        {isMuted ? (
          <VolumeX size={15} strokeWidth={1.8} aria-hidden="true" />
        ) : (
          <Volume2 size={15} strokeWidth={1.8} aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
