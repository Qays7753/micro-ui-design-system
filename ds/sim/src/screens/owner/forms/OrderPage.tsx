/**
 * OrderPage.tsx — صفحة الطلب P-21 (الشكل بعد جولة الجزء 3):
 * الأقسام الإحدى عشر بترتيب المرجع، بمكوّنات المكتبة وحدها
 * (Section وObjectRow وMoney وStatusBadge وPaymentProgress).
 * المنطق: ux-final P-21 وجدول أزراره حسب انتقالات §6. الشكل:
 * MANAGE-COMPONENTS-SPECS-1.0 (4.3 تشريح الورقة). القرار 80:
 * لا «اعتمد الطلب» ولا needsReview في شاشات المالك.
 *
 * النقاط الثماني: (1) الحالة StatusBadge منفصلة في رأس الورقة،
 * (2) زر أساسي واحد والباقي في قائمة ⋯ في الرأس («احجز توصيلاً»
 * وحده يبقى ظاهرًا ثانويًا)، (3) زر متتبّع واحد حسب الحالة،
 * (4) «المدفوع X من Y» في PaymentProgress وحده، (5) الأقسام
 * Section وصفوف التفاصيل وMoney بمسافات الرموز، (6) تاريخ
 * التسليم الفعلي الحقيقي من حركة التسليم، (7) السجل المالي
 * بتاريخ العرض وكلمات المرجع، (8) الربح المتوقع مشروط
 * بالتكلفة، وتاريخ التسجيل، و«بدون اسم»، و«مستحق للعميل»،
 * وحالة الملغى.
 */
import {
  ActionBar,
  AmountField,
  Button,
  EntityMark,
  FundPicker,
  Money,
  ObjectRow,
  ObjectSheet,
  PaymentProgress,
  Section,
  Sheet,
  StatusBadge,
} from '@micro/ds';
import { useState } from 'react';
import { useSim, useSimDispatch } from '../../../state/store';
import { FUNDS, MOVEMENT_OP_WORDS, SIM_TODAY, fundBalance, orderPaid } from '../../../data';
import { moneyText, moneyText as fmt } from '../../parts';
import { dateDisplay } from '../../../format';
import type { FundId, Order } from '../../../data/types';

/** كلمات الحالة ونبرتها لشارة StatusBadge (ن-خ23). */
const STATUS_META: Record<string, { tone: 'neutral' | 'info' | 'done' | 'waiting' | 'problem'; word: string }> = {
  scheduled: { tone: 'neutral', word: 'مجدول' },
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
  | { kind: 'edit' }
  | { kind: 'tracker' }
  | { kind: 'bookDelivery' };

/** جدول أزرار P-21 حرفيًا: الأساسي حسب الحالة، والباقي في ⋯.
 *  «احجز توصيلاً» وحده يبقى ظاهرًا ثانويًا (الجزء 3-2). */
export function orderActions(
  order: Order,
  viewStatus: string,
): { primary: OrderAction | null; more: OrderAction[]; visible: OrderAction[] } {
  const tracker: OrderAction = { kind: 'tracker' };
  if (viewStatus === 'cancelled') {
    // ملغى: بلا أزرار مالية (سطر الحالة وحده — «سداد» لخط الرد
    // إذا وُجد يظهر من صفوف المستحقات لا من هنا).
    return { primary: null, more: [], visible: [tracker] };
  }
  if (viewStatus === 'scheduled' || viewStatus === 'overdue') {
    // O-14 (توصيل 3.3): الحجز لمجدول/متأخر له عنوان وبلا نقص
    // وبلا حجز سابق — ينقل الاسم والعنوان فقط لا أي مبلغ.
    const bookable = Boolean(order.location) && !order.missing?.length && !order.linkedDeliveryId;
    const visible: OrderAction[] = bookable ? [{ kind: 'bookDelivery' }] : [];
    return {
      primary: { kind: 'deliver' },
      more: [{ kind: 'prepay' }, { kind: 'cancel' }, { kind: 'edit' }, tracker],
      visible,
    };
  }
  // مُسلّم – بانتظار الدفع أو مكتمل
  const remaining = (order.price ?? 0) - orderPaid(order, []);
  const primary: OrderAction | null = remaining > 0 ? { kind: 'collect' } : null;
  const more: OrderAction[] = [{ kind: 'return' }];
  if (viewStatus === 'deliveredUnpaid') {
    more.push({ kind: 'priceFix' }, { kind: 'undoDelivery' });
    if (remaining > 0) more.push({ kind: 'writeoff' });
  }
  more.push({ kind: 'edit' }, tracker);
  return { primary, more, visible: [] };
}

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
  tracker: 'حذف من المتتبّع',
  bookDelivery: 'احجز توصيلاً',
};

