/**
 * MICRO-R8 (30/12/2026) — أساس الأسئلة الـ84: الأنواع وأدوات القراءة
 * المشتركة بين بناة الأقسام (q84/a…k). كل رقم من محددات الشاشات نفسها
 * (periodFigures وfundBalance وdebtsSummary وorderStatusOf وoccurrencesOf):
 * مصدر واحد، لا حساب ثانٍ إلى جانب المؤشرات. كلام مايكرو فصحى بسيطة.
 */
import {
  FUNDS,
  PRODUCTS,
  REEF,
  SIM_TODAY,
  PREV_WEEK_END,
  PREV_WEEK_START,
  WEEK_END,
  WEEK_START,
  debtAgeWord,
  fundBalance,
  orderStatusOf,
  productUnitCost,
  totalBalance,
} from '../../data';
import type { Debt, Movement, Order } from '../../data';
import { EXPENSE_CATEGORIES } from '../../texts';
import { periodFigures, type FiguresInput, type PeriodFigures } from '../../indicators/figures';
import { periodRange, type PeriodRange } from '../../indicators/periods';
import { occurrencesOf, overdueDebtPayments, type PaymentOccurrence, type PaymentSchedule } from '../../state/paymentSchedule';
import { unresolvedAbsenceGap } from '../../state/review';
import type { AskInlinePart, SimStateLike } from '../types';

const w = (text: string): AskInlinePart => ({ t: 'word', text });
const a = (fils: number): AskInlinePart => ({ t: 'amount', fils });
const c = (n: number): AskInlinePart => ({ t: 'count', n });
/** كسر عشري مشتق من المبالغ («من كل 10 دنانير») — يُخفى معها. */
const d = (value: number): AskInlinePart => ({ t: 'decimal', value });

export type Shape84 = 'number' | 'numberDetail' | 'list' | 'compare' | 'time' | 'schedule' | 'text' | 'summary' | 'trial';

/** معنى المبلغ في صفوف الجواب (القرار 85): دخل لك، خارج منك، أو تحت الصفر. */
export type Dir84 = 'in' | 'out' | 'loss';

/** صف واحد في قائمة/جدول/مواعيد. */
export interface Row84 {
  id?: string;
  /** الاسم كما كتبه المستخدم. */
  label: string;
  /** سطر ثانوي: قيمة النهاية في الصف (الزبون، اليوم، العمر، «ما بقي»). */
  caption?: string;
  /** فلس، أو null حين لا يُعرف. */
  /** المبلغ (فلساً)؛ null = مفقود «—» (رصيد غير معروف)؛ بلا حقل = بلا خانة قيمة أصلاً. */
  amount?: number | null;
  /** قيمة نصية في عمود النهاية بدل المبلغ: وقت الطلب «9:00 ص» (من time12). */
  text?: string;
  /** معنى المبلغ في الصف — «لك» أخضر، وعليك بلون الخارج، والسالب أحمر وحده. */
  direction?: Dir84;
  /** الكمية التي لا تُقص مع الاسم («× 150»). */
  labelEnd?: string;
  /** المتأخر: نص قيمته بلون التنبيه. */
  late?: boolean;
  /** صف دفعة مستحقة: زر «دفعتها» في نهايته يفتح بطاقة المراجعة (قاعدة 1). */
  pay?: boolean;
  target?: string;
}

/** دفعة مفتوحة — من وحدة المواعيد نفسها أو من مستحق «عليك» المتأخر. */
export interface Due84 {
  dueOn: string;
  name: string;
  amount: number;
  /** معرّف دفعة الموعد، أو «debt:<id>» لخط الدين. */
  id: string;
}

