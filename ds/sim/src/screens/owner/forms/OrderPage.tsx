/**
 * OrderPage.tsx — صفحة الطلب P-21 (جولة conf86 الجزء 2 — الشكل
 * بالقياس). المنطق: ux-final P-21 وجدول أزراره حسب انتقالات §6.
 * الشكل: MANAGE-COMPONENTS-SPECS-1.0 (4.3) ورموز المسافات:
 * --mds-layout-section-to-section بين الأقسام، و
 * --mds-layout-section-title-to-surface تحت العنوان، وكل مجموعة
 * صفوف داخل Surface فتتوحد حافة العنوان والسطح والشريط.
 *
 * النقاط الثماني (قياس getBoundingClientRect لا حضور النص):
 * (1) مسافات الأقسام من الرموز، (2) الصفوف داخل Surface بحواف
 * موحدة، (3) PaymentProgress على هامش المحتوى نفسه، (4) السعر
 * والربح صفان داخل قسم الدفع، (5) زر متتبّع واحد في الصفحة
 * وحده حسب حضور الطلب (tracked)، (6) «⋯» في رأس الورقة
 * (headerActions) وأزرار القائمة صفوف ObjectRow، (7) لا صف
 * «العميل» — الرأس هو الاسم والحالة ورقم الطلب تحته،
 * (8) اختبار المتصفح يقيس كل ذلك على 360 و320 وبخط 200%
 * للحالات الخمس.
 */
import { ActionBar, AmountField, Button, ConfirmSheet, EntityMark, OrderIcon, FundPicker, IconButton, Money, MovementRow, ObjectRow, ObjectSheet, PaymentProgress, Section, Sheet, StatusBadge, Surface, TextField, formatDuration,
} from '@micro/ds';
import { useState } from 'react';
import { useSim, useSimDispatch } from '../../../state/store';
import { FUNDS, MOVEMENT_OP_WORDS, SIM_TODAY, fundBalance, orderPaid, orderSaleFigures } from '../../../data';
import { dinarText, moneyText as fmt } from '../../parts';
import { dateDisplay, time12 } from '../../../format';
import type { FundId, Movement, Order } from '../../../data/types';

/** كلمات الحالة ونبرتها لشارة StatusBadge (ن-خ23). */
const STATUS_META: Record<string, { tone: 'neutral' | 'info' | 'done' | 'waiting' | 'problem'; word: string }> = {
  scheduled: { tone: 'neutral', word: 'قادم' },
  overdue: { tone: 'waiting', word: 'متأخر' },
  deliveredUnpaid: { tone: 'waiting', word: 'مُسلّم – بانتظار الدفع' },
  completed: { tone: 'done', word: 'مكتمل' },
  cancelled: { tone: 'problem', word: 'ملغى' },
};

/** إجراء مرتبط بشريط الأساسي أو بقائمة ⋯ في الرأس. */
type OrderAction =
  | { kind: 'deliver' }
  | { kind: 'collect' }
  | { kind: 'prepay' }
  | { kind: 'cancel' }
  | { kind: 'return' }
  | { kind: 'writeoff' }
  | { kind: 'priceFix' }
  | { kind: 'undoDelivery' }
  | { kind: 'edit' };

/** جدول أزرار P-21: الأساسي حسب الحالة، والثانوية في ⋯.
 *  زر المتتبّع ليس هنا — مكانه الوحيد جسم الصفحة (النقطة 5).
 *  «احجز توصيلاً» وحده يبقى ظاهرًا ثانويًا في الجسم. */