/** تاريخ التسليم الفعلي الحقيقي: من أول حركة deliver محفوظة
 *  مرتبطة بالطلب (لا نصًا ثابتًا — الجزء 3-6). */
function deliveredOn(state: ReturnType<typeof useSim>, order: Order): string | null {
  const move = state.movements.find(
    (m) => m.saved && m.linkedOrderId === order.id && m.op === 'deliver',
  );
  return move ? move.date : null;
}

/** صفحة الطلب — تركبها ObjectSheetShell مكان فرع الطلب القديم. */
export function OrderPage({ order, onDismiss }: { order: Order; onDismiss: () => void }) {
  const state = useSim();
  const [open, setOpen] = useState<OrderAction | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const viewStatus =
    order.status === 'scheduled'
      ? order.dueDate && order.dueDate < SIM_TODAY
        ? 'overdue'
        : 'scheduled'
      : order.status;
  const meta = STATUS_META[viewStatus] ?? STATUS_META.scheduled!;
  const paid = orderPaid(order, state.movements);
  const price = order.price ?? 0;
  const movements = state.movements.filter((m) => m.saved && m.linkedOrderId === order.id);
  const { primary, more, visible } = orderActions(order, viewStatus);
  const delivered = order.status === 'completed' || order.status === 'deliveredUnpaid';
  const actualDate = delivered ? deliveredOn(state, order) : null;
  // «مستحق للعميل» (الجزء 3-8): خط المتبقي المرتبط غير المسدد.
  const remainderLine = state.debts.find(
    (d) => d.linkedOrderId === order.id && d.kind === 'saleRemainder' && !d.settled,
  );
  // تاريخ التسجيل (الجزء 3-8): أول حركة مرتبطة بالطلب إن
  // وُجدت، وإلا اليوم — الطلب الجديد يُسجَّل يوم فتحه.
  const registeredOn =
    movements.length > 0 ? (movements[0]!.date) : SIM_TODAY;

  return (
    <ObjectSheet
      label={`طلب ${order.id}`}
      leading={<EntityMark size="lg" value={order.customer || 'بدون اسم'} />}
      value={price > 0 ? <Money value={fmt(price)} /> : undefined}
      trailing={<StatusBadge tone={meta.tone} label={meta.word} />}
      onDismiss={onDismiss}
    >
      <div className="sim-sheet-rows">
        {/* 1. الرأس: العميل (أو «بدون اسم») — والحالة شارة
            منفصلة في رأس الورقة (الجزء 3-1). */}
        <ObjectRow label={order.customer || 'بدون اسم'} caption="العميل" leading={false} />

        {/* 2. الدفع: «المدفوع X من Y» — PaymentProgress وحده
            (الجزء 3-4: بلا سطر نصي مكرر). */}
        {price > 0 ? (
          <Section label="الدفع">
            <PaymentProgress value={moneyText(paid)} total={moneyText(price)} />
            {remainderLine ? (
              <ObjectRow
                label="مستحق للعميل"
                value={<Money value={fmt(remainderLine.remaining)} flow="in" />}
                leading={false}
              />
            ) : null}
          </Section>
        ) : null}

        {/* 3. الربح المتوقع: يظهر فقط إذا عُرفت التكلفة (§8). */}
        {order.cost != null && price > 0 ? (
          <Section label="الربح المتوقع">
            <ObjectRow
              label="الربح المتوقع"
              value={<Money value={fmt(price - order.cost)} flow="in" />}
              leading={false}
            />
          </Section>
        ) : null}

        {/* 4. التواريخ: المخطط، والفعلي الحقيقي بعد التسليم
            (الجزء 3-6)، وتاريخ التسجيل (الجزء 3-8). */}
        <Section label="التواريخ">
          <ObjectRow
            label="تاريخ التسليم المخطط"
            value={<span>{order.dueDate ? (dateDisplay(order.dueDate) ?? '—') : '—'}</span>}
            leading={false}
          />
          {actualDate ? (
            <ObjectRow
              label="تاريخ التسليم الفعلي"
              value={<span>{dateDisplay(actualDate) ?? '—'}</span>}
              leading={false}
            />
          ) : null}
          <ObjectRow
            label="تاريخ التسجيل"
            value={<span>{dateDisplay(registeredOn) ?? '—'}</span>}
            leading={false}
          />
        </Section>

        {/* 5. البنود — الوصف والكمية والوحدة والسعر (MANAGE 2.5). */}
        {order.lines?.length ? (
          <Section label="البنود" caption={order.lines.length}>
            {order.lines.map((l, i) => (
              <ObjectRow
                key={i}
                label={`${l.product} — ${l.qty} ${l.unit}`}
                value={l.price != null ? <Money value={fmt(l.price * l.qty)} /> : <span>—</span>}
                leading={false}
              />
            ))}
          </Section>
        ) : null}

        {/* 6. السعر النهائي */}
        <Section label="السعر النهائي">
          <ObjectRow
            label="السعر النهائي"
            value={price > 0 ? <Money value={fmt(price)} /> : <span>—</span>}
            leading={false}
          />
        </Section>

        {/* 8. الملاحظة (إذا وُجدت) */}
        {order.content ? (
          <Section label="ملاحظة">
            <ObjectRow label={order.content} leading={false} />
          </Section>
        ) : null}

        {/* 9. السجل المالي — بتاريخ العرض وكلمات المرجع
            (الجزء 3-7: لا «داخل/خارج» ولا تاريخ ISO). */}
        {movements.length ? (
          <Section label="السجل المالي" caption={movements.length}>
            {movements.map((m) => (
              <ObjectRow
                key={m.id}
                label={`${MOVEMENT_OP_WORDS[m.op] ?? m.op} · ${dateDisplay(m.date) ?? '—'}`}
                value={<Money value={fmt(m.amount)} flow={m.type === 'in' ? 'in' : 'out'} />}
                caption={m.fund ? FUNDS.find((f) => f.id === m.fund)?.name : undefined}
                leading={false}
              />
            ))}
          </Section>
        ) : null}

        {/* 10. المتتبّع — زر واحد حسب الحالة (الجزء 3-3). */}
        <Button variant="text" onPress={() => setOpen({ kind: 'tracker' })}>
          {viewStatus === 'cancelled' ? 'إضافة إلى متتبّع الطلبات' : 'حذف من المتتبّع'}
        </Button>

        {/* «احجز توصيلاً» وحده ظاهر ثانويًا (الجزء 3-2). */}
        {visible.map((a) => (
          <Button key={a.kind} variant="secondary" onPress={() => setOpen(a)}>
            {ACTION_WORDS[a.kind]}
          </Button>
        ))}
      </div>

      {/* 11. شريط الإجراءات: أساسي واحد حسب الحالة (ت6). */}
      {primary ? <ActionBar label={ACTION_WORDS[primary.kind]} onPress={() => setOpen(primary)} /> : null}

      {/* قائمة ⋯ — زر نصي بعد صف العميل، يفتح ورقة الأفعال
          الثانوية كاملة (الجزء 3-2: لا تكديس ظاهر). */}
      {more.length ? (
        <Button variant="text" onPress={() => setMenuOpen(true)} aria-label="إجراءات">
          ⋯ إجراءات أخرى
        </Button>
      ) : null}

      {menuOpen ? (
        <Sheet label="إجراءات" onDismiss={() => setMenuOpen(false)} variant="form">
          <div className="sim-sheet-rows">
            {more.map((a) => (
              <Button
                key={a.kind}
                variant="secondary"
                onPress={() => {
                  setMenuOpen(false);
                  setOpen(a);
                }}
              >
                {ACTION_WORDS[a.kind]}
              </Button>
            ))}
          </div>
        </Sheet>
      ) : null}

      {open ? (
        <OrderActionSheet
          order={order}
          action={open}
          remainder={remainderLine?.remaining ?? Math.max(0, price - paid)}
          onDismiss={() => setOpen(null)}
        />
      ) : null}
    </ObjectSheet>
  );
}

