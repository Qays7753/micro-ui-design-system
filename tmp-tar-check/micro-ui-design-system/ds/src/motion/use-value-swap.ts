/**
 * motion/use-value-swap.ts — ح17: the number swap (the addendum §5-ب),
 * the internal hook the number components run INSIDE themselves (Money,
 * Metric, MetricSmall, the HeroSurface number, the Tile number, the
 * DebtSummary total, the PaymentProgress numbers, the FundCard balance
 * and the sticky Section totals — F5.6.1). The simulation's ValueSwap
 * wrapper is deleted with the port; the components own their markup and
 * render the two layers through this hook (Decision 43):
 *
 *  - **the old value** an absolute layer over the new one from the same
 *    start point: opacity 1→0 and translateY(0 → ∓6px) in value.out 120
 *    with exit.
 *  - **the new value** opacity 0→1 and translateY(±6px → 0) in value.in
 *    200 with micro, starting after value.overlap 60.
 *  - **the flash** behind the number from brand-selected-bg to transparent
 *    in value.flash 800 (on the anchor: --mds-color-value-flash-on-anchor,
 *    symbols 8.3 — the `onAnchor` option).
 *  - the sign: an increase → the old one rises and the new one comes from
 *    below; a decrease → the opposite.
 *  - the paint takes the NEW width from the first frame (the old one is
 *    absolute and never affects layout).
 *  - reduced motion: a cross-fade xs 120 with no shift and no flash (CSS).
 *  - forbidden: a motion on the first paint (no swap without a real
 *    change), and counting (the use-count-up transitional hook is
 *    deprecated by the ladder — value.in 200 instead).
 */

import { useEffect, useState } from 'react';
import { normalizeAmount } from '../lib/normalize-amount';
import { MOTION } from './tokens';

export type ValueSwapDir = 'up' | 'down';

export interface ValueSwapInfo<T = unknown> {
  /** the swap serial — null when idle (no layer, no attrs). */
  n: number | null;
  dir: ValueSwapDir;
  /** the PREVIOUS raw value the old layer paints (the component's own
 *   input shape — a formatted string stays formatted). */
  from: T | null | undefined;
  /** the swap attributes for the component's own root span. */
  attrs: {
    'data-ds-value-swap'?: ValueSwapDir;
    'data-ds-value-n'?: string;
    'data-ds-value-flash'?: 'anchor';
  };
}

export interface ValueSwapOpts<T = unknown> {
  /** the flash rides the dark anchor (the HeroSurface number) with the
   *  symbols-8.3 color instead of brand-selected-bg. */
  onAnchor?: boolean;
  /** the component's own gate — Money passes «the amounts are visible»
   *  (the addendum's trigger), a loading state passes false. */
  enabled?: boolean;
  /** the raw value the old layer paints — the hook keeps the PREVIOUS
   *  instance (a formatted string stays «1,250.500», never the comparable
   *  number the direction read). Defaults to the comparable itself. */
  raw?: T;
}

export function useValueSwap<T = unknown>(
  value: number | null | undefined,
  opts: ValueSwapOpts<T> = {},
): ValueSwapInfo<T> {
  const { onAnchor = false, enabled = true, raw } = opts;
  const [prev, setPrev] = useState(value);
  const [prevRaw, setPrevRaw] = useState<T | undefined>(raw);
  const [swap, setSwap] = useState<{ n: number; dir: ValueSwapDir; from: T | null | undefined } | null>(null);

  // the «adjust state during render» pattern — only a real change after
  // the first paint swaps (rule 3: no motion on mount; an equal value
  // never re-arms). The raw of the PREVIOUS commit rides the swap's
  // state (the comparable only read the direction).
  if (prev !== value) {
    if (enabled) {
      const dir: ValueSwapDir =
        value !== null && value !== undefined && prev !== null && prev !== undefined
          ? value > prev
            ? 'up'
            : 'down'
          : 'up';
      const from = prevRaw ?? null;
      setSwap((s) => ({ n: (s?.n ?? 0) + 1, dir, from }));
    }
    // a disabled round (hidden amounts, loading) still tracks the value
    // so the next visible change swaps from the true current one.
    setPrev(value);
    setPrevRaw(raw);
  }

  // the swap window: the longest path = overlap 60 + in 200 — and the
  // old layer cleans after the flash (800) with a margin so no old number
  // stays in the DOM after the motion.
  const swapN = swap?.n ?? null;
  useEffect(() => {
    if (swapN === null) return undefined;
    const t = window.setTimeout(() => setSwap(null), MOTION.value.flash + 240);
    return () => window.clearTimeout(t);
  }, [swapN]);

  // the serial keeps both React (the tree may not change between equal
  // values) and the CSS (a repeated direction re-arms the animation)
  // honest across a burst of swaps.
  if (!swap) {
    return { n: null, dir: 'up', from: null, attrs: {} };
  }
  return {
    n: swap.n,
    dir: swap.dir,
    from: swap.from,
    attrs: {
      'data-ds-value-swap': swap.dir,
      'data-ds-value-n': String(swap.n),
      ...(onAnchor ? { 'data-ds-value-flash': 'anchor' as const } : null),
    },
  };
}

/**
 * ح17: the comparable the amount-bearing components share — a number as
 * is, a western-digit string through normalizeAmount (Arabic-Indic digits
 * and the «٫» decimal included); null when nothing numeric reads (the
 * missing «—» never counts a change up/down).
 */
export function amountComparable(v: string | number | null | undefined): number | null | undefined {
  if (typeof v === 'number') return v;
  if (v === null || v === undefined) return v;
  const western = normalizeAmount(v); // «—» and words normalize away
  if (western === '') return null;
  const n = Number(western);
  return Number.isFinite(n) ? n : null;
}
