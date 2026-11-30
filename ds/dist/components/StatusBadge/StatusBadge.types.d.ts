/**
 * StatusBadge.types.ts — props of the status badge (BRIEF 9.3, 23.6, 23.18).
 *
 * `tone` carries the color meaning (the five tones of 5.2 / 23.18) and picks
 * the generated Tone* icon (23.23: `tone-done`, `tone-waiting`, `tone-problem`,
 * `tone-info`; the neutral tone has no icon). The word comes from the copy
 * dictionary — passed in as `label` or defaulted from ar.ts `badge.*`.
 */
import type { HTMLAttributes, ReactNode } from 'react';
import type { Ref } from 'react';
import type { Tone } from '../../tokens/tokens';
export interface StatusBadgeProps extends HTMLAttributes<HTMLSpanElement> {
    /** The status meaning: neutral · info · done · waiting · problem (23.18). */
    tone: Tone;
    /** MANAGE §3.7 (ن-خ23): an icon for the badge — it rides INSTEAD of the
     *  tone's own, and it is accepted with the NEUTRAL tone too (23.6 makes
     *  the neutral badge iconless; the option keeps it that way unless an
     *  icon is passed — «مجدول» rides a neutral calendar in every order row,
     *  and the 6-badge attention limit (quality.n-per-screen) never counts
     *  the neutral ones). The badge's own box enforces the 14 icon size. */
    icon?: ReactNode;
    /** Badge word (≤ 2 words, plan 8-و); defaults to the dictionary word for the tone. */
    label?: string;
    /** MANAGE 3.7: an optional icon with the tone (the neutral tone's
     *  clock — «مجدول»/«متأخر»). Omitted = the tone's own glyph behavior. */
    icon?: ReactNode;
    /** React 19 ref-as-prop on the root span. */
    ref?: Ref<HTMLSpanElement>;
}
