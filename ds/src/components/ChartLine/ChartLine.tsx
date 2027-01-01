/**
 * ChartLine — the change-over-time line (BATCH2-SPECS §8.4).
 *
 * - TWELVE points or more ONLY (ق1: fewer never renders — the app
 *  switches to bars; null with 11).
 * - The line at border.signal-line width in chart-series with the area
 *   fill beneath at quality.chart-area-opacity; the LAST point a
 *   size.dot-signal dot in chart-highlight.
 * - The x labels: four at most, from the latest backwards.
 * - 4-dashboard §3 (ROUND-FIX د1): time runs LEFT to RIGHT — the OLDEST
 *   point at the left edge, the NEWEST (the endpoint dot) at the right.
 *   The old mirror («من الأحدث (يسار) للخلف») is gone.
 * - The touch scrub (23.13): a drag highlights the nearest point with
 *   the value badge; the release restores.
 * - The geometry mirrors the sparkline's approach (a viewBox space
 *   mapped from the values — never a displayed number).
 * - Screen reader: role="img" named by the app's summary (§8.0).
 */
import { useRef, useState } from 'react';
import { t } from '../../i18n/ar';
import { IsolatedText } from '../../lib/isolate';
import { tokens } from '../../tokens/tokens';
import { Money } from '../Money/index';
import type { ChartLinePoint, ChartLineProps } from './ChartLine.types';
import './ChartLine.css';
import { useChartHidden } from '../../lib/chart-kit/index';

const W = 320;
const H = 160;
const DOT_R = tokens.size['dot-signal'] / 2;
const STROKE = tokens.border['signal-line'];
const PAD = DOT_R + STROKE;

export function ChartLine({
  items,
  hidden: hiddenProp,
  className,
  id,
  style,
  ref,
  ...rest
}: ChartLineProps) {
  const hidden = useChartHidden(hiddenProp);
  const plot = useRef<HTMLDivElement>(null);
  const [scrub, setScrub] = useState<number | null>(null);

  // ق1: fewer than 12 points — never a line (the app draws bars).
  if (items.length < 12) return null;

  const values = items.map((d: ChartLinePoint) => d.value);
  const n = items.length;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = Math.max(max - min, 1);
  // 4-dashboard §3 (د1): the oldest point at the left edge, the newest at
  // the right — x grows with the index (time runs left to right).
  const x = (i: number) => PAD + (i / (n - 1)) * (W - 2 * PAD);
  const y = (v: number) => PAD + (1 - (v - min) / span) * (H - 2 * PAD);
  const points = items.map((d, i) => `${x(i).toFixed(2)},${y(d.value).toFixed(2)}`).join(' ');
  const area = `M ${x(n - 1).toFixed(2)},${(H - PAD).toFixed(2)} L ${items
    .map((d, i) => `${x(i).toFixed(2)},${y(d.value).toFixed(2)}`)
    .join(' L ')} L ${x(0).toFixed(2)},${(H - PAD).toFixed(2)} Z`;

  // Four labels at most, from the latest backwards.
  // Four labels at most (§8.4), from the latest. With the edge labels now
  // flush INSIDE the plot (VISUAL-REVIEW-B item 4) the outer pair of the
  // four-label scheme collides on long series (12 months: 4px glyph
  // overlap measured) — 8.0's own tight-axis fallback, stepped: three
  // labels (last, middle, first) once the series runs long, four while
  // the series stays short.
  const mid = Math.round((n - 1) / 2);
  const labelIdx = (n > 7
    ? [n - 1, mid, 0]
    : [n - 1, n - 1 - Math.round((n - 1) / 3), n - 1 - Math.round((2 * (n - 1)) / 3), 0])
    .filter((v) => v >= 0 && v < n)
    .filter((v, i, a) => a.indexOf(v) === i);

  const scrubFrom = (clientX: number) => {
    const el = plot.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    // The finger's place from the LEFT edge is the point's place (د1).
    const ratio = (clientX - r.left) / r.width;
    const idx = Math.min(n - 1, Math.max(0, Math.round(ratio * (n - 1))));
    setScrub(idx);
  };

  const srName = [items[n - 1].label, String(items[n - 1].value), '…', items[0].label, String(items[0].value)]
    .join(t('manage.arrowSr'));

  return (
    <div
      ref={ref}
      id={id}
      style={style}
      className={['mds-chart-line', className].filter(Boolean).join(' ')}
      role="img"
      aria-label={srName}
      data-ds-check="chart-line"
      {...rest}
    >
      <div
        ref={plot}
        className="mds-chart-line-plot"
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
        <svg viewBox={`0 0 ${W} ${H}`} className="mds-chart-line-svg" preserveAspectRatio="none">
          <path className="mds-chart-line-area" d={area} />
          <polyline className="mds-chart-line-stroke" points={points} />
          <circle className="mds-chart-line-dot" cx={x(n - 1)} cy={y(values[n - 1])} r={DOT_R} />
          {scrub !== null ? (
            <circle className="mds-chart-line-scrub-dot" cx={x(scrub)} cy={y(values[scrub])} r={DOT_R} />
          ) : null}
        </svg>
        {scrub !== null && !hidden ? (
          /* The svg's x is a distance from the LEFT edge; on the RTL page
             inset-inline-start counts from the right, so the badge is placed
             by the complement (the translate centres it on the point). */
          <span className="mds-chart-line-badge" style={{ insetInlineStart: `${(1 - x(scrub) / W) * 100}%` }}>
            <Money value={values[scrub]} size="md" />
          </span>
        ) : null}
        <span className="mds-chart-line-labels">
          {labelIdx.map((i) => (
            <span
              key={i}
              className={[
                'mds-chart-line-label',
                'mds-type-caption',
                i === 0 ? 'mds-chart-line-label--start' : '',
                i === n - 1 ? 'mds-chart-line-label--end' : '',
              ].filter(Boolean).join(' ')}
              style={
                /* د1: the oldest (i = 0) hugs the LEFT edge, the newest the
                   right; a middle label centres on its point (placed from
                   the right by the complement of the svg's x). */
                i === 0
                  ? { insetInlineEnd: '0' }
                  : i === n - 1
                    ? { insetInlineStart: '0', insetInlineEnd: 'auto' }
                    : { insetInlineStart: `${(1 - x(i) / W) * 100}%` }
              }
            >
              {/* R3 (check 21): the axis month/year («12/2026») isolated. */}
              {IsolatedText({ text: items[i].label })}
            </span>
          ))}
        </span>
      </div>
    </div>
  );
}
