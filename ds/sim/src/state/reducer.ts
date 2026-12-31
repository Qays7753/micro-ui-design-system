/**
 * The reducer — every action the simulation performs, pure. The journeys'
 * own expected errors live here as safe no-ops (the UI validates first; the
 * reducer never trusts its input twice): a transfer between the same fund
 * never happens, an over-payment never lands, delivering twice is recorded
 * once, and accepting one quote retires the others (السؤال 12).
 */
import { SIM_TODAY, orderPaid, fundBalance, computedDebts, namelessReopenedBy, redistributeDebtCredits, priorDebtBlockers, syncSaleDebts, nextDebtId } from '../data';
import type { Delivery, Debt, FundId, Listing, Movement, MovementEdit, Order, OrderStatus } from '../data/types';
import { tipDaysOk } from './inviteEligibility';
import { initialState, initialTasks, initialUi } from './initial';
import { TASKS } from '../tasks/tasks';
import type { SimAction, SimState } from './types';
import { cancelSaleEffect, deliverEffect, returnEffect, writeoffEffect } from './manageOps';
import type { OpEffect, RefundChoice } from './manageOps';
import { collectPay, expense, ownerMoney, transfer } from './ownerForms';
import type { CollectPayInput, ExpenseInput, NewDebt, OwnerMoneyInput, TransferInput } from './ownerForms';
import { MARKET_BROWSE_SCREENS } from './types';
/* البند 212ج: النوع بimport type بدل شرح import() الداخلي. */
import type { PaymentOccurrence } from './paymentSchedule';
import { deliveryReducer } from '../delivery/reducer';
import { marketReducer } from './marketReducer';
import { occurrencesOf } from './paymentSchedule';
import { pricingReducer } from './pricingReducer';
import { enterProjectStage, firstBannerKind } from './projectStage';

const nowTime = (): string => '12:30';

/** Next movement id: حN above the highest existing حN. */
function nextMovementId(movements: readonly Movement[]): string {
  const max = movements.reduce((m, x) => {
    if (!x.id.startsWith('ح')) return m;
    const n = Number.parseInt(x.id.slice(1), 10);
    return Number.isFinite(n) && n > m ? n : m;
  }, 0);
  return `ح${max + 1}`;
}

/** القرار 80ب — رقم المستحق/الالتزام التالي على نمط البذرة (د1، د2…):
 *  الدالة نفسها صارت من طبقة البيانات (nextDebtId) — توليد الخطوط
 *  المتزامنة للطلبات المسلَّمة على القاعدة الواحدة نفسها. */

/** القرار 80ب — تطبيق أثر قيد مانج (manageOps) على الحالة: الحركات
 * بأرقامها، والصناديق بدلتاها، وخط «رد لعميل» جديد عند وجوده.
 * (r1) مبدأ مانج: لا رقم مالي يتغير بلا حركة تفسره. */
function applyOpEffect(
  state: SimState,
  fx: OpEffect,
  party: string | null,
): SimState {
  let next: SimState = {
    ...state,
    movements: [
      ...state.movements,
      ...fx.movements.map((m) => ({ ...m, id: '' })),
    ],
  };
  // أعطِ كل حركة رقمها
  next = {
    ...next,
    movements: next.movements.map((m, i) =>
      m.id === '' ? { ...m, id: nextMovementId(next.movements.slice(0, i)) } : m,
    ),
  };
  // MC2: الأرصدة تُحسب من الحركات وحدها — حركات الرد في fx.movements
  // تحمل fund فلا ثوابت رصيد تُعدّل هنا.
  // خط «رد لعميل» جديد (رددته لاحقاً)
  if (fx.newDebt) {
    const debt: Debt = {
      id: nextDebtId(next.debts),
      party: party ?? '—',
      kind: fx.newDebt.kind,
      since: SIM_TODAY,
      side: fx.newDebt.side,
      total: fx.newDebt.total,
      paid: 0,
      remaining: fx.newDebt.total,
      dueDate: null,
      overdue: false,
      settled: false,
    };
    next = { ...next, debts: [...next.debts, debt] };
  }
  return next;
}

/** 0.18.0 — تطبيق نتيجة نموذج عملية (ownerForms.ts) على الحالة: الحركات
 *  بأرقامها، والخطوط الجديدة بمعرّفاتها (المورد والمستدان والسلفة
 *  والمستحق/الالتزام السابق)، والدفعات على الخطوط القائمة من الأقدم،
 *  والوصل المعلّق ح26 على كل ما لامسه الحفظ. النتيجة فاشلة (تحقق
 *  الشاشة حيًّا قبل الحفظ) = لا تغيير. */
/** conf93 ج1 — الفعل الواحد: بعد إنشاء حركات النموذج، إن كان
 *  الحفظ من «دفعت» (action.occurrence) تُغلق الدفعة المرجعة
 *  بمعرّف حركة الدفع المناسبة في المعاملة نفسها. منع التكرار
 *  من حالة الدفعة نفسها: مدفوعة لا تُدفع ثانية (الحارس). */
/** conf93 ج1 — الحارس: هل الدفعة مدفوعة أصلًا في الحالة؟
 *  (المخزنة، أو المولدة حية من الجدول). منع التكرار من الحالة
 *  نفسها لا من مفتاح جلسة. */
function isOccurrencePaid(
  state: SimState,
  occurrence: { scheduleId: string; dueOn: string },
): boolean {
  const stored = state.paymentOccurrences.find(
    (o) => o.scheduleId === occurrence.scheduleId && o.dueOn === occurrence.dueOn,
  );
  return stored?.state === 'paid';
}

function withClosedOccurrence(
  state: SimState,
  occurrence: { scheduleId: string; dueOn: string } | undefined,
  movementIds: string[],
  /** المصروف: أول حركة expense هي دفع الدفعة. السداد: حركة pay
   *  الوحيدة. undefined = لا حركة دفع (آجل) — لا إغلاق. */
  payMovementId: string | undefined,
): SimState {
  if (!occurrence || !payMovementId) return state;
  const sched = state.paymentSchedules.find((x) => x.id === occurrence.scheduleId);
  const existing = state.paymentOccurrences.find(
    (o) => o.scheduleId === occurrence.scheduleId && o.dueOn === occurrence.dueOn,
  );
  // الحارس: دفعة مدفوعة لا تُدفع ثانية (منع التكرار من الحالة).
  if (existing?.state === 'paid') return state;
  void movementIds;
  const rec: PaymentOccurrence = existing
    ? { ...existing, state: 'paid', linkedMovementId: payMovementId }
    : {
        id: `${occurrence.scheduleId}:${occurrence.dueOn}`,
        scheduleId: occurrence.scheduleId,
        dueOn: occurrence.dueOn,
        amount: sched?.amount ?? 0,
        state: 'paid',
        linkedMovementId: payMovementId,
      };
  return {
    ...state,
    paymentOccurrences: existing
      ? state.paymentOccurrences.map((o) => (o.id === rec.id ? rec : o))
      : [...state.paymentOccurrences, rec],
  };
}

function applyOwnerResult(
  state: SimState,
  res: {
    ok: boolean;
    movements: Omit<Movement, 'id'>[];
    newDebt?: NewDebt | null;
    newDebts?: NewDebt[];
    payments?: { debtId: string; amount: number }[];
    debtPaid?: number;
  },
  payments: { debtId: string; amount: number }[] = [],
): SimState {
  if (!res.ok) return state;
  let next = state;
  const landIds: string[] = [];
  // 1) الحركات بأرقامها.
  const withIds: Movement[] = [];
  for (const m of res.movements) withIds.push({ ...m, id: nextMovementId([...next.movements, ...withIds]) } as Movement);
  // 2) الخطوط الجديدة بمعرّفاتها — وربط حركة الدفع/التحصيل بها إن وُجدت.
  const bornDebts: Debt[] = [];
  for (const d of [...(res.newDebts ?? []), ...(res.newDebt ? [res.newDebt] : [])]) {
    bornDebts.push({ ...d, id: nextDebtId([...next.debts, ...bornDebts]) } as Debt);
  }
  /* أمر المالك 29/12/2026 (البند 3): حركة فاتورة المورّد الآجلة
   *  (مصروف بلا صندوق) ترتبط بخطها المولود كما ترتبط حركة السداد —
   *  فإلغاء الفاتورة يُبطل خطها وتعديل إجماليها يعدّله. الربط علامة
   *  مصدر فقط: حساب الدين (debtCreditsOf) لا يسدّد خطاً إلا بحركة
   *  سداد/قبض فعلية، فالفاتورة لا تُحسب دفعاً. */
  const linked = withIds.map((m) =>
    bornDebts.length > 0 &&
      !m.linkedDebtId &&
      ((m.op === 'pay' || m.op === 'collect') || (m.op === 'expense' && m.fund === undefined))
      ? { ...m, linkedDebtId: bornDebts[bornDebts.length - 1]!.id }
      : m,
  );
  /* أمر المالك 29/12/2026 (الدَّين يُحسب): حركة القبض/السداد تحمل
   *  توزيعها على الخطوط القائمة — التوزيع بالاسم من الأقدم أو الخط
   *  المقفول — فيقرأه حساب الدين من الحركة نفسها، وإلغاؤها يعكسه على
   *  كل خط سدّدته. القبض على خط واحد بكامل مبلغه يكتفي بربط الخط
   *  (linkedDebtId) فتعديل مبلغه يتبعه طبيعياً؛ والتوزيع على أكثر من
   *  خط (أو زيادة محتفَظ بها Q18) يحمل الخريطة debtCredits. */
  if (payments.length > 0) {
    const idx = linked.findLastIndex((m) => m.op === 'collect' || m.op === 'pay');
    if (idx >= 0) {
      const single = payments.length === 1 && payments[0]!.amount === linked[idx]!.amount;
      if (single && !linked[idx]!.linkedDebtId) {
        linked[idx] = { ...linked[idx]!, linkedDebtId: payments[0]!.debtId };
      } else {
        const credits: Record<string, number> = { ...(linked[idx]!.debtCredits ?? {}) };
        for (const p of payments) credits[p.debtId] = (credits[p.debtId] ?? 0) + p.amount;
        linked[idx] = { ...linked[idx]!, debtCredits: credits };
      }
    }
  }
  next = { ...next, movements: [...next.movements, ...linked], debts: [...next.debts, ...bornDebts] };
  landIds.push(...linked.map((m) => m.id), ...bornDebts.map((d) => d.id));
  // 3) الدفعات على الخطوط القائمة (تحصيل/سداد بالاسم من الأقدم).
  const firstMv = linked[0];
  for (const p of payments) {
    next = {
      ...next,
      debts: next.debts.map((d) =>
        d.id === p.debtId
          ? {
              ...d,
              paid: d.paid + p.amount,
              remaining: d.remaining - p.amount,
              settled: d.remaining - p.amount === 0,
              ...(firstMv ? { paidByMovement: firstMv.id } : {}),
            }
          : d,
      ),
    };
    landIds.push(p.debtId);
  }
  // 4) الصندوق الملموس (ح26: الصف والصندوق يضيئان بعد الإغلاق).
  for (const m of linked) if (m.type !== 'transfer' && m.fund) landIds.push(m.fund);
  return { ...next, ui: { ...next.ui, landPending: { ids: landIds, kind: 'frequent' } } };
}

/** أمر المالك 29/12/2026 — «تراجع» بعد الحفظ (مصروف وسحب وإيداع وتحويل
 *  وتحصيل وسداد): قطعة «تم الحفظ» فوق Toast، وفعل «تراجع» منفصل عن
 *  «إلغاء العملية» يعيد كل شيء كما كان ولا يطلب اسماً. البناء من فرق
 *  ما صنعته العملية بين قبل وبعد: الحركات الجديدة تُرفع، وكل دين عدّلته
 *  يعود لصورته قبل الحفظ (والجديد يُرفع)، ودفعات المواعيد كذلك — لا
 *  شيء غيرها يمسّه العكس. */
function withSavedNotice(before: SimState, after: SimState, label: string): SimState {
  if (after === before) return after;
  const movementIds = after.movements
    .filter((m) => !before.movements.some((b) => b.id === m.id))
    .map((m) => m.id);
  const debtSame = (a: Debt, b: Debt): boolean =>
    a.party === b.party &&
    a.kind === b.kind &&
    a.since === b.since &&
    a.note === b.note &&
    a.side === b.side &&
    a.total === b.total &&
    a.paid === b.paid &&
    a.remaining === b.remaining &&
    a.dueDate === b.dueDate &&
    a.overdue === b.overdue &&
    a.settled === b.settled &&
    a.linkedOrderId === b.linkedOrderId &&
    a.paidByMovement === b.paidByMovement;
  const debts: Array<{ id: string; before: Debt | null }> = [];
  for (const d of after.debts) {
    const b = before.debts.find((x) => x.id === d.id);
    if (b === undefined) debts.push({ id: d.id, before: null });
    else if (!debtSame(b, d)) debts.push({ id: d.id, before: b });
  }
  const occSame = (a: PaymentOccurrence, b: PaymentOccurrence): boolean =>
    a.state === b.state && a.linkedMovementId === b.linkedMovementId && a.amount === b.amount;
  const occurrences: Array<{ id: string; before: PaymentOccurrence | null }> = [];
  for (const o of after.paymentOccurrences) {
    const b = before.paymentOccurrences.find((x) => x.id === o.id);
    if (b === undefined) occurrences.push({ id: o.id, before: null });
    else if (!occSame(b, o)) occurrences.push({ id: o.id, before: b });
  }
  /* لا قطعة إن لم يصنع الحفظ شيئاً (فشل منطق النموذج أو حارس
   *  التكرار أعاد الحالة كما هي) — الآجل بلا حركة يبقى صناعة: خط
   *  المورد الجديد وحده يعكسه التراجع. */
  if (movementIds.length === 0 && debts.length === 0 && occurrences.length === 0) return after;
  return {
    ...after,
    ui: {
      ...after.ui,
      savedNotice: {
        key: (before.ui.savedNotice?.key ?? 0) + 1,
        label,
        undo: { movementIds, debts, occurrences },
      },
    },
  };
}

/** Next order id for the active project. أول طلب في مشروع جديد 1001
 *  (أمر الجولة 3): العدّ يبدأ من أرضية 1000 فأول رقم في مشروع فارغ
 *  1001، ثم يزيد واحداً. الرقم يُشتق من أعلى رقم قائم — الطلب الملغى
 *  يبقى في القائمة برقمه (لا يُحذف من الحالة) فلا يتكرر رقمه أبداً،
 *  والرقم لا يُعدَّل: لا مسار تعديل يمسّ id الطلب (order/edit يحرّر
 *  حقوله وحده). */
export function nextOrderId(orders: readonly Order[], project: SimState['project']): string {
  const max = orders.reduce((m, o) => {
    if (o.project !== project) return m;
    const n = Number.parseInt(o.id, 10);
    return Number.isFinite(n) && n > m ? n : m;
  }, 0);
  return String(Math.max(max, 1000) + 1);
}

/** Next delivery id: تN above the highest existing تN. */
function nextDeliveryId(deliveries: readonly Delivery[]): string {
  const max = deliveries.reduce((m, d) => {
    const n = Number.parseInt(d.id.replace('ت', ''), 10);
    return Number.isFinite(n) && n > m ? n : m;
  }, 0);
  return `ت${max + 1}`;
}

/** Next listing id: عN above the highest existing عN. */
function nextListingId(listings: readonly Listing[]): string {
  const max = listings.reduce((m, l) => {
    const n = Number.parseInt(l.id.replace('ع', ''), 10);
    return Number.isFinite(n) && n > m ? n : m;
  }, 0);
  return `ع${max + 1}`;
}

