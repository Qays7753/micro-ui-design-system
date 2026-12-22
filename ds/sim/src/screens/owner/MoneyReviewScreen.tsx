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
 *   دائماً (الخطوات قبله تغيّر الرصيد المسجّل). ما لا شيء فيه لا يظهر،
 *   ولا شيء فيها كلها يختفي القسم. التخطي مسموح («ما زال قائماً» جواب
 *   كامل مساوٍ بالوزن — ق4) والمتخطى يبقى مفتوحاً.
 * - لا ترقيم للخطوات ولا شريط تقدم (عدد الخطوات يتغير بحسب المفتوح)،
 *   ولا سؤال «كم بعت؟» ولا «كم صرفت؟» بعد الانقطاع ولو تقريباً (L16 —
 *   مانج §8).
 * - كل جواب يُحفظ فوراً بعمليته في المخزن (L15: الخروج لا يضيّع شيئاً
 *   والرجوع يعرض ما بقي مفتوحاً)، والأرقام المعدودة غير المكتملة لا
 *   تُحفظ (العدّ يعاد)، و«آخر مراجعة» يُسجَّل عند «إنهاء» وحده (§3.4).
 * - تسليم بلا سعر: يُطلب السعر — الزر يرسل إلى صفحة الطلب ليكمل هناك
 *   (لا يسجَّل جواب بلا عملية). وإلغاء طلب عليه دفعة يحتاج قرار الرد
 *   (P-73) — كذلك إلى صفحة الطلب.
 */
import { useState } from 'react';
import { ReviewCard, Surface, ToneDoneIcon } from '@micro/ds';
import { ContextBarShell } from '../parts';
import { useSim, useSimDispatch } from '../../state/store';
import { SIM_TODAY, orderPaid } from '../../data';
import { absenceDaysOf, isAbsence, openDebtsOf, overdueOrdersOf } from '../../state/review';
import type { Debt, Order } from '../../data/types';

