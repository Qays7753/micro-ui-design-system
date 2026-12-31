/**
 * MICRO-R8 — ب. الربح (11–20): من حساب المؤشرات نفسه (periodFigures)
 * على نافذة لوحة المؤشرات (الشهر الحالي إلى اليوم) والشهر الذي قبلها.
 */
import { PRODUCTS, SIM_TODAY, productUnitCost } from '../../data';
import type { Question84 } from './shared';
import { addDays, agoWord, c, ctx, d, dateText, dayProfit, dayWord, expenseRowsOf, figuresIn, figuresOf, labelOf, monthLabel, monthShort, periodRange84, profitMonths, rangeLabel84, saved, viewOf, w, yearOf, PERIOD_NAME, type FollowPeriod } from './shared';
import { a } from './shared';

export const B_PROFIT: Question84[] = [
  {
    n: 11, question: 'كم ربحت هالشهر؟', keys: ['ربحت', 'هالشهر'], shape: 'numberDetail',
    build: (s) => profitIn(s, 'thisMonth'),
    // البند 4: «وبالشهر الماضي؟»، «ومبارح؟»… — الربح على الفترة الجديدة
    followUp: (s, _param, period) => profitIn(s, period),
  },
  {
    n: 12, question: 'ربحي أحسن من الشهر الماضي؟', keys: ['احسن', 'الماضي'], shape: 'compare',
    build: (s) => {
      const x = ctx(s);
      const diff = x.now.netProfit - x.before.netProfit;
      return {
        n: 12, shape: 'compare',
        sentence: [w(diff > 0 ? 'نعم، زاد.' : diff < 0 ? 'لا، نزل.' : 'كما كان في الشهر الماضي.')],
        value: diff === 0 ? null : { fils: Math.abs(diff) }, source: `هذا الشهر و${monthLabel(x.prev.start)}`,
        compare: {
          diff,
          a: { label: 'هذا الشهر', amount: x.now.netProfit },
          b: { label: monthLabel(x.prev.start), amount: x.before.netProfit },
        },
      };
    },
  },
  {
    n: 13, question: 'ليش ربحي نزل أو زاد؟', keys: ['ليش', 'ربح', 'نزل'], shape: 'compare',
    build: (s) => compareProfit(s),
  },
  {
    n: 14, question: 'كم بيضل لي من كل 10 دنانير؟', keys: ['من كل', '10'], shape: 'number',
    build: (s) => {
      const per10 = ctx(s).now.per10;
      return {
        n: 14, shape: 'number',
        sentence: per10 === null ? [w('لا مبيعات هذا الشهر بعد.')] : [w('من كل 10 دنانير، يبقى لك '), d(per10), w('.')],
        value: per10 === null ? null : { decimal: per10 }, source: 'هذا الشهر حتى اليوم',
      };
    },
  },
  {
    n: 15, question: 'شو أحسن شهر ربحت فيه؟', keys: ['احسن', 'شهر', 'ربحت'], shape: 'time',
    build: (s) => {
      const x = ctx(s);
      const bars = profitMonths(x).slice(-12);
      // 503: شهر واحد — لا شهر آخر يُقارن به، فلا رقم ولا رسم
      if (bars.length <= 1) return { n: 15, shape: 'time', sentence: [w('بدأت هذا الشهر، فلا شهر آخر أقارنه به.')], value: null, source: 'بدأت هذا الشهر' };
      const best = bars.filter((b) => b.value > 0).sort((p2, q) => q.value - p2.value)[0];
      const thisMonth = bars.find((b) => b.label === monthLabel(x.month.start))?.value ?? 0;
      return {
        n: 15, shape: 'time',
        sentence:
          best === undefined ? [w('ما ربحت في شهر بعد.')]
            : [w(`${best.label}.`), ...(best.value > 0 && thisMonth < best.value / 2 ? [w(' هذا الشهر أقل من نصفه حتى الآن.')] : [])],
        // 504: المبالغ مخفية — لا رقم ولا رسم
        sentenceHidden: best === undefined ? undefined : [w(`${best.label}. والرسم يظهر حين تُظهر المبالغ.`)],
        value: best === undefined ? null : { fils: best.value },
        source: best === undefined ? 'صافي ربح كل شهر' : `صافي ربح ${best.label} ${yearOf(best.date)}`,
        time: {
          bars: bars.map((b) => ({ ...b, shortLabel: monthShort(b.date), current: b.label === monthLabel(x.month.start) })),
          hint: 'اضغط أي شهر لترى ربحه. هذا الشهر لم ينتهِ.',
        },
      };
    },
  },
  {
    n: 16, question: 'أي شهر خسرت فيه؟', keys: ['شهر', 'خسرت'], shape: 'time',
    build: (s) => {
      const x = ctx(s);
      const bars = profitMonths(x).slice(-12);
      const lost = bars.filter((b) => b.value < 0);
      return {
        n: 16, shape: 'time',
        sentence:
          lost.length === 0 ? [w('لا شهر خسرت فيه.')]
            : lost.length === 1 ? [w(`شهر واحد: ${lost[0]!.label}.`)]
              : lost.length === 2 ? [w(`شهران: ${lost.map((l) => l.label).join(' و')}.`)]
                : [c(lost.length), w(` أشهر: ${lost.map((l) => l.label).join('، ')}.`)],
        value: lost.length === 0 ? null : { fils: lost.reduce((t, l) => t + l.value, 0) },
        source: lost.length === 0 ? 'صافي ربح كل شهر' : `صافي ${lost.length === 1 ? lost[0]!.label : 'ربح الأشهر التي خسرت فيها'} ${yearOf(lost[0]!.date)}`,
        time: { bars: bars.map((b) => ({ ...b, shortLabel: monthShort(b.date), current: b.label === monthLabel(x.month.start), loss: b.value < 0 })) },
      };
    },
  },
  {
    n: 17, question: 'كم ربحت من يوم ما بلشت؟', keys: ['من يوم', 'بلشت'], shape: 'number',
    build: (s) => {
      const x = ctx(s);
      const first = saved(x.v).find((m) => m.op !== 'opening')?.date ?? SIM_TODAY;
      const profit = figuresIn(x, { start: first, end: SIM_TODAY }).netProfit;
      return {
        n: 17, shape: 'number',
        sentence: [w(`من أول حركة سجّلتها، ${agoWord(first)}.`)],
        value: { fils: profit }, source: `صافي الربح منذ ${dateText(first)}`,
      };
    },
  },
  {
    n: 18, question: 'كيف مشى ربحي يوم بيوم؟', keys: ['يوم', 'بيوم'], shape: 'time',
    build: (s) => {
      const v = viewOf(s);
      const bars: { label: string; value: number }[] = [];
      for (let i = 13; i >= 0; i -= 1) {
        const day = addDays(SIM_TODAY, -i);
        bars.push({ label: i === 0 ? 'اليوم' : dayWord(day), value: dayProfit(v, day) });
      }
      const total = bars.reduce((t, b) => t + b.value, 0);
      const last7 = bars.slice(-7).reduce((t, b) => t + b.value, 0);
      const top = bars.slice(0, -1).reduce((m, b) => (b.value > m.value ? b : m), bars[0]!);
      return {
        n: 18, shape: 'time',
        sentence: total > 0 && last7 >= total * 0.6 ? [w('أكثره جاء في الأسبوع الأخير.')] : [w(`أعلى ربح فيه ${top.label}.`)],
        value: { fils: total }, source: 'صافي ربح آخر 14 يوماً، يوماً بيوم',
        time: { bars: bars.map((b) => ({ ...b, current: b.label === 'اليوم' })) },
      };
    },
  },
  {
    n: 19, question: 'في مشتريات كبيرة مأثرة على ربح هالشهر؟', keys: ['مشتريات', 'كبيرة'], shape: 'text',
    build: (s) => {
      const x = ctx(s);
      const biggest = expenseRowsOf(x.v, x.month).sort((p2, q) => q.amount - p2.amount)[0];
      const strong = biggest !== undefined && x.now.netSales > 0 && biggest.amount >= 0.2 * x.now.netSales ? biggest : undefined;
      return {
        n: 19, shape: 'text',
        sentence:
          strong === undefined ? [w('لا مشتريات كبيرة هذا الشهر.')]
            : [w(`نعم: ${labelOf(strong.category ?? 'other')} بـ `), a(strong.amount), w('. بدونها كان ربحك '), a(x.now.netProfit + strong.amount), w('.')],
        value: { word: strong === undefined ? 'لا' : 'نعم' }, source: 'أكبر مصروف هذا الشهر مقابل مبيعاتك',
        action: strong === undefined ? undefined : { label: 'افتح الحركة', target: strong.id },
      };
    },
  },
  {
    n: 20, question: 'كم لازم أبيع عشان أغطي مصاريفي؟', keys: ['اغطي', 'مصاريفي'], shape: 'number',
    build: (s) => {
      const x = ctx(s);
      const live = PRODUCTS.filter((pr) => !pr.archived);
      const noCost = live.filter((pr) => productUnitCost(pr) === null).length;
      return {
        n: 20, shape: 'number',
        sentence: [w('هذا أقل مبلغ مبيعات في الشهر يغطي مصاريفك الثابتة.')],
        value: { fils: x.now.expenses },
        source:
          noCost === 0 ? `من ${countProducts(live.length)}. كل التكاليف معروفة`
            : `من ${countProducts(live.length)}. ${countProducts(noCost)} بلا تكلفة لم ${noCost === 1 ? 'يدخل' : noCost === 2 ? 'يدخلا' : 'تدخل'}`,
        action: noCost === 0 ? undefined : { label: 'أكمل التكلفة', target: 'screen:products' },
      };
    },
  },
];

