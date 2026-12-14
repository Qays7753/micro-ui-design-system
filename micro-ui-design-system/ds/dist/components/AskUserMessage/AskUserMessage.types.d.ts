/**
 * AskUserMessage.types.ts — props of the user's question message
 * (BATCH2-SPECS §7.3).
 */
import type { HTMLAttributes, Ref } from 'react';
export interface AskUserMessageProps extends HTMLAttributes<HTMLDivElement> {
    /** The question's text. */
    label: string;
    /** idle | error — the error is the not-sent state (§7.3 item 4). */
    state?: 'idle' | 'error';
    /** The question was spoken: the mic icon 16 rides before the text. */
    voice?: boolean;
    /** The resend press («أعد الإرسال», the not-sent state's action). */
    onRetry?: () => void;
    /** React 19 ref-as-prop on the root element. */
    ref?: Ref<HTMLDivElement>;
}
