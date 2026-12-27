/**
 * motion/use-flip-rows.ts — the list FLIP for ح14/ح15 (the addendum §5-أ):
 * the elements **after** a change move translateY(±the gap) → 0 in
 * presence.reflow 200 micro — never height or max-height (forbidden), the
 * transform alone. Ported from the simulation by Decision 43 (F5.6.1); the
 * standalone copy is deleted there and Surface carries the same measure
 * through its `flip` prop (تعارض 5: FLIP enters Surface).
 *
 * The measure: one layout effect stores the rows' positions (by their
 * data-flip-key attributes) after every commit; the next commit compares —
 * a row whose vertical position changed flips from its old position to
 * the new one with a temporary transform cleaned on transitionend (the
 * crisp cleanup on the inline strip — lesson M4). A newly entered row has
 * no old position so it never flips (its motion is the ح14 enter), and a
 * leaving row keeps its place while it fades so what follows moves when
 * it drops.
 *
 * Levels (§3.9): light tier and reduced motion are «fade only» — no FLIP
 * (the fade comes from presence ح14/ح15 itself).
 */

import { useLayoutEffect, useRef, type RefObject } from 'react';
import { motionLightTier, motionReduced } from './motion-level';

export function useFlipRows(containerRef: RefObject<HTMLElement | null>): void {
  const prev = useRef<Map<string, number>>(new Map());

  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;
    // §3.9 — the levels: light and reduced are «fade only», no FLIP.
    if (motionReduced() || motionLightTier()) {
      const nowCalm = new Map<string, number>();
      el.querySelectorAll<HTMLElement>('[data-flip-key]').forEach((n) => {
        const k = n.getAttribute('data-flip-key');
        if (k) nowCalm.set(k, n.getBoundingClientRect().top);
      });
      prev.current = nowCalm;
      return undefined;
    }
    const now = new Map<string, number>();
    const nodes = el.querySelectorAll<HTMLElement>('[data-flip-key]');
    nodes.forEach((n) => {
      const k = n.getAttribute('data-flip-key');
      if (k) now.set(k, n.getBoundingClientRect().top);
    });

    const prevMap = prev.current;
    nodes.forEach((n) => {
      const k = n.getAttribute('data-flip-key');
      if (!k) return;
      const before = prevMap.get(k);
      const after = now.get(k);
      if (before === undefined || after === undefined) return; // newly entered — no flip
      const dy = before - after;
      if (Math.abs(dy) < 0.5) return;
      n.style.transition = 'none';
      n.style.transform = `translateY(${dy}px)`;
      const raf = typeof requestAnimationFrame === 'function'
        ? requestAnimationFrame
        : (cb: FrameRequestCallback) => window.setTimeout(() => cb(performance.now()), 0);
      raf(() => {
        n.style.transition =
          'transform var(--mds-motion-presence-reflow) var(--mds-motion-ease-micro)';
        n.style.transform = '';
      });
      const cleanup = (e: TransitionEvent) => {
        if (e.propertyName !== 'transform') return;
        n.style.transition = '';
        n.style.transform = '';
        n.removeEventListener('transitionend', cleanup);
      };
      n.addEventListener('transitionend', cleanup);
    });

    prev.current = now;
    return undefined;
  });
}
