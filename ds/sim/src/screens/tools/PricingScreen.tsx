/**
 * tools/PricingScreen.tsx — أدواتي-1 «التكلفة والسعر» (MICRO-TOOLS-1.0
 * §5 مع قرارات المالك 2026-12-22 التي تتقدم على المواصفة عند التعارض):
 * أقصر طريق (5.1) بلا زر «احسب»، والربح حي (5.2) في بداية ActionBar بعد
 * quality.live-result-ms من آخر حرف، و«احفظ الحساب» بوزن ثانوي. الحساب
 * كله في tools/pricing.ts — الشاشة تقرأ ولا تحسب.
 */
import { useEffect, useMemo, useState } from 'react';
import {
  ActionBar,
  AmountField,
  AmountVisibilityProvider,
  Button,
  ChoiceGrid,
  ConfirmSheet,
  ForwardIcon,
  KeyValueList,
  Money,
  ObjectRow,
  QuantityStepper,
  Section,
  Sheet,
  StatusBadge,
  Surface,
  TextField,
} from '@micro/ds';
import { useSim, useSimDispatch } from '../../state/store';
import { ContextBarShell, moneyText } from '../parts';
import { SimEdgeBack } from '../../motion/edgeBack';
import { SimActionBar } from '../../shell/SimActionBar';
import {
  accountDisplayName,
  calculatePricing,
  formatMarginPercent,
  unitCostOf,
  type CostMethod,
  type PricingInput,
  type PricingProduct,
  type WorkTime,
} from '../../tools/pricing';
import {
  ComponentList,
  ComponentSheet,
  CostMethodSheet,
  DemandSheet,
  PriceHelpSheet,
  ProductEditor,
  ProductList,
} from './PricingSheets';
import './pricing.css';

/** مسودة فارغة: كل حقل يبدأ فارغاً إلا «العدد» = 1 (معيار 4). */
export function emptyPricingDraft(): PricingInput {
  return {
    products: [{
      id: 'p1', name: '', kind: 'product', qty: 1,
      costMethod: 'direct', directCost: null, totalCost: null, components: [], price: null,
    }],
    workTime: { minutes: null, hourlyRate: null, certainty: null },
    extras: {
      delivery: null, packaging: null, waste: null,
      otherExpenses: [], otherRevenues: [],
      experiment: { discountKind: null, discountValue: null, commissionKind: null, commissionValue: null, commissionBasis: null },
      title: null,
    },
  };
}

/** هل كُتب شيء؟ (زر «احفظ الحساب» و«ابدأ من جديد» — 5.7/3.5) */
function draftHasAnyValue(d: PricingInput): boolean {
  return d.products.some((p) =>
    p.name.trim() !== '' || p.directCost != null || p.totalCost != null
    || p.price != null || p.components.length > 0 || p.kind === 'service')
    || d.extras.title != null || d.workTime.minutes != null || d.workTime.hourlyRate != null
    || d.extras.delivery != null || d.extras.packaging != null || d.extras.waste != null
    || d.extras.otherExpenses.length > 0 || d.extras.otherRevenues.length > 0
    || d.extras.experiment.discountKind != null || d.extras.experiment.commissionKind != null;
}

const LIVE_RESULT_MS = 250; // quality.live-result-ms (إضافة الأول 1أ-4).

interface SheetsState {
  method: boolean;
  help: boolean;
  demand: null | 'work' | 'costs' | 'revenues' | 'experiment' | 'title';
  product: null | 'new' | 'copy';
  productEdit: string | null;
}

