/**
 * HeroSurface.types.ts — props of the hero surface (BRIEF 1.5, 23.8 +
 * MAIN-SCREENS-1.1 §2.2/§2.6, unit ج5).
 *
 * The ONE hero of the screen: brand-anchor fill, symmetric 24 radius,
 * padding 20 (24 on tablet). Inside, in order: label 14/20/500 in
 * on-anchor-secondary with the AmountVisibilityToggle at the line's end;
 * 4; the value Rubik 40/48/500 white with tabular digits and −0.01em
 * tracking — cents in the same size but on-anchor-secondary — the unit
 * «د» Plex 16/24/500 on-anchor-secondary on the number's baseline, 4
 * away; 8; the diff line (arrow 14 Bold + 13/20/400 on-anchor-secondary,
 * no green/red inside the hero); 12; the source link 13/20/600 white with
 * a 1px underline offset 3. Height by content, min 152; a number that does
 * not fit drops to number-lg 28/36 in ONE step. Banned: ornaments,
 * watermarks, gradients, background shapes, any addition — the ONE
 * exception since addendum 1.6 (أ-ج / 23.21): the optional small line
 * (23.25). Free design-value props banned (23.18).
 *
 * MAIN-SCREENS-1.1 §2.2 (ج5): variant="status" — the value is WORDS at
 * title-screen (28/36/600 display) in on-anchor, no toggle (§2.2.1: the
 * toggle rides AMOUNTS only), the third line at `caption` with its link
 * at `caption-strong`, and the loading skeleton (size.skeleton-hero for
 * the value + one caption line) with aria-busy — the surface itself
 * unchanged. `variant="number"` (the default) keeps the behavior exactly
 * as it is.
 */
import type { ReactNode, Ref } from 'react';
export interface HeroSurfaceProps {
    /** The label (14/20/500, on-anchor-secondary). */
    label: string;
    /** ج5 (MAIN-SCREENS §2.2/§7.1 — the spec's own `kind` name rides the
     *  unified 23.18 vocabulary as `variant`, the MonthGrid owner-decision
     *  1.3 precedent): `number` (default) — the behavior exactly as it is;
     *  `status` — the value is WORDS at title-screen (28/36/600) in
     *  on-anchor, with NO AmountVisibilityToggle (§2.2.1: the toggle rides
     *  amounts only) and the surface's own height contract (§2.2: 132). */
    variant?: 'number' | 'status';
    /** The main value; rendered as «1,245» white + «.750» secondary when it
     *  carries cents. `undefined` renders «—» in the SAME display-hero
     *  typography (owner decision 2026-11-25). Hidden amounts render
     *  «••••» + the unit (BRIEF 23.22 [مؤكد]). */
    value?: string;
    /** The unit («د») shown beside the number; omitted for unitless values.
     *  Stays with the hidden bullets (23.22), drops for the missing «—»
     *  (و-2 item 9: «—» وحدها بلا وحدة). */
    trailing?: string;
    /** The diff line WITHOUT an invented ratio: arrow 14 + text 13/20/600.
     *  Omitted entirely for numbers without a comparison (23.8). With hidden
     *  amounts the app passes the no-ratio wording (23.22: arrow + word only). */
    direction?: ReactNode;
    /** The optional hero sparkline (23.25 «خط السطح البطل», addendum 1.6 أ-ج):
     *  the recent series, drawn as ONE line of height sparkline-height 24,
     *  stroke signal-line in hero-sparkline with a dot-signal endpoint —
     *  the line and its dot are ONE terracotta use (و-2 item 2) — 12 under
     *  the diff line, one line max. With hidden amounts the line STAYS but
     *  carries no values (23.22). Not rendered while `loading`. */
    draft?: readonly number[];
    /** ج5 (MAIN-SCREENS §2.2's states): true while the number is loading —
     *  the SAME surface with a skeleton for the value (size.skeleton-hero)
     *  and for one line (the caption skeleton), the real value hidden from
     *  the page, and aria-busy on the region (23.17). The app flips it when
     *  its fetch resolves. */
    loading?: boolean;
    /** The source link line («من 32 حركة») 13/20/600 white, underline 1px
     *  offset 3. */
    debt?: string;
    /** Fires when the source link is pressed. */
    onDismiss?: () => void;
    /** Reports the embedded visibility toggle's press (23.22: the toggle sits
     *  at the label line's end inside the hero). The app applies it to the
     *  AmountVisibilityProvider — the library owns no state. */
    onChange?: (visible: boolean) => void;
    /** React 19 ref-as-prop on the root element. */
    ref?: Ref<HTMLElement>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
}
