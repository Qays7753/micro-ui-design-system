/**
 * useMonthFold — MICRO-ORDERS-CALENDAR-1.0 Part B (ب1–ب5): the fold
 * engine. The PAGE owns the scroll; this hook reads it and drives the
 * grid's imperative draw (setFold), completes the motion at the ends
 * (ب4), animates the handle's toggle (motion.duration.lg — reduced
 * motion jumps), and reads the horizontal swipe on the calendar itself
 * (ب5: the axis locks at the first 10px, the vertical stays the
 * browser's, the horizontal completes past 48 when it beats the
 * vertical by 2× — and RIGHT brings the NEXT period, the owner's
 * approved decision 6).
 *
 * The host passes the grid's fold handle (foldRef) and its own month
 * and week steppers; the hook returns the week state (a React state
 * that flips ONLY at the boundary — no re-render per frame) and the
 * handle's toggle for onFoldToggle. Nothing here touches React state
 * on the scroll path: one rAF-batched setFold per frame (ب3-6), the
 * geometry measured from the grid itself (ب3-7), so 200% holds.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import type { MonthGridFoldHandle } from './MonthGrid.types';

/** ب4: the settle waits this long after the last scroll event. */
const SETTLE_AFTER_MS = 90;
/** ب5: the axis locks at the first 10px of travel. */
const AXIS_LOCK_PX = 10;
/** ب5: the horizontal completes past 48… */
const SWIPE_MIN_PX = 48;
/** …and only when it beats the vertical by 2×. */
const SWIPE_DOMINANCE = 2;
/** The full fold's ratio (the prototype's own threshold). */
const WEEK_RATIO = 0.99;

export interface UseMonthFoldOptions {
  /** The grid's fold handle — the same ref passed to MonthGrid's
   *  foldRef. */
  grid: React.RefObject<MonthGridFoldHandle | null>;
  /** The horizontal swipe's step while the month is OPEN: ±1 month
   *  (the screen applies ج3's own rule). */
  onMonthStep?: (delta: 1 | -1) => void;
  /** The horizontal swipe's step while folded to the week: ±7 days. */
  onWeekStep?: (delta: 1 | -1) => void;
  /** The page's scroller — the window by default (the sim's own single
   *  scroller, ت7). Injectable for hosts with a local scroller. */
  scroller?: () => HTMLElement | null;
}

export interface UseMonthFoldResult {
  /** The calendar sits at its folded (week) end — flips only at the
   *  boundary, so React re-renders on the mode change alone. */
  isWeek: boolean;
  /** The handle's press target: the page scrolls to the other end —
   *  animated at motion.duration.lg; reduced motion jumps (ب4). */
  toggle: () => void;
  /** Scroll the page to a fold end — 'week' the full fold, 'month'
   *  back to the top. ج3's snaps («إلى D الجديدة») ride 'auto'. */
  scrollTo: (end: 'week' | 'month', behavior?: 'auto' | 'animated') => void;
}

/** Read a motion token's millisecond value off the document root (the
 *  CSS is the single source — no raw numbers ride the code). */
function tokenMs(name: string, fallback: number): number {
  if (typeof document === 'undefined') return fallback;
  const raw = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const parsed = Number.parseFloat(raw);
  return Number.isFinite(parsed) ? parsed : fallback;
}

/** Evaluate one of the library's cubic-bezier easing tokens (the
 *  string form 'cubic-bezier(a, b, c, d)') — a binary search on the
 *  parametric curve; linear when unparseable. */
function bezierAt(token: string, x: number): number {
  const m = /cubic-bezier\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*\)/.exec(token);
  if (!m) return x;
  const [, x1s, y1s, x2s, y2s] = m;
  const x1 = Number.parseFloat(x1s ?? '0');
  const y1 = Number.parseFloat(y1s ?? '0');
  const x2 = Number.parseFloat(x2s ?? '1');
  const y2 = Number.parseFloat(y2s ?? '1');
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 24; i += 1) {
    const t = (lo + hi) / 2;
    const cx = 3 * t * (1 - t) * (1 - t) * x1 + 3 * t * t * (1 - t) * x2 + t * t * t;
    if (cx < x) lo = t;
    else hi = t;
  }
  const t = (lo + hi) / 2;
  return 3 * t * (1 - t) * (1 - t) * y1 + 3 * t * t * (1 - t) * y2 + t * t * t;
}

