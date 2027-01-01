/**
 * ChartCompare — the two-period comparison (BATCH2-SPECS §8.7).
 *
 * - The legend FIRST (two rows above the chart: «هذا الأسبوع» /
 *  «الأسبوع الماضي»), then the double bars per slot: the current
 *  chart-series (the LATEST slot chart-highlight), the previous in
 *  track with the hairline border-field border.
 * - ق1: both periods share the slot count BY STRUCTURE (each item IS a
 *  pair) — an odd slot cannot exist.
 * - The touch scrub (23.13) like the bars: the drag highlights the
 *  slot with the value badge; the release restores.
 * - Screen reader: role="img" named by the app's summary (§8.0).
 */
import { useRef, useState } from 'react';
import { t } from '../../i18n/ar';
import { Money } from '../Money/index';
import type { ChartCompareItem, ChartCompareProps } from './ChartCompare.types';
import './ChartCompare.css';
import { useChartHidden } from '../../lib/chart-kit/index';

export function ChartCompare({
  items,
  hidden: hiddenProp,
  className,
  id,
  style,
  ref,
  ...rest
}: ChartCompareProps) {
  const hidden = useChartHidden(hiddenProp);
  const plot = useRef<HTMLDivElement>(null);
  const [scrub, setScrub] = useState<number | null>(null);

  const values = items.flatMap((d: ChartCompareItem) => [d.value, d.previous]);
  const max = Math.max(...values, 1);
  const latest = items.length - 1;

  const scrubFrom = (clientX: number) => {
    const el = plot.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const ratio = (clientX - r.left) / r.width;
    const idx = Math.min(items.length - 1, Math.max(0, Math.floor(ratio * items.length)));
    setScrub(idx);
  };

  const srName = items
    .map((d) => t('manage.compareSlot', {
      label: d.label, current: t('chart.thisWeek'), value: String(d.value),
      previous: t('chart.lastWeek'), prev: String(d.previous),
    }))
    .join(t('manage.arrowSr'));

  return (
    <div
      ref={ref}
      id={id}
      style={style}
      className={['mds-chart-compare', className].filter(Boolean).join(' ')}
      role="img"
      aria-label={srName}
      data-ds-check="chart-compare"
      {...rest}
    >
      <span className="mds-chart-compare-legend">
        <span className="mds-chart-compare-legend-row">
          <span className="mds-chart-compare-swatch mds-chart-compare-swatch--current" aria-hidden="true" />
          <span className="mds-chart-compare-legend-text mds-type-caption">{t('chart.thisWeek')}</span>
        </span>
        <span className="mds-chart-compare-legend-row">
          <span className="mds-chart-compare-swatch mds-chart-compare-swatch--previous" aria-hidden="true" />
          <span className="mds-chart-compare-legend-text mds-type-caption">{t('chart.lastWeek')}</span>
        </span>
      </span>
      <div
        ref={plot}
        className="mds-chart-compare-plot"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture?.(e.pointerId);
          scrubFrom(e.clientX);
        }}
        onPointerMove={(e) => {
          if (scrub !== null) scrubFrom(e.clientX);
        }}
        onPointerUp={() => setScrub(null)}
        onPointerCancel={() => setScrub(null)}
      >
        {items.map((d, i) => (
          <span key={d.label} className="mds-chart-compare-slot">
            <span className="mds-chart-compare-pair">
              <span
                className={[
                  'mds-chart-compare-bar',
                  'mds-chart-compare-bar--current',
                  i === latest ? 'mds-chart-compare-bar--latest' : '',
                  scrub === i ? 'mds-chart-compare-bar--scrub' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                style={{ transform: `scaleY(${(d.value / max).toFixed(3)})` }}
              />
              <span
                className="mds-chart-compare-bar mds-chart-compare-bar--previous"
                style={{ transform: `scaleY(${(d.previous / max).toFixed(3)})` }}
              />
            </span>
            {scrub === i && !hidden ? (
              <span className="mds-chart-compare-badge">
                <Money value={d.value} size="md" />
              </span>
            ) : null}
            <span className="mds-chart-compare-label">
              <span className="mds-chart-compare-label-text mds-type-caption">{d.label}</span>
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
