/**
 * ActionBar.types.ts — props of the fixed bottom action bar (BRIEF 9.2,
 * 23.15, 23.16, 23.20 width table, 27.3/27.4).
 *
 * Fixed at the bottom of the screen (or the sheet that owns it): white
 * with a 1px `surface-edge` top border that appears ONLY while the
 * content above has not scrolled to its end (23.16), ONE primary
 * full-width button, an optional text secondary action, the safe area
 * inset, and it rides above the on-screen keyboard by following
 * visualViewport (27.4). The layer is `layer.bars` (20) for the
 * screen's own bar; a sheet-owned ActionBar lives inside the sheet's
 * layer (23.15: «ActionBar الورقة داخل طبقتها») — the component takes
 * no layer prop (the closed 23.18 vocabulary has none); it renders at
 * layer.bars by default and the sheet overrides it through its own
 * stacking context. Free design-value props banned (23.18).
 */
import type { ReactNode, Ref } from 'react';
/** MICRO-ADMIN: one more decision beside the primary («ارفض»). */
export interface ActionBarChoice {
    label: string;
    onPress: () => void;
    /** `problem` writes the label in the problem colour. */
    tone?: 'neutral' | 'problem';
    disabled?: boolean;
}
export interface ActionBarProps {
    /** MICRO-ADMIN: the other decisions (none, one or two; `[]` = a decision
     *  bar with a single decision). On the phone they share
     *  a row UNDER the full-width primary; from 1024 up all of them share one
     *  row and the primary ends it. Omitted = the bar as it was. */
    choices?: readonly ActionBarChoice[];
    /** `pane` = the bar rests at the bottom of its own scrolling pane, not of
     *  the screen (half of a split screen). Default `screen`, unchanged. */
    placement?: 'screen' | 'pane';
    /** The id of the item under decision. When it changes, every press is
     *  ignored for motion.decision-guard-ms: a double press on one item can
     *  never decide the next one. */
    guardKey?: string;
    /** The primary action's label (the ONE primary button). */
    label: string;
    /** Fires when the primary button is pressed. */
    onPress: () => void;
    /** The primary button is loading (aria-busy + spinner, 23.24(1)). */
    loading?: boolean;
    /** The primary button's save lifecycle (MANAGE §3.4 ح40 — the form
     *  sheet's «حفظ» per 4.1): forwarded to the Button; the host app closes
     *  the sheet in onSaveShown (4.1: no Toast, landed on the opener). */
    saveState?: 'idle' | 'sending' | 'saved' | 'failed';
    /** Button's saved-shown callback (§3.4 ن-خ19) — forwarded. */
    onSaveShown?: () => void;
    /** The primary button is disabled (23.2). */
    disabled?: boolean;
    /** «أدواتي» (MICRO-TOOLS-1.0 §1.2 item 1): `secondary` = the bar's ONE
     *  action button carries the SECONDARY visual weight (Button
     *  variant=secondary: brand-selected-bg fill, brand-anchor ink) instead
     *  of the filled primary — the tools' live result (the leadingContent
     *  profit line) is what matters in that bar, and «احفظ الحساب» must
     *  recede. Everything else — the 23.20 fill, touch size, states, the
     *  optional text secondary — is unchanged. Default `primary` keeps
     *  every existing bar pixel-identical. */
    emphasis?: 'primary' | 'secondary';
    /** The id of the element that describes the primary button (batch-2
     *  §6.2 item 7: the disabled reason rides aria-describedby). */
    describedBy?: string;
    /** The secondary action's text — rendered as a text Button to the
     *  START of the primary (RTL) when passed WITH `onRetry` (the optional
     *  «ثانوي نصي اختياري», 9.2). WITHOUT `onRetry` the same text renders
     *  NON-interactive (the button's own look, never a focusable dead
     *  button — DIAGNOSIS-PHONE #40 closed the #39 trap here); omitted
     *  entirely when not passed. */
    caption?: string;
    /** Fires when the secondary action is pressed. */
    onRetry?: () => void;
    /** #40 (DIAGNOSIS-PHONE, the repair round): a NON-interactive info
     *  block at the bar's START (RTL) — the booking form's own price
     *  line per DELIVERY 3.3 O-05 §الترتيب العام 5: a caption
     *  («السعر المتوقع») with `Money` compact under it, refreshing with
     *  every change of provinces or request type. App-owned ReactNode
     *  (the closed 23.18 vocabulary has no price props on this bar); it
     *  renders as plain block content — never a button, never focusable
     *  — and the primary still fills everything it leaves (23.20). */
    leadingContent?: ReactNode;
    /** True while the content above has NOT scrolled to its end: the
     *  1px top border shows ONLY in that state (23.16). Defaults to
     *  true (content pending) — the host app owns the scroll signal. */
    leading?: boolean;
    /** The primary button's optional leading icon (Button's 20 slot). */
    trailing?: ReactNode;
    /** React 19 ref-as-prop on the root element. */
    ref?: Ref<HTMLDivElement>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
}
