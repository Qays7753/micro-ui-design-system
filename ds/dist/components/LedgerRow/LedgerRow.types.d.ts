/**
 * LedgerRow.types.ts — props of the manage ledger row (MANAGE-SPECS 2.7).
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
import type { MoneyInput } from '../../lib/format-money';
/** ن-خ5: one caption part — plain text or a Money fragment. */
export interface LedgerCaptionPart {
    readonly money: MoneyInput;
    readonly label?: string;
    readonly mode?: 'compact' | 'detailed';
}
/** The amount object (3.1): value + direction + muted. */
export interface LedgerAmount {
    /** The amount («25.000 د»). */
    readonly value: MoneyInput;
    /** none · in · out — the sign and the color (3.1). */
    readonly direction: 'none' | 'in' | 'out';
    /** The cancelled/reversal muted look (text-secondary, sign kept). */
    readonly muted?: boolean;
}
/** ن-خ8: the cancelled badge — its presence shows the badge and mutes. */
export interface LedgerCancelled {
    /** «ملغاة» — the app's word. */
    readonly label: string;
}
export interface LedgerRowProps extends Omit<HTMLAttributes<HTMLDivElement>, 'label' | 'caption' | 'amount'> {
    /** The operation's type or the expense's category — the first line. */
    label: string;
    /** The second line's parts « · »-separated (ن-خ5): name/description,
     *  the fund, the date, then the textual marks («معدَّلة», «بيانات
     *  غير مكتملة») as caption-strong. */
    caption: ReadonlyArray<string | LedgerCaptionPart>;
    /** The trailing amount (3.1's object). */
    amount: LedgerAmount;
    /** A7 (`mark`† on the operational rows): when set, the row renders the
     *  party's EntityMark (its letter from this string) before the text —
     *  the 72 row-with-mark anatomy. The default stays NO mark exactly
     *  (C5: the operational money rows carry no entity mark; the host
     *  opts in). */
    mark?: string;
    /** The cancelled state — present = the badge + the muted amount. */
    cancelled?: LedgerCancelled;
    /** The row's press. */
    onPress?: () => void;
    /** React 19 ref-as-prop on the root element. */
    ref?: Ref<HTMLDivElement>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
    /** The badge's extra node slot (kept for app composition). */
    children?: ReactNode;
}
