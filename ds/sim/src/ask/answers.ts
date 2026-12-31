/**
 * The answer builders — every number comes from the LIVE state through the
 * SAME data selectors the screens read (data/index.ts: fundBalance,
 * totalBalance, debtsSummary, incomeBetween, outBetween, orderStatusOf) —
 * one source, no second arithmetic. The parts mirror the Ask component
 * vocabulary; dinar amounts ride amount parts so hidden amounts (23.22)
 * can blank every number inside answers.
 * DIAGNOSIS 219 (الشكل النهائي): عدّ المواعيد/الأطراف/الحركات/المهام
 * يركب قناة عدّ مستقلة (t:'count') كما المبالغ — لا رقم فوق كلمة
 * في أي جزء نصي، والعدد ليس مبلغًا فلا يُخفى مع «إخفاء المبالغ».
 *
 * صدق الأرقام (أمر المالك 27/12/2026 — الجزء 1): البيانات صارت Zman
 * Greens وفي اليوم 13 طلباً، و«اسأل» يقول الرقم الذي تعرضه الشاشة
 * نفسه. كل جواب يُبنى من محددات البيانات ذاتها التي ترسم الشاشات:
 * - الرصيد والصندوقان: totalBalance/fundBalance (مشروعي الآن «معك
 *   الآن» وبطاقة المالية وشبكة الصناديق).
 * - مبيعات اليوم: حركات «بيع» اليوم المسجّلة (بطل «مبيعات اليوم»).
 * - الدخل والخرج هذا الأسبوع: incomeBetween/outBetween على نافذة
 *   الأسبوع WEEK_START..WEEK_END (نافذة رسم الأسبوع في المالية
 *   وبطاقة الميزان).
 * - لك وعليك: debtsSummary (مجموعتا «لك» و«عليك» في المالية).
 * - طلبات اليوم: orderStatusOf==='scheduled' && dueDate===SIM_TODAY
 *   (قسم «اليوم» في مشروعي الآن — لا كل الطلبات: المكتمل لا يظهر).
 * - المتأخر: مستحقات forYou المتأخرة وحدها (شارة «متأخر واحد» على
 *   بطاقة «لك» وقسم يحتاجك)، والطلبات المتأخرة بعدها (المتأخرة).
 * والمشروع كما تراه الشاشات (projectView): الريف الديمو ببياناته
 * المجمدة وحده، والأساسي بحالته الحية.
 * لا رقم احتياطي مخترع: المفقود «—»، والنسبة تسقط مع إخفاء المبالغ
 * كما تسقط في الشاشة (لا يُعرف هامش الربح).
 */
import { dateDisplay, time12 } from '../format';
import {
  FUNDS,
  PRODUCTS,
  REEF,
  SIM_TODAY,
  WEEK_END,
  WEEK_START,
  PREV_WEEK_END,
  PREV_WEEK_START,
  debtAgeWord,
  debtsSummary,
  fundBalance,
  incomeBetween,
  orderStatusOf,
  outBetween,
  productUnitCost,
  totalBalance,
} from '../data';
import type { Debt, Movement, Order } from '../data';
import { occurrencesOf, overdueDebtPayments } from '../state/paymentSchedule';
import { moneyText } from '../screens/parts';
import { profitCause } from './q84/b-profit';
import { dayWord } from './q84/shared';
import { periodFigures, type FiguresInput } from '../indicators/figures';
import { periodRange } from '../indicators/periods';
import { unresolvedAbsenceGap } from '../state/review';
import type { AskCell, AskInlinePart, AskPart, AskQuestionRow, SimStateLike } from './types';
import { TOPICS_84, displayTextOf, questionsOfTopic, topicOf } from './questionsCatalog';
import { QUESTIONS_84 } from './questions84';

const w = (text: string): AskInlinePart => ({ t: 'word', text });
const a = (fils: number): AskInlinePart => ({ t: 'amount', fils });
const p = (signed: number): AskInlinePart => ({ t: 'pct', signed });
/* DIAGNOSIS 219: قناة العدّ — الرقم في جزئه المستقل كما المبلغ، لا فوق كلمة. */
const c = (n: number): AskInlinePart => ({ t: 'count', n });

const cell = (text: string): AskCell => ({ text });
const cellAmount = (fils: number): AskCell => ({ amount: fils });

/** Weekday names for the daily income table (Sunday-first, weekStart = 0). */
const DAY_NAMES = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];

/** dd/mm كما في سطر المصدر (R-21 عرض التواريخ أرقامًا بلا صفر قائد). */
function dmy(iso: string): string {
  return `${Number(iso.slice(8, 10))}/${Number(iso.slice(5, 7))}`;
}

