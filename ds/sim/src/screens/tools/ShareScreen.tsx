/**
 * tools/ShareScreen.tsx — أدواتي-4 «نصيب المشروع من فاتورة» (MICRO-TOOLS-1.0
 * §4.3 على قالب §3): القيمة والوصف (اختياري)، ثم طريقة الحساب راديو بلا
 * اختيار مسبق — «أعرف النسبة» أو «أعرف الجزء من الاستخدام» — فحقول الأساس
 * تظهر بعده (وقيم الأساس الآخر تبقى محفوظة في الشاشة إن رجع إليه ولا
 * تدخل في الحساب). النتيجة: النصيب والأساس وخارج حصة المشروع.
 */
import { useRef, useState } from 'react';
import { ActionBar, AmountField, Button, Radio, TextField, normalizeAmount } from '@micro/ds';
import { dinarText, ContextBarShell, moneyText } from '../parts';
import { SimActionBar } from '../../shell/SimActionBar';
import { computeInvoiceShare, invoiceShareErrors, type InvoiceShareInput, type ShareBasis,  } from '../../tools/planning';
import { ToolResultSurface, focusResultName, isOldResult, toolEnterKey, useRestart, useToolSession } from './ToolShared';
import './tools.css';

/** مسودة الأداة: الحقول الظاهرة + أساس النسبة وقيم أساس الاستخدام معاً
 * (قيم الأساس الآخر تبقى في الشاشة ولا تدخل في الحساب — 4.3). */
interface Draft {
  invoice: number | null;
  description: string;
  basisKind: 'percent' | 'usage' | null;
  percent: number | null;
  own: number | null;
  total: number | null;
}

type Result = NonNullable<ReturnType<typeof computeInvoiceShare>>;

function emptyDraft(): Draft {
  return { invoice: null, description: '', basisKind: null, percent: null, own: null, total: null };
}

function basisOf(draft: Draft): ShareBasis | null {
  if (draft.basisKind === 'percent') return { kind: 'percent', percent: draft.percent };
  if (draft.basisKind === 'usage') return { kind: 'usage', own: draft.own, total: draft.total };
  return null;
}

/** الوصف الاختياري لا يدخل الحساب فلا يجعل النتيجة قديمة (3.4). */
function sameCalc(a: Draft, b: Draft): boolean {
  return a.invoice === b.invoice && a.basisKind === b.basisKind
    && a.percent === b.percent && a.own === b.own && a.total === b.total;
}

const PERCENT_LABEL = 'نسبة المشروع (%)';
const OWN_LABEL = 'استخدام المشروع';
const TOTAL_LABEL = 'إجمالي الاستخدام';

