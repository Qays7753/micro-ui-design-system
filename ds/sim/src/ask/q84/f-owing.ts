/**
 * MICRO-R8 — و. اللي علي (45–51): مواعيد الدفع من وحدة المواعيد نفسها
 * (occurrencesOf) ودفعات «عليك» المتأخرة؛ الموعد القريب يُكتب «اليوم»/
 * «غداً»؛ و«دفعتها» تفتح بطاقة المراجعة لا تنفّذ (قاعدة 2).
 */
import { SIM_TODAY, WEEK_END, debtsSummary } from '../../data';
import type { Question84 } from './shared';
import {
  MONTH_END,
  MOVES_COUNT,
  PAYMENTS_COUNT,
  PEOPLE_COUNT,
  ageOf,
  balanceOf,
  c,
  ctx,
  dayWord,
  debtRows,
  duePayments,
  dueRow,
  firstWordOf,
  inRange,
  largestFirst,
  openAgainst,
  saved,
  sumFils,
  sumOf,
  viewOf,
  w,
} from './shared';

/** «ابدأ بالكهرباء» — أول كلمة من اسم الدفعة، بأل التعريف إن لم تكن فيه. */
const withArticle = (name: string): string => {
  const word = firstWordOf(name);
  return /^ال/.test(word) ? word : `ال${word}`;
};

const scheduleOf = (s: Parameters<Question84['build']>[0]) =>
  (s.paymentSchedules ?? []).filter((p) => p.stoppedOn === null && p.repeat === 'monthly');

