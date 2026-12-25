/**
 * review.ts — منطق «راجع فلوسك» (الجزء 3 من أمر الوكيل الثالث، القرار 81ج
 * والقرار 81و — MICRO-PAYMENTS-REVIEW-LOGIC-1.1 §3 وMICRO-FINANCE-UI-1.1
 * §4 وconcept-final §8): اسم ومدخل واحد لما هو موجود — أسئلة الطلبات
 * والديون (ReviewCard) قبل العدّ، والعدّ والفرق في ReconSheet كما هي
 * («لا محرك جديد» §3.1). لا منطق دفعات في هذه النسخة: خطوة «دفعات فات
 * موعدها» مكانها محجوز في الشاشة ومنطقها عند الوكيل الثاني وتُربط في
 * 0.20.0.
 *
 * §3.2 — الخطوات تظهر بحسب ما هو مفتوح لا بعدد أيام الغياب:
 *  1. طلبات فات موعدها — يوجد طلب متأخر.
 *  2. دفعات فات موعدها — (محجوزة حتى 0.20.0).
 *  3. ديون مفتوحة لك وعليك — بعد انقطاع 14 يوماً فأكثر فقط.
 *  4. عدّ فلوسك — دائماً، وبعد الخطوات 1–3 (تغيّر الرصيد المسجّل).
 *  5. الفرق — بقي فرق (داخل ReconSheet).
 * ما لا شيء فيه لا يظهر؛ ولا شيء فيها كلها يختفي القسم. التخطي مسموح،
 * والمتخطى يبقى مفتوحاً.
 *
 * §3.4 — كل جواب يُحفظ فوراً بعمليته (الخروج لا يضيّع شيئاً)، والأرقام
 * المعدودة غير المكتملة لا تُحفظ (العدّ يُعاد)، و«آخر مراجعة» يُسجَّل عند
 * «إنهاء» وحده.
 */

import { REEF, SIM_TODAY } from '../data';
import { orderStatusOf } from '../data';
import type { Debt, Movement, Order } from '../data/types';
import type { SimState } from './types';

/** حركات المشروع النشط وحده (الجزء 1: «نفس النطاق للديون والحركات
 *  والصناديق»): الريف مشروع تبديل ببياناته في REEF وبلا ديون،
 *  والياسمين في الحالة — نفس قرار projectView في الشاشات. */
export function projectMovementsOf(state: Pick<SimState, 'movements' | 'project'>): readonly Movement[] {
  return state.project === 'reef' ? REEF.movements : state.movements;
}

/** أيام الانقطاع: مفتاح المحاكاة أولاً (يشغّل حالة الانقطاع ليجربها
 *  المالك)، وإلا فالأيام الفعلية منذ آخر حركة محفوظة (concept §8:
 *  «14 يوماً أو أكثر دون أي حركة») — في مشروع المستخدم الحالي وحده. */
export function absenceDaysOf(state: Pick<SimState, 'reviews' | 'movements' | 'project'>): number {
  if (state.reviews.simAbsenceDays > 0) return state.reviews.simAbsenceDays;
  let last = '';
  for (const m of projectMovementsOf(state)) {
    if (m.saved && m.date > last) last = m.date;
  }
  if (!last) return 0;
  return daysBetween(last, SIM_TODAY);
}

/** فرق الأيام بين تاريخين ISO (بلا ساعات). */
export function daysBetween(fromIso: string, toIso: string): number {
  const a = new Date(`${fromIso}T00:00:00Z`).getTime();
  const b = new Date(`${toIso}T00:00:00Z`).getTime();
  return Math.round((b - a) / 86_400_000);
}

/** الطلبات فات موعدها (§3.2-1): مجدولة وتاريخها المخطط مضى — مشروع
 *  المالك النشط وحده (projectView: الطلبات من المشروعين في الحالة). */
export function overdueOrdersOf(state: Pick<SimState, 'orders' | 'project'>): Order[] {
  return state.orders.filter((o) => o.project === state.project && orderStatusOf(o) === 'overdue');
}

/** طلبات خطوة المراجعة (§3.4/§4.1-2 — جلسة ثابتة): المفتوحة الآن (فات
 *  موعدها) ∪ المُجابة في هذه المراجعة — ما أُجيب يبقى في مكانه منطوياً
 *  بجوابه والعدد ثابت (تسليمه أو إلغاؤه يخرجه من «المفتوحة» فتعيده
 *  الإجابة)، والخطوة «تمّ» بعد آخر جواب — وتُمسح الأجوبة كلها عند
 *  «إنهاء» العدّ فتبدأ مراجعة جديدة نظيفة. */
export function reviewOrdersOf(
  state: Pick<SimState, 'orders' | 'project' | 'reviews'>,
): Order[] {
  return state.orders.filter(
    (o) =>
      o.project === state.project
      && (orderStatusOf(o) === 'overdue' || state.reviews.orders[o.id] !== undefined),
  );
}

