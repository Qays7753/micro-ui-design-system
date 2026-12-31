/**
 * MoneyQuad — «فلوسك» (MICRO-R7، النقطة 8): أربع قطع، ومربع في وسطها فيه النتيجة.
 * حجم الرقم واحد في القطع الأربع، ويحدده أطولها. والوسط له حجمه. المكوّن لا يحسب:
 * المبالغ والنتيجة وكلمتها من المضيف. الإخفاء من Money نفسه.
 */
import type { ReactNode } from 'react';
import { Money } from '../Money/index';
import { usePress } from '../../lib/use-press';
import type { MoneyInput } from '../../lib/format-money';
import type { MoneyQuadCell, MoneyQuadProps } from './MoneyQuad.types';
import './MoneyQuad.css';

/** وسط التركيب — زر بعقد usePress الموحد للمكتبة. */
function CenterButton({
  className,
  onPress,
  children,
}: {
  className: string;
  onPress: () => void;
  children: ReactNode;
}) {
  const { pressProps } = usePress({ onPress });
  return (
    <button type="button" className={className} {...pressProps}>
      {children}
    </button>
  );
}

/** Q11 (component.css بالنموذج): سطرا الهيكل في كل قطعة — التسمية
 *  والرقم — بلا ألوان معنى قبل وصول الأرقام. */
/* R4/5 (ROUND-FIX ج1): the approved loading state (MICRO-R7 Q11) paints
   every cell `plain` — no green and no petrol before the numbers arrive;
   the tone was painted here before the amount it describes existed. */
function SkeletonCell() {
  return (
    <div className="mds-money-quad-cell mds-money-quad-cell--plain">
      <span className="mds-skeleton mds-skeleton--caption" />
      <span className="mds-skeleton mds-skeleton--body" />
    </div>
  );
}

/** عدد خانات الدينار: حتى 4 (الحجم الكامل)، ثم حتى 6، ثم 7 فأكثر.
 *  عقد المستودع فوق النموذج: القيم الممررة نصوص منسقة بفاصل الآلاف
 *  («13,379.000») وparseFloat يقف عند الفاصلة فيعد الخانات قليلة —
 *  تُنزع فواصل التجميع قبل العد (النية في المرجع قسم 5: أطول رقم). */
function stepOf(values: readonly MoneyInput[]): 1 | 2 | 3 {
  const digits = Math.max(
    ...values.map((v) => {
      const n =
        v === null || v === undefined
          ? 0
          : Math.abs(Number.parseFloat(String(v).replace(/[\s,]/g, '')));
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
      {/* Q10: خانة «أضف الحساب» المتقطعة بلا مبلغ — الإطار والكلمة
          وحدهما كما في النموذج. */}
      {tone === 'add' ? null : <Money size="inherit" fils="small" value={value} />}
    </>
  );
  const classes = `mds-money-quad-cell mds-money-quad-cell--${tone}`;
  /* عقد الضغط الموحد (usePress): لمس بالإحداثيات ولوحة مفاتيح —
   * النموذج رسم onClick خام والشكل نفسه. */
  const { pressProps } = usePress({ onPress });
  return onPress ? (
    <button type="button" className={classes} {...pressProps}>
      {body}
    </button>
  ) : (
    <div className={classes}>{body}</div>
  );
}

export function MoneyQuad({ items, center, below = false, loading = false, className, ref, ...rest }: MoneyQuadProps) {
  return (
    <div
      ref={ref}
      className={['mds-money-quad', loading ? 'mds-money-quad--loading' : '', className].filter(Boolean).join(' ')}
      data-ds-check="money-quad"
      {...rest}
    >
      <div className={`mds-money-quad-grid mds-money-quad-grid--step-${stepOf(items.map((i) => i.value))}`}>
        {loading
          ? items.map((_item, i) => <SkeletonCell key={i} />)
          : items.map((item) => <Cell key={item.label} {...item} />)}
        {loading ? (
          /* الوسط ساكن فارغ — أرضية track من CSS التحميل، لا زر بلا فعل. */
          <div className="mds-money-quad-center" />
        ) : (
          <CenterButton
            className={`mds-money-quad-center mds-money-quad-center--step-${stepOf([center.value])}${below ? ' mds-money-quad-center--below' : ''}`}
            onPress={center.onPress}
          >
            <span className="mds-money-quad-word">{center.label}</span>
            <Money size="inherit" fils="small" value={center.value} />
          </CenterButton>
        )}
      </div>
    </div>
  );
}
