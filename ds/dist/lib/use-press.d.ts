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
 * one (batch-1 report, section 0-9 decision).
 */
import { type MouseEvent as ReactMouseEvent, type PointerEvent as ReactPointerEvent } from 'react';
/** Platform-standard long-press delay (see file docs — 0-9 decision). */
export declare const LONG_PRESS_MS = 500;
export interface UsePressOptions {
    /** Fired on release, when the press was not cancelled or long-pressed. */
    onPress?: () => void;
    /** Fired once after the long-press delay while still pressed. */
    onLongPress?: () => void;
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
export declare function usePress(options?: UsePressOptions): UsePressResult;
