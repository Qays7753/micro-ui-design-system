/**
 * ResultLine.types.ts — props of the result line (MICRO-R7 3/10-search §2,
 * `component.css`; MICRO-MARKET-2.0 §2.4).
 *
 * The count sentence with the sort choice over a result list, and the
 * «لا نتائج» card that says what to do. The app owns the words (the
 * count's plural forms, the sort's name, the card's sentences) and the
 * actions; the library draws the approved shapes. Free design-value props
 * banned (23.18).
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
/** The «لا نتائج» card (10-search `component.css` `.mds-result-none`):
 *  a card that says what to do — the title, the reason sentence, and ONE
 *  action (the app's Button node: «أزل «…»» or «امسح الكل»). */
export interface ResultNone {
    /** «لا سائق بهذا التحديد» — the card's title (title-card type). */
    heading: string;
    /** The reason sentence under it («السبب: …») — text-secondary. */
    label?: string;
    /** The one action — the app's own Button node. */
    trailing?: ReactNode;
}
export interface ResultLineProps extends HTMLAttributes<HTMLDivElement> {
    /** The count sentence as the app words it — «5 إعلانات»، «لا نتائج»،
     *  «نتيجة واحدة»; the app owns the plural forms. */
    count: string;
    /** The current sort's name («الأحدث», «الأعلى تقييماً») — the app's
     *  word. Omitted = no sort choice (the count alone). */
    sort?: string;
    /** Fires when the sort choice is pressed — the app opens its sort. */
    onSort?: () => void;
    /** FIX-LIBRARY 45 (MICRO-MARKET-2.0 §2.4، S05): «امسح الكل» — the word
     *  the app passes when a filter is active; omitted = no button (a list
     *  without filters). Sits between the count and the sort. */
    clearLabel?: string;
    /** Fires when «امسح الكل» is pressed — the app removes every filter. */
    onClearAll?: () => void;
    /** The «لا نتائج» card under the row. Omitted = no card (the row
     *  alone, as over a list that has results). */
    none?: ResultNone;
    /** React 19 ref-as-prop on the root element. */
    ref?: Ref<HTMLDivElement>;
}