/** أيقونة سطر الملخص — من مكتبة الأيقونات (Phosphor) بالاسم الدلالي.
 *  D2 (قرار المالك 31/12/2026، يعدّل القرار 85): السهم لمال تحرّك فعلاً،
 *  واليد لمال ما زال مستحقاً — `owed-in` (يد بسهم لأسفل) لـ«لك»،
 *  و`owed-out` (يد بسهم لأعلى) لـ«عليك»؛ و`debt` (تحصيل دين) صارت
 *  اليد بسهم لأسفل بدل يد العملات. */
export type Icon84 = 'wallet' | 'in' | 'out' | 'owed-in' | 'owed-out' | 'chart' | 'clock' | 'order' | 'debt' | 'product' | 'note' | 'tasks';

export interface Answer84 {
  n: number;
  shape: Shape84;
  sentence: AskInlinePart[];
  /** قاعدة 6: جملة المبالغ المخفية حين يختفي الرسم (504). */
  sentenceHidden?: AskInlinePart[];
  /** جملة ترتيب «الأكبر» حين تختلف عن جملة «الأقدم» (قاعدة 2: الجملة تتغير معه). */
  sentenceByOrder?: Partial<Record<'oldest' | 'largest', AskInlinePart[]>>;
  /** الرقم الكبير: مبلغ، أو كلمة (عدد/نعم-لا)، أو كسر عشري، أو null بلا رقم. */
  value: { fils: number } | { word: string } | { decimal: number } | null;
  /** سطر المصدر تحت الرقم («كيف حُسبت؟») — من أين جاء الرقم فعلاً (البيانات
   *  والفترة والعدد)، لا وصف للشكل (فحص المنسق 31/12). */
  source: string;
  list?: { rows: Row84[]; sort?: 'oldest' | 'largest'; first?: Row84; more?: { label: string; count: number } };
  compare?: {
    diff: number | null;
    /** a = هذا الشهر (الآن)، b = الشهر الماضي. */
    a: { label: string; amount: number };
    b: { label: string; amount: number };
    /** ما الذي غيّره؟ — كل نوع: زاد أو نزل (فلس بالموجب والسالب)، ومعناه. */
    changes?: { label: string; delta: number; direction: Dir84 }[];
  };
  time?: {
    bars: { label: string; shortLabel?: string; value: number; current?: boolean; loss?: boolean }[];
    /** السطر تحت الرسم («اضغط أي شهر لترى ربحه. هذا الشهر لم ينتهِ.»). */
    hint?: string;
    /** أعمدة أعداد لا مبالغ (أيام الأسبوع): لا تُكتب قيمها ولا تظهر في الشارة. */
    counts?: boolean;
  };
  schedule?: { groups: { label: string; late?: boolean; rows: Row84[] }[] };
  summary?: {
    /** الأول في بطاقة مع فعله (س81: «ادفع إيجار المحل»). */
    first?: { row: Row84; action?: { label: string; target: string } };
    lines: { label: string; caption?: string; amount: number | null; text?: string; direction?: Dir84; late?: boolean; icon: Icon84; target: string }[];
  };
  /** 703: أكثر من اسم — «أيهما تقصد؟» وأزرار الأسماء؛ كل زر سؤاله الكامل. */
  clarify?: { options: { label: string; caption?: string; question: string }[] };
  /** 405: زوجان فأكثر — عنوان ثم صندوقا الفترتين (بلا رقم كبير). */
  pairs?: { title: string; a: { label: string; amount: number }; b: { label: string; amount: number } }[];
  trial?: { kind: 'markup' | 'margin' };
  /** أقرب شيء يعرفه مايكرو حين لا يعرف الجواب — نص سؤال يُقترح. */
  nearest?: string;
  /** الفعل تحت الجواب — المالي منه لا يُنفَّذ إلا من بطاقة المراجعة (قاعدة 2). */
  action?: { label: string; target: string };
}

