/**
 * ChartCard.types.ts — props of the shared chart shell (BATCH2-SPECS
 * §8.0): every chart rides inside it.
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
export interface ChartCardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
    /** The summary sentence (`title-card`, two lines max) — a string, or a
     *  node when the sentence carries an amount: و-2 item 8 allows an
     *  amount inside a sentence exactly when it rides Money, so «مبيعات
     *  الأسبوع: <Money value="1,400" />، أعلى يوم الخميس» is the compliant
     *  form. A NODE label with an Ask trigger needs `caption` (the string
     *  fallback for the AskAboutThis name). */
    label: string | ReactNode;
    /** The chart body — one of the chart components (8.1–8.7). */
    children?: ReactNode;
    /** idle | loading (the skeleton of size.chart-height) | empty («لا
     *  بيانات لهذه الفترة.», no chart). */
    state?: 'idle' | 'loading' | 'empty';
    /** The ask-about-this press — the metric's name rides `caption`. */
    onPress?: () => void;
    /** The metric's name for the AskAboutThis trigger (§7.10). */
    caption?: string;
    /** React 19 ref-as-prop on the root element. */
    ref?: Ref<HTMLDivElement>;
}
