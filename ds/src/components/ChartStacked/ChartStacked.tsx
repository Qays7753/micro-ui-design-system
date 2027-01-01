/**
 * ChartStacked — the parts-of-a-whole single bar (BATCH2-SPECS §8.5).
 *
 * - ONE bar, 24 high, r-sm; the parts from the start in descending
 *  order with 4-wide surface-colored gaps; the colors by rank: the
 *  first brand-anchor, the second chart-series, the third
 *  border-field, the fourth («غير ذلك») track. Four parts at most
 *  (ق1 — more never renders past the fourth).
 * - The legend under it: a row per part — the 12 swatch (r-2xs) in
 *  its color, the name `label`, the value + the percent at the end
 *  (amount-row).
 * - Screen reader: role="img" named by the app's summary (§8.0); the
 *  legend rows stay readable text.
 */
import { t } from '../../i18n/ar';
import { IsolatedText } from '../../lib/isolate';
import { Money } from '../Money/index';
import type { ChartStackedPart, ChartStackedProps } from './ChartStacked.types';
import { ChartTitle, useChartHidden } from '../../lib/chart-kit';
import './ChartStacked.css';

const MAX_PARTS = 4;

export function ChartStacked({
  label,
  items,
  hidden: hiddenProp,
  className,
  id,
  style,
  ref,
  ...rest
}: ChartStackedProps) {
  const hidden = useChartHidden(hiddenProp);
  const parts = items.slice(0, MAX_PARTS);
  const total = Math.max(parts.reduce((s, d: ChartStackedPart) => s + d.value, 0), 1);

  const srName = parts
    .map((d) => `${d.label} ${d.percent}%`)
    .join(t('manage.arrowSr'));

  const title = label === undefined || label === null ? null : <ChartTitle label={label} />;
  const titleWords = typeof label === 'string' ? `${label}. ` : '';
  return (
    <>
    {title}
    <div
      ref={ref}
      id={id}
      style={style}
      className={['mds-chart-stacked', className].filter(Boolean).join(' ')}
      role="img"
      aria-label={titleWords + srName}
      data-ds-check="chart-stacked"
      {...rest}
    >
      <span className="mds-chart-stacked-bar">
        {parts.map((d, i) => (
          <span
            key={d.label}
            className={['mds-chart-stacked-part', `mds-chart-stacked-part--${i + 1}`]
              .filter(Boolean)
              .join(' ')}
            style={{ inlineSize: `${((d.value / total) * 100).toFixed(2)}%` }}
          />
        ))}
      </span>
      <span className="mds-chart-stacked-legend">
        {parts.map((d) => (
          <span key={d.label} className="mds-chart-stacked-row">
            <span
              className={['mds-chart-stacked-swatch', `mds-chart-stacked-swatch--${parts.indexOf(d) + 1}`]
                .filter(Boolean)
                .join(' ')}
              aria-hidden="true"
            />
            {/* R3 (check 21): a dated row name rides the isolation. */}
          <span className="mds-chart-stacked-name mds-type-label">{IsolatedText({ text: d.label })}</span>
            {hidden ? null : (
              <span className="mds-chart-stacked-value mds-type-amount-row">
                <Money value={d.value} /> · {d.percent}%
              </span>
            )}
          </span>
        ))}
      </span>
    </div>
    </>
  );
}