export interface Question84 {
  n: number;
  /** نص السؤال كما في QUESTIONS.md (المستخدم يكتبه بلهجته). */
  question: string;
  /** كل مفتاح يجب أن يكون في السؤال المطابَق. */
  keys: readonly string[];
  shape: Shape84;
  /** param: الاسم/المنتج/النوع الذي يسأل عنه السؤال ([اسم] أو [منتج]). */
  build: (s: SimStateLike, param?: string) => Answer84;
  /** سؤال متابعة بالفترة بعد هذا السؤال («وبالشهر الماضي؟»): الجواب نفسه على
   *  الفترة الجديدة. إن غاب فالسؤال لا فترة له ويُسأل «عن أي شيء؟». */
  followUp?: (s: SimStateLike, param: string | undefined, period: FollowPeriod) => Answer84;
}

export { w, a, c, d };

/* ── نوافذ الزمن من التاريخ المثبت نفسه ── */
export const DAY_MS = 86_400_000;
export const iso = (x: Date): string => x.toISOString().slice(0, 10);
export const addDays = (from: string, n: number): string => {
  const x = new Date(`${from}T00:00:00Z`);
  x.setUTCDate(x.getUTCDate() + n);
  return iso(x);
};
export const daysSince = (date: string): number =>
  Math.round((Date.parse(`${SIM_TODAY}T00:00:00Z`) - Date.parse(`${date}T00:00:00Z`)) / DAY_MS);
export const MONTH_START = `${SIM_TODAY.slice(0, 8)}01`;
const lastDayOf = (monthStart: string): string => {
  const x = new Date(`${monthStart}T00:00:00Z`);
  x.setUTCMonth(x.getUTCMonth() + 1);
  x.setUTCDate(0);
  return iso(x);
};
export const MONTH_END = lastDayOf(MONTH_START);
export const THIS_WEEK: PeriodRange = { start: WEEK_START, end: WEEK_END };
export const PREV_WEEK: PeriodRange = { start: PREV_WEEK_START, end: PREV_WEEK_END };
/** آخر 30 يوماً: من اليوم − 29 إلى اليوم. */
export const LAST30: PeriodRange = { start: addDays(SIM_TODAY, -29), end: SIM_TODAY };

const MONTHS_AR = ['كانون الثاني', 'شباط', 'آذار', 'نيسان', 'أيار', 'حزيران', 'تموز', 'آب', 'أيلول', 'تشرين الأول', 'تشرين الثاني', 'كانون الأول'];
export function monthLabel(isoDate: string): string {
  return MONTHS_AR[Number(isoDate.slice(5, 7)) - 1] ?? isoDate;
}
/** الشهر ذو الاسم المركّب في المحور القصير (501): تشرين الأول → «ت1»، كانون الثاني → «ك2»؛
 *  وما اسمه كلمة واحدة لا يُختصر (undefined). */
export function monthShort(isoDate: string): string | undefined {
  const parts = monthLabel(isoDate).split(' ');
  if (parts.length < 2) return undefined;
  return parts[0]!.slice(0, 1) + (/^الأ/.test(parts[1]!) ? '1' : '2');
}
/** السنة من تاريخ ISO. */
export const yearOf = (isoDate: string): string => isoDate.slice(0, 4);
/** تاريخ كما يُقرأ: 18/11/2026. */
export const dateText = (isoDate: string): string =>
  `${Number(isoDate.slice(8, 10))}/${Number(isoDate.slice(5, 7))}/${isoDate.slice(0, 4)}`;

/** موعد قريب من اليوم المثبت يُكتب كلمة: اليوم / غداً، وإلا dd/mm بلا صفر قائد. */
export function dayWord(date: string): string {
  if (date === SIM_TODAY) return 'اليوم';
  if (date === addDays(SIM_TODAY, 1)) return 'غداً';
  return `${Number(date.slice(8, 10))}/${Number(date.slice(5, 7))}`;
}

/** العمر بالأيام كما في صور المواعيد (601): «منذ 57 يوماً»، «منذ يومين». */
export function daysAgoWord(n: number): string {
  if (n === 1) return 'منذ يوم';
  if (n === 2) return 'منذ يومين';
  return `منذ ${n} ${n <= 10 ? 'أيام' : 'يوماً'}`;
}