export function ShareScreen() {
  const [session, update] = useToolSession<Draft, Result>('tool-share', emptyDraft);
  const { draft } = session;
  const [submitted, setSubmitted] = useState(false);
  const [touched, setTouched] = useState<Set<string>>(new Set());
  const nameRef = useRef<HTMLDivElement>(null);
  const { restart, toast } = useRestart(session, update, emptyDraft);

  const errors = invoiceShareErrors({ invoice: draft.invoice, basis: basisOf(draft) });
  const show = (field: string, help?: string): { caption?: string; state?: 'error' } => {
    const error = (touched.has(field) || submitted) && errors[field as keyof typeof errors];
    if (error) return { caption: error, state: 'error' as const };
    return help != null ? { caption: help } : {};
  };
  const touch = (field: string) => () => setTouched((s) => new Set(s).add(field));
  const set = (patch: Partial<Draft>) => update({ draft: { ...draft, ...patch } });

  const calculate = () => {
    setSubmitted(true);
    const input: InvoiceShareInput = { invoice: draft.invoice, basis: basisOf(draft) };
    if (draft.basisKind == null) {
      // خطأ الراديو: «اختر طريقة الحساب.» (من الراديو نفسه).
      const radio = document.querySelector<HTMLInputElement>('.sim-tool [role="radio"]');
      radio?.focus();
      return;
    }
    if (Object.keys(invoiceShareErrors(input)).length > 0) {
      const first = (['invoice', 'percent', 'own', 'total'] as const).find((f) => {
        if (f === 'percent' && draft.basisKind !== 'percent') return false;
        if ((f === 'own' || f === 'total') && draft.basisKind !== 'usage') return false;
        return errors[f] != null;
      });
      if (first === 'invoice') document.querySelector<HTMLInputElement>('.sim-tool [aria-label="قيمة الفاتورة"]')?.focus();
      else if (first === 'percent') document.querySelector<HTMLInputElement>('.sim-tool [aria-label="نسبة المشروع (%)"]')?.focus();
      else if (first === 'own') document.querySelector<HTMLInputElement>('.sim-tool [aria-label="استخدام المشروع"]')?.focus();
      else document.querySelector<HTMLInputElement>('.sim-tool [aria-label="إجمالي الاستخدام"]')?.focus();
      return;
    }
    const value = computeInvoiceShare(input)!;
    update({ result: { value, inputs: draft } });
    setTimeout(() => focusResultName(nameRef), 0);
  };

  const hasValue = draft.invoice != null || draft.description !== '' || draft.basisKind != null
    || draft.percent != null || draft.own != null || draft.total != null;
  const old = isOldResult(session, sameCalc);
  const result = session.result?.value ?? null;

  return (
    <div className="sim-screen sim-screen--sub sim-tool" data-sim-screen-body="shareTool">
      <ContextBarShell backTo="أدواتي" title="نصيب المشروع من فاتورة" />
      <div className="sim-screen__body sim-tool__fields">
        <div onBlur={touch('invoice')} onKeyDown={(e) => toolEnterKey(e, false, calculate)}>
          <AmountField
            label="قيمة الفاتورة"
            allowZero
            value={draft.invoice != null ? String(draft.invoice / 1000) : ''}
            onChange={(v) => set({ invoice: v === '' ? null : Math.round(Number(v) * 1000) })}
            {...show('invoice')}
          />
        </div>
        <TextField
          label="وصف الفاتورة"
          optional
          dir="rtl"
          placeholder="كهرباء البيت"
          value={draft.description}
          onChange={(v) => set({ description: v })}
        />
        {/* طريقة الحساس بلا اختيار مسبق (4.3) — وخطأه من الراديو نفسه:
            «اختر طريقة الحساب.» */}
        <Radio
          label="طريقة الحساب"
          items={[
            { value: 'percent', label: 'أعرف النسبة' },
            { value: 'usage', label: 'أعرف الجزء من الاستخدام' },
          ]}
          value={draft.basisKind ?? undefined}
          state={submitted && draft.basisKind == null ? 'error' : undefined}
          onChange={(v) => set({ basisKind: v as 'percent' | 'usage' })}
        />
        {draft.basisKind === 'percent' ? (
          <TextField
            label={PERCENT_LABEL}
            dir="ltr"
            inputMode="decimal"
            value={draft.percent != null ? String(draft.percent) : ''}
            onChange={(v) => set({ percent: v === '' ? null : Number(normalizeAmount(v)) })}
            onBlur={touch('percent')}
            onKeyDown={(e) => toolEnterKey(e, true, calculate)}
            caption={show('percent').caption}
            state={show('percent').state}
          />
        ) : null}
        {draft.basisKind === 'usage' ? (
          <>
            <TextField
              label={OWN_LABEL}
              dir="ltr"
              inputMode="decimal"
              value={draft.own != null ? String(draft.own) : ''}
              onChange={(v) => set({ own: v === '' ? null : Number(normalizeAmount(v)) })}
              onBlur={touch('own')}
              onKeyDown={(e) => toolEnterKey(e, false, calculate)}
              {...show('own')}
            />
            <TextField
              label={TOTAL_LABEL}
              dir="ltr"
              inputMode="decimal"
              value={draft.total != null ? String(draft.total) : ''}
              onChange={(v) => set({ total: v === '' ? null : Number(normalizeAmount(v)) })}
              onBlur={touch('total')}
              onKeyDown={(e) => toolEnterKey(e, true, calculate)}
              caption={show('total', 'بالمقياس نفسه: ساعات، أو أمتار، أو كيلوواط.').caption}
              state={show('total').state}
            />
          </>
        ) : null}
        {result ? (
          <ToolResultSurface
            old={old}
            nameRef={nameRef}
            label="النصيب التقديري للمشروع"
            value={moneyText(result.share)}
            unit="د"
            detail={[
              { label: 'الأساس', value: result.basisText },
              { label: 'خارج حصة المشروع', value: `${dinarText(moneyText(result.outside))}` },
            ]}
          />
        ) : null}
        {hasValue ? (
          <Button variant="text" mode="canvas" className="sim-tool__restart" onPress={restart}>ابدأ من جديد</Button>
        ) : null}
      </div>
      <SimActionBar>
        <ActionBar label="احسب" onPress={calculate} />
      </SimActionBar>
      {toast}
    </div>
  );
}
