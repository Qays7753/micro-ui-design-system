/**
 * chart-kit.tsx — المشترك بين الرسوم الأربعة: الرقم بحالاته الثلاث
 * (ظاهر، ومخفي، وناقص)، ومعرفة أن الرسم ظهر على الشاشة.
 */
import { useEffect, useState } from 'react';
import type { RefObject } from 'react';
import { t } from '../../i18n/ar';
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