/** ب4: the reduced-motion contract — the jump is instant. */
function prefersReducedMotion(): boolean {
  return typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/* ── Module-level fold reads (the lint gates' own anatomy: a memoized
 *    callback may not read `ref.current` inside its body — the compiler
 *    infers the READ as a dependency the manual list cannot express, so
 *    the read moves behind these plain functions, opaque to inference.
 *    The BEHAVIOR is untouched: each still reads the handle AT CALL TIME,
 *    exactly what the fold needs — the host may swap the grid between
 *    renders (the view swap's remount, COORDINATOR POINT 1). ── */

/** ب2/ب3-6: draw the fold for the page's current scroll and report the
 *  week boundary — setFold writes the clip/shifts, the return feeds the
 *  ONLY state flip (the mode change). */
function drawFoldAt(
  handleRef: React.RefObject<MonthGridFoldHandle | null>,
  readScrollTop: () => number,
): boolean {
  const handle = handleRef.current;
  if (!handle) return false;
  const d = handle.foldDistance();
  const y = readScrollTop();
  const c = Math.max(0, Math.min(y, d));
  handle.setFold(c);
  return d > 0 && c / d >= WEEK_RATIO;
}

/** ب1: the handle's toggle target — the OTHER end: the fold's distance
 *  when the page shows the month, the top when it sits at the fold. */
function foldOtherEnd(
  handleRef: React.RefObject<MonthGridFoldHandle | null>,
): number | null {
  const handle = handleRef.current;
  if (!handle) return null;
  return handle.isFolded() ? 0 : handle.foldDistance();
}

/** ج3: an explicit end's own scroll target — the REQUESTED end, whatever
 *  the current one is (COORDINATOR POINT 2). */
function foldEndAt(
  handleRef: React.RefObject<MonthGridFoldHandle | null>,
  end: 'week' | 'month',
): number | null {
  const handle = handleRef.current;
  if (!handle) return null;
  return end === 'week' ? handle.foldDistance() : 0;
}

export function useMonthFold(options: UseMonthFoldOptions): UseMonthFoldResult {
  const { grid, onMonthStep, onWeekStep, scroller } = options;
  const [isWeek, setIsWeek] = useState(false);

  /** The live scroll position of the page's scroller. */
  const scrollTop = useCallback((): number => {
    if (scroller) return (scroller() ?? { scrollTop: 0 }).scrollTop;
    const el = document.scrollingElement as HTMLElement | null;
    return (el ?? document.documentElement).scrollTop;
  }, [scroller]);

  const scrollTopTo = useCallback((y: number): void => {
    if (scroller) {
      const el = scroller();
      if (el) el.scrollTop = y;
      return;
    }
    const el = document.scrollingElement as HTMLElement | null;
    if (el) el.scrollTop = y;
    else document.documentElement.scrollTop = y;
  }, [scroller]);

  /* ── ب4: the settle bookkeeping — the last scroll direction, the
   *    finger state, and the 90ms timer. Refs only: the scroll path
   *    never re-renders. ── */
  const directionRef = useRef(1);
  const lastYRef = useRef(0);
  const touchingRef = useRef(false);
  const settleTimerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const animCancelRef = useRef<(() => void) | null>(null);

  /** Draw the fold for the current scroll and keep the week state at
   *  its boundary (the ONLY state flip — the mode change). The grid's
   *  handle is read at CALL TIME through the module-level drawFoldAt —
   *  see its note above. */
  const apply = useCallback((): void => {
    const week = drawFoldAt(grid, scrollTop);
    setIsWeek((prev) => (prev === week ? prev : week));
  }, [grid, scrollTop]);

  /** ب4: the completion — only between the ends, finger up, 90ms after
   *  the last scroll; the LAST direction owns the target (no half
   *  threshold). */
  const settle = useCallback((): void => {
    const handle = grid.current;
    if (!handle || touchingRef.current) return;
    const d = handle.foldDistance();
    const y = scrollTop();
    if (y <= 0 || y >= d) return;
    const target = directionRef.current > 0 ? d : 0;
    if (prefersReducedMotion()) {
      scrollTopTo(target);
      return;
    }
    const duration = tokenMs('--mds-motion-duration-lg', 360);
    const easingRaw = typeof document !== 'undefined'
      ? getComputedStyle(document.documentElement).getPropertyValue('--mds-motion-ease-micro')
      : 'linear';
    const from = y;
    const start = performance.now();
    animCancelRef.current?.();
    const step = (now: number): void => {
      const t = Math.min(1, (now - start) / duration);
      const eased = bezierAt(easingRaw, t);
      scrollTopTo(from + (target - from) * eased);
      if (t < 1) animFrameRef.current = requestAnimationFrame(step);
      else animCancelRef.current = null;
    };
    animCancelRef.current = () => {
      if (animFrameRef.current !== null) cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
      animCancelRef.current = null;
    };
    animFrameRef.current = requestAnimationFrame(step);
  }, [grid, scrollTop, scrollTopTo]);

  /** Any live animation stops the moment the user touches the page
   *  (ب4: «ولمسة أثناءها توقفها فوراً»). */
  const cancelAnimation = useCallback((): void => {
    animCancelRef.current?.();
    animCancelRef.current = null;
  }, []);

  const scheduleSettle = useCallback((): void => {
    if (settleTimerRef.current !== null) window.clearTimeout(settleTimerRef.current);
    settleTimerRef.current = window.setTimeout(() => {
      settleTimerRef.current = null;
      settle();
    }, SETTLE_AFTER_MS);
  }, [settle]);

  /* ── The scroll path: one rAF-batched draw per frame (ب3-6). The
   *    listener rides the SCROLLER itself when the host injects one —
   *    scroll events do not bubble to the window from an inner element. ── */
  useEffect(() => {
    const scrollTarget: HTMLElement | Window = scroller?.() ?? window;
    const onScroll = (): void => {
      const y = scrollTop();
      if (y !== lastYRef.current) {
        directionRef.current = y > lastYRef.current ? 1 : -1;
        lastYRef.current = y;
      }
      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(() => {
          rafRef.current = null;
          apply();
        });
      }
      scheduleSettle();
    };
    scrollTarget.addEventListener('scroll', onScroll, { passive: true });
    // The first draw + the re-draw whenever the geometry moves (the
    // month changed, the selection moved the anchor row, the font
    // scale grew the rows) — the render's own effect, no scroll
    // needed. It rides the SAME rAF batching as the scroll path (ب3-6:
    // one draw per frame): the callback (not the effect body) is what
    // may touch React state, and a rAF callback still fires BEFORE the
    // frame's paint — the remount's fold restore stays invisible (م8).
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      apply();
    });
    return () => {
      scrollTarget.removeEventListener('scroll', onScroll);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (settleTimerRef.current !== null) window.clearTimeout(settleTimerRef.current);
      cancelAnimation();
    };
  }, [apply, scheduleSettle, scrollTop, cancelAnimation, scroller]);

  /* ── The finger state: a touch holds the settle; the first touch
   *    also kills any running completion animation. ── */
  useEffect(() => {
    const onTouchStart = (): void => {
      touchingRef.current = true;
      cancelAnimation();
      if (settleTimerRef.current !== null) window.clearTimeout(settleTimerRef.current);
    };
    const onTouchEnd = (): void => {
      touchingRef.current = false;
      scheduleSettle();
    };
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('touchcancel', onTouchEnd, { passive: true });
    const onWheel = (): void => cancelAnimation();
    window.addEventListener('wheel', onWheel, { passive: true });
    return () => {
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchEnd);
      window.removeEventListener('wheel', onWheel);
    };
  }, [cancelAnimation, scheduleSettle]);

  /* ── ب5: the horizontal swipe on the calendar itself. The axis locks
   *    at the first 10px (the vertical stays the browser's scroll); the
   *    horizontal completes past 48 when it beats the vertical by 2×.
   *    RIGHT = the next period (the approved decision 6).
   *    COORDINATOR POINT 1: the binding rides the LIVE root — re-read
   *    after EVERY host render, because the root element is REPLACED
   *    when the host swaps to the «قائمة» and back (the calendar
   *    remounts) and the old binding would ride a detached element
   *    while the new grid never hears a swipe. The scroll path never
   *    re-renders (refs only), so the rebind rides the sparse renders
   *    alone — a pick, a step, the week flip.
   *    م8: the same re-read redraws the fold when the calendar REMOUNTS
   *    (the view swap back): a fresh grid draws the OPEN month while
   *    the page sits at the fold's end — apply() in this very commit
   *    restores the drawn fold before the paint, so the returning user
   *    finds the exact place he left (no jump). ── */
  const swipeRootSeenRef = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const root = grid.current?.root() ?? null;
    const rootChanged = root !== swipeRootSeenRef.current;
    swipeRootSeenRef.current = root;
    if (rootChanged && root) apply();
    if (!root) return undefined;
    let start: { x: number; y: number } | null = null;
    let locked: 'h' | 'v' | null = null;
    const onTouchStart = (e: TouchEvent): void => {
      const touch = e.touches[0];
      if (!touch) return;
      start = { x: touch.clientX, y: touch.clientY };
      locked = null;
    };
    const onTouchMove = (e: TouchEvent): void => {
      if (!start || locked) return;
      const touch = e.touches[0];
      if (!touch) return;
      const dx = Math.abs(touch.clientX - start.x);
      const dy = Math.abs(touch.clientY - start.y);
      if (dx < AXIS_LOCK_PX && dy < AXIS_LOCK_PX) return;
      locked = dy > dx ? 'v' : 'h';
    };
    const onTouchEnd = (e: TouchEvent): void => {
      const s = start;
      start = null;
      const axis = locked;
      locked = null;
      if (!s || axis !== 'h') return;
      const touch = e.changedTouches[0];
      if (!touch) return;
      const dx = touch.clientX - s.x;
      const dy = Math.abs(touch.clientY - s.y);
      if (Math.abs(dx) < SWIPE_MIN_PX || Math.abs(dx) <= SWIPE_DOMINANCE * dy) return;
      const delta: 1 | -1 = dx > 0 ? 1 : -1;
      if (grid.current?.isFolded()) onWeekStep?.(delta);
      else onMonthStep?.(delta);
    };
    root.addEventListener('touchstart', onTouchStart, { passive: true });
    root.addEventListener('touchmove', onTouchMove, { passive: true });
    root.addEventListener('touchend', onTouchEnd, { passive: true });
    return () => {
      root.removeEventListener('touchstart', onTouchStart);
      root.removeEventListener('touchmove', onTouchMove);
      root.removeEventListener('touchend', onTouchEnd);
    };
  });

  /** The page's own completion animation to an EXPLICIT target — the
   *    one engine behind both the handle's toggle (ب1: the other end)
   *    and scrollTo('animated') (the REQUESTED end, whatever the
   *    current one is — COORDINATOR POINT 2: the old code routed the
   *    animated snap through toggle(), so a page already sitting at
   *    the requested end flipped to the OPPOSITE end instead of
   *    holding it). reduced motion jumps (ب4). */
  const animateTo = useCallback((target: number): void => {
    if (prefersReducedMotion()) {
      scrollTopTo(target);
      apply();
      return;
    }
    cancelAnimation();
    const duration = tokenMs('--mds-motion-duration-lg', 360);
    const easingRaw = typeof document !== 'undefined'
      ? getComputedStyle(document.documentElement).getPropertyValue('--mds-motion-ease-micro')
      : 'linear';
    const from = scrollTop();
    const start = performance.now();
    const step = (now: number): void => {
      const t = Math.min(1, (now - start) / duration);
      const eased = bezierAt(easingRaw, t);
      scrollTopTo(from + (target - from) * eased);
      if (t < 1) animFrameRef.current = requestAnimationFrame(step);
      else animCancelRef.current = null;
    };
    animCancelRef.current = () => {
      if (animFrameRef.current !== null) cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
      animCancelRef.current = null;
    };
    animFrameRef.current = requestAnimationFrame(step);
  }, [scrollTop, scrollTopTo, cancelAnimation, apply]);

  /** The handle's toggle (ب1): the page scrolls to the other end. */
  const toggle = useCallback((): void => {
    const target = foldOtherEnd(grid);
    if (target === null) return;
    animateTo(target);
  }, [grid, animateTo]);

  /** ج3's snaps: 'auto' jumps the page (a pick in the week state sets
   *  the scroll to the NEW D in the same frame — no half fold);
   *  'animated' rides the SAME explicit-target animation — the
   *  requested end, not the toggle's other end. */
  const scrollTo = useCallback((end: 'week' | 'month', behavior: 'auto' | 'animated' = 'auto'): void => {
    const target = foldEndAt(grid, end);
    if (target === null) return;
    if (behavior === 'animated') {
      animateTo(target);
      return;
    }
    cancelAnimation();
    scrollTopTo(target);
    apply();
  }, [grid, scrollTopTo, apply, cancelAnimation, animateTo]);

  return { isWeek, toggle, scrollTo };
}
