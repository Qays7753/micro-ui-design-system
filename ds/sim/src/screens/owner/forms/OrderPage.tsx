/**
 * OrderPage.tsx — صفحة الطلب P-21: كل شي عن الطلب، وكل إجراء متاح
 * عليه حسب حالته. المرجع: micro-final/manage/ux-final.md P-21
 * (الأقسام 1–11 بترتيبه وجدول الأزرار حسب انتقالات §6)،
 * وtext-reference-final للنصوص، وMANAGE-COMPONENTS-SPECS 4.3
 * (نوافذ التأكيد). القرار 80: لا «اعتمد الطلب» ولا needsReview في
 * شاشات المالك — الزر الأساسي للمجدول «تم التسليم».
 *
 * الأقسام: الرأس (العميل + الحالة) · «المدفوع X من Y» بمكوّن
 * PaymentProgress · الربح المتوقع (فقط إذا عُرفت التكلفة — §8) ·
 * التواريخ (المخطط والفعلي بعد التسليم) · البنود (كمية + وحدة) ·
 * السعر النهائي · تكلفة التوصيل · الملاحظة · السجل المالي (صفوف
 * الحركات المرتبطة) · المتتبّع · شريط الإجراءات (زر أساسي واحد
 * حسب الحالة والباقي في قائمة ⋯).
 */
import {
  ActionBar,
  AmountField,
  Button,
  FundPicker,
  PaymentProgress,
  Sheet,
} from '@micro/ds';
import { useState } from 'react';
import { useSim, useSimDispatch } from '../../../state/store';
import { FUNDS, SIM_TODAY, fundBalance, orderPaid } from '../../../data';
import { moneyText, moneyText as fmt } from '../../parts';
import { dateDisplay } from '../../../format';
import type { FundId } from '../../../data/types';
import type { Order } from '../../../data/types';

const STATUS_WORDS: Record<string, string> = {
  scheduled: 'مجدول',
  overdue: 'متأخر',
  deliveredUnpaid: 'مُسلّم – بانتظار الدفع',
  completed: 'مكتمل',
  cancelled: 'ملغى',
};

/** حركات الطلب المرتبطة (السجل المالي — N-17). */
function orderMovements(state: ReturnType<typeof useSim>, id: string) {
  return state.movements.filter((m) => m.saved && m.linkedOrderId === id);
}

/** إجراء مرتبط بقائمة ⋯ أو بشريط الأساسي. */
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
  | { kind: 'trackerAdd' }
  | { kind: 'trackerRemove' }
  | { kind: 'bookDelivery' };

