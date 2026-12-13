/**
 * motion/motion-level.ts — the level probes the ported motions read (A10,
 * Decision 43). The app's MotionProvider (ت1) plants its state on the root
 * element (`data-ds-motion-reduced` / `data-ds-motion-tier`); the OS media
 * query is the standalone truth when no provider runs. Both are honored:
 * a forced reduced attribute wins alongside an off OS setting and vice
 * versa — the motions must degrade on either signal (§3.6).
 */

export function motionReduced(): boolean {
  if (typeof document !== 'undefined') {
    if (document.documentElement.getAttribute('data-ds-motion-reduced') === 'true') return true;
  }
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  return false;
}

export function motionLightTier(): boolean {
  if (typeof document !== 'undefined') {
    return document.documentElement.getAttribute('data-ds-motion-tier') === 'light';
  }
  return false;
}
