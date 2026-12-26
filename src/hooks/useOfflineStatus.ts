import { useEffect, useState } from 'react';

export interface OfflineStatus {
  isOnline: boolean;
  offlineReady: boolean;
}

/**
 * Tracks browser connectivity and whether the service worker has finished
 * precaching the guide for offline reading.
 */
export function useOfflineStatus(): OfflineStatus {
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true,
  );
  const [offlineReady, setOfflineReady] = useState<boolean>(() =>
    typeof navigator !== 'undefined' &&
    'serviceWorker' in navigator &&
    Boolean(navigator.serviceWorker.controller),
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    let cancelled = false;
    if (import.meta.env.PROD && 'serviceWorker' in navigator) {
      navigator.serviceWorker.ready
        .then((registration) => {
          if (!cancelled && registration.active) {
            setOfflineReady(true);
          }
        })
        .catch(() => {
          /* ignore restricted serviceWorker environments */
        });
    }

    return () => {
      cancelled = true;
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return { isOnline, offlineReady };
}
