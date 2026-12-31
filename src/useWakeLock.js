import { useEffect } from 'react';

// Keeps the screen on. The browser drops the lock whenever the app is hidden,
// so it is requested again each time the app comes back.
export default function useWakeLock(on) {
  useEffect(() => {
    if (!on || !navigator.wakeLock) return undefined;
    let sentinel;
    let ended = false;
    const request = async () => {
      if (document.visibilityState !== 'visible') return;
      if (sentinel && !sentinel.released) return;
      try {
        const lock = await navigator.wakeLock.request('screen');
        if (ended) lock.release();
        else sentinel = lock;
      } catch {
        // Refused, for example in battery saver mode.
      }
    };
    request();
    document.addEventListener('visibilitychange', request);
    return () => {
      ended = true;
      document.removeEventListener('visibilitychange', request);
      sentinel?.release();
    };
  }, [on]);
}