/** أمر المالك 29/12/2026 (البند 4 — الدين لازم له اسم): حرز المنع في
 *  الreducer — إلغاء القبض/الشطب/المرتجع أو تعديلها إلى أقل يعيد
 *  المبلغ ديناً على خطوط بلا اسم. يعيد الحالة وقد أُعيدت تسمية تلك
 *  الخطوط باسم الفعل قبل التنفيذ، أو null إن رُفض (بلا اسم لا يتغير
 *  شيء — ولا فرق بين سؤال الواجهة وهذا الحساب: كلاهما
 *  namelessReopenedBy). الجولة الرابعة: الخط الذي ستفتحه المزامنة
 *  (طلب مسلَّم بقي مبلغه بلا سطر قائم) يُنشأ هنا مقدَّماً بالاسم
 *  المُدخل — كتسمية الخطوط القائمة نفسها — فتملؤه المزامنة بأرقامه،
 *  ويحذفه التراجع حين يرجع المتبقي إلى صفر فتعود الحالة الأولى
 *  كاملة. */
function applyDebtNameRequirement(
  state: SimState,
  customerName: string | undefined,
  movementId: string,
  newAmount?: number,
): SimState | null {
  const nameless = namelessReopenedBy(state.orders, state.debts, state.movements, movementId, newAmount);
  if (nameless.length === 0) return state;
  const name = customerName?.trim();
  if (!name) return null;
  const byId = new Set(nameless.map((n) => n.id));
  let debts = state.debts.map((d) => (byId.has(d.id) ? { ...d, party: name } : d));
  // الخطوط الجديدة التي ستفتحها المزامنة (لا سطر قائم لها): تُنشأ
  // هنا بالاسم المُدخل وبأرقام فارغة تملؤها المزامنة بعد عكس الحركة.
  for (const n of nameless) {
    if (state.debts.some((d) => d.id === n.id) || !n.linkedOrderId) continue;
    const order = state.orders.find((o) => o.id === n.linkedOrderId);
    if (!order) continue;
    const since =
      state.movements.find((m) => m.saved && m.linkedOrderId === order.id)?.date ?? order.dueDate ?? SIM_TODAY;
    debts = [
      ...debts,
      {
        id: nextDebtId(debts),
        party: name,
        kind: 'saleRemainder',
        since,
        side: 'forYou',
        total: 0,
        paid: 0,
        remaining: 0,
        dueDate: null,
        overdue: false,
        settled: false,
        synced: true,
        linkedOrderId: order.id,
      },
    ];
  }
  return { ...state, debts };
}