/** نوافذ الأفعال: P-68 دفعة مقدمة، وP-63 تحصيل مقفول على متبقي
 *  الطلب، وP-77 لن يُحصَّل، وP-76 تصحيح السعر، وP-75 إلغاء
 *  التسليم؛ والإلغاء والمرتجع والتعديل والحجز تفتح أوراقها
 *  (cancelSale: وreturnOrder: وeditOrder: وdriverPick:). */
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
  const [fund, setFund] = useState<FundId>('cash');
  const boxes = FUNDS.length;

  const filsOf = (t: string) => {
    const n = Number.parseFloat(t.replace(/,/g, ''));
    return Number.isFinite(n) ? Math.round(n * 1000) : NaN;
  };

  if (action.kind === 'prepay') {
    const amount = filsOf(amountText);
    const complete = Number.isFinite(amount) && amount > 0;
    return (
      <Sheet label="دفعة مقدمة" variant="form" onDismiss={onDismiss}>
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
      </Sheet>
    );
  }

  if (action.kind === 'collect') {
    const amount = filsOf(amountText);
    const complete = Number.isFinite(amount) && amount > 0 && amount <= remainder;
    return (
      <Sheet label="تحصيل" variant="form" onDismiss={onDismiss}>
        <AmountField
          label="المبلغ"
          value={amountText}
          onChange={setAmountText}
          caption={`المتبقي ${fmt(remainder)} د`}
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
      </Sheet>
    );
  }

  if (action.kind === 'writeoff') {
    return (
      <Sheet label="لن يُحصَّل" variant="form" onDismiss={onDismiss}>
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
    return (
      <Sheet label="تصحيح السعر" variant="form" onDismiss={onDismiss}>
        <AmountField label="السعر النهائي" value={amountText} onChange={setAmountText} />
        <ActionBar
          label="حفظ"
          disabled={!Number.isFinite(filsOf(amountText)) || filsOf(amountText) <= 0}
          onPress={() => {
            dispatch({ type: 'order/edit', id: order.id, patch: { price: filsOf(amountText) } });
            onDismiss();
          }}
        />
      </Sheet>
    );
  }

  if (action.kind === 'undoDelivery') {
    return (
      <Sheet label="إلغاء التسليم" variant="form" onDismiss={onDismiss}>
        <ObjectRow label="سيُلغى الإيراد ويعود الطلب «مجدولاً»" leading={false} />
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

  if (action.kind === 'tracker') {
    // متتبّع واحد حسب الحالة (الجزء 3-3): الحاضر يُحذف والملغى يُعاد.
    if (order.status === 'cancelled') {
      dispatch({ type: 'order/track', id: order.id });
    } else {
      dispatch({ type: 'order/detrack', id: order.id });
    }
    onDismiss();
    return null;
  }

  if (action.kind === 'bookDelivery') {
    // O-14: ورقة اختيار السائق — الاسم والعنوان فقط بلا أي مبلغ.
    dispatch({ type: 'ui/openSheet', id: `driverPick:${order.id}` });
    onDismiss();
    return null;
  }

  if (action.kind === 'edit') {
    dispatch({ type: 'ui/openSheet', id: `editOrder:${order.id}` });
    onDismiss();
    return null;
  }
  if (action.kind === 'cancel') {
    dispatch({ type: 'ui/openSheet', id: `cancelSale:${order.id}` });
    onDismiss();
    return null;
  }
  if (action.kind === 'return') {
    dispatch({ type: 'ui/openSheet', id: `returnOrder:${order.id}` });
    onDismiss();
    return null;
  }
  if (action.kind === 'deliver') {
    dispatch({ type: 'order/deliver', id: order.id });
    onDismiss();
    return null;
  }
  return null;
}

/** نصوص الحالة للصفحة (تصدير للاختبارات والواجهات الأخرى). */
export const ORDER_STATUS_WORDS: Record<string, string> = Object.fromEntries(
  Object.entries(STATUS_META).map(([k, v]) => [k, v.word]),
);
