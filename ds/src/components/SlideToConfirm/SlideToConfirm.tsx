/**
 * SlideToConfirm.tsx — the driver's slide-to-confirm control
 * (BATCH2-SPECS §1.13).
 *
 * - The TRACK is one native button (56 = size.touch-driver high, the
 *   container's width, r-full, brand-selected-bg): the label sits in
 *   its middle in label-strong/brand-text and FADES as the handle
 *   progresses; the HANDLE — a circle of the same 56 at the inline
 *   START, brand-anchor with the forward icon 24 in on-anchor pointing
 *   toward the drag (left in RTL) — follows the finger 1:1. Releasing
 *   at quality.slide-confirm-ratio (80%) confirms; below it the handle
 *   returns with motion.standard (criterion 1).
 * - The ALTERNATIVE (criterion 2): holding the handle for
 *   motion.hold-confirm fills a ring around it and confirms.
 * - Activation through a11y/keyboard/click opens ConfirmSheet with the
 *   same result (criterion 3) — the sheet's confirm rides the same
 *   onChange; a gesture that moved never opens the sheet (its click is
 *   the drag's own release).
 * - After the confirm (the app flips `state`): the handle pins at the
 *   track's end — loading with the 20/2 spinner in on-anchor, done
 *   with ✓ drawn by motion.check-draw. Idle slides it back. Disabled:
 *   disabled-bg track, disabled-fg handle (23.2).
 * - Screen reader: the button's name is «{label}، اسحب أو اضغط مطولاً
 *   للتأكيد» (§1.13-7); loading is aria-busy.
 */
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { t } from '../../i18n/ar';
import { ForwardIcon, SelectedIcon } from '../../icons';
import { getToken } from '../../tokens/tokens';
import { ConfirmSheet } from '../ConfirmSheet/index';
import type { SlideToConfirmProps } from './SlideToConfirm.types';
import './SlideToConfirm.css';

/** §1.13-5: the confirm threshold and the hold (quality + motion). */
const CONFIRM_RATIO: number = getToken('quality.slide-confirm-ratio');
const HOLD_MS: number = getToken('motion.hold-confirm.ms');
/** A hold turns into a drag (and drops its ring) past the press slop. */
const HOLD_SLOP_PX: number = getToken('motion.press-cancel-px');

/** 23.14: reduced-motion makes the slide instant (the media block
 *  cannot reach the inline transition, so the JS asks the same query
 *  — the use-count-up pattern). */
function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

interface Geometry {
  max: number;
  direction: 'rtl' | 'ltr';
}

const UNMEASURED: Geometry = { max: 0, direction: 'rtl' };

