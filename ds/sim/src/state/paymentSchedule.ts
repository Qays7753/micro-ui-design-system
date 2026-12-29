/**
 * paymentSchedule.ts — منطق «مواعيد الدفع» (للنسخة 0.20.0).
 * المرجع: MICRO-PAYMENTS-REVIEW-LOGIC-1.1 §2 (PS-1 إلى PS-11)،
 * والقرار 81ج: المواعيد تدخل النسخة الأولى، ولا سؤال عن مبيعات
 * أو مصاريف تقديرية، والموعد ليس مصروفاً قبل «دفعت» والحفظ،
 * وتاريخ استحقاق اختياري على «عليك»، و14 يوماً، والتكرار مرة
 * أو كل شهر.
 *
 * قائمة تذكير لا قيد مالي (2.1): إضافة الموعد وتعديله وإيقافه
 * لا يقيّدان شيئًا في الدفتر (PS-2). «دفعت» تفتح نموذج العملية
 * معبّأً ولا يُسجَّل شيء قبل «حفظ» (PS-3/ق5)، وحفظ العملية يغلق
 * الدفعة في معاملة واحدة بمعرّف ربط (PS-4).
 */
/* البند 212ج: النوع بimport type بدل شرح import() الداخلي. */
import type { Debt } from '../data/types';

/** الموعد: إيجار أو كهرباء أو اشتراك يضيفه المستخدم (2.3). */
export interface PaymentSchedule {
  id: string;
  name: string;
  /** فلس — أكبر من صفر (2.3 amount_minor). */
  amount: number;
  /** ISO — إجباري، المستقبل مسموح. */
  firstDueOn: string;
  /** none (الافتراضي) أو monthly (2.3). */
  repeat: 'none' | 'monthly';
  /** من R-10 — الافتراضي «أخرى». */
  category: string;
  /** ISO — فارغ ما دام نشطًا (PS-10). */
  stoppedOn: string | null;
  /** دين مفتوح عليك بِتاريخ استحقاق (2.2 المصدر الثاني). */
  source: 'user' | 'debt';
  /** معرّف خط الدين عند المصدر debt (ربط PS-4). */
  linkedDebtId?: string;
}

/** الدفعة: الموعد وتاريخه وحالته المخزنة (2.3). */
export interface PaymentOccurrence {
  id: string;
  scheduleId: string;
  /** ISO — فريد على (الموعد، due_on): لا تتكرر دفعة شهر. */
  dueOn: string;
  amount: number;
  /** المخزنة: open أو paid أو skipped — «قادم» و«اليوم»
   *  و«فات موعده» تُحسب من التاريخ ولا تُخزن. */
  state: 'open' | 'paid' | 'skipped';
  /** معرّف العملية عند «دفعت» وحفظها (PS-4/PS-7). */
  linkedMovementId?: string | null;
}

/** حالات العرض المحسوبة من التاريخ (2.3). */
export type OccurrenceView = 'upcoming' | 'today' | 'overdue';

export function occurrenceView(dueOn: string, today: string): OccurrenceView {
  if (dueOn < today) return 'overdue';
  if (dueOn === today) return 'today';
  return 'upcoming';
}

/** PS-1: الشهري يستحق في رقم اليوم نفسه. إن لم يوجد في الشهر
 *  (31 في فبراير مثلًا) فآخر يوم من الشهر. */