/** ISO 'YYYY-MM-DD' → 'D/M/YYYY' (كلمات التواريخ في المحاكاة — ف-ح4). */
function isoToDmy(iso: string): string {
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y}`;
}

/** رأس خطوة واحدة: التسمية وعددها وزر «ابدأ» أو «تم» بعلامته (§4.1-2). */
function StepHead({
  label,
  count,
  done,
  open,
  onToggle,
}: {
  label: string;
  count: number;
  done: boolean;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <button type="button" className="sim-review-step__head" onClick={onToggle} aria-expanded={open}>
      <span className="sim-review-step__label">
        {label}
        <span className="sim-review-step__count">({count})</span>
      </span>
      {done ? (
        <span className="sim-review-step__done">
          <ToneDoneIcon size={14} />
          تم
        </span>
      ) : (
        <span className="sim-review-step__start">ابدأ</span>
      )}
    </button>
  );
}

export function MoneyReviewScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const absenceDays = absenceDaysOf(state);
  /** هل اكتمل العدّ اليوم؟ («آخر مراجعة» و«تم» خطوة العدّ وإخفاء جملة
   *  الانقطاع بعده — عولجت §3.4). */
  const countedToday = state.reviews.lastDone === SIM_TODAY;
  const absent = isAbsence(absenceDays);
  /** الخطوات المفتوحة (بطاقاتها تحتها) — ر-محلي: الإجابات كلها في المخزن. */
  const [openSteps, setOpenSteps] = useState<Set<string>>(new Set());
  const toggleStep = (key: string) =>
    setOpenSteps((s) => {
      const n = new Set(s);
      if (n.has(key)) n.delete(key);
      else n.add(key);
      return n;
    });

  // ── الخطوة 1: طلبات فات موعدها (§3.2-1). ─────────────────────────────
  const overdue = overdueOrdersOf(state);
  const ordersAnswered = overdue.filter((o) => state.reviews.orders[o.id] !== undefined);
  const ordersDone = overdue.length > 0 && ordersAnswered.length === overdue.length;

  // ── الخطوة 2: دفعات فات موعدها — مكانها محجوز فقط (§3.2-2): منطقها
  //    عند الوكيل الثاني وتُربط في 0.20.0 — لا تُرسم في هذه النسخة حتى
  //    لا تعدّ الشاشة ما لا يعمل؛ موضعها هنا بين الطلبات والديون. ──────

  // ── الخطوة 3: ديون مفتوحة (§3.2-3) — بعد انقطاع 14 يوماً فأكثر فقط. ──
  const openDebts = absent ? openDebtsOf(state) : [];
  const debtsAnswered = openDebts.filter((d) => state.reviews.debts[d.id] !== undefined || d.settled);
  const debtsDone = openDebts.length > 0 && debtsAnswered.length === openDebts.length;

  // ── الخطوة 4: عدّ فلوسك — دائماً، آخر الخطوات (§3.2-4). ──────────────

  const anyStep = overdue.length > 0 || openDebts.length > 0;

  const orderCard = (o: Order) => {
    const answer = state.reviews.orders[o.id] ?? null;
    const needsPrice = o.price === null;
    return (
      <ReviewCard
        key={o.id}
        label={`${o.customer} · ${o.content}`}
        caption={`الطلب ${o.id} · موعده ${o.dueDate ? isoToDmy(o.dueDate) : '—'}`}
        amount={o.price !== null ? { value: o.price } : undefined}
        choices={[
          // بلا سعر لا تسليم مباشراً: الزر يكمل من صفحة الطلب (يُطلب السعر
          // هناك) — والاختيار لا يسجَّل جواباً.
          ...(needsPrice
            ? []
            : [{ value: 'delivered', label: 'تم التسليم' as const }]),
          { value: 'cancelled', label: 'أُلغي' },
          { value: 'stillOpen', label: 'ما زال قائماً' },
        ]}
        value={answer}
        resultLabel={answer === 'stillOpen' ? 'ما زال قائماً' : answer === 'cancelled' ? 'أُلغي' : 'تم التسليم'}
        onChoose={(v) => {
          if (v === 'delivered' && needsPrice) {
            dispatch({ type: 'ui/navigate', screen: 'orders', kind: 'tab' });
            return;
          }
          if (v === 'cancelled' && orderPaid(o, state.movements) > 0) {
            // إلغاء طلب عليه دفعة يحتاج قرار الرد (P-73) — من صفحة الطلب.
            dispatch({ type: 'ui/navigate', screen: 'orders', kind: 'tab' });
            return;
          }
          dispatch({ type: 'review/answerOrder', id: o.id, value: v as 'delivered' | 'cancelled' | 'stillOpen' });
        }}
        onReopen={undefined}
      />
    );
  };

  const debtCard = (d: Debt) => {
    const answer = state.reviews.debts[d.id] ?? null;
    return (
      <ReviewCard
        key={d.id}
        label={d.party}
        caption={d.side === 'forYou' ? 'لك' : 'عليك'}
        amount={{ value: d.remaining }}
        choices={[
          { value: 'settled', label: 'حُصِّل أو سُدِّد' },
          { value: 'stillOpen', label: 'ما زال قائماً' },
        ]}
        value={answer}
        resultLabel={answer === 'stillOpen' ? 'ما زال قائماً' : 'حُصِّل أو سُدِّد'}
        onChoose={(v) => dispatch({ type: 'review/answerDebt', id: d.id, value: v as 'settled' | 'stillOpen' })}
        onReopen={undefined}
      />
    );
  };

  return (
    <div className="sim-screen sim-screen--sub" data-sim-screen-body="moneyReview">
      <ContextBarShell backTo="مشروعي الآن" title="راجع فلوسك" />
      <div className="sim-screen__body">
        {/* §4.1-1: «آخر مراجعة {التاريخ}» caption — وبعد الانقطاع جملة
            المحايدة الوحيدة عن الغياب (r.absence_intro — ق4: بلا شارة
            «متأخر» ولا ألوان تحذير). */}
        {state.reviews.lastDone ? (
          <p className="sim-review-last">آخر مراجعة {isoToDmy(state.reviews.lastDone)}</p>
        ) : null}
        {absent && !countedToday ? (
          <p className="sim-review-absence">مرّ {absenceDays} يوماً على آخر تسجيل. لنبدأ من وضعك الحالي.</p>
        ) : null}

        {/* قبل العدّ (§4.1-2): ما لا شيء فيه لا يظهر — ولا شيء فيها كلها
            يختفي القسم كله. */}
        {anyStep ? (
          <Surface className="sim-review-steps">
            {overdue.length > 0 ? (
              <>
                <StepHead
                  label="طلبات فات موعدها"
                  count={overdue.length}
                  done={ordersDone}
                  open={openSteps.has('orders') || !ordersDone}
                  onToggle={() => toggleStep('orders')}
                />
                {(openSteps.has('orders') || !ordersDone) && overdue.map(orderCard)}
              </>
            ) : null}
            {/* مكان «دفعات فات موعدها» محجوز هنا — 0.20.0 (أعلاه). */}
            {openDebts.length > 0 ? (
              <>
                <StepHead
                  label="ديون مفتوحة"
                  count={openDebts.length}
                  done={debtsDone}
                  open={openSteps.has('debts') || !debtsDone}
                  onToggle={() => toggleStep('debts')}
                />
                {(openSteps.has('debts') || !debtsDone) && openDebts.map(debtCard)}
              </>
            ) : null}
          </Surface>
        ) : null}

        {/* عدّ فلوسك (§4.1-3/4) — آخراً دائماً: «ابدأ» يفتح ورقة المطابقة
            القائمة (الموجود يُستعمل كما هو — لا محرك جديد)، وفيها «مطابق»
            و«مختلف» بحقل المبلغ في مكانه، واقتراح التحويل، وأسئلة الفرق،
            والفرق غير المفسَّر. */}
        <Surface className="sim-review-count">
          <StepHead
            label="عدّ فلوسك"
            count={0}
            done={countedToday}
            open={openSteps.has('count')}
            onToggle={() => {
              if (countedToday) {
                toggleStep('count');
                return;
              }
              dispatch({ type: 'ui/openSheet', id: 'recon' });
            }}
          />
          {/* النتيجة (§4.1-5): بعد عدّ مكتمل — «اكتملت المطابقة» أو أسطر
              الفرق غير المفسَّر بنصوصها القائمة. */}
          {countedToday ? (
            <p className="sim-review-result">
              {state.reviews.lastResult.length === 0 ? 'اكتملت المطابقة' : state.reviews.lastResult.join(' ')}
            </p>
          ) : null}
        </Surface>

        {/* §4.1-6: الجملة الختامية — الإنجاز محفوظ والباقي يُكمل لاحقاً. */}
        <p className="sim-review-footer">ما أنجزته محفوظ. تقدر تكمل الباقي لاحقاً.</p>
      </div>
    </div>
  );
}
