/**
 * motion/row-motion.ts — the ح14/ح15/ح26 wiring the 2.2 list elements share
 * (the addendum §2.2: the rows and cards that take `presence`,
 * `onPresenceEnd`, `landed` and `onLandedEnd`). One implementation of the
 * attribute channels and the dispatch, composed into each element's root
 * (ds-dup: never a copy per component).
 *
 *  - `presence` rides data-ds-presence (entering/leaving; present settles
 *    with no attribute) — motion.css owns the enter/leave fades and their
 *    reduced levels.
 *  - `landed` rides data-ds-landed (frequent/rare) — motion.css owns the
 *    hold+fade pair in motion.landed.color; `useRowLandedEnd` runs the
 *    onLandedEnd timer (ت11) exactly at hold+fade (ق1: 800/1200 ±32).
 *  - the FLIP key rides data-flip-key from the element's own `id` — the
 *    container's FLIP (Surface `flip` / useFlipRows) measures it.
 */
import type { AnimationEvent as ReactAnimationEvent } from 'react';
export type PresenceValue = 'entering' | 'present' | 'leaving';
export type LandedValue = false | 'frequent' | 'rare';
export interface RowMotionProps {
    /** ح26: the landing light once — the app sets it after onClosed (ت11)
     *  and resets it to false on `onLandedEnd`. */
    landed?: LandedValue;
    /** ح26: fires when the light completes (the timer channel). */
    onLandedEnd?: () => void;
    /** ح14/ح15: the element's place in a list — entering on insertion,
     *  leaving while it fades before the app drops it, present settled. */
    presence?: PresenceValue;
    /** ح14/ح15: fires when the enter/leave motion completes — after
     *  `leaving` the app deletes the element. */
    onPresenceEnd?: () => void;
}
/** The landed timer as one line per element (the ladder's exact totals). */
export declare function useRowLandedEnd(landed: LandedValue | undefined, onLandedEnd?: () => void): void;
/** The root's motion attributes — spread after the component's own data
 *  attributes (a present/absent contract: settled states carry nothing). */
export declare function rowMotionAttrs(o: {
    id?: string;
    landed?: LandedValue;
    presence?: PresenceValue;
}): Record<string, string>;
/** The root's animation dispatch: only ITS OWN presence animation ends
 *  count (bubbled children and other animations never trigger). */
export declare function rowMotionAnimationEnd(onPresenceEnd?: () => void): (e: ReactAnimationEvent<HTMLElement>) => void;
