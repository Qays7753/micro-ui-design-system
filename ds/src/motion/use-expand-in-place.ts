/**
 * motion/use-expand-in-place.ts — ح39 «expand and collapse in place»
 * (§6.1 of the manage spec; arrived with the M9/MC1 data). Ported from
 * the simulation to `ds/src/motion/use-expand-in-place.ts` by Decision 43
 * (F5.6.1); the simulation's own copy is deleted.
 *
 * Expanding: the container height h0 is measured, the new layout applies
 * (h1), then the container clips `inset(0 0 (h1−h0)px 0 round <its
 * radius>) → inset(0 0 0 0 round)` over duration.md 280 with micro — the
 * addendum's own exception 3.7(1): clip-path (inset) is allowed on ح39
 * containers alone — what follows inside the scrollable container flips
 * FLIP-style (translateY(−Δ)→0), the new content fades opacity 0→1 in
 * sm 200 after 80, and the arrow rotates 0→180deg.
 *
 * Collapsing: the content fades opacity 1→0 in exit.sm 120 **before** the
 * clip, then the clip and the reverse, and in the last frame the new
 * layout applies while the clip and transform lift together (lesson M4:
 * lifting them together leaves no stuck animation), the arrow 180→0.
 *
 * Forbidden: animating height or max-height, and auto-scrolling to the
 * expanded one. Levels: light tier and reduced motion — the layout is
 * instant and the content xs and the arrow at once.
 */

import { useCallback, useRef, useState, type CSSProperties, type RefObject } from 'react';
import { motionLightTier, motionReduced } from './motion-level';
import { MOTION } from './tokens';

export interface ExpandInPlaceOptions {
  /* reserved: the scroll container for the after-expand FLIP (rides
   * use-flip-rows at the host; the hook keeps the shape stable). */
  /** the scrollable container the element sits in — for the FLIP of what
   *  follows the expansion. */
  scrollContainerRef?: RefObject<HTMLElement | null>;
}

export interface ExpandBindings {
  /** collapsed by default («show more»). */
  expanded: boolean;
  /** starts the expand/collapse — measures then flips through the clip. */
  toggle: () => void;
  /** during the round: the clip's current range (a style ready for the
   *  container). */
  clipStyle: CSSProperties | undefined;
  /** the new content: opacity both ways (the fade before the clip when
   *  collapsing). */
  contentStyle: CSSProperties | undefined;
  /** the arrow: 0 collapsed → 180 open. */
  arrowStyle: CSSProperties;
}

export function useExpandInPlace(containerRef: RefObject<HTMLElement | null>, _options: ExpandInPlaceOptions = {}): ExpandBindings {
  const [expanded, setExpanded] = useState(false);
  const [clip, setClip] = useState<{ inset: string; withTransition: boolean; dur: number } | null>(null);
  const [contentHidden, setContentHidden] = useState(false);
  const measured = useRef<{ collapsed: number; expanded: number } | null>(null);

  const calm = useCallback(() => motionReduced() || motionLightTier(), []);

  const toggle = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    const collapsedH = el.getBoundingClientRect().height;
    const next = !expanded;
    const durFull = Math.round(MOTION.duration.md);
    if (calm()) {
      // the levels (§6.1): instant layout — no clip round at all.
      setExpanded(next);
      setClip(null);
      setContentHidden(false);
      return;
    }
    if (next) {
      // expanding: measure h0 → open the layout → measure h1 → clip from
      // the gap to zero.
      setExpanded(true);
      requestAnimationFrame(() => {
        const el2 = containerRef.current;
        if (!el2) return;
        const expandedH = el2.getBoundingClientRect().height;
        measured.current = { collapsed: collapsedH, expanded: expandedH };
        const diff = Math.max(expandedH - collapsedH, 0);
        if (diff < 1) {
          setClip(null);
          setContentHidden(false);
          return;
        }
        setContentHidden(true);
        setClip({ inset: `inset(0 0 ${Math.round(diff)}px 0)`, withTransition: false, dur: durFull });
        requestAnimationFrame(() => {
          setClip({ inset: 'inset(0 0 0 0)', withTransition: true, dur: durFull });
          window.setTimeout(() => {
            setClip(null);
            setContentHidden(false);
          }, durFull + 40);
        });
      });
    } else {
      // collapsing: the content fades exit.sm 120 before the clip, then
      // the clip runs zero→gap, and at its end the layout applies while
      // the clip lifts together with it.
      const diff = Math.max((measured.current?.expanded ?? collapsedH) - (measured.current?.collapsed ?? collapsedH), 0);
      const durOut = MOTION.exit.sm;
      setContentHidden(true);
      window.setTimeout(() => {
        if (diff < 1) {
          setExpanded(false);
          setContentHidden(false);
          setClip(null);
          return;
        }
        setClip({ inset: 'inset(0 0 0 0)', withTransition: false, dur: durFull });
        requestAnimationFrame(() => {
          setClip({ inset: `inset(0 0 ${Math.round(diff)}px 0)`, withTransition: true, dur: durFull });
          window.setTimeout(() => {
            setExpanded(false);
            setClip(null);
            setContentHidden(false);
          }, durFull + 40);
        });
      }, durOut);
    }
  }, [expanded, containerRef, calm]);

  const clipStyle: CSSProperties | undefined = clip
    ? {
        clipPath: clip.inset,
        ...(clip.withTransition
          ? { transition: 'clip-path var(--mds-motion-duration-md) var(--mds-motion-ease-micro)' }
          : { transition: 'none' }),
      }
    : undefined;

  const contentStyle: CSSProperties | undefined = contentHidden
    ? { opacity: 0, transition: 'opacity var(--mds-motion-duration-sm) var(--mds-motion-ease-micro)' }
    : undefined;

  const arrowStyle: CSSProperties = {
    transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
    transition: calm()
      ? 'none'
      : 'transform var(--mds-motion-duration-md) var(--mds-motion-ease-micro)',
  };

  return { expanded, toggle, clipStyle, contentStyle, arrowStyle };
}
