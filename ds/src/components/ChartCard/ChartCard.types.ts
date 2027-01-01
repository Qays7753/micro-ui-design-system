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
  /** لوحة المؤشرات 2.0 §4.4 (ROUND-FIX د4): the card's headline number under
   *  the title (number-lg 28/36 — the host passes `<Money size="lg" />`), and
   *  the period's difference at the head's other end with its line under it
   *  (`change` 13/20/600 — e.g. `<DeltaUpIcon size={14} />12%` in the money-in
   *  color — and `note` 13/20 secondary, e.g. «117 د في اليوم»). The two
   *  columns centre against each other (D01). */
  total?: ReactNode;
  change?: ReactNode;
  /** The difference's meaning: `up` (default) paints the money-in green,
   *  `down` the below-zero red. */
  tone?: 'up' | 'down';
  note?: ReactNode;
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
