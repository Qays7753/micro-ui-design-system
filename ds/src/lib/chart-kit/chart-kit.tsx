/**
 * chart-kit.tsx — المشترك بين الرسوم الأربعة: الرقم بحالاته الثلاث
 * (ظاهر، ومخفي، وناقص)، ومعرفة أن الرسم ظهر على الشاشة.
 */
import { useEffect, useState } from 'react';
import type { ReactNode, RefObject } from 'react';
import { t } from '../../i18n/ar';
import { IsolatedText } from '../isolate';
import './chart-kit.css';

/** رقم كما يصل من التطبيق. `value` للشكل وحده، و`text` هو ما يُقرأ. */
export interface ChartNumber {
  /** الرقم الخام، لحجم الرسم فقط. `null`: رقم ناقص، يظهر «—». */
  value: number | null;
  /** النص الجاهز من التطبيق: «1,240». المكوّن لا يحسب ولا ينسّق. */
  text: string;
  /** الوحدة بعد الرقم: «د». تُترك للأعداد. */
  unit?: string;
}

/** كلمتان لقارئ الشاشة وحده، مشتركتان في الرسوم الأربعة. */
export interface ChartReaderWords {
  /** مكان المبلغ المخفي. الافتراضي «المبلغ مخفي». */
  hiddenLabel?: string;
  /** مكان الرقم الناقص. الافتراضي «غير معروف». */
  missingLabel?: string;
}

/* كلمتا قارئ الشاشة الافتراضيتان من القاموس (إصلاح دين ds-copy قائم من
   دفعة chart-kit نفسها: النص العربي مكانه ar.ts — وعبر t() وحدها فيمرّ
   استبدال التطبيق 3ج.1 وبوابة ds-copy) — العقد كما هو: القيمة نفسها،
   والتصدير اسمان كما هما. */
export const HIDDEN_LABEL = t('sr.hidden_amount');
export const MISSING_LABEL = t('sr.unknownAmount');

interface ChartFigureProps extends Required<ChartReaderWords> {
  text: string;
  unit?: string;
  missing: boolean;
  hidden: boolean;
  /** يصغّر الفلس بعد النقطة (رسم الميزان وحده). */
  smallFils?: boolean;
  /** نقاط أقل مكان النسبة المخفية. */
  shortMask?: boolean;
}

export function ChartFigure({
  text,
  unit,
  missing,
  hidden,
  hiddenLabel,
  missingLabel,
  smallFils = false,
  shortMask = false,
}: ChartFigureProps) {
  if (missing) {
    return (
      <>
        <span aria-hidden="true">—</span>
        <span className="mds-chart-kit-reader">{missingLabel}</span>
      </>
    );
  }
  const unitNode = unit ? <span className="mds-chart-kit-unit">{` ${unit}`}</span> : null;
  if (hidden) {
    return (
      <>
        <span aria-hidden="true">
          {shortMask ? '••' : '••••'}
          {unitNode}
        </span>
        <span className="mds-chart-kit-reader">{hiddenLabel}</span>
      </>
    );
  }
  const dot = smallFils ? text.lastIndexOf('.') : -1;
  return (
    <>
      <bdi dir="ltr">
        {dot < 0 ? text : text.slice(0, dot)}
        {dot < 0 ? null : <span className="mds-chart-kit-fils">{text.slice(dot)}</span>}
      </bdi>
      {unitNode}
    </>
  );
}

/**
 * ROUND-FIX B5 (R4/2): the chart's own title — the ANSWER the chart gives
 * («مبيعات الأسبوع: 1,400 د، أعلى يوم الخميس») — in the approved place
 * around the chart: the head line ABOVE it, one block, 16 before the
 * chart. It wraps on as many lines as it needs and is never clamped
 * (the retired ChartCard cut it after two lines on the 200% font). A
 * string title is isolated (its digits) and read before the chart's own
 * words; a node title owns its spans.
 */
export function ChartTitle({ label }: { label: ReactNode }) {
  return <span className="mds-chart-title mds-type-title-card">{typeof label === 'string' ? IsolatedText({ text: label }) : label}</span>;
}

/**
 * ROUND-FIX B4 (R4/3): how many axis labels a chart shows when its text
 * is wider than one slot — «أظهر رقماً ويخفي الذي يليه حين لا يتسع
 * المكان»: `alternate` (every other label) while the text fits in TWO
 * slots, then `ends` (the first and the latest only) when it does not.
 * A text that fits its slot shows `all`.
 */
export function labelModeFor(textWidth: number, slotWidth: number): 'all' | 'alternate' | 'ends' {
  if (textWidth <= slotWidth + 1) return 'all';
  return textWidth <= slotWidth * 2 - 4 ? 'alternate' : 'ends';
}

/** Whether the axis label at `index` is hidden in a label mode. In
 *  `alternate` the count starts from the LATEST backwards (the latest
 *  always shows, the one before it hides, and so on), so two shown labels
 *  are never neighbours; in `ends` the first and the latest stay. */
export function labelHidden(mode: 'all' | 'alternate' | 'ends', index: number, latest: number): boolean {
  if (mode === 'all') return false;
  if (mode === 'ends') return index !== 0 && index !== latest;
  return index % 2 !== latest % 2;
}

/** 4-dashboard §4.4 (ROUND-FIX ب4): the axis top — the smallest rounded
 *  figure (1, 2, 2.5 or 5 × 10ⁿ) at or above `max`, so the tallest bar
 *  stays under the top line and the middle is its honest half. */
export function axisCeiling(max: number): number {
  if (!(max > 0)) return 1;
  const p = 10 ** Math.floor(Math.log10(max));
  for (const m of [1, 2, 2.5, 5, 10]) {
    if (m * p >= max) return m * p;
  }
  return 10 * p;
}

/**
 * `seen`: الرسم ظهر مرة، فتبدأ حركة الدخول. و`onScreen`: ظاهر الآن،
 * فتتحرك الأمواج. بلا IntersectionObserver كلاهما صحيح من البداية.
 */
export function useOnScreen(ref: RefObject<HTMLElement | null>): { seen: boolean; onScreen: boolean } {
  const [state, setState] = useState({ seen: false, onScreen: false });
  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    if (typeof IntersectionObserver === 'undefined') {
      const timer = setTimeout(() => setState({ seen: true, onScreen: true }), 0);
      return () => clearTimeout(timer);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const onScreen = entries[entries.length - 1]?.isIntersecting ?? false;
        setState((before) => ({ seen: before.seen || onScreen, onScreen }));
      },
      { threshold: 0.2 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [ref]);
  return state;
}

/** يجمع أسماء CSS، ويهمل الفارغ. */
export function names(...list: Array<string | false | null | undefined>): string {
  return list.filter(Boolean).join(' ');
}

/**
 * خ92 (قرار المالك 2027-01-02): شارة اللمس داخل الشاشة عند الطرفين —
 * تُقاس بعد كل ظهور (المضيف يقرأ نتيجتها) وتُزاح بخاصية `translate`
 * (مضافةً على تمركزها، لا تُبدله) حتى تدخل كاملة داخل صندوق الرسم.
 * شارة أضيق من الصندوق تُترك مكانها، وأوسع منه تُلصق بأوله.
 */
export function keepInside(el: HTMLElement, box: HTMLElement): void {
  const b = el.getBoundingClientRect();
  const p = box.getBoundingClientRect();
  const overStart = p.left - b.left;
  const overEnd = b.right - p.right;
  const shift = overStart > 0 ? overStart : overEnd > 0 ? -overEnd : 0;
  el.style.translate = shift ? `${shift}px 0` : '';
}
