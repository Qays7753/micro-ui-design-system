/**
 * ChartLine.types.ts — props of the line chart (BATCH2-SPECS §8.4).
 */
import type { HTMLAttributes, Ref } from 'react';
export interface ChartLinePoint {
    /** The x label — only the latest four render (§8.4). */
    readonly label: string;
    /** The point's value. */
    readonly value: number;
}
export interface ChartLineProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
    /** The series — 12 points OR MORE (ق1: fewer never renders; the app
     *  draws bars instead). */
    items: readonly ChartLinePoint[];
    /** Hidden amounts: the touch badge hides; the line stays (§8.0). */
    hidden?: boolean;
    /** React 19 ref-as-prop on the chart's root. */
    ref?: Ref<HTMLDivElement>;
}
