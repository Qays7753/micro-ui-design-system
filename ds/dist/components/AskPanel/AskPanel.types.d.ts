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
    /** R4-9 (العين الجديدة): the conversation holds NO messages yet —
     *  the first open's welcome + suggestions DISTRIBUTE (auto margins
     *  center them, and the cluster starts from the top when it
     *  overflows) instead of gluing to the bottom above the writing
     *  box. The first message flips it off and the bottom glue (K2.3's
     *  own chat behaviour) returns. The app owns the truth of the flag
     *  (its turns list) — the welcome content stays its own. */
    empty?: boolean;
    /** القرار 75(ز1): the EMPTY conversation's greeting — rendered at the
     *  conversation's CENTER (auto margins) as the Micro symbol 48
     *  (size.empty-mark, aria-hidden) then the text in title-section.
     *  Only painted while `empty` holds; the first message returns the
     *  bottom glue. The app owns the words («كيف أساعدك في {المشروع}
     *  اليوم؟»). */
    welcome?: ReactNode;
    /** القرار 75(ز1): the EMPTY conversation's suggestion chips — up to
     *  4, painted ABOVE the writing box (the writing area's own top),
     *  sending on press. Post-answer suggestions stay with their
     *  AskAnswer (74هـ) — this slot serves the empty greeting alone. */
    suggestions?: string[];
    /** The empty-state suggestion press — the ONLY send path (the chip
     *  sends directly, K2.4's own behaviour in its new home). */
    onSuggestion?: (text: string) => void;
    /** Reports the field's text as it changes. */
    onChange?: (value: string) => void;
    /** The send press («أرسل») — the ONLY send path (no auto-send). */
    onSend?: (value: string) => void;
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