export function orderActions(
  order: Order,
  viewStatus: string,
  movements: readonly Movement[] = [],
): { primary: OrderAction | null; more: OrderAction[]; visible: OrderAction[] } {
  if (viewStatus === 'cancelled') {
    // ملغى: بلا أزرار مالية ولا قائمة — سطر الحالة وحده.
    return { primary: null, more: [], visible: [] };
  }
  if (viewStatus === 'scheduled' || viewStatus === 'overdue') {
    // «احجز توصيلاً» ليس في الجدول — زر ظاهر ثانوي في الجسم
    // بشروط O-14 (يقرأها الجسم مباشرة).
    return {
      primary: { kind: 'deliver' },
      more: [{ kind: 'prepay' }, { kind: 'cancel' }, { kind: 'edit' }],
      visible: [],
    };
  }
  // مُسلّم – بانتظار الدفع أو مكتمل — ج1-3: المتبقي من الحساب نفسه
  // (orderSaleFigures — الجولة الرابعة: السعر − المرتجع − المشطوب −
  // المقبوض الفعّال؛ كان orderPaid وحده فينسى المرتجع ويظهر زر تحصيل
  // على مسدَّد).
  const remaining = orderSaleFigures(order, movements)?.remaining ?? 0;
  const primary: OrderAction | null = remaining > 0 ? { kind: 'collect' } : null;
  const more: OrderAction[] = [{ kind: 'return' }];
  if (viewStatus === 'deliveredUnpaid') {
    more.push({ kind: 'priceFix' }, { kind: 'undoDelivery' });
    if (remaining > 0) more.push({ kind: 'writeoff' });
  }
  more.push({ kind: 'edit' });
  return { primary, more, visible: [] };
}

/** كلمات أفعال القائمة (بلا المتتبّع — النقطة 5). */
const ACTION_WORDS: Record<OrderAction['kind'], string> = {
  deliver: 'تم التسليم',
  collect: 'تحصيل',
  prepay: 'دفعة مقدمة',
  cancel: 'إلغاء',
  return: 'مرتجع',
  writeoff: 'لن يُحصَّل',
  priceFix: 'تصحيح السعر',
  undoDelivery: 'إلغاء التسليم',
  edit: 'تعديل',
};

const BOOK_WORD = 'احجز توصيلاً';

/** تاريخ التسليم الفعلي الحقيقي: من أول حركة deliver محفوظة. */
function deliveredOn(state: ReturnType<typeof useSim>, order: Order): string | null {
  const move = state.movements.find(
    (m) => m.saved && m.linkedOrderId === order.id && m.op === 'deliver',
  );
  return move ? move.date : null;
}

