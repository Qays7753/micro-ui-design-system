/**
 * tools/QuantityScreen.tsx — أدواتي-3 «كم أحتاج أن أبيع؟» (MICRO-TOOLS-1.0
 * §4.2 على قالب §3): السعر والتكلفة والفترة والمصاريف والهدف (اختياري)،
 * ثم «احسب» فالعدد التقديري. الفترة كلمة في النصوص وحدها — لا تدخل
 * الحساب ولا تجعل النتيجة قديمة (البند 14). السعر لا يزيد عن التكلفة ⇒
 * InlineBanner في مكان النتيجة بلا رقم، يختفي عند تعديل مدخل.
 */
import { useRef, useState } from 'react';
import { ActionBar, AmountField, Button, ExpandIcon, InlineBanner, Radio, Sheet, ObjectRow,  } from '@micro/ds';
import { dinarText, ContextBarShell, moneyText } from '../parts';
import { SimActionBar } from '../../shell/SimActionBar';
import { PERIOD_LABELS, computeSalesQuantity, salesQuantityErrors, unitCount, type SalesPeriod, type SalesQuantityInput,  } from '../../tools/planning';
import { ToolResultSurface, focusResultName, isOldResult, toolEnterKey, useRestart, useToolSession } from './ToolShared';
import './tools.css';

type Draft = SalesQuantityInput & { period: SalesPeriod };
type Result = NonNullable<ReturnType<typeof computeSalesQuantity>['result']>;

const LABELS = {
  price: 'سعر بيع الوحدة',
  unitCost: 'تكلفة الوحدة',
  expenses: 'مصاريف الشهر الثابتة',
  target: 'ربح إضافي تريده',
} as const;

function emptyDraft(): Draft {
  return { price: null, unitCost: null, expenses: null, target: null, period: 'month' };
}

/** الفترة كلمة في النصوص وحدها (البند 14) — لا تدخل المقارنة للقدم. */
function sameCalc(a: Draft, b: Draft): boolean {
  return a.price === b.price && a.unitCost === b.unitCost && a.expenses === b.expenses && a.target === b.target;
}

