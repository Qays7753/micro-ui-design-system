/**
 * MoneyQuad — «فلوسك» (MICRO-R7، النقطة 8): أربع قطع، ومربع في وسطها فيه النتيجة.
 * حجم الرقم واحد في القطع الأربع، ويحدده أطولها. والوسط له حجمه. المكوّن لا يحسب:
 * المبالغ والنتيجة وكلمتها من المضيف. الإخفاء من Money نفسه.
 */
import { Money } from '../Money/index';
import type { MoneyInput } from '../../lib/format-money';
import type { MoneyQuadCell, MoneyQuadProps } from './MoneyQuad.types';
import './MoneyQuad.css';

/** عدد خانات الدينار: حتى 4 (الحجم الكامل)، ثم حتى 6، ثم 7 فأكثر. */
function stepOf(values: readonly MoneyInput[]): 1 | 2 | 3 {
  const digits = Math.max(
    ...values.map((v) => {
      const n = v === null || v === undefined ? 0 : Math.abs(Number.parseFloat(String(v)));
      return Number.isFinite(n) ? String(Math.trunc(n)).length : 0;
    }),
  );
  return digits <= 4 ? 1 : digits <= 6 ? 2 : 3;
}

function Cell({ label, icon, value, tone = 'plain', onPress }: MoneyQuadCell) {
  const body = (
    <>
      <span className="mds-money-quad-name">
        {icon}
        {label}
      </span>
      <Money size="inherit" fils="small" value={value} />
    </>
  );
  const classes = `mds-money-quad-cell mds-money-quad-cell--${tone}`;
  return onPress ? (
    <button type="button" className={classes} onClick={onPress}>
      {body}
    </button>
  ) : (
    <div className={classes}>{body}</div>
  );
}

export function MoneyQuad({ items, center, below = false, className, ref, ...rest }: MoneyQuadProps) {
  return (
    <div ref={ref} className={['mds-money-quad', className].filter(Boolean).join(' ')} data-ds-check="money-quad" {...rest}>
      <div className={`mds-money-quad-grid mds-money-quad-grid--step-${stepOf(items.map((i) => i.value))}`}>
        {items.map((item) => (
          <Cell key={item.label} {...item} />
        ))}
        <button
          type="button"
          className={`mds-money-quad-center mds-money-quad-center--step-${stepOf([center.value])}${below ? ' mds-money-quad-center--below' : ''}`}
          onClick={center.onPress}
        >
          <span className="mds-money-quad-word">{center.label}</span>
          <Money size="inherit" fils="small" value={center.value} />
        </button>
      </div>
    </div>
  );
}
