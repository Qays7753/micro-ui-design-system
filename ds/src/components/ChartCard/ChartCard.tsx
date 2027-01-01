/**
 * ChartCard — the shared shell of every chart (BATCH2-SPECS §8.0).
 *
 * - A Surface with layout.surface-padding-phone; the header from the
 *   top: the summary sentence (title-card, two lines max) with
 *   AskAboutThis at its line's end.
 * - The «جدول» toggle (IconButton table→chart, §8.0) needs DataTable —
 *   a phase-4 piece not on this branch: «يُكمَّل بعد الدمج» (REPORT-B).
 * - Then 16 (space), then the chart.
 * - Loading: the skeleton rectangle at size.chart-height. Empty: «لا
 *   بيانات لهذه الفترة.» with NO chart. Under two points the CALLER
 *   renders MetricSmall instead (the card hosts it like any body).
 * - Screen reader: the chart body rides role="img" named by the
 *   summary (each chart component owns its img role — the card's
 *   summary is the source); the visually-hidden alternative table is
 *   part of the deferred table view.
 */
import { t } from '../../i18n/ar';
import { IsolatedText } from '../../lib/isolate';
import { AskAboutThis } from '../AskAboutThis/index';
import { Skeleton } from '../Skeleton/index';
import { Surface } from '../Surface/index';
import type { ChartCardProps } from './ChartCard.types';
import './ChartCard.css';

export function ChartCard({
  label,
  total,
  change,
  tone = 'up',
  note,
  children,
  state = 'idle',
  onPress,
  caption,
  className,
  id,
  style,
  ref,
  ...rest
}: ChartCardProps) {
  return (
    <Surface
      ref={ref}
      id={id}
      style={style}
      className={['mds-chart-card', total !== undefined || change !== undefined ? 'mds-chart-card--headline' : '', className]
        .filter(Boolean)
        .join(' ')}
      data-ds-check="chart-card"
      {...rest}
    >
      <span className={['mds-chart-card-head', total !== undefined || change !== undefined ? 'mds-chart-card-head--headline' : '']
        .filter(Boolean)
        .join(' ')}>
        {/* R3 (check 21): a string summary's date digits («بيانات
            25/11 غير مكتملة») isolated; a node label owns its spans. */}
        <span className="mds-chart-card-start">
          <span className="mds-chart-card-summary mds-type-title-card">
            {typeof label === 'string' ? IsolatedText({ text: label }) : label}
          </span>
          {total !== undefined ? <span className="mds-chart-card-total">{total}</span> : null}
        </span>
        {/* 4.4: the difference and its line at the head's other end, centred
            against the title-and-number column (D01). */}
        {change !== undefined || note !== undefined ? (
          <span className="mds-chart-card-end">
            {change !== undefined ? (
              <span className={['mds-chart-card-change', tone === 'down' ? 'mds-chart-card-change--down' : ''].filter(Boolean).join(' ')}>
                {change}
              </span>
            ) : null}
            {note !== undefined ? <span className="mds-chart-card-note">{note}</span> : null}
          </span>
        ) : null}
        {onPress ? (
          <AskAboutThis label={caption ?? (typeof label === 'string' ? label : '')} onPress={onPress} />
        ) : null}
      </span>
      <span className="mds-chart-card-body">
        {state === 'loading' ? (
          <span className="mds-chart-card-skeleton">
            <Skeleton variant="body" />
          </span>
        ) : state === 'empty' ? (
          <span className="mds-chart-card-empty mds-type-body">{t('chart.empty')}</span>
        ) : (
          children
        )}
      </span>
    </Surface>
  );
}
