/**
 * Statement.types.ts — props of the manage statement list
 * (MANAGE-SPECS 2.11).
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
import type { MoneyDirection, MoneyInput } from '../../lib/format-money';
/** One statement row. */
export interface StatementRow {
    /** item | subtotal | total | note — the row's own shape (2.11; the
     *  spec's «kind» rides `mode`, the owner's 1.3 rename). */
    readonly mode: 'item' | 'subtotal' | 'total' | 'note';
    /** The row's label (the note's full-width caption text). */
    readonly label: string;
    /** The amount; `unknown: true` renders the l.unknown_balance words
     *  in caption text-secondary instead of a Money node. */
    readonly amount?: {
        /** `null` renders the missing «—» (never zero). */
        readonly value: MoneyInput;
        readonly unknown?: boolean;
        /** The amount's meaning (القرار 85 §2.4): in → green (المبيعات، دخل
         *  الأسبوع)، out → petrol (المصاريف وبنودها، بلا «−»)، loss → red
         *  with NO sign («خسارتك» is the label); omitted keeps the ordinary
         *  ink — totals like «المركز المالي» stay ordinary (§2.2). */
        readonly direction?: MoneyDirection;
    };
    /** indent 1 adds statement-indent at the START. */
    readonly indent?: 0 | 1;
    /** An element at the start of the label (23.18 `leading`) — the
     *  operation sign of a calculation row («+», «−», «=» — R7 2/08 §4
     *  Q12–Q15, «كيف حُسبت»): a fixed slot before the name, a decoration
     *  the reader does not hear (the row reads «نقد 42 ديناراً»). */
    readonly leading?: ReactNode;
}
/** One statement section. */
export interface StatementSection {
    /** The optional title (title-card) then 8. */
    readonly title?: string;
    /** The rows in order. */
    readonly rows: readonly StatementRow[];
}
export interface StatementProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
    /** The sections, surface-separated (surface-to-surface). */
    items: readonly StatementSection[];
    /** idle · loading (skeleton lines) · empty (e.empty_period). */
    state?: 'idle' | 'loading' | 'empty';
    /** React 19 ref-as-prop on the root element. */
    ref?: Ref<HTMLDivElement>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
}
