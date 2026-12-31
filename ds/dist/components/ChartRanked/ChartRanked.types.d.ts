import type { MoneyDirection } from '../../lib/format-money';
/**
 * ChartRanked.types.ts — props of the ranked horizontal bars
 * (BATCH2-SPECS §8.3 + MANAGE 3.12 item 2).
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
export interface ChartRankedItem {
    /** The item's name — full, never clipped (ق1 of 8.3). */
    readonly label: string;
    /** The bar's value; the bar's length is its share of the top. */
    readonly value: number;
    /** The value's money meaning (القرار 85 §2.4: الأكثر مبيعاً والأكثر
     *  ربحاً أخضر) — colors the WRITTEN value alone through Money; the
     *  bars keep the identity colors (§2.7: الحصص ألوان الهوية). */
    readonly direction?: MoneyDirection;
    /** MANAGE 3.12 item 2: the optional second line (like «0.900 د للوحدة»). */
    readonly caption?: string;
}
export interface ChartRankedProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
    /** ROUND-FIX B5 (R4/2): the chart's title — the answer the chart
     *  gives — as the head line ABOVE the chart (lib/chart-kit's
     *  ChartTitle). It wraps on as many lines as it needs; it is never
     *  clamped. A string is isolated (its digits) and read before the
     *  chart's own words. */
    label?: ReactNode;
    /** The ranked items, descending — five at most from the app (8.3:
     *  «5 عناصر كحد أقصى، والباقي «الكل»» — more than five renders five
     *  plus the «الكل» action). */
    items: readonly ChartRankedItem[];
    /** Hidden amounts: the written values hide; the bars stay. */
    hidden?: boolean;
    /** The «الكل» press (the rest beyond five). */
    onPress?: () => void;
    /** React 19 ref-as-prop on the chart's root. */
    ref?: Ref<HTMLDivElement>;
}
