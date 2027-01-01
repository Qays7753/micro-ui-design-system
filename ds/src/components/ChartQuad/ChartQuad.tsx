/**
 * ChartQuad.tsx — أربعة أرقام حول رقم رئيسي في دائرة (لوحة المؤشرات
 * 2.0 §4.3، الصور D01 وD04 وD06 — ROUND-FIX د4).
 *
 * - **ربع دائرة في كل مربع**، يبدأ من حافة الدائرة ويكبر إلى الخارج حسب
 *   رقمه. المساحة هي التي تتبع الرقم لا نصف القطر (نصف القطر يجعل الضعف
 *   يبدو أربعة أضعاف): نصف قطر الربع = الجذر التربيعي لـ(د² + (الرقم ÷
 *   أكبر الأربعة) × (ك² − د²))، د = نصف قطر الدائرة، ك = أكبر نصف قطر.
 *   أقل سُمك ظاهر 7، والصفر بلا ربع.
 * - الربع لا يلمس اسماً ولا رقماً مهما كبر: نص كل مربع يحجز جانبه
 *   الخارجي بعرض يخرج من مربع الربع في أكبر حجمه. الاسم على الطرف
 *   الخارجي (فوق في العلويين وتحت في السفليين) والرقم تحته على المحور
 *   نفسه، ولا يتحركان أبداً (خمس الحالات في MICRO-DASHBOARD-quad.html).
 * - عيب المالك (المنسق 27/12): رقم أعرض من حصته يُقاس بعد الرسم فتتسع
 *   حصته؛ وإن لم يتسع رقم الدائرة ولو بأصغر خط صارت البطاقة قائمة
 *   (الخط الكبير كذلك، §7: الرقم الرئيسي ثم أربعة صفوف بلونها واسمها
 *   ورقمها بلا أرباع).
 * - كان الشكل أعمدة تخرج من مربع (25/12)؛ صار الأرباع المعتمدة.
 */
