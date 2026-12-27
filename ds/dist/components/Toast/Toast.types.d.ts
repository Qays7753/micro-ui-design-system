/**
 * Toast.types.ts — props of the toast (BRIEF 23.12, 23.17, 1348).
 *
 * The dark feedback bar at toast-offset 12 above the bars; screen − 32
 * wide, 480 max on tablet, centered; layer.toast (70). Text white
 * 14/20/500 on toast-bg, radius 16, padding 12/16, TWO lines max. ONE
 * toast at a time — the new message replaces the old. Timer: 3000ms,
 * 5000ms with an action («تراجع», the trailing slot); the timer PAUSES
 * while focus is inside (23.12). role=status polite (23.17).
 *
 * micro-r4/1 §6's top notification card (دفعة 0.21.0) moved to its own
 * component `NotificationBanner` (micro-r5/2-notifications-search،
 * القرار 91: النسخ أولاً) — the `top` placement was deleted from here
 * with it, together with its `caption` and `media` slots. Free
 * design-value props banned (23.18).
 */
import type { ReactNode, Ref } from 'react';
export interface ToastProps {
    /** The message (14/20/500 white, two lines max). */
    label: string;
    /** The action slot — «تراجع» Button; its presence extends the timer
     *  to 5000ms (23.12). */
    trailing?: ReactNode;
    /** Fires when the timer ends (the host hides the toast). */
    onDismiss?: () => void;
    /** React 19 ref-as-prop on the root element. */
    ref?: Ref<HTMLDivElement>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
}
