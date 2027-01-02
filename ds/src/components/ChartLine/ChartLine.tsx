/**
 * ChartLine — the change-over-time line (BATCH2-SPECS §8.4).
 *
 * - TWELVE points or more ONLY (ق1: fewer never renders — the app
 *  switches to bars; null with 11).
 * - The line at border.signal-line width in chart-series with the area
 *   fill beneath at quality.chart-area-opacity; the LAST point a
 *   size.dot-signal dot in chart-highlight. MICRO-ADMIN-C: the svg
 *   stretches with the width, so the dots are drawn OVER it at their own
 *   size — a circle on every screen.
 * - MICRO-ADMIN-C: an unknown value (`null`) breaks the line and its fill;
 *   the last dot sits on the last KNOWN point.
 * - The x labels: four at most, from the latest backwards, on their own
 *   line under the plot (MICRO-ADMIN-C). The middle ones leave when the
 *   dates do not fit beside each other; on a large font the two ends take
 *   two lines. A date is never cut.
 * - 4-dashboard §3 (ROUND-FIX د1): time runs LEFT to RIGHT — the OLDEST
 *   point at the left edge, the NEWEST (the endpoint dot) at the right.
 *   The old mirror («من الأحدث (يسار) للخلف») is gone.
 * - The touch scrub (23.13): a drag highlights the nearest point with
 *   the value badge; the release restores. خ92 (قرار المالك 2027-01-02):
 *   مع `count` القيم أعداد لا مبالغ — الشارة تكتب الرقم بلا «د» —
 *   والشارة لا تخرج من الرسم عند أول تاريخ وآخره.
 * - The geometry mirrors the sparkline's approach (a viewBox space
 *   mapped from the values — never a displayed number).
 * - Screen reader: role="img" named by the app's summary (§8.0).
 */
import { useLayoutEffect, useRef, useState } from 'react';
import { t } from '../../i18n/ar';
import { MISSING_LABEL, keepInside } from '../../lib/chart-kit';
import { IsolatedText } from '../../lib/isolate';
import { tokens } from '../../tokens/tokens';
import { Money } from '../Money/index';
import type { ChartLinePoint, ChartLineProps } from './ChartLine.types';
import './ChartLine.css';

const W = 320;
const H = 160;
const DOT_R = tokens.size['dot-signal'] / 2;
const STROKE = tokens.border['signal-line'];
const PAD = DOT_R + STROKE;

/** النقاط المعروفة المتجاورة: كل مجموعة خط وحده وتلوين وحده. */
function knownRuns(values: readonly (number | null)[]): { i: number; v: number }[][] {
  const runs: { i: number; v: number }[][] = [];
  let run: { i: number; v: number }[] = [];
  values.forEach((v, i) => {
    if (v === null) {
      run = [];
      return;
    }
    if (run.length === 0) runs.push(run);
    run.push({ i, v });
  });
  return runs;
}

