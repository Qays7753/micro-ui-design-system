/**
 * MICRO-R8 — أسئلة إلى جانب الـ84:
 * - خيارا فترة «مبيعات الشهر الماضي؟» (تشرين الأول أو آخر 30 يوماً)؛
 * - «أسئلة لا يعرف مايكرو جوابها» (QUESTIONS.md، آخرها): شكل نص — جملة
 *   صادقة، ثم أقرب شيء يعرفه، ولا تذهب إلى المساعد الذكي أبداً.
 */
import { PRODUCTS, SIM_TODAY, productUnitCost } from '../../data';
import type { Question84 } from './shared';
import { normalizeArabic as norm } from '../normalize';
import { LAST30, a, agoWord, ctx, figuresIn, inRange, monthLabel, openFor, oldestFirst, saved, statusOf, sumOf, viewOf, w } from './shared';

const lastDayOf = (monthStart: string): string => {
  const x = new Date(`${monthStart}T00:00:00Z`);
  x.setUTCMonth(x.getUTCMonth() + 1);
  x.setUTCDate(0);
  return x.toISOString().slice(0, 10);
};

/** بائع الشهر الكامل: صافي مبيعاته من حساب المؤشرات نفسه. */
function salesOfRange(s: Parameters<Question84['build']>[0], n: number, label: string, start: string, end: string): ReturnType<Question84['build']> {
  const net = figuresIn(ctx(s), { start, end }).netSales;
  return {
    n, shape: 'number',
    sentence: [w(`صافي مبيعات ${label}: `), a(net), w('.')],
    value: { fils: net }, source: `${label} (${start} إلى ${end}) — صافي المرتجعات والخصومات`,
  };
}

export const X_PERIOD: Question84[] = [
  { n: 85, question: 'مبيعات تشرين الأول؟', keys: ['مبيعات', 'تشرين', 'الاول'], shape: 'number', build: (s) => salesOfRange(s, 85, monthLabel(ctx(s).prev.start), ctx(s).prev.start, ctx(s).prev.end) },
  { n: 86, question: 'مبيعات آخر 30 يوماً؟', keys: ['مبيعات', 'اخر', '30'], shape: 'number', build: (s) => salesOfRange(s, 86, 'آخر 30 يوماً', LAST30.start, LAST30.end) },
];

