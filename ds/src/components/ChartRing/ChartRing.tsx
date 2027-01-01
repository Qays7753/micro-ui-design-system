/**
 * ChartRing.tsx — حلقة المصاريف، وتحتها صف لكل بند.
 *
 * - الضغط على صف: يبقى جزؤه ويبهت الباقي، وتظهر نسبته في الوسط.
 *   ضغطة ثانية ترجع المجموع.
 * - أصغر جزء يُرسم 3%. الصفر والناقص والسالب صف بلا جزء.
 * - مخفية: حلقة رمادية كاملة، فلا يظهر أي بند أكبر.
 */
import { useId, useRef, useState } from 'react';
import { ChartFigure, HIDDEN_LABEL, MISSING_LABEL, names, useOnScreen, useChartHidden } from '../../lib/chart-kit/index';
import { ChangeArrow } from './ChartRing.icons';
import type { ChartRingItem, ChartRingProps } from './ChartRing.types';
import './ChartRing.css';

/* هندسة الحلقة بوحدات الرسم 196 × 196. */
const MIDDLE = 98;
const OUTER = 94;
const INNER = 72;
/** نصف الفراغ بين جزأين، مع نصف الحد المدوّر. */
const EDGE = 3;
const LEAST_SHARE = 0.03;
const TURN = Math.PI * 2;

const dot = (radius: number, angle: number): string =>
  `${(MIDDLE + radius * Math.sin(angle)).toFixed(2)} ${(MIDDLE - radius * Math.cos(angle)).toFixed(2)}`;

function slicePath(from: number, to: number): string {
  const outer = EDGE / OUTER;
  const inner = EDGE / INNER;
  const large = to - from > Math.PI ? 1 : 0;
  return [
    `M${dot(OUTER, from + outer)}`,
    `A${OUTER} ${OUTER} 0 ${large} 1 ${dot(OUTER, to - outer)}`,
    `L${dot(INNER, to - inner)}`,
    `A${INNER} ${INNER} 0 ${large} 0 ${dot(INNER, from + inner)}Z`,
  ].join('');
}

/** زوايا الأجزاء الظاهرة. جزء واحد: `whole`. */
function slicesOf(items: readonly ChartRingItem[]) {
  const shown = items.filter((item) => item.value !== null && item.value > 0);
  const sum = shown.reduce((total, item) => total + (item.value ?? 0), 0);
  const sizes = shown.map((item) => Math.max(LEAST_SHARE, (item.value ?? 0) / sum));
  const drawn = sizes.reduce((total, size) => total + size, 0);
  let angle = 0;
  return shown.map((item, index) => {
    const from = angle;
    angle += ((sizes[index] ?? 0) / drawn) * TURN;
    return { id: item.id, color: item.color, path: slicePath(from, angle), whole: shown.length === 1 };
  });
}

/** رقم الوسط يصغر إن طال، كي يبقى داخل الحلقة. */
const centerStep = (text: string): number => (text.length <= 6 ? 1 : text.length <= 8 ? 2 : 3);

export function ChartRing({
  title,
  center,
  items,
  hidden: hiddenProp,
  defaultSelectedId,
  onSelectItem,
  hiddenLabel = HIDDEN_LABEL,
  missingLabel = MISSING_LABEL,
  className,
  ref,
  ...rest
}: ChartRingProps) {
  const hidden = useChartHidden(hiddenProp);
  const id = useId();
  const ringRef = useRef<HTMLDivElement>(null);
  const { seen } = useOnScreen(ringRef);
  const [selectedId, setSelectedId] = useState<string | null>(defaultSelectedId ?? null);
  const selected = items.find((item) => item.id === selectedId) ?? null;
  /* D02 (لوحة المؤشرات 2.0): hidden amounts keep every slice in its
     colour — the drawings stay, only the figures become «••••». */
  const slices = slicesOf(items);
  const words = { hidden, hiddenLabel, missingLabel };

  const press = (itemId: string) => {
    const next = selected?.id === itemId ? null : itemId;
    setSelectedId(next);
    onSelectItem?.(next);
  };

  return (
    <section
      {...rest}
      ref={ref}
      className={names('mds-chart-kit-card', 'mds-chart-ring', !seen && 'mds-chart-kit-waiting', className)}
      aria-labelledby={`${id}-title`}
    >
      <h2 id={`${id}-title`} className="mds-chart-kit-title">
        {title}
      </h2>
      <div ref={ringRef} className="mds-chart-ring-figure">
        <svg className="mds-chart-ring-art" viewBox="0 0 196 196" aria-hidden="true" focusable="false">
          {slices.length === 0 ? (
            <circle className="mds-chart-ring-empty" cx={MIDDLE} cy={MIDDLE} r="83" />
          ) : (
            <>
              <mask id={`${id}-sweep`} maskUnits="userSpaceOnUse" x="0" y="0" width="196" height="196">
                <circle className="mds-chart-ring-sweep" cx={MIDDLE} cy={MIDDLE} r="83" transform="rotate(-90 98 98)" />
              </mask>
              <g mask={`url(#${id}-sweep)`}>
                {slices.map((slice) => {
                  const look = names(
                    'mds-chart-ring-slice',
                    selected && selected.id !== slice.id && 'mds-chart-ring-slice--faded',
                  );
                  return slice.whole ? (
                    <circle
                      key={slice.id}
                      className={names(look, 'mds-chart-ring-slice--whole')}
                      cx={MIDDLE}
                      cy={MIDDLE}
                      r="83"
                      style={{ stroke: slice.color }}
                    />
                  ) : (
                    <path key={slice.id} className={look} d={slice.path} style={{ fill: slice.color, stroke: slice.color }} />
                  );
                })}
              </g>
            </>
          )}
        </svg>
        <p className="mds-chart-ring-center" aria-live="polite">
          <span
            className={`mds-chart-kit-number mds-chart-ring-total mds-chart-ring-total--step-${
              hidden || selected ? 1 : centerStep(center.text)
            }`}
          >
            {selected ? (
              <ChartFigure text={selected.shareText} missing={selected.value === null} shortMask {...words} />
            ) : (
              <ChartFigure text={center.text} unit={center.unit} missing={center.value === null} {...words} />
            )}
          </span>
          <span className="mds-chart-ring-label">{selected ? selected.name : center.label}</span>
        </p>
      </div>
      <ul className="mds-chart-ring-rows" role="list">
        {items.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              className="mds-chart-ring-row"
              aria-pressed={selected?.id === item.id}
              onClick={() => press(item.id)}
            >
              <span className="mds-chart-ring-swatch" style={{ backgroundColor: item.color }} aria-hidden="true" />
              <span className="mds-chart-ring-name">{item.name}</span>
              {item.change && !hidden && item.value !== null ? (
                <span className={`mds-chart-ring-change mds-chart-ring-change--${item.change.tone ?? 'bad'}`}>
                  <span className="mds-chart-kit-reader">{item.change.label}</span>
                  <ChangeArrow direction={item.change.direction} />
                  <bdi dir="ltr" className="mds-chart-kit-number" aria-hidden="true">
                    {item.change.text}
                  </bdi>
                </span>
              ) : null}
              <span className="mds-chart-kit-number mds-chart-ring-amount">
                <ChartFigure text={item.text} unit={item.unit} missing={item.value === null} {...words} />
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
