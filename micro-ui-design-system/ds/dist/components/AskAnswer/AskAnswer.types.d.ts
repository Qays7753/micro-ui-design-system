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
    /** K2.4: the suggestion chips under this answer — full short
     *  questions («كم الداخل هذا الأسبوع؟»). Rendered ONLY under the
     *  last answer (the app composes the conversation; the component
     *  renders what it is given). Up to 4 in the empty conversation,
     *  3 after an answer — the host's choice. */
    suggestions?: string[];
    /** K2.4: a suggestion's press SENDS its text as the user's message
     *  (never writes it into the field). */
    onSuggestion?: (text: string) => void;
    /** The retry press («أعد المحاولة», the error state's action). */
    onRetry?: () => void;
    /** React 19 ref-as-prop on the root element. */
    ref?: Ref<HTMLDivElement>;
}
