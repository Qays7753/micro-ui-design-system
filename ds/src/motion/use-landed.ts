/**
 * motion/use-landed.ts — ح26 «وصل هنا» (the addendum §5-ج): the row its
 * save touched lights once after its sheet closes — in the ت11 order:
 * `landed` starts **after onSaveShown then onClosed** (never with the
 * save). Ported from the simulation by Decision 43 (F5.6.1).
 *
 * The API on the 2.2 elements (the addendum §2.2): `landed` takes
 * `false | 'frequent' | 'rare'` and the app resets it to false on
 * `onLandedEnd`. Conflict 12 (recorded): the library's original 1.7 ت12
 * single 1200 fade from brand-selected-bg gives way to the ladder —
 * frequent 200 hold + 600 fade, rare 400 + 800, reduced 1000 + 150 — all
 * in motion.landed.color (Decision 20: brand-signal-tint), two chained
 * keyframes from the tokens, no raw value.
 *
 * This file carries the motion's own application tools (kept as the
 * example on the port):
 *  - `landedTotalMs(kind, reduced)`: the total (hold + fade) to schedule
 *    `onLandedEnd` (ت11) — the component's fallback when no animationend
 *    fires.
 *  - `useLandedTimer(active, kind, onEnd)`: schedules the end while
 *    active — the callback ref updates in an effect, never in render
 *    (react-hooks).
 *
 * Repetition reduces (§3.6): the app chooses frequent for a light that
 * follows every save; rare stays available for the lab and section 10.
 */

import { useEffect, useRef, useState } from 'react';
import { motionReduced } from './motion-level';
import { MOTION } from './tokens';

export type LandedKind = 'frequent' | 'rare';

/** the light's full duration (hold + fade) per level — built from the tokens. */
export function landedTotalMs(kind: LandedKind, reduced: boolean): number {
  if (reduced) return MOTION.landed.reduced.hold + MOTION.landed.reduced.fade;
  const spec = MOTION.landed[kind];
  return spec.hold + spec.fade;
}

/** fires `onEnd` when the light completes — the `onLandedEnd` moment (ت11). */
export function useLandedTimer(active: boolean, kind: LandedKind, onEnd: () => void): void {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const attr = () => setReduced(motionReduced());
    attr();
    mq.addEventListener('change', attr);
    return () => mq.removeEventListener('change', attr);
  }, []);

  const endRef = useRef<() => void>(() => undefined);
  useEffect(() => {
    endRef.current = onEnd;
  }, [onEnd]);

  useEffect(() => {
    if (!active) return undefined;
    const total = landedTotalMs(kind, reduced);
    const t = window.setTimeout(() => endRef.current(), total);
    return () => window.clearTimeout(t);
  }, [active, kind, reduced]);
}
