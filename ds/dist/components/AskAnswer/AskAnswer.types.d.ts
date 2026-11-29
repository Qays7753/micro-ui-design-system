/**
 * AskAnswer.types.ts — props of Micro's text answer (BATCH2-SPECS §7.4).
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
export interface AskAnswerProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    /** The answer's content: paragraphs, lists, Money nodes and the
     *  embedded computed results, tables, nav cards (§7.4 item 2). */
    children?: ReactNode;
    /** idle (complete) | loading (AskThinking takes the place) | error
     *  (the incomplete pair, §7.4 item 4). */
    state?: 'idle' | 'loading' | 'error';
    /** The retry press («أعد المحاولة», the error state's action). */
    onRetry?: () => void;
    /** React 19 ref-as-prop on the root element. */
    ref?: Ref<HTMLDivElement>;
}