/** جدول أزرار P-21 حرفيًا: الأساسي حسب الحالة، والباقي في ⋯. */
export function orderActions(order: Order, viewStatus: string): { primary: OrderAction | null; more: OrderAction[] } {
  if (viewStatus === 'cancelled') {
    // ملغى: بلا أزرار مالية (سطر الحالة وحده — و«سداد» لخط الرد
    // إذا وُجد يظهر من صفوف المستحقات لا من هنا).
    return {
      primary: null,
      more: [{ kind: 'trackerAdd' }, { kind: 'trackerRemove' }],
    };
  }
  if (viewStatus === 'scheduled' || viewStatus === 'overdue') {
    // O-14 (توصيل 3.3): «احجز توصيلاً» على طلب مانج — مجدول
    // وله عنوان (site) وبلا نقص ولم يُحجز توصيله بعد؛ ينقل
    // الاسم والعنوان فقط، لا أي مبلغ (البند 173 — الزر الوحيد
    // الذي يجوز أن يبقى ظاهرًا ثانويًا في P-21).
    const bookable = Boolean(order.location) && !order.missing?.length && !order.linkedDeliveryId;
    const more: OrderAction[] = [
      { kind: 'prepay' },
      { kind: 'cancel' },
      { kind: 'edit' },
      { kind: 'trackerAdd' },
      { kind: 'trackerRemove' },
    ];
    if (bookable) more.unshift({ kind: 'bookDelivery' });
    return {
      primary: { kind: 'deliver' },
      more,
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
  more.push({ kind: 'edit' }, { kind: 'trackerAdd' }, { kind: 'trackerRemove' });
  return { primary, more };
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
  trackerAdd: 'إضافة إلى متتبّع الطلبات',
  trackerRemove: 'حذف من المتتبّع',
  bookDelivery: 'احجز توصيلاً',
};

/** صفحة الطلب — تركيبها ObjectSheetShell مكان فرع الطلب القديم. */
export function OrderPage({ order, onDismiss }: { order: Order; onDismiss: () => void }) {
  const state = useSim();
  const [open, setOpen] = useState<OrderAction | null>(null);
  const viewStatus =
    order.status === 'scheduled'
      ? (order.dueDate && order.dueDate < SIM_TODAY ? 'overdue' : 'scheduled')
      : order.status;
  const paid = orderPaid(order, state.movements);
  const price = order.price ?? 0;
  const movements = orderMovements(state, order.id);
  const { primary, more } = orderActions(order, viewStatus);
  const delivered = order.status === 'completed' || order.status === 'deliveredUnpaid';
  const remainderLine = state.debts.find((d) => d.linkedOrderId === order.id && d.kind === 'saleRemainder' && !d.settled);

  return (
    <Sheet
      label={`طلب ${order.id}`}
      variant="detail"
      onDismiss={onDismiss}
    >
      <div className="sim-sheet-rows">
        {/* 1. الرأس: العميل + الحالة */}
        <div className="sim-order-head">
          <span className="sim-order-head__name">{order.customer || 'بدون اسم'}</span>
          <span className="sim-order-head__status">{STATUS_WORDS[viewStatus] ?? viewStatus}</span>
        </div>

        {/* 2. الدفع: «المدفوع X من Y» بمكوّن PaymentProgress */}
        {price > 0 ? (
          <div className="sim-order-section">
            <p className="sim-form-help">{`المدفوع ${fmt(paid)} من ${fmt(price)}`}</p>
            <PaymentProgress value={moneyText(paid)} total={moneyText(price)} />
          </div>
        ) : null}

        {/* 4. التواريخ: المخطط والفعلي بعد التسليم */}
        <div className="sim-order-section">
          <p className="sim-form-help">{`تاريخ التسليم المخطط: ${order.dueDate ? (dateDisplay(order.dueDate) ?? '—') : '—'}`}</p>
          {delivered ? <p className="sim-form-help">تاريخ التسليم الفعلي: اليوم</p> : null}
        </div>

        {/* 5. البنود */}
        {order.lines?.length ? (
          <div className="sim-order-section">
            <p className="mds-amount-field-label mds-type-label">البنود</p>
            {order.lines.map((l, i) => (
              <p key={i} className="sim-form-help">{`${l.product} — ${l.qty} ${l.unit}`}</p>
            ))}
          </div>
        ) : null}

        {/* 6. السعر النهائي */}
        <div className="sim-order-section">
          <p className="sim-form-help">{`السعر النهائي: ${price > 0 ? `${fmt(price)} د` : '—'}`}</p>
        </div>

        {/* 8. الملاحظة */}
        {order.content ? (
          <div className="sim-order-section">
            <p className="mds-amount-field-label mds-type-label">ملاحظة</p>
            <p className="sim-form-help">{order.content}</p>
          </div>
        ) : null}

        {/* 9. السجل المالي — صفوف الحركات المرتبطة */}
        {movements.length ? (
          <div className="sim-order-section">
            <p className="mds-amount-field-label mds-type-label">السجل المالي</p>
            {movements.map((m) => (
              <p key={m.id} className="sim-form-help">{`${m.date} — ${m.type === 'in' ? 'داخل' : 'خارج'} ${fmt(m.amount)} د${m.fund ? ` · ${FUNDS.find((f) => f.id === m.fund)?.name}` : ''}`}</p>
            ))}
          </div>
        ) : null}

        {/* 10. المتتبّع: الطلب حاضر في المتتبّع ← «حذف من
            المتتبّع» (a.hide_tracker → P-78 confirm خارجيًا)،
            والمحذوف ← «إضافة إلى متتبّع الطلبات» (مباشر). */}
        <div className="sim-order-section">
          <Button variant="text" onPress={() => setOpen({ kind: 'trackerRemove' })}>
            حذف من المتتبّع
          </Button>
        </div>
      </div>

      {/* 11. شريط الإجراءات: زر أساسي واحد حسب الحالة (ت6)،
          والباقي في قائمة ⋯ (أزرارها تحت الشريط حسب جدول P-21). */}
      {primary ? (
        <ActionBar label={ACTION_WORDS[primary.kind]} onPress={() => setOpen(primary)} />
      ) : null}

      {/* قائمة ⋯ — أزرار الأفعال الثانوية حسب الحالة */}
      <div className="sim-order-more" aria-label="إجراءات">
        {more.map((a) => (
          <Button key={a.kind} variant="secondary" onPress={() => setOpen(a)}>
            {ACTION_WORDS[a.kind]}
          </Button>
        ))}
      </div>

      {open ? <OrderActionSheet order={order} action={open} remainder={remainderLine?.remaining ?? Math.max(0, price - paid)} onDismiss={() => setOpen(null)} /> : null}
    </Sheet>
  );
}

/** نوافذ الأفعال: P-68 دفعة مقدمة، وP-73/P-74 جاهزتان خارجيًا
 *  (تُفتحان من صفحة الطلب هنا عبر placement)، وP-77 لن يُحصَّل،
 *  وP-76 تصحيح السعر، وP-75 إلغاء التسليم، وP-63 تحصيل مقفول
 *  على متبقي الطلب. */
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
    // P-68 — دفعة مقدمة على طلب مجدول/متأخر.
    const amount = filsOf(amountText);
    const complete = Number.isFinite(amount) && amount > 0;
    return (
      <Sheet label="دفعة مقدمة" variant="form" onDismiss={onDismiss}>
        <AmountField label="المبلغ" value={amountText} onChange={setAmountText} />
        {boxes > 1 ? (
          <FundPicker
            label="الصندوق"
            direction="in"
            items={FUNDS.map((f) => ({ value: f.id, label: f.name, balance: fmt(fundBalance(state.movements, f.id)) }))}
            value={fund}
            onChange={(v) => setFund(v as FundId)}
          />
        ) : null}
        <ActionBar
          label="حفظ"
          disabled={!complete}
          onPress={() => {
            dispatch({ type: 'movement/save', input: { type: 'in', op: 'prepayment', fund, amount, party: order.customer, note: 'دفعة مقدمة', linkedOrderId: order.id } });
            onDismiss();
          }}
        />
      </Sheet>
    );
  }

  if (action.kind === 'collect') {
    // P-63 مقفولًا على متبقي الطلب (تحصيل أساسي بعد التسليم).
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
            items={FUNDS.map((f) => ({ value: f.id, label: f.name, balance: fmt(fundBalance(state.movements, f.id)) }))}
            value={fund}
            onChange={(v) => setFund(v as FundId)}
          />
        ) : null}
        <ActionBar
          label="تحصيل"
          disabled={!complete}
          onPress={() => {
            dispatch({ type: 'movement/save', input: { type: 'in', op: 'collect', fund, amount, party: order.customer, note: 'تحصيل', linkedOrderId: order.id } });
            onDismiss();
          }}
        />
      </Sheet>
    );
  }

  if (action.kind === 'writeoff') {
    // P-77 — لن يُحصَّل: خصم المتبقي من الإيراد (Q17).
    return (
      <Sheet label="لن يُحصَّل" variant="form" onDismiss={onDismiss}>
        <p className="sim-form-help">{`سيُخصم ${fmt(remainder)} د من إيراد الطلب.`}</p>
        <ActionBar
          label="تأكيد"
          onPress={() => {
            if (remainderLineId(order.id, state)) {
              dispatch({ type: 'debt/writeoff', debtId: remainderLineId(order.id, state)!, amount: remainder });
            }
            onDismiss();
          }}
        />
      </Sheet>
    );
  }

  if (action.kind === 'priceFix') {
    // P-76 — تصحيح السعر.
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
    // P-75 — إلغاء التسليم: يعود «مجدولًا» ويُلغى الإيراد.
    return (
      <Sheet label="إلغاء التسليم" variant="form" onDismiss={onDismiss}>
        <p className="sim-form-help">سيُلغى الإيراد ويعود الطلب «مجدولاً».</p>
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

  if (action.kind === 'edit') {
    // P-60 بوضع التعديل — تفتحه الصفحة الأم بمعرف الورقة.
    openParentSheet(dispatch, `editOrder:${order.id}`);
    onDismiss();
    return null;
  }

  if (action.kind === 'trackerAdd') {
    dispatch({ type: 'order/track', id: order.id });
    onDismiss();
    return null;
  }
  if (action.kind === 'trackerRemove') {
    dispatch({ type: 'order/detrack', id: order.id });
    onDismiss();
    return null;
  }

  if (action.kind === 'bookDelivery') {
    // O-14: ورقة اختيار السائق (المفضلون ثم كل السائقين) —
    // تنقل الاسم والعنوان فقط إلى O-05 (لا أي مبلغ — §0.6).
    openParentSheet(dispatch, `driverPick:${order.id}`);
    onDismiss();
    return null;
  }
  if (action.kind === 'cancel') {
    openParentSheet(dispatch, `cancelSale:${order.id}`);
    onDismiss();
    return null;
  }
  if (action.kind === 'return') {
    openParentSheet(dispatch, `returnOrder:${order.id}`);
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

/** فتح ورقة الصفحة الأم (نمط المحاكاة القائم: ui/openSheet). */
function openParentSheet(dispatch: ReturnType<typeof useSimDispatch>, id: string) {
  dispatch({ type: 'ui/openSheet', id });
}

/** معرف خط المتبقي للطلب. */
function remainderLineId(orderId: string, state: ReturnType<typeof useSim>): string | null {
  const d = state.debts.find((x) => x.linkedOrderId === orderId && x.kind === 'saleRemainder' && !x.settled);
  return d ? d.id : null;
}

/** نصوص الحالة للصفحة (تصدير للاختبارات والواجهات الأخرى). */
export const ORDER_STATUS_WORDS = STATUS_WORDS;
