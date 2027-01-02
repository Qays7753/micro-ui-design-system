/**
 * ChartBars.types.ts — props of the vertical bars chart
 * (BATCH2-SPECS §8.1 + §8.2 + MANAGE 3.12).
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
/** One bar: the period label under it, the value, and the MANAGE 3.12
 *  incomplete flag (ن-خ28). */
export interface ChartBarItem {
    /** The axis label — from the app via formatPeriod (3.12 item 1). */
    readonly label: string;
    /** البند 5 من 1.2 (لوحة المؤشرات، معتمد): القصير تحت المحور —
     *  «22/11» — حين لا يتسع الاسم الكامل («22/11/2026 – 28/11/2026»)
     *  في خانة عرضها 24. الاسم الكامل يبقى للّمس (شارة القراءة) ولقارئ
     *  الشاشة؛ الغياب = الاسم الكامل كما كان. */
    readonly shortLabel?: string;
    /** The bar's value; a negative one draws BELOW the zero line (§8.2). */
    readonly value: number;
    /** MANAGE 3.12 (ن-خ28): incomplete data — no fill, an outline alone. */
    readonly incomplete?: boolean;
}
export interface ChartBarsProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
    /** ROUND-FIX B5 (R4/2): the chart's title — the answer the chart
     *  gives — as the head line ABOVE the chart (lib/chart-kit's
     *  ChartTitle). It wraps on as many lines as it needs; it is never
     *  clamped. A string is isolated (its digits) and read before the
     *  chart's own words. */
    label?: ReactNode;
    /** لوحة المؤشرات 2.0 §4.4 (ROUND-FIX د4): with `title` the chart draws
     *  itself as a dashboard card (padding 18/16, radius 20, no border) with the
     *  approved head: the title 16/24/600, the headline `total` under it
     *  (number-lg 28/36 — `<Money size="lg" whole />`), and at the head's other
     *  end the period's `change` (13/20/600 in the money-in colour, or the
     *  below-zero red with `tone="down"`) over its `note` line (13/20
     *  secondary). Without `title` the chart stays bare (the `label` sentence). */
    title?: string;
    total?: ReactNode;
    change?: ReactNode;
    tone?: 'up' | 'down';
    note?: ReactNode;
    /** The bars, 2–12 (more is the app's aggregation — 8.1 item 2). */
    items: readonly ChartBarItem[];
    /** 4-dashboard §4.4 (ROUND-FIX ب4): the PREVIOUS period's value behind
     *  each bar — one entry per item (a `null` draws no bar). Positive
     *  values only; drawn wider (size.chart-bar-previous 26) in
     *  surface-edge behind the day's bar (size.chart-bar 14). */
    previous?: readonly (number | null)[];
    /** 4-dashboard §4.4 (ROUND-FIX ب4): the axis — three light lines (the
     *  base, the middle, the top) with their numbers in a column at the
     *  inline end (size.chart-axis-width). The top is a rounded figure at
     *  or above the tallest bar of both periods, so the bars never reach
     *  it. Not drawn while a value is below zero (its numbers would lie). */
    axis?: boolean;
    /** §8.0 «الأحدث»: the LATEST point's index — the APP designates it (a
     *  week chart marks TODAY, which is not always the last slot: the
     *  owner's phone review, 18/12 — the terracotta must sit above
     *  TODAY's name). The default stays the last item (a closed series'
     *  own latest). */
    latest?: number;
    /** MICRO-R8: أعلى عمود في السؤال «أحسن شهر». لونه brand-anchor. */
    best?: number;
    /** Hidden amounts: the written values and the touch badge hide; the
     *  bars stay (§8.0 المخفية). */
    hidden?: boolean;
    /** خ92 (قرار المالك 2027-01-02): the series counts things, not money —
     *  the touch badge (and the below-zero written value) write the number
     *  WITHOUT «د» (مشاهدات الإعلان). A state flag, not a design value
     *  (23.18's `count`). */
    count?: boolean;
    /** React 19 ref-as-prop on the chart's root. */
    ref?: Ref<HTMLDivElement>;
}