export const F_OWING: Question84[] = [
  {
    n: 45, question: 'كم علي؟ ولمين؟', keys: ['علي', 'ولمين'], shape: 'numberDetail',
    build: (s) => {
      const v = viewOf(s);
      const open = largestFirst(openAgainst(v));
      return {
        n: 45, shape: 'numberDetail',
        sentence: [
          ...(open.length === 0 ? [w('لا شيء عليك لأحد.')] : open.length === 1 ? [w('لجهة واحدة.')] : open.length === 2 ? [w('لجهتين.')] : [c(open.length), w(' جهات.')]),
          ...(open[0] === undefined ? [] : [w(` أكبرها ${open[0].party}.`)]),
        ],
        value: { fils: debtsSummary(v.debts).againstYou }, source: `الديون المفتوحة التي عليك (${PEOPLE_COUNT(open.length)})`,
        list: { rows: open.map((d) => ({ id: d.id, label: d.party, caption: ageOf(d), amount: d.remaining, target: d.id, direction: 'out' as const })) },
        action: open[0] === undefined ? undefined : { label: 'سدّد', target: `pay:${open[0].id}` },
      };
    },
  },
  {
    n: 46, question: 'شو لازم أدفع هالأسبوع؟', keys: ['لازم', 'ادفع'], shape: 'schedule',
    build: (s) => {
      const v = viewOf(s);
      const due = duePayments(s, v).filter((o) => o.dueOn <= WEEK_END);
      const late = due.filter((o) => o.dueOn < SIM_TODAY);
      const week = due.filter((o) => o.dueOn >= SIM_TODAY);
      const first = late[0] ?? week[0];
      return {
        n: 46, shape: 'schedule',
        sentence:
          late.length > 0 ? [w(`ابدأ ب${withArticle(late[0]!.name)}، فموعدها فات.`)]
            : first === undefined ? [w('لا دفعات مستحقة هذا الأسبوع.')]
              : [w(`أقربها ${first.name}، وموعدها ${dayWord(first.dueOn)}.`)],
        // 602: المجموع رقماً كبيراً مع عدد الدفعات
        value: due.length === 0 ? null : { fils: sumFils(due) }, source: PAYMENTS_COUNT(due.length),
        schedule: {
          groups: [
            ...(late.length > 0 ? [{ label: 'فات موعدها', late: true, rows: late.map(dueRow) }] : []),
            ...(week.length > 0 ? [{ label: 'هذا الأسبوع', rows: week.map(dueRow) }] : []),
          ],
        },
      };
    },
  },
  {
    n: 47, question: 'في دفعة فات موعدها؟', keys: ['فات', 'موعدها'], shape: 'schedule',
    build: (s) => {
      const late = duePayments(s, viewOf(s)).filter((o) => o.dueOn < SIM_TODAY);
      return {
        n: 47, shape: 'schedule',
        sentence:
          late.length === 0 ? [w('لا دفعة متأخرة.')]
            : late.length === 1 ? [w('دفعة واحدة متأخرة.')]
              : late.length === 2 ? [w('دفعتان متأخرتان.')]
                : [c(late.length), w(' دفعات متأخرة.')],
        // 601: المجموع رقماً كبيراً مع عدد الدفعات، و«دفعتها» عند كل دفعة
        value: late.length === 0 ? null : { fils: sumFils(late) }, source: PAYMENTS_COUNT(late.length),
        schedule: { groups: [{ label: 'فات موعدها', late: true, rows: late.map(dueRow) }] },
      };
    },
  },
  {
    n: 48, question: 'معي أغطي دفعات هالشهر؟', keys: ['اغطي', 'دفعات'], shape: 'numberDetail',
    build: (s) => {
      const v = viewOf(s);
      const total = balanceOf(v);
      const due = duePayments(s, v).filter((o) => o.dueOn <= MONTH_END);
      const left = total - sumFils(due);
      return {
        n: 48, shape: 'numberDetail',
        sentence: left >= 0 ? [w('نعم، ويبقى معك هذا.')] : [w('لا. ينقصك هذا.')],
        value: { fils: Math.abs(left) }, source: 'رصيدك ناقص دفعات هذا الشهر',
        list: { rows: [{ label: 'الرصيد المتاح', amount: total }, ...due.map((o) => ({ ...dueRow(o), amount: o.amount, direction: 'out' as const, pay: false }))] },
        action: { label: 'افتح مواعيد الدفع', target: 'screen:moneyReview' },
      };
    },
  },
  {
    n: 49, question: 'شو دفعاتي الثابتة كل شهر؟', keys: ['الثابتة'], shape: 'schedule',
    build: (s) => {
      const monthly = scheduleOf(s);
      const open = (s.paymentOccurrences ?? []).filter((o) => o.state === 'open');
      const rows = monthly.map((p) => {
        const next = open.filter((o) => o.scheduleId === p.id).map((o) => o.dueOn).sort()[0] ?? p.firstDueOn;
        return { id: p.id, label: p.name, caption: dayWord(next), amount: open.find((o) => o.scheduleId === p.id)?.amount ?? p.amount, target: p.id };
      });
      return {
        n: 49, shape: 'schedule',
        sentence: monthly.length === 0 ? [w('لا دفعات ثابتة عندك.')] : [c(monthly.length), w(' دفعات كل شهر.')],
        value: null, source: `${PAYMENTS_COUNT(monthly.length)} كل شهر`,
        schedule: { groups: [{ label: 'كل شهر', rows }] },
      };
    },
  },
  {
    n: 50, question: 'كم سددت هالشهر؟', keys: ['سددت', 'هالشهر'], shape: 'number',
    build: (s) => {
      const x = ctx(s);
      const rows = saved(x.v).filter((m) => inRange(m.date, x.month) && m.op === 'pay' && m.type === 'out');
      const total = sumOf(rows);
      return {
        n: 50, shape: 'number',
        sentence: total === 0 ? [w('لم تسدد شيئاً هذا الشهر.')] : [w('سددت هذا هذا الشهر.')],
        value: total === 0 ? null : { fils: total }, source: `من ${MOVES_COUNT(rows.length)}`,
      };
    },
  },
  {
    n: 51, question: 'في زبون لازم أرجّعله فلوس؟', keys: ['ارجعله', 'فلوس'], shape: 'list',
    build: (s) => {
      const credits = viewOf(s).debts.filter((d) => !d.settled && d.voided !== true && d.kind === 'customerRefund' && d.remaining > 0);
      return {
        n: 51, shape: 'list',
        sentence:
          credits.length === 0 ? [w('لا أحد.')]
            : credits.length === 1 ? [w('زبون واحد.')]
              : credits.length === 2 ? [w('زبونان.')]
                : [c(credits.length), w(' زبائن.')],
        value: null, source: 'أرصدة للزبائن لم تُرجع بعد',
        list: { rows: debtRows(credits) },
        action: credits[0] === undefined ? undefined : { label: 'رجّع المبلغ', target: credits[0].id },
      };
    },
  },
];
