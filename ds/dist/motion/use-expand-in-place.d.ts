/**
 * motion/use-expand-in-place.ts — ح39 «expand and collapse in place»
 * (§6.1 of the manage spec). Ported from the simulation by Decision 43
 * (F5.6.1); this A10 round re-lands it on the addendum's own sequence:
 *
 *  - Expanding: the open layout applies at once (its height h1 commits),
 *    the container clips `inset(0 0 (h1−h0)px 0 round <its radius>) →
 *    inset(0 0 0 0 round)` over duration.md 280 with micro — the
 *    addendum's exception 3.7(1): clip-path (inset) is allowed on ح39
 *    containers alone — the new content fades opacity 0 → 1 in
 *    duration.sm 200 after the ladder's own 80 pre-show delay
 *    (presence.enter-delay), and the arrow rotates 0 → 180deg.
 *  - Collapsing: the content fades opacity 1 → 0 in exit.sm 120 BEFORE
 *    the clip (the container keeps the OPEN paint while the round
 *    holds — `holding`), then the clip runs zero → (h1−h0), and in the
 *    last frame the closed layout applies while the clip lifts with it
 *    (one commit — lesson M4: never a stuck animation). The arrow
 *    180 → 0.
 *  - The h0 the clip needs is the height mirror taken at REST (the
 *    commits a round starts skip the mirror), so a controlled flip
 *    (the app changed the prop) still measures the pre-change paint.
 *    The collapse re-measures its h1 live (the open paint is held) and
 *    takes h0 from the expand's remembered pair; without a witnessed
 *    expand the collapse degrades to the fade then an instant swap.
 *  - The FLIP of what FOLLOWS (the siblings after the container in the
 *    scrollable list) is NOT here: the host list's flip Surface owns it
 *    (useFlipRows on the keyed rows — the ح14/ح15 container side).
 *  - Forbidden: animating height or max-height, and auto-scrolling to
 *    the expanded one. Levels (§3.9): light tier and reduced motion —
 *    the layout is instant (no clip round at all), the content fades in
 *    duration.xs with no delay, the arrow jumps.
 *
 * jsdom: heights read 0, so the clip round degrades to the fades alone
 * (diff < 1) — the browser evidence rides the motion lab page.
 */
import { type CSSProperties, type RefObject } from 'react';
/** The container's data-ds-expand value — the phase CSS keys on. */
export type ExpandPhase = 'collapsed' | 'growing' | 'open' | 'shrinking';
export interface ExpandInPlaceOptions {
    /** the watched open state — controlled or internal; the round runs on
     *  its CHANGE (the very first paint only records: لا حركة في أول عرض). */
    open: boolean;
    /** the container that clips — the box whose height changes. */
    containerRef: RefObject<HTMLElement | null>;
    /** false when the element never folds back (Radio's reveal): a close
     *  lands instantly with no round («لا طي بعدها»). */
    collapsible?: boolean;
    /** the container's radius CSS var for the clip's own rounding
     *  (e.g. '--mds-radius-lg'); a container without a radius passes
     *  nothing and clips square. */
    clipRadiusVar?: string;
}
export interface ExpandInPlaceState {
    /** the container's data-ds-expand. */
    phase: ExpandPhase;
    /** the measured clip during a round (undefined at rest). */
    clipStyle: CSSProperties | undefined;
    /** true while a collapse round holds the OLD paint — keep rendering
     *  the open content until the round drops it (the swap lands at the
     *  clip's last frame, together with the lift). */
    holding: boolean;
}
export declare function useExpandInPlace({ open, containerRef, collapsible, clipRadiusVar, }: ExpandInPlaceOptions): ExpandInPlaceState;
