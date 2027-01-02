/**
 * MetricSmall.types.ts — props (BRIEF 9.3: «نفس التشريح بقيمة
 * number-lg»).
 *
 * The Metric anatomy with the value at number-lg 28/36 — used inside
 * FundCard, DebtSummary pairs and AskComputedResult. Same owner
 * decisions: «—» in the value typography, ONE caption line max, no
 * invented diff.
 */
import type { MoneyInput } from '../../lib/format-money';
import type { MetricProps } from '../Metric/index';
/** MICRO-ADMIN: one period against the one before it. */
export interface MetricSmallCompare {
    /** This period's words and number («آخر 7 أيام»، 34). `null` = unknown. */
    label: string;
    value: MoneyInput;
    /** The period before it, of the SAME length («السبعة قبلها»، 26). */
    previousLabel: string;
    previous: MoneyInput;
    /** `money` draws the two numbers as amounts. Default `count`. */
    variant?: 'count' | 'money';
    /** Which way is good news. The colour follows it; without it the change
     *  stays neutral, because more is not always better. */
    better?: 'more' | 'less';
}
export interface MetricSmallProps extends MetricProps {
    /** MICRO-ADMIN: the number opens the list it was counted from. The metric
     *  becomes its own card and one button, so it never sits inside a Surface,
     *  and `debt` (the source link) is not drawn: the card IS the link. */
    onPress?: () => void;
    /** With `onPress`: nothing to open now. */
    disabled?: boolean;
    /** MICRO-ADMIN: two periods under the value, their bars on one scale. */
    compare?: MetricSmallCompare;
    /** MICRO-ADMIN: the number did not load. «—», the words, and a retry that
     *  takes the place of `onPress`. */
    onRetry?: () => void;
}