const DAY_NAMES = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'] as const;
/** موعد قريب من اليوم المثبت كما في صور المواعيد (602): اليوم / غداً، ثم اسم
 *  اليوم في هذا الأسبوع، وإلا dd/mm بلا صفر قائد. */
export function dueWord(date: string): string {
  if (date === SIM_TODAY || date === addDays(SIM_TODAY, 1)) return dayWord(date);
  const offset = daysSince(date) * -1;
  if (offset > 1 && offset <= 6) return DAY_NAMES[new Date(`${date}T00:00:00Z`).getUTCDay()] ?? dayWord(date);
  return dayWord(date);
}

/** أول كلمة من اسم: الجملة تقول «ابدأ بخالد» (301) والصف يبقى «خالد الزعبي» كما كُتب. */
export const firstWordOf = (name: string): string => name.trim().split(/\s+/)[0] ?? name;

/** العمر كلمة «قبل …» — من كلمات عمر الدين نفسها (قبل يومين، قبل 9 أيام، قبل شهرين…). */
export function agoWord(date: string): string {
  return debtAgeWord(date).replace(/^منذ/, 'قبل');
}

/** تسمية نوع المصروف من قائمة واحدة (EXPENSE_CATEGORIES) + توصيل الطلب الداخلي. */
export const CATEGORY_LABEL: Readonly<Record<string, string>> = {
  ...Object.fromEntries(EXPENSE_CATEGORIES.map((e) => [e.value, e.label])),
  sale_delivery: 'توصيل الطلبات',
};

/* ── قراءة الحالة كما تقرأها الشاشات ── */
export interface View {
  movements: readonly Movement[];
  orders: readonly Order[];
  debts: readonly Debt[];
}
const asMovements = (rows: SimStateLike['movements']): readonly Movement[] =>
  rows as unknown as readonly Movement[];
const asOrders = (rows: SimStateLike['orders']): readonly Order[] => rows as unknown as readonly Order[];
const asDebts = (rows: SimStateLike['debts']): readonly Debt[] => rows as unknown as readonly Debt[];

/** ما تراه شاشات المشروع النشط (projectView): الريف الديمو ببياناته المجمدة. */
export function viewOf(s: SimStateLike): View {
  if (s.project === 'reef') {
    return { movements: REEF.movements, orders: asOrders(s.orders.filter((o) => o.project === 'reef')), debts: [] };
  }
  return {
    movements: asMovements(s.movements),
    orders: asOrders(s.orders.filter((o) => o.project === 'yasmine')),
    debts: asDebts(s.debts),
  };
}

export const statusOf = (o: { status: string; dueDate: string | null }): string =>
  orderStatusOf(o as unknown as Pick<Order, 'status' | 'dueDate'>, SIM_TODAY);