function baseReducer(state: SimState, action: SimAction): SimState {
  switch (action.type) {
    // ── Roles and project ────────────────────────────────────────────────
    case 'role/enter':
      return { ...state, role: action.role, buyer: false };
    case 'role/guestLogin':
      return { ...state, buyer: true };
    case 'role/change':
      // From the sim panel: switch the role WITHOUT touching the data (§5.7 item 5).
      // S3 (K1.3): تبديل الدور مغادرة للشاشة — البحث المعتمد يُمسح.
      // البند 166: وهو مخرج إلى شاشة أيضاً (لوحة التجربة تُلمس فوق أي غطاء):
      // السلسلة تُفرّغ كلها — لا تبقى ورقة فوق شاشة الدور الجديد، والقصة
      // المفتوحة تُغلق معها (مخرج الأوراق إلى الشاشات عقد موحّد).
      return {
        ...state,
        role: action.role,
        // أمر المالك 28/12 (الجزء 2): الجلسة للشاشة في دورها — تبديل الدور
        // يلغيها (لا يرث الزائر كلمة المالك ولا العكس).
        ui: { ...state.ui, search: '', searchReturn: null, sheet: null, sheetStack: [], openListing: null },
      };
    case 'role/exit':
      // «غيّر الدور» (§5.7 item 5): the role screen opens, the data STAYS.
      return { ...state, role: null, ui: initialUi() };
    case 'project/switch':
      return { ...state, project: action.project };
    case 'project/wipe': {
      /* «ابدأ من جديد» (أمر الجولة 4 البند 3): مسح بيانات المشروع
         المفتوح وحده — المشاريع الأخرى والحساب لا يتغيران. ياسمين
         بياناته في الحالة فتُمسح من مصدرها (طلباته وحركاته وديونه
         ومواعيد دفعه)، والريف حركاته عرض ثابت (REEF) فيُعلَّم في
         wipedProjects ليُعرض فارغاً. */
      /* أمر المالك (جولة المكوّنات، 31/12): المسح لا يشمل السوق ولا
         التوصيل — التوصيلات (deliveries) والحجوزات (bookings) لا تُعدّ
         في «سيُمسح» وتبقى بعد المسح ظاهرة في «التوصيل»؛ والمشروع بعده
         «فارغ» من البيانات وحدها (projectIsEmpty لا يعدّهما). */
      /* MICRO-R8 (القسم 4): المشروع الممسوح «فارغ» من بياناته (projectStage)
         — ورصيد بدايته غير مكتوب فبطاقة «كم معك الآن؟» مكان الرصيد. */
      /* MICRO-R8 (البند 3): إشعارات البيانات الممسوحة تذهب معها —
         إشعار عنصر من بيانات المشروع الممسوح يذهب مع المسح، فلا يبقى
         رقم على الجرس ولا نقطة على القائمة عن بيانات لم تعد موجودة.
         والبيانات الممسوحة بعد أمر المالك (جولة المكوّنات، 31/12):
         الطلبات والحركات والديون ومواعيد الدفع — والتوصيلات والحجوزات
         والسوق باقية فإشعاراتها باقية (ت1 وت3 وإشعار السوق)، وإشعارات
         دور آخر والمشاريع الأخرى لا تتغير. */
      const wipedObjects = new Set<string>(
        state.orders.filter((o) => o.project === state.project).map((o) => o.id),
      );
      if (state.project === 'reef') {
        return {
          ...state,
          orders: state.orders.filter((o) => o.project !== 'reef'),
          wipedProjects: [...(state.wipedProjects ?? []), 'reef'],
          notifications: state.notifications.filter((n) => !wipedObjects.has(n.object)),
          openingState: 'unasked',
          projectCreatedAt: SIM_TODAY,
        };
      }
      return {
        ...state,
        movements: [],
        debts: [],
        orders: state.orders.filter((o) => o.project !== 'yasmine'),
        paymentSchedules: [],
        wipedProjects: [...(state.wipedProjects ?? []), 'yasmine'],
        notifications: state.notifications.filter((n) => !wipedObjects.has(n.object)),
        openingState: 'unasked',
        projectCreatedAt: SIM_TODAY,
      };
    }
    /* MICRO-R8 (القسم 4): دخول المرحلة من صفحة السيناريوهات — البيانات
       فارغة فعلاً وبيانات المشروع المزروع محفوظة (projectStage.ts). */
    case 'project/enter-stage':
      return enterProjectStage(state, action.stage);
    /* MICRO-R8 (القسم 4 «كم معك الآن؟»): كتابة رصيد البداية في المشروع
       الجديد وحده — سؤال «كم معك الآن؟» يعني ما معه الآن: حركة افتتاح
       لكل صندوق كُتب مبلغه بمقدار (المكتوب − ما حركته حركاته)، والصفر
       المكتوب مقبول بلا حركة، والحقل المترود فارغاً يبقى «—»
       (openingUnknown) ولا يصير صفراً؛ والافتتاح حركة مال لا بيع فلا
       تصنع بطاقة «مبيعات اليوم». المؤشرات بعدها معروفة الافتتاح. */
    case 'project/opening': {
      if (state.openingState === undefined || state.project === 'reef') return state;
      const written: { cash: number | null; account: number | null } = { cash: action.cash, account: action.account };
      const out: Movement[] = [];
      const unknown: FundId[] = [];
      for (const fund of ['cash', 'account'] as const) {
        const v = written[fund];
        if (v === null || v === undefined) {
          unknown.push(fund);
          continue;
        }
        const opening = v - fundBalance(state.movements, fund);
        if (opening === 0) continue;
        out.push({
          id: nextMovementId([...state.movements, ...out]),
          op: 'opening',
          date: SIM_TODAY,
          time: '00:00',
          type: opening > 0 ? 'in' : 'out',
          fund,
          amount: Math.abs(opening),
          party: null,
          note: '',
          saved: true,
        });
      }
      return {
        ...state,
        movements: [...state.movements, ...out],
        openingState: 'written',
        openingUnknown: unknown,
        toggles: { ...state.toggles, unknownOpening: false },
      };
    }
    case 'project/openingSkip':
      return state.openingState === undefined ? state : { ...state, openingState: 'skipped' };
    // MICRO-R8 (القسم 4): لافتة «أول…» عُرضت وخرج المالك من «مشروعي الآن».
    case 'ui/firstSeen':
      return { ...state, ui: { ...state.ui, firstSeen: { ...state.ui.firstSeen, [action.kind]: true } } };
    // «اكتب كم معك» يرجع إلى بطاقة «كم معك الآن؟» نفسها فوق «رصيدك —».
    case 'ui/openingCard':
      return { ...state, ui: { ...state.ui, openingCardOpen: action.open } };
    // صف «ابحث عن مورّد» في «أكمل متى شئت» يختفي بعد أول فتح للسوق.
    case 'market/opened':
      return state.marketOpened ? state : { ...state, marketOpened: true };

    // ── Amount visibility (ر2.4) ─────────────────────────────────────────
    case 'amountsHidden/set':
      return { ...state, amountsHidden: action.hidden };
    // الجولة 4 البند 3: «ادخل» في شريط الزائر يفتح الشاشة الأولى بلا
    // حركة الشعار — والمخزن يحمل العلم فتقرأه App مع بذرة القياس.
    case 'ui/startFlow':
      return { ...state, ui: { ...state.ui, startFlowOpen: action.open } };
    // §3.1 (معيار 8): فترة اللوحة محفوظة في الحالة — تخزين الجهاز يبقيها
    // بعد إغلاق التطبيق وفتحه.
    case 'dashboard/period':
      return { ...state, dashboardPeriod: action.period };

    // ── نماذج العمليات الأربعة (P-63/P-64/P-65/P-66 — 0.18.0): المنطق
    //    النقي في ownerForms.ts والتنفيذ هنا بأسطر قليلة — الحركات
    //    بأرقامها، والخط الجديد بمعرّفه، والدفعات الموزَّعة على خطوطها
    //    (r1: لا رقم يتغير بلا حركة). ─────────────────────────────────
    // ── «راجع فلوسك» (الجزء 3 — القرار 81ج): كل جواب يُحفظ فوراً بعمليته
    //    (L15) — التسليم والإلغاء والتحصيل/السداد أفعال قائمة نفسها، و«ما
    //    زال قائماً» جواب محفوظ بلا عملية (المتخطى يبقى مفتوحاً §3.2). ──
    case 'review/answerOrder': {
      const order = state.orders.find((o) => o.id === action.id);
      if (!order) return state;
      // بلا سعر لا تسليم مباشراً (يُطلب السعر أولاً — الواجهة ترسل إلى
      // صفحة الطلب ليكمل هناك، فلا يسجَّل جواب بلا عملية).
      if (action.value === 'delivered' && order.price === null) return state;
      // قرار المالك (الدين لازم له اسم — الجولة 3): تسليم بقي منه
      // مبلغ على طلب بلا اسم يُطلب في شاشة التسليم نفسها — لا جواب
      // بلا عملية (ق5): الواجهة تفتح خطوة الاسم ثم تمرر customer.
      if (
        action.value === 'delivered' &&
        !order.customer?.trim() &&
        !action.customer?.trim() &&
        orderPaid(order, state.movements) < (order.price ?? 0)
      ) {
        return state;
      }
      // وإلغاء طلب عليه دفعة يحتاج قرار الرد (P-73) — لا يُكتب جواب
      // 'cancelled' قبل أن تتم العملية (ق5): الواجهة ترسل إلى صفحة
      // الطلب والمالك يكمل الإلغاء هناك.
      if (action.value === 'cancelled' && orderPaid(order, state.movements) > 0) return state;
      let next = state;
      if (action.value === 'delivered') {
        next = reducer(state, { type: 'order/deliver', id: action.id });
      } else if (action.value === 'cancelled') {
        /* conf92 ج2-7: حارس السطر أعلاه (cancelled مع قبض
         * يُرفض) يجعل فرع prepaid>0 هنا غير قابل للوصول —
         * حُذف مع تعليقيه المكررين. الإلغاء بلا قبض مباشر. */
        next = reducer(state, { type: 'order/cancelSale', id: action.id, kept: 0, refund: { mode: 'later' } });
      }
      return {
        ...next,
        reviews: { ...next.reviews, orders: { ...next.reviews.orders, [action.id]: action.value } },
      };
    }
    case 'review/answerDebt': {
      const debt = state.debts.find((d) => d.id === action.id);
      if (!debt || debt.settled || debt.remaining <= 0) return state;
      if (action.value === 'stillOpen') {
        return { ...state, reviews: { ...state.reviews, debts: { ...state.reviews.debts, [action.id]: 'stillOpen' } } };
      }
      // «حُصِّل أو سُدِّد»: كامل المتبقي فوراً (ux 3.9) على النقد — محرك
      // «حُصِّل أو سُدِّد» (ق4 — P-13/P-14 و§7.2): كامل المتبقي فوراً على
      // الصندوق الوحيد، وبصندوقين فأكثر تختار الواجهة الصندوق في ورقة
      // P-14 وتمرره هنا (المبلغ كامل المتبقي غير قابل للتعديل) — محرك
      // collectPay القائم بقفل الخط (Q6/Q7).
      return reducer(
        { ...state, reviews: { ...state.reviews, debts: { ...state.reviews.debts, [action.id]: 'settled' } } },
        {
          type: 'form/collectPay',
          input: {
            direction: debt.side === 'forYou' ? 'collect' : 'pay',
            party: debt.party,
            prior: false,
            amount: debt.remaining,
            fund: action.fund ?? 'cash',
            date: SIM_TODAY,
            note: debt.side === 'forYou' ? 'تحصيل' : 'سداد',
            lockedDebtId: debt.id,
          },
        },
      );
    }
    case 'review/answerPayment': {
      // §3.2-2 (خلف مفتاح 0.20.0): جواب سؤال الدفعات المجمّع (2.6) أو
      // الفردي — يُحفظ وحده بلا عملية هنا؛ «دفعتها كلها»/«دفعت» تُرسل
      // الواجهة عملها معه (الدالة المشتركة payLapsedOccurrence أو
      // النموذج القائم) فيخرج ما دُفع من المفتوح، والجواب يثبت البطاقة
      // منطوية (ق2) حتى العدّ التالي.
      return {
        ...state,
        reviews: { ...state.reviews, payments: { ...state.reviews.payments, [action.groupId]: action.value } },
      };
    }
    case 'review/undo': {
      // ق3 — «تراجع» (نمط Toast القرار 34): يعكس العملية ويعيد البطاقة
      // بلا جواب معاً، والرصيد وعدد العمليات كما كانا — لقطة الأعمدة
      // الثلاثة قبل الجواب تُستعاد كما هي، وإضاءة الوصل إن بقيت معلقة
      // على حركة رُدّت تُطفأ معها.
      // أمر 24/12 (ج1): جواب الدفعات كغيره — الحركات وسجلات الدفع
      // تعودان معًا (لا سجل مدفوع بلا حركته)، وجواب الدفعات يُمسح
      // كجواب الطلب والدين.
      const { orders: ordersAnswers, debts: debtsAnswers, payments: paymentsAnswers, ...reviewsRest } = state.reviews;
      const clearAnswer = (map: Record<string, unknown>, id: string) => {
        const copy: Record<string, unknown> = { ...map };
        delete copy[id];
        return copy;
      };
      return {
        ...state,
        orders: action.snapshot.orders as typeof state.orders,
        debts: action.snapshot.debts as typeof state.debts,
        movements: action.snapshot.movements as typeof state.movements,
        paymentOccurrences: action.snapshot.paymentOccurrences as typeof state.paymentOccurrences,
        reviews: {
          ...reviewsRest,
          orders: (action.kind === 'order' ? clearAnswer(ordersAnswers, action.id) : ordersAnswers) as typeof ordersAnswers,
          debts: (action.kind === 'debt' ? clearAnswer(debtsAnswers, action.id) : debtsAnswers) as typeof debtsAnswers,
          payments: (action.kind === 'payment' ? clearAnswer(paymentsAnswers, action.id) : paymentsAnswers) as typeof paymentsAnswers,
        },
        ui: { ...state.ui, landPending: null, land: null },
      };
    }
    case 'review/setSimAbsence':
      // مفتاح لوحة المحاكاة: يشغّل حالة الانقطاع ليجربها المالك.
      return { ...state, reviews: { ...state.reviews, simAbsenceDays: Math.max(0, Math.round(action.days)) } };

    case 'form/collectPay': {
      /* conf93 ج1-2: الحارس قبل إنشاء العملية (مدفوعة لا ثانية). */
      if (action.occurrence && isOccurrencePaid(state, action.occurrence)) return state;
      const res = collectPay(action.input as CollectPayInput, state.debts, SIM_TODAY);
      const applied = applyOwnerResult(state, res, res.payments);
      let next = applied;
      if (action.occurrence) {
        // conf93 ج1-4: سداد دفعة دين — حركة السداد الجديدة
        // الأخيرة هي دفع الدفعة (في المعاملة نفسها). الدفعة على
        // خط الدين نفسه عبر lockedDebtId في collectPay؛ والجزئي
        // يترك باقي الخط مفتوحًا بتاريخه.
        const added = applied.movements.slice(state.movements.length);
        const payMv = added[added.length - 1];
        if (payMv) next = withClosedOccurrence(applied, action.occurrence, [], payMv.id);
      }
      /* أمر المالك 29/12/2026: تحصيل وسداد — «تم الحفظ» مع «تراجع»
       * فوق Toast. مواعيد الدفع (دفعة بدين «عليك» من شاشة المواعيد
       * أو «راجع فلوسك») تبقى «سُجّل الدفع» وحده (fromSchedule). */
      return action.fromSchedule ? next : withSavedNotice(state, next, 'تم الحفظ');
    }
    case 'form/expense': {
      /* conf93 ج1-2: منع التكرار من حالة الدفعة نفسها — دفعة
       * مدفوعة لا تُدفع ثانية. الحارس قبل إنشاء العملية. */
      if (action.occurrence && isOccurrencePaid(state, action.occurrence)) return state;
      const res = expense(action.input as ExpenseInput, SIM_TODAY);
      const applied = applyOwnerResult(state, res);
      let next = applied;
      if (action.occurrence) {
        // conf93 ج1-5: «آجل» ليس دفعًا — لا حركة خروج من صندوق
        // (خط المورد فقط) فلا إغلاق. full: حركة expense تخصم
        // الصندوق فتغلق الدفعة بمعرّفها. partial: كذلك — المدفوع
        // الآن بمعرّف حركة pay. الحركة من الجديدة وحدها — أول
        // حركة قديمة في الكاش لا تُعد دفع هذه الدفعة.
        const payKind = (action.input as ExpenseInput).payKind;
        if (payKind !== 'credit') {
          const added = applied.movements.slice(state.movements.length);
          const payMv =
            payKind === 'partial'
              ? added.find((m) => m.op === 'pay')
              : added.find((m) => m.op === 'expense');
          next = withClosedOccurrence(applied, action.occurrence, [], payMv?.id);
        }
      }
      /* أمر المالك 29/12/2026: مصروف — «تم الحفظ» مع «تراجع» فوق
       * Toast. «دفعت» من مواعيد الدفع تبقى «سُجّل الدفع» وحدها
       * (fromSchedule)؛ وخيار PS-11 من النموذج نفسه يظهر القطعة
       * وتراجعها يفتح الدفعة من جديد (صورتها قبل الحفظ معها). */
      return action.fromSchedule ? next : withSavedNotice(state, next, 'تم الحفظ');
    }
    case 'form/ownerMoney':
      /* أمر المالك 29/12/2026: سحب وإيداع — «تم الحفظ» مع «تراجع». */
      return withSavedNotice(
        state,
        applyOwnerResult(state, ownerMoney(action.input as OwnerMoneyInput, SIM_TODAY)),
        'تم الحفظ',
      );
    case 'form/transfer':
      /* أمر المالك 29/12/2026: تحويل — «تم الحفظ» مع «تراجع». */
      return withSavedNotice(
        state,
        applyOwnerResult(state, transfer(action.input as TransferInput, SIM_TODAY)),
        'تم الحفظ',
      );

    // ── «منتجاتي» (الكونسبت §9 — P-22/P-23/P-24): لا حركة مالية البتة —
    //    حفظ منتج جديد أو تعديل قائم (R-17/INV-7: الطلبات السابقة تحفظ
    //    نسخها فلا تتأثر)، وأرشفة وإلغاء أرشفة بلا قيد مالي. ───────────
    case 'products/save': {
      const p = action.product;
      const exists = state.products.some((x) => x.id === p.id);
      return {
        ...state,
        products: exists ? state.products.map((x) => (x.id === p.id ? p : x)) : [...state.products, p],
      };
    }
    case 'products/archive':
      return {
        ...state,
        products: state.products.map((x) => (x.id === action.id ? { ...x, archived: action.archived } : x)),
      };

    // ── المطابقة (P-50–P-53): الجولة عابرة في ui.recon، والتطبيق حركات
    //    حقيقية — Q1 الافتتاحي بتاريخ إنشاء الصندوق وQ19 الفرق غير
    //    المفسَّر الموسوم unexplained (عقد لوحة المؤشرات). ──────────────
    case 'recon/start':
      return { ...state, ui: { ...state.ui, recon: { step: 50, countings: action.countings, proposal: null, questionFund: null, unknownRemaining: 0 } } };
    case 'recon/step':
      return state.ui.recon ? { ...state, ui: { ...state.ui, recon: { ...state.ui.recon, ...action.patch } } } : state;
    case 'recon/apply': {
      const all: Movement[] = [];
      for (const m of [...(action.opening ? [action.opening] : []), ...action.unexplained]) {
        all.push({ ...m, id: nextMovementId([...state.movements, ...all]) });
      }
      return {
        ...state,
        movements: [...state.movements, ...all],
        // §7.3: بعدها يصبح الصندوق معروفًا — المفتاح ينطفئ.
        ...(action.knownFund ? { toggles: { ...state.toggles, unknownOpening: false } } : {}),
        // المصدر الواحد (fundOpeningKnown): في المشروع الجديد (رصيد البداية
        // لم يُكتب أو تُرك صندوق فارغاً) صار هذا الصندوق معروفاً من
        // المطابقة كما صار من المفتاح — فتُكتب المعرفة حيث تُقرأ، وما
        // عداه يبقى «—» كما كان.
        ...(action.knownFund && state.openingState !== undefined
          ? {
              openingState: 'written' as const,
              openingUnknown: (
                state.openingState === 'written' ? (state.openingUnknown ?? []) : (['cash', 'account'] as const)
              ).filter((f) => f !== action.knownFund),
            }
          : {}),
        ui: { ...state.ui, landPending: { ids: all.map((m) => m.id), kind: 'frequent' } },
      };
    }
    case 'recon/end': {
      // الجزء 3 (§3.4): «آخر مراجعة» يُسجَّل عند «إنهاء» وحده — لا عند
      // خروج «لاحقاً» من منتصف الجولة. والنظافة (§8): بلا فرق غير مفسَّر
      // وبلا أسئلة فرق مفتوحة.
      // وبلا أسئلة فرق مفتوحة. ومراجعة جديدة تبدأ نظيفة (ق2): أجوبة
      // الطلبات والديون تُمسح بعد الإنهاء — ما بقي مفتوحاً يعود بلا
      // جواب في الجلسة التالية.
      const finished = state.ui.recon?.step === 53;
      const clean = finished && (state.ui.recon?.resultLines ?? []).length === 0 && (state.ui.recon?.questionsAsked ?? 0) === 0;
      return {
        ...state,
        ...(finished
          ? {
              reviews: {
                ...state.reviews,
                lastDone: SIM_TODAY,
                lastClean: clean,
                lastResult: [...(state.ui.recon?.resultLines ?? [])],
                orders: {},
                debts: {},
                payments: {},
              },
            }
          : {}),
        ui: { ...state.ui, recon: null },
      };
    }

    // ── Movements (ر2.1 / ر2.2; the Ask drafts س6/س7 save here too) ───────
    case 'movement/save': {
      const input = action.input;
      if (input.type === 'transfer' && (!input.from || !input.to || input.from === input.to)) return state;
      if (input.amount <= 0) return state;
      const m: Movement = {
        id: nextMovementId(state.movements),
        date: input.date ?? SIM_TODAY,
        time: nowTime(),
        type: input.type,
        // MC2 — ورد مانج للحركة: الورقة الحالية بلا اختيار عملية فالاحتياط
        // الميكانيكي (تحويل / داخل ← بيع أو طلب / خارج ← مصروف أو شراء)،
        // وتعيد ورقة MC3 بناء الاختيار بمفاتيح مانج.
        op: input.op ?? (input.type === 'transfer' ? 'transfer' : input.type === 'in' ? 'sale' : 'expense'),
        category: input.type === 'out' ? input.category : undefined,
        fund: input.type === 'transfer' ? undefined : input.fund,
        from: input.type === 'transfer' ? input.from : undefined,
        to: input.type === 'transfer' ? input.to : undefined,
        amount: input.amount,
        party: input.party,
        note: input.note,
        saved: true,
        ...(input.linkedOrderId ? { linkedOrderId: input.linkedOrderId } : {}),
      };
      // القرار 80ب — Q6: التحصيل المرتبط بطلب يخصم من خط «متبقٍ على
      // طلب» (concept §13.4): الحركات وحدها تحرك الصناديق، والخط
      // يقرأ خصمه من حركة التحصيل نفسها.
      let debtsAfter = state.debts;
      if (m.type === 'in' && m.op === 'collect' && m.linkedOrderId) {
        debtsAfter = state.debts.map((d) =>
          d.linkedOrderId === m.linkedOrderId && d.kind === 'saleRemainder' && !d.settled
            ? {
                ...d,
                paid: Math.min(d.total, d.paid + m.amount),
                remaining: Math.max(0, d.total - d.paid - m.amount),
              }
            : d,
        );
      }
      const next: SimState = {
        ...state,
        movements: [...state.movements, m],
        debts: debtsAfter,
        // ح26/ت11: الوصل المعلّق — يفعّله LandedWatcher بعد إغلاق ورقة الحفظ.
        // الصف الجديد + الصندوق (أو الجهتان في التحويل) هي ما أثّر عليه الحفظ.
        ui: {
          ...state.ui,
          landPending: {
            ids: [m.id, ...(m.type === 'transfer' ? [m.from!, m.to!] : [m.fund!])].filter((v): v is string => Boolean(v)),
            kind: 'frequent',
          },
        },
      };
      /* جولة المكوّنات (رحلة الطلب بلمس حقيقي): حفظ على طلب من صفحة
       * الطلب (تحصيل أو دفعة مقدمة) يرفع قطعة «تم الحفظ» ومعها «تراجع»
       * ككل أنواع الحفظ (MICRO-R8 البند 1) — كان بلا قطعة فلا تراجع إلا
       * من حركة السجل. الحفظ الحر (بيع ومصروف) كما هو: قطعته ترفع من
       * SavedNotice عند هبوط رحلة «اسأل». */
      return input.linkedOrderId ? withSavedNotice(state, next, 'تم الحفظ') : next;
    }
    case 'movement/undo': {
      /* ك11 (رحلة اسأل §6): «تراجع» يعكس عملية الرحلة الواحدة — الحركة
       * نفسها تُرفع فتعود الأرصدة كما كانت (فعل واحد، عكس واحد). لا
       * يمسّ ديناً ولا طلباً: حركات الرحلة بلا ربط. */
      const m = state.movements.find((x) => x.id === action.id);
      if (!m || !m.saved) return state;
      return { ...state, movements: state.movements.filter((x) => x.id !== action.id) };
    }
    case 'movement/edit': {
      /* V02-V04 (MICRO-EDIT-MOVEMENT §3): تحديث مباشر — القيم الجديدة
       *  تسري مرة واحدة (الرصيد بعد الحفظ هو ما رآه المستخدم في
       *  «بعد الحفظ»)، وسجل التعديل يحمل القيم القديمة للحقول المتغيرة
       *  وحدها (V08: كل نسخة تعرض ما اختلف فيها وحدها). الحركة
       *  المحفوظة وحدها تُعدَّل — لا مسودة ولا ملغاة. */
      const m = state.movements.find((x) => x.id === action.id);
      if (!m || !m.saved || m.cancelled) return state;
      const v = action.values;
      const before: MovementEdit['before'] = {};
      if (v.amount !== undefined && v.amount !== m.amount) before.amount = m.amount;
      if (v.fund !== undefined && v.fund !== m.fund) before.fund = m.fund;
      if (v.note !== undefined && v.note !== m.note) before.note = m.note;
      if (Object.keys(before).length === 0) return state;
      /* أمر المالك 29/12/2026 (البند 4 — الدين لازم له اسم): تعديل
       *  القبض إلى أقل يعيد الفرق ديناً على خطه — فإن كان الخط بلا
       *  اسم يُطلب الاسم قبل التنفيذ (بلا اسم لا يتغير شيء). بلا
       *  مبلغ جديد (ملاحظة أو صندوق وحده) لا يُسأل الاسم. */
      const namedEdit = applyDebtNameRequirement(
        state,
        action.customerName,
        action.id,
        v.amount !== undefined ? v.amount : m.amount,
      );
      if (namedEdit === null) return state;
      state = namedEdit;
      const now = new Date();
      const edit: MovementEdit = {
        date: SIM_TODAY,
        time: `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`,
        before,
      };
      /* أمر المالك 29/12/2026 (الدَّين يُحسب): تعديل مبلغ حركة موزَّعة
       *  على خطوط (debtCredits) يعكس القديم ويسجل الجديد — التوزيع
       *  يُعاد على خطوطه نفسها بالأقدم أولاً (ترتيب الخريطة ترتيب
       *  التوزيع الأصلي) وبسعة كل خط قبل هذه الحركة. حركة مرتبطة بخط
       *  واحد بلا خريطة تتبع مبلغها طبيعياً بلا إعادة. */
      let values: typeof v & { debtCredits?: Movement['debtCredits'] } = v;
      if (v.amount !== undefined && v.amount !== m.amount && m.debtCredits) {
        values = { ...v, debtCredits: redistributeDebtCredits(m, v.amount, state.debts) };
      }
      /* أمر المالك 29/12/2026 (البند 3) + الجولة الرابعة (عيب كشفه
       *  الاختبار الدائم): تعديل حركة تصحيح السعر هو سعر جديد — يسري
       *  على الطلب نفسه (كان السعر القديم يبقى على الطلب بينما الخط
       *  وحده يتبع الجديد فتناقض الاثنان). خط «متبقٍ على طلب» وحالة
       *  الطلب يُشتقان من العمليات في المزامنة (السعر − المرتجع −
       *  المشطوب − المقبوض الفعّال). */
      if (v.amount !== undefined && v.amount !== m.amount && m.op === 'priceCorrection' && m.linkedOrderId) {
        const debt = state.debts.find(
          (d) => d.linkedOrderId === m.linkedOrderId && d.kind === 'saleRemainder' && d.voided !== true,
        );
        if (debt) {
          return {
            ...state,
            movements: state.movements.map((x) =>
              x.id === action.id ? { ...x, ...values, edits: [...(x.edits ?? []), edit] } : x,
            ),
            orders: state.orders.map((o) =>
              o.id === m.linkedOrderId && (o.status === 'deliveredUnpaid' || o.status === 'completed')
                ? { ...o, price: v.amount! }
                : o,
            ),
          };
        }
      }
      /* أمر المالك 29/12/2026 (البند 3): تعديل فاتورة المورّد الآجلة
       *  (حركة المصروف بلا صندوق) تعديل لإجماليها — خط المورد يتبع
       *  بالإجمالي الجديد، والمدفوع يبقى مجموع سداداته الفعّالة
       *  (computedDebts يعيد المتبقي والمسدَّد من العمليات) فلا
       *  يُخترَق الكلي ولا يتغير ما دُفع. */
      if (v.amount !== undefined && v.amount !== m.amount && m.op === 'expense' && m.fund === undefined && m.linkedDebtId) {
        const line = state.debts.find((d) => d.id === m.linkedDebtId && d.kind === 'supplier' && d.voided !== true);
        if (line) {
          return {
            ...state,
            movements: state.movements.map((x) =>
              x.id === action.id ? { ...x, ...values, edits: [...(x.edits ?? []), edit] } : x,
            ),
            debts: state.debts.map((d) => (d.id === line.id ? { ...d, total: v.amount! } : d)),
          };
        }
      }
      return {
        ...state,
        movements: state.movements.map((x) =>
          x.id === action.id ? { ...x, ...values, edits: [...(x.edits ?? []), edit] } : x,
        ),
      };
    }
    case 'movement/cancel': {
      /* V05/V06 (§4): الإلغاء لا يحذف — saved تصير false فتسقط من كل
       *  رصيد وربح (كل المجاميع القائمة على m.saved)، وcancelled ترسمها
       *  مشطوبة بشارة «ملغاة» في مكانها. */
      const m = state.movements.find((x) => x.id === action.id);
      if (!m || !m.saved || m.cancelled) return state;
      /* أمر المالك 29/12/2026 (البند 4 — الدين لازم له اسم): إلغاء
       *  القبض أو الشطب أو المرتجع يعيد مبلغه ديناً على خطه — فإن كان
       *  الخط بلا اسم يُطلب الاسم قبل التنفيذ: بلا اسم لا يتغير شيء،
       *  ومع الاسم يُعتمد على الخط قبل عكس الحركة. */
      const namedCancel = applyDebtNameRequirement(state, action.customerName, action.id);
      if (namedCancel === null) return state;
      state = namedCancel;
      /* V06: وقت الإلغاء يُسجَّل في سجل الحركة (سطر «أُلغيت» بوقته) —
       *  edit بلا before (لا شيء تغيّر: سُحبت من الرصيد). */
      const now = new Date();
      const cancelEdit: MovementEdit = {
        date: SIM_TODAY,
        time: `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`,
        before: {},
      };
      /* أمر المالك 29/12/2026 (البند 3) + الجولة الرابعة (عيب كشفه
       *  الاختبار الدائم): تصحيح السعر زوج حركات يُنشئهما الفعل معاً
       *  (عكس الإيراد القديم ثم الإيراد الجديد) — إلغاء الجديدة يلغي
       *  الزوج كله ويعيد طلبَه لسعره القديم (كان السعر الجديد يبقى على
       *  الطلب بينما الخط وحده يعود للقديم فتناقض الاثنان)، وخط «متبقٍ
       *  على طلب» وحالة الطلب يُشتقان من العمليات في المزامنة. الزوجان
       *  متجاوران في السجل (reverse ثم correct) وبنفس الطلب والوقت. */
      if (m.op === 'priceCorrection') {
        const idx = state.movements.findIndex((x) => x.id === action.id);
        const pair = idx > 0 ? state.movements[idx - 1] : undefined;
        const isPairReverse =
          pair !== undefined &&
          pair.saved &&
          !pair.cancelled &&
          pair.op === 'deliver' &&
          pair.type === 'out' &&
          pair.linkedOrderId === m.linkedOrderId &&
          pair.date === m.date &&
          pair.time === m.time;
        const oldPrice = isPairReverse ? pair!.amount : m.amount;
        let next: SimState = {
          ...state,
          movements: state.movements.map((x) =>
            x.id === action.id || (isPairReverse && x.id === pair!.id)
              ? { ...x, saved: false, cancelled: true, edits: [...(x.edits ?? []), cancelEdit] }
              : x,
          ),
        };
        if (m.linkedOrderId) {
          next = {
            ...next,
            orders: next.orders.map((o) =>
              o.id === m.linkedOrderId && (o.status === 'deliveredUnpaid' || o.status === 'completed')
                ? { ...o, price: oldPrice }
                : o,
            ),
          };
        }
        return { ...next, ui: { ...next.ui, cancelToast: action.id } };
      }
      /* أمر المالك 29/12/2026 (البند 3): إلغاء فاتورة المورّد الآجلة
       *  (حركة المصروف بلا صندوق المرتبطة بخط مورد) يُبطل خطه معه —
       *  الفاتورة لم تحدث فلا مصروف في الربح ولا التزام على المورد،
       *  وكل دين يعود إلى رقمه. وما دُفع منها نقداً يبقى (مال خرج
       *  من الصندوق فعلاً — حركات السداد القائمة لا تُمس؛ إبطال خطه
       *  يخفيه من القوائم كما إبطال التسليم يخفي خط «متبقٍ على طلب»). */
      if (m.op === 'expense' && m.fund === undefined && m.linkedDebtId) {
        const line = state.debts.find((d) => d.id === m.linkedDebtId && d.kind === 'supplier');
        if (line && line.voided !== true) {
          return {
            ...state,
            movements: state.movements.map((x) =>
              x.id === action.id ? { ...x, saved: false, cancelled: true, edits: [...(x.edits ?? []), cancelEdit] } : x,
            ),
            debts: state.debts.map((d) => (d.id === line.id ? { ...d, voided: true as const } : d)),
            ui: { ...state.ui, cancelToast: action.id },
          };
        }
      }
      return {
        ...state,
        movements: state.movements.map((x) =>
          x.id === action.id ? { ...x, saved: false, cancelled: true, edits: [...(x.edits ?? []), cancelEdit] } : x,
        ),
        ui: { ...state.ui, cancelToast: action.id },
      };
    }
    case 'photos/set': {
      /* قص الصورة (§2): حفظ المقصوص في الشريحة المحفوظة — يبقى بعد
       *  إعادة الفتح، ومعه settingsEdits كي تراه لوحة الجلسة فوراً. */
      const { target, dataUrl } = action;
      return {
        ...state,
        photos: { ...state.photos, [target]: dataUrl },
        ui: {
          ...state.ui,
          settingsEdits: {
            ...state.ui.settingsEdits,
            ...(target === 'project' ? { projectLogo: dataUrl } : { personPhoto: dataUrl }),
          },
        },
      };
    }
    case 'funds/addAccount': {
      /* F03 (§3): إضافة الحساب — «كم فيه الآن؟» يفتتحه برصيده، و«لا
       *  أعرف الآن» تتركه غير معروف (F07). حركة الافتتاح باسمه. */
      const now = new Date();
      const opening: Movement | null =
        action.amount !== null && action.amount > 0
          ? {
              id: nextMovementId(state.movements),
              op: 'opening',
              date: SIM_TODAY,
              time: `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`,
              type: 'in',
              fund: 'account',
              amount: Math.round(action.amount),
              party: null,
              note: 'رصيد الحساب عند إضافته',
              saved: true,
            }
          : null;
      return {
        ...state,
        movements: opening ? [...state.movements, opening] : state.movements,
        fundsAccountMissing: false,
        fundsAccountUnknown: action.amount === null,
      };
    }
    case 'funds/writeAccountBalance': {
      /* F07: «اكتب رصيدك» — حركة افتتاح تحسم الرصيد غير المعروف. */
      const now = new Date();
      const opening: Movement = {
        id: nextMovementId(state.movements),
        op: 'opening',
        date: SIM_TODAY,
        time: `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`,
        type: 'in',
        fund: 'account',
        amount: Math.max(0, Math.round(action.amount)),
        party: null,
        note: 'رصيد الحساب',
        saved: true,
      };
      return {
        ...state,
        movements: [...state.movements, opening],
        fundsAccountUnknown: false,
      };
    }
    case 'funds/merge': {
      /* F04 (MICRO-FUNDS §4): الدمج تحويل رصيد الحساب كله إلى الكاش —
       *  مجموع فلوسك لا يتغير (التحويل لا يمسّ الربح)، وحركات الحساب
       *  القديمة تبقى باسمه، ومكانه يصير الإطار المتقطع. */
      const account = state.movements.some((f) => f.fund === 'account' || f.from === 'account');
      const balance = fundBalance(state.movements, 'account');
      const now = new Date();
      const transfer: Movement = {
        id: nextMovementId(state.movements),
        op: 'transfer',
        date: SIM_TODAY,
        time: `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`,
        type: 'transfer',
        from: 'account',
        to: 'cash',
        amount: balance,
        party: null,
        note: 'دمج الصندوقين — صار كله في النقد',
        saved: true,
      };
      return {
        ...state,
        movements: account ? [...state.movements, transfer] : state.movements,
        fundsMerged: true,
      };
    }
    case 'funds/split': {
      /* F06 (§5): سؤال واحد «كم في الحساب الآن؟» — الفصل تحويل من
       *  الكاش بالمبلغ المكتوب (صفر مقبول)، فيرجع صندوقين. */
      const amount = Math.max(0, Math.round(action.amount));
      const now = new Date();
      const transfer: Movement = {
        id: nextMovementId(state.movements),
        op: 'transfer',
        date: SIM_TODAY,
        time: `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`,
        type: 'transfer',
        from: 'cash',
        to: 'account',
        amount,
        party: null,
        note: 'فصل الحساب',
        saved: true,
      };
      return {
        ...state,
        movements: [...state.movements, transfer],
        fundsMerged: false,
      };
    }
    case 'movement/cancelToastDismiss': {
      return { ...state, ui: { ...state.ui, cancelToast: null } };
    }
    case 'movement/undoCancel': {
      /* «تراجع» بعد الإلغاء يعيد كل شيء — الحركة تعود محفوظة بقيمها
       *  نفسها فتعود كل الأرصدة كما كانت (أمر المالك 26/12/2026). */
      const m = state.movements.find((x) => x.id === action.id);
      if (!m || !m.cancelled) return state;
      const { cancelled: _drop, ...rest } = m;
      return {
        ...state,
        movements: state.movements.map((x) => (x.id === action.id ? { ...rest, saved: true } : x)),
        ui: { ...state.ui, cancelToast: null },
      };
    }
    case 'savedNotice/show': {
      /* قطعة «تم الحفظ» فوق Toast (أمر المالك 29/12/2026) — الجديد
       *  يحل محل القديم كما Toast (23.12)، والمفتاح يتصاعد فيعيد
       *  تركيبُه حركة الدخول. */
      return {
        ...state,
        ui: {
          ...state.ui,
          savedNotice: {
            key: (state.ui.savedNotice?.key ?? 0) + 1,
            label: action.label,
            ...(action.undo ? { undo: action.undo } : {}),
            ...(action.view ? { view: action.view } : {}),
          },
        },
      };
    }
    case 'savedNotice/dismiss': {
      return state.ui.savedNotice === null ? state : { ...state, ui: { ...state.ui, savedNotice: null } };
    }
    case 'savedNotice/undo': {
      /* «تراجع» فعل منفصل عن «إلغاء العملية» (أمر المالك 29/12/2026):
       *  يعيد كل شيء كما كان بلا طلب اسم — الحركات التي أنشأها الحفظ
       *  تُرفع، وكل دين ودفعة موعد تعود لصورتها قبل الحفظ بالضبط
       *  (صورتها مسجلة في القطعة لحظة الإظهار). */
      const notice = state.ui.savedNotice;
      if (notice === null || notice.undo === undefined) return state;
      const undo = notice.undo;
      const removed = new Set(undo.movementIds);
      let debts = state.debts;
      for (const d of undo.debts ?? []) {
        const exists = debts.some((x) => x.id === d.id);
        if (d.before === null) {
          if (exists) debts = debts.filter((x) => x.id !== d.id);
        } else if (exists) {
          debts = debts.map((x) => (x.id === d.id ? d.before! : x));
        }
      }
      let occurrences = state.paymentOccurrences;
      for (const o of undo.occurrences ?? []) {
        const exists = occurrences.some((x) => x.id === o.id);
        if (o.before === null) {
          if (exists) occurrences = occurrences.filter((x) => x.id !== o.id);
        } else if (exists) {
          occurrences = occurrences.map((x) => (x.id === o.id ? o.before! : x));
        }
      }
      return {
        ...state,
        movements: state.movements.filter((m) => !removed.has(m.id)),
        debts,
        paymentOccurrences: occurrences,
        ui: { ...state.ui, savedNotice: null },
      };
    }
    case 'draft/save': {
      // Promoting the unsaved draft (س6: after saving the AskDraftCard the
      // movement joins the data and every balance changes).
      const draft = state.movements.find((m) => !m.saved && !m.cancelled);
      if (!draft) return state;
      const promoted: Movement = { ...draft, id: nextMovementId(state.movements), saved: true };
      return {
        ...state,
        movements: [...state.movements.filter((m) => m.id !== draft.id), promoted],
        ui: {
          ...state.ui,
          landPending: { ids: [promoted.id, promoted.fund].filter((v): v is string => Boolean(v)), kind: 'frequent' },
        },
      };
    }
    case 'draft/discard': {
      const draft = state.movements.find((m) => !m.saved && !m.cancelled);
      if (!draft) return state;
      return { ...state, movements: state.movements.filter((m) => m.id !== draft.id) };
    }

    // ── Orders (ر3.1 with §2.2.5: complete → مؤكد default or اتفاق مبدئي;
    //    missing price → مسودة) ───────────────────────────────────────────
    case 'order/edit': {
      // R-17 (مانج): تعديل الطلب تحديث مباشر بلا حركة مالية.
      // الحقول المتاحة حسب الحالة (قبل التسليم: البنود والسعر
      // والتاريخ؛ ملغى: العميل والملاحظة) — القرار عند النموذج.
      const o = state.orders.find((x) => x.id === action.id);
      if (!o) return state;
      // قرار المالك (الدين لازم له اسم — الجولة 3): اسم زبون عليه
      // دين مفتوح لا يُمسح — ويُقبل تغييره بغيره.
      if (
        'customer' in action.patch &&
        !String(action.patch.customer ?? '').trim() &&
        o.customer?.trim() &&
        state.debts.some((d) => d.linkedOrderId === o.id && d.kind === 'saleRemainder' && !d.settled)
      ) {
        return state;
      }
      return {
        ...state,
        orders: state.orders.map((x) =>
          x.id === action.id
            ? {
                ...x,
                ...('customer' in action.patch ? { customer: action.patch.customer! } : {}),
                ...('content' in action.patch ? { content: action.patch.content ?? '' } : {}),
                ...('price' in action.patch && action.patch.price != null ? { price: action.patch.price } : {}),
                ...('dueDate' in action.patch && action.patch.dueDate ? { dueDate: action.patch.dueDate } : {}),
                /* أمر المالك (الجولة 4، البند 3): وقت الطلب ومدته
                 *  يُعدَّلان قبل التسليم — key في patch يعني التغيير
                 *  (والقيمة null تمسح الوقت ومدته معه). */
                ...('time' in action.patch ? { time: action.patch.time ?? null } : {}),
                ...('time' in action.patch && action.patch.time == null
                  ? { durationMinutes: null }
                  : 'durationMinutes' in action.patch
                    ? { durationMinutes: action.patch.durationMinutes ?? null }
                    : {}),
                ...('lines' in action.patch && action.patch.lines ? { lines: action.patch.lines } : {}),
              }
            : x,
        ),
      };
    }
    case 'order/save': {
      const input = action.input;
      // القرار 83: اسم العميل اختياري دائمًا (أُلغي E-NAME-REQUIRED-
      // FOR-DEBT وإجبار concept 107) — المطلوب عنوان (content)
      // وموعد أو سعر.
      if (!input.content.trim() || !input.dueDate) return state; // القرار 83: العميل اختياري
      const missing: string[] = [];
      if (input.price === null) missing.push('السعر');
      const order: SimState['orders'][number] = {
        id: nextOrderId(state.orders, state.project),
        project: state.project,
        customer: input.customer,
        content: input.content,
        price: input.price,
        dueDate: input.dueDate,
        time: input.time,
        durationMinutes: input.durationMinutes,
        ...(input.lines?.length ? { lines: input.lines } : {}),
        status: 'scheduled', // أ2: بداية الطلب «مجدول» دائمًا — الناقص بعلم missing
        ...(input.note ? { note: input.note } : {}),
        ...(missing.length > 0 ? { missing } : {}),
      };
      return { ...state, orders: [...state.orders, order] };
    }
    // ── «مواعيد الدفع» (0.20.0 — القرار 81ج) ── تذكير لا
    // قيد (PS-2): الجدولان بيانات عادية R-17. «دفعت» وحفظ
    // العملية يغلقان الدفعة (PS-4) بمعرّف الربط.
    case 'paymentSchedule/add': {
      return { ...state, paymentSchedules: [...state.paymentSchedules, action.input] };
    }
    case 'paymentSchedule/stop': {
      // PS-10: «أوقف الموعد» لا يحذف ما دُفع.
      return {
        ...state,
        paymentSchedules: state.paymentSchedules.map((p) =>
          p.id === action.id ? { ...p, stoppedOn: action.stoppedOn } : p,
        ),
      };
    }
    case 'paymentSchedule/edit': {
      // PS-9 (conf92): تعديل الموعد يسري على الدفعات القادمة وحدها.
      // كل دفعة ماضية (dueOn < اليوم) — مفتوحة أو مدفوعة أو متخطاة —
      // تُخزَّن بمبلغها الحالي قبل الرقعة، فتقرأها occurrencesOf
      // المخزنةَ فلا يعاد توليدها بالمبلغ الجديد.
      const before = state.paymentSchedules.find((p) => p.id === action.id);
      if (!before) return state;
      const isPast = (dueOn: string) => dueOn < SIM_TODAY;
      const existingIds = new Set(state.paymentOccurrences.map((o) => o.id));
      const materialized = occurrencesOf(before, state.paymentOccurrences, SIM_TODAY)
        .filter((o) => isPast(o.dueOn) && !existingIds.has(o.id))
        .map((o) => ({ ...o }));
      return {
        ...state,
        paymentOccurrences: [...state.paymentOccurrences, ...materialized],
        paymentSchedules: state.paymentSchedules.map((p) =>
          p.id === action.id ? { ...p, ...action.patch } : p,
        ),
      };
    }
    case 'movement/delete': {
      // conf92 ج1-6 — PS-7 وحدوده: حذف العملية يعيد الدفعة
      // المرتبطة open والرصيد يعود. حركات الطلب (تسليم وقبض
      // ودفعة مقدمة ومرتجع) لا تُحذف أبدًا — تراجعها عبر
      // أفعال الطلب نفسها وإلا بقي الطلب بحالته بلا حركاته.
      // وسداد الدين يعيد المتبقي على خط الدين كما كان
      // (كاملًا كان أو جزئيًا).
      const m = state.movements.find((x) => x.id === action.id);
      if (!m) return state;
      // حركات الطلب مقيّدة بالطلب: تُرفض.
      if (m.linkedOrderId && ['deliver', 'prepayment', 'collect', 'refund'].includes(m.op)) {
        return state;
      }
      // سداد دين: إعادة المتبقي بمقدار السداد.
      let debts = state.debts;
      if (m.linkedDebtId && (m.op === 'pay' || m.op === 'collect')) {
        const d = debts.find((x) => x.id === m.linkedDebtId);
        if (d) {
          const paid = Math.max(0, d.paid - m.amount);
          const remaining = d.total - paid;
          debts = debts.map((x) =>
            x.id === d.id
              ? { ...x, paid, remaining, settled: false }
              : x,
          );
        }
      }
      return {
        ...state,
        movements: state.movements.filter((x) => x.id !== action.id),
        debts,
        paymentOccurrences: state.paymentOccurrences.map((o) =>
          o.linkedMovementId === action.id
            ? ({
                ...o,
                state: 'open' as const,
                linkedMovementId: null,
              } as PaymentOccurrence)
            : o,
        ),
      };
    }
    case 'paymentOccurrence/skip': {
      // PS-8: «لن أدفعه هذه المرة» skipped — لا أثر مالي.
      const existing = state.paymentOccurrences.find(
        (o) => o.scheduleId === action.scheduleId && o.dueOn === action.dueOn,
      );
      const rec: PaymentOccurrence = existing
        ? { ...existing, state: 'skipped' }
        : {
            id: `${action.scheduleId}:${action.dueOn}`,
            scheduleId: action.scheduleId,
            dueOn: action.dueOn,
            amount: state.paymentSchedules.find((p) => p.id === action.scheduleId)?.amount ?? 0,
            state: 'skipped',
          };
      return {
        ...state,
        paymentOccurrences: existing
          ? state.paymentOccurrences.map((o) => (o.id === rec.id ? rec : o))
          : [...state.paymentOccurrences, rec],
      };
    }
    case 'paymentOccurrence/reopen': {
      return {
        ...state,
        paymentOccurrences: state.paymentOccurrences.map((o) =>
          o.scheduleId === action.scheduleId && o.dueOn === action.dueOn
            ? { ...o, state: 'open', linkedMovementId: undefined }
            : o,
        ),
      };
    }

    case 'order/track': {
      // P-21: OP-TRACKER-ADD — إعادة الطلب المخفي إلى المتتبّع
      // (عكس order/detrack ح38: يزيل علامة الإخفاء وحدها).
      if (!state.orders.some((o) => o.id === action.id)) return state;
      return {
        ...state,
        orders: state.orders.map((o) =>
          o.id === action.id ? { ...o, hiddenFromTracker: undefined } : o,
        ),
      };
    }
    case 'order/undoDelivery': {
      // P-75 — إلغاء التسليم: يُلغى إيراد التسليم بحركة عكسية
      // ويعود الطلب «مجدولًا» (spec-final OP-UNDO-DELIVERY).
      const order = state.orders.find((o) => o.id === action.id);
      if (!order || (order.status !== 'deliveredUnpaid' && order.status !== 'completed')) return state;
      const deliverMove = [...state.movements]
        .reverse()
        .find((m) => m.saved && m.linkedOrderId === order.id && m.op === 'deliver');
      if (!deliverMove) return state;
      const reverse = {
        ...deliverMove,
        id: nextMovementId(state.movements),
        type: deliverMove.type === 'in' ? ('out' as const) : ('in' as const),
        amount: deliverMove.amount,
        note: 'إلغاء التسليم — حركة عكسية',
      };
      // OP-UNDO-DELIVERY: Q20 من كل قيد فعّال مرتبط بالتسليم —
      // خط «متبقٍ على طلب» يُغلق معه (لا دين مفتوحًا على طلب رجع
      // مجدولًا)؛ الدفعات المقدمة تبقى في الصندوق كما هي (المال
      // يبقى دفعة مقدمة — spec-final OP-UNDO-DELIVERY).
      // أمر المالك 29/12/2026 (الدَّين يُحسب): الإغلاق هنا إبطال لا
      // دفع — علم voided (المدفوع يبقى مجموع قبضه الحقيقي من
      // العمليات، والحساب يعرضه صفراً ومغلقاً).
      const debtsAfterUndo = state.debts.map((d) =>
        d.linkedOrderId === order.id && d.kind === 'saleRemainder' && !d.settled
          ? { ...d, voided: true as const }
          : d,
      );
      return {
        ...state,
        movements: [...state.movements, reverse],
        debts: debtsAfterUndo,
        orders: state.orders.map((o) =>
          o.id === order.id ? { ...o, status: 'scheduled' as const } : o,
        ),
      };
    }
    case 'order/detrack': {
      // ح38/مانج T31 (concept-final «الحذف من المتتبّع»: إخفاء
      // فقط، لا يتغير أي رقم مالي) — علامة على الطلب: يختفي من
      // المتتبّع وتبقى حركاته وسجل المبيعات وأرقامه كما هي.
      // القوائم (OrdersScreen/TodayScreen) تقرأ العلامة وتصفّي.
      const idx = state.orders.findIndex((o) => o.id === action.id);
      if (idx < 0) return state;
      return {
        ...state,
        orders: state.orders.map((o) =>
          o.id === action.id ? { ...o, hiddenFromTracker: true } : o,
        ),
      };
    }
    case 'order/retrack': {
      // التراجع (ح27 «تراجع»): يعيد الطلب إلى فهرسه نفسه (ق2 ح15).
      const last = state.ui.lastDetrack;
      if (!last || last.order.id !== action.id) return state;
      const orders = [...state.orders];
      orders.splice(Math.min(last.index, orders.length), 0, last.order);
      return { ...state, orders, ui: { ...state.ui, lastDetrack: null } };
    }
    case 'order/priceFix': {
      // P-76 (OP-PRICE-CORRECTION — بعد التسليم، تسجيل خطأ فقط):
      // Q20 من قيد التسليم القديم وقيد Q5 جديد بالسعر الجديد
      // بنفس تاريخ التسليم الأصلي (spec-final)، وخط «متبقٍ على
      // طلب» يعاد فتحه بالفرق الجديد (أو يُغلق إن كفى المدفوع).
      const order = state.orders.find((o) => o.id === action.id);
      if (!order || order.price == null || action.price <= 0) return state;
      if (order.status !== 'deliveredUnpaid' && order.status !== 'completed') return state;
      const deliverMove = [...state.movements]
        .reverse()
        .find((m) => m.saved && m.linkedOrderId === order.id && m.op === 'deliver' && m.type === 'in');
      if (!deliverMove) return state;
      const paid = orderPaid(order, state.movements);
      // قرار المالك (الدين لازم له اسم — الجولة 3): تصحيح السعر
      // إلى أعلى على بيع بلا اسم وبقي مبلغ يُطلب في شاشة التصحيح
      // نفسها — يُرفض هنا بلا اسم، ويُعتمد الاسم مع الفعل.
      if (
        action.price > order.price &&
        paid < action.price &&
        !order.customer?.trim() &&
        !action.customer?.trim()
      ) {
        return state;
      }
      const fixedCustomer =
        order.customer?.trim() || (action.customer?.trim() ? action.customer.trim() : null);
      const reverse = {
        ...deliverMove,
        id: nextMovementId(state.movements),
        type: 'out' as const,
        amount: deliverMove.amount,
        note: 'تصحيح السعر — عكس الإيراد السابق',
      };
      const correct = {
        ...deliverMove,
        id: nextMovementId([...state.movements, reverse]),
        type: 'in' as const,
        amount: action.price,
        op: 'priceCorrection' as const,
        note: 'تصحيح السعر — الإيراد الجديد',
      };
      // خط المتبقي: يعاد حسابه بالسعر الجديد (paid ثابت — القبض
      // لا يتغير بتصحيح السعر).
      const debts = state.debts.map((d) => {
        if (d.linkedOrderId !== order.id || d.kind !== 'saleRemainder' || d.settled) return d;
        const total = Math.max(0, action.price - paid);
        return {
          ...d,
          total,
          remaining: Math.max(0, total - d.paid),
          settled: total <= d.paid,
        };
      });
      const newStatus: OrderStatus =
        paid >= action.price ? 'completed' : 'deliveredUnpaid';
      return {
        ...state,
        movements: [...state.movements, reverse, correct],
        debts,
        orders: state.orders.map((o) =>
          o.id === order.id
            ? { ...o, price: action.price, status: newStatus, customer: fixedCustomer ?? o.customer }
            : o,
        ),
      };
    }
        case 'order/deliver': {
      // ر3.3 — double fast taps are recorded once. §4.1: سُلّم وبقي مبلغ ←
      // «مُسلّم – بانتظار الدفع»، وسُلّم ولا متبقٍ ← «مكتمل».
      // تسليم (E-PRICE-REQUIRED).
      const order = state.orders.find((o) => o.id === action.id);
      if (!order || order.status !== 'scheduled' || order.price === null) return state;
      const paid = orderPaid(order, state.movements);
      // قرار المالك (الدين لازم له اسم — الجولة 3): تسليم بقي منه
      // مبلغ وطلب بلا اسم يُرفض هنا لا في الشاشة وحدها — الاسم
      // يُطلب في شاشة التسليم نفسها ثم يمرر مع الفعل.
      if (!order.customer?.trim() && !action.customer?.trim() && paid < order.price) {
        return state;
      }
      // الاسم المُدخل في شاشة التسليم يُعتمد على الطلب (ويمكن
      // تغيير اسم زبون عليه دين مفتوح — لا يُمسح فقط).
      const deliveredCustomer =
        order.customer?.trim() || (action.customer?.trim() ? action.customer.trim() : null);
      const status: OrderStatus = paid >= order.price ? 'completed' : 'deliveredUnpaid';
      // القرار 80ب — Q5: التسليم قيد: إيراد P بتاريخ اليوم (حركة
      // deliver)، واستهلاك الدفعات المقدمة، وخط «متبقٍ على طلب»
      // للفارق (concept §13.4). لا رقم مالي بلا حركة تفسره.
      // القرار 83: الديون بسببها (عنوان الطلب) حين لا اسم —
      // «تفصيل فستان، باقٍ 20.000».
      const debtParty = deliveredCustomer ? deliveredCustomer : order.content;
      const fx = deliverEffect({
        orderId: order.id,
        customer: deliveredCustomer,
        price: order.price,
        prepaid: paid,
        date: SIM_TODAY,
      });
      let next = applyOpEffect(state, fx, debtParty);
      if (fx.newDebt) {
        // ربط خط المتبق بالطلب (يقرأه المرتجع وورقة الطلب).
        const id = next.debts[next.debts.length - 1]!.id;
        next = {
          ...next,
          debts: next.debts.map((d) =>
            d.id === id ? { ...d, linkedOrderId: order.id, note: `متبقٍ على ${order.id}` } : d,
          ),
        };
      }
      return {
        ...next,
        orders: next.orders.map((o) =>
          o.id === action.id ? { ...o, status, customer: deliveredCustomer ?? o.customer } : o,
        ),
      };
    }
    // ── القرار 80ب — القيود الثلاثة (Q15/Q16/Q17) ────────────
    case 'order/saveDelivered': {
      // الجولة 3 البند 2: «حفظ وتم التسليم» فعل واحد — ينجح كله أو
      // لا يُحفظ شيء (لا فعلان متتاليان): الحفظ ثم التحصيل ثم
      // التسليم تُركَّب هنا داخل reduce واحد، وأي خطوة ترفض
      // (بلا اسم وبقية — قرار الديون، أو بلا سعر) تُرجع الحالة
      // كما هي فلا يبقى أي جزء من الأجزاء الثلاثة.
      const input = action.input;
      // رقم الطلب يُحسب قبل الحفظ — نفس الرقم الذي سيؤخذ
      // (بعد الحفظ يتقدم nextOrderId فلا يطابق الطلب المحفوظ).
      const id = nextOrderId(state.orders, state.project);
      let next = reducer(state, { type: 'order/save', input });
      if (next === state) return state;
      if (action.collect && action.collect.amount > 0) {
        next = reducer(next, {
          type: 'movement/save',
          input: {
            type: 'in',
            op: 'prepayment',
            fund: action.collect.fund,
            amount: action.collect.amount,
            party: input.customer.trim() || null,
            note: input.dueDate > SIM_TODAY ? 'دفعة مقدمة' : 'تحصيل فوري',
            linkedOrderId: id,
          },
        });
        if (next === state) return state;
      }
      const afterCollect = next;
      next = reducer(next, { type: 'order/deliver', id, customer: input.customer });
      if (next === afterCollect) return state; // التسليم رُفض: لا شيء يُحفظ
      return next;
    }
    case 'order/cancelSale': {
      // OP-CANCEL-SALE: قبل التسليم فقط (E-CANCEL-DELIVERED)، والإلغاء
      // نهائي (spec-final). بلا دفعات: لا قيد وال حالة «ملغى» (13.5).
      const order = state.orders.find((o) => o.id === action.id);
      if (!order || order.status !== 'scheduled') return state;
      const prepaid = orderPaid(order, state.movements);
      const refund: RefundChoice =
        action.refund.mode === 'now'
          ? { mode: 'now', fund: action.refund.fund }
          : { mode: 'later' };
      const fx = cancelSaleEffect({
        orderId: order.id,
        customer: order.customer,
        prepaid,
        kept: action.kept,
        refund,
        date: SIM_TODAY,
      });
      let next = applyOpEffect(state, fx, order.customer);
      next = {
        ...next,
        orders: next.orders.map((o) =>
          o.id === action.id ? { ...o, status: 'cancelled' as OrderStatus } : o,
        ),
      };
      return next;
    }
    case 'order/return': {
      // OP-RETURN: على مُسلَّم فقط (E-SALE-STATE)، وr ≤ صافي إيراد الطلب
      // (E-RETURN-AMOUNT). صافي الإيراد = إيراد التسليم − مرتجعاته السابقة.
      const order = state.orders.find((o) => o.id === action.id);
      if (!order || (order.status !== 'deliveredUnpaid' && order.status !== 'completed')) return state;
      const netRevenue =
        state.movements
          .filter((m) => m.saved && m.linkedOrderId === order.id && m.op === 'deliver')
          .reduce((s2, m) => s2 + m.amount, 0) -
        state.movements
          .filter((m) => m.saved && m.linkedOrderId === order.id && m.op === 'return')
          .reduce((s2, m) => s2 + m.amount, 0);
      if (action.amount <= 0 || action.amount > netRevenue) return state;
      const debt = state.debts.find(
        (d) => d.linkedOrderId === order.id && d.kind === 'saleRemainder' && !d.settled,
      );
      const outstanding = debt ? debt.remaining : 0;
      const refund: RefundChoice =
        action.refund.mode === 'now'
          ? { mode: 'now', fund: action.refund.fund }
          : { mode: 'later' };
      const fx = returnEffect({
        orderId: order.id,
        customer: order.customer,
        netRevenue,
        outstanding,
        amount: action.amount,
        refund,
        date: SIM_TODAY,
        debtId: debt?.id,
      });
      let next = applyOpEffect(state, fx, order.customer);
      // خصم x من خط «متبقٍ على طلب» إن وُجد
      if (debt && fx.receivableDelta) {
        const paid = debt.paid - fx.receivableDelta;
        next = {
          ...next,
          debts: next.debts.map((d) =>
            d.id === debt.id
              ? { ...d, paid, remaining: Math.max(0, d.total - paid) }
              : d,
          ),
        };
      }
      // الطلب المكتمل قد يصير «مُسلَّم – بانتظار الدفع» إن عاد له متبقٍ
      if (order.status === 'completed' && debt && outstanding < action.amount) {
        next = {
          ...next,
          orders: next.orders.map((o) =>
            o.id === order.id ? { ...o, status: 'deliveredUnpaid' as OrderStatus } : o,
          ),
        };
      }
      return next;
    }
    case 'debt/rename': {
      /* أمر المالك 29/12/2026 (البند 4): إضافة اسم لدين قديم بلا اسم
       *  من صفحة الدين — الاسم وحده يتغير (بلا فرق فلس في رقم)،
       *  والاسم الفارغ مرفوض. */
      const name = action.party.trim();
      if (!name) return state;
      const debt = state.debts.find((d) => d.id === action.debtId);
      if (!debt || debt.party === name) return state;
      return { ...state, debts: state.debts.map((d) => (d.id === debt.id ? { ...d, party: name } : d)) };
    }
    case 'form/priorDebt': {
      /* أمر المالك 29/12/2026 (البند 9 — دين سابق مفتوح): دين نشأ قبل
       *  استعمال مايكرو ولم يُدفع — الاسم إجباري، وتاريخ النشوء اليوم
       *  افتراضياً ولا مستقبل. لا يحرّك أي صندوق (بلا حركة أصلاً) ولا
       *  يؤثر على ربح الفترة (الثابت I5 — نشوء دين ليس ربحاً ولا
       *  مصروفاً): خط مفتوح وحده يدخل قائمته. */
      const input = action.input;
      const party = input.party.trim();
      if (!(input.amount > 0) || !party || input.since > SIM_TODAY) return state;
      const debt: Debt = {
        id: nextDebtId(state.debts),
        party,
        kind: input.direction === 'collect' ? 'priorReceivable' : 'priorPayable',
        since: input.since,
        side: input.direction === 'collect' ? 'forYou' : 'againstYou',
        total: input.amount,
        paid: 0,
        remaining: input.amount,
        dueDate: null,
        overdue: false,
        settled: false,
      };
      const next: SimState = {
        ...state,
        debts: [...state.debts, debt],
        ui: { ...state.ui, landPending: { ids: [debt.id], kind: 'frequent' } },
      };
      /* قطعة «تم الحفظ» (البند 1): التراجع يرفع الخط كأنه لم يكن. */
      return withSavedNotice(state, next, 'تم الحفظ');
    }
    case 'debt/fixPrior': {
      /* البند 9: تصحيح دين سابق من صفحة الدين — يُرفض إن سُجّل عليه
       *  تحصيل أو سداد (عملياته المانعة تُعرض في صفحته)؛ والتصحيح
       *  الناجح يعيد فتحه بأرقامه الجديدة (المدفوع صفر — بلا عمليات
       *  عليه أصلاً) بلا أي حركة صندوق ولا أثر على الربح. */
      const debt = state.debts.find((d) => d.id === action.debtId);
      if (!debt || (debt.kind !== 'priorReceivable' && debt.kind !== 'priorPayable')) return state;
      if (priorDebtBlockers(state.movements, debt.id).length > 0) return state;
      const party = action.patch.party !== undefined ? action.patch.party.trim() : debt.party;
      const total = action.patch.amount !== undefined ? action.patch.amount : debt.total;
      const since = action.patch.since !== undefined ? action.patch.since : debt.since;
      if (!party || !(total > 0) || since > SIM_TODAY) return state;
      const paid = 0; // بلا عمليات مانعة فلا مدفوع
      return {
        ...state,
        debts: state.debts.map((d) =>
          d.id === debt.id
            ? { ...d, party, since, total, paid, remaining: total, settled: false }
            : d,
        ),
      };
    }
    case 'debt/writeoff': {
      // OP-WRITE-OFF (Q17): على أي خط «لك» مفتوح، a ≤ المتبقي.
      const debt = state.debts.find((d) => d.id === action.debtId);
      if (!debt || debt.settled || debt.side !== 'forYou') return state;
      if (action.amount <= 0 || action.amount > debt.remaining) return state;
      const fx = writeoffEffect({
        debtId: debt.id,
        party: debt.party,
        amount: action.amount,
        lineKind:
          debt.kind === 'saleRemainder' || debt.kind === 'priorReceivable' || debt.kind === 'loan'
            ? debt.kind
            : 'saleRemainder',
        orderId: debt.linkedOrderId,
        date: SIM_TODAY,
      });
      let next = applyOpEffect(state, fx, debt.party);
      const paid = debt.paid + action.amount;
      next = {
        ...next,
        debts: next.debts.map((d) =>
          d.id === debt.id
            ? { ...d, paid, remaining: Math.max(0, d.total - paid) }
            : d,
        ),
      };
      return next;
    }

    // ── Debts (ر2.3) ──────────────────────────────────────────────────────
    case 'debt/pay': {
      const debt = state.debts.find((d) => d.id === action.debtId);
      if (!debt || debt.settled) return state;
      if (action.amount <= 0 || action.amount > debt.remaining) return state; // «اكتب مبلغاً حتى 45 د»
      const paid = debt.paid + action.amount;
      const remaining = debt.remaining - action.amount;
      const movement: Movement = {
        id: nextMovementId(state.movements),
        date: SIM_TODAY,
        time: nowTime(),
        type: 'in',
        op: 'collect', // مانج: استلام مبلغ مستحق ← «تحصيل» (op.collect)
        fund: action.fund,
        amount: action.amount,
        party: debt.party,
        note: 'تحصيل',
        linkedDebtId: debt.id,
        ...(debt.linkedOrderId ? { linkedOrderId: debt.linkedOrderId } : {}),
        saved: true,
      };
      return {
        ...state,
        movements: [...state.movements, movement],
        debts: state.debts.map((d) =>
          d.id === debt.id
            ? {
                ...d,
                paid,
                remaining,
                settled: remaining === 0,
                paidByMovement: movement.id,
              }
            : d,
        ),
        // ح26/ت11: الدفعة تُضاء على صف الدين وصندوقها وحركتها بعد الإغلاق.
        ui: {
          ...state.ui,
          landPending: {
            ids: [debt.id, movement.id, action.fund].filter((v): v is string => Boolean(v)),
            kind: 'frequent',
          },
        },
      };
    }

    // ── Deliveries (ر4.1–ر4.4) ────────────────────────────────────────────
    case 'delivery/create': {
      const d: SimState['deliveries'][number] = {
        id: nextDeliveryId(state.deliveries),
        owner: state.project === 'reef' ? 'حلويات بيت الريف' : 'Zman Greens',
        from: action.input.from,
        to: action.input.to,
        date: action.input.date,
        time: action.input.time,
        driver: action.input.driver,
        quotes: [],
        status: 'awaitingQuote', // «اطلب توصيلاً» → بانتظار عرض سعر
        evidence: null,
        description: action.input.content,
      };
      return { ...state, deliveries: [...state.deliveries, d] };
    }
    case 'quote/submit': {
      const d = state.deliveries.find((x) => x.id === action.deliveryId);
      if (!d || action.amount <= 0) return state;
      // A previous own quote becomes superseded (§5.6 ت4 note).
      const quotes = d.quotes.map((q) => (q.state === 'valid' ? { ...q, state: 'superseded' as const } : q));
      return {
        ...state,
        deliveries: state.deliveries.map((x) =>
          x.id === d.id
            ? {
                ...x,
                quotes: [...quotes, { amount: action.amount, time: nowTime(), state: 'valid' as const }],
                status: 'quoteArrived',
              }
            : x,
        ),
        notifications: [
          ...state.notifications,
          { key: 'quote_submitted', role: 'owner', object: d.id, time: '12:30 م', read: false },
        ],
      };
    }
    case 'quote/accept': {
      const d = state.deliveries.find((x) => x.id === action.deliveryId);
      const valid = d?.quotes.find((q) => q.state === 'valid');
      if (!d || !valid) return state;
      return {
        ...state,
        deliveries: state.deliveries.map((x) =>
          x.id === d.id
            ? {
                ...x,
                quotes: x.quotes.map((q) =>
                  q === valid
                    ? { ...q, state: 'accepted' as const }
                    : q.state === 'valid'
                      ? { ...q, state: 'superseded' as const }
                      : q,
                ),
                status: 'accepted',
              }
            : x,
        ),
        // The quote notification becomes read (ر4.2).
        notifications: state.notifications.map((n) =>
          n.key === 'quote_submitted' && n.object === d.id ? { ...n, read: true } : n,
        ),
      };
    }
    case 'quote/undo': {
      // أمر المالك 26/12 (الجزء 3-أ): «وافق» ثم «تراجع» خلال 5 ثوانٍ —
      // يعكس القرار فوراً: العرض المقبول يعود سارياً، والطلب يعود
      // بانتظار القرار، وإشعار العرض يعود غير مقروء. عروضُ قُبِضت قبل
      // هذا القبول تبقى على حالها (لا حالة تعود لغير المقبول — بيانات
      // التجربة عرض ساري واحد لكل طلب).
      const d = state.deliveries.find((x) => x.id === action.deliveryId);
      const accepted = d?.quotes.find((q) => q.state === 'accepted');
      if (!d || !accepted || d.status !== 'accepted') return state;
      return {
        ...state,
        deliveries: state.deliveries.map((x) =>
          x.id === d.id
            ? {
                ...x,
                quotes: x.quotes.map((q) => (q === accepted ? { ...q, state: 'valid' as const } : q)),
                status: 'quoteArrived',
              }
            : x,
        ),
        notifications: state.notifications.map((n) =>
          n.key === 'quote_submitted' && n.object === d.id ? { ...n, read: false } : n,
        ),
      };
    }
    case 'delivery/start': {
      const d = state.deliveries.find((x) => x.id === action.deliveryId);
      if (!d || d.status !== 'accepted') return state;
      return {
        ...state,
        deliveries: state.deliveries.map((x) => (x.id === d.id ? { ...x, status: 'inProgress' } : x)),
      };
    }
    case 'delivery/complete': {
      const d = state.deliveries.find((x) => x.id === action.deliveryId);
      if (!d || d.status !== 'inProgress' || !d.evidence) return state;
      // ر4.3: the slide without the photo is disabled at the UI; the reducer
      // requires the evidence the flow demanded.
      return {
        ...state,
        deliveries: state.deliveries.map((x) =>
          x.id === d.id ? { ...x, status: 'done', evidenceProvided: action.evidence } : x,
        ),
      };
    }
    case 'issue/propose': {
      const d = state.deliveries.find((x) => x.id === action.deliveryId);
      if (!d || d.status !== 'inProgress') return state;
      return {
        ...state,
        deliveries: state.deliveries.map((x) =>
          x.id === d.id
            ? { ...x, status: 'failed', description: `${x.description ?? ''} · تعذّر: ${action.reason} — ${action.action}`.replace(/^ · /, '') }
            : x,
        ),
        notifications: [
          ...state.notifications,
          { key: 'status_changed', role: 'owner', object: d.id, time: '12:30 م', read: false },
        ],
      };
    }
    case 'issue/resolve': {
      const d = state.deliveries.find((x) => x.id === action.deliveryId);
      if (!d || d.status !== 'failed') return state;
      // Approval closes the mission (تعذّر مُقفل — ر4.4);
      // refusal returns it to the driver to retry (قيد التنفيذ).
      return {
        ...state,
        deliveries: state.deliveries.map((x) =>
          x.id === d.id ? { ...x, status: action.approve ? 'failed' : 'inProgress', issueClosed: action.approve ? true : x.issueClosed } : x,
        ),
      };
    }

    // ── Market (ر5.2 / ر5.3) ──────────────────────────────────────────────
    case 'listing/create': {
      const l: SimState['listings'][number] = {
        id: nextListingId(state.listings),
        supplier: 'مخبز الأصيل للجملة',
        title: action.input.title,
        price: null,
        tiers: action.input.tiers.map((t) => ({ ...t })),
        availability: 'available',
        qty: null,
        status: 'underReview',
        since: 'الآن',
        imageCount: action.input.imageCount,
        governorate: 'إربد',
        category: 'مخبوزات',
        minOrder: '—',
      };
      return { ...state, listings: [...state.listings, l] };
    }
    case 'listing/edit': {
      // جولة المستخدم: the supplier edits a published price — the edit goes
      // to the review queue exactly like ع4's baked-in edit.
      const l = state.listings.find((x) => x.id === action.listingId);
      if (!l || !Number.isFinite(action.price) || action.price <= 0 || l.status !== 'approved') return state;
      return {
        ...state,
        listings: state.listings.map((x) =>
          x.id === l.id ? { ...x, editedPrice: action.price, status: 'approvedWithEdit' as const, since: 'الآن' } : x,
        ),
        reviewQueue: [...state.reviewQueue, { kind: 'listingEdit' as const, ref: l.id, since: 'الآن' }],
      };
    }
    case 'listing/report': {
      const l = state.listings.find((x) => x.id === action.listingId);
      if (!l || !action.reason.trim()) return state;
      return {
        ...state,
        listings: state.listings.map((x) =>
          x.id === l.id ? { ...x, reports: [...(x.reports ?? []), action.reason] } : x,
        ),
      };
    }
    case 'listing/approve': {
      const l = state.listings.find((x) => x.id === action.listingId);
      if (!l) return state;
      return {
        ...state,
        listings: state.listings.map((x) => (x.id === l.id ? { ...x, status: 'approved', since: undefined } : x)),
        reviewQueue: state.reviewQueue.filter((r) => !(r.kind === 'listing' && r.ref === l.id)),
      };
    }
    case 'listing/reject': {
      const l = state.listings.find((x) => x.id === action.listingId);
      if (!l || !action.reason.trim()) return state; // الرفض بسبب غير فارغ
      return {
        ...state,
        listings: state.listings.map((x) =>
          x.id === l.id ? { ...x, status: 'rejected', rejectReason: action.reason, since: undefined } : x,
        ),
        reviewQueue: state.reviewQueue.filter((r) => !(r.kind === 'listing' && r.ref === l.id)),
      };
    }
    case 'listing/stop': {
      // جولة المستخدم (§6.4): «أبقِ العرض» clears the reports and keeps the
      // listing; «أوقف العرض» hides it from every buyer's market and tells
      // the supplier through a moderation notification.
      const l = state.listings.find((x) => x.id === action.listingId);
      if (!l) return state;
      return {
        ...state,
        listings: state.listings.map((x) =>
          x.id === l.id
            ? action.stop
              ? { ...x, stopped: true, reports: [] }
              : { ...x, stopped: false, reports: [] }
            : x,
        ),
        reportsQueue: state.reportsQueue.filter((r) => r.ref !== l.id),
        notifications: action.stop
          ? [...state.notifications, { key: 'moderation_decision' as const, role: 'supplier' as const, object: l.id, time: 'الآن', read: false }]
          : state.notifications,
      };
    }
    case 'driver/reject': {
      const driver = state.drivers.find((d) => d.id === action.driverId);
      if (!driver || driver.status !== 'pendingReview' || !action.reason.trim()) return state;
      return {
        ...state,
        drivers: state.drivers.map((d) => (d.id === driver.id ? { ...d, status: 'rejected' as const } : d)),
        driversQueue: state.driversQueue.filter((r) => r.ref !== driver.id),
      };
    }
    case 'edit/approve': {
      // ع4's edit: the published price becomes the edited one.
      const l = state.listings.find((x) => x.id === action.listingId);
      if (!l || l.editedPrice === null || l.editedPrice === undefined) return state;
      return {
        ...state,
        listings: state.listings.map((x) =>
          x.id === l.id ? { ...x, price: l.editedPrice!, editedPrice: null, status: 'approved', since: undefined } : x,
        ),
        reviewQueue: state.reviewQueue.filter((r) => !(r.kind === 'listingEdit' && r.ref === l.id)),
      };
    }
    case 'driver/approve': {
      const driver = state.drivers.find((d) => d.id === action.driverId);
      if (!driver || driver.status !== 'pendingReview') return state;
      return {
        ...state,
        drivers: state.drivers.map((d) => (d.id === driver.id ? { ...d, status: 'approved' } : d)),
        driversQueue: state.driversQueue.filter((r) => r.ref !== driver.id),
      };
    }

    // ── Notifications ─────────────────────────────────────────────────────
    case 'notification/read':
      return {
        ...state,
        notifications: state.notifications.map((n) =>
          n.key === action.key && n.object === action.object ? { ...n, read: true } : n,
        ),
      };
    case 'ui/responsibilitySeen':
      // S-مراجع (G-02): موافقة واضحة مسجَّلة في الجلسة.
      return { ...state, ui: { ...state.ui, responsibilitySeen: true } };
    case 'notification/push':
      // S-مراجع: إشعار عام من شاشات الإدارة (A-10 للتقييم، G-05 للتجربة…).
      return {
        ...state,
        notifications: [
          ...state.notifications,
          { key: action.key, role: action.role, object: action.object, time: '11:05 ص', read: false },
        ],
      };

    // ── Shell settings (§5.7 / §5.6) ─────────────────────────────────────
    case 'tabOrder/set':
      return { ...state, tabOrder: action.order };
    case 'toggles/set':
      return { ...state, toggles: { ...state.toggles, ...action.patch } };
    case 'identity/set':
      return { ...state, identity: { ...state.identity, ...action.patch } };
    case 'data/reset':
      // «ابدأ من جديد» — everything back to the original (owner decision 2).
      return { ...initialState(), role: null };

    // ── Navigation (transient; the file:// single build needs no router) ───
    case 'ui/navigate': {
      // M5 — kind يحمل طريقة الوصول للانتقال (ح08/ح10): الشاشة الفرعية
      // تحفظ التي جاءت منها (prevScreen) ليصح الرجوع؛ التبويب يصفّرها.
      // المجموعة 2 (MAIN-SCREENS 4.3): التطبيق يحفظ آخر عرض اختاره
      // المستخدم — مغادرة الطلبات لم تعد تعيد طريقة العرض (كانت 0.3.14
      // تعيدها إلى القائمة حين كانت الافتراض)؛ مدخل التقويم في التاريخ
      // يظل يمثل التبديل ويوازنه رجوع المتصفح.
      // M5 + #56 — kind يحمل طريقة الوصول للانتقال (ح08/ح10): كل forward
      // يدفع الشاشة التي غادرها على سلسلة الرجوع (navStack) فيعمل الرجوع
      // بعد أي عمق (كان M5-أ يربط أول forward وحده فيصفّر الثاني الشاشةَ
      // الأم ويحاصر المستخدم)؛ التبويب يصفّر السلسلة كلها. from الصريح
      // (7191b507) يستبدل رأس السلسلة كما كان يستبدل prevScreen وحده.
      const kind = action.kind ?? 'tab';
      // §9.0 (تبويب «سجلّي»): فتح السجل يمسح نقطة «تقييم جديد لم يره».
      const seenLog = action.screen === 'driverLog' ? { driverRatingsUnread: false } : {};
      // S3 (K1.3): مغادرة الشاشة تمسح البحث المعتمد — لا فلترة صامتة
      // تلاحق الشاشة التالية.
      if (kind === 'tab') {
        return {
          ...state,
          // البند 166: كل مخرج إلى شاشة يفرّغ سلسلة الأوراق كلها —
          // لا تبقى ورقة مركّبة فوق شاشة التبويب الجديدة.
          ui: {
            ...state.ui,
            screen: action.screen,
            navKind: 'tab',
            prevScreen: null,
            navStack: [],
            ...seenLog,
            search: '',
            // فقاعة المنسق (27/12): البطاقة («اسأل مايكرو عن مشروعك»)
            // تختفي عند الانتقال — لا تعود مع الرجوع إلى التبويب.
            tipOpen: false,
            // قرار 21 (سوق v1): المربع الموسّع يُطوى مع كل انتقال،
            // وآخر شاشة تصفح سوق تُحدَّث إن كانت الوجهة سوقاً.
            searchOpen: false,
            // أمر المالك 28/12 (الجزء 2): مغادرة التبويب تُلغي جلسة رجوع
            // البحث — «تبقى حتى المسح، أو الخروج من التبويب» (§7).
            searchReturn: null,
            ...(MARKET_BROWSE_SCREENS.includes(action.screen) ? { lastMarketScreen: action.screen } : {}),
            sheet: null,
            sheetStack: [],
          },
        };
      }
      // forward — دفع الشاشة المغادَرة (أو from الصريح) على السلسلة.
      const from = action.from ?? state.ui.screen;
      return {
        ...state,
        ui: {
          ...state.ui,
          screen: action.screen,
          navKind: 'forward',
          prevScreen: from,
          navStack: [...state.ui.navStack, from],
          ...seenLog,
          search: '',
          // فقاعة المنسق (27/12): البطاقة («اسأل مايكرو عن مشروعك»)
          // تختفي عند الانتقال — لا تتبع الشاشة الفرعية ولا تعود
          // مع الرجوع إلى التبويب (المكوّن عند الأول لا يُرسم في
          // الشاشات الفرعية أصلاً — هذا يطفئ حالتها فلا تعود).
          tipOpen: false,
          // قرار 21 (سوق v1): طيّ البحث الموسّع وتحديث آخر شاشة تصفح سوق.
          searchOpen: false,
          ...(MARKET_BROWSE_SCREENS.includes(action.screen) ? { lastMarketScreen: action.screen } : {}),
          // البند 166 (مسار العلّة O-14 ← O-05): الانتقال الأمامي من ورقة
          // إلى شاشة كان يترك الورقة التحتية مركّبة فوق الشاشة الجديدة
          // (طلب 1192 فوق نموذج الحجز تحجب «التالي») — الشاشة الجديدة لا
          // يعلوها شيء. «ورقة فوق ورقة» نفسها لا يمسّها هذا: إغلاق العليا
          // يعيد التحتية (عقد 2a251561 في ui/openSheet فوق).
          sheet: null,
          sheetStack: [],
        },
      };
    }
    case 'ui/back': {
      // #56 — الرجوع خطوة خطوة: يخرج آخر شاشة من السلسلة ويعود إليها،
      // وما تحتها يبقى فيصلح الرجوع الثاني (كان M5 ح09 يعيّن null فيتوقف
      // الرجوع بعد مستوى واحد). prevScreen يظل رأس السلسلة الصحيح.
      if (state.ui.prevScreen === null) return state;
      // أدواتي-1 (MICRO-TOOLS-1.0 §5.8): الخروج من أداة التسعير بتغيير
      // لم يُحفظ يسأل أولاً — يسري على زر الرجوع ورجوع النظام وسحب
      // الحافة (كلها تمر من هنا) — والتجاهل يمر بpricing/exitDiscard.
      if (state.ui.screen === 'pricingTool' && state.pricing.dirty) {
        return { ...state, pricing: { ...state.pricing, exitAsk: true } };
      }
      const navStack = state.ui.navStack.slice(0, -1);
      const prevScreen = navStack.length ? navStack[navStack.length - 1] : null;
      /* أمر المالك 28/12 (الجزء 2 — §6: «نتيجة ← شاشتها ← رجوع: شاشة
       * البحث كما كانت، بكلمتها ونتائجها»): الرجعة هابطٌ على الشاشة
       * صاحبة البحث وفي المخزن جلسته — يفتح البحث (المضيف يبني مسودته
       * من كلمة الجلسة بلا تركيز فلا لوحة مفاتيح). الجلسة تبقى بعدها
       * للمضيف عند تركيبه الأول ثم يستهلكها إغلاق البحث. */
      const backSearch =
        state.ui.searchReturn && state.ui.searchReturn.screen === state.ui.prevScreen
          ? { searchOpen: true }
          : {};
      return {
        ...state,
        ui: {
          ...state.ui,
          screen: state.ui.prevScreen,
          navKind: 'back',
          prevScreen,
          navStack,
          // S3 (K1.3): مغادرة الشاشة تمسح البحث المعتمد.
          search: '',
          // فقاعة المنسق (27/12): البطاقة تختفي عند الانتقال — رجوع
          // النظام بلا ضغطة يطفئها كالضغطة (تفتح في التبويب وحده).
          tipOpen: false,
          // قرار 21 (سوق v1): الرجوع يطوي البحث الموسّع ويحدّث آخر
          // شاشة تصفح سوق إن كانت الوجهة سوقاً.
          searchOpen: false,
          ...backSearch,
          ...(MARKET_BROWSE_SCREENS.includes(state.ui.prevScreen) ? { lastMarketScreen: state.ui.prevScreen } : {}),
          // البند 166: الرجوع مخرج إلى شاشة — السلسلة تُفرّغ كلها.
          sheet: null,
          sheetStack: [],
        },
        /* جولة السوق 2.0: الرجوع INTO السوق (من تفاصيل الإعلان — شاشة ui
         * حقيقية فوق الحاوية) رجوعٌ داخل الجولة أيضاً: علم forward في
         * سلسلتها يطفأ وإلا صفرت الشاشة العائدة تمريرها المحفوظ عند
         * تركيبها (عيب رصد المنسق: التمرير 200 صار 0). الرجوع في وجهة
         * غير السوق لا يمس السلسلة — حقل بيانات خامل حينها. */
        market: { ...state.market, nextFlow: { ...state.market.nextFlow, forward: false } },
      };
    }
    case 'ui/searchApply':
      // S3 (K1.3): اعتماد البحث — الشاشة تُفلتر وسطر «بحث: {النص}» تحت
      // الشريط حتى المسح أو مغادرة الشاشة.
      return { ...state, ui: { ...state.ui, search: action.query } };
    case 'ui/searchClear':
      return state.ui.search ? { ...state, ui: { ...state.ui, search: '' } } : state;
    case 'ui/searchOpen':
      // قرار 21 (سوق v1): المربع الموسّع صفحة فوق الشاشة — شريط التبويبات
      // يخفي طوال البحث (K1.3).
      return state.ui.searchOpen ? state : { ...state, ui: { ...state.ui, searchOpen: true } };
    case 'ui/searchClose':
      // أمر المالك 28/12 (الجزء 2 — §3 «إلغاء ما كُتب»): الإغلاق يُلغي
      // جلسة رجوع البحث معها — رجوع الهاتف بعد الإغلاق لا يعيد شاشة
      // بحثاً ماتت. الكلمة المعتمدة (search) لا تمس (§7: «إلغاء» يبقيها).
      return state.ui.searchOpen || state.ui.searchReturn
        ? { ...state, ui: { ...state.ui, searchOpen: false, searchReturn: null } }
        : state;
    case 'ui/searchSession':
      // أمر المالك 28/12 (الجزء 2 — §6): فتح نتيجة يذكر جلسة الرجوع —
      // الشاشة صاحبة البحث والكلمة المكتوبة. ui/back حين يهبط على
      // شاشتها يفتح البحث بها (المضيف يبني مسودته منها — لا تركيز ولا
      // لوحة مفاتيح).
      return { ...state, ui: { ...state.ui, searchReturn: { screen: action.screen, query: action.query } } };
    case 'ui/askPrefill':
      return { ...state, ui: { ...state.ui, askPrefill: action.question } };
    case 'settings/apply':
      // جولة الإعدادات (ACCOUNT-PANEL §6): التعديلات تُعرض في الجلسة —
      // الحفظ وتغيير الصورة يُتظاهر بهما في المحاكاة فقط.
      return { ...state, ui: { ...state.ui, settingsEdits: { ...state.ui.settingsEdits, ...action.patch } } };
    case 'ui/selectDate':
      return { ...state, ui: { ...state.ui, selectedDate: action.date } };
    case 'ui/ordersView':
      // بند 1 — تبديل طريقة العرض على نفس الشاشة (بلا انتقال شاشة).
      if (state.ui.ordersView === action.view) return state;
      return { ...state, ui: { ...state.ui, ordersView: action.view } };
    case 'ui/openListing':
      // البند 166: كان يصفّر sheet وحده ويترك sheetStack — فتعود ورقة
      // ميتة فوق الشاشة بعد إغلاق القصة. القصة تركيب بلا سلسلة: فتحها
      // يفرّغ السلسلة كلها مع الورقة الحية.
      return { ...state, ui: { ...state.ui, openListing: action.id, sheet: null, sheetStack: [] } };
    case 'ui/notifyPrefs':
      return { ...state, ui: { ...state.ui, notifyPrefs: { ...state.ui.notifyPrefs, ...action.patch } } };
    case 'settings/reset':
      return {
        ...state,
        photos: { project: null, person: null },
        ui: {
          ...state.ui,
          settingsEdits: { nameOverrides: {}, projectLogo: null, personPhoto: null, personName: null },
          notifyPrefs: { enabled: true, orders: true, finance: true, delivery: true, market: true },
        },
      };
    case 'ui/panelPage':
      return { ...state, ui: { ...state.ui, panelPage: action.id } };
    case 'ui/phoneCleanupPending':
      if (state.ui.phoneCleanupPending === action.pending) return state;
      return { ...state, ui: { ...state.ui, phoneCleanupPending: action.pending } };
    case 'ui/accountPanel':
      // المجموعة 3 (MAIN-SCREENS §5): فتح لوحة الحساب من مربع الحساب
      // وإغلاقها من كل طريق (الستار/السحب/Escape/زر الإغلاق/رجوع أندرويد
      // عبر جسر التاريخ).
      if (state.ui.accountPanel === action.open) return state;
      return { ...state, ui: { ...state.ui, accountPanel: action.open } };
    case 'ui/openSheet': {
      // ت17/4.2 — فتح ورقة Ask يقرأ الجواب فيمحو نقطة غير المقروء.
      // FLASH-AUDIT-1 (الوكيل الثالث — طبقة الأوراق): ورقة فوق ورقة تُدفع
      // سابقتها على sheetStack بدل استبدالها فورًا (القياس الحي: الورقة
      // التحتية تُحذف من DOM في أول عينة بعد اللمسة، وإغلاق العليا كان
      // يمحو الكل). أوراق السوق وحدها تبقى استبدالًا: أوراقها الحية في
      // MarketSheets تقرأ ui.sheet مباشرة فلا تحمل سلسلة.
      const market = (s: string | null) => s !== null && s.startsWith('market-');
      if (action.id === null) {
        const stack = state.ui.sheetStack;
        const under = stack.length ? stack[stack.length - 1]! : null;
        return {
          ...state,
          ui: { ...state.ui, sheet: under, sheetStack: stack.slice(0, -1) },
        };
      }
      if (market(action.id) || market(state.ui.sheet)) {
        return {
          ...state,
          ui: { ...state.ui, sheet: action.id, sheetStack: [], ...(action.id === 'ask' ? { askUnread: false } : {}) },
        };
      }
      // الجزء 3 (§8): فتح نموذج سؤال فرق في جلسة مطابقة يُسجَّل — مراجعة
      // العودة «نظيفة» فقط بلا فرق غير مفسَّر وبلا أي سؤال منها.
      const askedDiffForm = state.ui.recon !== null && action.id !== null && action.id.includes(':recon:');
      return {
        ...state,
        ui: {
          ...state.ui,
          sheet: action.id,
          sheetStack: state.ui.sheet !== null ? [...state.ui.sheetStack, state.ui.sheet] : state.ui.sheetStack,
          ...(action.id === 'ask' ? { askUnread: false } : {}),
          ...(askedDiffForm
            ? { recon: { ...state.ui.recon!, questionsAsked: (state.ui.recon!.questionsAsked ?? 0) + 1 } }
            : {}),
        },
      };
    }
    case 'ui/askSubmit':
      return { ...state, ui: { ...state.ui, askPending: action.question, askResult: null } };
    case 'ui/askAnswered':
      // ت17/4.2 — الجواب وصل: نقطة غير المقروء إن كانت اللوحة مغلقة.
      return {
        ...state,
        ui: {
          ...state.ui,
          askPending: null,
          askResult: action.result,
          askUnread: state.ui.sheet !== 'ask',
        },
      };
    case 'ui/askClear':
      return { ...state, ui: { ...state.ui, askResult: null } };

    // ── ح41 (ملحق الحركة 1.1) — سجلّ الأهلية وسلاح الدعوة ──
    case 'ask/openedDay':
      // فتح Ask يسجّل يومه إن كان جديًدا (7 أيام بعد آخر فتح، وأقل من
      // 3 أيام مختلفة) — والأول يسجّل أيضًا انطواء تسمية «اسأل» (§2-3).
      if (state.askOpenDays.includes(action.day)) return state;
      return { ...state, askOpenDays: [...state.askOpenDays, action.day], askLabelUsed: true };
    case 'ask/labelUsed':
      if (state.askLabelUsed) return state;
      return { ...state, askLabelUsed: true };
    // ── الضغطة الطويلة (القرار 86 — MICRO-ASK-VOICE-1.0 §5/§4-8): حالة
    //    صوت المضيف — «المضيف يحفظ أن التلميح ظهر. المكتبة لا تخزن». كل
    //    سطر يسجّل مرة ولا يعود (idempotent كask/labelUsed نفسه).
    case 'ask/voiceAsked':
      if (state.askVoice.asked) return state;
      return { ...state, askVoice: { ...state.askVoice, asked: true } };
    case 'ask/voiceHintShown':
      if (state.askVoice.hintDone) return state;
      return { ...state, askVoice: { ...state.askVoice, hintDone: true } };
    case 'ask/voiceShortcut':
      if (state.askVoice.shortcut) return state;
      return { ...state, askVoice: { ...state.askVoice, shortcut: true } };
    case 'ask/return':
      // MICRO-R6 §4: الإغلاق يسلّم لقطة المحادثة إلى شعار الزر —
      // والعداد يُرفع مرة لكل إغلاق فتعيد AskButton العودة (from+run).
      return {
        ...state,
        ui: { ...state.ui, askReturnShot: action.shot, askReturnRun: state.ui.askReturnRun + 1 },
      };
    case 'invite/arm':
      // MICRO-R6 §3: اكتمل الهدوء — الحركة تلعب الآن (وضع التقييم
      // تخطى قواعد اليوم عند البوابة). ومع السلاح تفتح البطاقة إن
      // كانت أهلها: أول يومين، مرة في اليوم — يومها يُسجّل لحظة
      // فتحها فلا تعود (r6 §3: تحل محل inviteTip).
      if (state.ui.inviteArmed) return state;
      const tipNow = tipDaysOk(state.installDay, action.day) && state.tipDay !== action.day;
      return {
        ...state,
        ...(tipNow ? { tipDay: action.day } : {}),
        ui: { ...state.ui, inviteArmed: true, tipOpen: tipNow },
      };
    case 'invite/end':
      // MICRO-R6 §3: onInviteEnd — آخر يوم للدعوة ولحظتها (الثانية بعد
      // 6 ساعات على الأقل من الأولى).
      return {
        ...state,
        lastInviteDay: action.day,
        lastInviteAt: action.at ?? Date.now(),
        ui: { ...state.ui, inviteArmed: false },
      };
    case 'tip/dismiss':
      // MICRO-R6 §3: انقشعت (مدتها أو أي ضغطة) — سجل اليوم يمنع عودتها.
      if (!state.ui.tipOpen) return state;
      return { ...state, ui: { ...state.ui, tipOpen: false } };

    // ── ح26 «وصل هنا» — المعلّق يُفعّل عند onClosed ويُطفأ عند onLandedEnd ──
    // 2026-12-05 (الدمج الأخير): أوراق الحفظ صارت تفعّل المعلّق من خاصية
    // onClosed للمكوّن (bfb3b71a) بلا شرط، والمؤقت الاحتياطي في LandedWatcher
    // قد يليها — فالحارس هنا: لا معلّق فلا تفعيل (ولا إطفاء إضاءة جارية
    // بإغلاق ورقة بلا حفظ).
    case 'ui/land/activate':
      if (state.ui.landPending === null) return state;
      return { ...state, ui: { ...state.ui, land: state.ui.landPending, landPending: null } };
    case 'ui/land/end':
      return { ...state, ui: { ...state.ui, land: null } };

    // ── ح16 شريط «جديد» — الحجز عند البعد عن الأعلى والإدراج عند العودة ──
    case 'ui/holdNew':
      return { ...state, ui: { ...state.ui, heldNew: [...state.ui.heldNew, ...action.ids] } };
    case 'ui/releaseNew':
      return { ...state, ui: { ...state.ui, heldNew: [] } };

    // ── The 17 tasks (§5.4.2) ───────────────────────────────────────
    case 'task/start': {
      const task = TASKS[action.index];
      if (!task) return state;
      // «ابدأ المهمة» (§5.4.2): (1) the DATA back to the original —
      // tab order, toggles and identity are the experimenter's tools and
      // stay; (2) the task's role; (3) the start screen; (5) the timer.
      const fresh = initialState();
      return {
        ...state,
        movements: fresh.movements,
        debts: fresh.debts,
        orders: fresh.orders,
        deliveries: fresh.deliveries,
        drivers: fresh.drivers,
        listings: fresh.listings,
        reviewQueue: fresh.reviewQueue,
        reportsQueue: fresh.reportsQueue,
        driversQueue: fresh.driversQueue,
        notifications: fresh.notifications,
        amountsHidden: false,
        project: 'yasmine',
        role: task.role,
        buyer: false,
        ui: { ...initialUi(), screen: task.startScreen },
        tasks: {
          ...initialTasks(),
          statuses: state.tasks.statuses,
          current: action.index,
          startedAt: Date.now(),
        },
      };
    }
    case 'task/skip': {
      if (!TASKS[action.index]) return state;
      const statuses = [...state.tasks.statuses];
      statuses[action.index] = 'skipped';
      const next = nextTaskIndex(state.tasks.statuses, action.index);
      return {
        ...state,
        tasks: { ...state.tasks, statuses, current: next, startedAt: next === null ? null : Date.now(), taps: 0, errors: 0 },
      };
    }
    case 'task/succeed': {
      const index = action.index ?? state.tasks.current;
      if (index === null || !TASKS[index]) return state;
      const statuses = [...state.tasks.statuses];
      statuses[index] = 'done';
      const next = nextTaskIndex(statuses, index);
      return {
        ...state,
        tasks: { ...state.tasks, statuses, current: next, startedAt: next === null ? null : Date.now(), taps: 0, errors: 0 },
      };
    }
    case 'task/record':
      return {
        ...state,
        tasks: {
          ...state.tasks,
          taps: state.tasks.taps + (action.taps ?? 0),
          errors: state.tasks.errors + (action.errors ?? 0),
        },
      };

    // ── المجموعة 4 (التوصيل 3.3 — PLAN-DELIVERY §4ب): الشريحة كاملة
    //    عند مخفّضها (انتقالات 4.5 + واجهة O/D/V العابرة). ──
    case 'delivery/filters':
    case 'delivery/filtersClear':
    case 'delivery/openDriver':
    case 'delivery/openBooking':
    case 'delivery/driverSegment':
    case 'delivery/selection':
    case 'delivery/draft':
    case 'delivery/draftPatch':
    case 'delivery/editOf':
    case 'delivery/guestSegment':
    case 'delivery/guestShare':
    case 'driver/favorite':
    case 'driver/toggleReceiving':
    case 'booking/create':
    case 'booking/driverAccept':
    case 'booking/driverDecline':
    case 'booking/acceptAll':
    case 'booking/approvePrice':
    case 'booking/rejectPrice':
    case 'booking/ownerNoShow':
    case 'booking/ownerConfirmArrival':
    case 'booking/ownerNotArrived':
    case 'booking/ownerProblem':
    case 'booking/ownerReceivedMoney':
    // قرار 34: تراجع القرارات الفورية (Toast «تراجع»).
    case 'booking/undoConfirmArrival':
    case 'booking/undoReceivedMoney':
    case 'booking/rate':
    case 'booking/suggest':
    case 'booking/respondSuggestion':
    case 'booking/cancel':
    case 'booking/pickup':
    case 'booking/deliver':
    case 'booking/fail':
    case 'booking/returnGoods':
    case 'booking/driverHandedMoney':
    case 'booking/objection':
    // ── S-سائق (خطة 1.3): التقديم والملف والأسعار واعتراض التقييم. ──
    case 'driver/applyDraft':
    case 'driver/applySubmit':
    case 'driver/applyOutcome':
    case 'driver/applyEdit':
    case 'driver/profileEdit':
    case 'driver/priceBook':
    case 'driver/routeAdd':
    case 'driver/routeEdit':
    case 'driver/routeRemove':
    case 'booking/ratingObjection':
    case 'driver/ratingObjectionDecision':
    /* ── S-مراجع (خطة 1.5 و1.4): شاشات الإدارة والشاشات المشتركة. ── */
    case 'admin/openDriver':
    case 'admin/openBooking':
    case 'admin/openProject':
    case 'admin/openHoldings':
    case 'admin/docDecision':
    case 'driver/editDecision':
    case 'admin/closeBooking':
    case 'admin/noShowDecision':
    case 'admin/suspendDriver':
    case 'admin/restoreDriver':
    case 'admin/stopProjectDelivery':
    case 'admin/restoreProjectDelivery':
    case 'admin/signalIgnore':
    case 'admin/roadRequest':
    case 'admin/driverAdmit':
    case 'admin/sendAlert':
    case 'admin/reportHandled':
    case 'report/toAdmin':
    case 'admin/notificationsToggle':
    case 'admin/testNotification':
    case 'project/quickCreate':
      return deliveryReducer(state, action);

    default: {
      // S-سوق (مواصفة السوق): كل أفعال السوق في مخفّضها الخاص؛ وما تبقى
      // (أفعال التوصيل غير المذكورة أعلاه مثل delivery/projectLocation)
      // يبقى كما كان — لا فعل.
      return action.type.startsWith('market/') ? marketReducer(state, action as Parameters<typeof marketReducer>[1]) : action.type.startsWith('pricing/') ? pricingReducer(state, action as Parameters<typeof pricingReducer>[1]) : state;
    }
  }
}