/** غدا اليوم المثبت (نافذة «مبيعات اليوم» تقارن بأمس كما في البطل). */
function yesterdayIso(today: string): string {
  const d = new Date(`${today}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() - 1);
  return d.toISOString().slice(0, 10);
}

/** مانج لحركة المال: حركة واحدة/حركتين/N حركات/N حركة — لسطر المصدر. */
function movementsWord(n: number): string {
  if (n === 0) return 'لا حركات';
  if (n === 1) return 'حركة واحدة';
  if (n === 2) return 'حركتين';
  if (n <= 10) return `${n} حركات`;
  return `${n} حركة`;
}

/** الحركات في الحالة ببنيتها الضيقة — المحددات في data تقرأ الحقول
 *  نفسها التي يعلنها SimStateLike (saved/type/date/amount/fund/from/to)
 *  فالجسر آمن: المصدر واحد، لا حساب ثانٍ إلى جانب الشاشات. */
const asMovements = (rows: SimStateLike['movements']): readonly Movement[] =>
  rows as unknown as readonly Movement[];

/** حالة الطلب كما تحسبها الشاشات من الخمس (§4.1 — «متأخر» مشتق لا مخزّن). */
const statusOf = (o: { status: string; dueDate: string | null }): string =>
  orderStatusOf(o as unknown as Pick<Order, 'status' | 'dueDate'>, SIM_TODAY);

/** ما تراه شاشات المشروع النشط (projectView في parts.tsx): الريف الديمو
 *  الثابت ببياناته المجمدة وحده (لا ديون له)، والأساسي بحالته الحية —
 *  فجواب «اسأل» في كل مشروع يقول ما تقوله شاشاته فيه. */
function viewOf(s: SimStateLike): {
  movements: readonly Movement[];
  orders: SimStateLike['orders'];
  debts: SimStateLike['debts'];
} {
  if (s.project === 'reef') {
    return {
      movements: REEF.movements,
      orders: s.orders.filter((o) => o.project === 'reef'),
      debts: [],
    };
  }
  return {
    movements: asMovements(s.movements),
    orders: s.orders.filter((o) => o.project === 'yasmine'),
    debts: s.debts,
  };
}

/** مبيعات اليوم الحية كما في بطل «مشروعي الآن» (MAIN-SCREENS 2.3):
 *  حركات «بيع» المسجّلة اليوم وحدها — الدفعات المقدمة والتحصيلات
 *  والتسليمات ليست مبيعات اليوم. */
function daySalesOf(movements: readonly Movement[], iso: string): number {
  return movements
    .filter((m) => m.saved && m.date === iso && m.type === 'in' && m.op === 'sale')
    .reduce((t, m) => t + m.amount, 0);
}

/** Party-count grammar (DIAGNOSIS 219 — القناة المستقلة): زبون واحد /
 *  زبونين / ثلاثة زبائن — والعدد الأكبر في جزء عدّ مستقل، لا رقم
 *  فوق كلمة (23.22: المبالغ في أجزاء المبلغ وحدها، والعدد ليس
 *  مبلغًا فلا يُخفى). */
function partiesInline(n: number): AskInlinePart[] {
  if (n === 1) return [w('زبون واحد')];
  if (n === 2) return [w('زبونين')];
  if (n === 3) return [w('ثلاثة زبائن')];
  return [c(n), w(' زبائن')];
}

/** عدّ أطراف «عليك» — ليست كلها موردين فكلمة «طرف» أصدق: طرف واحد /
 *  طرفين / N أطراف، والعدد في قناته المستقلة. */
function againstPartiesInline(n: number): AskInlinePart[] {
  if (n === 1) return [w('طرف واحد')];
  if (n === 2) return [w('طرفين')];
  return [c(n), w(' أطراف')];
}

/** Open «لك» debts, oldest overdue first. */
function openForYou(debts: SimStateLike['debts']) {
  return debts.filter((d) => !d.settled && d.side === 'forYou');
}

/** The order's status word — مانج's five (§4.1) حرفيًا. */
const STATUS_WORDS: Record<string, string> = {
  scheduled: 'قادم',
  overdue: 'متأخر',
  deliveredUnpaid: 'بانتظار الدفع',
  completed: 'مكتمل',
  cancelled: 'ملغى',
};

/** Arabic count sentence for «طلب» (DIAGNOSIS 219 — القناة المستقلة):
 *  كلمات شاشة «الطلبات» نفسها (arabicCount/ORDERS_NOUN — طلب/طلبان/
 *  طلبات/طلبًا) فالجواب والشاشة يقولان العدد والكلمة ذاتهما، والعدد
 *  في جزء عدّ مستقل لا رقم فوق كلمة. */
function ordersParts(n: number): AskInlinePart[] {
  if (n === 0) return [w('لا طلبات اليوم.')];
  if (n === 1) return [w('عندك طلب واحد اليوم.')];
  if (n === 2) return [w('عندك طلبان اليوم.')];
  if (n <= 10) return [w('عندك '), c(n), w(' طلبات اليوم.')];
  return [w('عندك '), c(n), w(' طلبًا اليوم.')];
}

/** Arabic count sentence for «مهمة جارية» (DIAGNOSIS 219 — القناة
 *  المستقلة نفسها): 0/1/2 كلمات، و3+ العد في جزئه. */
function missionsParts(n: number): AskInlinePart[] {
  if (n === 0) return [w('لا مهام جارية.')];
  if (n === 1) return [w('عندك مهمة جارية.')];
  if (n === 2) return [w('عندك مهمتان جاريتان.')];
  return [w('عندك '), c(n), w(' مهام جارية.')];
}

/** كلمة «متأخر» كما في شارة بطاقة «لك» في مشروعي الآن (pluralAr بنفس
 *  الكلمات) — والعدد الأكبر في قناته المستقلة. */
function overdueReceivablesParts(n: number, total: number, firstParty: string | null): AskInlinePart[] {
  if (n === 0) return [w('لا متأخر لك.')];
  if (n === 1) return [w('مبلغ متأخر واحد: '), a(total), firstParty ? w(` د عند ${firstParty}.`) : w(' د.')];
  if (n === 2) return [w('متأخران: '), a(total), w(' د.')];
  return [w('متأخرة: '), a(total), w(' د عند '), ...partiesInline(n), w('.')];
}

/** صفوف جدول المستحقات — عمر الدين («منذ 20 يوماً») لا تاريخ الاستحقاق
 *  (بند 3): الجدول يقول كم للدين من عمره، والاستحقاق المفقود لا يُخترع. */
function debtRowsOf(open: readonly { party: string; remaining: number; dueDate: string | null; since: string }[]) {
  return open.map((d) => [
    cell(d.party),
    cellAmount(d.remaining),
    cell(debtAgeWord(d.since)),
  ] as const);
}

/* ── بند 5 (أمر المالك 30/12/2026): الأشكال الناقصة — أدوات مشتركة ── */

/** أسماء الأشهر الأردنية كما في شاشات المحاكاة (V03 — «ربح تشرين الأول»). */
const MONTHS_AR = [
  'كانون الثاني', 'شباط', 'آذار', 'نيسان', 'أيار', 'حزيران',
  'تموز', 'آب', 'أيلول', 'تشرين الأول', 'تشرين الثاني', 'كانون الأول',
];

/** اسم الشهر من ISO (أوله): «2026-11-01» → «تشرين الثاني». */
function monthLabel(iso: string): string {
  return MONTHS_AR[Number(iso.slice(5, 7)) - 1] ?? iso;
}

/** الشهر الذي قبل تاريخ ISO — نطاقه (أوله إلى آخره). */
function monthBefore(monthStart: string): { start: string; end: string } {
  const d = new Date(`${monthStart}T00:00:00Z`);
  d.setUTCDate(0); // آخر يوم الشهر السابق
  const end = d.toISOString().slice(0, 10);
  const e = new Date(`${end}T00:00:00Z`);
  e.setUTCDate(1);
  return { start: e.toISOString().slice(0, 10), end };
}

/** جسر FiguresInput من الحالة (كأسلوب asMovements — الحالة الحقيقية تحمل
 *  الحقول كاملة والمحددات تقرأها — حساب واحد لا ثانٍ مع المؤشرات). */
function figuresInputOf(s: SimStateLike, v: ReturnType<typeof viewOf>): FiguresInput {
  void s;
  return {
    movements: asMovements(v.movements),
    debts: v.debts as unknown as readonly Debt[],
    orders: v.orders as unknown as readonly Order[],
    funds: FUNDS,
    today: SIM_TODAY,
  };
}

export const QUESTIONS: readonly AskQuestionRow[] = [
  // س1 — كم دخل هذا الأسبوع؟
  {
    role: 'owner',
    question: 'كم دخل هذا الأسبوع؟',
    keys: ['دخل', 'اسبوع'],
    build: (s) => {
      const v = viewOf(s);
      const week = incomeBetween(v.movements, WEEK_START, WEEK_END);
      const prev = incomeBetween(v.movements, PREV_WEEK_START, PREV_WEEK_END);
      const hidden = s.amountsHidden === true;
      /* نافذة الأسبوع كما ترسمها الشاشات: WEEK_START..WEEK_END (الأحد
       * إلى السبت) — لا نافذة يدوية إلى جانبها. */
      const inline: AskInlinePart[] = (() => {
        const head = [w('دخل هذا الأسبوع '), a(week.total), w(' د')] as AskInlinePart[];
        if (prev.total === 0) {
          return [...head, week.total === 0 ? w('. لا دخْل في الأسبوعين.') : w('. ولا دخْل في الأسبوع الماضي.')];
        }
        const diff = Math.round(((week.total - prev.total) / prev.total) * 100);
        const dir = diff > 0 ? 'أعلى بـ' : diff < 0 ? 'أقل بـ' : 'مثل';
        /* إخفاء المبالغ يُسقط النسبة كما تُسقطها الشاشة (لا يُعرف هامش
         * الربح) — الكلمة وحدها تبقى. */
        if (hidden || diff === 0) {
          const wordOnly = diff > 0 ? '، أعلى من الأسبوع الماضي.' : diff < 0 ? '، أقل من الأسبوع الماضي.' : '، مثل الأسبوع الماضي.';
          return [...head, w(wordOnly)];
        }
        return [...head, w(`، ${dir} `), p(Math.abs(diff)), w('% من الأسبوع الماضي.')];
      })();
      const days = [0, 1, 2, 3, 4, 5, 6].map((i) => {
        const d = new Date(`${WEEK_START}T00:00:00Z`);
        d.setUTCDate(d.getUTCDate() + i);
        const iso = d.toISOString().slice(0, 10);
        const total = v.movements
          .filter((m) => m.saved && m.type === 'in' && m.date === iso)
          .reduce((t, m) => t + m.amount, 0);
        return [cell(DAY_NAMES[i]!), cellAmount(total)] as const;
      });
      return [
        { kind: 'answer', inline },
        { kind: 'computed', fils: week.total, source: `${movementsWord(week.count)} «داخل» من ${dmy(WEEK_START)} إلى ${dmy(WEEK_END)}` },
        { kind: 'table', headers: ['اليوم', 'الداخل'], rows: days },
      ];
    },
  },
  // س2 — كم في الصناديق الآن؟
  {
    role: 'owner',
    question: 'كم في الصناديق الآن؟',
    keys: ['صناديق'],
    build: (s) => {
      const v = viewOf(s);
      // قرار المالك 24/12/2026: صندوقان فقط — الكاش والحساب (§5.2.2).
      const total = totalBalance(v.movements);
      const negativeFund = FUNDS
        .filter((id) => fundBalance(v.movements, id.id) < 0)
        .map((id) => id.name);
      const funds = FUNDS.map((id) => [
        cell(id.name),
        cellAmount(fundBalance(v.movements, id.id)),
      ] as const);
      return [
        {
          kind: 'answer',
          inline: negativeFund.length
            ? [w('في الصناديق '), a(total), w(` د. ${negativeFund.join(' و')} رصيده سالب.`)]
            : [w('في الصناديق '), a(total), w(' د.')],
        },
        { kind: 'computed', fils: total, source: 'الصناديق' },
        { kind: 'table', headers: ['الصندوق', 'الرصيد'], rows: funds },
      ];
    },
  },
  // س3 — مين عليه مستحق لي؟
  {
    role: 'owner',
    question: 'مين عليه دين لي؟',
    keys: ['دين', 'لي'],
    build: (s) => {
      const v = viewOf(s);
      const open = openForYou(v.debts);
      const overdue = open.filter((d) => d.overdue);
      // المجموع من محدد الشاشة نفسه (debtsSummary) لا حساب ثانٍ.
      const total = debtsSummary(v.debts).forYou;
      const inline: AskInlinePart[] =
        open.length === 0
          ? [w('لا مستحقات لك عند أحد.')]
          : [
              w('المستحقات لك '),
              a(total),
              w(' د عند '),
              ...partiesInline(open.length),
              ...overdue.slice(0, 1).flatMap((d) => [w(` مستحق ${d.party} متأخر.`)]),
            ];
      const rows = debtRowsOf(open);
      const parts: AskPart[] = [
        { kind: 'answer', inline },
        { kind: 'table', headers: ['الطرف', 'المتبقي', 'منذ'], rows },
      ];
      if (open.length > 0) {
        const nav = overdue[0] ?? open[0]!;
        parts.push({ kind: 'nav', label: `مستحق ${nav.party}`, target: nav.id });
      }
      return parts;
    },
  },
  // س4 — شو عندي اليوم؟
  {
    role: 'owner',
    question: 'شو عندي اليوم؟',
    keys: ['عندي', 'اليوم'],
    build: (s, nowMinutes) => {
      const v = viewOf(s);
      /* عدّ القسم نفسه الذي ترسمه «مشروعي الآن»: المجدولة المستحقة
       * اليوم وحدها (orderStatusOf + dueDate) — لا كل الطلبات، فما
       * سُلّم أو أُلغي لا يظهر في «اليوم» ولا يُعدّه الجواب. */
      const today = v.orders.filter((o) => statusOf(o) === 'scheduled' && o.dueDate === SIM_TODAY);
      const sorted = [...today].sort((x, y) => (x.time ?? '').localeCompare(y.time ?? ''));
      const inline: AskInlinePart[] = ordersParts(sorted.length);
      const rows = sorted.map((o) => [
        cell(time12(o.time) ?? '—'),
        cell(o.customer),
        cell(o.content),
      ] as const);
      const parts: AskPart[] = [
        { kind: 'answer', inline },
        { kind: 'table', headers: ['الوقت', 'الزبون', 'الطلب'], rows },
      ];
      /* الوقت الكامل وحده يرشّح الموعد التالي: ناقص الوقت (خانته في
       * الجدول «—») أو ناقص دقائقه لا يُخمّن رقمه — بلا احتياطي مخترع. */
      const next = sorted.find((o) => {
        const mm = /^(\d{1,2}):(\d{2})$/.exec(o.time ?? '');
        return mm !== null && Number(mm[1]) * 60 + Number(mm[2]) >= nowMinutes;
      });
      if (next) {
        parts.push({ kind: 'nav', label: `طلب ${next.id}`, target: next.id });
      }
      return parts;
    },
  },
  // س5 — وين طلب 1175؟
  {
    role: 'owner',
    question: 'وين طلب 1175؟',
    keys: ['1175'],
    build: (s) => {
      const v = viewOf(s);
      const o = v.orders.find((x) => x.id === '1175');
      if (!o) return [{ kind: 'limit', text: 'لا أعرف جواب هذا السؤال في هذه النسخة.' } as AskPart];
      const when = o.time ? `اليوم ${time12(o.time)}` : o.dueDate ? dateDisplay(o.dueDate)! : 'بلا موعد';
      return [
        { kind: 'answer', inline: [w(`طلب 1175 ${STATUS_WORDS[statusOf(o)] ?? o.status}، وتسليمه ${when}.`)] },
        { kind: 'nav', label: 'طلب 1175', target: '1175' },
      ];
    },
  },
  // س6 — سجّل مصروف 7 دنانير طباعة من الدرج
  {
    role: 'owner',
    question: 'سجّل مصروف 7 دنانير طباعة من الدرج',
    keys: ['سجل', 'مصروف'],
    build: () => [
      { kind: 'answer', inline: [w('هذه مسودة. راجعها واحفظها.')] },
      { kind: 'draft', type: 'out', amount: 7_000, fund: 'الكاش', party: null, note: 'طباعة ملصق أسعار' },
    ],
  },
  // س7 — سجّل بيع 25 دينار لرنا العبادي
  {
    role: 'owner',
    question: 'سجّل بيع 25 دينار لرنا العبادي',
    keys: ['سجل', 'بيع'],
    build: () => [
      { kind: 'answer', inline: [w('هذه مسودة. اختر الصندوق ثم احفظ.')] },
      { kind: 'draft', type: 'in', amount: 25_000, fund: null, party: 'رنا العبادي', note: '' },
    ],
  },
  // س8 — مين أكثر عميل دفع هالشهر؟
  {
    role: 'owner',
    question: 'مين أكثر زبون دفع هالشهر؟',
    keys: ['اكثر', 'زبون'],
    build: (s) => {
      const v = viewOf(s);
      /* الشهر = شهر اليوم المثبت من البيانات (SIM_TODAY) — لا سلسلة
       * مكتوبة بيد تهرم مع البيانات. */
      const month = SIM_TODAY.slice(0, 7);
      const map = new Map<string, { total: number; ids: string[] }>();
      for (const m of v.movements) {
        if (!m.saved || m.type !== 'in' || !m.party) continue;
        if (!m.date.startsWith(month)) continue;
        const entry = map.get(m.party) ?? { total: 0, ids: [] };
        entry.total += m.amount;
        entry.ids.push(m.id);
        map.set(m.party, entry);
      }
      const ranked = [...map.entries()]
        .map(([party, val]) => ({ party, total: val.total, ids: [...val.ids] }))
        .sort((x, y) => y.total - x.total);
      if (ranked.length === 0) {
        return [{ kind: 'answer', inline: [w('لا حركات داخل هذا الشهر.')] }];
      }
      const top = ranked[0]!;
      const rows = ranked
        .slice(0, 3)
        .map((r) => [cell(r.party), cellAmount(r.total)] as const);
      return [
        {
          kind: 'answer',
          inline: [w(`${top.party}: `), a(top.total), w(' د من '), c(top.ids.length), w(' حركات.')],
        },
        { kind: 'computed', fils: top.total, source: top.ids.join('، ') },
        { kind: 'table', headers: ['الزبون', 'المدفوع'], rows },
      ];
    },
  },
  // س11 — كم رصيدي الآن؟ (أمر المالك 27/12: الرصيد من الشاشة نفسها)
  {
    role: 'owner',
    question: 'كم رصيدي الآن؟',
    keys: ['رصيد'],
    build: (s) => {
      const v = viewOf(s);
      /* «معك الآن» في مشروعي الآن: totalBalance، وعدد الصناديق من
       * FUNDS نفسها بكلماتها (في صندوقين). */
      const total = totalBalance(v.movements);
      const fundsWord = FUNDS.length === 1
        ? 'في صندوق واحد'
        : FUNDS.length === 2
          ? 'في صندوقين'
          : `في ${FUNDS.length} صناديق`;
      return [
        { kind: 'answer', inline: [w('رصيدك '), a(total), w(` د ${fundsWord}.`)] },
        { kind: 'computed', fils: total, source: FUNDS.map((f) => f.name).join(' و') },
      ];
    },
  },
  // س12 — كم مبيعات اليوم؟ (بطل «مبيعات اليوم» نفسه)
  {
    role: 'owner',
    question: 'كم مبيعات اليوم؟',
    /* بند 4 (أمر المالك 30/12/2026): اليوم مع «مبيعات» يكفي لجواب
     * اليوم — و«مبيعات» وحدها (بلا اليوم) فترة مجهولة فيسأل
     * «هل تقصد؟» لا يجيب سؤال غير سؤاله. */
    keys: ['مبيعات', 'اليوم'],
    build: (s) => {
      const v = viewOf(s);
      const today = daySalesOf(v.movements, SIM_TODAY);
      const yesterday = daySalesOf(v.movements, yesterdayIso(SIM_TODAY));
      const salesMovements = v.movements.filter(
        (m) => m.saved && m.date === SIM_TODAY && m.type === 'in' && m.op === 'sale',
      );
      const diff = today - yesterday;
      const up = diff >= 0;
      /* البطل يقول: «أعلى من أمس» بلا نسبة حين الإخفاء أو حين لا دخْل
       * لأمس (لا قسمة على صفر ولا نسبة مخترعة). والنسبة حين تظهر
       * تركب قناتها المستقلة (219) لا رقم فوق كلمة. */
      const tail: AskInlinePart[] =
        diff === 0
          ? [w('، مثل أمس.')]
          : s.amountsHidden === true || yesterday === 0
            ? [w(up ? '، أعلى من أمس.' : '، أدنى من أمس.')]
            : [w('، '), p(Math.round((Math.abs(diff) / yesterday) * 100)), w(up ? '% أعلى من أمس.' : '% أدنى من أمس.')];
      return [
        { kind: 'answer', inline: [w('مبيعات اليوم '), a(today), w(' د'), ...tail] },
        { kind: 'computed', fils: today, source: `${movementsWord(salesMovements.length)} «بيع» اليوم` },
      ];
    },
  },
  // س13 — كم خرج هذا الأسبوع؟ (بطاقة «هذا الأسبوع»: الخرج والصافي)
  {
    role: 'owner',
    question: 'كم خرج هذا الأسبوع؟',
    keys: ['خرج', 'اسبوع'],
    build: (s) => {
      const v = viewOf(s);
      const out = outBetween(v.movements, WEEK_START, WEEK_END);
      const income = incomeBetween(v.movements, WEEK_START, WEEK_END);
      /* صافي الأسبوع كما في بطاقة الميزان: دخل − خرج، والموجب «زاد».
       * الصافي signed: moneyText يعرض السالب، والشطر موجب الكلمة. */
      const net = income.total - out.total;
      const netWords = net > 0 ? 'زاد معك' : net < 0 ? 'نقص معك' : 'لا زاد ولا نقص';
      const inline: AskInlinePart[] = [
        w('خرج هذا الأسبوع '),
        a(out.total),
        w(` د، وصافي أسبوعك `),
        a(net),
        w(` د — ${netWords}.`),
      ];
      return [
        { kind: 'answer', inline },
        { kind: 'computed', fils: out.total, source: `${movementsWord(out.count)} «صادر» من ${dmy(WEEK_START)} إلى ${dmy(WEEK_END)}` },
      ];
    },
  },
  // س14 — كم ديوني؟ (مجموعة «عليك» في المالية)
  {
    role: 'owner',
    question: 'كم ديوني؟',
    keys: ['ديوني'],
    build: (s) => {
      const v = viewOf(s);
      const open = v.debts.filter((d) => !d.settled && d.side === 'againstYou');
      const total = debtsSummary(v.debts).againstYou;
      const inline: AskInlinePart[] =
        open.length === 0
          ? [w('لا التزامات عليك.')]
          : [w('عليك '), a(total), w(' د ل'), ...againstPartiesInline(open.length), w('.')];
      const rows = debtRowsOf(open);
      const parts: AskPart[] = [
        { kind: 'answer', inline },
      ];
      if (open.length > 0) {
        parts.push({ kind: 'table', headers: ['الطرف', 'المتبقي', 'منذ'], rows });
        parts.push({ kind: 'nav', label: `التزام ${open[0]!.party}`, target: open[0]!.id });
      }
      return parts;
    },
  },
  // س15 — شو المتأخر؟ (شارة «متأخر» على بطاقة «لك» وقسم «المتأخرة»)
  {
    role: 'owner',
    question: 'شو المتأخر؟',
    keys: ['متأخر'],
    build: (s) => {
      const v = viewOf(s);
      /* المتأخر كما تعده الشاشات: مستحقات «لك» المتأخرة (شارة بطاقة
       * «لك» وقسم يحتاجك) ثم الطلبات المتأخرة (قسم «المتأخرة»). */
      const overdue = v.debts.filter((d) => !d.settled && d.side === 'forYou' && d.overdue);
      const overdueOrders = v.orders.filter((o) => statusOf(o) === 'overdue');
      const total = overdue.reduce((t, d) => t + d.remaining, 0);
      const first = overdue[0]?.party ?? null;
      let inline: AskInlinePart[] = overdueReceivablesParts(overdue.length, total, first);
      if (overdueOrders.length > 0) {
        const ordersWords = overdueOrders.length === 1
          ? [w(' وعندك طلب متأخر واحد.')]
          : overdueOrders.length === 2
            ? [w(' وعندك طلبان متأخران.')]
            : [w(' وعندك '), c(overdueOrders.length), w(' طلبات متأخرة.')];
        inline = [...inline, ...ordersWords];
      }
      const parts: AskPart[] = [{ kind: 'answer', inline }];
      if (overdue.length > 0) {
        parts.push({ kind: 'table', headers: ['الطرف', 'المتبقي', 'الاستحقاق'], rows: debtRowsOf(overdue) });
        parts.push({ kind: 'nav', label: `مستحق ${overdue[0]!.party}`, target: overdue[0]!.id });
      }
      return parts;
    },
  },
  // بند 5 — مقارنة: «ليش ربحي نزل أو زاد؟» (هذا الشهر مقابل الذي قبله،
  // من periodFigures نفسها — الجملة تقول الاتجاه ونسبته ومعنى الفرق)
  {
    role: 'owner',
    question: 'ليش ربحي نزل أو زاد؟',
    keys: ['ليش', 'ربح'],
    build: (s) => {
      const v = viewOf(s);
      const input = figuresInputOf(s, v);
      const first = v.movements[0]?.date ?? SIM_TODAY;
      const thisRange = periodRange('month', SIM_TODAY, first);
      const prevRange = monthBefore(thisRange.start);
      const now = periodFigures(input, thisRange, { unknownOpening: s.toggles?.unknownOpening ?? false });
      const before = periodFigures(input, prevRange, { unknownOpening: s.toggles?.unknownOpening ?? false });
      const diff = now.netProfit - before.netProfit;
      /* الجملة تقول معنى الفرق لا تعيد الرقمين فقط: نزل/زاد بنسبته
       * وسببه الفرق بين صافي المبيعات والمصاريف. */
      const hidden = s.amountsHidden === true;
      const inline: AskInlinePart[] =
        before.netProfit === 0
          ? [w('ربح الشهر الماضي كان صفراً — لا مقارنة، وربح هذا الشهر '), a(now.netProfit), w(' د.')]
          : diff === 0
            ? [w('ربحك كما كان: '), a(now.netProfit), w(' د، مثل الشهر الماضي.')]
            : [
                w(`ربحك ${diff > 0 ? 'زاد' : 'نزل'} هذا الشهر: `),
                a(now.netProfit),
                w(' د مقابل '),
                a(before.netProfit),
                w(` د في ${monthLabel(prevRange.start)}`),
                /* النسبة تسقط بالإخفاء كما في س1/س12 (لا يُعرف هامش الفرق) */
                ...(hidden
                  ? []
                  : [
                      w(' — '),
                      p(Math.round((Math.abs(diff) / before.netProfit) * 100)),
                      w(diff > 0 ? '% زيادة' : '% نقص'),
                    ]),
                /* MICRO-R8 (صحة الأجوبة): السبب محسوب من تغيّر صافي المبيعات
                   والمصاريف الفعلي بين الشهرين — لا ذيل ثابت. */
                w(`، ${profitCause(now.netSales - before.netSales, now.expenses - before.expenses, diff > 0)}.`),
              ];
      return [
        { kind: 'answer', inline },
        {
          kind: 'computed',
          fils: Math.abs(diff),
          source: hidden
            ? `صافي المبيعات ناقص المصاريف في ${monthLabel(thisRange.start)} و${monthLabel(prevRange.start)} — المؤشرات نفسها`
            : `${monthLabel(thisRange.start)}: صافي مبيعات ${moneyText(now.netSales)} − مصاريف ${moneyText(now.expenses)} · ${monthLabel(prevRange.start)}: ${moneyText(before.netSales)} − ${moneyText(before.expenses)}`,
        },
      ];
    },
  },
  // بند 5 — زمن: «شو أحسن شهر ربحت فيه؟» (أشهر الحركات كلها بحساب المؤشرات)
  {
    role: 'owner',
    question: 'شو أحسن شهر ربحت فيه؟',
    keys: ['احسن', 'شهر'],
    build: (s) => {
      const v = viewOf(s);
      const input = figuresInputOf(s, v);
      const first = v.movements[0]?.date ?? SIM_TODAY;
      if (!first || first > SIM_TODAY) {
        return [{ kind: 'answer', inline: [w('لا أشهر وراءك بعد — لا أحسن شهر.')] }];
      }
      const best: { label: string; start: string; profit: number } | null = (() => {
        let bestOne: { label: string; start: string; profit: number } | null = null;
        const cursor = new Date(`${first.slice(0, 8)}01T00:00:00Z`);
        const end = new Date(`${SIM_TODAY}T00:00:00Z`);
        while (cursor <= end) {
          const start = cursor.toISOString().slice(0, 10);
          const next = new Date(cursor);
          next.setUTCMonth(next.getUTCMonth() + 1);
          const range = { start, end: new Date(next.getTime() - 86_400_000).toISOString().slice(0, 10) };
          const profit = periodFigures(input, range, { unknownOpening: s.toggles?.unknownOpening ?? false }).netProfit;
          if (profit > 0 && (bestOne === null || profit > bestOne.profit)) {
            bestOne = { label: monthLabel(start), start, profit };
          }
          cursor.setUTCMonth(cursor.getUTCMonth() + 1);
        }
        return bestOne;
      })();
      if (best === null) {
        return [{ kind: 'answer', inline: [w('ما ربحت في شهر بعد — الأفضل «—».')] }];
      }
      return [
        { kind: 'answer', inline: [w(`أحسن شهر ربحت فيه: ${best.label} — `), a(best.profit), w(' د.')] },
        { kind: 'computed', fils: best.profit, source: `صافي ربح ${best.label} (${best.start.slice(0, 7)}) من حساب المؤشرات نفسه` },
      ];
    },
  },
  // بند 5 — تجربة «تجربة، لا تُحفظ»: «بكم أبيع عشان أربح 30%؟»
  // (سعر 30% ربحاً من السعر: التكلفة ÷ 0.7 — بمنتجاتها الحقيقية،
  // والمعروفة التكلفة «—» بلا رقم مخترع؛ لا شيء يُخزن)
  {
    role: 'owner',
    question: 'بكم أبيع عشان أربح 30%؟',
    keys: ['بيع', 'اربح'],
    build: () => {
      const margin = 0.3;
      const rows = PRODUCTS.filter((p) => !p.archived).map((p) => {
        const cost = productUnitCost(p);
        return [
          cell(p.name),
          cost !== null ? cellAmount(Math.round(cost / (1 - margin))) : cell('—'),
        ] as const;
      });
      const known = PRODUCTS.filter((p) => {
        const cost = productUnitCost(p);
        return !p.archived && cost !== null && cost > 0;
      });
      const first = known[0];
      const firstCost = first ? productUnitCost(first) : null;
      return [
        {
          kind: 'answer',
          inline:
            first && firstCost !== null
              ? [w(`لتكسب 30% من سعر ما تبيع: بيع «${first.name}» بـ`), a(Math.round(firstCost / (1 - margin))), w(' د (تكلفة الوحدة على مكوناتها). تجربة، لا تُحفظ.')]
              : [w('تكلفة منتجاتك غير معروفة — لا تجربة سعر. تجربة، لا تُحفظ.')],
        },
        { kind: 'table', headers: ['المنتج', 'بيع بـ'], rows },
      ];
    },
  },
  // س9 — كم ربحت هالشهر؟ (بند 3: من حساب الربح المعروض في المؤشرات)
  {
    role: 'owner',
    question: 'كم ربحت هالشهر؟',
    keys: ['ربح'],
    build: (s) => {
      const v = viewOf(s);
      /* الجواب من حساب المؤشرات نفسه (periodFigures بفترة الشهر
       * الحالي — نافذتها من أول الشهر إلى اليوم) لا حساب ثانٍ إلى
       * جانبه. الجسر كأسلوب asMovements: الحالة الحقيقية تحمل الحقول
       * كاملة والمحددات تقرأها. */
      const input: FiguresInput = {
        movements: asMovements(v.movements),
        debts: v.debts as unknown as readonly Debt[],
        orders: v.orders as unknown as readonly Order[],
        funds: FUNDS,
        today: SIM_TODAY,
      };
      const first = v.movements[0]?.date ?? SIM_TODAY;
      const range = periodRange('month', SIM_TODAY, first);
      const resolvedUntil = s.reviews?.lastClean ? s.reviews.lastDone : null;
      const f = periodFigures(input, range, {
        unknownOpening: s.toggles?.unknownOpening ?? false,
        absenceGap: unresolvedAbsenceGap(input.movements, range, resolvedUntil),
      });
      /* الجملة تقول معنى الرقم لا تعيده: الربح = صافي المبيعات ناقص
       * المصاريف (وبالمبلغ المخفي تفرغ القنوات وتبقى الكلمات). */
      const inline: AskInlinePart[] = [
        w('ربح هذا الشهر '),
        a(f.netProfit),
        w(' د — صافي المبيعات '),
        a(f.netSales),
        w(' ناقص مصاريف '),
        a(f.expenses),
        w('.'),
      ];
      return [
        { kind: 'answer', inline },
        {
          kind: 'computed',
          fils: f.netProfit,
          source: s.amountsHidden === true
            ? `صافي المبيعات ناقص المصاريف · المؤشرات نفسها (${dmy(range.start)} إلى ${dmy(range.end)})`
            : `صافي المبيعات ${moneyText(f.netSales)} − مصاريف ${moneyText(f.expenses)} · المؤشرات نفسها (${dmy(range.start)} إلى ${dmy(range.end)})`,
        },
      ];
    },
  },
  // س10 — شو مهامي اليوم؟ (السائق)
  {
    role: 'driver',
    question: 'شو مهامي اليوم؟',
    keys: ['مهام'],
    build: (s) => {
      const mine = s.deliveries.filter((d) => d.driver === 'عمر الزعبي' && d.status === 'inProgress');
      const inline: AskInlinePart[] = missionsParts(mine.length);
      const parts: AskPart[] = [{ kind: 'answer', inline }];
      if (mine[0]) {
        parts.push({ kind: 'nav', label: `توصيل ${mine[0].id}`, target: mine[0].id });
      }
      return parts;
    },
  },

  /* ── بند 5 (أمر المالك 30/12/2026): الأشكال الناقصة — كل شكل بسؤال
   *  حقيقي من بيانات المشروع، بمكونات المكتبة الموجودة وحدها (جملة
   *  AskAnswer/نتيجة AskComputedResult/جدول AskTable/صف فتح AskNavResult)،
   *  وبلا أفعال تابعة (دعوة لا صفر) — الملخص وحده أسطره تفتح شاشاتها. ── */

  // بند 5 — نص: «وين صار طلب رنا؟» (حالة طلبها الأقرب موعداً بكلامه)
  {
    role: 'owner',
    question: 'وين صار طلب رنا؟',
    keys: ['طلب', 'رنا'],
    build: (s) => {
      const v = viewOf(s);
      const hers = v.orders.filter((o) => o.customer.includes('رنا'));
      if (hers.length === 0) {
        return [{ kind: 'answer', inline: [w('لا طلب لرنا عندك — بيانات ناقصة لا تخميناً.')] }];
      }
      /* أقرب مجدول بموعده (بيانات ناقصة: بلا موعد — «بانتظار موعده»)،
       * وحالة الطلب بكلمات الشاشات الخمس نفسها. */
      const scheduled = hers
        .filter((o) => statusOf(o) === 'scheduled' && o.dueDate)
        .sort((a, b) => (a.dueDate ?? '').localeCompare(b.dueDate ?? ''));
      const o = scheduled[0] ?? hers[0]!;
      const when = o.dueDate
        ? `${dateDisplay(o.dueDate)}${o.time ? ` الساعة ${time12(o.time)}` : ''}`
        : 'بانتظار موعده';
      return [
        {
          kind: 'answer',
          inline: [w(`طلب رنا العبادي «${o.content}» ${STATUS_WORDS[statusOf(o)] ?? ''} — ${when}.`)],
        },
      ];
    },
  },
  // بند 5 — رقم: «كم معدل الطلب عندي؟» (من الطلبات المسعّرة نفسها)
  {
    role: 'owner',
    question: 'كم معدل الطلب عندي؟',
    keys: ['معدل'],
    build: (s) => {
      const v = viewOf(s);
      const priced = v.orders.filter((o) => typeof o.price === 'number' && o.price! > 0);
      if (priced.length === 0) {
        return [{ kind: 'answer', inline: [w('لا طلبات مسعّرة عندك — لا معدل يُحسب.')] }];
      }
      const avg = Math.round(priced.reduce((t, o) => t + o.price!, 0) / priced.length);
      return [
        { kind: 'answer', inline: [w('معدل طلبك '), a(avg), w(' د تقريباً.')] },
        {
          kind: 'computed',
          fils: avg,
          source: `${priced.length} طلبات مسعّرة — المجموع على عددها`,
        },
      ];
    },
  },
  // بند 5 — رقم وتفصيل: «كم معي الآن؟» (الرقم وتحته صناديقه)
  {
    role: 'owner',
    question: 'كم معي الآن؟',
    keys: ['معي', 'الان'],
    build: (s) => {
      const v = viewOf(s);
      const total = totalBalance(v.movements);
      const funds = FUNDS.map((f) => [
        cell(f.name),
        cellAmount(fundBalance(v.movements, f.id)),
      ] as const);
      return [
        { kind: 'answer', inline: [w('الرصيد المتاح '), a(total), w(' د.')] },
        { kind: 'computed', fils: total, source: 'الكاش والحساب معاً كما في المالية' },
        { kind: 'table', headers: ['الصندوق', 'الرصيد'], rows: funds },
      ];
    },
  },
  // بند 5 — قائمة: «مين أحصّل منه أول؟» (المستحقات المفتوحة، الأقدم أولاً)
  {
    role: 'owner',
    question: 'مين أحصّل منه أول؟',
    keys: ['احصل', 'اول'],
    build: (s) => {
      const v = viewOf(s);
      const open = openForYou(v.debts).slice().sort((a, b) => a.since.localeCompare(b.since));
      if (open.length === 0) {
        return [{ kind: 'answer', inline: [w('لا مستحقات مفتوحة — لا أحد تُحصّل منه.')] }];
      }
      return [
        {
          kind: 'answer',
          inline: [w(`أول من تحصّل منه: ${open[0]!.party} — `), a(open[0]!.remaining), w(' د. الأقدم ديناً أولاً.')],
        },
        { kind: 'table', headers: ['الطرف', 'المتبقي', 'منذ'], rows: debtRowsOf(open) },
      ];
    },
  },
  // بند 5 — مواعيد: «شو لازم أدفع هالأسبوع؟» (مواعيد الدفع المفتوحة
  // ما يستحق هذا الأسبوع وما فات موعده — من وحدة المواعيد نفسها)
  {
    role: 'owner',
    question: 'شو لازم أدفع هالأسبوع؟',
    keys: ['ادفع', 'اسبوع'],
    build: (s) => {
      const v = viewOf(s);
      const active = (s.paymentSchedules ?? []).filter((p) => p.stoppedOn === null);
      const fromSchedules = active.flatMap((p) =>
        occurrencesOf(p as never, (s.paymentOccurrences ?? []) as never, SIM_TODAY).map((o) => ({
          dueOn: o.dueOn,
          name: p.name,
          amount: o.amount,
          state: o.state,
        })),
      );
      const fromDebts = overdueDebtPayments(v.debts as unknown as readonly Debt[], SIM_TODAY).map((o) => ({
        dueOn: o.dueOn,
        name: o.name,
        amount: o.amount,
        state: 'open' as const,
      }));
      const open = [...fromSchedules, ...fromDebts].filter((o) => o.state === 'open');
      const due = open
        .filter((o) => (o.dueOn >= SIM_TODAY && o.dueOn <= WEEK_END) || o.dueOn < SIM_TODAY)
        .sort((a, b) => a.dueOn.localeCompare(b.dueOn));
      if (due.length === 0) {
        return [{ kind: 'answer', inline: [w('لا دفعات مستحقة هذا الأسبوع.')] }];
      }
      const overdue = due.filter((o) => o.dueOn < SIM_TODAY);
      /* MICRO-R8 (صحة الأجوبة): الموعد القريب يُكتب «اليوم»/«غداً» لا
         تاريخاً كاملاً، والجملة تقول من تبدأ به بلا مبلغ (المبالغ في
         الجدول وحدها، بقناتها المستقلة) وكلام مايكرو فصحى. */
      const rows = due.map((o) => [cell(dayWord(o.dueOn)), cell(o.name), cellAmount(o.amount)] as const);
      const first = overdue[0] ?? due[0];
      const inline: AskInlinePart[] =
        overdue.length > 0 && first !== undefined
          ? [w(`ابدأ بـ ${first.name}، فموعدها فات.`)]
          : first === undefined
            ? [w('لا دفعات مستحقة هذا الأسبوع.')]
            : [w(`أقربها ${first.name}، وموعدها ${dayWord(first.dueOn)}.`)];
      return [
        { kind: 'answer', inline },
        { kind: 'table', headers: ['الموعد', 'الاسم', 'المبلغ'], rows },
      ];
    },
  },
  // بند 5 — ملخص: «كيف وضعي المالي؟» (خمسة أسطر، كل يفتح شاشته —
  // دعوة لا فعل: النقل وحده، لا زر يخزن ولا عملية)
  {
    role: 'owner',
    question: 'كيف وضعي المالي؟',
    keys: ['وضع', 'المالي'],
    build: (s) => {
      const v = viewOf(s);
      const total = totalBalance(v.movements);
      const input = figuresInputOf(s, v);
      const first = v.movements[0]?.date ?? SIM_TODAY;
      const month = periodRange('month', SIM_TODAY, first);
      const profit = periodFigures(input, month, { unknownOpening: s.toggles?.unknownOpening ?? false }).netProfit;
      const forYou = debtsSummary(v.debts).forYou;
      const againstYou = debtsSummary(v.debts).againstYou;
      const todaySales = daySalesOf(v.movements, SIM_TODAY);
      /* الإخفاء يفرغ المبالغ من الأسطر (لا رقم خام في نص) — الدعوة تبقى */
      const word = (n: number) => (s.amountsHidden === true ? '' : `${moneyText(n)} د`);
      const parties = openForYou(v.debts).length;
      return [
        { kind: 'answer', inline: [w('وضعك المالي بخمس نقاط:')] },
        { kind: 'nav', label: `الرصيد المتاح ${word(total)}`.trim(), target: 'screen:finance' },
        { kind: 'nav', label: `ربح هذا الشهر ${word(profit)}`.trim(), target: 'screen:indicators' },
        { kind: 'nav', label: `لك ${word(forYou)} عند ${parties === 0 ? 'لا أحد' : `${parties} ${parties === 1 ? 'طرف' : parties === 2 ? 'طرفين' : 'أطراف'}`}`.trim(), target: 'screen:moneyReview' },
        { kind: 'nav', label: `عليك ${word(againstYou)}`.trim(), target: 'screen:finance' },
        { kind: 'nav', label: `مبيعات اليوم ${word(todaySales)}`.trim(), target: 'screen:today' },
      ];
    },
  },
];

/** The driver's finance scope (§5.3): these keys → خارج صلاحياتك.
 * ومع الأسئلة المالية الجديدة (أمر المالك 27/12): رصيد ومبيعات وخرج
 * وديوني ومتأخر — أرقام المالك كلها خارج صلاحياته. */
/** أسئلة الدور المعروضة (المحرك و«كل الأسئلة» معاً): أسئلته وس9
 *  (ربح) لكل دور غير السائق (ماله خارج الصلاحيات). */
export function availableQuestions(role: string): AskQuestionRow[] {
  const own = QUESTIONS.filter((q) => q.role === role);
  if (role === 'driver' || own.some((q) => q.keys.length === 1 && q.keys[0] === 'ربح')) return own;
  return [...own, QUESTIONS.find((q) => q.role === 'owner' && q.keys.length === 1 && q.keys[0] === 'ربح')!];
}

export const DRIVER_FINANCE_KEYS: readonly string[] = [
  'دخل',
  'صناديق',
  'دين',
  'ربح',
  'مصروف',
  'بيع',
  'رصيد',
  'مبيعات',
  'خرج',
  'ديوني',
  'متأخر',
];

/* ── بند 6 (أمر المالك 30/12/2026): «كل الأسئلة» — المجموعات بحسب
 *  الموضوع، وسؤالان مرتبطان بعد كل جواب، وبداية 4-6 بحسب حالة
 *  المشروع. الأسئلة المعروضة هي التي لها أجوبة صحيحة في المحاكاة
 *  (محرك SA4 نفسه — availableQuestions). ── */

/** موضوعات أسئلة الدور القديمة (كم دخل هذا الأسبوع…) — سؤالان مرتبطان بعدها من موضوعها القديم. */
export const LEGACY_TOPICS: ReadonlyArray<{ topic: string; questions: readonly string[] }> = [
  { topic: 'اليوم والطلبات', questions: ['شو عندي اليوم؟', 'وين صار طلب رنا؟'] },
  { topic: 'الدخل والمبيعات', questions: ['كم دخل هذا الأسبوع؟', 'كم مبيعات اليوم؟', 'كم خرج هذا الأسبوع؟', 'كم معدل الطلب عندي؟'] },
  { topic: 'الصناديق والرصيد', questions: ['كم في الصناديق الآن؟', 'كم رصيدي الآن؟', 'كم معي الآن؟'] },
  { topic: 'الديون والتحصيل', questions: ['مين عليه دين لي؟', 'كم ديوني؟', 'شو المتأخر؟', 'مين أحصّل منه أول؟'] },
  { topic: 'الربح', questions: ['كم ربحت هالشهر؟', 'ليش ربحي نزل أو زاد؟', 'شو أحسن شهر ربحت فيه؟'] },
  { topic: 'مواعيد الدفع', questions: ['شو لازم أدفع هالأسبوع؟'] },
  { topic: 'وضعك المالي', questions: ['كيف وضعي المالي؟', 'بكم أبيع عشان أربح 30%؟'] },
  { topic: 'مهام السائق', questions: ['شو مهامي اليوم؟'] },
];

/** MICRO-R8 (البند 3): الموضوعات الأحد عشر — أسئلة الـ84 بترتيبها (الأسئلة
 *  نفسها من ملف الـ84)؛ وأسئلة الدور القديمة تبقى لأسئلة الدور. */
export const QUESTION_TOPICS: ReadonlyArray<{ topic: string; questions: readonly string[] }> = [
  ...TOPICS_84.map((t) => ({ topic: t.topic, questions: questionsOfTopic(t).map((q) => q.question) })),
  ...LEGACY_TOPICS,
];

export function relatedQuestionsOf(question: string, role: string): string[] {
  /* MICRO-R8 (البند 3): سؤالان مرتبطان بعد كل جواب من موضوع سؤاله نفسه. */
  if (role === 'owner') {
    const asked84 = QUESTIONS_84.find((q) => q.question === question || displayTextOf(q) === question);
    if (asked84 !== undefined) {
      const topic = topicOf(asked84.n);
      if (topic !== undefined) {
        return questionsOfTopic(topic)
          .filter((q) => q.n !== asked84.n)
          .slice(0, 2)
          .map((q) => displayTextOf(q));
      }
    }
  }
  const available = new Set(availableQuestions(role as never).map((q) => q.question));
  const group = QUESTION_TOPICS.find((g) => g.questions.includes(question));
  if (group) {
    const related = group.questions.filter((q) => q !== question && available.has(q)).slice(0, 2);
    if (related.length > 0) return related;
  }
  return availableQuestions(role as never)
    .map((q) => q.question)
    .filter((q) => q !== question)
    .slice(0, 2);
}

/** بند 6: بداية 4-6 بحسب حالة المشروع — المتأخر أولاً إن كان، وطلبات
 *  اليوم إن كان لها، ثم الدخل والصناديق والربح والمواعيد، وتكملة من
 *  أسئلة الدور حتى أربعة. */
export function startQuestionsFor(s: SimStateLike, role: string): string[] {
  if (role === 'guest') return []; // P15/35: الزائر بلا «اسأل» ولا اقتراحات
  const available = availableQuestions(role as never).map((q) => q.question);
  const inRole = (q: string) => available.includes(q);
  const out: string[] = [];
  const push = (q: string) => {
    if (inRole(q) && !out.includes(q) && out.length < 6) out.push(q);
  };
  const overdue = s.debts.some((d) => !d.settled && d.side === 'forYou' && d.overdue && d.remaining > 0);
  if (overdue) {
    push('مين عليه دين لي؟');
    push('شو المتأخر؟');
    push('مين أحصّل منه أول؟');
  }
  const todayOrders = s.orders.some((o) => o.dueDate === SIM_TODAY && (o as { status?: string }).status !== 'completed');
  if (todayOrders || out.length === 0) push('شو عندي اليوم؟');
  const against = s.debts.some((d) => !d.settled && d.side === 'againstYou' && d.remaining > 0);
  if (against) push('كم ديوني؟');
  push('كم دخل هذا الأسبوع؟');
  push('كم في الصناديق الآن؟');
  push('كم ربحت هالشهر؟');
  for (const q of available) {
    if (out.length >= 4) break;
    push(q);
  }
  return out.slice(0, 6);
}