/** سياق الحساب: الشهران (نافذة لوحة المؤشرات نفسها، وقيمهما من periodFigures نفسها). */
export interface Ctx {
  v: View;
  month: PeriodRange;
  prev: PeriodRange;
  now: PeriodFigures;
  before: PeriodFigures;
  input: FiguresInput;
}
function prevMonthOf(start: string): PeriodRange {
  const x = new Date(`${start}T00:00:00Z`);
  x.setUTCDate(0);
  const end = iso(x);
  return { start: `${end.slice(0, 8)}01`, end };
}
export function ctx(s: SimStateLike): Ctx {
  const v = viewOf(s);
  const input: FiguresInput = { movements: v.movements, debts: v.debts, orders: v.orders, funds: FUNDS, today: SIM_TODAY };
  const first = v.movements[0]?.date ?? SIM_TODAY;
  const month = periodRange('month', SIM_TODAY, first);
  const prev = prevMonthOf(month.start);
  const opts = (r: PeriodRange) => ({
    unknownOpening: s.toggles?.unknownOpening ?? false,
    absenceGap: unresolvedAbsenceGap(input.movements, r, s.reviews?.lastClean ? (s.reviews?.lastDone ?? null) : null),
  });
  return {
    v,
    month,
    prev,
    now: periodFigures(input, month, opts(month)),
    before: periodFigures(input, prev, opts(prev)),
    input,
  };
}
/** قيمة فترة بعقد الشاشة نفسه (الافتتاحي غير المعروف والفجوات) — كالمؤشرات. */
export function figuresOf(x: Ctx, s: SimStateLike, r: PeriodRange): PeriodFigures {
  return periodFigures(x.input, r, {
    unknownOpening: s.toggles?.unknownOpening ?? false,
    absenceGap: unresolvedAbsenceGap(x.input.movements, r, s.reviews?.lastClean ? (s.reviews?.lastDone ?? null) : null),
  });
}
/** قيم فترة أخرى من الحساب نفسه (بلا عقد الفجوات — للشهور المكتملة). */
export const figuresIn = (x: Ctx, r: PeriodRange): PeriodFigures =>
  periodFigures(x.input, r, { unknownOpening: false, absenceGap: false });

export const saved = (v: View): Movement[] => v.movements.filter((m) => m.saved);
export const inRange = (date: string, r: PeriodRange): boolean => date >= r.start && date <= r.end;
export const sumOf = (rows: readonly Movement[]): number => rows.reduce((t, m) => t + m.amount, 0);
export const sumFils = (rows: readonly { amount: number }[]): number => rows.reduce((t, m) => t + m.amount, 0);
const isExpenseOp = (m: Movement): boolean => m.op === 'expense' || m.op === 'saleDeliveryCost';
const isSalesOp = (m: Movement): boolean => m.op === 'sale' || m.op === 'deliver' || m.op === 'priceCorrection';
export const expenseRowsOf = (v: View, r: PeriodRange): Movement[] =>
  saved(v).filter((m) => inRange(m.date, r) && m.type === 'out' && isExpenseOp(m));
export const salesRowsOf = (v: View, r: PeriodRange): Movement[] =>
  saved(v).filter((m) => inRange(m.date, r) && m.type === 'in' && isSalesOp(m));
export const openFor = (v: View): Debt[] =>
  v.debts.filter((x) => !x.settled && !x.voided && x.side === 'forYou' && x.remaining > 0);
export const openAgainst = (v: View): Debt[] =>
  v.debts.filter((x) => !x.settled && !x.voided && x.side === 'againstYou' && x.remaining > 0);
export const oldestFirst = <T extends { since: string }>(rows: readonly T[]): T[] =>
  [...rows].sort((x, y) => x.since.localeCompare(y.since));
export const largestFirst = <T extends { remaining: number }>(rows: readonly T[]): T[] =>
  [...rows].sort((x, y) => y.remaining - x.remaining);
export const balanceOf = (v: View): number => totalBalance(v.movements);
export const cashOf = (v: View): number => fundBalance(v.movements, 'cash');
export const accountOf = (v: View): number => fundBalance(v.movements, 'account');

/** مبيعات يومه الحية كما في بطل «مشروعي الآن»: حركات «بيع» وحدها. */
export const daySales = (v: View, day: string): number =>
  sumOf(saved(v).filter((m) => m.date === day && m.type === 'in' && m.op === 'sale'));
/** ربح يوم واحد من حركاته (مبيعات مسجّلة ناقص مصاريف مسجّلة). */
export function dayProfit(v: View, day: string): number {
  const rows = saved(v).filter((m) => m.date === day);
  return sumOf(rows.filter((m) => m.type === 'in' && isSalesOp(m))) - sumOf(rows.filter((m) => m.type === 'out' && isExpenseOp(m)));
}

