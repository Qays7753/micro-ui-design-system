/**
 * ChartRanked — the ranked horizontal bars (BATCH2-SPECS §8.3 +
 * MANAGE 3.12 item 2).
 *
 * - Per item: the name `label` in full on the line above the bar
 *  (never clipped, ق1 — the line grows), the value `amount-row` at the
 *  SAME line's end; the optional second caption line (3.12); then the
 *  8-high r-full bar from the start, its length the share of the top
 *  (flex geometry, never a displayed number).
 * - The FIRST in the order brand-anchor, the rest chart-series; 12
 *  between items; five at most — more renders five + «الكل».
 * - Screen reader: the rows read as the list; the chart rides
 *  role="img" named by the app's summary sentence (§8.0).
 */
import { t } from '../../i18n/ar';
import { IsolatedText } from '../../lib/isolate';
import { Money } from '../Money/index';
import type { ChartRankedItem, ChartRankedProps } from './ChartRanked.types';
import { ChartTitle, useChartHidden } from '../../lib/chart-kit';
import './ChartRanked.css';

const MAX_ITEMS = 5;

export function ChartRanked({
  label,
  items,
  hidden: hiddenProp,
  onPress,
  className,
  id,
  style,
  ref,
  ...rest
}: ChartRankedProps) {
  const hidden = useChartHidden(hiddenProp);
  const shown = items.slice(0, MAX_ITEMS);
  const restCount = items.length - shown.length;
  const top = Math.max(...items.map((d: ChartRankedItem) => d.value), 1);

  /* خ5 (لوحة §3.8): مع إخفاء المبالغ لا يبقى أي رقم في اسم قارئ
     الشاشة — الأسماء وحدها (والأشرطة بأطوالها لا تُخفى). */
  const srName = items
    .map((d) => [d.label, hidden ? '' : String(d.value)].filter(Boolean).join(t('sr.listSeparator')))
    .join(t('sr.listSeparator'));

  const title = label === undefined || label === null ? null : <ChartTitle label={label} />;
  const titleWords = typeof label === 'string' ? `${label}. ` : '';
  return (
    <>
    {title}
    <div
      ref={ref}
      id={id}
      style={style}
      className={['mds-chart-ranked', className].filter(Boolean).join(' ')}
      role="img"
      aria-label={titleWords + srName}
      data-ds-check="chart-ranked"
      {...rest}
    >
      {shown.map((d, i) => (
        <span key={d.label} className="mds-chart-ranked-item">
          <span className="mds-chart-ranked-line">
            {/* R3 (check 21): a dated axis name rides the isolation. */}
            <span className="mds-chart-ranked-name mds-type-label">{IsolatedText({ text: d.label })}</span>
            {hidden ? null : (
              <span className="mds-chart-ranked-value mds-type-amount-row">
                <Money value={d.value} direction={d.direction} />
              </span>
            )}
          </span>
          {d.caption ? (
            <span className="mds-chart-ranked-caption mds-type-caption">{d.caption}</span>
          ) : null}
          <span
            className={[
              'mds-chart-ranked-bar',
              i === 0 ? 'mds-chart-ranked-bar--first' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            style={{ inlineSize: `${Math.max((d.value / top) * 100, 2).toFixed(2)}%` }}
          />
        </span>
      ))}
      {restCount > 0 && onPress ? (
        <button type="button" className="mds-chart-ranked-all mds-type-caption-strong" onClick={onPress}>
          {t('chart.all')}
        </button>
      ) : null}
    </div>
    </>
  );
}
