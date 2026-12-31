/**
 * AmountField.types.ts — props of the amount input (ADDENDUM §1.3, 23.18).
 *
 * EVERY amount entry. NOT for quantities (QuantityStepper) and NOT for
 * DISPLAY (Money). NO max (ADDENDUM 2.1): any number of integer digits —
 * if the digits outgrow amount-input the type drops one step to number-lg
 * and then scrolls inside the field, never clipping (23.20).
 */
import type { Ref } from 'react';
import type { DataState } from '../../lib/types';
/** An amount field is idle or in error. */
export type AmountFieldState = Extract<DataState, 'idle' | 'error'>;
export interface AmountFieldProps {
    /** The label above (label 14/20/500) — the unit «د» NEVER rides it (ق5). */
    label: string;
    /** The help line below (caption); in error it carries the SOLUTION text. */
    caption?: string;
    /** The raw value (Western digits, '.' decimal, no separators — BRIEF 8). */
    value?: string;
    /** Called with the NORMALIZED value (هندية→غربية، ٫→.، لا أكثر من 3 خانات). */
    onChange?: (value: string) => void;
    /** Disabled look (23.2). */
    disabled?: boolean;
    /** idle | error — «اكتب المبلغ بالأرقام» / «اكتب مبلغاً أكبر من صفر». */
    state?: AmountFieldState;
    /** ROUND-FIX ج2 (item 272): `on-dark` — the field rides a DARK surface
     *  (the first-project card «كم معك الآن؟» on brand-anchor): the label
     *  and the help line take the anchor's own inks (on-anchor /
     *  on-anchor-secondary); the white field box and its digits are
     *  unchanged. `auto` (the default) is the ordinary look. The name
     *  follows Button's `mode` (the same word for "where it rides"). */
    mode?: 'auto' | 'on-dark';
    /** True (default): the device keyboard shows (inputmode="decimal").
     * False: inputmode="none" — the app shows its AmountKeypad under the
     * field, so the DEVICE board never appears (ADDENDUM §1.4-5, م-خ2); the
     * external keyboard keeps working either way. */
    useSystemKeyboard?: boolean;
    /** A draft flag: the field unchanged, the badge rides the form's SaveState (§1.3-4). */
    draft?: boolean;
    /** MANAGE §3.2 ن-خ16: false (the default) refuses a zero-only value
     *  the same way «−» is refused — the app's error state carries the
     *  wording («اكتب مبلغاً أكبر من صفر»); true accepts zero as a valid
     *  entry. */
    allowZero?: boolean;
    /** MICRO-R8: «اكتب السعر». حين لا يكون السعر معروفاً بعد، بدل 0.000. بلا قيمة: حقل فارغ كما كان. */
    placeholder?: string;
    /** React 19 ref-as-prop on the input element. */
    ref?: Ref<HTMLInputElement>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
    /** Arbitrary data attributes ride the root (the gates' data-ds-check). */
    [key: `data-${string}`]: string | number | boolean | undefined;
}
