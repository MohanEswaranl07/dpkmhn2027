import { useEffect, useState } from 'react';

/**
 * Returns a live epoch timestamp updated every second.
 * Stops ticking while the tab is hidden to conserve battery and CPU on mobile devices.
 */
export function useClock(): number {
  const [now, setNow] = useState<number>(() => Date.now());

  useEffect(() => {
    let timerId: number | null = null;

    const tick = () => setNow(Date.now());

    const start = () => {
      if (timerId !== null) return;
      tick();
      timerId = window.setInterval(tick, 1000);
    };

    const stop = () => {
      if (timerId === null) return;
      window.clearInterval(timerId);
      timerId = null;
    };

    const handleVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    start();
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      stop();
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return now;
}
