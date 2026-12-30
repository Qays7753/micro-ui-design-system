/**
 * MICRO-R8 — و. اللي علي (45–51): مواعيد الدفع من وحدة المواعيد نفسها
 * (occurrencesOf) ودفعات «عليك» المتأخرة؛ الموعد القريب يُكتب «اليوم»/
 * «غداً»؛ و«دفعتها» تفتح بطاقة المراجعة لا تنفّذ (قاعدة 2).
 */
import { debtsSummary, SIM_TODAY } from '../../data';
import type { Question84 } from './shared';
import {
  MONTH_END,
  MOVES_COUNT,
  WEEK_END,
  agoWord,
  balanceOf,
  c,
  ctx,
  dayWord,
  debtRows,
  duePayments,
  dueRow,
  inRange,
  largestFirst,
  openAgainst,
  saved,
  sumFils,
  sumOf,
  viewOf,
  w,
} from './shared';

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
        value: { fils: debtsSummary(v.debts).againstYou }, source: 'كل اسم ومبلغه',
        list: { rows: debtRows(open) },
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
          late.length > 0 ? [w(`ابدأ بـ ${late[0]!.name}، فموعدها فات.`)]
            : first === undefined ? [w('لا دفعات مستحقة هذا الأسبوع.')]
              : [w(`أقربها ${first.name}، وموعدها ${dayWord(first.dueOn)}.`)],
        value: null, source: 'فات موعدها، هذا الأسبوع',
        schedule: {
          groups: [
            ...(late.length > 0 ? [{ label: 'فات موعدها', rows: late.map(dueRow) }] : []),
            ...(week.length > 0 ? [{ label: 'هذا الأسبوع', rows: week.map(dueRow) }] : []),
          ],
        },
        action: first === undefined ? undefined : { label: 'دفعتها', target: first.id },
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
        value: null, source: late.length === 0 ? 'فات موعدها' : `أقدمها ${agoWord(late[0]!.dueOn)}`,
        schedule: { groups: [{ label: 'فات موعدها', rows: late.map(dueRow) }] },
        action: late[0] === undefined ? undefined : { label: 'دفعتها', target: late[0].id },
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
        value: { fils: Math.abs(left) }, source: 'معك الآن، دفعات الشهر',
        list: { rows: [{ label: 'معك الآن', amount: total }, ...due.map((o) => ({ ...dueRow(o), amount: -o.amount }))] },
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
        value: null, source: 'كل دفعة ويومها',
        schedule: { groups: [{ label: 'كل شهر', rows }] },
        action: rows[0] === undefined ? undefined : { label: 'افتح الموعد', target: rows[0].id! },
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
        value: null, source: 'كل اسم ومبلغه',
        list: { rows: debtRows(credits) },
        action: credits[0] === undefined ? undefined : { label: 'رجّع المبلغ', target: credits[0].id },
      };
    },
  },
];