export function ChartLine({
  items,
  hidden = false,
  count = false,
  className,
  id,
  style,
  ref,
  ...rest
}: ChartLineProps) {
  const plot = useRef<HTMLDivElement>(null);
  const badge = useRef<HTMLSpanElement>(null);
  const [scrub, setScrub] = useState<number | null>(null);

  /* MICRO-ADMIN-C: هل تتسع التواريخ في سطر واحد؟ `all` كلها، و`ends`
     الطرفان وحدهما، و`stacked` الطرفان على سطرين. المقيس عرض النص نفسه،
     والمخفي يبقى في مكانه فيُقاس. */
  const dates = useRef<HTMLSpanElement>(null);
  const [fit, setFit] = useState<'all' | 'ends' | 'stacked'>('all');
  useLayoutEffect(() => {
    const box = dates.current;
    if (!box) return undefined;
    const check = () => {
      const all = Array.from(box.children) as HTMLElement[];
      const room = box.clientWidth;
      const gap = parseFloat(getComputedStyle(box).columnGap) || 0;
      const total = (list: HTMLElement[]) => list.reduce((w, el) => w + el.offsetWidth, gap * (list.length - 1));
      const ends = all.filter((el) => el.matches('.mds-chart-line-label--start, .mds-chart-line-label--end'));
      setFit(total(all) <= room ? 'all' : total(ends) <= room ? 'ends' : 'stacked');
    };
    check();
    if (typeof ResizeObserver === 'undefined') return undefined; // jsdom
    /* عرض الرسم يتغير مع الشاشة، وعرض النص مع حجم الخط ووصوله. */
    const watch = new ResizeObserver(check);
    watch.observe(box);
    for (const el of Array.from(box.children)) watch.observe(el);
    return () => watch.disconnect();
  }, [items]);

  // ق1: fewer than 12 points — never a line (the app draws bars).
  if (items.length < 12) return null;
  const values = items.map((d: ChartLinePoint) => d.value);
  const n = items.length;
  const runs = knownRuns(values);
  const known = runs.flat();
  const last = known[known.length - 1];
  const min = known.length ? Math.min(...known.map((p) => p.v)) : 0;
  const max = known.length ? Math.max(...known.map((p) => p.v)) : 0;
  const span = Math.max(max - min, 1);
  // 4-dashboard §3 (د1): the oldest point at the left edge, the newest at
  // the right — x grows with the index (time runs left to right).
  const x = (i: number) => PAD + (i / (n - 1)) * (W - 2 * PAD);
  const y = (v: number) => PAD + (1 - (v - min) / span) * (H - 2 * PAD);
  const at = (p: { i: number; v: number }) => `${x(p.i).toFixed(2)},${y(p.v).toFixed(2)}`;
  const floor = (H - PAD).toFixed(2);
  // نقطة معروفة وحدها بين مجهولين: خط بلا طول، يُرسم نقطة بسمك الخط.
  const line = (run: { i: number; v: number }[]) => (run.length === 1 ? [run[0], run[0]] : run).map(at).join(' ');
  // التلوين ينزل من أول نقطة في الخط ويعود إلى آخرها، فيتبعه تماماً. كان
  // يبدأ من الطرف الآخر، فيقطع الرسم مائلاً.
  const fill = (run: { i: number; v: number }[]) =>
    `M ${x(run[0].i).toFixed(2)},${floor} L ${run.map(at).join(' L ')} L ${x(run[run.length - 1].i).toFixed(2)},${floor} Z`;
  /* مكان النقطة من الرسم بالنسبة، وحجمها من رمزها. x من اليسار،
     وinset-inline-start في صفحة RTL من اليمين. */
  const dotAt = (p: { i: number; v: number }) => ({
    insetInlineStart: `${(1 - x(p.i) / W) * 100}%`,
    insetBlockStart: `${(y(p.v) / H) * 100}%`,
  });
  const touched = scrub === null ? undefined : known.find((p) => p.i === scrub);

  /* خ92: الشارة تُقاس بعد كل ظهور أو انتقال وتُزاح حتى تدخل كاملة في
     الرسم — عند أول تاريخ كانت نصفها خارج الشاشة. */
  useLayoutEffect(() => {
    const el = badge.current;
    const box = plot.current;
    if (!el || !box || scrub === null || hidden) return;
    keepInside(el, box);
  }, [scrub, hidden, items, count]);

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

  /* المبالغ مخفية: التواريخ وحدها، كما في ChartBars (خ5). */
  const spoken = (d: ChartLinePoint) => (hidden ? [d.label] : [d.label, d.value === null ? MISSING_LABEL : String(d.value)]);
  const srName = [...spoken(items[n - 1]), '…', ...spoken(items[0])].join(t('manage.arrowSr'));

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
          {runs.map((run) => (run.length > 1 ? <path key={run[0].i} className="mds-chart-line-area" d={fill(run)} /> : null))}
          {runs.map((run) => <polyline key={run[0].i} className="mds-chart-line-stroke" points={line(run)} />)}
        </svg>
        {last ? <span className="mds-chart-line-dot" style={dotAt(last)} /> : null}
        {touched ? <span className="mds-chart-line-dot mds-chart-line-scrub-dot" style={dotAt(touched)} /> : null}
        {scrub !== null && !hidden ? (
          /* The svg's x is a distance from the LEFT edge; on the RTL page
             inset-inline-start counts from the right, so the badge is placed
             by the complement (the translate centres it on the point). */
          <span ref={badge} className="mds-chart-line-badge" style={{ insetInlineStart: `${(1 - x(scrub) / W) * 100}%` }}>
            {values[scrub] === null ? '—' : (
              /* خ92: مع `count` الرقم عدد لا مبلغ — يُكتب بلا «د»
                 (Money whole بلا وحدة). */
              count
                ? <Money value={values[scrub]} size="md" whole unit="none" />
                : <Money value={values[scrub]} size="md" />
            )}
          </span>
        ) : null}
      </div>
      <span ref={dates} className={['mds-chart-line-labels', fit === 'all' ? '' : `mds-chart-line-labels--${fit}`].filter(Boolean).join(' ')}>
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
  );
}