export function QuantityScreen() {
  const [session, update] = useToolSession<Draft, Result>('tool-quantity', emptyDraft);
  const { draft } = session;
  const [submitted, setSubmitted] = useState(false);
  const [touched, setTouched] = useState<Set<keyof typeof LABELS>>(new Set());
  const [periodOpen, setPeriodOpen] = useState(false);
  const nameRef = useRef<HTMLDivElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);
  const { restart, toast } = useRestart(session, update, emptyDraft);

  const errors: Partial<Record<'price' | 'unitCost' | 'expenses' | 'target', string>> = salesQuantityErrors(draft);
  const show = (field: 'price' | 'unitCost' | 'expenses' | 'target', help?: string): { caption?: string; state?: 'error' } => {
    const error = (touched.has(field) || submitted) && errors[field];
    if (error) return { caption: error, state: 'error' as const };
    return help != null ? { caption: help } : {};
  };
  const touch = (field: 'price' | 'unitCost' | 'expenses' | 'target') => () => setTouched((s) => new Set(s).add(field));
  const setField = <K extends keyof Draft>(key: K, value: Draft[K]) => update({ draft: { ...draft, [key]: value } });

  const calculate = () => {
    const current = salesQuantityErrors(draft);
    setSubmitted(true);
    if (Object.keys(current).length > 0) {
      const first = (['price', 'unitCost', 'expenses'] as const).find((f) => current[f] != null)!;
      document.querySelector<HTMLInputElement>(`.sim-tool [aria-label="${LABELS[first]}"]`)?.focus();
      return;
    }
    const { result } = computeSalesQuantity(draft);
    if (result == null) {
      // السعر لا يزيد عن التكلفة: البانر في مكان النتيجة والتركيز عليه
      // (4.2) — وعند تعديل مدخل يختفي لأنه حكم على قيم لم تعد موجودة.
      update({ result: null });
      setTimeout(() => bannerRef.current?.focus(), 0);
      return;
    }
    update({ result: { value: result, inputs: draft } });
    setTimeout(() => focusResultName(nameRef), 0);
  };

  const hasValue = draft.price != null || draft.unitCost != null || draft.expenses != null || draft.target != null;
  const old = isOldResult(session, sameCalc);
  const result = session.result?.value ?? null;
  // البانر حكم على قيم ظاهرة: يُحسب من المدخلات الحية لا من نتيجة قديمة.
  const { priceNotAboveCost } = Object.keys(errors).length > 0
    ? { priceNotAboveCost: false }
    : computeSalesQuantity(draft);
  const banner = priceNotAboveCost ? (
    <InlineBanner
      tone="waiting"
      placement="inline"
      label="بهذا السعر، كل بيع لا يساهم في تغطية مصاريف الفترة. عدّل السعر أو التكلفة."
    />
  ) : null;

  return (
    <div className="sim-screen sim-screen--sub sim-tool" data-sim-screen-body="quantityTool">
      <ContextBarShell backTo="أدواتي" title="كم أحتاج أن أبيع؟" />
      <div className="sim-screen__body sim-tool__fields">
        <div onBlur={touch('price')} onKeyDown={(e) => toolEnterKey(e, false, calculate)}>
          {/* allowZero كي يصل الصفر إلى التطبيق فيرفضه برسالته (4.2:
              «اكتب مبلغاً أكبر من صفر.») لا بsilence المكتبة. */}
          <AmountField
            label={LABELS.price}
            allowZero
            value={draft.price != null ? String(draft.price / 1000) : ''}
            onChange={(v) => setField('price', v === '' ? null : Math.round(Number(v) * 1000))}
            {...show('price')}
          />
        </div>
        <div onBlur={touch('unitCost')} onKeyDown={(e) => toolEnterKey(e, false, calculate)}>
          <AmountField
            label={LABELS.unitCost}
            allowZero
            value={draft.unitCost != null ? String(draft.unitCost / 1000) : ''}
            onChange={(v) => setField('unitCost', v === '' ? null : Math.round(Number(v) * 1000))}
            caption={show('unitCost', 'ما تدفعه لكل وحدة فقط. الإيجار وما يشبهه في المصاريف الثابتة.').caption}
            state={show('unitCost').state}
          />
        </div>
        {/* الفترة (4.2): TextField للقراءة بسهم expand يفتح ورقة راديو —
            والاختيار يغلقها فوراً. */}
        {/* الفترة (4.2) — القرار 85 §2.5 (الجزء 2): الصف الخام صار
            ObjectRow المكتبة: التسمية والقيمة وسهم التوسيع، والضغط يفتح
            ورقة الراديو كما كان. */}
        <ObjectRow
          data-sim-period-field=""
          label="الفترة"
          trailing={<span className="mds-type-body-strong">{PERIOD_LABELS[draft.period].name}</span>}
          onPress={() => setPeriodOpen(true)}
          leading={<ExpandIcon size={20} />}
        />
        <div onBlur={touch('expenses')} onKeyDown={(e) => toolEnterKey(e, false, calculate)}>
          <AmountField
            label={PERIOD_LABELS[draft.period].expenses}
            allowZero
            value={draft.expenses != null ? String(draft.expenses / 1000) : ''}
            onChange={(v) => setField('expenses', v === '' ? null : Math.round(Number(v) * 1000))}
            {...show('expenses')}
          />
        </div>
        <div onBlur={touch('target')} onKeyDown={(e) => toolEnterKey(e, true, calculate)}>
          <AmountField
            label={LABELS.target}
            allowZero
            value={draft.target != null ? String(draft.target / 1000) : ''}
            onChange={(v) => setField('target', v === '' ? null : Math.round(Number(v) * 1000))}
            caption={show('target', 'اختياري').caption}
            state={show('target').state}
          />
        </div>
        {result ? (
          <ToolResultSurface
            old={old}
            nameRef={nameRef}
            label={draft.target != null ? 'العدد التقديري للتغطية والربح' : 'العدد التقديري لتغطية المصاريف'}
            value={unitCount(result.units)}
            detail={[
              { label: 'كل بيع يساهم بـ', value: `${dinarText(moneyText(result.contribution))}` },
              ...(result.coveringUnits != null
                ? [{ label: 'منها لتغطية المصاريف', value: unitCount(result.coveringUnits) }]
                : []),
            ]}
          />
        ) : banner != null ? (
          <div className="sim-tool__result" data-sim-tool-result="banner" ref={bannerRef} tabIndex={-1}>{banner}</div>
        ) : null}
        {hasValue ? (
          <Button variant="text" mode="canvas" className="sim-tool__restart" onPress={restart}>ابدأ من جديد</Button>
        ) : null}
      </div>
      <SimActionBar>
        <ActionBar label="احسب" onPress={calculate} />
      </SimActionBar>
      {toast}
      {periodOpen ? (
        <Sheet label="الفترة" onDismiss={() => setPeriodOpen(false)} variant="choice">
          <div className="sim-sheet__body">
            {/* الاختيار يغلق الورقة فوراً (4.2). */}
            <Radio
              label="الفترة"
              items={[
                { value: 'week', label: 'أسبوع' },
                { value: 'month', label: 'شهر' },
                { value: 'year', label: 'سنة' },
              ]}
              value={draft.period}
              onChange={(v) => {
                setField('period', v as SalesPeriod);
                setPeriodOpen(false);
              }}
            />
          </div>
        </Sheet>
      ) : null}
    </div>
  );
}
