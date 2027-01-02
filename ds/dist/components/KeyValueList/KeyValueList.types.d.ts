/**
 * KeyValueList.types.ts — props of the fixed detail pairs
 * (BATCH2-SPECS §1.15).
 *
 * Static details inside a Well (the phone, the address, the date) —
 * NEVER pressable items. The app composes the Well around the list
 * (Well's 23.21 allow-list names KeyValueList as a child).
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
import type { MoneyDirection } from '../../lib/format-money';
/** One detail pair: the app's term and its value. */
export interface KeyValueItem {
    /** The term — the app's words («الهاتف»، «العنوان»، «التاريخ»). In the
     *  market's `icon` variant the term is visually hidden (the icon rides
     *  in its place) but stays the screen reader's word (§2.1.5). */
    label: string;
    /** Market §2.1.5 (A9): the row's ICON riding in place of the visible
     *  term — a rendered icon of the library set, aria-hidden, 20 in
     *  text-secondary. Requires `variant="icon"`. */
    icon?: ReactNode;
    /** Market §2.1.5 (A9): a trailing StatusBadge after the value — the
     *  app composes it; it drops to its own line when the value's line
     *  cannot host it. */
    trailing?: ReactNode;
    /** The value's money meaning (القرار 85 §2.5): with a STRING value it
     *  declares that string an amount and renders it through Money in the
     *  meaning's color (in green / out petrol / transfer terracotta / loss
     *  red); a NODE value composes its own Money and the direction is
     *  ignored there. */
    direction?: MoneyDirection;
    /** The value: a plain string renders with dir="auto" (text, phone
     *  numbers, and dates all read correctly); a node renders composed
     *  (Money for amounts, an isolated span for forced LTR). Omitted or
     *  undefined = the missing value «—» (BRIEF 8). */
    value?: ReactNode;
}
export interface KeyValueListProps extends Omit<HTMLAttributes<HTMLDListElement>, 'children'> {
    /** The app's detail pairs, in order. */
    items: readonly KeyValueItem[];
    /** Market §2.1.5 (A9): `icon` — the icon rides in place of the VISIBLE
     *  term; the term itself stays for the screen reader («الموقع: خلدا،
     *  عمان»). Default keeps the visible term exactly as it was. */
    variant?: 'default' | 'icon';
    /** R3/5 (design-kit/8-edit-movement V01 ‎.ln): `inline` sets the term and
     *  the value on ONE line — the term at the start (14 on the 24 line,
     *  text-secondary), the value at the end (body-strong), `space-12` between
     *  — with a 44 row floor (`size.movement-detail-row`) and a hairline in
     *  `line-table` between rows. The app composes the card (`Surface`)
     *  around the list. Default keeps the vertical pair exactly as it was. */
    layout?: 'default' | 'inline';
    /** هـ.3 (MICRO-VISUAL-POLISH-1.0): `2` lays the pairs as P3-like cells
     *  in a two-column grid — the market's dealing-info SHORT values
     *  (التوصيل، والدفع، والحد الأدنى). Default `1` keeps the vertical
     *  stack exactly as it was. */
    columns?: 1 | 2;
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
