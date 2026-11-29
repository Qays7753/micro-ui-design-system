/**
 * KeyValueList.types.ts — props of the fixed detail pairs
 * (BATCH2-SPECS §1.15).
 *
 * Static details inside a Well (the phone, the address, the date) —
 * NEVER pressable items. The app composes the Well around the list
 * (Well's 23.21 allow-list names KeyValueList as a child).
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
/** One detail pair: the app's term and its value. */
export interface KeyValueItem {
    /** The term — the app's words («الهاتف»، «العنوان»، «التاريخ»). */
    label: string;
    /** The value: a plain string renders with dir="auto" (text, phone
     *  numbers, and dates all read correctly); a node renders composed
     *  (Money for amounts, an isolated span for forced LTR). Omitted or
     *  undefined = the missing value «—» (BRIEF 8). */
    value?: ReactNode;
}
export interface KeyValueListProps extends Omit<HTMLAttributes<HTMLDListElement>, 'children'> {
    /** The app's detail pairs, in order. */
    items: readonly KeyValueItem[];
    /** idle · loading — loading rests the pairs on skeletons. */
    state?: 'idle' | 'loading';
    /** React 19 ref-as-prop on the root dl. */
    ref?: Ref<HTMLDListElement>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
    /** Arbitrary data attributes ride the root (the gates' data-ds-check). */
    [key: `data-${string}`]: string | number | boolean | undefined;
}
