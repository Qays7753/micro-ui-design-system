/**
 * MICRO-R8 — ك. الشريك المالي: صورة كاملة (80–84): أسطر الملخص كل
 * سطر يفتح شاشته (دعوة لا فعل)، والأشياء مرتبة: الفائت أولاً.
 */
import { PRODUCTS, SIM_TODAY, debtsSummary, productUnitCost } from '../../data';
import type { Answer84, Question84 } from './shared';
import { ITEMS_COUNT, ORDERS_COUNT, PAYMENTS_COUNT, PREV_WEEK, THIS_WEEK, agoWord, balanceOf, c, ctx, daysSince, duePayments, dueRow, figuresOf, openFor, statusOf, viewOf, w } from './shared';

const isLate = (d: { since: string; overdue: boolean }): boolean => d.overdue || daysSince(d.since) >= 14;
type Line = NonNullable<Answer84['summary']>['lines'][number];
type Dir = NonNullable<Line['direction']>;

/** «دفعة فات موعدها» بعد «لكن» بصيغ العدد. */
function latePart(n: number) {
  if (n === 1) return [w('دفعة فات موعدها.')];
  if (n === 2) return [w('دفعتان فات موعدهما.')];
  return [c(n), w(` ${PAYMENTS_COUNT(n).replace(/^\d+\s*/, '')} فات موعدها.`)];
}

/** عمر بالكلمات لسطر الملخص كما في 805: «تأخر يومين»، «منذ أسبوعين». */
const lateCaption = (date: string): string => agoWord(date).replace(/^قبل/, 'منذ');

