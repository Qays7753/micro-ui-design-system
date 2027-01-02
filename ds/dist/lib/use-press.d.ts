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
import { type MouseEvent as ReactMouseEvent, type PointerEvent as ReactPointerEvent } from 'react';
/** Platform-standard long-press delay (see file docs — 0-9 decision). */
export declare const LONG_PRESS_MS = 500;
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
export declare function usePress(options?: UsePressOptions): UsePressResult;