export const X_UNKNOWN: Question84[] = [
  {
    n: 90, question: 'كم ضل عندي بالمخزون؟', keys: ['ضل', 'مخزون'], shape: 'text',
    build: () => ({ n: 90, shape: 'text', sentence: [w('لا أتابع المخزون.')], value: null, source: 'سؤال: شو أكثر منتج مبيعاً؟', nearest: 'شو أكثر منتج مبيعاً؟' }),
  },
  {
    n: 91, question: 'كم ربحي الحقيقي من كل منتج؟', keys: ['ربحي', 'الحقيقي', 'منتج'], shape: 'text',
    build: () => ({ n: 91, shape: 'text', sentence: [w('أعرف الربح المتوقع فقط، من السعر والتكلفة.')], value: null, source: 'قائمة السؤال 62', nearest: 'شو أكثر منتج بربّحني؟' }),
  },
  {
    n: 92, question: 'متى رح يدفعلي فلان؟', keys: ['متى', 'يدفعلي'], shape: 'text',
    build: (s, param) => {
      const key = norm(param ?? '');
      const hers = oldestFirst(openFor(viewOf(s)).filter((d) => key !== '' && norm(d.party).includes(key)));
      const first = hers[0];
      if (first === undefined) return { n: 92, shape: 'text', sentence: [w('لا أعرف متى يدفع، ولا دين بهذا الاسم عندك.')], value: null, source: 'الديون لك' };
      return {
        n: 92, shape: 'text',
        sentence: [w('لا أعرف متى يدفع. دينه '), w(agoWord(first.since)), w('.')],
        value: null, source: 'دينه عندك — عمره من تاريخ فتحه',
        list: { rows: hers.map((d) => ({ id: d.id, label: d.party, amount: d.remaining, target: d.id })) },
        action: { label: 'سجّل تحصيل', target: `collect:${first.id}` },
      };
    },
  },
  {
    n: 93, question: 'كم دفعت رواتب؟', keys: ['دفعت', 'رواتب'], shape: 'number',
    // نوع «رواتب وأجور» موجود في قائمة المصروف منذ 29/12 — فالجواب محسوب لا معتذِر.
    build: (s) => {
      const x = ctx(s);
      const total = sumOf(saved(x.v).filter((m) => inRange(m.date, x.month) && m.type === 'out' && m.category === 'salaries'));
      return {
        n: 93, shape: 'number',
        sentence: total === 0 ? [w('لم تنفق على رواتب وأجور هذا الشهر.')] : [w('دفعت هذا على رواتب وأجور هذا الشهر.')],
        value: total === 0 ? null : { fils: total }, source: 'رواتب وأجور، هذا الشهر',
      };
    },
  },
  {
    n: 94, question: 'ليش الزبون رجّع الطلب؟', keys: ['ليش', 'رجع', 'الطلب'], shape: 'text',
    build: (s) => {
      const returns = saved(viewOf(s)).filter((m) => m.op === 'return').sort((p, q) => q.date.localeCompare(p.date));
      const last = returns[0];
      return {
        n: 94, shape: 'text',
        sentence:
          last === undefined ? [w('لا مرتجعات بعد.')]
            : (last.note ?? '') === '' ? [w('لم تكتب سبباً مع المرتجع.')]
              : [w(`كتبت معه: «${last.note}».`)],
        value: null, source: 'المرتجع',
        list: { rows: returns.slice(0, 5).map((m) => ({ id: m.id, label: m.party ?? 'مرتجع', amount: m.amount, target: m.id })) },
        action: last === undefined ? undefined : { label: 'افتح الحركة', target: last.id },
      };
    },
  },
  {
    n: 95, question: 'أسعاري مناسبة مقارنة بغيري؟', keys: ['اسعاري', 'بغيري'], shape: 'text',
    build: () => ({
      n: 95, shape: 'text',
      sentence: [w('لا أعرف أسعار غيرك. أقارن سعرك بتكلفتك فقط.')],
      value: null, source: 'ربح الحبة لكل منتج (متوقع، من السعر والتكلفة)',
      list: { rows: PRODUCTS.filter((p) => !p.archived && productUnitCost(p) !== null).map((p) => ({ id: p.id, label: p.name, amount: p.unitPrice - (productUnitCost(p) ?? 0), target: p.id })) },
    }),
  },
  {
    n: 96, question: 'كم رح أربح الشهر الجاي؟', keys: ['اربح', 'الشهر', 'الجاي'], shape: 'text',
    build: (s) => {
      const v = viewOf(s);
      const nextStart = lastDayOf(SIM_TODAY.slice(0, 8) + '01');
      const nextEnd = lastDayOf(nextStart);
      const upcoming = v.orders.filter((o) => statusOf(o) === 'scheduled' && o.dueDate !== null && o.dueDate >= nextStart && o.dueDate <= nextEnd);
      const due = (s.paymentSchedules ?? []).filter((p) => p.stoppedOn === null).map((p) => p.amount);
      return {
        n: 96, shape: 'text',
        sentence: [w('لا أتوقع الربح. هذا ما هو مسجّل للشهر القادم.')],
        value: null, source: 'الطلبات القادمة، الدفعات',
        list: {
          rows: [
            { label: 'طلبات الشهر القادم', amount: upcoming.reduce((t, o) => t + (o.price ?? 0), 0), target: 'screen:today' },
            { label: 'دفعات الشهر القادم', amount: due.reduce((t, amount) => t + amount, 0), target: 'screen:moneyReview' },
          ],
        },
      };
    },
  },
];
