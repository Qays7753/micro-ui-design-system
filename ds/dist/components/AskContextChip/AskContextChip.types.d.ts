/**
 * AskContextChip.types.ts — props of the Ask context chip
 * (BATCH2-SPECS §7.2).
 */
import type { HTMLAttributes, Ref } from 'react';
export interface AskContextChipProps extends HTMLAttributes<HTMLDivElement> {
    /** The context words («المالية · ورشة الياسمين · مالك») — one line,
     *  clipped (§7.2 item 2). With `caption` it becomes the header's
     *  FIRST line: the project name in type.label-strong with
     *  caret-down 16 (MICRO-ASK-CHAT-1.0 §2.1). */
    label: string;
    /** MICRO-ASK-CHAT-1.0 §2.1/§7 (decision 84's option): the header's
     *  SECOND line — «من: مشروعي الآن» — in type.micro's size with
     *  weight 400. Passing a non-empty caption switches the chip to the
     *  TWO-LINE header mode (label-strong + caret 16 above, caption
     *  below); the reader then reads the drawn words themselves (no
     *  aria-label override — nothing is clipped). Absent: the one-line
     *  chip exactly as today. */
    caption?: string;
    /** React 19 ref-as-prop on the root element. */
    ref?: Ref<HTMLDivElement>;
}
