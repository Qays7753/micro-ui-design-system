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

import { useLayoutEffect, useRef, useState, type CSSProperties, type RefObject } from 'react';
import { motionLightTier, motionReduced } from './motion-level';
import { MOTION } from './tokens';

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

const CLIP_TRANSITION = 'clip-path var(--mds-motion-duration-md) var(--mds-motion-ease-micro)';

/** the rAF that survives environments without it (jsdom, old webviews) —
 * returns its own cancel. */
function nextFrame(cb: () => void): () => void {
  if (typeof requestAnimationFrame === 'function') {
    const id = requestAnimationFrame(cb);
    return () => window.cancelAnimationFrame(id);
  }
  const id = window.setTimeout(cb, 0);
  return () => window.clearTimeout(id);
}

export function useExpandInPlace({
  open,
  containerRef,
  collapsible = true,
  clipRadiusVar,
}: ExpandInPlaceOptions): ExpandInPlaceState {
  const [round, setRound] = useState<'grow' | 'shrink' | null>(null);
  const [prevOpen, setPrevOpen] = useState<boolean | null>(null);
  const [clip, setClip] = useState<{ inset: string; animate: boolean } | null>(null);
  // the at-rest height mirror (h0 for a grow) and the remembered pair.
  const mirrorRef = useRef<number | null>(null);
  const pairRef = useRef<{ h0: number; h1: number } | null>(null);

  // The phase machine («adjust state during render», guarded — the same
  // pattern as usePresence/StatusTrack): the watched boolean's change
  // starts the round; the first paint records only.
  if (prevOpen !== open) {
    const first = prevOpen === null;
    setPrevOpen(open);
    if (!first) {
      setRound(open ? 'grow' : collapsible ? 'shrink' : null);
    }
  }

  // The height mirror: measured at REST only — the commit that flips the
  // watched boolean carries its round already, so the mirror still holds
  // the PRE-change height when the round effect below reads it.
  useLayoutEffect(() => {
    if (round === null) {
      const el = containerRef.current;
      if (el) mirrorRef.current = el.getBoundingClientRect().height;
    }
  });

  // The round: measures, clips, fades, and clears itself — every timer
  // it arms dies with it (the cleanup), so a reversal restarts clean.
  useLayoutEffect(() => {
    if (round === null) return undefined;
    const el = containerRef.current;
    const calm = motionReduced() || motionLightTier();
    const roundFn = (radiusSuffix: string, bottom: number) =>
      `inset(0 0 ${Math.max(Math.round(bottom), 0)}px 0${radiusSuffix})`;

    if (calm) {
      // §3.9: the layout is already instant — the content fades xs (the
      // CSS phase rules) and no clip runs at all.
      const t = window.setTimeout(() => setRound(null), MOTION.duration.xs + 80);
      return () => window.clearTimeout(t);
    }
    if (!el) {
      const t = window.setTimeout(() => setRound(null), MOTION.duration.sm + 60);
      return () => window.clearTimeout(t);
    }

    if (round === 'grow') {
      const h0 = mirrorRef.current ?? el.getBoundingClientRect().height;
      const h1 = el.getBoundingClientRect().height;
      pairRef.current = { h0, h1 };
      const diff = Math.max(h1 - h0, 0);
      const radius = clipRadiusVar ? ` round var(${clipRadiusVar})` : '';
      if (diff < 1) {
        // no measurable growth — the content fade alone (the CSS rules).
        const t = window.setTimeout(() => setRound(null), MOTION.duration.sm + 80);
        return () => window.clearTimeout(t);
      }
      setClip({ inset: roundFn(radius, diff), animate: false });
      let cancelFrame2 = () => {};
      let endTimer = 0;
      cancelFrame2 = nextFrame(() => {
        setClip({ inset: roundFn(radius, 0), animate: true });
        endTimer = window.setTimeout(() => {
          setClip(null);
          setRound(null);
        }, MOTION.duration.md + 40);
      });
      return () => {
        cancelFrame2();
        window.clearTimeout(endTimer);
      };
    }

    // shrinking: the fade-out (exit.sm) runs first through the CSS phase
    // rules — this container still paints the OPEN layout (`holding`),
    // so h1 re-measures live; h0 comes from the witnessed expand.
    const h1 = el.getBoundingClientRect().height;
    const h0 = pairRef.current?.h0 ?? h1;
    const diff = Math.max(h1 - h0, 0);
    const radius = clipRadiusVar ? ` round var(${clipRadiusVar})` : '';
    let cancelClipFrame = () => {};
    let clipTimer = 0;
    let endTimer = 0;
    if (diff < 1) {
      // never expanded through a round here — the fade, then the swap.
      clipTimer = window.setTimeout(() => {
        setClip(null);
        setRound(null);
      }, MOTION.exit.sm + 40);
      return () => window.clearTimeout(clipTimer);
    }
    clipTimer = window.setTimeout(() => {
      setClip({ inset: roundFn(radius, 0), animate: false });
      cancelClipFrame = nextFrame(() => {
        setClip({ inset: roundFn(radius, diff), animate: true });
        endTimer = window.setTimeout(() => {
          // the closed layout applies and the clip lifts in ONE commit.
          setClip(null);
          setRound(null);
        }, MOTION.duration.md + 40);
      });
    }, MOTION.exit.sm);
    return () => {
      window.clearTimeout(clipTimer);
      cancelClipFrame();
      window.clearTimeout(endTimer);
    };
  }, [round, containerRef, clipRadiusVar]);

  const clipStyle: CSSProperties | undefined = clip
    ? {
        clipPath: clip.inset,
        ...(clip.animate ? { transition: CLIP_TRANSITION } : { transition: 'none' }),
      }
    : undefined;

  const phase: ExpandPhase =
    round === 'grow'
      ? 'growing'
      : round === 'shrink'
        ? 'shrinking'
        : open
          ? 'open'
          : 'collapsed';

  return { phase, clipStyle, holding: round === 'shrink' };
}
