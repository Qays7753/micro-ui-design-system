/**
 * ReportItem.types.ts — props of the reported-listing row
 * (BATCH2-SPECS §6.4).
 *
 * One reported listing in the reports list, riding ObjectRow: mark 44,
 * the listing's name, the most frequent reason on the second line, and
 * at the end the counted reports («3 بلاغات» — the Arabic plural forms,
 * ق1) with the waiting StatusBadge at 3 or more. The press opens the
 * app's DecisionCard in the «أبقِ العرض»/«أوقف العرض» mode.
 */
import type { ObjectRowProps } from '../ObjectRow/index';
export interface ReportItemProps extends Omit<ObjectRowProps, 'trailing' | 'label'> {
    /** The reported listing's name. */
    label: string;
    /** The most frequent report reason (the second line). */
    caption: string;
    /** The report count — pluralised by the row (ق1). */
    value: number;
}
