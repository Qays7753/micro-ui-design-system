/**
 * MICRO-R8 — ك. الشريك المالي: صورة كاملة (80–84): أسطر الملخص كل
 * سطر يفتح شاشته (دعوة لا فعل)، والأشياء مرتبة: الفائت أولاً.
 */
import { PRODUCTS, SIM_TODAY, debtsSummary, productUnitCost } from '../../data';
import type { Question84 } from './shared';
import {
  ITEMS,
  PAYMENTS,
  PREV_WEEK,
  THINGS,
  THIS_WEEK,
  agoWord,
  balanceOf,
  c,
  countText,
  ctx,
  daysSince,
  duePayments,
  figuresOf,
  monthLabel,
  openFor,
  statusOf,
  viewOf,
  w,
} from './shared';

const isLate = (d: { since: string; overdue: boolean }): boolean => d.overdue || daysSince(d.since) >= 14;
const ORDERS = ['طلب واحد', 'طلبان', 'طلبات', 'طلباً'];

/** «دفعة فات موعدها» بعد «لكن» بصيغ العدد. */
function latePart(n: number) {
  if (n === 1) return [w('دفعة فات موعدها.')];
  if (n === 2) return [w('دفعتان فات موعدهما.')];
  return [c(n), w(' دفعات فات موعدها.')];
}