export function SlideToConfirm({
  label,
  onChange,
  disabled = false,
  state = 'idle',
  className,
  id,
  style,
  ref,
  ...rest
}: SlideToConfirmProps) {
  const root = useRef<HTMLButtonElement | null>(null);
  const handle = useRef<HTMLSpanElement | null>(null);
  /** The live drag offset (px from the inline start); 0 = resting. */
  const [offset, setOffset] = useState(0);
  /** Dragging: the transform follows the finger with NO transition. */
  const [dragging, setDragging] = useState(false);
  /** The hold is filling its ring (the alternative confirm). */
  const [holding, setHolding] = useState(false);
  /** The a11y/keyboard activation's ConfirmSheet (criterion 3). */
  const [sheetOpen, setSheetOpen] = useState(false);
  /** The measured travel budget and drag axis (state — the render reads
   *  it for the pinning and the label fade; refs stay out of render). */
  const [axis, setAxis] = useState<Geometry>(UNMEASURED);
  /** This gesture already confirmed: its own release/click must not
   *  return the handle, re-confirm, or open the sheet. */
  const [confirmedGesture, setConfirmedGesture] = useState(false);

  const dragStart = useRef({ x: 0, moved: false });
  const holdTimer = useRef<number | undefined>(undefined);

  /** The travel budget and the drag axis, measured (not assumed): the
   *  budget from the two rects, the DIRECTION from the computed style —
   *  never from the knob's position, which MOVES with the drag (a
   *  mid-drag re-read would flip the sign and oscillate the render).
   *  The change guard keeps the re-render from ever cascading. */
  const measure = useCallback((): Geometry => {
    const track = root.current?.getBoundingClientRect();
    const knob = handle.current?.getBoundingClientRect();
    if (!track || !knob || track.width <= knob.width) return axis;
    const next: Geometry = {
      max: track.width - knob.width,
      direction: window.getComputedStyle(root.current as Element).direction === 'rtl' ? 'rtl' : 'ltr',
    };
    if (next.max !== axis.max || next.direction !== axis.direction) setAxis(next);
    return next;
  }, [axis]);

  /** Measure after every render: the busy pinning (loading/done) reads
   *  the travel budget even when the confirm came from the SHEET (no
   *  pointerdown ever measured it) or at a busy mount. */
  useLayoutEffect(() => {
    measure();
  });

  useLayoutEffect(() => {
    if (typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(() => measure());
    if (root.current) observer.observe(root.current);
    return () => observer.disconnect();
  }, [measure]);

  /** The idle return: the app's state came back — reset the gesture
   *  during render (the React-documented adjust pattern, no effect). */
  const busy = state !== 'idle';
  const [prevBusy, setPrevBusy] = useState(busy);
  if (prevBusy !== busy) {
    setPrevBusy(busy);
    if (!busy) {
      setOffset(0);
      setConfirmedGesture(false);
    }
  }

  useEffect(
    () => () => window.clearTimeout(holdTimer.current),
    [],
  );

  const confirm = (): void => {
    window.clearTimeout(holdTimer.current);
    setHolding(false);
    setSheetOpen(false);
    setConfirmedGesture(true);
    // The gesture's trailing click is suppressed (a hold-then-release
    // must not open the sheet after its own confirm).
    dragStart.current.moved = true;
    // The handle completes to the end even before the app's state
    // flips — the slide's own ending (the app's pinning takes over).
    const geo = measure();
    setOffset(geo.max);
    onChange?.();
  };

  const beginHold = (): void => {
    setHolding(true);
    holdTimer.current = window.setTimeout(() => {
      // The hold alone confirms (criterion 2) — the ring is full now.
      confirm();
    }, HOLD_MS);
  };

  const cancelHold = (): void => {
    window.clearTimeout(holdTimer.current);
    setHolding(false);
  };

  const onHandlePointerDown = (e: React.PointerEvent<HTMLSpanElement>): void => {
    if (disabled || state !== 'idle') return;
    measure();
    dragStart.current = { x: e.clientX, moved: false };
    setConfirmedGesture(false);
    setDragging(true);
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    beginHold();
  };

  const onHandlePointerMove = (e: React.PointerEvent<HTMLSpanElement>): void => {
    if (!dragging) return;
    const dx = e.clientX - dragStart.current.x;
    if (Math.abs(dx) > HOLD_SLOP_PX) {
      // It became a drag: the hold's ring drops.
      dragStart.current.moved = true;
      cancelHold();
    }
    const toward = axis.direction === 'rtl' ? -dx : dx;
    const next = Math.min(Math.max(toward, 0), axis.max);
    setOffset(next);
  };

  /** A real release confirms at the ratio; a pointercancel (the browser
   *  took the gesture over) just returns — no confirm without intent. */
  const endDrag = (e: React.PointerEvent<HTMLSpanElement>, released: boolean): void => {
    if (!dragging) return;
    (e.currentTarget as HTMLElement).releasePointerCapture?.(e.pointerId);
    setDragging(false);
    cancelHold();
    if (confirmedGesture) return;
    const ratio = axis.max > 0 ? offset / axis.max : 0;
    if (released && ratio >= CONFIRM_RATIO) {
      // The handle completes to the end, then the app's state pins it.
      setOffset(axis.max);
      confirm();
    } else {
      // Below the ratio (or canceled): the handle returns (criterion 1's
      // first half).
      if (!released) dragStart.current.moved = false;
      setOffset(0);
    }
  };

  /** Click/Enter/Space on the track: the a11y activation (criterion 3).
   *  A gesture that MOVED suppresses its own trailing click. */
  const activate = (): void => {
    if (dragStart.current.moved) {
      dragStart.current.moved = false;
      return;
    }
    if (disabled || state !== 'idle' || dragging || confirmedGesture) return;
    cancelHold();
    setSheetOpen(true);
  };

  /** The user's ref and the internal root measurement share the node. */
  const setRoot = (node: HTMLButtonElement | null): void => {
    root.current = node;
    if (typeof ref === 'function') ref(node);
    else if (ref) (ref as React.RefObject<HTMLButtonElement | null>).current = node;
  };

  /** The handle rides ONE mechanism — the measured transform — so the
   *  confirm's completion, the sheet's confirm, and the return all
   *  animate on the same axis (no class-pinned jumps). */
  const shown = busy || confirmedGesture ? axis.max : offset;
  const progress = axis.max > 0 ? shown / axis.max : 0;
  const classes = [
    'mds-slide-confirm',
    /* The state modifier rides the busy states only (its CSS rules are
     * real; idle is the unmodified base — the registry's rule). */
    state !== 'idle' ? `mds-slide-confirm--${state}` : '',
    disabled ? 'mds-slide-confirm--disabled' : '',
    dragging ? 'mds-slide-confirm--dragging' : '',
    holding ? 'mds-slide-confirm--holding' : '',
    !busy && !confirmedGesture && progress >= CONFIRM_RATIO && axis.max > 0 ? 'mds-slide-confirm--past-ratio' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const sign = axis.direction === 'rtl' ? -1 : 1;
  const knobStyle = {
    transform: `translateX(${sign * shown}px)`,
    /* While dragging: the finger drives it 1:1; every other move (the
     * confirm's completion, the return, the sheet's confirm) slides —
     * unless the user asked for no motion (23.14: instant). */
    transition: dragging || prefersReducedMotion()
      ? 'none'
      : 'transform var(--mds-motion-standard-ms) var(--mds-motion-standard-ease)',
  };

  return (
    <>
      <button
        ref={setRoot}
        type="button"
        id={id}
        style={style}
        className={classes}
        disabled={disabled}
        aria-disabled={busy || undefined}
        aria-busy={state === 'loading' || undefined}
        aria-label={t('slide.srName', { label })}
        onClick={activate}
        data-ds-check="slide-to-confirm"
        {...rest}
      >
        <span
          className="mds-slide-confirm-label mds-type-label-strong"
          aria-hidden="true"
          style={{ opacity: String(Math.max(1 - progress, 0)) }}
        >
          {label}
        </span>
        <span
          ref={handle}
          className="mds-slide-confirm-handle"
          style={knobStyle}
          onPointerDown={onHandlePointerDown}
          onPointerMove={onHandlePointerMove}
          onPointerUp={(e) => endDrag(e, true)}
          onPointerCancel={(e) => endDrag(e, false)}
        >
          {holding ? (
            <svg className="mds-slide-confirm-ring" viewBox="0 0 56 56" aria-hidden="true">
              <circle cx="28" cy="28" r="26" />
            </svg>
          ) : null}
          {state === 'loading' ? (
            <span className="mds-slide-confirm-spinner" aria-hidden="true" />
          ) : state === 'done' ? (
            <span className="mds-slide-confirm-check" aria-hidden="true">
              <SelectedIcon size={24} />
            </span>
          ) : (
            <ForwardIcon size={24} className="mds-slide-confirm-icon" />
          )}
        </span>
      </button>
      {sheetOpen ? (
        <ConfirmSheet
          label={label}
          caption={t('slide.confirmCaption')}
          value={t('slide.confirmValue')}
          onPress={confirm}
          onDismiss={() => setSheetOpen(false)}
        />
      ) : null}
    </>
  );
}
