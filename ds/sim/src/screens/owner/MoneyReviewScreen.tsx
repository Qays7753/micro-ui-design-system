/**
 * MoneyReviewScreen.tsx — «راجع فلوسك» (الجزء 3 من أمر الوكيل الثالث،
 * القرار 81ج): شاشة مستقلة تحل محل «العودة بعد انقطاع» كمدخل واحد لما
 * هو موجود — MICRO-PAYMENTS-REVIEW-LOGIC-1.1 §3 (المنطق) و
 * MICRO-FINANCE-UI-1.1 §4 (الشكل) وconcept-final §8 (العودة) وux-final
 * §3.9 (رحلتها) والكلمات من text-reference-final.
 *
 * - لا محرك جديد (§3.1): أسئلة الطلبات والديون ببطاقات ReviewCard
 *   (المكتبة §2.9)، والعدّ والفرق في ReconSheet كما هي — «ابدأ» العدّ
 *   يفتح ورقة المطابقة فوق الشاشة نفسها.
 * - الخطوات تظهر بحسب ما هو مفتوح لا بعدد أيام الغياب (§3.2): طلبات فات
 *   موعدها، ثم [دفعات فات موعدها — مكانها محجوز: منطقها عند الوكيل
 *   الثاني وتُربط في 0.20.0، فلا تُرسم في هذه النسخة حتى لا تعدّ ما لا
 *   يعمل]، ثم ديون مفتوحة بعد انقطاع 14 يوماً فأكثر فقط، والعدّ آخراً
 *   دائماً (الخطوات قبله تغيّر الرصيد المسجَّل). ما لا شيء فيه لا يظهر،
 *   ولا شيء فيها كلها يختفي القسم. التخطي مسموح («ما زال قائماً» جواب
 *   كامل مساوٍ بالوزن — ق4) والمتخطى يبقى مفتوحاً.
 * - جلسة ثابتة (§3.4/§4.1-2 — جولة 0.19.1 ق2): ما أُجيب في هذه المراجعة
 *   يبقى في مكانه منطوياً على جوابه، والعدد بجانب اسم الخطوة ثابت،
 *   والخطوة «تمّ» بعد آخر جواب وتثبت بعد الخروج والرجوع — ومراجعة
 *   جديدة تبدأ نظيفة عند «إنهاء» العدّ (الأجوبة تُمسح في recon/end).
 * - «تراجع» (ق3 — نمط Toast القرار 34): بعد كل جواب يسجل عملية (تسليم،
 *   إلغاء، تحصيل، سداد) Toast بخمس ثوانٍ يعكس العملية بلقطة الأعمدة
 *   قبل الجواب — والبطاقة تعود بلا جواب والرصيد وعدد العمليات كما كانا.
 * - الصندوق والمبلغ عند «حُصِّل أو سُدِّد» (ق4 — P-13/P-14 و§7.2):
 *   صندوق واحد: كامل المتبقي فوراً عليه؛ صندوقان فأكثر: ورقة P-14
 *   (الاسم والمبلغ كامل المتبقي غير قابل للتعديل + اختيار الصندوق +
 *   «تأكيد»/«رجوع») — تاريخ العملية اليوم (استثناء R-26).
 * - لا ترقيم للخطوات ولا شريط تقدم (عدد الخطوات يتغير بحسب المفتوح)،
 *   ولا سؤال «كم بعت؟» ولا «كم صرفت؟» بعد الانقطاع ولو تقريباً (L16 —
 *   مانج §8).
 * - تسليم بلا سعر: يُطلب السعر — الزر يفتح صفحة الطلب نفسها فوق
 *   المراجعة ليكمل هناك (لا يسجَّل جواب بلا عملية)، والرجوع منها يعيد
 *   إلى المراجعة في مكانها. وإلغاء طلب عليه دفعة يحتاج قرار الرد
 *   (P-73) — كذلك إلى صفحة الطلب (ق5).
 * - الشكل (ق6): رأس كل خطوة على الخلفية (ObjectRow بلا علامة) وبطاقات
 *   المراجعة تحته بلا Surface يلفها (لا بطاقة داخل بطاقة)، والعدد بجانب
 *   اسم الخطوة، و«ابدأ» وحده في نهاية الرأس، والمسافات من إيقاع أقسام
 *   الشاشة نفسه.
 * - المنتج أولاً (ق7 — القرار 83): بطاقة الطلب عنوانها المنتج والعميل
 *   مع الرقم والموعد في السطر الثاني؛ وبطاقة الدين الاسم وتحته السبب ثم
 *   «لك» أو «عليك»، ودين بلا اسم سببه هو العنوان (لا «بدون اسم»).
 */
