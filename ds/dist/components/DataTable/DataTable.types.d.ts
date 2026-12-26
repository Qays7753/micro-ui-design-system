/**
 * DataTable.types.ts — props of the batch-2 data table
 * (BATCH2-SPECS §1.16).
 *
 * The ONLY place in the system with `line-table` hairlines: price tiers,
 * chart-alternative tables, Ask tables. NEVER a pressable list (those ride
 * ObjectRow inside a Surface). Column headers come from the app
 * (§1.16-8) — they ride `items[0]`; the library adds no text of its own
 * beyond the missing-value «—» and the empty row.
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
import type { MoneyDirection, MoneyInput } from '../../lib/format-money';
/** One cell: the app's text, its number (western digits, tabular, LTR
 *  isolation), a composed node (Money for amounts — its own visibility
 *  discipline 23.22 rides inside), or the money object (القرار 85 §2.4:
 *  a cell that IS an amount with its meaning — «موجب أخضر، سالب أحمر
 *  و«−»» in the months table — rendered through Money in the meaning's
 *  color). */
export type DataTableCell = string | number | ReactNode | {
    readonly money: MoneyInput;
    readonly direction?: MoneyDirection;
};
/** One row of cells in column order. Row 0 of `items` is the HEADER row
 *  (plain strings); the rest are data rows. */
export type DataTableRow = readonly DataTableCell[];
export interface DataTableProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    /** The table's accessible name — renders the visually hidden `caption`
     *  (§1.16-7: `label`, not a visible title). */
    label: string;
    /** The app's rows: row 0 = the column headers (§1.16-8), the rest the
     *  data rows in order. A column whose data cells are ALL numbers or
     *  Money nodes is the numeric column — end-aligned with tabular digits
     *  (§1.16-2). */
    items: readonly DataTableRow[];
    /** idle · loading · empty — loading rests 3 skeleton rows; empty renders
     *  the single «—» row (§1.16-4). */
    state?: 'idle' | 'loading' | 'empty';
    /** React 19 ref-as-prop on the component root. */
    ref?: Ref<HTMLDivElement>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
    /** Arbitrary data attributes ride the root (the gates' data-ds-check). */
    [key: `data-${string}`]: string | number | boolean | undefined;
}