export const K_SUMMARY: Question84[] = [
  {
    n: 80, question: 'كيف وضعي المالي؟', keys: ['وضع', 'المالي'], shape: 'summary',
    build: (s) => {
      const x = ctx(s);
      const total = balanceOf(x.v);
      const ds = debtsSummary(x.v.debts);
      const late = duePayments(s, x.v).filter((o) => o.dueOn < SIM_TODAY);
      const short = total < ds.againstYou;
      return {
        n: 80, shape: 'summary',
        sentence: [
          w(short ? 'ما معك يكفي كل ما عليك.' : 'معك يكفي كل ما عليك.'),
          ...(late.length === 0 ? [] : late.length === 1 ? [w(' لكن دفعة فات موعدها.')] : [w(' لكن '), ...latePart(late.length)]),
        ],
        value: { fils: total }, source: 'معك، لك، عليك، ربحك، أهم تنبيه',
        summary: {
          lines: [
            { label: 'معك الآن', amount: total, target: 'screen:finance', tone: 'neutral' },
            { label: 'لك', amount: ds.forYou, target: 'screen:moneyReview', tone: 'good' },
            { label: 'عليك', amount: -ds.againstYou, target: 'screen:finance', tone: 'bad' },
            { label: `ربح ${monthLabel(x.month.start)}`, amount: x.now.netProfit, target: 'screen:indicators', tone: x.now.netProfit >= 0 ? 'good' : 'bad' },
            ...(late.length > 0 ? [{ label: `${countText(late.length, PAYMENTS[0], PAYMENTS[1], PAYMENTS[2], PAYMENTS[3])} فات موعدها`, amount: late.reduce((t, o) => t + o.amount, 0), target: 'screen:moneyReview', tone: 'bad' as const }] : []),
          ],
        },
      };
    },
  },
  {
    n: 81, question: 'شو أهم إشي أعمله اليوم؟', keys: ['اهم', 'يوم'], shape: 'summary',
    build: (s) => {
      const late = duePayments(s, viewOf(s)).filter((o) => o.dueOn < SIM_TODAY);
      const first = late[0];
      return {
        n: 81, shape: 'summary',
        sentence: first === undefined ? [w('لا دفعة متأخرة اليوم.')] : [w(`ادفع ${first.name}. تأخرت أكثر من غيرها.`)],
        value: null, source: 'الأول في بطاقة، ثم اثنان على الأكثر',
        summary: {
          lines: late.slice(0, 3).map((o) => ({ label: o.name, amount: o.amount, target: o.id, tone: 'bad' as const })),
        },
        action: first === undefined ? undefined : { label: 'دفعتها', target: first.id },
      };
    },
  },
  {
    n: 82, question: 'شو اللي لازم أنتبهله؟', keys: ['انتبهله'], shape: 'summary',
    build: (s) => {
      const v = viewOf(s);
      const late = duePayments(s, v).filter((o) => o.dueOn < SIM_TODAY);
      const oldFor = openFor(v).filter(isLate).slice(0, 3);
      const overdueOrders = v.orders.filter((o) => statusOf(o) === 'overdue').slice(0, 3);
      const last = s.reviews?.lastDone ?? null;
      const lines: { label: string; amount: number | null; target: string; tone: 'good' | 'bad' | 'neutral' }[] = [
        ...late.map((o) => ({ label: `دفعة ${o.name} فات موعدها`, amount: o.amount, target: o.id, tone: 'bad' as const })),
        ...oldFor.map((d) => ({ label: `دين ${d.party} متأخر`, amount: d.remaining, target: d.id, tone: 'bad' as const })),
        ...overdueOrders.map((o) => ({ label: `طلب ${o.content} متأخر`, amount: o.price, target: o.id, tone: 'bad' as const })),
      ];
      return {
        n: 82, shape: 'summary',
        sentence:
          lines.length === 0 ? [w('لا شيء الآن. لا متأخر، وآخر مطابقة '), w(last === null ? 'لم تكن بعد.' : `${agoWord(last)}.`)]
            : lines.length === 1 ? [w('شيء واحد.')]
              : lines.length === 2 ? [w('شيئان.')]
                : [c(lines.length), w(' أشياء.')],
        value: null, source: 'الأشياء مرتبة',
        summary: { lines: lines.length > 0 ? lines : [{ label: 'لا متأخر', amount: null, target: 'screen:moneyReview', tone: 'good' }] },
      };
    },
  },
  {
    n: 83, question: 'لخّصلي هالأسبوع أو هالشهر', keys: ['لخص'], shape: 'summary',
    build: (s) => {
      const x = ctx(s);
      const now = figuresOf(x, s, THIS_WEEK);
      const before = figuresOf(x, s, PREV_WEEK);
      return {
        n: 83, shape: 'summary',
        sentence: [w(now.netProfit >= before.netProfit ? 'ربحت أكثر من الأسبوع الماضي.' : 'ربحت أقل من الأسبوع الماضي.')],
        value: { fils: now.netProfit }, source: 'هذا الأسبوع: المبيعات، المصاريف، الربح',
        summary: {
          lines: [
            { label: 'المبيعات', amount: now.netSales, target: 'screen:finance', tone: 'good' },
            { label: 'المصاريف', amount: -now.expenses, target: 'screen:finance', tone: 'bad' },
            { label: 'الربح', amount: now.netProfit, target: 'screen:indicators', tone: now.netProfit >= 0 ? 'good' : 'bad' },
          ],
        },
      };
    },
  },
  {
    n: 84, question: 'بياناتي كاملة؟ شو ناقصني أسجل؟', keys: ['ناقصني'], shape: 'summary',
    build: (s) => {
      const v = viewOf(s);
      const noCost = PRODUCTS.filter((p) => !p.archived && productUnitCost(p) === null).length;
      const unpriced = v.orders.filter((o) => (o.price === null || o.price <= 0) && o.status !== 'cancelled').length;
      const noDate = v.orders.filter((o) => o.dueDate === null && o.status !== 'completed' && o.status !== 'cancelled').length;
      const lines: { label: string; amount: number | null; target: string; tone: 'good' | 'bad' | 'neutral' }[] = [
        ...(noCost > 0 ? [{ label: `${countText(noCost, ITEMS[0], ITEMS[1], ITEMS[2], ITEMS[3])} بلا تكلفة`, amount: null, target: 'screen:products', tone: 'bad' as const }] : []),
        ...(unpriced > 0 ? [{ label: `${countText(unpriced, ORDERS[0]!, ORDERS[1]!, ORDERS[2]!, ORDERS[3]!)} بلا سعر`, amount: null, target: 'screen:orders', tone: 'bad' as const }] : []),
        ...(noDate > 0 ? [{ label: `${countText(noDate, ORDERS[0]!, ORDERS[1]!, ORDERS[2]!, ORDERS[3]!)} بلا موعد`, amount: null, target: 'screen:orders', tone: 'bad' as const }] : []),
      ];
      return {
        n: 84, shape: 'summary',
        sentence:
          lines.length === 0 ? [w('بياناتك كاملة.')]
            : lines.length === 1 ? [w('ينقصك شيء واحد. الباقي كامل.')]
              : lines.length === 2 ? [w('ينقصك شيئان. الباقي كامل.')]
                : [c(lines.length), w(' أشياء ينقصك. الباقي كامل.')],
        value: { word: lines.length === 0 ? 'كاملة' : countText(lines.length, THINGS[0], THINGS[1], THINGS[2], THINGS[3]) },
        source: 'ما ينقص',
        summary: { lines: lines.length > 0 ? lines : [{ label: 'بياناتك كاملة', amount: null, target: 'screen:today', tone: 'good' }] },
      };
    },
  },
];
