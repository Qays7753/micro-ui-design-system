/**
 * RecordTable.types.ts — MICRO-ADMIN (31/12/2026, approved by the owner):
 * a list of records in columns. A row opens its record, a column sorts, and
 * the rest loads on request. Below 1024 each record is a row of two lines.
 *
 * NOT DataTable: that one is read, never pressed (price tiers, a chart's
 * table). The app fetches, sorts and pages; the table shows and reports.
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
/** Where a column stands in the phone's two lines. A column without a place
 *  is not shown on the phone: the record's own page carries it. */
export type RecordTablePlace = 'title' | 'value' | 'detail' | 'note';
export interface RecordTableColumn {
    key: string;
    /** The header's words. */
    label: string;
    /** `number` aligns to the end with equal-width digits (amounts too), and
     *  names the two orders «الأقل/الأكثر»; `date` names them
     *  «الأقدم/الأحدث»; `text` «أ إلى ي/ي إلى أ». Default `text`. */
    variant?: 'text' | 'number' | 'date';
    sortable?: boolean;
    /** Its place on the phone: line one is `title` and `value`, line two is
     *  `detail` and `note`. One column per place. */
    phone?: RecordTablePlace;
    /** Phone: the header's words stand before the value («المشاهدات 214»),
     *  for a number that says nothing alone. */
    phoneLabel?: boolean;
}
export interface RecordTableRow {
    id: string;
    /** By column key. `null` or a missing key is the unknown value «—», never
     *  a zero; an amount that was not recorded is the app's own words. */
    cells: Readonly<Record<string, ReactNode>>;
    /** The row is open somewhere beside the table. */
    selected?: boolean;
    /** The row cannot be opened now. */
    disabled?: boolean;
}
export interface RecordTableSort {
    key: string;
    direction: 'asc' | 'desc';
}
export interface RecordTableMore {
    /** Asks for the next part. */
    onPress: () => void;
    /** `error` keeps the rows and turns the button into a retry. */
    state?: 'idle' | 'loading' | 'error';
}
export interface RecordTableProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    /** The table's accessible name («الناس»). */
    label: string;
    /** The first column names the record; it carries the button. */
    columns: readonly RecordTableColumn[];
    items: readonly RecordTableRow[];
    /** A row was pressed. Omitted = rows are read only. */
    onOpen?: (id: string) => void;
    /** The current order, and the request for another. */
    sort?: RecordTableSort;
    onSort?: (sort: RecordTableSort) => void;
    /** Everything there is, ready to read («132», «100+»). Shown as
     *  «50 من 132» while more remains. */
    total?: string;
    /** More remains. Omitted = the end. */
    more?: RecordTableMore;
    /** `loading` with no items rests on skeletons; with items (a new order, a
     *  filter) the rows stay, dimmed. Default `idle`. */
    state?: 'idle' | 'loading' | 'error';
    /** The words of the empty table: why it is empty, and what to do. */
    emptyLabel: string;
    /** One action in the empty table («امسح الفلاتر»). */
    emptyAction?: ReactNode;
    /** `error`: the words and the retry. */
    errorLabel?: string;
    onRetry?: () => void;
    ref?: Ref<HTMLDivElement>;
}