/** كل دفعة مفتوحة — من وحدة المواعيد نفسها (occurrencesOf) + دفعات «عليك» المتأخرة. */
export function duePayments(s: SimStateLike, v: View): Due84[] {
  const schedules = (s.paymentSchedules ?? []) as unknown as readonly PaymentSchedule[];
  const stored = (s.paymentOccurrences ?? []) as unknown as readonly PaymentOccurrence[];
  const fromSchedules = schedules
    .filter((p) => p.stoppedOn === null)
    .flatMap((p) =>
      occurrencesOf(p, stored, SIM_TODAY)
        .filter((o) => o.state === 'open')
        .map((o) => ({ dueOn: o.dueOn, name: p.name, amount: o.amount, id: o.id })),
    );
  const fromDebts = overdueDebtPayments(v.debts, SIM_TODAY).map((o) => ({
    dueOn: o.dueOn,
    name: o.name,
    amount: o.amount,
    id: o.scheduleId,
  }));
  return [...fromSchedules, ...fromDebts].sort((x, y) => x.dueOn.localeCompare(y.dueOn));
}
/** الفترات التي يُفهم عليها سؤال المتابعة («وبالشهر الماضي؟»، «ومبارح؟»). */
export type FollowPeriod = 'thisMonth' | 'lastMonth' | 'thisWeek' | 'lastWeek' | 'today' | 'yesterday';

export const PERIOD_NAME: Readonly<Record<FollowPeriod, string>> = {
  thisMonth: 'هذا الشهر', lastMonth: 'الشهر الماضي', thisWeek: 'هذا الأسبوع', lastWeek: 'الأسبوع الماضي', today: 'اليوم', yesterday: 'مبارح',
};

/** نافذة الفترة من التاريخ المثبت نفسه. */
export function periodRange84(x: Ctx, p: FollowPeriod): PeriodRange {
  switch (p) {
    case 'thisMonth': return x.month;
    case 'lastMonth': return x.prev;
    case 'thisWeek': return THIS_WEEK;
    case 'lastWeek': return PREV_WEEK;
    case 'today': return { start: SIM_TODAY, end: SIM_TODAY };
    case 'yesterday': { const y = addDays(SIM_TODAY, -1); return { start: y, end: y }; }
  }
}

/** المصدر: الفترة كاسمها، والشهر باسمه («تشرين الأول»)، وهذا الشهر «حتى اليوم». */
export function rangeLabel84(x: Ctx, p: FollowPeriod): string {
  if (p === 'thisMonth') return `${monthLabel(x.month.start)} حتى اليوم`;
  if (p === 'lastMonth') return monthLabel(x.prev.start);
  if (p === 'thisWeek') return 'هذا الأسبوع حتى اليوم';
  return PERIOD_NAME[p];
}

/** صف دفعة مستحقة: المتأخرة عمرها «منذ N يوماً» (لا تاريخ 1/10)، والقادمة
 *  يومها كلمة (اليوم / غداً / الخميس). */
export const dueRow = (o: Due84): Row84 => {
  const late = o.dueOn < SIM_TODAY;
  // المتأخرة من شهر آخر: اسم الشهر ثم عمرها («تشرين الأول، منذ 57 يوماً» في 601)؛ ومن هذا
  // الشهر: العمر وحده («منذ 12 يوماً» في 200c) — واليوم في 601 المصمَّم كان كانون الأول.
  const age = daysAgoWord(daysSince(o.dueOn));
  const caption = late ? (o.dueOn.slice(0, 7) === SIM_TODAY.slice(0, 7) ? age : `${monthLabel(o.dueOn)}، ${age}`) : dueWord(o.dueOn);
  return { id: o.id, label: o.name, caption, amount: o.amount, target: o.id, late, pay: true };
};

export function byCategory(v: View, r: PeriodRange): Map<string, number> {
  const by = new Map<string, number>();
  for (const m of expenseRowsOf(v, r)) {
    const k = m.category ?? 'other';
    by.set(k, (by.get(k) ?? 0) + m.amount);
  }
  return by;
}
export const rankedCategories = (by: Map<string, number>): [string, number][] =>
  [...by].sort((x, y) => y[1] - x[1]);
