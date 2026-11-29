/**
 * ChartCard.types.ts — props of the shared chart shell (BATCH2-SPECS
 * §8.0): every chart rides inside it.
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
export interface ChartCardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
    /** The summary sentence (`title-card`, two lines max) — the chart's
     *  name for the screen reader too (§8.0: the chart is role="img"
     *  named by its summary). */
    label: string;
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
