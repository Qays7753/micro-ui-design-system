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
import { ActionBar, AmountField, Button, Checkbox, ConfirmSheet, DateLine, DateQuickChips, DurationPicker, formatDuration, FundPicker, Money, ObjectRow, QuantityStepper, SaveState, SegmentedControl, Sheet, TextField, TimePicker, } from '@micro/ds';
import { useMemo, useState } from 'react';
import { useSim, useSimDispatch } from '../../../state/store';
import { nextOrderId } from '../../../state/reducer';
import { FUNDS, SIM_TODAY, fundBalance } from '../../../data';
import type { FundId } from '../../../data/types';
import { dinarText, moneyText as fmt } from '../../parts';
import { displayToIso, isoToDisplay, time12 } from '../../../format';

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
  /* حساب UTC لا يتأثر بمنطقة الجهاز: التاريخ نص «YYYY-MM-DD» فالجمع
     على منتصف الليل UTC يعطي الغد نفسه في كل منطقة (نمط tomorrowIso
     في TodayScreen — ر4/بند 3: رقاقة «غداً» كانت تعطي اليوم نفسه على
     منطقة أمام UTC مثل +08:00 لأن منتصف الليل المحلي يسقط قبلها). */
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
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
  recon,
  onDispatch,
}: {
  onDone: () => void;
  /** وضع التعديل (من P-21): R-17 — تحديث مباشر بلا حركة. */
  editOrderId?: string;
  /** K3.3: «أضف طلباً ليوم X» يفتح النموذج بتاريخ X نفسه. */
  initialDate?: string;
  /** وضع المطابقة (من P-52): الفرق المكتشَف — التاريخ مقفل على
   *  اليوم، والزر الوحيد «حفظ وتم التسليم»، والتحصيل «المبلغ
   *  كاملاً» على صندوق الفرق (حُسم: G-21). */
  recon?: { fund: FundId; amount: number } | null;
  /** عدّاد الرصد في الاختبارات: كل dispatch يمر من هنا. */
  onDispatch?: () => void;
}) {
  const state = useSim();
  const dispatchRaw = useSimDispatch();
  const dispatch: typeof dispatchRaw = (action) => {
    onDispatch?.();
    return dispatchRaw(action);
  };
  const editOrder = editOrderId ? state.orders.find((o) => o.id === editOrderId) : undefined;
  const editingDelivered = editOrder
    ? editOrder.status === 'completed' || editOrder.status === 'deliveredUnpaid'
    : false;
  // وضع التعديل — الملغى: الحقول المتاحة اسم العميل وتاريخ
  // التسجيل والملاحظة فقط (R-17).
  const editingCancelled = editOrder ? editOrder.status === 'cancelled' : false;
  // وضع المطابقة: كله مقفل على قيم G-21.
  const reconMode = recon != null;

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
  /* 12-sheet-or-page (الجولة 4 البند 5): من يكتب — شاشة كتابة كاملة
   *  size="full" و✕ فوق كتابة غير محفوظة يسأل أولاً (W07) — لورقة
   *  البحث (كلمتها المكتوبة) وورقة تعديل البند (وصفه وسعره) والنموذج
   *  كله. الحفظ يغلق الورقة بنفسه فلا سؤال بعده. */
  const [pickAsk, setPickAsk] = useState(false);
  const [lineAsk, setLineAsk] = useState(false);
  const [dateIso, setDateIso] = useState<string>(editOrder?.dueDate ?? initialDate ?? SIM_TODAY);
  /* أمر المالك (الجولة 4، البند 3): وقت الطلب ومدته — حقلا اختيار (كان
   *  يحفظان null دائماً). المدة تظهر بعد اختيار وقت، ومسح الوقت
   *  يمسحها؛ القيمة دقائق منذ منتصف الليل (TimePicker) ودقائق مدة
   *  (DurationPicker) — والطلب يخزن 'HH:MM' وdurationMinutes. */
  const [timeMinutes, setTimeMinutes] = useState<number | undefined>(
    editOrder?.time ? clockToMinutes(editOrder.time) : undefined,
  );
  const [durationMinutes, setDurationMinutes] = useState<number | undefined>(editOrder?.durationMinutes ?? undefined);
  const [customer, setCustomer] = useState(editOrder?.customer ?? '');
  const [manualTotal, setManualTotal] = useState<string | null>(null);
  const [moneyAnswer, setMoneyAnswer] = useState<'none' | 'full' | 'part'>(
    reconMode ? 'full' : editOrderId ? 'none' : 'full',
  );
  const [partAmount, setPartAmount] = useState('');
  const [fund, setFund] = useState<FundId>(recon?.fund ?? 'cash');
  const [showMore, setShowMore] = useState(false);
  const [deliveryCost, setDeliveryCost] = useState('');
  const [deliveryFromPersonal, setDeliveryFromPersonal] = useState(false);
  /* conf92 ج2-5: «عنوان الطلب» حقل ظاهر بعد البنود — ما يكتبه
   *  المالك هو العنوان (ج2-6: إن كتبه لا يتغير بتعديل البنود)،
   *  وإن تُرك فارغًا يُشتق من البنود عند الحفظ. «ملاحظة» حقل
   *  منفصل تحت «إظهار المزيد» يُحفظ في order.note لا في العنوان. */
  const [title, setTitle] = useState(editOrder?.content ?? '');
  /** عنوان الطلب مكتوب بيد المالك؟ (لا يُعاد اشتقاقه عند التعديل) */
  const [titleTouched, setTitleTouched] = useState(false);
  const [note, setNote] = useState(editOrder?.note ?? '');
  const [error, setError] = useState<string | null>(null);
  /* 12-sheet-or-page (الجولة 4 البند 5): ✕ فوق النموذج غير المحفوظ
   *  يسأل أولاً (W07) — وبعد الحفظ لا يسأل (saved: الحفظ يغلق
   *  الورقة بنفسه). صورة البداية تُلتقط مرة عند التركيب. */
  const [formAsk, setFormAsk] = useState(false);
  const [saved, setSaved] = useState(false);
  const [initial] = useState(() => ({
    linesJson: JSON.stringify(lines), dateIso, timeMinutes, durationMinutes, customer,
    manualTotal, moneyAnswer, partAmount, fund, title, titleTouched, note, deliveryCost,
    deliveryFromPersonal,
  }));
  const dirty =
    JSON.stringify(lines) !== initial.linesJson || dateIso !== initial.dateIso ||
    timeMinutes !== initial.timeMinutes || durationMinutes !== initial.durationMinutes ||
    customer !== initial.customer || manualTotal !== initial.manualTotal ||
    moneyAnswer !== initial.moneyAnswer || partAmount !== initial.partAmount ||
    fund !== initial.fund || title !== initial.title || titleTouched !== initial.titleTouched ||
    note !== initial.note || deliveryCost !== initial.deliveryCost ||
    deliveryFromPersonal !== initial.deliveryFromPersonal;
  const askClose = () => (!saved && dirty ? setFormAsk(true) : onDone());

  const isFuture = dateIso > SIM_TODAY;
  // ── الأوضاع ──
  // المطابقة: التاريخ مقفل على اليوم، والزر الوحيد «حفظ وتم
  // التسليم»، والتحصيل كامل على صندوق الفرق، والسعر يطابق الفرق.
  // التعديل قبل التسليم: البنود والسعر والتاريخ تُعدّل (R-17 —
  // الحفظ تحديث مباشر بلا حركة). بعده: للقراءة. الملغى: العميل
  // وتاريخ التسجيل والملاحظة فقط.
  // G-21: المطابقة تقفل التاريخ والتحصيل وحدهما — البنود
  // والسعر يدخلان (المستخدم يسجّل ما باعه بالفرق المكتشَف).
  const linesEditable = !editingCancelled && !editingDelivered;
  const priceEditable = !editingCancelled && !editingDelivered;
  const dateEditable = !editingCancelled && !reconMode && !editingDelivered;
  const moneyLocked = reconMode || editingDelivered || editingCancelled;
  const computedTotal = lines.reduce((s, l) => s + Math.round(l.qty * l.unitPrice), 0);
  /* MICRO-R8 §6: السعر بلا بنود فارغ («اكتب السعر» placeholder) لا 0.000. */
  const priceFromLines = lines.length > 0 ? fmt(computedTotal) : '';
  const total = manualTotal !== null ? fils(manualTotal) : computedTotal;
  const totalValid = Number.isFinite(total) && total > 0;
  const knownCost = lines.every((l) => l.unitCost !== undefined);
  const expectedProfit = knownCost && totalValid ? total - lines.reduce((s, l) => s + Math.round(l.qty * (l.unitCost ?? 0)), 0) : null;
  // حقل الاسم ظاهر في وضع الطلب (اختياري الآن — قرار المالك
  // الجولة 3)، والإجبار فيه بيع مباشر بقي منه مبلغ فقط.
  const needsCustomer = isFuture;
  const remainder = totalValid ? Math.max(0, total - collectedNow()) : 0;
  function collectedNow(): number {
    if (moneyAnswer === 'none') return 0;
    if (moneyAnswer === 'full') return total;
    const p = fils(partAmount);
    return Number.isFinite(p) ? p : 0;
  }
/** القرار 83 (تفسير المنسق): عنوان الطلب من بنوده حين لم
 * يكتب المالك عنوانًا — بند وحيد بنصه، وأكثر: الأول و«N غيره». */
function linesTitle(lines: readonly SaleLine[]): string {
  if (!lines.length) return '';
  const first = lines[0]!;
  const base = `${first.qty} ${first.unit} ${first.desc}`.trim();
  return lines.length === 1 ? base : `${base} و${lines.length - 1} غيره`;
}

  const needsCustomerDirect = !isFuture && remainder > 0; // بقي مبلغ على بيع مباشر: الاسم إجباري
  /** حاول الحفظ والاسم ناقص؟ الخطأ «أدخل الاسم» عند الحقل نفسه،
   *  وكل ما كُتب يبقى ولا يُحفظ أي جزء. */
  const [nameMissing, setNameMissing] = useState(false);
  const collected = collectedNow();
  const boxes = FUNDS.length;
  const complete =
    lines.length > 0 &&
    totalValid &&
    // قرار المالك (الدين لازم له اسم — الجولة 3): شرط الاسم ليس
    // هنا — يُحسم في save() فتظهر محاولة الحفظ بلا اسم الخطأ
    // «أدخل الاسم» عند الحقل نفسه، وكل ما كُتب يبقى ولا يُحفظ
    // أي جزء. الباقي كما كان (الطلب غير المُسلَّم اسمه اختياري).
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
      <Sheet
        label="إضافة منتج"
        size="full"
        onDismiss={() => { if (pickQuery.trim() !== '') setPickAsk(true); else { setPicking(false); setPickQuery(''); } }}
      >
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
              {`${p.name} · ${dinarText(fmt(p.unitPrice))}`}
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
      {pickAsk ? (
        <ConfirmSheet
          label="تترك ما كتبته؟"
          caption="لم يُحفظ بعد."
          value="اتركه"
          dismissLabel="أكمل الكتابة"
          destructive={false}
          onPress={() => { setPicking(false); setPickQuery(''); setPickAsk(false); }}
          onDismiss={() => setPickAsk(false)}
        />
      ) : null}
      </Sheet>
    );
  }

  if (editingLine) {
    // ── P-62: تعديل البند — لهذا الطلب فقط (INV-7).
    /* ✕ فوق بند عُدِّل ولم يُحفظ يسأل أولاً (W07) — «حذف البند» فعل
     *  صريح فلا يسأل. */
    const stored = lines.find((l) => l.key === editingLine.key);
    const lineDirty =
      stored !== undefined &&
      (editingLine.desc !== stored.desc || editingLine.qty !== stored.qty ||
        editingLine.unit !== stored.unit || editingLine.unitPrice !== stored.unitPrice);
    return (
      <Sheet
        label="تعديل البند"
        size="full"
        onDismiss={() => (lineDirty ? setLineAsk(true) : setEditingLine(null))}
      >
        <p className="sim-form-help">التعديل لهذا الطلب فقط</p>
          <TextField label="الوصف" value={editingLine.desc} onChange={(v) => setEditingLine({ ...editingLine, desc: v })} />
          {/* ب1-2 (بند 213): الكمية عدد بلا عملة — QuantityStepper
              لا AmountField («1.000 د» كانت كميّة بعملة). الوحدة من
              البند نفسه (ن-خ18)، والكسور مسموحة (كغ 2.5). */}
          <QuantityStepper
            label="الكمية"
            value={editingLine.qty}
            fractional
            min={0}
            unit={editingLine.unit ?? undefined}
            onChange={(n) => {
              if (n > 0) setEditingLine({ ...editingLine, qty: n });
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
        <Button
          variant="text"
          onPress={() => {
            // «حذف البند» N-15 — الحذف هنا في P-62 لا في الصف (قرار المالك).
            setLines((ls) => ls.filter((l) => l.key !== editingLine.key));
            setEditingLine(null);
          }}
        >
          حذف البند
        </Button>
        <ActionBar
          label="حفظ"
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
        />
      {lineAsk ? (
        <ConfirmSheet
          label="تترك ما كتبته؟"
          caption="لم يُحفظ بعد."
          value="اتركه"
          dismissLabel="أكمل الكتابة"
          destructive={false}
          onPress={() => { setEditingLine(null); setLineAsk(false); }}
          onDismiss={() => setLineAsk(false)}
        />
      ) : null}
      </Sheet>
    );
  }

  const save = (deliverNow: boolean) => {
    if (!complete) return;
    // قرار المالك (الدين لازم له اسم): المحاولة بلا اسم والاسم
    // إجبارياً — «أدخل الاسم» عند الحقل، وكل ما كُتب يبقى، ولا
    // يُحفظ أي جزء (لا طلب ولا حركة ولا تسليم).
    if (needsCustomerDirect && customer.trim().length === 0) {
      setNameMissing(true);
      return;
    }
    /* الجولة 4 البند 4: بعد الحفظ قطعة «تم الحفظ» فوق Toast 5 ثوانٍ.
     * «عرض» فيها تفتح صفحة الطلب المحفوظ نفسه (SavedNotice — ورقة
     * object:‎<رقم الطلب>)؛ وفي التعديل لا «عرض»: صفحة الطلب نفسها
     * تحت النموذج المفتوح أصلاً (يُفتح التعديل منها وحده). */
    const notifySaved = (id: string | null) => {
      dispatch({
        type: 'savedNotice/show',
        label: 'تم الحفظ',
        ...(id ? { view: { sheet: `object:${id}` } } : {}),
      });
    };
    const orderId = editOrderId ?? null;
    // رقم الطلب الجديد بنمط الـreducer (تN فوق أعلى رقم للمشروع)
    // — الـreducer يعيّن الرقم نفسه؛ نوقّع رقم الطلب في الخطوة
    // التالية بقراءة أحدث طلب بعد الحفظ عبر تمريره من خطوة للتي
    // بعدها (الحركات مع order/deliver تُرسل في نفس النقرة).
    if (orderId) {
      // وضع التعديل — R-17: تحديث مباشر بلا أي حركة مالية.
      const patch: Parameters<typeof dispatch>[0] extends never ? never : {
        customer?: string | null;
        content?: string | null;
        note?: string;
        price?: number | null;
        dueDate?: string | null;
        time?: string | null;
        durationMinutes?: number | null;
        lines?: SaleLine[] extends never ? never : { product: string; qty: number; unit: string; price: number }[];
      } = {};
      patch.customer = customer.trim() || null;
      patch.content = titleTouched && title.trim() ? title.trim() : linesTitle(lines);
      patch.note = note.trim() || undefined;
      if (!editingCancelled) {
        if (totalValid) patch.price = total;
        if (dateEditable) {
          patch.dueDate = dateIso;
          // البند 3: الوقت والمدة يُعدَّلان قبل التسليم كما التاريخ (R-17).
          patch.time = timeMinutes !== undefined ? minutesToClock(timeMinutes) : null;
          patch.durationMinutes = timeMinutes !== undefined ? (durationMinutes ?? null) : null;
        }
        patch.lines = lines.map((l) => ({ product: l.desc, qty: l.qty, unit: l.unit, price: Math.round(l.unitPrice) }));
      }
      dispatch({ type: 'order/edit', id: orderId, patch });
      notifySaved(null);
      setSaved(true);
      onDone();
      return;
    }
    const orderInput = {
      customer: customer.trim(),
      // القرار 83: عنوان لم يكتبه المالك يُعرض من بنوده —
      // «2 كغ منسف»، ومع أكثر من بند «2 كغ منسف وN غيره».
      /* conf92 ج2-6: عنوان كتبه المالك يبقى كما هو؛ عنوان
       *  مشتق (لم يُلمس) والبنود تغيرت ⇒ يُشتق من البنود الجديدة. */
      content: titleTouched && title.trim() ? title.trim() : linesTitle(lines),
      note: note.trim() || undefined,
      price: total,
      dueDate: dateIso,
      // البند 3: الوقت والمدة المختاران (كانا null دائماً).
      time: timeMinutes !== undefined ? minutesToClock(timeMinutes) : null,
      durationMinutes: timeMinutes !== undefined ? (durationMinutes ?? null) : null,
      lines: lines.map((l) => ({ product: l.desc, qty: l.qty, unit: l.unit, price: Math.round(l.unitPrice) })),
    };
    // الجولة 3 البند 2: «حفظ وتم التسليم» فعل واحد — ينجح كله أو
    // لا يُحفظ شيء: حفظ + تحصيل + تسليم في dispatch واحد، ولا
    // فعلان متتاليان من الشاشة.
    if (deliverNow && !editOrderId) {
      // رقم الطلب الذي سيعيّنه الـreducer في saveDelivered نفسه —
      // «عرض» في قطعة الحفظ تفتح صفحة هذا الطلب.
      const newId = nextOrderId(state.orders, state.project);
      dispatch({
        type: 'order/saveDelivered',
        input: orderInput,
        ...(collected > 0 ? { collect: { fund, amount: collected } } : {}),
      });
      notifySaved(newId);
      setSaved(true);
      onDone();
      return;
    }
    if (!orderId) {
      dispatch({ type: 'order/save', input: orderInput });
    }
    // nextOrderId من الـreducer نفسه — نفس الرقم الذي سيعيّنه الحفظ.
    const id = orderId ?? nextOrderId(state.orders, state.project);
    // الدفعة/التحصيل: حركة منفصلة (spec-final: التسليم والتحصيل الفوري
    // عمليتان منفصلتان تُنشآن معًا) — في مسار الحفظ فقط (بلا تسليم).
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
    notifySaved(id);
    setSaved(true);
    onDone();
  };

  return (
    <Sheet
      label="بيع أو طلب"
      size="full"
      onDismiss={askClose}
    >
      {/* MICRO-R8 §6 (نموذج 6-time): جسم النموذج بشبكة النموذج sim-order-form. */}
      <div className="sim-sheet__body sim-order-form">
          {/* 2. البنود — R-17: للقراءة بعد التسليم وفي الملغى والمطابقة */}
          {lines.length > 0 || !editingCancelled ? (
            <span className="mds-amount-field-label mds-type-label">البنود</span>
          ) : null}
          {lines.length === 0 && linesEditable ? <p className="sim-form-help">أضف بنداً واحداً على الأقل.</p> : null}
          {lines.map((l) => {
            /* conf94 ب3 (جدول 1ج): سطر البند القابل للتعديل
               يصير ObjectRow — الوصف في label، والكمية والوحدة
               والمجموع في caption عقدة بمبلغ Money (و-2 بند 8)،
               والمجموع كذلك في value. الضغط يفتح التعديل قبل
               التسليم، وبعده صف قراءة بلا ضغط. */
            const lineTotal = Math.round(l.qty * l.unitPrice);
            const row = (
              <ObjectRow
                key={l.key}
                label={l.desc}
                caption={
                  <span>
                    {`${l.qty} ${l.unit} · `}
                    <Money value={fmt(lineTotal)} />
                  </span>
                }
                value={<Money value={fmt(lineTotal)} />}
                leading={false}
                onPress={linesEditable ? () => setEditingLine(l) : undefined}
              />
            );
            return row;
          })}
          {linesEditable ? (
            <Button variant="secondary" onPress={() => { setPicking(true); }}>إضافة منتج</Button>
          ) : null}

          {/* 3. السعر النهائي — قبل التسليم بس فقط (R-17) */}
          {!editingCancelled ? (
            priceEditable ? (
              /* MICRO-R8 §6: بلا بنود القيمة فارغة وفيها «اكتب السعر» لا
                 0.000، وصفر كتبه المستخدم يبقى صفراً؛ ومع البنود مجموعها. */
              <AmountField
                label="السعر النهائي"
                value={manualTotal ?? priceFromLines}
                placeholder="اكتب السعر"
                allowZero
                onChange={(v) => setManualTotal(v)}
                caption={expectedProfit !== null ? `الربح المتوقع ${dinarText(fmt(expectedProfit))}` : undefined}
              />
            ) : (
              <AmountField
                label="السعر النهائي"
                value={manualTotal ?? priceFromLines}
                placeholder="اكتب السعر"
                allowZero
                disabled
                caption={expectedProfit !== null ? `الربح المتوقع ${dinarText(fmt(expectedProfit))}` : undefined}
              />
            )
          ) : null}

          {/* 4. موعد التسليم (MICRO-R8 §6، نموذج 6-time): العنوان ثم رقاقات
              التاريخ (البند 171.3 — label الخاصية اسم وصول فقط، و171.4: بلا
              min — «اليوم أو قبله» بيع مباشر)، ثم سطر «أضف وقتاً» والمدة
              بجانبه. */}
          <div className="sim-order-when">
            <span className="mds-type-label">موعد التسليم</span>
            {dateEditable ? (
              <DateQuickChips
                label="موعد التسليم"
                items={[
                  { value: isoToDisplay(SIM_TODAY), label: 'اليوم' },
                  { value: isoToDisplay(nextDay(SIM_TODAY)), label: 'غداً' },
                ]}
                value={isoToDisplay(dateIso)}
                onChange={(v) => {
                  const iso = displayToIso(v);
                  setDateIso(iso);
                }}
              />
            ) : (
              // R-17 / G-21: مقفول — التاريخ بالأرقام للقراءة
              // (المطابقة: مقفول على تاريخ المطابقة = اليوم).
              <p className="sim-form-help">{`موعد التسليم: ${isoToDisplay(dateIso)}`}</p>
            )}

            {/* أمر المالك (الجولة 4، البند 3) ثم MICRO-R8 §6: وقت الطلب
                ومدته اختياريان — سطر «أضف وقتاً» يفتح لوح الساعات الكاملة
                (ضغطة تختار وتغلق، و«وقت آخر» ساعة الهاتف)، والمدة سطر
                «أضف مدة» يظهر بعد الوقت، و✕ يمسح الوقت والمدة معاً. بعد
                التسليم أو في الملغى والمطابقة: مقفولان كسطر قراءة. */}
            {dateEditable ? (
              <div className="sim-order-time">
                <TimePicker
                  quick
                  naturalWidth
                  label="أي ساعة؟"
                  value={timeMinutes}
                  onChange={(v) => {
                    setTimeMinutes(v);
                    if (v === undefined) setDurationMinutes(undefined);
                  }}
                />
                {timeMinutes !== undefined ? (
                  <DurationPicker quick naturalWidth label="المدة" value={durationMinutes} onChange={setDurationMinutes} />
                ) : null}
              </div>
            ) : editOrder?.time ? (
              <p className="sim-form-help">{`وقت التسليم: ${time12(editOrder.time) ?? ''}${editOrder.durationMinutes ? ` · ${formatDuration(editOrder.durationMinutes)}` : ''}`}</p>
            ) : null}
          </div>

          {/* 5. اسم العميل — الملغى: متاح دائمًا (R-17). الطلب:
              ظاهر اختياريًا. بيع مباشر بقي منه مبلغ: إجباري —
              «أدخل الاسم» عند الحقل نفسه، وكل ما كُتب يبقى. */}
          {editingCancelled || needsCustomer || needsCustomerDirect || showMore ? (
            <>
              <TextField
                label="اسم الزبون"
                value={customer}
                onChange={(v) => { setCustomer(v); setError(null); setNameMissing(false); }}
                {...(needsCustomerDirect && nameMissing && customer.trim().length === 0 ? { error: true } : {})}
              />
              {needsCustomerDirect && nameMissing && customer.trim().length === 0 ? (
                <p className="sim-form-help sim-form-help--error">أدخل الاسم</p>
              ) : null}
            </>
          ) : null}

          {/* 6. سؤال الفلوس حسب التاريخ — المطابقة: مقفل على
              «المبلغ كاملاً» بصندوق الفرق (G-21)؛ الملغى: بلا سؤال. */}
          {editingCancelled ? null : (
            <span className="mds-amount-field-label mds-type-label">
              {isFuture ? 'هل استلمت دفعة؟' : 'هل حصّلت مبلغاً الآن؟'}
            </span>
          )}
          {editingCancelled ? null : moneyLocked ? (
            // G-21: التحصيل مقفل كاملًا — سطر للمستخدم لا يتغير.
            <p className="sim-form-help">{`المبلغ كاملاً — ${FUNDS.find((f) => f.id === fund)?.name ?? 'الكاش'}`}</p>
          ) : (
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
          )}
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

          {/* conf92 ج2-5: عنوان الطلب — حقل ظاهر بعد البنود. */}
          <TextField
            label="عنوان الطلب"
            value={title}
            onChange={(v) => { setTitle(v); setTitleTouched(true); }}
          />
          <p className="sim-form-help">اختياري. إن تركته فارغاً نكتبه من البنود.</p>

          {/* 7. إظهار المزيد */}
          {!showMore && !editingCancelled ? (
            <Button variant="text" onPress={() => setShowMore(true)}>إظهار المزيد</Button>
          ) : (
            <>
              {!needsCustomer && !needsCustomerDirect && !editingCancelled ? (
                <TextField label="اسم الزبون" value={customer} onChange={(v) => setCustomer(v)} />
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
        </div>
        {/* 8. شريط الحفظ حسب التاريخ */}
        {/* «حفظ فقط» (a.save_only): للطلب المستقبلي فقط — ليس في
            المطابقة (زرها الوحيد «حفظ وتم التسليم» — G-21) ولا
            في التعديل (R-17: تحديث مباشر) ولا الملغى. */}
        {isFuture && !reconMode && !editOrder ? (
          <Button variant="secondary" disabled={!complete} onPress={() => save(false)}>حفظ فقط</Button>
        ) : null}
        {/* شريط الحفظ حسب الوضع — ActionBar مثبت أسفل الورقة (ت6).
            بعد التسليم: نموذج قراءة بلا شريط حفظ أصلًا (R-17). */}
        {editingDelivered && !reconMode ? null : (
          <ActionBar
            label={
              reconMode || (!isFuture && !editingDelivered)
                ? 'حفظ وتم التسليم'
                : 'حفظ'
            }
            disabled={!complete}
            onPress={() =>
              save(reconMode || (!isFuture && !editingDelivered) ? true : false)
            }
          />
        )}
        {formAsk ? (
          <ConfirmSheet
            label="تترك ما كتبته؟"
            caption="لم يُحفظ بعد."
            value="اتركه"
            dismissLabel="أكمل الكتابة"
            destructive={false}
            onPress={onDone}
            onDismiss={() => setFormAsk(false)}
          />
        ) : null}
      </Sheet>
    );
}

/** 'HH:MM' 24h → دقائق منذ منتصف الليل (قيمة TimePicker). */
function clockToMinutes(clock: string): number | undefined {
  const m = /(\d{1,2}):(\d{2})/.exec(clock);
  return m ? Number(m[1]) * 60 + Number(m[2]) : undefined;
}

/** دقائق منذ منتصف الليل → 'HH:MM' 24h (صيغة تخزين الطلب). */
function minutesToClock(minutes: number): string {
  return `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}`;
}
