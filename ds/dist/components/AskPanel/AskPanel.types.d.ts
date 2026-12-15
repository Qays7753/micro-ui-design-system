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
    /** K2.1: the panel's presentation. "screen" (Decision 47's target):
     *  a FULL-SCREEN depth covering the app and hiding the TabBar — the
     *  conversation + writing box own the whole window. Default "sheet":
     *  today's 92% sheet (deleted by A13). */
    presentation?: 'screen' | 'sheet';
    /** K2.1: Micro is working right now — the header symbol plays the
     *  quarter-turn think rotation (motion.brand.think; reduced motion:
     *  an opacity pulse). The app owns the truth of this flag. */
    busy?: boolean;
    /** K2.1/K2.6: the history IconButton press — the host opens its own
     *  «المحادثات السابقة» Sheet (variant detail). Absent: no button. */
    onHistory?: () => void;
    /** K2.5: the busy box's STOP button press — the app stops the answer
     *  (the button keeps what was written; the app adds «أوقفت الإجابة.»
     *  and «أعد السؤال»). Absent: the box shows no stop button while
     *  busy (the app owns the answer's lifecycle). */
    onStop?: () => void;
    /** Fires when the panel closes (drag, scrim, X — the honest close). */
    onDismiss: () => void;
    /** Fires when the sheet's exit motion has completed — Sheet's own
     *  contract (bfb3b71a on design-system, arrives with the big merge).
     *  Declared here with the SAME signature `onClosed?: () => void` so the
     *  type reaches the consumer through AskPanel today; at runtime it
     *  already flowed to Sheet through {...rest}. Consumed in AskPanel.tsx
     *  (kept out of the rest-spread) and wired `onClosed={onClosed}` at
     *  the merge. Diagnosis item 15. */
    onClosed?: () => void;
    /** React 19 ref-as-prop on the sheet's root. */
    ref?: Ref<HTMLDivElement>;
}
