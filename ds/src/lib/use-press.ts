/**
 * use-press.ts — the press interaction (BRIEF 23.2 + 27, K5 of the design standard).
 *
 * - Exposes `isPressed` for the CSS pressed state (the component maps it to
 *   the pressed class; the scale/background values stay in component CSS).
 * - Cancels the press when the pointer moves more than
 *   `motion.press-cancel-px` (8px) — the user is scrolling, not pressing.
 * - Fires `onPress` on release (only if the press was not cancelled and no
 *   long-press fired), `onLongPress` after LONG_PRESS_MS.
 * - Works for touch and mouse via Pointer Events.
 * - Keyboard (ف1, decision 82: one activation path per press): Enter and
 *   Space on a focusable element fire the platform's own click with NO
 *   pointer behind it — `pressProps.onClick` serves exactly those clicks
 *   (detail === 0 and no pointer release just preceded), so `onPress` alone
 *   works from the keyboard and from screen-reader activation without any
 *   per-screen `onClick` workaround. Pointer presses keep firing on
 *   pointerup; their own click lands inside CLICK_AFTER_POINTER_MS of the
 *   release and is ignored — one press, one call, whichever input.
 *
 * Pointer capture: MOUSE AND PEN ONLY (K5, design standard 4.0 — the touch
 * fix, owner decision to tag `ds-v0.7.2`). Capturing a touch pointer made the
 * page freeze on a real phone when the drag started on a card or tile
 * (Galaxy S25: the browser could not take over the scroll), while every
 * check ran on desktop Chromium where the harm was invisible. Touch stays
 * capture-free: the browser decides when the drag is a scroll, fires
 * `pointercancel`, and the press cancels above. Mouse and pen keep the
 * capture so a drag that leaves the element still tracks to its end
 * (mouse drag away — the pointerup outside still releases cleanly).
 *
 * LONG_PRESS_MS = 500 is a platform-standard value; the brief does not fix
 * one (batch-1 report, section 0-9 decision). R6 (micro-r6 §5، القرار 93،
 * 25/12/2026): زر «اسأل» وحده 420 (motion.brand.logo.hold-press.long-ms)
 * — المرجع نفسه: «في use-press.ts عندكم 500 ثابتة، فمرّروا القيمة
 * الجديدة لزر اسأل»؛ الباقي كلها 500 كما كانت — الخيار longPressMs.
 */
import { useCallback, useRef, useState, type MouseEvent as ReactMouseEvent, type PointerEvent as ReactPointerEvent } from 'react';
import { getToken } from '../tokens/tokens';

/** Platform-standard long-press delay (see file docs — 0-9 decision). */
export const LONG_PRESS_MS = 500;

/**
 * A pointer press's own click lands within this window of its release —
 * such a click is that press's echo, not a new press (one press, one call).
 */
const CLICK_AFTER_POINTER_MS = 100;

export interface UsePressOptions {
  /** Fired on release, when the press was not cancelled or long-pressed. */
  onPress?: () => void;
  /** Fired once after the long-press delay while still pressed. */
  onLongPress?: () => void;
  /** R6 (القرار 93): مهلة الضغطة الطويلة — 500 افتراضياً، وزر «اسأل»
   * وحده يمرر 420 (motion.brand.logo.hold-press.long-ms). */
  longPressMs?: number;
  /** Disabled elements ignore presses entirely (BRIEF 23.24(15)). */
  disabled?: boolean;
}

export interface PressProps {
  onPointerDown: (event: ReactPointerEvent<HTMLElement>) => void;
  onPointerMove: (event: ReactPointerEvent<HTMLElement>) => void;
  onPointerUp: (event: ReactPointerEvent<HTMLElement>) => void;
  onPointerCancel: (event: ReactPointerEvent<HTMLElement>) => void;
  /** Keyboard/screen-reader clicks (no pointer behind them) — see file docs. */
  onClick: (event: ReactMouseEvent<HTMLElement>) => void;
}

export interface UsePressResult {
  /** True between pointerdown and release (while not cancelled). */
  isPressed: boolean;
  /** Spread onto the interactive element. */
  pressProps: PressProps;
}

