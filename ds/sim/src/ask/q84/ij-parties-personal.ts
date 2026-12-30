/**
 * MICRO-R8 — ط. الزبائن والموردون (70–74) وج. فلوسي الشخصية والمشروع
 * (75–79) — من الطلبات وحركات المشروع الحية.
 */
import { SIM_TODAY, debtsSummary } from '../../data';
import type { Question84 } from './shared';
import { CLIENTS, TIMES, addDays, agoWord, balanceOf, c, countText, ctx, figuresIn, inRange, partyTotals, saved, sumOf, viewOf, w } from './shared';

const CLIENT_COUNT = (n: number): string => countText(n, CLIENTS[0], CLIENTS[1], CLIENTS[2], CLIENTS[3]);

const CUSTOMER_COUNT = (n: number): string => (n === 1 ? 'طلب واحد' : n === 2 ? 'طلبان' : `${n} ${n <= 10 ? 'طلبات' : 'طلباً'}`);
const PAY_COUNT = (n: number): string => (n === 1 ? 'دفعة واحدة' : n === 2 ? 'دفعتان' : `${n} ${n <= 10 ? 'دفعات' : 'دفعة'}`);

export const I_PARTIES: Question84[] = [
  {
    n: 70, question: 'مين أكثر زبون بيشتري مني؟', keys: ['اكثر', 'زبون', 'يشتري'], shape: 'list',
    build: (s) => {
      const by = partyTotals(viewOf(s).orders.filter((o) => o.status !== 'cancelled').map((o) => ({ party: o.customer, amount: o.price ?? 0 })));
      const top = by[0];
      return {
        n: 70, shape: 'list',
        sentence: top === undefined ? [w('لا طلبات بعد.')] : [w(`${top.party}.`)],
        value: null, source: 'قيمة طلبات كل زبون، الأكبر أولاً',
        list: { rows: by.slice(0, 5).map((p) => ({ label: p.party, caption: CUSTOMER_COUNT(p.count), amount: p.amount })) },
      };
    },
  },
  {
    n: 71, question: 'مين أكثر زبون دفع هالشهر؟', keys: ['اكثر', 'زبون', 'دفع'], shape: 'list',
    build: (s) => {
      const x = ctx(s);
      const by = partyTotals(
        saved(x.v)
          .filter((m) => inRange(m.date, x.month) && m.type === 'in' && (m.op === 'collect' || m.op === 'sale' || m.op === 'deliver' || m.op === 'prepayment') && m.party !== null && m.party !== '')
          .map((m) => ({ party: m.party ?? '', amount: m.amount })),
      );
      const top = by[0];
      return {
        n: 71, shape: 'list',
        sentence: top === undefined ? [w('لا دفعات هذا الشهر.')] : [w(`${top.party}.`)],
        value: null, source: 'ما دفعه كل زبون هذا الشهر، الأكبر أولاً',
        list: { rows: by.slice(0, 5).map((p) => ({ label: p.party, caption: PAY_COUNT(p.count), amount: p.amount })) },
      };
    },
  },
  {
    n: 72, question: 'مين زبون كان يطلب وبطّل؟', keys: ['يطلب', 'وبطل'], shape: 'list',
    build: (s) => {
      const lastBy = new Map<string, string>();
      for (const o of viewOf(s).orders) {
        if (o.dueDate === null || o.status === 'cancelled') continue;
        const cur = lastBy.get(o.customer);
        if (cur === undefined || o.dueDate > cur) lastBy.set(o.customer, o.dueDate);
      }
      const stopped = [...lastBy].filter(([, last]) => last < addDays(SIM_TODAY, -60)).sort((p, q) => p[1].localeCompare(q[1]));
      const top = stopped[0];
      return {
        n: 72, shape: 'list',
        sentence: top === undefined ? [w('لا زبون توقف عن الطلب.')] : [w(`${top[0]}. آخر طلب له ${agoWord(top[1])}.`)],
        value: null, source: 'آخر طلب لكل زبون',
        list: { rows: stopped.map(([party, last]) => ({ label: party, caption: `آخر طلب ${agoWord(last)}`, amount: null })) },
      };
    },
  },
  {
    n: 73, question: 'كم زبون رجع واشترى مرة ثانية؟', keys: ['زبون', 'رجع', 'اشتري'], shape: 'number',
    build: (s) => {
      const by = partyTotals(viewOf(s).orders.map((o) => ({ party: o.customer, amount: o.price ?? 0 })));
      const repeat = by.filter((p) => p.count >= 2).length;
      const all = by.length;
      const per10 = all > 0 ? Math.round((repeat * 10) / all) : 0;
      return {
        n: 73, shape: 'number',
        sentence: all === 0 ? [w('لا زبائن بعد.')] : [w('من كل 10 زبائن، يرجع '), c(per10), w('.')],
        value: { word: `${repeat} من ${CLIENT_COUNT(all)}` }, source: 'زبائن طلبوا منك أكثر من مرة',
      };
    },
  },
  {
    n: 74, question: 'مين أكثر مورد بدفعله؟', keys: ['مورد'], shape: 'list',
    build: (s) => {
      const by = partyTotals(
        saved(viewOf(s))
          .filter((m) => m.type === 'out' && (m.op === 'expense' || m.op === 'pay') && m.party !== null && m.party !== '')
          .map((m) => ({ party: m.party ?? '', amount: m.amount })),
      );
      const top = by[0];
      return {
        n: 74, shape: 'list',
        sentence: top === undefined ? [w('لا مدفوعات لموردين بعد.')] : [w(`${top.party}.`)],
        value: null, source: 'ما دفعته لكل مورد، الأكبر أولاً',
        list: { rows: by.slice(0, 5).map((p) => ({ label: p.party, amount: p.amount })) },
      };
    },
  },
];