import { useState } from 'react';
import { ActionBar, Button, ConfirmSheet, FundPicker, Money, ObjectRow, ReviewCard, Sheet, StatusBadge, TextField, Toast } from '@micro/ds';
import { ContextBarShell } from '../parts';
import { useSim, useSimDispatch } from '../../state/store';
import { DEBT_KIND_WORDS, FUNDS, SIM_TODAY, fundBalance, orderPaid } from '../../data';
import { fundFilsOrUnknown } from './firstProject';
import { absenceDaysOf, isAbsence, reviewDebtsOf, reviewOrdersOf } from '../../state/review';
import { PAYMENTS_REVIEW_READY } from '../../state/featureFlags';
import { overduePaymentOccurrences, payLapsedOccurrence } from './PaymentSchedulesScreen';
import { ExpenseForm } from './forms/ExpenseForm';
import { CollectPayForm } from './forms/CollectPayForm';
import { useToastExit } from '../../motion/toastMotion';
import { filsToMoneyString } from '../../format';
import type { ReviewSnapshot } from '../../state/types';
import type { Debt, FundId, Order } from '../../data/types';

/** ISO 'YYYY-MM-DD' → 'D/M/YYYY' (كلمات التواريخ في المحاكاة — ف-ح4). */
function isoToDmy(iso: string): string {
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y}`;
}

/** رأس خطوة واحدة (§4.1-2 — ق6): صف قائمة من المكتبة (ObjectRow بلا
 *  علامة) على الخلفية، والعدد بجانب اسم الخطوة في السطر نفسه، وزر
 *  «ابدأ» (Button نصي sm — سابقة «غيّر الرقم» M-08/3.3) وحده في نهايته
 *  يصير «تم» مع علامته (StatusBadge done — كلمة القاموس) — بلا زر خام
 *  وبلا صنف .mds- معدّل في CSS المحاكاة. بطاقات الخطوة تحتها دائماً:
 *  غير المُجابة مفتوحة بأسئلتها، والمُجابة منطوية على جوابها (طيّ
 *  ReviewCard نفسه)، فالرجوع بعد خروج يعرض ما بقي مفتوحاً وما أُجيب
 *  معاً (L15). */
function StepHead({
  label,
  count,
  done,
  onStart,
}: {
  label: string;
  count: number;
  done: boolean;
  onStart: () => void;
}) {
  return (
    <ObjectRow
      leading={false}
      label={count > 0 ? `${label} (${count})` : label}
      trailing={
        done ? (
          <StatusBadge tone="done" />
        ) : (
          <Button variant="text" size="sm" onPress={onStart}>
            ابدأ
          </Button>
        )
      }
    />
  );
}

/** ورقة P-14 — تأكيد «حُصِّل أو سُدِّد» (ق4 — ux §3.9/P-14): الهدف
 *  اختيار الصندوق. المحتوى: العنوان، والاسم والمبلغ (كامل المتبقي غير
 *  قابل للتعديل — بلا حقل مبلغ أصلاً)، واختيار الصندوق بأرصدته الحية.
 *  الأزرار: «تأكيد» يسجل ويعود، و«رجوع» يعيد بلا حركة. (صندوق واحد:
 *  الصفحة لا تظهر — التسجيل فوري بكامل المتبقي عليه.) */
function SettleFundSheet({
  debt,
  fund,
  onFund,
  onConfirm,
  onDismiss,
}: {
  debt: Debt;
  fund: FundId;
  onFund: (fund: FundId) => void;
  onConfirm: () => void;
  onDismiss: () => void;
}) {
  const state = useSim();
  const funds = state.project === 'reef' ? FUNDS.filter((f) => f.id === 'cash') : FUNDS;
  return (
    /* 12-sheet-or-page (أمر المالك 29/12/2026 البند 10): يختار الصندوق
       ويؤكد — لوح اختيار قصير variant="choice" (المبلغ مقفول بكامل
       المتبقي فلا كتابة هنا). */
    <Sheet label="حُصِّل أو سُدِّد" variant="choice" onDismiss={onDismiss}>
      <div className="sim-sheet__body">
        <ObjectRow
          leading={false}
          label={debt.party}
          caption={`${DEBT_KIND_WORDS[debt.kind]} · ${debt.side === 'forYou' ? 'لك' : 'عليك'}`}
          /* القرار 85 §2.3: المبلغ بمعنى جهته (لك أخضر/عليك بترولي)
             والقارئ يسمع كلمة الدين من srDebt. */
          trailing={
            <Money
              value={filsToMoneyString(debt.remaining)}
              direction={debt.side === 'forYou' ? 'in' : 'out'}
              srDebt={debt.side}
            />
          }
        />
        <FundPicker
          label="الصندوق"
          direction={debt.side === 'forYou' ? 'in' : 'out'}
          items={funds.map((f) => ({
            value: f.id,
            label: f.name,
            balance: fundFilsOrUnknown(state, state.movements, f.id) === null ? undefined : filsToMoneyString(fundBalance(state.movements, f.id)),
          }))}
          value={fund}
          onChange={(v) => onFund(v as FundId)}
        />
        <Button onPress={onConfirm}>تأكيد</Button>
        <Button variant="text" onPress={onDismiss}>
          رجوع
        </Button>
      </div>
    </Sheet>
  );
}

/** تجميع دفعات الخطوة الثانية (§3.2-2 — خلف مفتاح 0.20.0): كل
 *  موعد (أو دين «عليك» ذي تاريخ استحقاق) مجموعته — أكثر من دفعة فاتت
 *  منه = سؤال واحد مجمّع (2.6 وL14: «{الاسم}: {N} دفعات فات
 *  موعدها»)، ودفعة واحدة = سؤالها الفردي (2.4). ديون هذه المجموعات
 *  لا تتكرر في خطوة الديون (§3.2: «دين ظهر في الخطوة 2 لا يتكرر في
 *  الخطوة 3»). */
export interface LatePaymentGroup {
  /** معرّف المجموعة: scheduleId للموعد أو `debt:{id}` للدين. */
  id: string;
  name: string;
  /** دين «عليك» ذي تاريخ — يُستثنى معرّفه من خطوة الديون. */
  debtId: string | null;
  occurrences: { dueOn: string; amount: number }[];
  total: number;
  firstDueOn: string;
  lastDueOn: string;
}

export function groupLatePayments(
  occurrences: readonly { scheduleId: string; dueOn: string; amount: number; name: string }[],
): LatePaymentGroup[] {
  const byId = new Map<string, LatePaymentGroup>();
  for (const o of occurrences) {
    const g = byId.get(o.scheduleId) ?? {
      id: o.scheduleId,
      name: o.name,
      debtId: o.scheduleId.startsWith('debt:') ? o.scheduleId.slice('debt:'.length) : null,
      occurrences: [],
      total: 0,
      firstDueOn: o.dueOn,
      lastDueOn: o.dueOn,
    };
    g.occurrences.push({ dueOn: o.dueOn, amount: o.amount });
    g.total += o.amount;
    if (o.dueOn < g.firstDueOn) g.firstDueOn = o.dueOn;
    if (o.dueOn > g.lastDueOn) g.lastDueOn = o.dueOn;
    byId.set(o.scheduleId, g);
  }
  // بترتيب أول دفعة فاتت — أقدمها أولاً كعادات قوائم المراجعة.
  return [...byId.values()].sort((a, b) => a.firstDueOn.localeCompare(b.firstDueOn));
}

export function MoneyReviewScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const absenceDays = absenceDaysOf(state);
  /** هل اكتمل العدّ اليوم؟ («آخر مراجعة» و«تم» خطوة العدّ وإخفاء جملة
   *  الانقطاع بعده — عولجت §3.4). */
  const countedToday = state.reviews.lastDone === SIM_TODAY;
  const absent = isAbsence(absenceDays);

  // ── الخطوة 1: طلبات فات موعدها (§3.2-1 — جلسة ثابتة ق2). ──────────
  const overdue = reviewOrdersOf(state);
  const ordersAnswered = overdue.filter((o) => state.reviews.orders[o.id] !== undefined);
  const ordersDone = overdue.length > 0 && ordersAnswered.length === overdue.length;

  // ── الخطوة 2: دفعات فات موعدها (§3.2-2) — خلف مفتاح واحد مطفأ ────
  //    (featureFlags.PAYMENTS_REVIEW_READY — يُقلب في 0.20.0): حساب
  //    الوكيل الثاني وصل (overduePaymentOccurrences — مواعيد المستخدم
  //    وديون «عليك» ذات تاريخ) فربطت المجموعات وسؤالها المجمّع، ودين
  //    ظهر هنا لا يتكرر في خطوة الديون (§3.2). مطفأة الآن بأمر المنسق.
  const lateGroups = PAYMENTS_REVIEW_READY ? groupLatePayments(overduePaymentOccurrences(state)) : [];
  const lateDebtIds = new Set(lateGroups.flatMap((g) => (g.debtId ? [g.debtId] : [])));
  const paymentsAnswered = lateGroups.filter((g) => state.reviews.payments[g.id] !== undefined);
  const paymentsDone = lateGroups.length > 0 && paymentsAnswered.length === lateGroups.length;

  // ── الخطوة 3: ديون مفتوحة (§3.2-3) — بعد انقطاع 14 يوماً فأكثر فقط. ──
  const openDebts = absent ? reviewDebtsOf(state).filter((d) => !lateDebtIds.has(d.id)) : [];
  const debtsAnswered = openDebts.filter((d) => state.reviews.debts[d.id] !== undefined);
  const debtsDone = openDebts.length > 0 && debtsAnswered.length === openDebts.length;

  // ── الخطوة 4: عدّ فلوسك — دائماً، آخر الخطوات (§3.2-4). ──────────────

  /* ق3 — Toast «تراجع»: خانة واحدة (كل جواب جديد يحل محل سابقه —
   * لقطة الأخير هي المرجع)، وبعد كل جواب يسجل عملية فقط (تسليم، إلغاء،
   * تحصيل، سداد، دفعات) — «ما زال قائماً» بلا عملية فلا Toast له.
   * أمر 24/12 (ج1): جواب الدفعات كغيره — الدفعات عمليات. */
  const [undoToast, setUndoToast] = useState<{
    label: string;
    kind: 'order' | 'debt' | 'payment';
    id: string;
    snapshot: ReviewSnapshot;
  } | null>(null);
  const toastExit = useToastExit(undoToast !== null ? 5000 : Infinity);

  /* ق4 — ورقة P-14: الدين الجاري تسديده والصندوق المختار (افتراض أول
   * صندوق — النقد أولاً). */
  const [settleSheet, setSettleSheet] = useState<{ debt: Debt; fund: FundId } | null>(null);
  /* قرار المالك (الدين لازم له اسم — الجولة 3): تسليم طلب بلا اسم
   * وبقي مبلغ يُطلب في شاشة التسليم نفسها — خطوة الاسم هنا قبل
   * الجواب، وكل ما كُتب يبقى ولا يُسجَّل أي جزء بلا اسم. */
  const [deliverName, setDeliverName] = useState<{ orderId: string; value: string; name: string } | null>(null);
  /* 12-sheet-or-page (البند 10): ✕ فوق اسم غير مكتوب يسأل أولاً. */
  const [deliverNameAsk, setDeliverNameAsk] = useState(false);

  /* أمر 24/12 (ج1 البند 3): «دفعت» الفردي يفتح النموذج القائم معبّأً
   *  فوق المراجعة نفسها (لا مغادرة) — الفعل الواحد نفسه من نموذج
   *  الثاني (form/expense أو form/collectPay بoccurrence)، وبعد
   *  الحفظ يُغلق ويعود إلى المراجعة والدفعة تختفي منها؛ الجواب
   *  يُسجّل مع عملته لا قبلها (PS-3: لا يُسجَّل شيء قبل «حفظ»). */
  const [payForm, setPayForm] = useState<{ group: LatePaymentGroup; snapshot: ReviewSnapshot } | null>(null);

  /** لقطة الأعمدة قبل الجواب (ق3): الحالة غير قابلة للتغيير فمراجع
   *  المصفوفات الحالية لقطة ثابتة لما قبل العملية القادمة — وسجلات
   *  الدفع معها (ج1: تراجع الدفعات يعيدها مفتوحة). */
  const snapshotOf = (): ReviewSnapshot => ({
    orders: state.orders,
    debts: state.debts,
    movements: state.movements,
    paymentOccurrences: state.paymentOccurrences,
  });

  /** تسديد كامل المتبقي على صندوق (ق4): بعد الصندوق الوحيد فوراً، أو
   *  من ورقة P-14 — والجواب والعملية سوية، و«تراجع» بعدهما. */
  const settleDebt = (debt: Debt, fund: FundId) => {
    const snapshot = snapshotOf();
    dispatch({ type: 'review/answerDebt', id: debt.id, value: 'settled', fund });
    setUndoToast({
      label: debt.side === 'forYou' ? 'حُصِّل كامل المتبقي.' : 'سُدِّد كامل المتبقي.',
      kind: 'debt',
      id: debt.id,
      snapshot,
    });
  };

  const orderCard = (o: Order) => {
    const answer = state.reviews.orders[o.id] ?? null;
    const needsPrice = o.price === null;
    /* البندان 215/216 (أمر المالك 27/12 الجزء 2): فصل الكمية من نهاية
     * عنوان الطلب — «توزيعة شموع — طلب كبير × 600» يعرض الاسم (يُقص
     * بـ«…» وحده بعد سطرين) و«× 600» في labelEnd (تبقى ظاهرة أبداً) —
     * النمط نفسه الذي أغلقه الرابع في «الطلبات» (orderTitleEnd). لا
     * كمية في النهاية → لا فصل (البطاقة كما كانت). */
    const endMatch = o.content.match(/\s×\s(\d+)$/u);
    const labelEnd = endMatch ? `× ${endMatch[1]}` : undefined;
    const label = labelEnd
      ? o.content.slice(0, o.content.length - labelEnd.length).trimEnd()
      : o.content;
    /* ق7 — القرار 83: العنوان المنتج، والعميل إن وُجد في السطر الثاني
     * مع الرقم والموعد. */
    const captionParts = [
      ...(o.customer ? [o.customer] : []),
      `الطلب ${o.id}`,
      `موعده ${o.dueDate ? isoToDmy(o.dueDate) : '—'}`,
    ];
    return (
      <ReviewCard
        key={o.id}
        label={label}
        labelEnd={labelEnd}
        caption={captionParts.join(' · ')}
        amount={o.price !== null ? { value: filsToMoneyString(o.price) } : undefined}
        choices={[
          /* «تم التسليم» لكل بطاقة (P-12): بلا سعر يُطلب السعر — الزر
           * يفتح صفحة الطلب نفسها ليكمل هناك (لا يسجَّل جواب بلا
           * عملية — ق5). */
          { value: 'delivered', label: 'تم التسليم' },
          { value: 'cancelled', label: 'أُلغي' },
          { value: 'stillOpen', label: 'ما زال قائماً' },
        ]}
        value={answer}
        resultLabel={answer === 'stillOpen' ? 'ما زال قائماً' : answer === 'cancelled' ? 'أُلغي' : 'تم التسليم'}
        onChoose={(v) => {
          if (v === 'delivered' && needsPrice) {
            dispatch({ type: 'ui/openSheet', id: `object:${o.id}` });
            return;
          }
          // قرار المالك (الدين لازم له اسم — الجولة 3): بلا اسم
          // وبقي مبلغ — الاسم يُطلب في شاشة التسليم نفسها.
          if (
            v === 'delivered' &&
            !o.customer?.trim() &&
            orderPaid(o, state.movements) < (o.price ?? 0)
          ) {
            setDeliverName({ orderId: o.id, value: 'delivered', name: '' });
            return;
          }
          if (v === 'cancelled' && orderPaid(o, state.movements) > 0) {
            // إلغاء طلب عليه دفعة يحتاج قرار الرد (P-73) — من صفحة
            // الطلب نفسها، والرجوع منها يعيد إلى المراجعة في مكانها.
            dispatch({ type: 'ui/openSheet', id: `object:${o.id}` });
            return;
          }
          const snapshot = snapshotOf();
          dispatch({ type: 'review/answerOrder', id: o.id, value: v as 'delivered' | 'cancelled' | 'stillOpen' });
          if (v !== 'stillOpen') {
            setUndoToast({
              label: v === 'delivered' ? 'سُجِّل التسليم.' : 'سُجِّل إلغاء الطلب.',
              kind: 'order',
              id: o.id,
              snapshot,
            });
          }
        }}
        onReopen={undefined}
      />
    );
  };

  /* خطوة الاسم في التسليم: «أدخل الاسم» عند الحقل، وكل ما كُتب
   * يبقى، ولا يُسجَّل أي جزء بلا اسم. */
  /* 12-sheet-or-page (البند 10): من يكتب — شاشة كتابة كاملة size="full"
   *  و✕ فوق كتابة غير محفوظة يسأل أولاً (W07). */
  const deliverNameSheet = deliverName ? (
    <Sheet
      label="تم التسليم"
      size="full"
      onDismiss={() => (deliverName.name.trim() !== '' ? setDeliverNameAsk(true) : setDeliverName(null))}
    >
      <p className="sim-form-help">بقي على الطلب مبلغ — الاسم مطلوب للدين.</p>
      <TextField
        label="اسم الزبون"
        value={deliverName.name}
        onChange={(v) => setDeliverName({ ...deliverName, name: v })}
        {...(deliverName.name.trim().length === 0 ? { error: true } : {})}
      />
      {deliverName.name.trim().length === 0 ? (
        <p className="sim-form-help sim-form-help--error">أدخل الاسم</p>
      ) : null}
      <ActionBar
        label="تم التسليم"
        disabled={deliverName.name.trim().length === 0}
        onPress={() => {
          const name = deliverName.name.trim();
          if (!name) return;
          const snapshot = snapshotOf();
          dispatch({
            type: 'review/answerOrder',
            id: deliverName.orderId,
            value: 'delivered',
            customer: name,
          });
          setUndoToast({
            label: 'سُجِّل التسليم.',
            kind: 'order',
            id: deliverName.orderId,
            snapshot,
          });
          setDeliverName(null);
        }}
      />
      {deliverNameAsk ? (
        <ConfirmSheet
          label="تترك ما كتبته؟"
          caption="لم يُحفظ بعد."
          value="اتركه"
          dismissLabel="أكمل الكتابة"
          destructive={false}
          onPress={() => setDeliverName(null)}
          onDismiss={() => setDeliverNameAsk(false)}
        />
      ) : null}
    </Sheet>
  ) : null;

  const debtCard = (d: Debt) => {
    const answer = state.reviews.debts[d.id] ?? null;
    /* ق7 — القرار 83: الاسم عنواناً وتحته السبب ثم «لك» أو «عليك» —
     * ودين بلا اسم سببه هو العنوان (لا «بدون اسم»). */
    const sideWord = d.side === 'forYou' ? 'لك' : 'عليك';
    const label = d.party || DEBT_KIND_WORDS[d.kind];
    const caption = d.party ? `${DEBT_KIND_WORDS[d.kind]} · ${sideWord}` : sideWord;
    // البند 191 (7856fac06): amount.direction في ReviewCard — دين «لك»
    // أخضر (in) و«عليك» بترولي (out) (§2.3) — الدين نفسه بلونه الواحد
    // في البطاقة والصف والورقة (ف5).
    return (
      <ReviewCard
        key={d.id}
        label={label}
        caption={caption}
        amount={{ value: filsToMoneyString(d.remaining), direction: d.side === 'forYou' ? 'in' : 'out' }}
        choices={[
          { value: 'settled', label: 'حُصِّل أو سُدِّد' },
          { value: 'stillOpen', label: 'ما زال قائماً' },
        ]}
        value={answer}
        resultLabel={answer === 'stillOpen' ? 'ما زال قائماً' : 'حُصِّل أو سُدِّد'}
        onChoose={(v) => {
          if (v === 'stillOpen') {
            dispatch({ type: 'review/answerDebt', id: d.id, value: 'stillOpen' });
            return;
          }
          // ق4 — P-13/P-14: صندوق واحد فوري، وصندوقان فأكثر ورقة
          // اختيار الصندوق (المبلغ كامل المتبقي غير قابل للتعديل).
          const funds = state.project === 'reef' ? FUNDS.filter((f) => f.id === 'cash') : FUNDS;
          if (funds.length === 1) {
            settleDebt(d, funds[0]!.id);
          } else {
            setSettleSheet({ debt: d, fund: funds[0]!.id });
          }
        }}
        onReopen={undefined}
      />
    );
  };

  /** بطاقة مجموعة الدفعات (§3.2-2 — خلف مفتاح 0.20.0): أكثر من دفعة
   *  فاتت = السؤال المجمّع (2.6 وL14)، والواحدة سؤالها الفردي (2.4).
   *  «دفعتها كلها» (أمر 24/12 ج1): الدالة المشتركة نفسها التي تستعملها
   *  LapsedAskSheet في «مواعيد الدفع» — عملية واحدة لكل دفعة بِتاريخ
   *  اليوم (form/expense بoccurrence) فلا فعل ثانٍ ولا معرّف مخترع
   *  (البند 188)، و«تراجع» بعدها يعكس كل شيء؛ و«دفعت بعضها» يفتح
   *  «مواعيد الدفع» حيث قائمة الدفعات (PS-3)، و«دفعت» الفردي يفتح
   *  النموذج القائم معبّأً فوق المراجعة (ج1 البند 3)، و«لم أدفعها»
   *  و«لن أدفعه هذه المرة» بلا افتراض مدفوع. */
  const lateCard = (g: LatePaymentGroup) => {
    const answer = state.reviews.payments[g.id] ?? null;
    const multi = g.occurrences.length > 1;
    const caption = multi
      ? `${g.occurrences.length} دفعات فات موعدها (${isoToDmy(g.firstDueOn)} إلى ${isoToDmy(g.lastDueOn)})`
      : `فات موعدها ${isoToDmy(g.firstDueOn)}`;
    const resultWord: Record<string, string> = {
      paidAll: 'دفعتها كلها',
      somePaid: 'دفعت بعضها',
      notPaid: 'لم أدفعها',
      paid: 'دفعت',
      skipped: 'لن أدفعه هذه المرة',
    };
    // البند 191 (7856fac06): دفعات فات موعدها عليك دفعها — بترولية
    // (out) (§2.5 كما مواعيد الدفع عند الثاني).
    return (
      <ReviewCard
        key={g.id}
        label={g.name}
        caption={caption}
        amount={{ value: filsToMoneyString(g.total), direction: 'out' }}
        choices={
          multi
            ? [
                { value: 'paidAll', label: 'دفعتها كلها' },
                { value: 'somePaid', label: 'دفعت بعضها' },
                { value: 'notPaid', label: 'لم أدفعها' },
              ]
            : [
                { value: 'paid', label: 'دفعت' },
                { value: 'skipped', label: 'لن أدفعه هذه المرة' },
              ]
        }
        value={answer}
        resultLabel={answer ? resultWord[answer] : undefined}
        onChoose={(v) => {
          if (v === 'paidAll') {
            // 2.6 (أمر 24/12 ج1 — إصلاح عطل البند 188): الدالة
            // المشتركة نفسها التي تستعملها LapsedAskSheet — عملية
            // واحدة لكل دفعة بِتاريخ اليوم يغلقها الـreducer مع
            // العملية في المعاملة نفسها (لا markPaid بمعرّف مخترع:
            // الرصيد ينقص والعمليات تزيد بِعددها)، و«تراجع» بعدها.
            const snapshot = snapshotOf();
            for (const o of g.occurrences) {
              payLapsedOccurrence(dispatch, g.id, g.name, o);
            }
            dispatch({ type: 'review/answerPayment', groupId: g.id, value: 'paidAll' });
            setUndoToast({
              label: 'سُجّل دفعها كلها.',
              kind: 'payment',
              id: g.id,
              snapshot,
            });
            return;
          }
          if (v === 'somePaid') {
            // «دفعت بعضها»: يفتح «مواعيد الدفع» حيث قائمة الدفعات
            // والنموذج المعبّأ (PS-3) — والرجوع منها يعيد إلى
            // المراجعة في مكانها.
            dispatch({ type: 'review/answerPayment', groupId: g.id, value: 'somePaid' });
            dispatch({ type: 'ui/navigate', screen: 'paymentSchedules', kind: 'forward' });
            return;
          }
          if (v === 'paid') {
            // ج1 البند 3: النموذج القائم معبّأً فوق المراجعة نفسها —
            // بعد الحفظ يُغلق ويعود إليها والدفعة تختفي منها، والجواب
            // يُسجّل مع عملته (لا جواب بلا عملية — PS-3).
            setPayForm({ group: g, snapshot: snapshotOf() });
            return;
          }
          if (v === 'skipped') {
            // PS-8: «لن أدفعه هذه المرة» — لا أثر مالياً، والشهر
            // التالي يبقى.
            dispatch({ type: 'paymentOccurrence/skip', scheduleId: g.id, dueOn: g.occurrences[0]!.dueOn });
            dispatch({ type: 'review/answerPayment', groupId: g.id, value: 'skipped' });
            return;
          }
          // «لم أدفعها»: لا شيء يُفترض مدفوعاً — تبقى مفتوحة كما هي.
          dispatch({ type: 'review/answerPayment', groupId: g.id, value: 'notPaid' });
        }}
        onReopen={undefined}
      />
    );
  };

  /** «ابدأ» خطوة الطلبات/الديون (§4.1-2): يمرّ إلى أول بطاقة بلا جواب
   *  فيها (المفتوحة أولى من المنطوية) — في المتصفح فقط؛ jsdom بلا تمرير
   *  فلا يتعطل الاختبار. */
  const scrollFirstUnansweredTo = (step: 'orders' | 'payments' | 'debts') => {
    const container = document.querySelector(`[data-review-step-cards="${step}"]`);
    const target =
      container?.querySelector('.mds-review-card-buttons')?.closest('.mds-review-card')
      ?? container?.querySelector('.mds-review-card');
    if (target && typeof target.scrollIntoView === 'function') {
      target.scrollIntoView({ block: 'start' });
    }
  };

  return (
    <div className="sim-screen sim-screen--sub" data-sim-screen-body="moneyReview">
      <ContextBarShell backTo="مشروعي الآن" title="مطابقة الرصيد" />
      <div className="sim-screen__body">
        {/* §4.1-1: «آخر مراجعة {التاريخ}» caption — وبعد الانقطاع جملة
            المحايدة الوحيدة عن الغياب (r.absence_intro — ق4: بلا شارة
            «متأخر» ولا ألوان تحذير). */}
        {state.reviews.lastDone || (absent && !countedToday) ? (
          <div className="sim-review-intro">
            {state.reviews.lastDone ? (
              <p className="sim-review-last">آخر مراجعة {isoToDmy(state.reviews.lastDone)}</p>
            ) : null}
            {absent && !countedToday ? (
              <p className="sim-review-absence">مرّ {absenceDays} يوماً على آخر تسجيل. لنبدأ من وضعك الحالي.</p>
            ) : null}
          </div>
        ) : null}

        {/* قبل العدّ (§4.1-2): ما لا شيء فيه لا يظهر — ولا شيء فيها كلها
            يختفي القسم كله. ق6: رأس كل خطوة على الخلفية وبطاقاتها تحته
            بلا Surface يلفها — والمسافات بين الخطوات من إيقاع أقسام
            الشاشة (section-to-section على جسم الشاشة نفسه). */}
        {overdue.length > 0 ? (
          <section className="sim-review-step" data-review-step="orders">
            <StepHead
              label="طلبات فات موعدها"
              count={overdue.length}
              done={ordersDone}
              onStart={() => scrollFirstUnansweredTo('orders')}
            />
            <div data-review-step-cards="orders">{overdue.map(orderCard)}</div>
          </section>
        ) : null}
        {/* الخطوة 2 (§3.2-2): «دفعات فات موعدها» خلف مفتاح واحد
            مطفأ (featureFlags.PAYMENTS_REVIEW_READY — يُقلب في 0.20.0
            مع زرّي البطاقة معاً): حساب الوكيل الثاني وصل فربطت
            المجموعات — أكثر من دفعة فاتت من موعد = سؤال واحد مجمّع
            (2.6 وL14)، والدفعة الواحدة سؤالها الفردي (2.4)، وتظهر
            بما هو مفتوح لا بعدد أيام الغياب (L13). ديونها مستثناة
            من الخطوة 3 تحت. */}
        {lateGroups.length > 0 ? (
          <section className="sim-review-step" data-review-step="payments">
            <StepHead
              label="دفعات فات موعدها"
              count={lateGroups.length}
              done={paymentsDone}
              onStart={() => scrollFirstUnansweredTo('payments')}
            />
            <div data-review-step-cards="payments">{lateGroups.map(lateCard)}</div>
          </section>
        ) : null}
        {openDebts.length > 0 ? (
          <section className="sim-review-step" data-review-step="debts">
            <StepHead
              label="ديون مفتوحة"
              count={openDebts.length}
              done={debtsDone}
              onStart={() => scrollFirstUnansweredTo('debts')}
            />
            <div data-review-step-cards="debts">{openDebts.map(debtCard)}</div>
          </section>
        ) : null}

        {/* عدّ فلوسك (§4.1-3/4) — آخراً دائماً: «ابدأ» يفتح ورقة المطابقة
            القائمة (الموجود يُستعمل كما هو — لا محرك جديد)، وفيها «مطابق»
            و«مختلف» بحقل المبلغ في مكانه، واقتراح التحويل، وأسئلة الفرق،
            والفرق غير المفسَّر. */}
        <section className="sim-review-step sim-review-count" data-review-step="count">
          <StepHead
            label="عدّ فلوسك"
            count={0}
            done={countedToday}
            onStart={() => dispatch({ type: 'ui/openSheet', id: 'recon' })}
          />
          {/* النتيجة (§4.1-5): بعد عدّ مكتمل — «فلوسك مطابقة.» أو أسطر
              الفرق غير المفسَّر بنصوصها القائمة. */}
          {countedToday ? (
            <p className="sim-review-result">
              {state.reviews.lastResult.length === 0 ? 'الرصيد مطابق.' : state.reviews.lastResult.join(' ')}
            </p>
          ) : null}
        </section>

        {/* §4.1-6: الجملة الختامية — الإنجاز محفوظ والباقي يُكمل لاحقاً. */}
        <p className="sim-review-footer">ما أنجزته محفوظ. تقدر تكمل الباقي لاحقاً.</p>
      </div>

      {/* ق4 — ورقة P-14 (صندوقان فأكثر): اختيار الصندوق ثم «تأكيد». */}
      {deliverNameSheet}
      {settleSheet !== null ? (
        <SettleFundSheet
          debt={settleSheet.debt}
          fund={settleSheet.fund}
          onFund={(fund) => setSettleSheet((s) => (s ? { ...s, fund } : s))}
          onConfirm={() => {
            settleDebt(settleSheet.debt, settleSheet.fund);
            setSettleSheet(null);
          }}
          onDismiss={() => setSettleSheet(null)}
        />
      ) : null}

      {/* ج1 البند 3 (أمر 24/12) — «دفعت» الفردي: النموذج القائم
          معبّأً فوق المراجعة نفسها (لا مغادرة) — مصروف لموعد المستخدم
          وسداد لدين «عليك» ذي تاريخ (نمط payingOcc في «مواعيد الدفع»
          نفسه)، وبعد الحفظ يُغلق ويعود إلى المراجعة والدفعة تختفي
          منها؛ إن بقيت مفتوحة (إلغاء أو آجل) فلا جواب ولا Toast. */}
      {payForm !== null ? (
        (() => {
          const g = payForm.group;
          const isDebtRow = g.id.startsWith('debt:');
          const occ = g.occurrences[0]!;
          /* بعد الإغلاق: إن صارت الدفعة مدفوعة سُجّل الجواب مع عملته
           * وToast «تراجع» بلقطة ما قبل فتح النموذج — وإلا لا شيء
           * (نمط afterPayDismiss في «مواعيد الدفع» نفسه). */
          const afterPayDismiss = () => {
            const stored = state.paymentOccurrences.find(
              (o) => o.scheduleId === g.id && o.dueOn === occ.dueOn,
            );
            if (stored?.state === 'paid') {
              dispatch({ type: 'review/answerPayment', groupId: g.id, value: 'paid' });
              setUndoToast({
                label: `سُجّل الدفع · ${g.name}`,
                kind: 'payment',
                id: g.id,
                snapshot: payForm.snapshot,
              });
            }
            setPayForm(null);
          };
          return isDebtRow ? (
            <CollectPayForm
              onDismiss={afterPayDismiss}
              recon={null}
              initialDirection="pay"
              scheduleOcc={{ scheduleId: g.id, dueOn: occ.dueOn, amount: occ.amount, name: g.name }}
            />
          ) : (
            <ExpenseForm
              onDismiss={afterPayDismiss}
              recon={null}
              scheduleOcc={{ scheduleId: g.id, dueOn: occ.dueOn, amount: occ.amount, name: g.name }}
            />
          );
        })()
      ) : null}

      {/* ق3 — Toast «تراجع» بعد كل جواب يسجل عملية (نمط القرار 34:
          5000 ثم خروج هادئ، والضغط يعكس العملية باللقطة). */}
      {undoToast !== null && toastExit.visible ? (
        <Toast
          label={undoToast.label}
          onDismiss={toastExit.dismiss}
          trailing={
            /* الجدول 1ج (كنمط صفّي decisionToast وOrdersScreen): «تراجع»
               زر نصي sm من المكتبة — مقعد التوست يملك معالجة on-dark
               لأي زر فيه (Toast.css)، فالشكل كما هو. */
            <Button
              variant="text"
              size="sm"
              onPress={() => {
                dispatch({
                  type: 'review/undo',
                  kind: undoToast.kind,
                  id: undoToast.id,
                  snapshot: undoToast.snapshot,
                });
                setUndoToast(null);
              }}
            >
              تراجع
            </Button>
          }
          className={toastExit.closing ? 'mds-toast--closing' : undefined}
        />
      ) : null}
    </div>
  );
}