/** ديون خطوة المراجعة (§3.4): المفتوحة ∪ المُجابة في هذه المراجعة —
 *  نفس ثبات الطلبات (سُدِّد الدين فغادر المفتوحة فتعيده الإجابة). */
export function reviewDebtsOf(
  state: Pick<SimState, 'debts' | 'project' | 'reviews'>,
): Debt[] {
  if (state.project === 'reef') return [];
  return state.debts.filter(
    (d) => (!d.settled && d.remaining > 0) || state.reviews.debts[d.id] !== undefined,
  );
}

/** الديون المفتوحة للمراجعة (§3.2-3): لك وعليك، غير مسددة — تظهر بعد
 *  انقطاع 14 يوماً فأكثر فقط، وفي مشروع المستخدم الحالي وحده (الريف
 *  مشروع تبديل بلا ديون — projectView). دين ظهر في خطوة الدفعات (0.20.0)
 *  لن يتكرر هنا — الربط عند وصلها. */
export function openDebtsOf(state: Pick<SimState, 'debts' | 'project'>): Debt[] {
  if (state.project === 'reef') return [];
  return state.debts.filter((d) => !d.settled && d.remaining > 0);
}

/** هل انقطع المستخدم 14 يوماً فأكثر؟ (بطاقة العودة R-6 وخطوة الديون). */
export function isAbsence(absenceDays: number): boolean {
  return absenceDays >= 14;
}

/** التذكير الأسبوعي (R-8): مرّت 7 أيام على آخر مطابقة، وفيها حركة مال.
 *  عند ظهور بطاقة العودة (14 يوماً بلا حركة) يختفي التذكير — البطاقة
 *  أقوى وتفتح الخطوات نفسها. */
export function weeklyReminderDue(state: Pick<SimState, 'reviews' | 'movements' | 'project'>): boolean {
  const days = absenceDaysOf(state);
  if (isAbsence(days)) return false;
  const lastDone = state.reviews.lastDone;
  const movements = projectMovementsOf(state);
  if (!lastDone) return movements.some((m) => m.saved);
  if (daysBetween(lastDone, SIM_TODAY) < 7) return false;
  // «وفيها حركة مال»: حركة محفوظة واحدة على الأقل منذ آخر مطابقة.
  return movements.some((m) => m.saved && m.date > lastDone);
}

/** فجوة انقطاع داخل فترة (§8 «بيانات غير مكتملة»): 14 يوماً فأكثر بلا
 *  حركة محفوظة بين حركتين داخل الفترة (أو من أولها إلى أول حركة، أو من
 *  آخر حركة إلى نهايتها الجارية). فترة مستقبلية خالصة بلا فجوة (نهايتها
 *  بعد اليوم) لا تعتبر — بيانات المستقبل لم تُكتب بعد. */
/** هل حُلّت الفجوات حتى اليوم؟ (§8: «إلا إذا انتهت مطابقة العودة دون أي
 *  فرق ودون تسجيل أي حركة من أسئلة الفرق») — آخر مراجعة مكتملة نظيفة
 *  تحسم كل فجوة انتهت قبلها. */
export function gapsResolvedUntil(state: Pick<SimState, 'reviews'>): string | null {
  return state.reviews.lastClean ? state.reviews.lastDone : null;
}

/** فجوة انقطاع غير محسومة داخل فترة: 14 يوماً فأكثر بلا حركة محفوظة بين
 *  حركتين داخلها (أو من أولها إلى أول حركة، أو من آخر حركة إلى نهايتها
 *  الجارية) — والفجوة التي انتهت قبل آخر مراجعة نظيفة محسومة (§8).
 *  فترة مستقبلية خالصة لا تعتبر: بيانات المستقبل لم تُكتب بعد. */
export function unresolvedAbsenceGap(
  movements: readonly Movement[],
  range: { start: string; end: string },
  resolvedUntil: string | null,
): boolean {
  const tailEnd = range.end < SIM_TODAY ? range.end : SIM_TODAY;
  const dates = movements
    .filter((m) => m.saved && m.date >= range.start && m.date <= range.end)
    .map((m) => m.date)
    .sort();
  const gapOpen = (from: string, to: string): boolean =>
    daysBetween(from, to) >= 14 && (resolvedUntil === null || to > resolvedUntil);
  if (dates.length === 0) {
    // فترة بلا حركات: انقطاع إن كانت ماضية بأكملها (≥14 يوماً ممتدة قبل
    // اليوم) — لا فترة جارية أو مستقبلية.
    return range.start < SIM_TODAY && gapOpen(range.start, tailEnd);
  }
  if (dates[0]! > range.start && gapOpen(range.start, dates[0]!)) return true;
  for (let i = 1; i < dates.length; i++) {
    if (gapOpen(dates[i - 1]!, dates[i]!)) return true;
  }
  if (tailEnd > dates[dates.length - 1]! && gapOpen(dates[dates.length - 1]!, tailEnd)) return true;
  return false;
}