export const labelOf = (k: string): string => CATEGORY_LABEL[k] ?? k;
export const categoryRows = (by: Map<string, number>): Row84[] =>
  rankedCategories(by).map(([k, amount]) => ({ label: labelOf(k), amount }));
export const ageOf = (x: { since: string }): string => debtAgeWord(x.since);
/** صفوف ديون «لك»: مبلغها بلون الدخل (أخضر) كما في 301. */
export const debtRows = (rows: readonly Debt[]): Row84[] =>
  rows.map((x) => ({ id: x.id, label: x.party, caption: ageOf(x), amount: x.remaining, target: x.id, direction: 'in' }));

/** صيغ العدد: كلمات للواحد والاثنين، والعدد في قناته. */
export function countParts(n: number, one: string, two: string, few: string, many: string): AskInlinePart[] {
  if (n === 1) return [w(one)];
  if (n === 2) return [w(two)];
  return [c(n), w(` ${n <= 10 ? few : many}`)];
}
export function countText(n: number, one: string, two: string, few: string, many: string): string {
  return n === 1 ? one : n === 2 ? two : `${n} ${n <= 10 ? few : many}`;
}
export const MOVES = ['حركة واحدة', 'حركتين', 'حركات', 'حركة'] as const;
export const TIMES = ['مرة واحدة', 'مرتين', 'مرات', 'مرة'] as const;
export const ITEMS = ['منتج واحد', 'منتجان', 'منتجات', 'منتجاً'] as const;
export const PEOPLE = ['شخص واحد', 'شخصان', 'أشخاص', 'شخصاً'] as const;
export const CLIENTS = ['زبون واحد', 'زبونان', 'زبائن', 'زبوناً'] as const;
export const PAYMENTS = ['دفعة واحدة', 'دفعتان', 'دفعات', 'دفعة'] as const;
export const THINGS = ['شيء واحد', 'شيئان', 'أشياء', 'شيئاً'] as const;
/** «طلب واحد / طلبان / 3 طلبات / 13 طلباً» — صيغ العدد من دالة العدد نفسها (countText):
 *  الجمع للعدد القليل (3–10)، والتمييز للكثير (11 فأكثر) بلا تنوين زائد. */
export const ORDERS = ['طلب واحد', 'طلبان', 'طلبات', 'طلباً'] as const;
export const ordersCount = (n: number): string => countText(n, ORDERS[0], ORDERS[1], ORDERS[2], ORDERS[3]);
export const ORDERS_COUNT = ordersCount;
/** العدد كأجزاء جملة: الرقم في قناته المستقلة ثم صيغته. */
export function ordersPart(n: number): AskInlinePart[] {
  return n === 1 ? [w(ORDERS[0])] : n === 2 ? [w(ORDERS[1])] : [c(n), w(` ${n <= 10 ? ORDERS[2] : ORDERS[3]}`)];
}
export const MOVES_COUNT = (n: number): string => countText(n, MOVES[0], MOVES[1], MOVES[2], MOVES[3]);
/** «دفعة واحدة / دفعتان / 3 دفعات / 13 دفعة» — صيغ العدد للدفعات. */
export const PAYMENTS_COUNT = (n: number): string => countText(n, PAYMENTS[0], PAYMENTS[1], PAYMENTS[2], PAYMENTS[3]);
export const PEOPLE_COUNT = (n: number): string => countText(n, PEOPLE[0], PEOPLE[1], PEOPLE[2], PEOPLE[3]);
export const ITEMS_COUNT = (n: number): string => countText(n, ITEMS[0], ITEMS[1], ITEMS[2], ITEMS[3]);
export const CLIENTS_COUNT = (n: number): string => countText(n, CLIENTS[0], CLIENTS[1], CLIENTS[2], CLIENTS[3]);

