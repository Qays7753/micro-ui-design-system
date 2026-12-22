/**
 * SaleOrderForm.tsx — نموذج «بيع أو طلب» P-60: نموذج واحد للطلب
 * والبيع المباشر — الفرق تاريخ التسليم فقط (اليوم أو قبله = بيع
 * مباشر، وبعد اليوم = طلب). المرجع: micro-final/manage/ux-final.md
 * P-60 (الحقول بالترتيب وشريط الحفظ حسب التاريخ)، وP-61 (إضافة
 * بند: يقبل وصفًا وسعرًا مكتوبين ويقترح من أوصاف البنود السابقة —
 * «منتجاتي» مؤجلة بالقرار)، وP-62 (تعديل البند لهذا الطلب فقط)،
 * وconcept §5.1 (السعر النهائي مجموع البنود قابل للتعديل، والربح
 * المتوقع عند معرفة التكلفة فقط)، وspec-final (OP-SALE-CREATE +
 * OP-DELIVER + تحصيل فوري حركة منفصلة، أو OP-PREPAYMENT للطلب).
 * الشكل: MANAGE 2.5 (LineItemRow بلا حذف في الصف) و4.1 (ورقة
 * النموذج: «إظهار المزيد» يحته الحقول الاختيارية، وزر أساسي واحد
 * بحسب التاريخ). يحل محل NewOrderSheet.
 */
import {
  AmountField,
  Button,
  Checkbox,
  DateLine,
  DateQuickChips,
  FundPicker,
  SaveState,
  SegmentedControl,
  TextField,
} from '@micro/ds';
import { useMemo, useState } from 'react';
import { useSim, useSimDispatch } from '../../../state/store';
import { nextOrderId } from '../../../state/reducer';
import { FUNDS, SIM_TODAY, fundBalance } from '../../../data';
import type { FundId } from '../../../data/types';
import { moneyText as fmt } from '../../parts';
import { displayToIso, isoToDisplay } from '../../../format';

/** بند الطلب: وصف، وكمية كسرية، ووحدة، وسعر وحدة. تكلفة الوحدة
 * اختيارية (لا ربح متوقع إلا بها — concept §5.1). */
export interface SaleLine {
  key: string;
  desc: string;
  qty: number;
  unit: string;
  unitPrice: number; // فلس
  unitCost?: number; // فلس — نصي بلا تكلفة
}

function fils(text: string): number {
  const n = Number.parseFloat(text.replace(/,/g, ''));
  return Number.isFinite(n) ? Math.round(n * 1000) : NaN;
}

function nextDay(iso: string): string {
  const d = new Date(`${iso}T00:00:00`);
  d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
}

let lineSeq = 0;
function newLine(desc: string, unitPrice: number): SaleLine {
  lineSeq += 1;
  return { key: `L${lineSeq}`, desc, qty: 1, unit: 'قطعة', unitPrice };
}

