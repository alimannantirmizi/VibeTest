import { useEffect, useRef } from 'react';

/**
 * Tracks real, active play time: the clock only runs while the tab is visible.
 * Calls onTick roughly every second with the milliseconds accumulated since
 * the last tick, so the caller can fold it into persisted progress.
 */
export function usePlayTime(active: boolean, onTick: (deltaMs: number) => void) {
  const lastTick = useRef<number>(Date.now());
  const onTickRef = useRef(onTick);
  onTickRef.current = onTick;

  useEffect(() => {
    if (!active) return;
    lastTick.current = Date.now();

    const tick = () => {
      const now = Date.now();
      if (document.visibilityState === 'visible') {
        onTickRef.current(now - lastTick.current);
      }
      lastTick.current = now;
    };

    const interval = setInterval(tick, 1000);
    const onVisibility = () => {
      // Reset the anchor when returning, so hidden time is never counted.
      lastTick.current = Date.now();
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      clearInterval(interval);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [active]);
}
