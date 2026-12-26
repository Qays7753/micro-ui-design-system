/**
 * AskReplies.types.ts — Micro's question reply buttons
 * (MICRO-ASK-CHAT-1.0 §4.1, decision 84's second new component).
 *
 * The option chips of AskAnswer do NOT fit: a suggestion STARTS new words
 * above the composer; a reply ANSWERS a question under it, with its own
 * two shapes and a pressed state. No option is preselected — the likelier
 * one simply comes first, with NO special color.
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
/** One reply option: a plain string, or a long-form option with its
 *  descriptive line. */
export interface AskRepliesOption {
    /** The option's own words (type.body-strong). */
    label: string;
    /** The descriptive line under the label (type.caption,
     *  text-secondary) — the LONG shape's rows. A node is accepted so an
     *  amount rides the Money component itself (unit rule 15 — DIAGNOSIS
     * 186: no raw amount text outside Money); the string form stays the
     *  common case. */
    caption?: ReactNode;
}
export interface AskRepliesProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'options'> {
    /** Two to five reply options (§4.1). The SHAPE is chosen for the
     *  GROUP: every option plain and ≤16 characters → the SHORT row of
     *  adjacent buttons that wraps to a second line; any option longer,
     *  or any with a caption → the LONG single list, a row per option. */
    options: (string | AskRepliesOption)[];
    /** A reply was chosen — the ONLY report. The app swaps the buttons
     *  for the user's own message (or drops them when the subject
     *  changes); the component plays its pressed visual until then. */
    onPress: (label: string) => void;
    /** React 19 ref-as-prop on the root. */
    ref?: Ref<HTMLDivElement>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
    /** Arbitrary data attributes ride the root (the gates' data-ds-check). */
    [key: `data-${string}`]: string | number | boolean | undefined;
}