/** ربح كل شهر من أول حركة إلى اليوم — من حساب المؤشرات نفسه (أعمدة 12 شهراً). */
export function profitMonths(x: Ctx): { label: string; value: number; date: string }[] {
  const first = saved(x.v).find((m) => m.op !== 'opening')?.date ?? SIM_TODAY;
  const out: { label: string; value: number; date: string }[] = [];
  const cursor = new Date(`${first.slice(0, 8)}01T00:00:00Z`);
  const end = new Date(`${SIM_TODAY}T00:00:00Z`);
  while (cursor <= end) {
    const start = iso(cursor);
    const next = new Date(cursor);
    next.setUTCMonth(next.getUTCMonth() + 1);
    const range = { start, end: iso(new Date(next.getTime() - DAY_MS)) };
    out.push({ label: monthLabel(start), value: figuresIn(x, range).netProfit, date: start });
    cursor.setUTCMonth(cursor.getUTCMonth() + 1);
  }
  return out;
}

/** مبيعات المنتجات من بنود الطلبات: الكمية والإيراد والربح المتوقع. */
export interface SoldProduct {
  id: string;
  name: string;
  qty: number;
  revenue: number;
  profit: number | null;
  margin: number | null;
  last: string;
}
export function soldByProduct(v: View): SoldProduct[] {
  const acc = new Map<string, SoldProduct>();
  for (const o of v.orders) {
    if (o.status === 'cancelled') continue;
    for (const line of o.lines ?? []) {
      const p = PRODUCTS.find((x) => x.name === line.product);
      const cost = p === undefined ? null : productUnitCost(p);
      const price = line.price ?? p?.unitPrice ?? 0;
      const cur: SoldProduct = acc.get(line.product) ?? { id: p?.id ?? `line:${line.product}`, name: line.product, qty: 0, revenue: 0, profit: null, margin: null, last: '' };
      cur.qty += line.qty;
      cur.revenue += price * line.qty;
      if (cost !== null) cur.profit = (cur.profit ?? 0) + (price - cost) * line.qty;
      if (o.dueDate !== null && o.dueDate > cur.last) cur.last = o.dueDate;
      acc.set(line.product, cur);
    }
  }
  return [...acc.values()].map((p) => ({ ...p, margin: p.profit !== null && p.revenue > 0 ? p.profit / p.revenue : null }));
}

export function partyTotals(rows: readonly { party: string; amount: number }[]): { party: string; amount: number; count: number }[] {
  const by = new Map<string, { party: string; amount: number; count: number }>();
  for (const r of rows) {
    const cur = by.get(r.party) ?? { party: r.party, amount: 0, count: 0 };
    cur.amount += r.amount;
    cur.count += 1;
    by.set(r.party, cur);
  }
  return [...by.values()].sort((x, y) => y.amount - x.amount);
}

/** المنتج الذي يسأل عنه السؤال: بالاسم المكتوب، وإلا أول منتج حي. */
export function productNamed(param?: string, withComponents = false) {
  const live = PRODUCTS.filter((p) => !p.archived);
  const pool = withComponents ? live.filter((p) => p.components.length > 0) : live;
  return (param !== undefined && param !== '' ? live.find((p) => p.name.includes(param)) : undefined) ?? pool[0];
}

/** آخر مطابقة: تاريخها (reviews.lastDone) وحركات الفرق غير المفسَّر التي كانت فيها. */
export function lastReconcile(s: SimStateLike, v: View): { done: string | null; diff: number; short: boolean } {
  const done = s.reviews?.lastDone ?? null;
  const moves = saved(v).filter((m) => m.op === 'reconcile' && m.unexplained === true && done !== null && m.date === done);
  const signed = sumOf(moves.filter((m) => m.type === 'in')) - sumOf(moves.filter((m) => m.type === 'out'));
  return { done, diff: Math.abs(signed), short: signed < 0 };
}