function countProducts(n: number): string {
  return n === 1 ? 'منتج واحد' : n === 2 ? 'منتجان' : `${n} منتجات`;
}

/** سبب تغيّر الربح كلمة فصحى بسيطة — من تغيّر صافي المبيعات والمصاريف الفعلي. */
export function profitCause(dSales: number, dExpenses: number, up: boolean): string {
  if (dSales === 0 && dExpenses === 0) return 'لم تتغير مبيعاتك ولا مصاريفك';
  if (dSales > 0 && dExpenses < 0) return 'لأن مبيعاتك زادت ونقصت مصاريفك';
  if (dSales > 0 && dExpenses === 0) return 'لأن مبيعاتك زادت والمصاريف كما كانت';
  if (dSales > 0) return up ? 'لأن مبيعاتك زادت أكثر من مصاريفك' : 'لأن مصاريفك زادت أكثر مما زادت مبيعاتك';
  if (dSales === 0 && dExpenses < 0) return 'لأن مصاريفك نقصت والمبيعات كما كانت';
  if (dSales === 0) return 'لأن مصاريفك زادت والمبيعات كما كانت';
  if (dExpenses < 0) return up ? 'لأن مصاريفك نقصت أكثر مما نقصت مبيعاتك' : 'لأن مبيعاتك نقصت أكثر مما نقصت مصاريفك';
  if (dExpenses === 0) return 'لأن مبيعاتك نقصت والمصاريف كما كانت';
  return 'لأن مبيعاتك نقصت وزادت مصاريفك';
}

