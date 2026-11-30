/**
 * AskContextChip.types.ts — props of the Ask context chip
 * (BATCH2-SPECS §7.2).
 */
import type { HTMLAttributes, Ref } from 'react';
export interface AskContextChipProps extends HTMLAttributes<HTMLDivElement> {
    /** The context words («المالية · ورشة الياسمين · مالك») — one line,
     *  clipped (§7.2 item 2). */
    label: string;
    /** React 19 ref-as-prop on the root element. */
    ref?: Ref<HTMLDivElement>;
}
