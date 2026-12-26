/**
 * ChartQuad.tsx — أربعة أرقام حول رقم رئيسي في مربع.
 *
 * - كل لون عمود يخرج من الوسط: اليمين يمتد يميناً، واليسار يساراً.
 *   طوله بنسبة رقمه إلى أكبر الأربعة. الأكبر يصل إلى الطرف.
 * - النص لا يتغير لونه ولا مكانه. حيث يصله اللون يلتف حوله: طبقة خلف
 *   النص بلون المربع، على شكل الكلمة (`mds-chart-quad-halo`).
 * - الصفر والناقص والسالب بلا عمود. ومخفية: الأربعة بطول واحد.
 * - بخط كبير جداً: قائمة بلا أعمدة.
 */
import { useId, useRef } from 'react';
import type { CSSProperties } from 'react';
import { ChartFigure, HIDDEN_LABEL, MISSING_LABEL, names, useOnScreen } from '../../lib/chart-kit/index';
import type { ChartQuadProps } from './ChartQuad.types';
import './ChartQuad.css';

/** أقل عمود ظاهر: عُشر المربع. */
const LEAST = 0.1;
/** كل الأعمدة حين تُخفى المبالغ. يقف قبل النص. */
const HIDDEN_SIZE = 0.34;

/** من 0 (بلا عمود) إلى 1 (حتى الطرف). */
function barSize(value: number | null, largest: number): number {
  if (value === null || !(value > 0) || largest <= 0) return 0;
  return Math.max(LEAST, value / largest);
}

/** درجة حجم الخط: 1 العادي، ثم أصغر كلما كبر الرقم. */
function step(value: number, limits: readonly [number, number, number]): number {
  return 1 + limits.filter((limit) => value >= limit).length;
}

type BarStyle = CSSProperties & Record<'--mds-chart-quad-size' | '--mds-chart-quad-color', string>;

export function ChartQuad({
  title,
  center,
  items,
  hidden = false,
  hiddenLabel = HIDDEN_LABEL,
  missingLabel = MISSING_LABEL,
  className,
  ref,
  ...rest
}: ChartQuadProps) {
  const titleId = useId();
  const listRef = useRef<HTMLUListElement>(null);
  const { seen } = useOnScreen(listRef);
  const largest = Math.max(0, ...items.map((item) => item.value ?? 0));
  const widest = Math.max(0, ...items.map((item) => Math.abs(item.value ?? 0)));
  const numberStep = hidden ? 1 : step(widest, [1_000, 10_000, 1_000_000]);
  const centerStep = hidden ? 1 : step(Math.abs(center.value ?? 0), [10_000, 100_000, 1_000_000]);
  const words = { hidden, hiddenLabel, missingLabel };

  return (
    <section
      {...rest}
      ref={ref}
      className={names('mds-chart-kit-card', 'mds-chart-quad', !seen && 'mds-chart-kit-waiting', className)}
      aria-labelledby={titleId}
    >
      <h2 id={titleId} className="mds-chart-kit-title">
        {title}
      </h2>
      <ul ref={listRef} role="list" className={`mds-chart-quad-grid mds-chart-quad-grid--step-${numberStep}`}>
        <li className={`mds-chart-quad-center mds-chart-quad-center--step-${centerStep}`}>
          <span className="mds-chart-quad-center-label">{center.label}</span>
          <span className="mds-chart-kit-number mds-chart-quad-center-number">
            <ChartFigure text={center.text} unit={center.unit} missing={center.value === null} {...words} />
          </span>
        </li>
        {items.map((item, index) => {
          const size = hidden && item.value !== null ? HIDDEN_SIZE : barSize(item.value, largest);
          const bar: BarStyle = {
            '--mds-chart-quad-size': size.toFixed(3),
            '--mds-chart-quad-color': item.color,
          };
          const text = (
            <>
              <span className="mds-chart-quad-name">{item.name}</span>
              <span className="mds-chart-kit-number mds-chart-quad-number">
                <ChartFigure text={item.text} unit={item.unit} missing={item.value === null} {...words} />
              </span>
            </>
          );
          return (
            <li key={item.id} className={`mds-chart-quad-cell mds-chart-quad-cell--${index + 1}`} style={bar}>
              {size > 0 ? (
                <>
                  <span className="mds-chart-quad-bar" aria-hidden="true" />
                  <span className="mds-chart-quad-text mds-chart-quad-halo" aria-hidden="true">
                    {text}
                  </span>
                </>
              ) : (
                <span className="mds-chart-quad-bar mds-chart-quad-bar--none" aria-hidden="true" />
              )}
              <span className="mds-chart-quad-text">{text}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
