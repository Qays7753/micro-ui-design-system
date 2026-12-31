/**
 * MICRO-R8 — أ. الفلوس الموجودة (الأسئلة 1–10) — بيانات الجواب وجملته
 * من الحالة الحية حسب QUESTIONS.md. الفصحى في كلام مايكرو فقط؛ سؤال
 * المستخدم بلهجته كما كتبه.
 */
import { FUNDS, fundBalance } from '../../data';
import type { AskInlinePart } from '../types';
import { MONTH_END, PAYMENTS_COUNT, PEOPLE_COUNT, a, agoWord, balanceOf, c, cashOf, ctx, dateText, dayWord, duePayments, dueRow, inRange, labelOf, lastReconcile, openFor, ordersCount, saved, sumFils, sumOf, type Question84, type Row84, viewOf, w } from './shared';

const totalOrNone = (n: number): { fils: number } | null => (n === 0 ? null : { fils: n });

export const A_MONEY: Question84[] = [
  {
    n: 1, question: 'كم معي الآن؟', keys: ['معي', 'الان'], shape: 'numberDetail',
    build: (s) => {
      const v = viewOf(s);
      const k = cashOf(v);
      const acc = fundBalance(v.movements, 'account');
      // 205: الرصيد الافتتاحي غير معروف (الكاش) — لا رقم، والناقص وزر لكتابته
      if (s.toggles?.unknownOpening === true) {
        return {
          n: 1, shape: 'numberDetail',
          sentence: [w('لا أعرف بعد. لم تكتب كم كان في الكاش حين بدأت.')],
          value: null, source: 'الكاش والحساب معاً',
          list: { rows: [{ id: 'cash', label: 'الكاش', amount: null }, { id: 'account', label: 'الحساب', amount: acc }] },
          action: { label: 'اكتب كم في الكاش', target: 'screen:finance' },
        };
      }
      return {
        n: 1, shape: 'numberDetail',
        sentence: [w(k === acc ? 'مثل بعضهما في الكاش والحساب.' : `أكثره في ${acc > k ? 'الحساب' : 'الكاش'}.`)],
        value: { fils: balanceOf(v) }, source: 'الكاش والحساب معاً',
        list: { rows: [{ label: 'الكاش', amount: k }, { label: 'الحساب', amount: acc }] },
      };
    },
  },
  {
    n: 2, question: 'كم في الكاش وكم في الحساب؟', keys: ['الكاش', 'الحساب'], shape: 'numberDetail',
    build: (s) => {
      const v = viewOf(s);
      const k = cashOf(v);
      const acc = fundBalance(v.movements, 'account');
      return {
        n: 2, shape: 'numberDetail',
        sentence: [w('في الكاش '), a(k), w('، والباقي في الحساب.')],
        value: { fils: k + acc }, source: 'الكاش والحساب معاً',
        list: { rows: [{ label: 'الكاش', amount: k }, { label: 'الحساب', amount: acc }] },
      };
    },
  },
  {
    n: 3, question: 'كم يبقى معي بعد ما أدفع اللي علي هالشهر؟', keys: ['يبقى', 'ادفع'], shape: 'numberDetail',
    build: (s) => {
      const v = viewOf(s);
      const total = balanceOf(v);
      const due = duePayments(s, v).filter((o) => o.dueOn <= MONTH_END);
      const left = total - sumFils(due);
      return {
        n: 3, shape: 'numberDetail',
        sentence: left >= 0 ? [w('يكفيك، ويبقى معك هذا.')] : [w('لا يكفيك. ينقصك هذا.')],
        value: { fils: Math.abs(left) }, source: `رصيدك ناقص ${due.length === 0 ? 'دفعات هذا الشهر' : PAYMENTS_COUNT(due.length)} هذا الشهر`,
        list: { rows: [{ label: 'الرصيد المتاح', amount: total }, ...due.map((o) => ({ ...dueRow(o), amount: o.amount, direction: 'out' as const, pay: false }))] },
        action: { label: 'افتح مواعيد الدفع', target: 'screen:moneyReview' },
      };
    },
  },
  {
    n: 4, question: 'كم دخل للصناديق وكم خرج هالشهر؟', keys: ['دخل', 'خرج'], shape: 'numberDetail',
    build: (s) => {
      const x = ctx(s);
      const rows = saved(x.v).filter((m) => inRange(m.date, x.month) && m.op !== 'transfer');
      const inn = sumOf(rows.filter((m) => m.type === 'in'));
      const out = sumOf(rows.filter((m) => m.type === 'out'));
      return {
        n: 4, shape: 'numberDetail',
        sentence: [w(inn >= out ? 'دخل أكثر مما خرج.' : 'خرج أكثر مما دخل.')],
        value: { fils: inn }, source: 'دخل الصناديق وخرجها هذا الشهر، بلا التحويل بينها',
        list: { rows: [{ label: 'دخل', amount: inn }, { label: 'خرج', amount: out }] },
      };
    },
  },
  {
    n: 5, question: 'ليش عندي ربح وما معي كاش؟', keys: ['ربح', 'كاش'], shape: 'numberDetail',
    build: (s) => {
      const x = ctx(s);
      // 202: ثلاثة أسطر مجمّعة — ما نقص من الربح ولم يصل إلى الصناديق
      const open = openFor(x.v);
      const unclosed = open.reduce((t, d) => t + d.remaining, 0);
      const withdrawn = saved(x.v).filter((m) => inRange(m.date, x.month) && m.op === 'withdraw' && m.type === 'out');
      const withdrawals = sumOf(withdrawn);
      const oldDebts = new Set(x.v.debts.filter((dd) => dd.side === 'againstYou' && dd.since < x.month.start).map((dd) => dd.id));
      const paidOld = saved(x.v).filter((m) => inRange(m.date, x.month) && m.type === 'out' && m.linkedDebtId !== undefined && oldDebts.has(m.linkedDebtId));
      const oldPaid = sumFils(paidOld);
      const sentence: AskInlinePart[] =
        unclosed === 0 && withdrawals === 0 && oldPaid === 0 ? [w('مبيعاتك كلها مقبوضة، وربحك كله في صناديقك.')]
          : unclosed === 0 ? [w('لأنك سحبته لنفسك.')]
            : withdrawals > 0 || oldPaid > 0 ? [w('لأن أكثره ديون لك عند الناس، ومنه ما سحبته لنفسك.')]
              : [w('لأن أكثره ديون لك عند الناس.')];
      const rows: Row84[] = [];
      if (unclosed > 0) rows.push({ id: 'unclosed', label: 'ديون لك لم تُدفع', caption: PEOPLE_COUNT(open.length), amount: unclosed, target: 'screen:moneyReview' });
      if (withdrawals > 0) rows.push({ id: 'withdraw', label: 'سحبت لنفسك', caption: timesWord(withdrawn.length), amount: withdrawals, target: 'screen:finance' });
      if (oldPaid > 0) rows.push({ id: 'oldPaid', label: 'سددت ديوناً قديمة', caption: timesWord(paidOld.length), amount: oldPaid, target: 'screen:moneyReview' });
      return {
        n: 5, shape: 'numberDetail', sentence,
        value: { fils: x.now.netProfit }, source: 'ربح هذا الشهر. وهذا ما نقص منه',
        list: { rows },
      };
    },
  },
  {
    n: 6, question: 'وين راحت الفلوس اللي دخلت؟', keys: ['راحت', 'دخلت'], shape: 'numberDetail',
    build: (s) => {
      const x = ctx(s);
      const out = saved(x.v).filter((m) => inRange(m.date, x.month) && m.type === 'out');
      const of = (ops: string[]) => sumOf(out.filter((m) => m.op !== undefined && ops.includes(m.op)));
      const lent = sumOf(out.filter((m) => m.op === 'withdraw' && (m.note ?? '').includes('سلف')));
      const parts: { label: string; amount: number }[] = [
        { label: 'مصاريف', amount: of(['expense', 'saleDeliveryCost']) },
        { label: 'سداد', amount: of(['pay', 'collect']) },
        { label: 'سحبت لنفسك', amount: of(['withdraw']) - lent },
        { label: 'سلف', amount: lent },
      ];
      const top = [...parts].sort((p, q) => q.amount - p.amount)[0]!;
      return {
        n: 6, shape: 'numberDetail',
        sentence: [w(sumFils(parts) === 0 ? 'لا خرج بعد.' : `أكثرها ${top.label}.`)],
        value: { fils: parts[0]!.amount }, source: 'خرج هذا الشهر حسب نوعه، الأكبر أولاً',
        list: { rows: parts },
      };
    },
  },
  {
    n: 7, question: 'كم من الفلوس اللي معي دفعات مقدمة لطلبات ما سلمتها؟', keys: ['مقدمة', 'سلمتها'], shape: 'numberDetail',
    build: (s) => {
      const v = viewOf(s);
      const held = saved(v).filter((m) => {
        if (m.op !== 'prepayment' || m.type !== 'in' || m.linkedOrderId === undefined) return false;
        const o = v.orders.find((y) => y.id === m.linkedOrderId);
        return o !== undefined && o.status !== 'completed' && o.status !== 'cancelled';
      });
      const rows = held.map((m) => ({
        id: m.id,
        label: v.orders.find((y) => y.id === m.linkedOrderId)?.content ?? 'طلب',
        amount: m.amount,
        target: m.linkedOrderId ?? m.id,
      }));
      return {
        n: 7, shape: 'numberDetail',
        sentence: held.length === 0 ? [w('لا دفعات مقدمة لطلبات غير مسلّمة.')] : [w('هذا المبلغ لطلبات لم تسلّمها بعد.')],
        value: totalOrNone(sumOf(held)), source: `دفعات مقدمة لطلبات لم تُسلَّم بعد${held.length > 0 ? ` (${ordersCount(held.length)})` : ''}`,
        list: { rows },
        action: rows[0] === undefined ? undefined : { label: 'افتح الطلب', target: rows[0].target! },
      };
    },
  },
  {
    n: 8, question: 'متى آخر مرة طابقت الصندوق؟', keys: ['طابقت'], shape: 'text',
    build: (s) => {
      const r = lastReconcile(s, viewOf(s));
      return {
        n: 8, shape: 'text',
        sentence:
          r.done === null ? [w('لم تطابق الصندوق بعد.')]
            : r.diff === 0 ? [w('كان الموجود مثل المسجّل.')]
              : [w(r.short ? 'كان الموجود أقل بـ ' : 'كان الموجود أكثر بـ '), a(r.diff), w('.')],
        value: { word: r.done === null ? 'لم تطابق بعد' : agoWord(r.done) }, source: r.done === null ? 'لم تُطابق بعد' : dateText(r.done),
        action: { label: 'مطابقة الرصيد', target: 'screen:moneyReview' },
      };
    },
  },
  {
    n: 9, question: 'في فرق بالصندوق؟ كم؟', keys: ['فرق', 'الصندوق'], shape: 'number',
    build: (s) => {
      const r = lastReconcile(s, viewOf(s));
      return {
        n: 9, shape: 'number',
        sentence:
          r.done === null ? [w('لم تطابق الصندوق بعد.')]
            : r.diff === 0 ? [w('لا فرق منذ آخر مطابقة.')]
              : [w(r.short ? 'الموجود أقل من المسجّل.' : 'الموجود أكثر من المسجّل.')],
        value: r.done === null ? null : r.diff === 0 ? { word: 'لا فرق' } : { fils: r.diff },
        source: r.done === null ? 'لم تُطابق بعد' : `الفرق منذ آخر مطابقة، ${agoWord(r.done)}`,
        action: { label: 'مطابقة الرصيد', target: 'screen:moneyReview' },
      };
    },
  },
  {
    n: 10, question: 'شو العمليات اللي نزّلت صندوقي تحت الصفر؟', keys: ['تحت', 'الصفر'], shape: 'list',
    build: (s) => {
      const v = viewOf(s);
      const negative = FUNDS.filter((f) => fundBalance(v.movements, f.id) < 0).map((f) => f.id);
      const rows = saved(v)
        .filter((m) => m.type === 'out' && (m.fund !== undefined && negative.includes(m.fund)))
        .sort((x, y) => y.date.localeCompare(x.date))
        .map((m) => {
          const isExpense = m.op === 'expense' || m.op === 'saleDeliveryCost';
          const label = isExpense ? `${labelOf(m.category ?? 'other')} ${dayWord(m.date)}` : dayWord(m.date);
          return { id: m.id, label, amount: m.amount, target: m.id };
        });
      return {
        n: 10, shape: 'list',
        sentence: rows.length === 0 ? [w('لا صندوق سالب.')] : [c(rows.length), w(' حركات. تأكد من الصندوق الذي اخترته فيها.')],
        value: null, source: 'حركات خرجت من صندوق صار تحت الصفر، الأحدث أولاً',
        list: { rows },
        action: rows[0] === undefined ? undefined : { label: 'افتح الحركة', target: rows[0].id! },
      };
    },
  },
];

/** عدد المرات: مرة، مرتان، N مرات. */
function timesWord(n: number): string {
  return n === 1 ? 'مرة' : n === 2 ? 'مرتان' : `${n} مرات`;
}
