/**
 * RatingStars.types.ts — DELIVERY 3.1 §2.1.4 (أ7).
 *
 * input: 5 radiogroup cells — each a 48×48 button with the 32 rating
 * star centered; the chosen and everything before it Fill text-primary,
 * the rest Regular border-field; then 8 then the word (label-strong).
 * display: 5 icons of 14, badge-icon-gap apart — Fill for the filled,
 * Bold for the empty; no buttons.
 */
import type { HTMLAttributes, Ref } from 'react';
/** The five words of the input mode (the dictionary's dl.* — passed by
 *  the app per O-12; the defaults ride the library's own catalog).
 *  Record-shaped on purpose: the five slots are dictionary KEYS (1..5),
 *  not component props — ds-props' 23.18 vocabulary stays component-only. */
export type RatingStarsLabels = Record<'w1' | 'w2' | 'w3' | 'w4' | 'w5', string>;
export interface RatingStarsProps extends Omit<HTMLAttributes<HTMLDivElement>, 'value' | 'onChange'> {
    /** input (O-12's sheet) or display (D-13's line, O-09's row). */
    mode?: 'input' | 'display';
    /** 0..5. input: the pressed star; display: the reputation line. */
    value?: number;
    /** input only: fires on a star press with 1..5. */
    onChange?: (value: number) => void;
    /** input only: the five words (spec dl.*); defaults to the catalog. */
    labels?: RatingStarsLabels;
    /** React 19 ref-as-prop on the root. */
    ref?: Ref<HTMLDivElement>;
}
