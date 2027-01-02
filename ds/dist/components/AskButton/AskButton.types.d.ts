/**
 * AskButton.types.ts — props of the Ask Micro bar mark (MAIN-SCREENS-1.1
 * §1.2 + MICRO-R6/القرار 93: the mark is the MicroLogo itself).
 *
 * - القرار 78(أ) + r6 §4: the visible mark is `<MicroLogo>` at
 *   size.ask-button (40) inside the SAME real 48 touch zone
 *   (size.touch-min) as before — the logo paints alone, no box.
 * - motion (r6 §3/§4): `press` while the finger is down, `invite` when
 *   the app arms it (the quiet wait is the APP's now — r6 §5: «المواعيد
 *   كلها من التطبيق»), `none` at rest. The press shrink (0.96) is gone
 *   from this button ALONE (r6 §5: the `press` motion is the reply).
 * - unread (r6 §8): the dot is MicroLogo's own — `.mds-ask-dot` is
 *   deleted so it is never drawn twice.
 * - long-press = 420 (motion.brand.logo.hold-press.long-ms, القرار 93:
 *   «يعدّل القرار 86») for this button ALONE; every other place keeps
 *   use-press's 500.
 * - markRef: the ref on the INTERNAL MicroLogo root — the app's single
 *   handle for everything that aims at the bar mark: the open-* `to`
 *   target, MicroLogoTip's anchor, the landing `start`/`arm` travel's
 *   `from`, and the close return's own logo.
 * - returnFrom/returnRun (r6 §4 «إغلاق المحادثة»): on close the mark
 *   itself travels back from the conversation's last logo — the app
 *   passes the snapshot it captured (`captureMicroLogo`) and bumps
 *   returnRun once per close so the same `from` may replay.
 * - showLabel: the «اسأل» capsule (§2-2) — unchanged capability.
 * - Free design-value props banned (23.18).
 */
import type { Ref } from 'react';
import type { MicroLogoPlace } from '../../lib/micro-logo';
export interface AskButtonProps {
    /** True when an Ask answer is unread: MicroLogo's own center dot shows. */
    selected?: boolean;
    /** The press (opens the Ask panel — a sheet the host owns). */
    onPress: () => void;
    /** Long-press: direct voice recording (9.1) — fires at 420 (القرار 93).
     *  ASK-2 (§4 البند 12): حين لا يكون الصوت جاهزاً لا يُمرَّر — فلا ضغط
     *  مطول ولا تلميح، والزر يُضغط وحده كأي زر (إخفاء صامت). */
    onLongPress?: () => void;
    /** §2-2: the «اسأل» label beside the symbol — the app stops it after the first Ask open. */
    showLabel?: boolean;
    /** r6 §3: the invite plays NOW (the app owns the when/how often — r6 §5). */
    invite?: boolean;
    /** r6 §4: the invite ended on its own (`true`) — the app records its day. */
    onInviteEnd?: (played: boolean) => void;
    /** The ref on the internal MicroLogo root — the app's single aim for
     *  the open motions, MicroLogoTip, the landing travel, and the close return. */
    markRef?: Ref<HTMLSpanElement>;
    /** r6 §4 «إغلاق المحادثة»: the place the mark returns from on close. */
    returnFrom?: MicroLogoPlace;
    /** Bump once per close to replay the return from `returnFrom`. */
    returnRun?: number | string;
    /** React 19 ref-as-prop on the button element. */
    ref?: Ref<HTMLButtonElement>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
}
