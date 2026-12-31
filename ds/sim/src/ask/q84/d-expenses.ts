/**
 * MICRO-R8 — د. المصاريف (29–37): تصنيفات المصروف من القائمة الواحدة
 * (EXPENSE_CATEGORIES) وحركات المشروع الحية، بم periodFigures نفسها.
 */
import type { Question84 } from './shared';
import { MONTH_START, byCategory, categoryRows, countText, ctx, dayWord, daysSince, expenseRowsOf, labelOf, monthLabel, rankedCategories, saved, sumOf, viewOf, w, PERIOD_NAME, periodRange84 } from './shared';

const totalOf = (by: Map<string, number>): number => [...by.values()].reduce((t, x) => t + x, 0);

export const D_EXPENSES: Question84[] = [
  {
    n: 29, question: 'كم صرفت هالشهر؟', keys: ['صرفت', 'هالشهر'], shape: 'numberDetail',
    // البند 4: «وبالشهر الماضي؟» — المصاريف على الفترة الجديدة
    followUp: (s, _param, period) => {
      const x = ctx(s);
      const r = periodRange84(x, period);
      const by = byCategory(x.v, r);
      const top = rankedCategories(by)[0];
      const name = period === 'thisMonth' ? 'هذا الشهر' : PERIOD_NAME[period];
      return {
        n: 29, shape: 'numberDetail',
        sentence: top === undefined ? [w(`لا مصاريف ${name}.`)] : [w(`أكثره على ${labelOf(top[0])}.`)],
        value: { fils: totalOf(by) }, source: `مصاريف ${name} حسب نوعها، الأكبر أولاً`,
        list: { rows: categoryRows(by) },
      };
    },
    build: (s) => {
      const x = ctx(s);
      const by = byCategory(x.v, x.month);
      const top = rankedCategories(by)[0];
      return {
        n: 29, shape: 'numberDetail',
        sentence: top === undefined ? [w('لا مصاريف هذا الشهر.')] : [w(`أكثره على ${labelOf(top[0])}.`)],
        value: { fils: totalOf(by) }, source: 'مصاريف هذا الشهر حسب نوعها، الأكبر أولاً',
        list: { rows: categoryRows(by) },
      };
    },
  },
  {
    n: 30, question: 'على شو بصرف أكثر إشي؟', keys: ['بصرف', 'اكثر'], shape: 'numberDetail',
    build: (s) => {
      const x = ctx(s);
      const by = byCategory(x.v, x.month);
      const top = rankedCategories(by)[0];
      const total = totalOf(by);
      if (top === undefined || total === 0) {
        return { n: 30, shape: 'numberDetail', sentence: [w('لا مصاريف هذا الشهر.')], value: null, source: 'مصاريف هذا الشهر حسب نوعها، الأكبر أولاً' };
      }
      const share = top[1] / total;
      const shareWord = share >= 0.45 ? 'نصف مصاريفك تقريباً.' : share >= 0.2 ? 'خُمس مصاريفك.' : 'جزء من مصاريفك.';
      return {
        n: 30, shape: 'numberDetail',
        sentence: [w(labelOf(top[0])), w(`. ${shareWord}`)],
        value: { fils: top[1] }, source: 'مصاريف هذا الشهر حسب نوعها، الأكبر أولاً',
        list: { rows: categoryRows(by) },
      };
    },
  },
  {
    n: 31, question: 'شو المصروف اللي زاد؟', keys: ['المصروف', 'زاد'], shape: 'compare',
    build: (s) => {
      const x = ctx(s);
      const now = byCategory(x.v, x.month);
      const before = byCategory(x.v, x.prev);
      const changes = [...new Set([...now.keys(), ...before.keys()])]
        .map((k) => ({ label: labelOf(k), delta: (now.get(k) ?? 0) - (before.get(k) ?? 0), direction: 'out' as const }))
        .sort((p, q) => q.delta - p.delta);
      const top = changes[0];
      return {
        n: 31, shape: 'compare',
        sentence: top === undefined || top.delta <= 0 ? [w('لا نوع زاد هذا الشهر.')] : [w(`${top.label} زادت أكثر من غيرها.`)],
        value: top === undefined || top.delta <= 0 ? null : { fils: top.delta }, source: `مصاريف كل نوع في هذا الشهر و${monthLabel(x.prev.start)}`,
        compare: {
          diff: top?.delta ?? null,
          a: { label: 'هذا الشهر', amount: totalOf(now) },
          b: { label: monthLabel(x.prev.start), amount: totalOf(before) },
          changes,
        },
      };
    },
  },
  {
    n: 32, question: 'كم بصرف باليوم؟', keys: ['بصرف', 'باليوم'], shape: 'number',
    build: (s) => {
      const x = ctx(s);
      const days = daysSince(MONTH_START) + 1;
      const total = totalOf(byCategory(x.v, x.month));
      return {
        n: 32, shape: 'number',
        sentence: total === 0 ? [w('لا مصاريف هذا الشهر بعد.')] : [w('تقريباً، من مصاريف هذا الشهر.')],
        value: { fils: Math.round(total / days) }, source: `مصاريف هذا الشهر على ${days} يوماً`,
      };
    },
  },
  {
    n: 33, question: 'كم دفعت على المواد؟ (أو الإيجار، الغاز، الإعلانات…)', keys: ['دفعت', 'على'], shape: 'number',
    // param = نوع المصروف الذي كتبه المستخدم؛ إلا فالافتراضي «مواد وتغليف».
    build: (s, param) => {
      const x = ctx(s);
      const category = param ?? 'materials_packaging';
      const total = sumOf(expenseRowsOf(x.v, x.month).filter((m) => (m.category ?? 'other') === category));
      return {
        n: 33, shape: 'number',
        sentence: total === 0 ? [w(`لم تنفق على ${labelOf(category)} هذا الشهر.`)] : [w(`دفعت هذا على ${labelOf(category)} هذا الشهر.`)],
        value: total === 0 ? null : { fils: total }, source: `${labelOf(category)} هذا الشهر`,
        action: { label: 'اعرض الحركات', target: `expense:${category}` },
      };
    },
  },
  {
    n: 34, question: 'كم كلفني توصيل الطلبات؟', keys: ['توصيل'], shape: 'number',
    build: (s) => {
      const x = ctx(s);
      const rows = expenseRowsOf(x.v, x.month).filter((m) => m.op === 'saleDeliveryCost');
      const total = sumOf(rows);
      return {
        n: 34, shape: 'number',
        sentence: total === 0 ? [w('لا توصيل هذا الشهر.')] : [w('دفعت هذا على توصيل الطلبات هذا الشهر.')],
        value: total === 0 ? null : { fils: total },
        source: `من ${countText(rows.length, 'توصيلة واحدة', 'توصيلتين', 'توصيلات', 'توصيلة')}`,
      };
    },
  },
  {
    n: 35, question: 'شو أكبر 5 مصاريف؟', keys: ['اكبر', '5', 'مصاريف'], shape: 'list',
    build: (s) => {
      const x = ctx(s);
      const ranked = [...expenseRowsOf(x.v, x.month)].sort((p, q) => q.amount - p.amount);
      const rows = ranked.slice(0, 5).map((m) => ({
        id: m.id, label: `${labelOf(m.category ?? 'other')} ${dayWord(m.date)}`, caption: m.party ?? undefined, amount: m.amount, target: m.id,
      }));
      return {
        n: 35, shape: 'list',
        sentence: ranked[0] === undefined ? [w('لا مصاريف هذا الشهر.')] : [w(`أكبرها ${labelOf(ranked[0].category ?? 'other')} ${dayWord(ranked[0].date)}.`)],
        value: null, source: 'أكبر مصاريف هذا الشهر',
        list: { rows },
        action: ranked[0] === undefined ? undefined : { label: 'افتح الحركة', target: ranked[0].id },
      };
    },
  },
  {
    n: 36, question: 'كم دفعت من جيبي للمشروع؟', keys: ['جيبي'], shape: 'numberDetail',
    build: (s) => {
      const v = viewOf(s);
      const deposits = saved(v).filter((m) => m.op === 'deposit' && m.type === 'in');
      const returned = sumOf(saved(v).filter((m) => m.op === 'withdraw' && (m.note ?? '').includes('إرجاع')));
      const total = sumOf(deposits) - returned;
      return {
        n: 36, shape: 'numberDetail',
        sentence: total <= 0 ? [w('لا شيء من فلوسك في المشروع الآن.')] : [w('دفعت هذا من فلوسك، ولم ترجعه بعد.')],
        value: { fils: Math.max(total, 0) }, source: 'ما وضعته من فلوسك في المشروع ولم ترجعه',
        list: { rows: deposits.map((m) => ({ id: m.id, label: dayWord(m.date), caption: m.note || undefined, amount: m.amount, target: m.id })) },
      };
    },
  },
  {
    n: 37, question: 'الإعلانات زادت مبيعاتي؟', keys: ['الاعلانات'], shape: 'compare',
    build: (s) => {
      const x = ctx(s);
      const adsNow = byCategory(x.v, x.month).get('ads') ?? 0;
      const adsBefore = byCategory(x.v, x.prev).get('ads') ?? 0;
      const salesNow = x.now.netSales;
      const salesBefore = x.before.netSales;
      const both = adsNow > adsBefore && salesNow > salesBefore;
      return {
        n: 37, shape: 'compare',
        // 405: لا رقم كبير ولا قول بالسبب — عنوانان (الإعلانات، المبيعات) وتحتهما صندوقا الفترتين
        sentence: [w(both ? 'زاد الاثنان معاً. لا أعرف إن كان الإعلان هو السبب.' : 'لا أرى زيادة في الاثنين معاً. لا أعرف إن كان الإعلان هو السبب.')],
        value: null, source: `الإعلانات والمبيعات: هذا الشهر و${monthLabel(x.prev.start)}`,
        pairs: [
          { title: 'الإعلانات', a: { label: 'هذا الشهر', amount: adsNow }, b: { label: monthLabel(x.prev.start), amount: adsBefore } },
          { title: 'المبيعات', a: { label: 'هذا الشهر', amount: salesNow }, b: { label: monthLabel(x.prev.start), amount: salesBefore } },
        ],
      };
    },
  },
];