export function monthlyDueOn(firstDueOn: string, monthsAhead: number): string {
  const [y, m, d] = firstDueOn.split('-').map((x) => Number.parseInt(x, 10));
  const year = y! + Math.floor((m! - 1 + monthsAhead) / 12);
  const month = (((m! - 1 + monthsAhead) % 12) + 12) % 12 + 1;
  const lastDay = new Date(Date.UTC(year!, month!, 0)).getUTCDate();
  const day = Math.min(d!, lastDay);
  return `${year!}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

/** كل دفعات الموعد من أوله حتى أفقه (المفتوحة والمدفوعة
 *  والتجاوزة معًا — المولد النقي الذي تبني عليه الواجهة). */
export function occurrencesOf(
  schedule: PaymentSchedule,
  existing: readonly PaymentOccurrence[],
  today: string,
  horizonMonths = 14,
): PaymentOccurrence[] {
  const out: PaymentOccurrence[] = [];
  if (schedule.repeat === 'none') {
    const found = existing.find((o) => o.scheduleId === schedule.id && o.dueOn === schedule.firstDueOn);
    out.push(
      found ?? {
        id: `${schedule.id}:${schedule.firstDueOn}`,
        scheduleId: schedule.id,
        dueOn: schedule.firstDueOn,
        amount: schedule.amount,
        state: 'open',
      },
    );
    return out;
  }
  // شهري: من أول شهر بعد البداية حتى الأفق، وأيضًا دفعات
  // ماضية مخزنة (تُستعمل في سؤال الانقطاع 2.6).
  const stored = existing.filter((o) => o.scheduleId === schedule.id);
  const seen = new Set<string>();
  const first = new Date(`${schedule.firstDueOn}T00:00:00Z`);
  const todayDate = new Date(`${today}T00:00:00Z`);
  let monthsBack = 0;
  if (first <= todayDate) {
    monthsBack =
      (todayDate.getUTCFullYear() - first.getUTCFullYear()) * 12 +
      (todayDate.getUTCMonth() - first.getUTCMonth());
  }
  for (let k = -monthsBack; k <= horizonMonths; k++) {
    const dueOn = monthlyDueOn(schedule.firstDueOn, k);
    if (dueOn < schedule.firstDueOn) continue;
    const found = stored.find((o) => o.dueOn === dueOn);
    out.push(
      found ?? {
        id: `${schedule.id}:${dueOn}`,
        scheduleId: schedule.id,
        dueOn,
        amount: schedule.amount,
        state: 'open',
      },
    );
    seen.add(dueOn);
  }
  return out;
}

/** §2.5 «يبقى بعدها» = رصيدك الآن − كل ما هو مفتوح ويستحق
 *  حتى آخر الشهر. لا مبيعات متوقعة ولا ديون لك — ليس توقعًا
 *  بل ما هو مفتوح فعلًا. يُحسب في وحدة القراءة (§14.2) لا
 *  في الواجهة. صندوق غير معروف الرصيد: يُخفى (null). */
export function remainsAfterwards(
  balanceNow: number | null,
  openOccurrences: readonly { dueOn: string; amount: number }[],
  today: string,
): number | null {
  if (balanceNow === null) return null;
  // «حتى آخر الشهر»: آخر يوم من شهر اليوم.
  const [y, m] = today.split('-').map((x) => Number.parseInt(x, 10));
  const lastOfMonth = `${y!}-${String(m!).padStart(2, '0')}-${String(new Date(Date.UTC(y!, m!, 0)).getUTCDate()).padStart(2, '0')}`;
  const due = openOccurrences
    .filter((o) => o.dueOn <= lastOfMonth)
    .reduce((s, o) => s + o.amount, 0);
  return balanceNow - due;
}

/** 2.6 سؤال الانقطاع المجمّع: موعد شهري فاتت منه عدة أشهر —
 *  دالة القراءة النقية التي تستعملها الواجهة (والثالث داخل
 *  «راجع فلوسك»): عدد الدفعات المفتوحة الماضية ومداها. */
export function lapsedWindow(
  schedule: PaymentSchedule,
  existing: readonly PaymentOccurrence[],
  today: string,
): { count: number; firstDueOn: string; lastDueOn: string; total: number } | null {
  const occ = occurrencesOf(schedule, existing, today).filter(
    (o) => o.state === 'open' && o.dueOn < today,
  );
  if (occ.length < 2) return null;
  return {
    count: occ.length,
    firstDueOn: occ[0]!.dueOn,
    lastDueOn: occ[occ.length - 1]!.dueOn,
    total: occ.reduce((s, o) => s + o.amount, 0),
  };
}

/** أمر المالك 29/12/2026 (البند 8): SCHEDULE_CATEGORIES حُذفت —
 *  مواعيد الدفع تختار تصنيفها من EXPENSE_CATEGORIES نفسها (قائمة
 *  واحدة)، وتصنيف الموعد يُخزَّن بتسميته كما كان. القيم المحفوظة
 *  بالتسميات القديمة تُحوَّل في storage (v6→v7): «كهرباء وماء» ←
 *  «كهرباء ومياه»، و«رواتب» ← «رواتب وأجور»، و«مشتريات» ← أقرب
 *  نوع لها «مواد وتغليف». */

/** تجميع الصفوف للشاشة (3.1-3): «فات موعدها» و«هذا الأسبوع»
 *  و«لاحقاً هذا الشهر» و«لاحقاً». ما فات: سطر التاريخ بنغمة
 *  waiting — لا أحمر (تذكير لا خطأ). */
export function groupOccurrences(
  occ: readonly PaymentOccurrence[],
  today: string,
): { kind: 'overdue' | 'thisWeek' | 'restOfMonth' | 'nextMonth'; items: PaymentOccurrence[] }[] {
  const [y, m, d] = today.split('-').map((x) => Number.parseInt(x, 10));
  /* conf93 ج3-3: «هذا الأسبوع» ينتهي السبت (getUTCDay: 6
   *  =السبت) — لا +7 أيام من اليوم. */
  const todayDate = new Date(Date.UTC(y!, m! - 1, d!));
  const daysToSaturday = (6 - todayDate.getUTCDay() + 7) % 7;
  const weekEnd = new Date(Date.UTC(y!, m! - 1, d! + daysToSaturday));
  const weekEndIso = weekEnd.toISOString().slice(0, 10);
  const lastOfMonth = `${y!}-${String(m!).padStart(2, '0')}-${String(new Date(Date.UTC(y!, m!, 0)).getUTCDate()).padStart(2, '0')}`;
  const groups: { kind: 'overdue' | 'thisWeek' | 'restOfMonth' | 'nextMonth'; items: PaymentOccurrence[] }[] = [
    { kind: 'overdue', items: [] },
    { kind: 'thisWeek', items: [] },
    { kind: 'restOfMonth', items: [] },
    { kind: 'nextMonth', items: [] },
  ];
  /* conf93 ج3-3: المجموعات أربع — فات موعدها، وهذا الأسبوع،
   *  ولاحقاً هذا الشهر، والشهر القادم. لا شيء بعد الشهر
   *  القادم (ما بعد نهايته لا يُعرض أصلًا). */
  const [wy, wm] = lastOfMonth.split('-').map((x) => Number.parseInt(x, 10));
  /* wm هنا رقم الشهر 1-based لآخر يوم من الشهر الحالي. آخر
   * الشهر القادم = الشهر (wm 1-based) التالي: Date.UTC برقم
   * شهر 1-based يحتاج wm (لأن UTC 0-based: شهر wm = الشهر
   * القادم)، ويوم 0 = آخر يومه. مثال: ديسمبر wm=12 →
   * Date.UTC(2026, 12, 0) خطأ يعطي 31/12؛ الصحيح يوم 0 مع
   * الشهر التالي 1-based: Date.UTC(2026, 12+1, 0)=31/1. */
  const lastOfNext = new Date(Date.UTC(wy!, wm! + 1, 0));
  const lastOfNextIso = lastOfNext.toISOString().slice(0, 10);
  for (const o of occ) {
    if (o.state !== 'open') continue;
    if (o.dueOn < today) groups[0]!.items.push(o);
    else if (o.dueOn <= weekEndIso) groups[1]!.items.push(o);
    else if (o.dueOn <= lastOfMonth) groups[2]!.items.push(o);
    else if (o.dueOn <= lastOfNextIso) groups[3]!.items.push(o);
  }
  return groups.filter((g) => g.items.length > 0);
}

/** 2.7 التنبيه: تظهر الدفعة في «يحتاجك» قبل موعدها بثلاثة
 *  أيام وتبقى حتى الدفع أو التجاوز. (لا مدخل في «يحتاجك»
 *  هذه الجولة — تُفتح المداخل في 0.20.0.) */
export function isNearing(o: PaymentOccurrence, today: string): boolean {
  if (o.state !== 'open') return false;
  const [y, m, d] = today.split('-').map((x) => Number.parseInt(x, 10));
  const in3 = new Date(Date.UTC(y!, m! - 1, d! + 3));
  const in3Iso = in3.toISOString().slice(0, 10);
  return o.dueOn >= today && o.dueOn <= in3Iso;
}


/* ── conf91 ج3 (2.2): دفعات «عليك» الفائتة — تُقرأ من state.debts
 * حيًّا (دين بلا source:'debt' في الجدول): كل دين مفتوح عليك له
 * dueDate يستحق دفعةً واحدة بمتبقيه بتاريخه (PS-6: السداد على
 * خط الدين نفسه، والجزئي يترك الباقي مفتوحًا بتاريخه في
 * المكانين). دين بلا تاريخ لا يظهر هنا (L8 — يبقى في «لمين
 * عليك»). تستهلكها «مواعيد الدفع» و«راجع فلوسك» معًا. */
export interface OverduePayment {
  scheduleId: string;
  dueOn: string;
  amount: number;
  name: string;
  kind: 'debt';
}

export function overdueDebtPayments(
  debts: readonly Debt[],
  today: string,
): OverduePayment[] {
  return debts
    .filter(
      (d) =>
        !d.settled &&
        d.side === 'againstYou' &&
        d.dueDate !== null &&
        d.dueDate <= today &&
        d.kind !== 'customerRefund',
    )
    .map((d) => ({
      scheduleId: `debt:${d.id}`,
      dueOn: d.dueDate!,
      amount: d.remaining,
      name: d.party,
      kind: 'debt' as const,
    }));
}
