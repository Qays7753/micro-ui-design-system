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
import { type RefObject } from 'react';
export declare function useFlipRows(containerRef: RefObject<HTMLElement | null>): void;
