/**
 * ChartQuad.tsx — أربعة أرقام حول رقم رئيسي في مربع.
 *
 * - كل لون عمود يخرج من الوسط: اليمين يمتد يميناً، واليسار يساراً.
 *   طوله بنسبة رقمه إلى أكبر الأربعة، و«يقف قبل النص» دائماً: لا يمر
 *   تحت الكلام أبداً.
 * - عيب المالك (المنسق 27/12، أرقام مشروعك): هالة بيضاء (text-shadow
 *   في ChartQuad.css) حول النص والأرقام فوق الخلايا الملونة («عليك
 *   1,472.000» و«قادمة 17»). أُلغيت الطبقة المكررة التي ترسم النص
 *   بلون الورق وهالته، وصار العمود يقف عند حد النص فلا يجد النصُّ
 *   تحته لوناً قط — تباينه على الأرضية المحايدة وحدها (نص داكن على
 *   ‎#EEF1F3 ≈ 12:1 ≥ 4.5 كما طلب المالك).
 * - النص لا يتغير لونه ولا مكانه. حيث لا يتسع الرقم حصته تُقاس
 *   الحصة بعد الرسم فتتسع على حساب العمود (العمود يقصر)؛ وإن لم يبق
 *   للعمود أثر مرئي (أقل عمود) أو لم يتسع رقم المربع ولو بأصغر خط
 *   — صار المربع كله قائمة بلا أعمدة (نمط «الخط الكبير» نفسه): مبلغ
 *   السبع خانات (1,472,000.000) لا يُقصّ ولا يتداخل على أي عرض.
 * - الصفر والناقص والسالب بلا عمود. ومخفية: الأربعة بطول واحد.
 * - بخط كبير جداً: قائمة بلا أعمدة (قاعدة الحاوية كما كانت).
 */