import { useId, useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { ChartFigure, HIDDEN_LABEL, MISSING_LABEL, names, useOnScreen, useChartHidden } from '../../lib/chart-kit/index';
import { tokens } from '../../tokens/tokens';
import type { ChartQuadProps } from './ChartQuad.types';
import './ChartQuad.css';

/** The circle's radius and the quarter's largest radius (4.3's table, 385+). */
const QUAD_R = tokens.size['chart-quad-center'];
const QUAD_MAX = tokens.size['chart-quad-max'];
/** أقل سُمك ظاهر للربع (4.3). */
const QUAD_LEAST = tokens.size['chart-quad-least'];
/** أرضية خط رقم المربع — تحتها تصير القائمة. */
const CENTER_MIN_FS = 11;
/** The three widths of 4.3's table: 385+, 350–384, below 350. */
const QUAD_TIERS = [
  [QUAD_R, QUAD_MAX],
  [QUAD_R, tokens.size['chart-quad-max-medium']],
  [tokens.size['chart-quad-center-small'], tokens.size['chart-quad-max-small']],
] as const;

/** The quarter's place between the circle's edge (0) and its largest radius
 *  (1), by the AREA rule of 4.3: radius = √(d² + (value ÷ largest) × (k² − d²)).
 *  0 = no quarter (zero or missing). */
export function quarterSize(value: number | null, largest: number, tier: 0 | 1 | 2 = 0): number {
  const [r, k] = QUAD_TIERS[tier];
  if (value === null || !(value > 0) || largest <= 0 || k <= r) return 0;
  const share = Math.min(1, value / largest);
  const radius = Math.sqrt(r * r + share * (k * k - r * r));
  return Math.max(QUAD_LEAST / (k - r), (radius - r) / (k - r));
}

/** درجة حجم الخط: 1 العادي، ثم أصغر كلما كبر الرقم. */
function step(value: number, limits: readonly [number, number, number]): number {
  return 1 + limits.filter((limit) => value >= limit).length;
}

/**
 * قرار القائمة (نقي وقابل للاختبار): حين لا يبقى للربع سُمكه الأدنى
 * (حافة الدائرة + أقل سُمك ظاهر) بعد حصة النص — القائمة.
 */
export function quadTextCramped(cellW: number, zoneW: number, gap: number): boolean {
  if (cellW <= 0 || zoneW <= 0) return false;
  /* الجدول يُقرأ من عرض البطاقة من داخلها (خلية × 2 + الفراغ؛ الداخل =
     الخارج − 32، والنموذج يبدّل الدرجة عند 317 من الخارج): كلما ضاق
     الهاتف صغرت الدائرة، فالحدّ يتبع الدرجة نفسها. */
  const inner = 2 * cellW + gap;
  const r = inner <= 285 ? tokens.size['chart-quad-center-small'] : QUAD_R;
  return cellW - zoneW - gap < r + QUAD_LEAST;
}

type BarStyle = CSSProperties & Record<
  '--mds-chart-quad-size' | '--mds-chart-quad-size-medium' | '--mds-chart-quad-size-small' | '--mds-chart-quad-color',
  string
>;

export function ChartQuad({
  title,
  center,
  items,
  hidden: hiddenProp,
  hiddenLabel = HIDDEN_LABEL,
  missingLabel = MISSING_LABEL,
  className,
  ref,
  ...rest
}: ChartQuadProps) {
  const hidden = useChartHidden(hiddenProp);
  const titleId = useId();
  const listRef = useRef<HTMLUListElement>(null);
  const { seen } = useOnScreen(listRef);
  const largest = Math.max(0, ...items.map((item) => item.value ?? 0));
  const widest = Math.max(0, ...items.map((item) => Math.abs(item.value ?? 0)));
  /* 4.3: the four numbers share ONE size, set by the largest — the base, then
     the step from 1,000, then from 10,000; the circle's number 18, then 15
     from 10,000, then 13 from 100,000. */
  const numberStep = step(widest, [1_000, 10_000, 10_000]);
  const centerStep = step(Math.abs(center.value ?? 0), [10_000, 100_000, 100_000]);
  const words = { hidden, hiddenLabel, missingLabel };

  /* عيب المالك 27/12 (أرقام مشروعك): القائمة حين لا يتسع الرقم —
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
          /* الرقم أعرض من حصته: الحصة تتسع على حساب الربع، والربع يقف
           * قبلها بحدّ يكتبه المكوّن (لا يمر تحت النص) */
          li.style.setProperty('--mds-chart-quad-text-inline', `${zone.scrollWidth}px`);
          li.style.setProperty('--mds-chart-quad-cap', `calc(100% - ${zone.scrollWidth}px - var(--mds-space-4))`);
        } else {
          li.style.removeProperty('--mds-chart-quad-text-inline');
          li.style.removeProperty('--mds-chart-quad-cap');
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
          /* D02: hidden amounts keep every quarter at its true size (the charts
             keep their shapes); only the figures become «••••». */
          const bar: BarStyle = {
            '--mds-chart-quad-size': quarterSize(item.value, largest, 0).toFixed(3),
            '--mds-chart-quad-size-medium': quarterSize(item.value, largest, 1).toFixed(3),
            '--mds-chart-quad-size-small': quarterSize(item.value, largest, 2).toFixed(3),
            '--mds-chart-quad-color': item.color,
          };
          const size = quarterSize(item.value, largest, 0);
          return (
            <li key={item.id} className={`mds-chart-quad-cell mds-chart-quad-cell--${index + 1}`} style={bar}>
              {/* The quarter: a disc's quarter on the cell's inner corner (the
                  cross's side), growing outward; none for zero. */}
              {size > 0 ? (
                <span className="mds-chart-quad-quarter" aria-hidden="true" />
              ) : (
                <span className="mds-chart-quad-quarter mds-chart-quad-quarter--none" aria-hidden="true" />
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