/** Movement (px) that cancels a press — from tokens.json (BRIEF 23.2). */
const PRESS_CANCEL_PX: number = getToken('motion.press-cancel-px');

export function usePress(options: UsePressOptions = {}): UsePressResult {
  const { onPress, onLongPress, disabled, longPressMs } = options;
  // R6 (القرار 93): قيمة مشتقة لا مرجع — تغييرها يعيد الجدولة من
  // الضغطة التالية، ومرورها لا يغيّر سلوك أي مستعمل قديم.
  const longPressDelay = longPressMs ?? LONG_PRESS_MS;
  const [isPressed, setIsPressed] = useState(false);
  const start = useRef<{ x: number; y: number } | null>(null);
  const longPressTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const longPressFired = useRef(false);
  // When this element's pointer press last ended (-Infinity: never). The
  // click that follows a pointer release inside CLICK_AFTER_POINTER_MS is
  // that press's own click — pointer presses already fired on pointerup.
  const pointerReleasedAt = useRef<number>(-Infinity);

  const clearLongPressTimer = useCallback(() => {
    if (longPressTimer.current !== null) {
      clearTimeout(longPressTimer.current);
      longPressTimer.current = null;
    }
  }, []);

  const cancel = useCallback(() => {
    clearLongPressTimer();
    start.current = null;
    longPressFired.current = false;
    setIsPressed(false);
  }, [clearLongPressTimer]);

  const onPointerDown = useCallback(
    (event: ReactPointerEvent<HTMLElement>) => {
      if (disabled) return;
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      // Keep receiving move/up events outside the element (mouse drag away)
      // — mouse and pen ONLY (K5: touch must stay capture-free so the
      // browser can take over the scroll and fire pointercancel).
      if (event.pointerType !== 'touch'
          && typeof event.currentTarget.setPointerCapture === 'function') {
        try {
          event.currentTarget.setPointerCapture(event.pointerId);
        } catch {
          // Capture can race with the browser — the press still works.
        }
      }
      start.current = { x: event.clientX, y: event.clientY };
      longPressFired.current = false;
      setIsPressed(true);
      if (onLongPress) {
        longPressTimer.current = setTimeout(() => {
          longPressFired.current = true;
          onLongPress();
        }, longPressDelay);
      }
    },
    [disabled, onLongPress, longPressDelay],
  );

  const onPointerMove = useCallback(
    (event: ReactPointerEvent<HTMLElement>) => {
      if (!isPressed || start.current === null) return;
      const dx = event.clientX - start.current.x;
      const dy = event.clientY - start.current.y;
      if (Math.hypot(dx, dy) > PRESS_CANCEL_PX) {
        cancel(); // the user is scrolling, not pressing (BRIEF 23.2)
      }
    },
    [isPressed, cancel],
  );

  const onPointerUp = useCallback(
    (_event: ReactPointerEvent<HTMLElement>) => {
      // Stamp BEFORE the isPressed check: even a press that was cancelled by
      // movement ends with a pointerup here, and its click (down + up on the
      // same element) must not read as a keyboard press.
      pointerReleasedAt.current = Date.now();
      if (!isPressed) return;
      const wasLongPress = longPressFired.current;
      cancel();
      if (!wasLongPress && !disabled) onPress?.();
    },
    [isPressed, disabled, onPress, cancel],
  );

  const onPointerCancel = useCallback(
    (_event: ReactPointerEvent<HTMLElement>) => {
      pointerReleasedAt.current = Date.now();
      cancel();
    },
    [cancel],
  );

  // ف1: the keyboard path. Enter/Space on a focusable element dispatch the
  // platform click with detail === 0 and no pointer events — screen-reader
  // activation and programmatic .click() arrive the same way. Everything
  // with a pointer behind it (detail >= 1, or a release within
  // CLICK_AFTER_POINTER_MS) already served its press on pointerup.
  const onClick = useCallback(
    (event: ReactMouseEvent<HTMLElement>) => {
      if (disabled) return;
      if (event.detail !== 0) return;
      if (Date.now() - pointerReleasedAt.current < CLICK_AFTER_POINTER_MS) return;
      onPress?.();
    },
    [disabled, onPress],
  );

  return {
    isPressed,
    pressProps: {
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onPointerCancel,
      onClick,
    },
  };
}
