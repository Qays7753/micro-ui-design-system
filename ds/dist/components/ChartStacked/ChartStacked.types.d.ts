/**
 * ChartStacked.types.ts — props of the parts-of-a-whole bar
 * (BATCH2-SPECS §8.5).
 */
import type { HTMLAttributes, Ref } from 'react';
export interface ChartStackedPart {
    /** The part's name («مواد»، «توصيل»، «غير ذلك»). */
    readonly label: string;
    /** The part's value — its share of the whole (Money). */
    readonly value: number;
    /** The part's percentage of the whole (the legend's amount-row). */
    readonly percent: number;
}
export interface ChartStackedProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
    /** The parts, descending — four at most (ق1; the fourth is «غير ذلك»). */
    items: readonly ChartStackedPart[];
    /** Hidden amounts: the legend's values and percents hide; the bar
     *  stays (§8.0). */
    hidden?: boolean;
    /** React 19 ref-as-prop on the chart's root. */
    ref?: Ref<HTMLDivElement>;
}
