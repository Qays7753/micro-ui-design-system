/**
 * AskLimit.types.ts — props of the Ask limit answer (BATCH2-SPECS §7.8).
 */
import type { HTMLAttributes, Ref } from 'react';
export interface AskLimitProps extends HTMLAttributes<HTMLDivElement> {
    /** The sentence — one of the two spec words arrives from the app. */
    label: string;
    /** React 19 ref-as-prop on the root element. */
    ref?: Ref<HTMLDivElement>;
}