export const J_PERSONAL: Question84[] = [
  {
    n: 75, question: 'كم سحبت لنفسي هالشهر؟', keys: ['سحبت', 'نفسي'], shape: 'number',
    build: (s) => {
      const x = ctx(s);
      const rows = saved(x.v).filter((m) => inRange(m.date, x.month) && m.op === 'withdraw' && m.type === 'out' && !(m.note ?? '').includes('سلف'));
      const total = sumOf(rows);
      return {
        n: 75, shape: 'number',
        sentence: total === 0 ? [w('لم تسحب لنفسك شيئاً هذا الشهر.')] : [w('سحبت هذا لنفسك هذا الشهر.')],
        value: total === 0 ? null : { fils: total }, source: `من ${countText(rows.length, TIMES[0], TIMES[1], TIMES[2], TIMES[3])}`,
      };
    },
  },
  {
    n: 76, question: 'سحبت أكثر من ربحي؟', keys: ['سحبت', 'اكثر'], shape: 'compare',
    build: (s) => {
      const x = ctx(s);
      const withdrew = x.now.withdrawals;
      const profit = x.now.netProfit;
      return {
        n: 76, shape: 'compare',
        sentence: [w(withdrew > profit ? 'نعم. سحبت أكثر من ربحك.' : 'لا. سحبت أقل من ربحك.')],
        value: withdrew === profit ? null : { fils: Math.abs(withdrew - profit) }, source: 'ما سحبته لنفسك وربحك هذا الشهر',
        compare: { diff: withdrew - profit, a: { label: 'سحبت', amount: withdrew }, b: { label: 'ربحك', amount: profit } },
      };
    },
  },
  {
    n: 77, question: 'كم حطيت بالمشروع من فلوسي؟', keys: ['حطيت'], shape: 'number',
    build: (s) => {
      const deposits = saved(viewOf(s)).filter((m) => m.op === 'deposit' && m.type === 'in');
      const total = sumOf(deposits);
      return {
        n: 77, shape: 'number',
        sentence: total === 0 ? [w('لم تضع من فلوسك شيئاً بعد.')] : [w('هذا كل ما وضعته من فلوسك.')],
        value: total === 0 ? null : { fils: total }, source: `من ${countText(deposits.length, TIMES[0], TIMES[1], TIMES[2], TIMES[3])}`,
      };
    },
  },
  {
    n: 78, question: 'لو سكّرت كل الديون، كم بيضل للمشروع؟', keys: ['سكرت', 'الديون'], shape: 'numberDetail',
    build: (s) => {
      const v = viewOf(s);
      const total = balanceOf(v);
      const ds = debtsSummary(v.debts);
      return {
        n: 78, shape: 'numberDetail',
        sentence: [w('هذا ما يبقى بعد سداد كل ما عليك، وتحصيل كل ما لك.')],
        value: { fils: total + ds.forYou - ds.againstYou }, source: 'رصيدك، وما لك، وما عليك',
        list: { rows: [{ label: 'معك', amount: total }, { label: 'لك', amount: ds.forYou }, { label: 'عليك', amount: -ds.againstYou }] },
      };
    },
  },
  {
    n: 79, question: 'من وين إجت قيمة المشروع؟', keys: ['قيمة', 'المشروع'], shape: 'numberDetail',
    build: (s) => {
      const x = ctx(s);
      const first = x.v.movements[0]?.date ?? SIM_TODAY;
      const all = figuresIn(x, { start: first, end: SIM_TODAY });
      const deposits = sumOf(saved(x.v).filter((m) => m.op === 'deposit' && m.type === 'in'));
      const withdrew = all.withdrawals;
      const profit = all.netProfit;
      const from = deposits >= profit ? 'من فلوسك' : 'من ربحك';
      return {
        n: 79, shape: 'numberDetail',
        sentence: [w(`أكثرها ${from}.`)],
        value: { fils: deposits + profit - withdrew }, source: 'ما وضعته من فلوسك، وربحك، ناقص ما سحبته لنفسك',
        list: { rows: [{ label: 'من فلوسك', amount: deposits }, { label: 'من الربح', amount: profit }, { label: 'ما سحبته', amount: -withdrew }] },
      };
    },
  },
];
