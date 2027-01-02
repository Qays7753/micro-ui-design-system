/**
 * ChartCompare.types.ts — props of the two-period comparison
 * (BATCH2-SPECS §8.7).
 */
import type { HTMLAttributes, Ref } from 'react';
export interface ChartCompareItem {
    /** The slot's label (the day). */
    readonly label: string;
    /** The CURRENT period's value (chart-series; the latest slot
     *  chart-highlight). */
    readonly value: number;
    /** The PREVIOUS period's value (track with the hairline
     *  border-field border). */
    readonly previous: number;
}
export interface ChartCompareProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
    /** The paired slots — both periods carry the SAME slot count by
     *  structure (ق1: the pair IS the slot). */
    items: readonly ChartCompareItem[];
    /** Hidden amounts: the touch badge hides; the bars stay (§8.0). */
    hidden?: boolean;
    /** React 19 ref-as-prop on the chart's root. */
    ref?: Ref<HTMLDivElement>;
}
