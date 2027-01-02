/**
 * ChartLine.types.ts — props of the line chart (BATCH2-SPECS §8.4).
 */
import type { HTMLAttributes, Ref } from 'react';
export interface ChartLinePoint {
    /** The x label — only the latest four render (§8.4). */
    readonly label: string;
    /** The point's value. MICRO-ADMIN-C: `null` غير معروف. الخط ينقطع عنده،
     *  ولا يُرسم صفراً، والشارة «—». */
    readonly value: number | null;
}
export interface ChartLineProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
    /** The series — 12 points OR MORE (ق1: fewer never renders; the app
     *  draws bars instead). */
    items: readonly ChartLinePoint[];
    /** Hidden amounts: the touch badge hides; the line stays (§8.0). */
    hidden?: boolean;
    /** خ92 (قرار المالك 2027-01-02): the series counts things, not money —
     *  the touch badge writes the number WITHOUT «د» (مشاهدات الإعلان).
     *  A state flag, not a design value (23.18's `count`). */
    count?: boolean;
    /** React 19 ref-as-prop on the chart's root. */
    ref?: Ref<HTMLDivElement>;
}