export function PricingScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const { pricing } = state;

  const draft = pricing.draft ?? emptyPricingDraft();
  const [live, setLive] = useState<PricingInput>(draft);
  const [sheets, setSheets] = useState<SheetsState>({ method: false, help: false, demand: null, product: null, productEdit: null });
  const [toast, setToast] = useState<{ text: string; undo?: PricingInput } | null>(null);

  // المسودة تتبع الشريحة (فتح محفوظ أو «ابدأ من جديد») — إعداد الحالة
  // أثناء الرسم عند تغيّر المدخل (النمط الرسمي) لا بأثر.
  const [seenDraft, setSeenDraft] = useState(pricing.draft);
  if (seenDraft !== pricing.draft) {
    setSeenDraft(pricing.draft);
    setLive(pricing.draft ?? emptyPricingDraft());
  }

  // النتيجة الحية بعد توقف الكتابة (5.2: quality.live-result-ms).
  const [debounced, setDebounced] = useState<PricingInput>(live);
  useEffect(() => {
    const t = window.setTimeout(() => setDebounced(live), LIVE_RESULT_MS);
    return () => window.clearTimeout(t);
  }, [live]);
  const result = useMemo(() => calculatePricing(debounced), [debounced]);

  const set = (next: PricingInput) => {
    setLive(next);
    dispatch({ type: 'pricing/setDraft', draft: next });
  };
  const patchFirst = (patch: Partial<PricingProduct>) => {
    set({ ...live, products: live.products.map((p, i) => (i === 0 ? { ...p, ...patch } : p)) });
  };
  const patchWork = (patch: Partial<WorkTime>) => set({ ...live, workTime: { ...live.workTime, ...patch } });
  const patchExtras = (patch: Partial<PricingInput['extras']>) => set({ ...live, extras: { ...live.extras, ...patch } });

  const p0 = live.products[0]!;
  const setUnitCostField = (v: string) => {
    const fils = v === '' ? null : Math.round(Number(v) * 1000);
    patchFirst(p0.costMethod === 'direct' ? { directCost: fils } : { totalCost: fils });
  };
  const setPriceField = (v: string) => {
    patchFirst({ price: v === '' ? null : Math.round(Number(v) * 1000) });
  };
  const single = live.products.length === 1;
  const savedOpen = pricing.openSavedId != null;
  const anything = draftHasAnyValue(live);
  const unitCostInfo = unitCostOf(p0);

  // جملة بداية الشريط (5.2) بترتيب جدولها.
  const caption = result.invalid.length > 0 ? result.invalid[0]!
    : result.incompleteHint != null ? result.incompleteHint
    : result.profit == null ? 'أدخل التكلفة والسعر.'
    : result.marginPct == null ? 'الربح المتوقع'
    : `الربح المتوقع · هامش ${formatMarginPercent(result.marginPct)}`;
  const loss = result.profit != null && result.profit < 0;

  const saveAccount = () => {
    dispatch({
      type: 'pricing/save',
      account: {
        id: pricing.openSavedId ?? `حساب-${Date.now()}`,
        savedAt: new Date().toISOString(),
        input: live,
      },
    });
  };

  // توست فشل الحفظ (35): النص المحدد والمدخلات باقية — يظهر مرة لكل فشل
  // ثم ينزل العلم بعد مهلة التوست (بلا حالة محلية: العلم في الشريحة).
  useEffect(() => {
    if (!pricing.saveFailed) return;
    const t = window.setTimeout(() => dispatch({ type: 'pricing/saveFailedSeen' }), 4500);
    return () => window.clearTimeout(t);
  }, [pricing.saveFailed, dispatch]);

  // توست «حُذف الحساب.» بلا تراجع (5.7) — في وجهة الحذف: القائمة أو الأداة
  // نفسها إن كان المحذوف آخر حساب (بلا حالة محلية: العلم في الشريحة).
  useEffect(() => {
    if (!pricing.deletedNotice) return;
    const t = window.setTimeout(() => dispatch({ type: 'pricing/deleteNoticeSeen' }), 3000);
    return () => window.clearTimeout(t);
  }, [pricing.deletedNotice, dispatch]);

  // «التفصيل» (5.2): حين يضيف شيئاً — ولا يكرر الربح ولا الهامش.
  const showDetail = result.profit != null && (
    result.discount > 0 || result.otherRevenues > 0 || result.commission > 0
    || (result.totalCosts ?? 0) !== (result.productsCost ?? 0)
    || live.products.length > 1 || p0.qty > 1
    || live.workTime.minutes != null
  );
  const m = (fils: number) => moneyText(fils);
  const detailItems = [
    (result.discount > 0 || result.otherRevenues > 0) && result.productsValue != null
      ? { label: 'قيمة المنتجات', value: m(result.productsValue) } : null,
    result.discount > 0 ? { label: 'الخصم', value: `−${m(result.discount)}` } : null,
    result.otherRevenues > 0 ? { label: 'إيرادات أخرى', value: m(result.otherRevenues) } : null,
    { label: 'إجمالي الحساب', value: m(result.total ?? 0) },
    result.totalCosts !== result.productsCost && result.productsCost != null
      ? { label: 'تكلفة المنتجات', value: m(result.productsCost) } : null,
    live.workTime.minutes != null && result.workTimeCost != null
      ? { label: 'وقت العمل', value: m(result.workTimeCost) } : null,
    live.extras.delivery != null ? { label: 'توصيل', value: m(live.extras.delivery) } : null,
    live.extras.packaging != null ? { label: 'تغليف', value: m(live.extras.packaging) } : null,
    live.extras.waste != null ? { label: 'هدر متوقع', value: m(live.extras.waste) } : null,
    result.commission > 0 ? { label: 'عمولة', value: m(result.commission) } : null,
    live.extras.otherExpenses.some((l) => (l.amount ?? 0) > 0)
      ? { label: 'مصاريف أخرى', value: m(live.extras.otherExpenses.reduce((s, l) => s + (l.amount ?? 0), 0)) } : null,
    { label: 'إجمالي التكاليف', value: m(result.totalCosts ?? 0) },
  ].filter((x): x is { label: string; value: string } => x != null);

  // «ابدأ من جديد» (3.5): يفرّغ بلا سؤال مع توست وتراجع.
  const restart = () => {
    setToast({ text: 'فُرّغت الحقول.', undo: live });
    if (savedOpen) dispatch({ type: 'pricing/newAccount' });
    else set(emptyPricingDraft());
    window.setTimeout(() => setToast(null), 4500);
  };

  return (
    <SimEdgeBack>
    {/* قرارات المالك (البند 7): داخل الأداة الأرقام ظاهرة دائماً — حاسبة
        نتيجتها «••••» لا فائدة منها، فالأداة تتجاوز إخفاء المبالغ
        العام وتغلق السياق على الظهور. «حساباتي المحفوظة» شاشة أخرى
        ولا تدخل هنا. */}
    <AmountVisibilityProvider hidden={false}>
    <div className="sim-screen sim-screen--sub" data-sim-screen-body="pricingTool">
      <ContextBarShell
        backTo={
          state.ui.prevScreen === 'pricingSaved' ? 'حساباتي المحفوظة'
            : state.ui.prevScreen === 'ideaTool' ? 'راجع فكرتك'
              : state.ui.prevScreen === 'tools' ? 'أدواتي'
                : 'مشروعي الآن'
        }
        title="التكلفة والسعر"
        onMore={savedOpen ? () => setSheets((s) => ({ ...s, demand: null, product: null, method: false, help: false, productEdit: 'more' })) : undefined}
      />
      <div className="sim-screen__body sim-pricing">
        {savedOpen ? <p className="sim-pricing__old">حساب سابق؛ راجع الأسعار قبل استخدامه.</p> : null}

        {/* «حساباتي المحفوظة» (5.7): بعد أول حفظ وأول المحتوى — يختفي حين
            لا يبقى محفوظ، وحين يكون المفتوح حساباً محفوظاً. */}
        {pricing.saved.length > 0 && !savedOpen ? (
          <Surface density="list">
            <ObjectRow
              leading={false}
              label="حساباتي المحفوظة"
              value={`${pricing.saved.length}`}
              trailing={<ForwardIcon size={16} />}
              onPress={() => dispatch({ type: 'ui/navigate', screen: 'pricingSaved', kind: 'forward' })}
            />
          </Surface>
        ) : null}

        {single ? (
          <>
            {p0.costMethod === 'components' ? (
              <ComponentList
                product={p0}
                onEdit={(id) => setSheets((s) => ({ ...s, product: null, productEdit: `c:${id}` }))}
                onAdd={() => setSheets((s) => ({ ...s, product: null, productEdit: 'c:new' }))}
              />
            ) : (
              <AmountField
                label={p0.costMethod === 'direct' ? 'تكلفة الوحدة' : 'تكلفة الكمية كاملة'}
                value={p0.costMethod === 'direct'
                  ? (p0.directCost != null ? String(p0.directCost / 1000) : '')
                  : (p0.totalCost != null ? String(p0.totalCost / 1000) : '')}
                onChange={setUnitCostField}
                caption={p0.costMethod === 'total' && p0.totalCost != null && unitCostInfo.unitCost != null
                  ? `للوحدة ${m(unitCostInfo.unitCost)} د.` : undefined}
              />
            )}
            <Button variant="text" mode="canvas" className="sim-pricing__link" onPress={() => setSheets((s) => ({ ...s, method: true }))}>
              طريقة أخرى للتكلفة
            </Button>
            <AmountField
              label="سعر بيع الوحدة"
              allowZero
              value={p0.price != null ? String(p0.price / 1000) : ''}
              onChange={setPriceField}
            />
            <Button variant="text" mode="canvas" className="sim-pricing__link" onPress={() => setSheets((s) => ({ ...s, help: true }))}>
              ساعدني في تحديد السعر
            </Button>
            <QuantityStepper label="العدد" value={p0.qty} min={1} onChange={(q) => patchFirst({ qty: q })} />
            <TextField label="الاسم" optional dir="auto" value={p0.name} onChange={(v) => patchFirst({ name: v })} />
            <ChoiceGrid
              label="النوع"
              items={[{ value: 'product', label: 'منتج' }, { value: 'service', label: 'خدمة' }]}
              value={p0.kind}
              onChange={(v) => patchFirst({ kind: v as 'product' | 'service' })}
            />
            <div className="sim-pricing__add-row">
              <Button variant="text" mode="canvas" onPress={() => setSheets((s) => ({ ...s, product: 'new' }))}>أضف منتجاً أو خدمة</Button>
              {(p0.directCost != null || p0.price != null || p0.components.length > 0) ? (
                <Button variant="text" mode="canvas" onPress={() => setSheets((s) => ({ ...s, product: 'copy' }))}>انسخ وعدّل</Button>
              ) : null}
            </div>
          </>
        ) : (
          <ProductList
            products={live.products}
            onOpen={(id) => setSheets((s) => ({ ...s, product: null, productEdit: id }))}
            onAdd={() => setSheets((s) => ({ ...s, product: 'new' }))}
          />
        )}

        {/* «عند الحاجة» (5.5). */}
        <Section label="عند الحاجة">
          <Surface density="list">
            <DemandRow label="وقت العمل" hint={live.workTime.minutes != null
              ? `${live.workTime.minutes} دقيقة${live.workTime.certainty ? ` · ${live.workTime.certainty === 'confirmed' ? 'مؤكد' : 'تقديري'}` : ''}`
              : 'غير مُدخل'}
              onPress={() => setSheets((s) => ({ ...s, demand: 'work' }))} />
            <DemandRow label="تكاليف على الحساب كله" hint="توصيل، وتغليف، وهدر، وغيرها" onPress={() => setSheets((s) => ({ ...s, demand: 'costs' }))} />
            <DemandRow label="إيرادات أخرى" hint={live.extras.otherRevenues.length
              ? m(live.extras.otherRevenues.reduce((s2, l) => s2 + (l.amount ?? 0), 0)) : undefined} onPress={() => setSheets((s) => ({ ...s, demand: 'revenues' }))} />
            <DemandRow label="تجربة السعر" hint="خصم أو عمولة" onPress={() => setSheets((s) => ({ ...s, demand: 'experiment' }))} />
            <DemandRow label="عنوان الحساب" hint={live.extras.title ?? undefined} onPress={() => setSheets((s) => ({ ...s, demand: 'title' }))} />
          </Surface>
        </Section>

        {showDetail ? (
          <Section label="التفصيل">
            <Surface>
              <KeyValueList items={detailItems} />
            </Surface>
          </Section>
        ) : null}

        {anything ? (
          <Button variant="text" mode="canvas" className="sim-pricing__restart" onPress={restart}>ابدأ من جديد</Button>
        ) : null}
      </div>

      {/* م2-ب: قياس الشريط يحجز آخر المحتوى فوقه — الملخص الحي نفسه
          داخل الشريط فلا يظهر إلا كله. */}
      <SimActionBar>
      <ActionBar
        emphasis="secondary"
        label={savedOpen ? 'احفظ التعديلات' : 'احفظ الحساب'}
        disabled={savedOpen ? !pricing.dirty : !anything}
        onPress={saveAccount}
        leadingContent={
          <div className="sim-pricing__live" data-sim-pricing-live="">
            {loss ? <StatusBadge tone="problem" label="خسارة متوقعة" /> : null}
            <p className="sim-pricing__live-caption" aria-live="polite">{caption}</p>
            {result.profit != null ? (
              /* القرار 85 §2.5: الربح المتوقع أخضر، والخسارة حمراء بلا
                 «−» — شارة «خسارة متوقعة» فوقها تحمل الكلمة (ف6). */
              <Money
                value={Math.abs(result.profit) / 1000}
                size="lg"
                direction={loss ? 'loss' : 'in'}
              />
            ) : null}
          </div>
        }
      />
      </SimActionBar>

      {toast ? (
        <div className="sim-pricing__toast" role="status">
          <span>{toast.text}</span>
          {toast.undo ? (
            <Button variant="text" onPress={() => { set(toast.undo!); setToast(null); }}>تراجع</Button>
          ) : null}
        </div>
      ) : null}

      {/* فشل الحفظ (35): التوست النصي المحدد — والمدخلات باقية. */}
      {pricing.saveFailed ? (
        <div className="sim-pricing__toast" role="status">لم يُحفظ الحساب. حاول مرة أخرى.</div>
      ) : null}
      {/* «حُذف الحساب.» بلا تراجع (5.7). */}
      {pricing.deletedNotice ? (
        <div className="sim-pricing__toast" role="status">حُذف الحساب.</div>
      ) : null}

      <CostMethodSheet
        open={sheets.method}
        method={p0.costMethod}
        onApply={(method: CostMethod) => { patchFirst({ costMethod: method }); setSheets((s) => ({ ...s, method: false })); }}
        onClose={() => setSheets((s) => ({ ...s, method: false }))}
      />
      <PriceHelpSheet
        open={sheets.help}
        unitCost={unitCostInfo.unitCost}
        onClose={() => setSheets((s) => ({ ...s, help: false }))}
        onUse={(price) => { patchFirst({ price }); setSheets((s) => ({ ...s, help: false })); }}
      />
      <DemandSheet
        kind={sheets.demand}
        draft={live}
        onWork={patchWork}
        onExtras={patchExtras}
        onApply={() => setSheets((s) => ({ ...s, demand: null }))}
        onClose={() => setSheets((s) => ({ ...s, demand: null }))}
      />
      <ProductEditor
        key={sheets.productEdit ?? sheets.product ?? 'x'}
        mode={sheets.product}
        editId={sheets.productEdit}
        draft={live}
        onApply={(products) => { set({ ...live, products }); setSheets((s) => ({ ...s, product: null, productEdit: null })); }}
        /* «انسخ وعدّل» في ورقة التعديل (5.4): تضيف النسخة وتبقى الورقة
           مفتوحة عليها معبّأة بكل قيمها. */
        onCopy={(copy) => {
          set({ ...live, products: [...live.products, copy] });
          setSheets((s) => ({ ...s, product: null, productEdit: copy.id }));
        }}
        /* حذف منتج (5.4): Toast «حُذف المنتج.» مع «تراجع» — وحذف أحد
           منتجين يعيد حقول الباقي إلى الشاشة بقيمها (معيار 29). */
        onDelete={(id) => {
          setToast({ text: 'حُذف المنتج.', undo: live });
          set({ ...live, products: live.products.filter((p) => p.id !== id) });
          setSheets((s) => ({ ...s, product: null, productEdit: null }));
          window.setTimeout(() => setToast(null), 4500);
        }}
        onClose={() => setSheets((s) => ({ ...s, product: null, productEdit: null }))}
      />
      {/* ورقة المكوّن (5.3): فوق قائمة المكونات — والفتح الواحد يضيف
          أربعة مكونات («أضف مكوّناً آخر»). */}
      {sheets.productEdit != null && sheets.productEdit.startsWith('c:') ? (
        <ComponentSheet
          open
          initial={sheets.productEdit === 'c:new' ? null
            : p0.components.find((x) => x.id === sheets.productEdit!.slice(2)) ?? null}
          /* «أضف مكوّناً آخر» (5.3): يضيف الحالي والورقة مفتوحة — أربعة
             مكونات بفتح واحد (معيار 28). */
          onAddAnother={(c) => patchFirst({ components: [...p0.components, c] })}
          onApply={(c) => {
            if (c == null) {
              // الحذف (5.3): يزيل المكوّن ويغلق.
              const victim = p0.components.find((x) => x.id === sheets.productEdit!.slice(2));
              patchFirst({ components: victim ? p0.components.filter((x) => x.id !== victim.id) : p0.components });
            } else {
              const exists = p0.components.some((x) => x.id === c.id);
              const components = exists
                ? p0.components.map((x) => (x.id === c.id ? c : x))
                : [...p0.components, c];
              patchFirst({ components });
            }
            setSheets((s) => ({ ...s, productEdit: null }));
          }}
          onClose={() => setSheets((s) => ({ ...s, productEdit: null }))}
        />
      ) : null}
      {/* «⋯» للحساب المحفوظ (5.7): صفان — «احفظ نسخة»، ثم «احذف
          الحساب» بلون المشكلة يؤكّد قبل الحذف. */}
      {sheets.productEdit === 'more' && savedOpen ? (
        <Sheet label="خيارات الحساب" onDismiss={() => setSheets((s) => ({ ...s, productEdit: null }))} variant="choice">
          <div className="sim-sheet__body">
            <ObjectRow
              leading={false}
              label="احفظ نسخة"
              caption="نسخة جديدة بقيم هذا الحساب — والأصل لا يتغير."
              onPress={() => {
                // النسخة حساب جديد يُفتح هو (5.7) واسمه «نسخة من …» — والأصل
                // لا يتغير (saveCopy يضيف ولا يستبدل).
                dispatch({
                  type: 'pricing/saveCopy',
                  account: {
                    id: `حساب-${Date.now()}`,
                    savedAt: new Date().toISOString(),
                    input: { ...live, extras: { ...live.extras, title: `نسخة من ${accountDisplayName(live, new Date().toISOString())}` } },
                  },
                });
                setToast({ text: 'حُفظت النسخة.' });
                setSheets((s) => ({ ...s, productEdit: null }));
                window.setTimeout(() => setToast(null), 3000);
              }}
            />
            <ObjectRow
              danger
              leading={false}
              label="احذف الحساب"
              caption="لن يُحذف أي طلب أو منتج."
              onPress={() => setSheets((s) => ({ ...s, productEdit: 'confirmDelete' }))}
            />
          </div>
        </Sheet>
      ) : null}
      {/* تأكيد حذف الحساب (5.7): ثم يعود إلى القائمة، ومعه Toast
          «حُذف الحساب.» بلا تراجع — وحذف آخر حساب يعيد إلى الأداة والمدخل
          مختفٍ (معيار 31). */}
      {sheets.productEdit === 'confirmDelete' && savedOpen ? (
        <ConfirmSheet
          label="حذف هذا الحساب؟"
          caption="لن يُحذف أي طلب أو منتج."
          value="احذف الحساب"
          dismissLabel="رجوع"
          onPress={() => {
            const id = pricing.openSavedId!;
            const remaining = pricing.saved.filter((a) => a.id !== id).length;
            dispatch({ type: 'pricing/delete', id });
            setSheets((s) => ({ ...s, productEdit: null }));
            if (remaining > 0) {
              dispatch({ type: 'ui/navigate', screen: 'pricingSaved', kind: 'forward' });
            } else {
              dispatch({ type: 'pricing/openTool' });
            }
          }}
          onDismiss={() => setSheets((s) => ({ ...s, productEdit: 'more' }))}
        />
      ) : null}

      {/* الخروج بتغيير (5.8) — الحرس في ui/back يرفع exitAsk. */}
      {pricing.exitAsk ? (
        <ConfirmSheet
          label="تتجاهل التغييرات؟"
          caption="لم تُحفظ في حساباتك."
          value="تجاهل"
          dismissLabel="تابع التعديل"
          destructive={false}
          onPress={() => dispatch({ type: 'pricing/exitDiscard' })}
          onDismiss={() => dispatch({ type: 'pricing/exitAsk', ask: false })}
        />
      ) : null}
    </div>
    </AmountVisibilityProvider>
    </SimEdgeBack>
  );
}

/** صف «عند الحاجة» — ObjectRow بلا علامة كما في MICRO-TOOLS-1.0 (Surface
 *  density="list" من ObjectRow leading={false}): الاسم، وتحته التلميح،
 *  والضغط يعيد إلى سؤاله. كان زراً خاماً بقواعد شاشة (جولة المكوّنات). */
function DemandRow({ label, hint, onPress }: { label: string; hint?: string; onPress: () => void }) {
  return (
    <ObjectRow
      leading={false}
      label={label}
      {...(hint ? { caption: hint } : {})}
      onPress={onPress}
      data-sim-demand={label}
    />
  );
}