export function SaleOrderForm({
  onDone,
  editOrderId,
  initialDate,
}: {
  onDone: () => void;
  /** وضع التعديل (من P-21): R-17 — تحديث مباشر بلا حركة. */
  editOrderId?: string;
  /** K3.3: «أضف طلباً ليوم X» يفتح النموذج بتاريخ X نفسه. */
  initialDate?: string;
}) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const editOrder = editOrderId ? state.orders.find((o) => o.id === editOrderId) : undefined;
  const editingDelivered = editOrder ? editOrder.status === 'completed' || editOrder.status === 'deliveredUnpaid' : false;

  // أوصاف البنود السابقة (اقتراحات P-61): من طلبات المحاكاة — ما عدا
  // أسماء المنتجات النشطة (لها صفوفها الأولى في P-61 بالسعر والتكلفة).
  const activeProducts = useMemo(() => state.products.filter((p) => !p.archived), [state.products]);
  const knownDescs = useMemo(() => {
    const set = new Set<string>();
    for (const o of state.orders) for (const l of o.lines ?? []) set.add(l.product);
    return [...set].filter((d) => !activeProducts.some((p) => p.name === d));
  }, [state.orders, activeProducts]);

  const [lines, setLines] = useState<SaleLine[]>(() =>
    editOrder?.lines?.map((l, i) => ({ key: `E${i}`, desc: l.product, qty: l.qty, unit: l.unit, unitPrice: l.price ?? 0 })) ?? [],
  );
  const [picking, setPicking] = useState(false);
  const [pickQuery, setPickQuery] = useState('');
  const [editingLine, setEditingLine] = useState<SaleLine | null>(null);
  const [dateIso, setDateIso] = useState<string>(editOrder?.dueDate ?? initialDate ?? SIM_TODAY);
  const [customer, setCustomer] = useState(editOrder?.customer ?? '');
  const [manualTotal, setManualTotal] = useState<string | null>(null);
  const [moneyAnswer, setMoneyAnswer] = useState<'none' | 'full' | 'part'>('full');
  const [partAmount, setPartAmount] = useState('');
  const [fund, setFund] = useState<FundId>('cash');
  const [showMore, setShowMore] = useState(false);
  const [deliveryCost, setDeliveryCost] = useState('');
  const [deliveryFromPersonal, setDeliveryFromPersonal] = useState(false);
  const [note, setNote] = useState(editOrder?.content ?? '');
  const [error, setError] = useState<string | null>(null);

  const isFuture = dateIso > SIM_TODAY;
  const computedTotal = lines.reduce((s, l) => s + Math.round(l.qty * l.unitPrice), 0);
  const total = manualTotal !== null ? fils(manualTotal) : computedTotal;
  const totalValid = Number.isFinite(total) && total > 0;
  const knownCost = lines.every((l) => l.unitCost !== undefined);
  const expectedProfit = knownCost && totalValid ? total - lines.reduce((s, l) => s + Math.round(l.qty * (l.unitCost ?? 0)), 0) : null;
  const needsCustomer = isFuture; // للطلب إجباري؛ وللبيع المباشر إن بقِي مبلغ (spec-final OP-SALE-CREATE)
  const remainder = totalValid ? Math.max(0, total - collectedNow()) : 0;
  function collectedNow(): number {
    if (moneyAnswer === 'none') return 0;
    if (moneyAnswer === 'full') return total;
    const p = fils(partAmount);
    return Number.isFinite(p) ? p : 0;
  }
  const needsCustomerDirect = !isFuture && remainder > 0;
  const collected = collectedNow();
  const boxes = FUNDS.length;
  const complete =
    lines.length > 0 &&
    totalValid &&
    (isFuture ? customer.trim().length > 0 : true) &&
    (!needsCustomerDirect || customer.trim().length > 0) &&
    (isFuture ? moneyAnswer === 'none' || collected === 0 || collected <= total : collected <= total) &&
    (moneyAnswer !== 'part' || collected > 0) &&
    (!editingDelivered || true);

  if (picking) {
    // ── P-61: اختيار بند — بحث، والأوصاف السابقة، وصف «وصف نصي» للنص الحر.
    const q = pickQuery.trim();
    const matches = knownDescs.filter((d) => d.includes(q));
    // P-61-2: المنتجات النشطة المطابقة أولاً — الاسم + سعر البيع للوحدة.
    // المؤرشفة ما بتنقترح (ux-final P-61).
    const productMatches = activeProducts.filter((p) => p.name.includes(q));
    const productNames = new Set(productMatches.map((p) => p.name));
    return (
      <div className="sim-form-sheet" role="dialog" aria-label="اختيار بند">
        <h2 className="mds-type-title-section sim-form-sheet__title">إضافة منتج</h2>
        <div className="sim-sheet__body">
          <TextField
            label="البحث"
            placeholder="اكتب اسم المنتج أو الوصف"
            value={pickQuery}
            onChange={(v) => setPickQuery(v)}
          />
          {/* «ما في منتجات»: تلميح e.empty_products تحت البحث بلا زر —
              إضافة المنتجات من منتجاتي (P-22) وحدها (قرار المكان الواحد). */}
          {activeProducts.length === 0 ? (
            <p className="sim-form-help">لا توجد منتجات بعد. أضف منتجاً ليُقترح عليك عند البيع</p>
          ) : null}
          {productMatches.map((p) => (
            <Button
              key={p.id}
              variant="secondary"
              onPress={() => {
                // بند من منتجاتي — نسخة (P-61: الاسم والسعر والتكلفة)؛
                // بلا مكونات = تكلفة غير معروفة فلا ربح متوقع (§5.1).
                const cost = p.components.length > 0 ? p.components.reduce((sum, c) => sum + Math.max(0, c.cost), 0) : undefined;
                const line: SaleLine = { ...newLine(p.name, p.unitPrice), unit: p.unit || 'قطعة', ...(cost !== undefined ? { unitCost: cost } : {}) };
                setLines((ls) => [...ls, line]);
                setPicking(false);
                setPickQuery('');
                setEditingLine(line);
              }}
            >
              {`${p.name} · ${fmt(p.unitPrice)} د`}
            </Button>
          ))}
          {matches.filter((d) => !productNames.has(d)).map((d) => (
            <Button
              key={d}
              variant="secondary"
              onPress={() => {
                const line = newLine(d, 0);
                setLines((ls) => [...ls, line]);
                setPicking(false);
                setPickQuery('');
                setEditingLine(line);
              }}
            >
              {d}
            </Button>
          ))}
          {q && !matches.includes(q) && !productNames.has(q) ? (
            <Button
              variant="secondary"
              onPress={() => {
                // البند النصي يُضاف ويفتح P-62 فورًا: سعره يُدخل يدويًا
                // (concept §5.1) — بلا تكلفة متوقعة (لا ربح متوقع له).
                const line = newLine(q, 0);
                setLines((ls) => [...ls, line]);
                setPicking(false);
                setPickQuery('');
                setEditingLine(line);
              }}
            >
              {`${q} — وصف نصي`}
            </Button>
          ) : null}
          <Button variant="text" onPress={() => { setPicking(false); setPickQuery(''); }}>رجوع</Button>
        </div>
      </div>
    );
  }

  if (editingLine) {
    // ── P-62: تعديل البند — لهذا الطلب فقط (INV-7).
    return (
      <div className="sim-form-sheet" role="dialog" aria-label="تعديل البند">
        <h2 className="mds-type-title-section sim-form-sheet__title">تعديل البند</h2>
        <div className="sim-sheet__body">
          <p className="sim-form-help">التعديل لهذا الطلب فقط</p>
          <TextField label="الوصف" value={editingLine.desc} onChange={(v) => setEditingLine({ ...editingLine, desc: v })} />
          <AmountField
            label="الكمية"
            value={String(editingLine.qty)}
            onChange={(v) => {
              const n = Number.parseFloat(v);
              if (Number.isFinite(n) && n > 0) setEditingLine({ ...editingLine, qty: n });
            }}
          />
          <AmountField
            label="سعر البيع للوحدة"
            value={fmt(editingLine.unitPrice)}
            onChange={(v) => {
              const p = fils(v);
              if (Number.isFinite(p)) setEditingLine({ ...editingLine, unitPrice: p });
            }}
          />
          {error ? <p className="sim-form-help sim-form-help--error">{error}</p> : null}
          <div className="sim-form-sheet__actions">
            <Button
              variant="secondary"
              onPress={() => {
                // «حذف البند» N-15 — الحذف هنا في P-62 لا في الصف (قرار المالك).
                setLines((ls) => ls.filter((l) => l.key !== editingLine.key));
                setEditingLine(null);
              }}
            >
              حذف البند
            </Button>
            <Button
              variant="primary"
              onPress={() => {
                if (!(editingLine.qty > 0)) {
                  setError('الكمية يجب أن تكون أكبر من صفر'); // E-QTY
                  return;
                }
                if (!(editingLine.unitPrice > 0)) {
                  setError('أدخل سعر البيع للوحدة'); // E-UNIT-PRICE-REQUIRED
                  return;
                }
                setLines((ls) => ls.map((l) => (l.key === editingLine.key ? editingLine : l)));
                setEditingLine(null);
                setManualTotal(null); // السعر يُحسب من جديد
              }}
            >
              حفظ
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const save = (deliverNow: boolean) => {
    if (!complete) return;
    const orderId = editOrderId ?? null;
    // رقم الطلب الجديد بنمط الـreducer (تN فوق أعلى رقم للمشروع)
    // — الـreducer يعيّن الرقم نفسه؛ نوقّع رقم الطلب في الخطوة
    // التالية بقراءة أحدث طلب بعد الحفظ عبر تمريره من خطوة للتي
    // بعدها (الحركات مع order/deliver تُرسل في نفس النقرة).
    if (!orderId) {
      dispatch({
        type: 'order/save',
        input: {
          customer: customer.trim() || (needsCustomerDirect || isFuture ? '' : 'عميل نقدي'),
          content: note,
          price: total,
          dueDate: dateIso,
          time: null,
          durationMinutes: null,
          lines: lines.map((l) => ({ product: l.desc, qty: l.qty, unit: l.unit, price: Math.round(l.unitPrice) })),
        },
      });
    }
    // nextOrderId من الـreducer نفسه — نفس الرقم الذي سيعيّنه الحفظ.
    const id = orderId ?? nextOrderId(state.orders, state.project);
    // الدفعة/التحصيل: حركة منفصلة (spec-final: التسليم والتحصيل الفوري
    // عمليتان منفصلتان تُنشآن معًا).
    if (collected > 0) {
      dispatch({
        type: 'movement/save',
        input: {
          type: 'in',
          op: 'prepayment',
          fund,
          amount: collected,
          party: customer.trim() || null,
          note: isFuture ? 'دفعة مقدمة' : 'تحصيل فوري',
          linkedOrderId: id,
        },
      });
    }
    if (deliverNow) {
      dispatch({ type: 'order/deliver', id });
    }
    onDone();
  };

  return (
    <div className="sim-form-sheet" role="dialog" aria-label="بيع أو طلب">
      <h2 className="mds-type-title-section sim-form-sheet__title">بيع أو طلب</h2>
      <div className="sim-sheet__body">
        {/* 2. البنود */}
        <span className="mds-amount-field-label mds-type-label">البنود</span>
        {lines.length === 0 ? <p className="sim-form-help">أضف بنداً واحداً على الأقل.</p> : null}
        {lines.map((l) => (
          <button
            key={l.key}
            type="button"
            className="sim-sale-line"
            aria-label={`تعديل، ${l.desc}`}
            onClick={() => setEditingLine(l)}
          >
            <span className="sim-sale-line__desc">{l.desc}</span>
            <span className="sim-sale-line__meta">{`${l.qty} ${l.unit} · ${fmt(Math.round(l.qty * l.unitPrice))} د`}</span>
          </button>
        ))}
        <Button variant="secondary" onPress={() => { setPicking(true); }}>إضافة منتج</Button>

        {/* 3. السعر النهائي */}
        <AmountField
          label="السعر النهائي"
          value={manualTotal ?? fmt(computedTotal)}
          onChange={(v) => setManualTotal(v)}
          caption={expectedProfit !== null ? `الربح المتوقع ${fmt(expectedProfit)} د` : undefined}
        />

        {/* 4. تاريخ التسليم المخطط */}
        <DateQuickChips
          label="تاريخ التسليم المخطط"
          items={[
            { value: isoToDisplay(SIM_TODAY), label: 'اليوم' },
            { value: isoToDisplay(nextDay(SIM_TODAY)), label: 'غداً' },
          ]}
          min={isoToDisplay(SIM_TODAY)}
          value={isoToDisplay(dateIso)}
          onChange={(v) => {
            const iso = displayToIso(v);
            setDateIso(iso);
          }}
        />

        {/* 5. اسم العميل */}
        {needsCustomer || needsCustomerDirect || showMore ? (
          <TextField
            label="اسم العميل"
            value={customer}
            onChange={(v) => { setCustomer(v); setError(null); }}
            {...(needsCustomer && customer.trim().length === 0 ? { error: true } : {})}
          />
        ) : null}

        {/* 6. سؤال الفلوس حسب التاريخ */}
        <span className="mds-amount-field-label mds-type-label">
          {isFuture ? 'هل استلمت دفعة؟' : 'هل حصّلت مبلغاً الآن؟'}
        </span>
        <SegmentedControl
          label={isFuture ? 'هل استلمت دفعة؟' : 'هل حصّلت مبلغاً الآن؟'}
          value={moneyAnswer}
          onChange={(v) => setMoneyAnswer(v as 'none' | 'full' | 'part')}
          leading={
            isFuture
              ? [{ value: 'none', label: 'لا' }, { value: 'full', label: 'المبلغ كاملاً' }, { value: 'part', label: 'جزء' }]
              : [{ value: 'none', label: 'لا' }, { value: 'full', label: 'المبلغ كاملاً' }, { value: 'part', label: 'جزء' }]
          }
        />
        {moneyAnswer === 'part' ? (
          <AmountField label="مبلغ الجزء" value={partAmount} onChange={(v) => setPartAmount(v)} />
        ) : null}
        {collected > 0 && boxes > 1 ? (
          <FundPicker
            label="الصندوق"
            direction="in"
            items={FUNDS.map((f) => ({ value: f.id, label: f.name, balance: fmt(fundBalance(state.movements, f.id)) }))}
            value={fund}
            onChange={(v) => setFund(v as FundId)}
          />
        ) : null}

        {/* 7. إظهار المزيد */}
        {!showMore ? (
          <Button variant="text" onPress={() => setShowMore(true)}>إظهار المزيد</Button>
        ) : (
          <>
            {!needsCustomer && !needsCustomerDirect ? (
              <TextField label="اسم العميل" value={customer} onChange={(v) => setCustomer(v)} />
            ) : null}
            <AmountField
              label="تكلفة التوصيل التي دفعتها"
              value={deliveryCost}
              onChange={(v) => setDeliveryCost(v)}
            />
            {boxes > 1 ? (
              <Checkbox
                label="من مالي الشخصي"
                selected={deliveryFromPersonal}
                onChange={(v) => setDeliveryFromPersonal(v)}
              />
            ) : null}
            <Checkbox label="إضافة إلى متتبّع الطلبات" selected onChange={() => {}} />
            <DateLine value={SIM_TODAY} today={SIM_TODAY} />
            <TextField label="ملاحظة" value={note} onChange={(v) => setNote(v)} />
          </>
        )}

        {error ? <p className="sim-form-help sim-form-help--error">{error}</p> : null}
        <SaveState saveState="draft" />
        {/* 8. شريط الحفظ حسب التاريخ */}
        <div className="sim-form-sheet__actions">
          <Button variant="secondary" onPress={onDone}>رجوع</Button>
          {!isFuture && !editingDelivered ? (
            <Button variant="primary" disabled={!complete} onPress={() => save(true)}>حفظ وتم التسليم</Button>
          ) : (
            <Button variant="primary" disabled={!complete} onPress={() => save(false)}>حفظ</Button>
          )}
          {isFuture && complete ? (
            <Button variant="secondary" onPress={() => save(false)}>حفظ فقط</Button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