import { useId, useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { ChartFigure, HIDDEN_LABEL, MISSING_LABEL, names, useOnScreen } from '../../lib/chart-kit/index';
import type { ChartQuadProps } from './ChartQuad.types';
import './ChartQuad.css';

/** أقل عمود ظاهر: عُشر المربع. */
const LEAST = 0.1;
/** كل الأعمدة حين تُخفى المبالغ. يقف قبل النص. */
const HIDDEN_SIZE = 0.34;
/** أرضية خط رقم المربع — تحتها تصير القائمة. */
const CENTER_MIN_FS = 11;

/** من 0 (بلا عمود) إلى 1 (حتى الطرف). */
function barSize(value: number | null, largest: number): number {
  if (value === null || !(value > 0) || largest <= 0) return 0;
  return Math.max(LEAST, value / largest);
}

/** درجة حجم الخط: 1 العادي، ثم أصغر كلما كبر الرقم. */
function step(value: number, limits: readonly [number, number, number]): number {
  return 1 + limits.filter((limit) => value >= limit).length;
}

/**
 * قرار القائمة (نقي وقابل للاختبار): لا يبقى للعمود أثر مرئي في
 * خلية (أقل عمود = عُشر عرضها) حين تتسع حصة النص لرقمها.
 */
export function quadTextCramped(cellW: number, zoneW: number, gap: number): boolean {
  if (cellW <= 0 || zoneW <= 0) return false;
  return cellW - zoneW - gap < LEAST * cellW;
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

  /* أرقام مشروعك (أمر المنسق 27/12): القائمة حين لا يتسع الرقم —
   * بيانات جديدة تعيد القياس من الشبكة (قد تعود القائمة شبكة):
   * كل تغيير بيانات يطفئ القائمة ويرفع عهد القياس فيعاد. */
  const [list, setList] = useState(false);
  const [epoch, setEpoch] = useState(0);
  const listKey = items.map((i) => `${i.id}:${i.text ?? ''}:${i.value ?? ''}`).join('|');
  const firstListKey = useRef(true);
  useLayoutEffect(() => {
    if (firstListKey.current) {
      firstListKey.current = false;
    } else {
      setList(false);
      setEpoch((e) => e + 1);
    }
  }, [listKey]);
  useLayoutEffect(() => {
    const ul = listRef.current;
    if (!ul || list) return undefined;
    const measure = () => {
      let cramped = false;
      ul.querySelectorAll<HTMLElement>('.mds-chart-quad-cell').forEach((li) => {
        const zone = li.querySelector<HTMLElement>('.mds-chart-quad-text');
        if (!zone) return;
        const spill = zone.scrollWidth - zone.clientWidth;
        if (spill > 0.5) {
          /* الرقم أعرض من حصته: الحصة تتسع على حساب العمود (العمود
           * يقف قبل النص — لا يمر تحته) */
          li.style.setProperty('--mds-chart-quad-text-inline', `${zone.scrollWidth}px`);
        } else {
          li.style.removeProperty('--mds-chart-quad-text-inline');
        }
        const cellW = li.clientWidth;
        const zoneW = spill > 0.5 ? zone.scrollWidth : zone.clientWidth;
        if (quadTextCramped(cellW, zoneW, 4)) cramped = true;
      });
      const centerNum = ul.querySelector<HTMLElement>('.mds-chart-quad-center-number');
      if (centerNum) {
        /* رقم المربع عنصر nowrap داخل عمود flex: يتسع لعرض محتواه هو
         * نفسه (scrollWidth == clientWidth عنده) فالمقارنة الصادقة مع
         * صندوق المربع الحامل له، لا مع نفسه. */
        const centerBox = centerNum.closest<HTMLElement>('.mds-chart-quad-center');
        const boxW = centerBox ? centerBox.clientWidth : centerNum.clientWidth;
        const over = centerNum.scrollWidth - boxW;
        if (over > 0.5) {
          const fs = parseFloat(getComputedStyle(centerNum).fontSize);
          const fit = fs * (boxW / centerNum.scrollWidth);
          if (fit < CENTER_MIN_FS) {
            cramped = true; // المربع لا يتسع ولو بأصغر خط — القائمة
          } else {
            centerNum.style.fontSize = `${fit}px`;
            /* وحدة « د» لا تتحجم مع الرقم: أعد القياس بعد التطبيق —
             * إن بقي فيض فالمربع لا يسعه أصلاً: القائمة. */
            if (centerNum.scrollWidth - boxW > 0.5) cramped = true;
          }
        } else {
          centerNum.style.fontSize = '';
        }
      }
      if (cramped) setList(true);
    };
    measure();
    // خط الشبكة قد يصل بعد الرسم (شبكة بطيئة): أعد القياس حين يجهز —
    // عرض الرقم يتغير مع الخط فتتغير حصته وحدّ عموده.
    let alive = true;
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (alive) measure();
      }).catch(() => undefined);
    }
    if (typeof ResizeObserver === 'function') {
      const ro = new ResizeObserver(measure);
      ro.observe(ul);
      return () => {
        alive = false;
        ro.disconnect();
      };
    }
    return () => {
      alive = false;
    };
    // list في القائمة لا قياس فيها؛ وepoch يعيد القياس عند كل بيانات
    // جديدة (صغيرة كانت أم أكبر) — الحصة تعاد من الخطوة الطبيعية.
  }, [list, epoch]);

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
      <ul
        ref={listRef}
        role="list"
        className={`mds-chart-quad-grid mds-chart-quad-grid--step-${numberStep}${list ? ' mds-chart-quad-grid--list' : ''}`}
      >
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
          return (
            <li key={item.id} className={`mds-chart-quad-cell mds-chart-quad-cell--${index + 1}`} style={bar}>
              {size > 0 ? (
                <span className="mds-chart-quad-bar" aria-hidden="true" />
              ) : (
                <span className="mds-chart-quad-bar mds-chart-quad-bar--none" aria-hidden="true" />
              )}
              <span className="mds-chart-quad-text">
                <span className="mds-chart-quad-name">{item.name}</span>
                <span className="mds-chart-kit-number mds-chart-quad-number">
                  <ChartFigure text={item.text} unit={item.unit} missing={item.value === null} {...words} />
                </span>
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
