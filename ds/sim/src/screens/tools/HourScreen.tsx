/**
 * tools/HourScreen.tsx — أدواتي-2 «قيمة ساعة عملك» (MICRO-TOOLS-1.0 §4.1
 * على قالب §3): المقابل والأيام والساعات، ثم «احسب»، فقيمة الساعة
 * التقديرية وساعات الشهر. الحساب في tools/planning.ts — الشاشة تقرأ
 * ولا تحسب، وما يُكتب يبقى في ذاكرة الجلسة وحدها (بند 6).
 */
import { useRef, useState } from 'react';
import { ActionBar, AmountField, Button, TextField, normalizeAmount } from '@micro/ds';
import { ContextBarShell, moneyText } from '../parts';
import { SimActionBar } from '../../shell/SimActionBar';
import { computeHourValue, countText, hourValueErrors, type HourValueInput } from '../../tools/planning';
import { ToolResultSurface, focusResultName, isOldResult, toolEnterKey, useRestart, useToolSession } from './ToolShared';
import './tools.css';

type HourDraft = HourValueInput;
type HourResult = NonNullable<ReturnType<typeof computeHourValue>>;

const FIELDS: Array<keyof HourDraft> = ['pay', 'days', 'hours'];
const LABELS: Record<keyof HourDraft, string> = {
  pay: 'كم تريد مقابل عملك في الشهر؟',
  days: 'أيام العمل في الشهر',
  hours: 'الساعات المنتجة في اليوم',
};

function emptyDraft(): HourDraft {
  return { pay: null, days: null, hours: null };
}

function sameDraft(a: HourDraft, b: HourDraft): boolean {
  return a.pay === b.pay && a.days === b.days && a.hours === b.hours;
}

export function HourScreen() {
  const [session, update] = useToolSession<HourDraft, HourResult>('tool-hour', emptyDraft);
  const { draft } = session;
  const [submitted, setSubmitted] = useState(false);
  const [touched, setTouched] = useState<Set<keyof HourDraft>>(new Set());
  const nameRef = useRef<HTMLDivElement>(null);
  const { restart, toast } = useRestart(session, update, emptyDraft);

  const errors = hourValueErrors(draft);
  /** عند الخطأ يحل نص الخطأ محله، وإلا المساعدة (3.6). */
  const show = (field: keyof HourDraft, help?: string): { caption?: string; state?: 'error' } => {
    const error = (touched.has(field) || submitted) && errors[field];
    if (error) return { caption: error, state: 'error' as const };
    return help != null ? { caption: help } : {};
  };
  const touch = (field: keyof HourDraft) => () => setTouched((s) => new Set(s).add(field));

  const calculate = () => {
    const current = hourValueErrors(draft);
    setSubmitted(true);
    if (Object.keys(current).length > 0) {
      // الضغط مع نقص يُظهر الأخطاء كلها والتركيز على أول حقل ناقص (ح29).
      const first = FIELDS.find((f) => current[f] != null)!;
      const el = document.querySelector<HTMLInputElement>(`.sim-tool [aria-label="${LABELS[first]}"]`);
      el?.focus();
      return;
    }
    const value = computeHourValue(draft)!;
    update({ result: { value, inputs: draft } });
    // بعد الحساب الناجح: لوحة المفاتيح مغلقة والتركيز على اسم النتيجة (3.2).
    setTimeout(() => focusResultName(nameRef), 0);
  };

  const hasValue = draft.pay != null || draft.days != null || draft.hours != null;
  const old = isOldResult(session, sameDraft);
  const result = session.result?.value ?? null;

  return (
    <div className="sim-screen sim-screen--sub sim-tool" data-sim-screen-body="hourTool">
      <ContextBarShell backTo="أدواتي" title="قيمة ساعة عملك" />
      <div className="sim-screen__body sim-tool__fields">
        {/* onBlur/Enter على غلاف الحقول: AmountField لا يحمل الخيارين
            فتنبثق من مدخله إلى الغلاف (قاعدة 3.1 — الغلاف بلا شكل). */}
        <div onBlur={touch('pay')} onKeyDown={(e) => toolEnterKey(e, false, calculate)}>
          <AmountField
            label={LABELS.pay}
            allowZero
            value={draft.pay != null ? String(draft.pay / 1000) : ''}
            onChange={(v) => update({ draft: { ...draft, pay: v === '' ? null : Math.round(Number(v) * 1000) } })}
            {...show('pay')}
          />
        </div>
        <TextField
          label={LABELS.days}
          dir="ltr"
          inputMode="numeric"
          value={draft.days != null ? String(draft.days) : ''}
          onChange={(v) => update({ draft: { ...draft, days: v === '' ? null : Number(normalizeAmount(v)) } })}
          onBlur={touch('days')}
          onKeyDown={(e) => toolEnterKey(e, false, calculate)}
          {...show('days')}
        />
        <TextField
          label={LABELS.hours}
          dir="ltr"
          inputMode="decimal"
          value={draft.hours != null ? String(draft.hours) : ''}
          onChange={(v) => update({ draft: { ...draft, hours: v === '' ? null : Number(normalizeAmount(v)) } })}
          onBlur={touch('hours')}
          onKeyDown={(e) => toolEnterKey(e, true, calculate)}
          caption={show('hours', 'وقت العمل الفعلي، بلا انتظار ولا تنقّل.').caption}
          state={show('hours').state}
        />
        {result ? (
          <ToolResultSurface
            old={old}
            nameRef={nameRef}
            label="قيمة ساعتك التقديرية"
            value={moneyText(result.hourly)}
            unit="د"
            detail={[
              { label: 'ساعاتك المنتجة في الشهر', value: `${countText(result.monthlyHours)} ساعة` },
              { label: 'يشمل', value: 'وقتك فقط، بلا مواد ولا مصاريف' },
            ]}
          />
        ) : null}
        {hasValue ? (
          <Button variant="text" mode="canvas" className="sim-tool__restart" onPress={restart}>ابدأ من جديد</Button>
        ) : null}
      </div>
      {/* م2-ب: SimActionBar يقيس ارتفاع الشريط فيحجز آخر المحتوى فوقه
          (scroll-end-padding) — بلا قياس يبقى آخر عنصر تحت الشريط الثابت. */}
      <SimActionBar>
        <ActionBar label="احسب" onPress={calculate} />
      </SimActionBar>
      {toast}
    </div>
  );
}