/** أمر المالك 29/12/2026 — الدَّين يُحسب ولا يُحفظ: المدفوع والمتبقي
 *  والمسدَّد من كل دين يُحسبان من العمليات الفعّالة المرتبطة به بعد كل
 *  فعل (computedDebts). العيب المثبت كان: movement/cancel وmovement/edit
 *  وmovement/undo تغيّر الصندوق ولا تغيّر الدين — الآن الإلغاء يجعل
 *  الحركة غير فعّالة فتسقط تسديداتها من مجموع الخط وحده، والتعديل
 *  يعكس القديم ويسجل الجديد، والرفع يسقطها كذلك.
 *  أمر المالك (الجولة الرابعة — عيب المال): بعده تُزامن خطوط «متبقٍ
 *  على طلب» وحالة كل طلب مسلَّم مع حسابها من العمليات (syncSaleDebts)
 *  فلا يُخفي إلغاء قبض طلب مدفوع كاملاً مبلغاً: يظهر الخط المفتوح
 *  والحالة «مُسلّم — بانتظار الدفع»، ويرجع إلى صفر فيكتمل الطلب
 *  ويختفي الدين، والتراجع يعيد الحالة الأولى كاملة. */
export function reducer(state: SimState, action: SimAction): SimState {
  let next = baseReducer(state, action);
  /* MICRO-R8 (القسم 4): «مشروع جديد بسرعة» من سيناريو «بلا مشروع» —
     بعد المشروع الجديد فارغاً (noProject يُسقط والبيانات فارغة كما هي). */
  if (action.type === 'project/quickCreate' && next.noProject === true) {
    // باسمه: الدخول يعيد ui إلى بدايته، فتُحفظ تحريرات الإعدادات (الاسم
    // الذي كتبه المالك للتو في quickCreate) من ui التي كتبها الفعل.
    const entered = enterProjectStage(next, 'empty');
    return { ...entered, ui: { ...entered.ui, settingsEdits: next.ui.settingsEdits } };
  }
  /* MICRO-R8 (القسم 4): الخروج من «مشروعي الآن» واللافتة الخضراء «أول…»
     معروضة — صارت مرئية مرة واحدة فتُحفظ ولا تعود (تذهب عند الخروج
     من الشاشة). الخروج = تغيّر الشاشة عن «مشروعي الآن» بأي فعل. */
  if (state.ui.screen === 'today' && next.ui.screen !== 'today') {
    const kind = firstBannerKind(state);
    if (kind && !(state.ui.firstSeen ?? {})[kind]) {
      next = { ...next, ui: { ...next.ui, firstSeen: { ...next.ui.firstSeen, [kind]: true } } };
    }
  }
  /* MICRO-R8 (القسم 4): «ابحث عن مورّد» يختفي بعد أول فتح للسوق — من
     أي مدخل (تبويب أو صف) — ففتح شاشة السوق يُسجَّل. */
  if (next.ui.screen === 'market' && !next.marketOpened) {
    next = { ...next, marketOpened: true };
  }
  const computed = computedDebts(next.debts, next.movements);
  const withComputed = computed === next.debts ? next : { ...next, debts: computed };
  const sale = syncSaleDebts(withComputed.orders, withComputed.debts, withComputed.movements);
  if (sale.debts === withComputed.debts && sale.orders === withComputed.orders) return withComputed;
  return { ...withComputed, debts: sale.debts, orders: sale.orders };
}

/** The first task after `from` with no status yet (the next «الحالية»). */
function nextTaskIndex(statuses: readonly ('done' | 'skipped' | null)[], from: number): number | null {
  for (let i = from + 1; i < statuses.length; i++) {
    if (statuses[i] === null) return i;
  }
  for (let i = 0; i < statuses.length; i++) {
    if (i !== from && statuses[i] === null) return i;
  }
  return null;
}
