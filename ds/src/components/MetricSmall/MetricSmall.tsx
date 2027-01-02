/**
 * MetricSmall — the Metric anatomy at number-lg 28/36 (BRIEF 9.3).
 *
 * Used inside FundCard, DebtSummary («لك»/«عليك») and AskComputedResult.
 * Everything else matches Metric: label 14/20/500, unit body-strong on
 * the baseline, diff with arrow and word in the state color, one source
 * line, skeleton when loading (the small 120×24 shape), «—» in the
 * value's own typography.
 *
 * MICRO-ADMIN (31/12/2026): `onPress`, `compare` and `onRetry`. Without
 * them the markup is the one it was, node for node.
 */
import { RowCaretIcon } from '../../icons';
import { t } from '../../i18n/ar';
import { useAmountVisibility } from '../../lib/amount-visibility';
import { formatCount } from '../../lib/format-money';
import { usePress } from '../../lib/use-press';
import type { MetricSmallCompare, MetricSmallProps } from './MetricSmall.types';
import { Metric } from '../Metric/index';
import { Money } from '../Money/index';
import './MetricSmall.css';

export function MetricSmall({ size: _size, onPress, disabled = false, compare, onRetry, ...props }: MetricSmallProps) {
  const act = onRetry ?? onPress;
  const { isPressed, pressProps } = usePress({ onPress: () => act?.(), disabled: disabled || !act });

  /* أ15: the root marker rides Metric's root through its rest-forwarding —
     the wrapper's own name wins over Metric's default (the gates can
     target a metric-small root directly). */
  const metric = (
    <Metric
      data-ds-check="metric-small"
      {...props}
      value={onRetry ? undefined : props.value}
      trailing={onRetry ? undefined : props.trailing}
      debt={act ? undefined : props.debt}
      size="sm"
      className={['mds-metric-small', props.className].filter(Boolean).join(' ')}
    />
  );
  if (!act && !compare) return metric;

  const body = (
    <>
      {metric}
      {onRetry ? (
        <span className="mds-metric-small-failed mds-type-caption">
          {t('metricSmall.failed')} <span className="mds-metric-small-retry">{t('errorState.retry')}</span>
        </span>
      ) : compare ? (
        <Compare {...compare} loading={props.loading} />
      ) : null}
    </>
  );
  if (!act) return <div className="mds-metric-small-group">{body}</div>;
  return (
    <button
      type="button"
      className={isPressed ? 'mds-metric-small-press mds-metric-small-press--pressed' : 'mds-metric-small-press'}
      disabled={disabled}
      {...pressProps}
    >
      {body}
      {onRetry ? null : <RowCaretIcon size={20} className="mds-metric-small-caret" />}
    </button>
  );
}

const toNumber = (value: MetricSmallCompare['value']) =>
  value === null || value === undefined || value === '' || !Number.isFinite(Number(value)) ? undefined : Number(value);

function Compare({ label, value, previousLabel, previous, variant = 'count', better, loading = false }: MetricSmallCompare & { loading?: boolean }) {
  const { hidden } = useAmountVisibility();
  const now = toNumber(value);
  const before = toNumber(previous);
  const top = Math.max(now ?? 0, before ?? 0);
  const show = (n: number | undefined, raw: MetricSmallCompare['value']) =>
    variant === 'money' ? <Money value={n === undefined ? null : raw} size="md" /> : <bdi dir="ltr">{n === undefined ? '—' : formatCount(n)}</bdi>;
  const row = (words: string, n: number | undefined, raw: MetricSmallCompare['value'], side: 'now' | 'before') => (
    <span className={`mds-metric-small-period mds-metric-small-period--${side}`}>
      <span className="mds-metric-small-period-label mds-type-caption">{words}</span>
      <span className="mds-metric-small-period-value mds-type-label-strong">{loading ? <span className="mds-metric-small-wait" /> : show(n, raw)}</span>
      <span className="mds-metric-small-track" aria-hidden="true">
        {loading || n === undefined || top === 0 ? null : <span className="mds-metric-small-bar" style={{ inlineSize: `${(Math.max(n, 0) / top) * 100}%` }} />}
      </span>
    </span>
  );
  const change = now === undefined || before === undefined ? undefined : now - before;
  const tone = change === undefined || change === 0 || !better ? 'neutral' : (change > 0) === (better === 'more') ? 'good' : 'bad';
  return (
    <span className="mds-metric-small-compare">
      {row(label, now, value, 'now')}
      {row(previousLabel, before, previous, 'before')}
      {loading || (hidden && variant === 'money') ? null : (
        <span className={`mds-metric-small-change mds-metric-small-change--${tone} mds-type-caption-strong`}>
          {change === undefined ? (
            t('metricSmall.unknown')
          ) : change === 0 ? (
            t('metricSmall.same')
          ) : (
            <>
              {t(change > 0 ? 'metricSmall.more' : 'metricSmall.less')}
              {variant === 'money' ? <Money value={Math.abs(change).toFixed(3)} size="md" /> : <bdi dir="ltr">{formatCount(Math.abs(change))}</bdi>}
            </>
          )}
        </span>
      )}
    </span>
  );
}
