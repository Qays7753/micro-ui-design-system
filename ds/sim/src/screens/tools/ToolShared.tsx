/**
 * tools/ToolShared.tsx — القالب المشترك للأدوات 2 إلى 5 (MICRO-TOOLS-1.0
 * §3): الحقول على canvas مباشرة بلا سطح حولها (3.1)، و«احسب» في ActionBar
 * يركب فوق لوحة المفاتيح ومفعّل دائماً (3.2)، والنتيجة Surface واحد
 * برقم كبير (3.3) وشارة «نتيجة قديمة» (3.4)، و«ابدأ من جديد» بتوست
 * وتراجع (3.5)، والمساعدة سطر تحت الحقل وعند الخطأ يحل نص الخطأ محله
 * (3.6). الأدوات تقرأ من دوال planning.ts ولا تحسب.
 */
import { useCallback, useEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import { Button, KeyValueList, Metric, StatusBadge, Surface } from '@micro/ds';
import { recallTool, rememberTool } from '../../tools/toolsMemory';

/** حالة أداة كاملة في ذاكرة الجلسة: المسودة، والنتيجة مع مدخلاتها. */
export interface ToolSession<D, R> {
  draft: D;
  /** نتيجة ظاهرة: قيمتها والمدخلات التي حُسبت منها (للقدم). */
  result: { value: R; inputs: D } | null;
}

/** ذاكرة الجلسة لكل أداة: القراءة أول رسم، والحفظ عند كل تغيير. */
export function useToolSession<D, R>(key: string, empty: () => D) {
  const [session, setSession] = useState<ToolSession<D, R>>(() => recallTool<ToolSession<D, R>>(key) ?? { draft: empty(), result: null });
  const update = useCallback((next: Partial<ToolSession<D, R>>) => {
    setSession((prev) => {
      const merged = { ...prev, ...next };
      rememberTool(key, merged);
      return merged;
    });
  }, [key]);
  return [session, update] as const;
}

/** هل تغيّر مدخل يدخل في الحساب؟ (3.4: قارن بالمدخلات التي حُسبت منها
 * النتيجة — مسافات الوصف الاختياري لا تجعلها قديمة، فالمقارنة على
 * الحقول الحسابية وحدها: تمرير مقارن يدخل الحقول كلها لأن الأدوات
 * تحمل الوصف في مسودة مستقلة عن الحساب عند الحاجة). */
export function isOldResult<D, R>(session: ToolSession<D, R>, same: (a: D, b: D) => boolean): boolean {
  return session.result != null && !same(session.draft, session.result.inputs);
}

/** النتيجة: Surface واحد — Metric lg والتفصيل KeyValueList وشارة
 * «نتيجة قديمة» في اتجاه الرقم (3.3/3.4). التركيز ينتقل إلى اسمها بعد
 * «احسب» الناجح (3.2). */
export function ToolResultSurface({ label, value, unit, old, detail, nameRef, banner }: {
  label: string;
  value: string;
  unit?: string;
  old: boolean;
  detail: { label: string; value: string }[];
  nameRef?: RefObject<HTMLDivElement | null>;
  /** بديل مكان النتيجة كله (InlineBanner المساواة في الأداة 3). */
  banner?: ReactNode;
}) {
  if (banner != null) {
    return <div className="sim-tool__result" data-sim-tool-result="banner">{banner}</div>;
  }
  return (
    <Surface className="sim-tool__result" data-sim-tool-result={old ? 'old' : 'fresh'}>
      <div ref={nameRef} data-sim-tool-result-name tabIndex={-1}>
        <Metric
          size="lg"
          label={label}
          value={value}
          trailing={unit}
          direction={old ? <StatusBadge tone="waiting" label="نتيجة قديمة" /> : undefined}
        />
      </div>
      {detail.length > 0 ? <KeyValueList items={detail} /> : null}
    </Surface>
  );
}

/** إعلال قارئ الشاشة مرة واحدة عند صيرورة النتيجة قديمة (3.4). */
export function OldResultAnnouncer({ old }: { old: boolean }) {
  const prev = useRef(false);
  const [announce, setAnnounce] = useState(false);
  useEffect(() => {
    if (old && !prev.current) setAnnounce(true);
    prev.current = old;
  }, [old]);
  return announce ? (
    <span role="status" className="sim-tool__sr-only" aria-live="polite">تغيّرت المدخلات. النتيجة قديمة.</span>
  ) : null;
}

/** «ابدأ من جديد» (3.5): يظهر حين يكون في الشاشة حقل فيه قيمة — يفرّغ
 * بلا سؤال مع توست «فُرّغت الحقول.» وفعل «تراجع» يعيد الحقول والنتيجة
 * كما كانت (يبقى motion.toast.with-action-ms على التوست نفسه). */
export function useRestart<D, R>(session: ToolSession<D, R>, update: (next: Partial<ToolSession<D, R>>) => void, empty: () => D) {
  const [toast, setToast] = useState<ToolSession<D, R> | null>(null);
  const restart = useCallback(() => {
    setToast(session);
    update({ draft: empty(), result: null });
    window.setTimeout(() => setToast(null), 4500);
  }, [session, update, empty]);
  return {
    restart,
    toast: toast ? (
      <div className="sim-pricing__toast" role="status">
        <span>فُرّغت الحقول.</span>
        <Button variant="text" onPress={() => { update({ draft: toast.draft, result: toast.result }); setToast(null); }}>تراجع</Button>
      </div>
    ) : null,
  };
}

/** Enter بين حقول الأداة (3.2): إلى الحقل التالي، وفي الأخير يحسب. */
export function toolEnterKey(ev: React.KeyboardEvent, isLast: boolean, onCalculate: () => void) {
  if (ev.key !== 'Enter') return;
  ev.preventDefault();
  if (isLast) {
    onCalculate();
    return;
  }
  const inputs = Array.from(document.querySelectorAll<HTMLInputElement>('.sim-tool .mds-field-input, .sim-tool .mds-amount-field-input'));
  const index = inputs.indexOf(ev.target as HTMLInputElement);
  if (index >= 0 && index + 1 < inputs.length) inputs[index + 1]!.focus();
}

/** التركيز على أول حقل ناقص (ح29) — ببحث aria-label على مدخلات الأداة. */
export function focusFieldError(label: string) {
  const el = document.querySelector<HTMLInputElement>(`.sim-tool [aria-label="${CSS.escape(label)}"]`);
  el?.focus();
}

/** بعد حساب ناجح (3.2): لوحة المفاتيح تُغلق والتركيز على اسم النتيجة
 * والنتيجة كلها ظاهرة فوق الشريط (حافتها السفلى فوق ActionBar). */
export function focusResultName(nameRef: RefObject<HTMLDivElement | null>) {
  if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  const el = nameRef.current;
  if (el) {
    el.focus();
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: Math.max(0, top - 80) });
  }
}