/** «ليش ربحي نزل أو زاد؟» — الجملة من التغيّر الفعلي للمبيعات والمصاريف. */
/** ربح فترة (هذا الشهر، أو الشهر الماضي بسؤال المتابعة): الجملة والرقم والتفصيل. */
function profitIn(s: Parameters<Question84['build']>[0], period: FollowPeriod): ReturnType<Question84['build']> {
  const x = ctx(s);
  const f = figuresOf(x, s, periodRange84(x, period));
  const name = period === 'thisMonth' ? 'هذا الشهر' : PERIOD_NAME[period];
  return {
    n: 11, shape: 'numberDetail',
    sentence: f.netProfit >= 0 ? [w(`ربحت ${name}.`)] : [w(`خسرت ${name}. مصاريفك أكثر من مبيعاتك.`)],
    value: { fils: f.netProfit }, source: rangeLabel84(x, period),
    list: { rows: [{ label: 'صافي المبيعات', amount: f.netSales }, { label: 'المصاريف', amount: f.expenses }] },
  };
}
export function compareProfit(s: Parameters<Question84['build']>[0]): ReturnType<Question84['build']> {
  const x = ctx(s);
  const now = x.now;
  const before = x.before;
  const diff = now.netProfit - before.netProfit;
  const dSales = now.netSales - before.netSales;
  const dExpenses = now.expenses - before.expenses;
  const up = diff > 0;
  const cause = profitCause(dSales, dExpenses, up);
  const unchanged = dSales === 0 && dExpenses === 0;
  // 403: أول شهر — لا شهر قبله يُقارن به
  const firstMonth = saved(x.v).every((m) => m.date >= x.month.start);
  if (firstMonth) return { n: 13, shape: 'compare', sentence: [w('هذا أول شهر لك. أقارنه بالشهر القادم حين ينتهي.')], value: null, source: 'هذا الشهر حتى اليوم' };
  // 402: خسارة هذا الشهر — الجملة تقولها، والسبب من المبيعات والمصاريف
  const lost = now.netProfit < 0;
  const lossCause = `لأن مبيعاتك ${dSales < 0 ? 'نزلت' : 'كما كانت'} ومصاريفك ${dExpenses > 0 ? 'زادت' : 'كما كانت'}`;
  return {
    n: 13, shape: 'compare',
    sentence: lost ? [w(`خسرت هذا الشهر، ${lossCause}.`)] : unchanged ? [w('ربحك كما كان: لم تتغير مبيعاتك ولا مصاريفك.')] : [w(`${up ? 'زاد' : 'نزل'}، ${cause}.`)],
    value: diff === 0 ? null : { fils: Math.abs(diff) }, source: lost ? `${monthLabel(x.month.start)} حتى اليوم` : `${diff > 0 ? 'زيادة' : 'نقص'} عن ${monthLabel(x.prev.start)}`,
    compare: {
      diff,
      a: { label: 'هذا الشهر', amount: now.netProfit },
      b: { label: monthLabel(x.prev.start), amount: before.netProfit },
      changes: [{ label: 'المبيعات', delta: dSales, direction: 'in' }, { label: 'المصاريف', delta: dExpenses, direction: 'out' }],
    },
  };
}
