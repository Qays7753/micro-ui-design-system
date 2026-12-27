import { useSyncExternalStore } from 'react';

const QUERY = '(prefers-reduced-motion: reduce)';
const list = (): MediaQueryList | null =>
  typeof window !== 'undefined' && typeof window.matchMedia === 'function' ? window.matchMedia(QUERY) : null;

function subscribe(change: () => void): () => void {
  const m = list();
  m?.addEventListener('change', change);
  return () => m?.removeEventListener('change', change);
}

/** إعداد «تقليل الحركة» في الجهاز، إلا إن حدده التطبيق. */
export function useReduced(forced: boolean | undefined): boolean {
  const device = useSyncExternalStore(subscribe, () => list()?.matches ?? false, () => false);
  return forced ?? device;
}
