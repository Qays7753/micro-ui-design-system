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
  totalBalance,
} from '../data';
import type { Debt, Movement, Order } from '../data';
import { moneyText } from '../screens/parts';
import { periodFigures, type FiguresInput } from '../indicators/figures';
import { periodRange } from '../indicators/periods';
import { unresolvedAbsenceGap } from '../state/review';
import type { AskCell, AskInlinePart, AskPart, AskQuestionRow, SimStateLike } from './types';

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
  if (n === 1) return [w('متأخر واحد: '), a(total), firstParty ? w(` د عند ${firstParty}.`) : w(' د.')];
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
        { kind: 'computed', fils: out.total, source: `${movementsWord(out.count)} «خارج» من ${dmy(WEEK_START)} إلى ${dmy(WEEK_END)}` },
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
          source: `صافي المبيعات ${moneyText(f.netSales)} − مصاريف ${moneyText(f.expenses)} · المؤشرات نفسها (${dmy(range.start)} إلى ${dmy(range.end)})`,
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
];

/** The driver's finance scope (§5.3): these keys → خارج صلاحياتك.
 * ومع الأسئلة المالية الجديدة (أمر المالك 27/12): رصيد ومبيعات وخرج
 * وديوني ومتأخر — أرقام المالك كلها خارج صلاحياته. */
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