export const K_SUMMARY: Question84[] = [
  {
    n: 80, question: 'كيف وضعي المالي؟', keys: ['وضع', 'المالي'], shape: 'summary',
    // 801: بلا رقم كبير؛ خمسة أسطر بأيقوناتها، كل سطر يفتح شاشته. «عليك» بلا
    // إشارة سالب وبلا أحمر (القرار 85): بلون الخارج وحده.
    build: (s) => {
      const x = ctx(s);
      const total = balanceOf(x.v);
      const ds = debtsSummary(x.v.debts);
      const late = duePayments(s, x.v).filter((o) => o.dueOn < SIM_TODAY);
      const short = total < ds.againstYou;
      // 803: الرصيد الافتتاحي غير معروف — «معك الآن» مفقود، ولا حكم بالكفاية
      if (s.toggles?.unknownOpening === true) {
        return {
          n: 80, shape: 'summary',
          sentence: [w('لا أعرف كم معك، فلم تكتب رصيدك الأول.')],
          value: null, source: 'رصيدك، وما لك، وما عليك، وربح هذا الشهر',
          summary: {
            lines: [
              { label: 'الرصيد المتاح', amount: null, icon: 'wallet', target: 'screen:finance' },
              { label: 'لك عند الناس', amount: ds.forYou, direction: 'in', icon: 'owed-in', target: 'screen:moneyReview' },
              { label: 'عليك', amount: ds.againstYou, direction: 'out', icon: 'owed-out', target: 'screen:finance' },
              { label: x.now.netProfit < 0 ? 'خسارة هذا الشهر' : 'ربح هذا الشهر', amount: x.now.netProfit, direction: x.now.netProfit < 0 ? 'loss' : undefined, icon: 'chart', target: 'screen:indicators' },
            ],
          },
          action: { label: 'اكتب كم معك', target: 'screen:finance' },
        };
      }
      const lines: Line[] = [
        { label: 'الرصيد المتاح', amount: total, icon: 'wallet', target: 'screen:finance' },
        { label: 'لك عند الناس', amount: ds.forYou, direction: 'in', icon: 'owed-in', target: 'screen:moneyReview' },
        { label: 'عليك', amount: ds.againstYou, direction: 'out', icon: 'owed-out', target: 'screen:finance' },
        { label: x.now.netProfit < 0 ? 'خسارة هذا الشهر' : 'ربح هذا الشهر', amount: x.now.netProfit, direction: x.now.netProfit < 0 ? 'loss' : undefined, icon: 'chart', target: 'screen:indicators' },
      ];
      if (late.length > 0) lines.push({ label: 'فات موعدها', amount: null, text: PAYMENTS_COUNT(late.length), late: true, icon: 'clock', target: 'screen:moneyReview' });
      return {
        n: 80, shape: 'summary',
        // 802: «ما معك لا يكفي ما عليك. ينقصك N د.» — والمبلغ يسقط من الجملة حين تُخفى المبالغ (قاعدة 6)
        sentence: [
          ...(short ? [w('ما معك لا يكفي ما عليك. ينقصك '), { t: 'amount', fils: Math.abs(total - ds.againstYou) } as const, w('.')] : [w('معك يكفي كل ما عليك.')]),
          ...(late.length === 0 ? [] : [w(' لكن '), ...latePart(late.length)]),
        ],
        sentenceHidden: short ? [w('ما معك لا يكفي ما عليك.'), ...(late.length === 0 ? [] : [w(' لكن '), ...latePart(late.length)])] : undefined,
        value: null, source: 'رصيدك، وما لك، وما عليك، وربح هذا الشهر، والدفعات التي فات موعدها',
        summary: { lines },
      };
    },
  },
  {
    n: 81, question: 'شو أهم إشي أعمله اليوم؟', keys: ['اهم', 'يوم'], shape: 'summary',
    // 805: الأول في بطاقة مع «دفعتها»، ثم اثنان على الأكثر بأيقوناتهما.
    build: (s) => {
      const v = viewOf(s);
      const late = duePayments(s, v).filter((o) => o.dueOn < SIM_TODAY);
      const first = late[0];
      const orders = v.orders.filter((o) => statusOf(o) === 'overdue' && o.dueDate !== null).slice(0, 2);
      const debts = openFor(v).filter(isLate).slice(0, 2);
      const lines: Line[] = [
        ...orders.map((o) => ({ label: `سلّم طلب ${o.customer}`, caption: `تأخر ${lateCaption(o.dueDate!).replace(/^منذ\s*/, '')}`, amount: null, icon: 'order' as const, target: o.id })),
        ...debts.map((d) => ({ label: `حصّل من ${d.party}`, caption: lateCaption(d.since), amount: d.remaining, direction: 'in' as Dir, icon: 'debt' as const, target: d.id })),
      ].slice(0, 2);
      return {
        n: 81, shape: 'summary',
        sentence: first === undefined ? [w('لا دفعة متأخرة اليوم.')] : [w(`ادفع ${first.name}. تأخر أكثر من غيره.`)],
        value: null, source: 'الدفعات المتأخرة، والطلبات والديون المتأخرة',
        summary: {
          // صف البطاقة بلا زر «دفعتها» في نهايته — زر البطاقة هو الفعل.
          // 805: صف البطاقة يُفتح على مواعيد الدفع (button.mds-object-row في التصميم)
          first: first === undefined ? undefined : { row: { ...dueRow(first), pay: false, target: 'screen:moneyReview' }, action: { label: 'دفعتها', target: first.id } },
          lines,
        },
      };
    },
  },
  {
    n: 82, question: 'شو اللي لازم أنتبهله؟', keys: ['انتبهله'], shape: 'summary',
    // 806: حين لا شيء — الجملة وحدها، بلا أسطر.
    build: (s) => {
      const v = viewOf(s);
      const late = duePayments(s, v).filter((o) => o.dueOn < SIM_TODAY);
      const oldFor = openFor(v).filter(isLate).slice(0, 3);
      const overdueOrders = v.orders.filter((o) => statusOf(o) === 'overdue').slice(0, 3);
      const last = s.reviews?.lastDone ?? null;
      const lines: Line[] = [
        ...late.map((o) => ({ label: `دفعة ${o.name} فات موعدها`, caption: lateCaption(o.dueOn), amount: o.amount, icon: 'clock' as const, target: o.id })),
        ...oldFor.map((d) => ({ label: `دين ${d.party} متأخر`, caption: lateCaption(d.since), amount: d.remaining, direction: 'in' as Dir, icon: 'debt' as const, target: d.id })),
        ...overdueOrders.map((o) => ({ label: `طلب ${o.content} متأخر`, caption: o.dueDate === null ? undefined : lateCaption(o.dueDate), amount: o.price, icon: 'order' as const, target: o.id })),
      ];
      return {
        n: 82, shape: 'summary',
        sentence:
          lines.length === 0 ? [w('لا شيء الآن. لا متأخر، وآخر مطابقة '), w(last === null ? 'لم تكن بعد.' : `${agoWord(last)}.`)]
            : lines.length === 1 ? [w('شيء واحد.')]
              : lines.length === 2 ? [w('شيئان.')]
                : [c(lines.length), w(' أشياء.')],
        value: null, source: 'الدفعات والديون والطلبات المتأخرة، الأقدم أولاً',
        summary: { lines },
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
        value: null, source: 'مبيعات هذا الأسبوع ومصاريفه وربحه',
        summary: {
          lines: [
            { label: 'المبيعات', amount: now.netSales, direction: 'in', icon: 'in', target: 'screen:finance' },
            { label: 'المصاريف', amount: now.expenses, direction: 'out', icon: 'out', target: 'screen:finance' },
            { label: now.netProfit < 0 ? 'الخسارة' : 'الربح', amount: now.netProfit, direction: now.netProfit < 0 ? 'loss' : undefined, icon: 'chart', target: 'screen:indicators' },
          ],
        },
      };
    },
  },
  {
    n: 84, question: 'بياناتي كاملة؟ شو ناقصني أسجل؟', keys: ['ناقصني'], shape: 'summary',
    // 807: الجملة «ينقصك شيئان. الباقي كامل.» ثم أسطر بما ينقص، بأيقوناتها، بلا رقم.
    build: (s) => {
      const v = viewOf(s);
      const noCost = (s.products ?? PRODUCTS).filter((p) => !p.archived && productUnitCost(p) === null).length;
      const unpriced = v.orders.filter((o) => (o.price === null || o.price <= 0) && o.status !== 'cancelled').length;
      const noDate = v.orders.filter((o) => o.dueDate === null && o.status !== 'completed' && o.status !== 'cancelled').length;
      const last = s.reviews?.lastDone ?? null;
      const reconcileOld = last === null || daysSince(last) > 30;
      const lines: Line[] = [
        ...(noCost > 0 ? [{ label: `تكلفة ${ITEMS_COUNT(noCost)}`, caption: 'لا أحسب ربحك منها', amount: null, icon: 'note' as const, target: 'screen:products' }] : []),
        ...(unpriced > 0 ? [{ label: `${ORDERS_COUNT(unpriced)} بلا سعر`, caption: 'لا تدخل في قيمة طلباتك', amount: null, icon: 'order' as const, target: 'screen:orders' }] : []),
        ...(noDate > 0 ? [{ label: `${ORDERS_COUNT(noDate)} بلا موعد`, caption: 'لا تظهر في مواعيدك', amount: null, icon: 'clock' as const, target: 'screen:orders' }] : []),
        ...(reconcileOld ? [{ label: 'مطابقة الصندوق', caption: last === null ? 'لم تطابق بعد' : `آخر مرة ${agoWord(last)}`, amount: null, icon: 'tasks' as const, target: 'screen:moneyReview' }] : []),
      ];
      return {
        n: 84, shape: 'summary',
        sentence:
          lines.length === 0 ? [w('بياناتك كاملة.')]
            : lines.length === 1 ? [w('ينقصك شيء واحد. الباقي كامل.')]
              : lines.length === 2 ? [w('ينقصك شيئان. الباقي كامل.')]
                : [c(lines.length), w(' أشياء ينقصك. الباقي كامل.')],
        value: null, source: 'ما ينقص بياناتك: التكاليف والأسعار والمواعيد ومطابقة الصندوق',
        summary: { lines },
      };
    },
  },
];
