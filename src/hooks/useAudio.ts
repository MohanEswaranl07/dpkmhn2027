import { useCallback, useEffect, useRef, useState } from 'react';
import { WEDDING_CONFIG } from '../config/wedding';

const PREF_KEY = 'md_wedding_audio_pref';
const TARGET_VOLUME = 0.42;
const FADE_DURATION_MS = 900;

interface StoredAudioPref {
  enabled: boolean;
  muted: boolean;
}

function loadPref(): StoredAudioPref {
  if (typeof window === 'undefined') return { enabled: true, muted: false };
  try {
    const raw = window.localStorage.getItem(PREF_KEY);
    if (!raw) return { enabled: true, muted: false };
    const parsed = JSON.parse(raw) as Partial<StoredAudioPref>;
    return {
      enabled: typeof parsed.enabled === 'boolean' ? parsed.enabled : true,
      muted: typeof parsed.muted === 'boolean' ? parsed.muted : false,
    };
  } catch {
    return { enabled: true, muted: false };
  }
}

function savePref(pref: StoredAudioPref): void {
  try {
    window.localStorage.setItem(PREF_KEY, JSON.stringify(pref));
  } catch {
    // Ignore storage errors
  }
}

export function useAudio() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeFrameRef = useRef<number | null>(null);

  const [pref, setPref] = useState<StoredAudioPref>(loadPref);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isAvailable, setIsAvailable] = useState<boolean>(true);
  const [missingHintVisible, setMissingHintVisible] = useState(false);

  const cancelFade = useCallback(() => {
    if (fadeFrameRef.current !== null) {
      window.cancelAnimationFrame(fadeFrameRef.current);
      fadeFrameRef.current = null;
    }
  }, []);

  const fadeTo = useCallback(
    (audio: HTMLAudioElement, targetVol: number, onDone?: () => void) => {
      cancelFade();
      const startVol = audio.volume;
      const delta = targetVol - startVol;
      const startTime = performance.now();

      const step = (now: number) => {
        const progress = Math.min(1, (now - startTime) / FADE_DURATION_MS);
        const eased = 1 - Math.pow(1 - progress, 3);
        audio.volume = Math.max(0, Math.min(1, startVol + delta * eased));
        if (progress < 1) {
          fadeFrameRef.current = window.requestAnimationFrame(step);
        } else {
          fadeFrameRef.current = null;
          onDone?.();
        }
      };

      fadeFrameRef.current = window.requestAnimationFrame(step);
    },
    [cancelFade],
  );

  useEffect(() => {
    const audio = new Audio();
    audio.src = WEDDING_CONFIG.assets.backgroundAudio;
    audio.loop = true;
    audio.preload = 'metadata';
    audio.volume = 0;

    const handleError = () => {
      setIsAvailable(false);
      setIsPlaying(false);
    };

    const handleCanPlay = () => {
      setIsAvailable(true);
    };

    const handlePause = () => setIsPlaying(false);
    const handlePlay = () => setIsPlaying(true);

    audio.addEventListener('error', handleError);
    audio.addEventListener('canplaythrough', handleCanPlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('play', handlePlay);

    audioRef.current = audio;

    // Quietly check whether the local audio file is actually deployed
    fetch(WEDDING_CONFIG.assets.backgroundAudio, { method: 'HEAD' })
      .then((res) => {
        const contentType = res.headers.get('content-type') || '';
        if (!res.ok || contentType.includes('text/html')) {
          setIsAvailable(false);
        }
      })
      .catch(() => {
        // Leave availability based on audio element events
      });

    return () => {
      cancelFade();
      audio.pause();
      audio.removeEventListener('error', handleError);
      audio.removeEventListener('canplaythrough', handleCanPlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('play', handlePlay);
      audioRef.current = null;
    };
  }, [cancelFade]);

  const startAfterInteraction = useCallback(async () => {
    if (!pref.enabled || pref.muted || !isAvailable) return;
    const audio = audioRef.current;
    if (!audio) return;

    try {
      audio.muted = false;
      audio.volume = 0;
      await audio.play();
      fadeTo(audio, TARGET_VOLUME);
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  }, [fadeTo, isAvailable, pref.enabled, pref.muted]);

  const togglePlay = useCallback(async () => {
    if (!isAvailable) {
      setMissingHintVisible(true);
      window.setTimeout(() => setMissingHintVisible(false), 4500);
      return;
    }
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      const next: StoredAudioPref = { ...pref, enabled: false };
      setPref(next);
      savePref(next);
      fadeTo(audio, 0, () => {
        audio.pause();
        setIsPlaying(false);
      });
    } else {
      const next: StoredAudioPref = { enabled: true, muted: false };
      setPref(next);
      savePref(next);
      audio.muted = false;
      try {
        await audio.play();
        fadeTo(audio, TARGET_VOLUME);
        setIsPlaying(true);
      } catch {
        setIsAvailable(false);
        setMissingHintVisible(true);
        window.setTimeout(() => setMissingHintVisible(false), 4500);
      }
    }
  }, [fadeTo, isAvailable, isPlaying, pref]);

  const toggleMute = useCallback(() => {
    if (!isAvailable) {
      setMissingHintVisible(true);
      window.setTimeout(() => setMissingHintVisible(false), 4500);
      return;
    }
    const audio = audioRef.current;
    const nextMuted = !pref.muted;
    const next: StoredAudioPref = { ...pref, muted: nextMuted };
    setPref(next);
    savePref(next);

    if (!audio) return;
    if (nextMuted) {
      fadeTo(audio, 0, () => {
        audio.muted = true;
      });
    } else {
      audio.muted = false;
      if (audio.paused) {
        audio.volume = 0;
        audio
          .play()
          .then(() => {
            fadeTo(audio, TARGET_VOLUME);
            setIsPlaying(true);
          })
          .catch(() => {
            setIsPlaying(false);
          });
      } else {
        fadeTo(audio, TARGET_VOLUME);
      }
    }
  }, [fadeTo, isAvailable, isPlaying, pref]);

  return {
    isPlaying,
    isMuted: pref.muted,
    isAvailable,
    missingHintVisible,
    startAfterInteraction,
    togglePlay,
    toggleMute,
  };
}
