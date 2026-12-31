/**
 * ChartStacked.types.ts — props of the parts-of-a-whole bar
 * (BATCH2-SPECS §8.5).
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
export interface ChartStackedPart {
    /** The part's name («مواد»، «توصيل»، «غير ذلك»). */
    readonly label: string;
    /** The part's value — its share of the whole (Money). */
    readonly value: number;
    /** The part's percentage of the whole (the legend's amount-row). */
    readonly percent: number;
}
export interface ChartStackedProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
    /** ROUND-FIX B5 (R4/2): the chart's title — the answer the chart
     *  gives — as the head line ABOVE the chart (lib/chart-kit's
     *  ChartTitle). It wraps on as many lines as it needs; it is never
     *  clamped. A string is isolated (its digits) and read before the
     *  chart's own words. */
    label?: ReactNode;
    /** The parts, descending — four at most (ق1; the fourth is «غير ذلك»). */
    items: readonly ChartStackedPart[];
    /** Hidden amounts: the legend's values and percents hide; the bar
     *  stays (§8.0). */
    hidden?: boolean;
    /** React 19 ref-as-prop on the chart's root. */
    ref?: Ref<HTMLDivElement>;
}
