/**
 * Toast.types.ts — props of the toast (BRIEF 23.12, 23.17, 1348 +
 * micro-r4/1-notifications §6, batch 0.21.0).
 *
 * Bottom (default): the dark feedback bar at toast-offset 12 above the
 * bars; screen − 32 wide, 480 max on tablet, centered; layer.toast (70).
 * Text white 14/20/500 on toast-bg, radius 16, padding 12/16, TWO lines
 * max. ONE toast at a time — the new message replaces the old. Timer:
 * 3000ms, 5000ms with an action («تراجع», the trailing slot); the timer
 * PAUSES while focus is inside (23.12). role=status polite (23.17).
 *
 * `placement="top"`† (§6, batch 0.21.0): the notification card that
 * DROPS FROM THE TOP for five seconds — a white surface card (radius
 * 20, elevation.float) with the 44 media, the sentence (15/500, two
 * lines max) and the context line under it, NO buttons («بطاقة تنزل
 * من الأعلى 5 ثوانٍ: الصورة، والجملة، والسياق. بلا أزرار»). The
 * press opens its screen and the swipe up hides it — both ride the
 * host's own handlers through the standard pass-throughs. Free
 * design-value props banned (23.18).
 */
import type { ReactNode, Ref } from 'react';
export interface ToastProps {
    /** The message (bottom: 14/20/500 white, two lines max; top: the
     *  sentence — 15/24/500 text-primary, two lines max). */
    label: string;
    /** `placement="top"` — the context line under the sentence: 13
     *  text-secondary («المنتج أولاً ثم المكان أو الموعد»). */
    caption?: ReactNode;
    /** `placement="top"` — the card's leading media: the 44 image
     *  (§6/§4's own media size). */
    media?: ReactNode;
    /** The action slot — «تراجع» Button; its presence extends the timer
     *  to 5000ms (23.12). The top card carries no buttons (§6). */
    trailing?: ReactNode;
    /** `bottom` (default — the dark bar above the bars) or `top` (§6:
     *  the white card dropping from the top, 5000ms). */
    placement?: 'bottom' | 'top';
    /** Fires when the timer ends (the host hides the toast). */
    onDismiss?: () => void;
    /** React 19 ref-as-prop on the root element. */
    ref?: Ref<HTMLDivElement>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
}
