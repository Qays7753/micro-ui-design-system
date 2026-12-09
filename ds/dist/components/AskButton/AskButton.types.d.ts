/**
 * AskButton.types.ts — props of the Ask Micro bar tile (MAIN-SCREENS-1.1
 * §1.2 + ملحق الحركة 1.1 §2/§3 — the repair round, item 8).
 *
 * The names and properties are the sim's interim model's OWN contract
 * (ds/sim/src/motion/askButton.tsx — «بنفس الأسماء والخصائص التي ستدخل
 * المكتبة», REPORT-MOTION سجل النقل: the model deletes itself once the
 * library carries this form):
 * - The VISIBLE tile: 40 (size.bar-button — MAIN-SCREENS 7.2: ask-button
 *   is bar-button's alias name) inside a real 48 touch zone; surface
 *   fill, hairline surface-edge border, radius-md; the Micro symbol at
 *   24 in its original colors.
 * - showLabel: the «اسأل» capsule (§2-2) — height 40, start padding 8,
 *   end 12, the symbol then 8 then label-strong text-primary; the label
 *   never rides a bar narrower than 360 (ق2). The APP owns the memory
 *   («showLabel until the first Ask open» — it passes false after).
 * - invite (§3): armed — the button waits for the page's quiet, then
 *   plays the ONE-turn invite; onInviteEnd(played) reports the end.
 * - inviteAllowed: the APP's momentary conditions, re-checked at the
 *   play moment (false → back to waiting).
 * - Long-press = direct voice recording (9.1; the recording itself is
 *   the host app's). Free design-value props banned (23.18).
 */
import type { Ref } from 'react';
export interface AskButtonProps {
    /** True when an Ask answer is unread: the 6px center dot shows. */
    selected?: boolean;
    /** The press (opens the Ask panel — a sheet the host owns). */
    onPress: () => void;
    /** Long-press: direct voice recording (9.1). */
    onLongPress?: () => void;
    /** §2-2: the «اسأل» label beside the symbol — the app stops it after the first Ask open. */
    showLabel?: boolean;
    /** §3: the invite armed — the button waits for quiet, then plays it once. */
    invite?: boolean;
    /** §3: the invite's end (played true / cancelled false). */
    onInviteEnd?: (played: boolean) => void;
    /** §3 (app): momentary conditions re-checked at the play moment (no open sheet, not thinking) — false goes back to waiting. */
    inviteAllowed?: () => boolean;
    /** React 19 ref-as-prop on the button element. */
    ref?: Ref<HTMLButtonElement>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
}