/** صفحة الطلب — تركبها ObjectSheetShell. */
export function OrderPage({ order, onDismiss }: { order: Order; onDismiss: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const [open, setOpen] = useState<OrderAction | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const viewStatus =
    order.status === 'scheduled'
      ? order.dueDate && order.dueDate < SIM_TODAY
        ? 'overdue'
        : 'scheduled'
      : order.status;
  const meta = STATUS_META[viewStatus] ?? STATUS_META.scheduled!;
  const price = order.price ?? 0;
  const movements = state.movements.filter((m) => m.saved && m.linkedOrderId === order.id);
  const { primary, more } = orderActions(order, viewStatus, state.movements);
  const delivered = order.status === 'completed' || order.status === 'deliveredUnpaid';
  const actualDate = delivered ? deliveredOn(state, order) : null;
  const remainderLine = state.debts.find(
    (d) => d.linkedOrderId === order.id && d.kind === 'saleRemainder' && !d.settled,
  );
  /* الجولة الرابعة (المتبقي من العمليات): الصفحة كلها تقرأ من الحساب
   * الواحد — orderSaleFigures — فلا فرق بينها وبين الخط المتزامن
   * و«مين عليه لك» و«يحتاجك» (خط الطلب المفتوح يدخل الحساب حتى
   * يُحصَّل بالاسم على خطوطه). */
  const figures = orderSaleFigures(order, state.movements, remainderLine?.id);
  const paid = figures?.collected ?? orderPaid(order, state.movements);
  const remainingDue = figures?.remaining ?? Math.max(0, price - paid);
  // ج1-4/S-REFUND-DUE: «مستحق للعميل» خط ردّ مفتوح على العميل
  // (customerRefund) وحده — لا صف «متبقٍ» معكوس بإشارة +.
  const refundDue = state.debts.find(
    (d) => d.linkedOrderId === order.id && d.kind === 'customerRefund' && !d.settled,
  );
  /* القرار 85 §2.5: «الزبون دفع أكثر» — المدفوع فوق
   *  السعر النهائي ولا خط ردّ مفتوحًا: «له عندك
   *  {المبلغ}» بترولي، بلا دائرة (ليس دينًا مسجّلًا). */
  const overpaid = Math.max(0, paid - price);
  // ج1-7: التاريخ المحفوظ (أول حركة للطلب) أو «—» — لا يُختلق
  // تاريخ اليوم لطلب بلا حركات.
  const registeredOn = movements.length > 0 ? movements[0]!.date : null;
  // النقطة 5: المتتبّع حسب حضور الطلب في القائمة (tracked) —
  // detrack يزيل الطلب فالحاضر مُتتبَّع، والملغى المحذوف يُعاد
  // بorder/track. كلمة واحدة في مكان واحد (جسم الصفحة).
  // ج1-5/T31: tracked = غير مخفي (العلامة على الطلب نفسه —
  // detrack يخفيه وtrack يعيده؛ orders يبقى كما هو).
  const tracked = !order.hiddenFromTracker;
  const bookable =
    (viewStatus === 'scheduled' || viewStatus === 'overdue') &&
    Boolean(order.location) &&
    !order.missing?.length &&
    !order.linkedDeliveryId;
  /* البند 264 (DIAGNOSIS): الإجراءات التي لا تُرسم لها ورقة هنا —
   * تعديل وإلغاء ومرتجع (تفتح أوراقها بمعرّف في طبقة الأوراق) وتسليم
   * لا يحتاج اسمًا (ينفّذ فورًا) — يعالجها الأب في onPress نفسه.
   * كانت فروع OrderActionSheet تستدعي onDismiss (setState الأب) ثم
   * ترسل openSheet أثناء عرض الابن، فيُؤجَّل تحديث الأب ويُعاد عرض
   * الابن والفعل ما زال مفتوحًا فيُرسل الفتح مرتين (StrictMode). */
  const deliverNeedsName = !order.customer?.trim() && orderPaid(order, state.movements) < price;
  const runAction = (a: OrderAction) => {
    setMenuOpen(false);
    if (a.kind === 'edit') {
      dispatch({ type: 'ui/openSheet', id: `editOrder:${order.id}` });
      return;
    }
    if (a.kind === 'cancel') {
      dispatch({ type: 'ui/openSheet', id: `cancelSale:${order.id}` });
      return;
    }
    if (a.kind === 'return') {
      dispatch({ type: 'ui/openSheet', id: `returnOrder:${order.id}` });
      return;
    }
    if (a.kind === 'deliver' && !deliverNeedsName) {
      dispatch({ type: 'order/deliver', id: order.id });
      return;
    }
    setOpen(a);
  };

  return (
    <ObjectSheet
      /* أمر المالك (جولة المكوّنات، البند 2هـ): تفاصيل الطلب تفتح
         بالارتفاع الكامل من أول مرة — variant="full" هو لوح التفاصيل
         الثابت (92%) الذي يركبه NotificationCenter؛ لا شاشة الكتابة. */
      variant="full"
      // القرار 83 (المنتج أولاً): العنوان الظاهر ما يبيعه
      // المشروع — content — وحده بلا رقم مكرر (conf92 ج2-1)،
      // والاسم المقروء للقارئ «{عنوان الطلب}، طلب {الرقم}»
      // (DIAGNOSIS-183) عبر accessibilityLabel المنفصل.
      label={order.content || `طلب ${order.id}`}
      accessibilityLabel={`${order.content || ''}، طلب ${order.id}`.replace(/^،/, '')}
      leading={
        <EntityMark size="lg">
          <OrderIcon size={28} />
        </EntityMark>
      }
      value={<span className="sim-order-number">طلب {order.id}</span>}
      trailing={<StatusBadge tone={meta.tone} label={meta.word} />}
      // conf90 ج1-1: «⋯» في headerActions — خارج منطقة سحب الورقة
      // (mds-sheet-grab) التي تلتقط المؤشر فلا يفتح شيء. زر حقيقي
      // focusable: Enter من لوحة المفاتيح يفتحه أيضًا.
      headerActions={
        more.length ? (
          <IconButton
            label="إجراءات"
            // ف1: use-press يستمع للوحة المفاتيح الآن — onPress وحده
            // يفتح بـEnter/Space أيضاً (29.1)، فحُذف onClick الج1-1.
            onPress={() => setMenuOpen(true)}
          >
            <span aria-hidden="true">⋯</span>
          </IconButton>
        ) : undefined
      }
      onDismiss={onDismiss}
    >
      <div className="sim-order-page">
        {/* القرار 83: اسم العميل سطر ثانوي في الجسم إن وُجد. */}
        {order.customer ? (
          <div className="sim-order-customer-line">{order.customer}</div>
        ) : null}

        {/* النقطة 1 و2: كل مجموعة صفوف داخل Surface — العنوان
            عند هامش الشاشة والسطح تحته بمسافة title-to-surface،
            وبين الأقسام section-to-section (رموز المكتبة). */}
        {/* النقطة 4: السعر النهائي والربح المتوقع صفان داخل قسم
            الدفع (لا قسمان بعنوان وصف بنفس الاسم). */}
        {price > 0 || remainderLine || order.cost != null ? (
          <Section label="الدفع">
            <Surface>
              {price > 0 ? (
                <PaymentProgress value={fmt(paid)} total={fmt(price)} />
              ) : null}
              {/* القرار 85 §2.5: المدفوع أخضر والباقي على
               *  الزبون أخضر — الصفان الجديدان تحت الشريط،
               *  والمعنى عبر direction وحده. */}
              {price > 0 && paid > 0 ? (
                <ObjectRow
                  label="المدفوع"
                  value={<Money value={fmt(paid)} direction="in" />}
                  leading={false}
                />
              ) : null}
              {price > 0 && remainingDue > 0 ? (
                <ObjectRow
                  /* الجولة الرابعة: الباقي من الحساب نفسه (السعر −
                   * المرتجع − المشطوب − المقبوض) لا سعرًا ناقص مدفوع
                   * فقط. */
                  label="الباقي على الزبون"
                  value={<Money value={fmt(remainingDue)} direction="in" />}
                  leading={false}
                />
              ) : null}
              {order.cost != null && price > 0 ? (
                <ObjectRow
                  label={price - order.cost < 0 ? 'تخسر' : 'الربح المتوقع'}
                  /* §2.5: الربح المتوقع أخضر، ومع الخسارة
                   *  أحمر بلا «−» (loss) وكلمة «تخسر». */
                  value={
                    <Money
                      value={fmt(Math.abs(price - order.cost))}
                      direction={price - order.cost < 0 ? 'loss' : 'in'}
                    />
                  }
                  leading={false}
                />
              ) : null}
              {refundDue ? (
                <ObjectRow
                  label="مستحق للزبون"
                  /* §2.5: مستحق للزبون ورُدّ للزبون بترولي. */
                  value={<Money value={fmt(refundDue.remaining)} direction="out" />}
                  leading={false}
                />
              ) : null}
              {overpaid > 0 && !refundDue ? (
                <ObjectRow
                  label="له عندك"
                  value={<Money value={fmt(overpaid)} direction="out" />}
                  leading={false}
                />
              ) : null}
            </Surface>
          </Section>
        ) : null}

        <Section label="التواريخ">
          <Surface>
            <ObjectRow
              label="تاريخ التسليم المخطط"
              value={<span>{order.dueDate ? (dateDisplay(order.dueDate) ?? '—') : '—'}</span>}
              leading={false}
            />
            {/* البند 3 (الجولة 4): وقت الطلب ومدته — يظهران مع التاريخ
                (بلا وقت لا سطر أصلاً: «بلا وقت» في القوائم وحده). */}
            {order.time ? (
              <ObjectRow
                label="وقت التسليم المخطط"
                value={<span>{time12(order.time) ?? '—'}</span>}
                leading={false}
              />
            ) : null}
            {order.time && order.durationMinutes ? (
              <ObjectRow
                label="المدة"
                value={<span>{formatDuration(order.durationMinutes)}</span>}
                leading={false}
              />
            ) : null}
            {actualDate ? (
              <ObjectRow
                label="تاريخ التسليم الفعلي"
                value={<span>{dateDisplay(actualDate) ?? '—'}</span>}
                leading={false}
              />
            ) : null}
            <ObjectRow
              label="تاريخ التسجيل"
              value={<span>{registeredOn ? (dateDisplay(registeredOn) ?? '—') : '—'}</span>}
              leading={false}
            />
          </Surface>
        </Section>

        {order.lines?.length ? (
          <Section label="البنود" caption={order.lines.length}>
            <Surface>
              {order.lines.map((l, i) => (
                <ObjectRow
                  key={i}
                  /* البندان 215 و216: الاسم يُقص بـ«…» وحده،
                     والكمية والوحدة («— 2 قطعة») تبقيان ظاهرتين
                     في نهاية العنوان أبدًا. */
                  label={l.product}
                  labelEnd={`— ${l.qty} ${l.unit}`}
                  value={l.price != null ? <Money value={fmt(l.price * l.qty)} /> : <span>—</span>}
                  leading={false}
                />
              ))}
            </Surface>
          </Section>
        ) : null}

        {/* ج1-8: «ملاحظة» للملاحظة الحقيقية وحدها — content هو
            عنوان الطلب؛ لا يُعرض قسم ملاحظة يكرره. */}
        {order.note && order.note !== order.content ? (
          <Section label="ملاحظة">
            <Surface>
              <ObjectRow label={order.note} leading={false} />
            </Surface>
          </Section>
        ) : null}

        {movements.length ? (
          <Section label="السجل المالي" caption={movements.length}>
            <Surface>
              {/* القرار 85 §2.5: السجل المالي مثل الحركات —
               *  MovementRow بالدائرة واللون من direction
               *  وحده (كانت صفوفًا نصية بلا دائرة). التاريخ
               *  وحده تحت المبلغ (time)، والصندوق في
               *  السطر الثاني مع نوع العملية. */}
              {movements.map((m) => {
                const opWord = MOVEMENT_OP_WORDS[m.op] ?? m.op;
                const fundName = m.fund ? FUNDS.find((f) => f.id === m.fund)?.name : undefined;
                return (
                  <MovementRow
                    key={m.id}
                    label={m.party ?? opWord}
                    caption={fundName ? `${opWord} · ${fundName}` : opWord}
                    value={fmt(m.amount)}
                    direction={m.type === 'in' ? 'in' : 'out'}
                    time={dateDisplay(m.date) ?? undefined}
                    onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${m.id}` })}
                  />
                );
              })}
            </Surface>
          </Section>
        ) : null}

        {/* ج1-5/T31: زر المتتبّع الوحيد (جدول P-21) — الظاهر
            «حذف من المتتبّع» (ح38: إخفاء فقط) والمخفي «إضافة
            إلى متتبّع الطلبات» (OP-TRACKER-ADD: يزيل العلامة). */}
        <div className="sim-order-tracker-row">
          <Button
            variant="text"
            onPress={() => {
              if (tracked) dispatch({ type: 'order/detrack', id: order.id });
              else dispatch({ type: 'order/track', id: order.id });
            }}
          >
            {tracked ? 'حذف من المتتبّع' : 'إضافة إلى متتبّع الطلبات'}
          </Button>
        </div>

        {/* «احجز توصيلاً» وحده ظاهر ثانويًا (O-14). */}
        {bookable ? (
          <div className="sim-order-book-row">
            <Button
              variant="secondary"
              onPress={() => {
                // O-14: ورقة اختيار السائق (driverPick:) — الاسم
                // والعنوان فقط بلا أي مبلغ (§0.6). الإغلاق أولًا
                // كي لا يصفّر إغلاق الورقةُ الحالية الورقةَ الجديدة.
                onDismiss();
                dispatch({ type: 'ui/openSheet', id: `driverPick:${order.id}` });
              }}
            >
              {BOOK_WORD}
            </Button>
          </div>
        ) : null}
      </div>

      {primary ? <ActionBar label={ACTION_WORDS[primary.kind]} onPress={() => runAction(primary)} /> : null}

      {/* النقطة 6: ورقة «إجراءات» — صفوف ObjectRow بمسافات
          الرموز (لا أزرارًا متلاصقة). */}
      {menuOpen ? (
        <Sheet label="إجراءات" onDismiss={() => setMenuOpen(false)} variant="choice">
          <div className="sim-sheet-rows">
            <Surface>
              {more.map((a) => (
                <ObjectRow
                  key={a.kind}
                  label={ACTION_WORDS[a.kind]}
                  leading={false}
                  onPress={() => runAction(a)}
                />
              ))}
            </Surface>
          </div>
        </Sheet>
      ) : null}



      {open ? (
        <OrderActionSheet
          order={order}
          action={open}
          remainder={remainingDue}
          onDismiss={() => setOpen(null)}
        />
      ) : null}
    </ObjectSheet>
  );
}

/** نوافذ الأفعال: P-68 دفعة مقدمة، وP-63 تحصيل مقفول على متبقي
 *  الطلب، وP-77 لن يُحصَّل، وP-76 تصحيح السعر، وP-75 إلغاء
 *  التسليم، وتسليم بلا اسم يحتاج خطوة الاسم؛ أما الإلغاء والمرتجع
 *  والتعديل فتفتح أوراقها من الأب (runAction — البند 264). */
function OrderActionSheet({
  order,
  action,
  remainder,
  onDismiss,
}: {
  order: Order;
  action: OrderAction;
  remainder: number;
  onDismiss: () => void;
}) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const [amountText, setAmountText] = useState('');
  /* قرار المالك (الدين لازم له اسم — الجولة 3): اسم التسليم
     والتصحيح المطلوبان في الشاشة نفسها حين يبقي مبلغ بلا اسم. */
  const [deliverName, setDeliverName] = useState('');
  const [fixName, setFixName] = useState('');
  const [fund, setFund] = useState<FundId>('cash');
  /* 12-sheet-or-page (الجولة 4 البند 5): من يكتب — شاشة كتابة كاملة
   *  size="full" و✕ فوق كتابة غير محفوظة يسأل أولاً (W07). المختصرات
   *  («إجراءات» و«لن يُحصَّل» و«إلغاء التسليم») ألواح قصيرة
   *  variant="choice". الحفظ يغلق الورقة بنفسه فلا سؤال بعده. */
  const [exitAsk, setExitAsk] = useState(false);
  const dirty = amountText !== '' || fixName !== '' || deliverName !== '';
  const askClose = () => (dirty ? setExitAsk(true) : onDismiss());
  const exitConfirm = exitAsk ? (
    <ConfirmSheet
      label="تترك ما كتبته؟"
      caption="لم يُحفظ بعد."
      value="اتركه"
      dismissLabel="أكمل الكتابة"
      destructive={false}
      onPress={onDismiss}
      onDismiss={() => setExitAsk(false)}
    />
  ) : null;
  const boxes = FUNDS.length;

  const filsOf = (t: string) => {
    const n = Number.parseFloat(t.replace(/,/g, ''));
    return Number.isFinite(n) ? Math.round(n * 1000) : NaN;
  };

  if (action.kind === 'prepay') {
    const amount = filsOf(amountText);
    const complete = Number.isFinite(amount) && amount > 0;
    return (
      <Sheet label="دفعة مقدمة" size="full" onDismiss={askClose}>
        <AmountField label="المبلغ" value={amountText} onChange={setAmountText} />
        {boxes > 1 ? (
          <FundPicker
            label="الصندوق"
            direction="in"
            items={FUNDS.map((f) => ({
              value: f.id,
              label: f.name,
              balance: fmt(fundBalance(state.movements, f.id)),
            }))}
            value={fund}
            onChange={(v) => setFund(v as FundId)}
          />
        ) : null}
        <ActionBar
          label="حفظ"
          disabled={!complete}
          onPress={() => {
            dispatch({
              type: 'movement/save',
              input: { type: 'in', op: 'prepayment', fund, amount, party: order.customer, note: 'دفعة مقدمة', linkedOrderId: order.id },
            });
            onDismiss();
          }}
        />
        {exitConfirm}
      </Sheet>
    );
  }

  if (action.kind === 'collect') {
    const amount = filsOf(amountText);
    const complete = Number.isFinite(amount) && amount > 0 && amount <= remainder;
    return (
      <Sheet label="تحصيل" size="full" onDismiss={askClose}>
        <AmountField
          label="المبلغ"
          value={amountText}
          onChange={setAmountText}
          caption={`المتبقي ${dinarText(fmt(remainder))}`}
        />
        {boxes > 1 ? (
          <FundPicker
            label="الصندوق"
            direction="in"
            items={FUNDS.map((f) => ({
              value: f.id,
              label: f.name,
              balance: fmt(fundBalance(state.movements, f.id)),
            }))}
            value={fund}
            onChange={(v) => setFund(v as FundId)}
          />
        ) : null}
        <ActionBar
          label="تحصيل"
          disabled={!complete}
          onPress={() => {
            dispatch({
              type: 'movement/save',
              input: { type: 'in', op: 'collect', fund, amount, party: order.customer, note: 'تحصيل', linkedOrderId: order.id },
            });
            onDismiss();
          }}
        />
        {exitConfirm}
      </Sheet>
    );
  }

  if (action.kind === 'writeoff') {
    return (
      <Sheet label="لن يُحصَّل" variant="choice" onDismiss={onDismiss}>
        <ObjectRow label={`سيُخصم ${fmt(remainder)} د من إيراد الطلب`} leading={false} />
        <ActionBar
          label="تأكيد"
          onPress={() => {
            const line = state.debts.find(
              (d) => d.linkedOrderId === order.id && d.kind === 'saleRemainder' && !d.settled,
            );
            if (line) dispatch({ type: 'debt/writeoff', debtId: line.id, amount: remainder });
            onDismiss();
          }}
        />
      </Sheet>
    );
  }

  if (action.kind === 'priceFix') {
    // قرار المالك (الدين لازم له اسم — الجولة 3): تصحيح السعر إلى
    // أعلى على بيع بلا اسم وبقي مبلغ — الاسم يُطلب في شاشة التصحيح
    // نفسها، وكل ما كُتب يبقى ولا يُحفظ أي جزء بلا اسم.
    const paidNow = orderPaid(order, state.movements);
    const newPrice = filsOf(amountText);
    const upward = Number.isFinite(newPrice) && newPrice > (order.price ?? 0);
    const nameRequired = upward && paidNow < newPrice && !order.customer?.trim();
    return (
      <Sheet label="تصحيح السعر" size="full" onDismiss={askClose}>
        <AmountField label="السعر النهائي" value={amountText} onChange={setAmountText} />
        {nameRequired ? (
          <>
            <TextField
              label="اسم الزبون"
              value={fixName}
              onChange={(v) => setFixName(v)}
              {...(fixName.trim().length === 0 ? { error: true } : {})}
            />
            {fixName.trim().length === 0 ? (
              <p className="sim-form-help sim-form-help--error">أدخل الاسم</p>
            ) : null}
          </>
        ) : null}
        <ActionBar
          label="حفظ"
          disabled={!Number.isFinite(newPrice) || newPrice <= 0 || (nameRequired && fixName.trim().length === 0)}
          onPress={() => {
            if (nameRequired && fixName.trim().length === 0) return;
            dispatch({
              type: 'order/priceFix',
              id: order.id,
              price: newPrice,
              ...(nameRequired ? { customer: fixName.trim() } : {}),
            });
            onDismiss();
          }}
        />
        {exitConfirm}
      </Sheet>
    );
  }

  if (action.kind === 'undoDelivery') {
    return (
      <Sheet label="إلغاء التسليم" variant="choice" onDismiss={onDismiss}>
        <ObjectRow label="سيُلغى الإيراد ويعود الطلب «قادماً»" leading={false} />
        <ActionBar
          label="تأكيد"
          onPress={() => {
            dispatch({ type: 'order/undoDelivery', id: order.id });
            onDismiss();
          }}
        />
      </Sheet>
    );
  }

  if (action.kind === 'edit' || action.kind === 'cancel' || action.kind === 'return') {
    // البند 264: هذه الأوراق يفتحها الأب بمعرّف في طبقة الأوراق
    // (runAction) — لا ورقة هنا ولا أثر جانبي أثناء العرض.
    return null;
  }
  if (action.kind === 'deliver') {
    // قرار المالك (الدين لازم له اسم — الجولة 3): تسليم بلا اسم
    // وبقي مبلغ يُطلب في شاشة التسليم نفسها — خطوة الاسم هنا. أما
    // التسليم الذي لا يحتاج اسمًا فينفّذه الأب فورًا (runAction).
    return (
      <Sheet label="تم التسليم" size="full" onDismiss={askClose}>
        <p className="sim-form-help">بقي على الطلب مبلغ — الاسم مطلوب للدين.</p>
        <TextField
          label="اسم الزبون"
          value={deliverName}
          onChange={(v) => setDeliverName(v)}
          {...(deliverName.trim().length === 0 ? { error: true } : {})}
        />
        {deliverName.trim().length === 0 ? (
          <p className="sim-form-help sim-form-help--error">أدخل الاسم</p>
        ) : null}
        <ActionBar
          label="تم التسليم"
          disabled={deliverName.trim().length === 0}
          onPress={() => {
            const name = deliverName.trim();
            if (!name) return;
            dispatch({ type: 'order/deliver', id: order.id, customer: name });
            onDismiss();
          }}
        />
        {exitConfirm}
      </Sheet>
    );
  }
  return null;
}

/** نصوص الحالة للصفحة (تصدير للاختبارات). */
export const ORDER_STATUS_WORDS: Record<string, string> = Object.fromEntries(
  Object.entries(STATUS_META).map(([k, v]) => [k, v.word]),
);
