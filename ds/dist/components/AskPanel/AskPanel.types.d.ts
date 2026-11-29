/**
 * AskPanel.types.ts — props of the Ask Micro panel (BATCH2-SPECS §7.1).
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
export interface AskPanelProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'value'> {
    /** The context words the header chip carries («المالية · ورشة الياسمين · مالك»). */
    label: string;
    /** The prepared question (from AskAboutThis) — lands in the field
     *  EDITABLE, never sent (ق1 of §7.10). */
    value?: string;
    /** idle | offline — offline shows the connection banner and disables
     *  the send (§7.1 item 4). */
    state?: 'idle' | 'offline';
    /** The conversation: AskUserMessage / AskThinking / AskAnswer /
     *  AskLimit nodes — the app composes them. */
    children?: ReactNode;
    /** Reports the field's text as it changes. */
    onChange?: (value: string) => void;
    /** The send press («أرسل») — the ONLY send path (no auto-send). */
    onSend?: (value: string) => void;
    /** Fires when the panel closes (drag, scrim, X — the honest close). */
    onDismiss: () => void;
    /** React 19 ref-as-prop on the sheet's root. */
    ref?: Ref<HTMLDivElement>;
}
