/**
 * MICRO-R8 — ج. المبيعات (21–28) من حركات المشروع الحية.
 */
import { SIM_TODAY } from '../../data';
import type { Question84 } from './shared';
import { PERIOD_NAME, THIS_WEEK, addDays, c, ctx, daySales, inRange, monthLabel, ordersCount, periodRange84, salesRowsOf, ordersPart, saved, sumOf, viewOf, w } from './shared';

// 505: أسماء الأيام كما في التصميم (بلا أداة التعريف)
const DAY_NAMES = ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'];

export const C_SALES: Question84[] = [
  {
    n: 21, question: 'كم بعت اليوم؟ ومبارح؟', keys: ['بعت', 'اليوم'], shape: 'compare',
    build: (s) => {
      const v = viewOf(s);
      const today = daySales(v, SIM_TODAY);
      const yesterday = daySales(v, addDays(SIM_TODAY, -1));
      return {
        n: 21, shape: 'compare',
        sentence: [w(today > yesterday ? 'بعت اليوم أكثر من أمس.' : today < yesterday ? 'بعت اليوم أقل من أمس.' : 'بعت اليوم مثل أمس.')],
        value: today === yesterday ? null : { fils: Math.abs(today - yesterday) }, source: 'مبيعات اليوم وأمس',
        compare: { diff: today - yesterday, a: { label: 'اليوم', amount: today }, b: { label: 'أمس', amount: yesterday } },
      };
    },
  },
  {
    n: 22, question: 'كم بعت هالأسبوع؟', keys: ['بعت', 'الاسبوع'], shape: 'numberDetail',
    // البند 4: «وبالأسبوع الماضي؟»، «ومبارح؟»… — البيع على الفترة الجديدة
    followUp: (s, _param, period) => {
      const rows = salesRowsOf(viewOf(s), periodRange84(ctx(s), period));
      const direct = rows.filter((m) => m.op === 'sale');
      const delivered = rows.filter((m) => m.op !== 'sale');
      const total = sumOf(direct) + sumOf(delivered);
      return {
        n: 22, shape: 'numberDetail',
        sentence: [c(rows.length), w(' حركات.')],
        value: total === 0 ? null : { fils: total }, source: `بيع مباشر وطلبات مسلّمة ${period === 'thisWeek' ? 'هذا الأسبوع' : PERIOD_NAME[period]}`,
        list: { rows: [{ label: 'بيع مباشر', amount: sumOf(direct) }, { label: 'طلبات مسلّمة', amount: sumOf(delivered) }] },
      };
    },
    build: (s) => {
      const rows = salesRowsOf(viewOf(s), THIS_WEEK);
      const direct = rows.filter((m) => m.op === 'sale');
      const delivered = rows.filter((m) => m.op !== 'sale');
      const total = sumOf(direct) + sumOf(delivered);
      return {
        n: 22, shape: 'numberDetail',
        sentence: [c(rows.length), w(' حركات.')],
        value: total === 0 ? null : { fils: total }, source: 'بيع مباشر وطلبات مسلَّمة هذا الأسبوع',
        list: { rows: [{ label: 'بيع مباشر', amount: sumOf(direct) }, { label: 'طلبات مسلّمة', amount: sumOf(delivered) }] },
      };
    },
  },
  {
    n: 23, question: 'مبيعاتي طالعة ولا نازلة؟', keys: ['طالعة', 'نازلة'], shape: 'compare',
    build: (s) => {
      const x = ctx(s);
      const now = x.now.netSales;
      const before = x.before.netSales;
      return {
        n: 23, shape: 'compare',
        sentence: [w(now > before ? 'طالعة.' : now < before ? 'نازلة.' : 'مثل الشهر الماضي.')],
        value: now === before ? null : { fils: Math.abs(now - before) }, source: `مبيعات هذا الشهر و${monthLabel(x.prev.start)}`,
        compare: { diff: now - before, a: { label: 'هذا الشهر', amount: now }, b: { label: monthLabel(x.prev.start), amount: before } },
      };
    },
  },
  {
    n: 24, question: 'شو أكثر يوم ببيع فيه؟', keys: ['اكثر', 'يوم', 'ببيع'], shape: 'time',
    build: (s) => {
      const v = viewOf(s);
      // كما في الصورة 505: الطلبات المسلَّمة في آخر 3 أشهر، كل طلب في يوم موعده.
      const since = addDays(SIM_TODAY, -90);
      const dated = saved(v)
        .filter((m) => m.op === 'deliver' && m.type === 'in' && m.date >= since && m.linkedOrderId !== undefined)
        .map((m) => v.orders.find((o) => o.id === m.linkedOrderId))
        .filter((o): o is NonNullable<typeof o> => o !== undefined && o.dueDate !== null);
      const count = new Array<number>(7).fill(0);
      for (const o of dated) count[new Date(`${o.dueDate}T00:00:00Z`).getUTCDay()]! += 1;
      const topIndex = count.indexOf(Math.max(...count));
      const share = dated.length > 0 ? count[topIndex]! / dated.length : 0;
      const shareWord = share >= 0.3 ? 'ثلث' : share >= 0.15 ? 'ربع' : share >= 0.08 ? 'خُمس' : 'جزءاً من';
      return {
        n: 24, shape: 'time',
        sentence: dated.length === 0 ? [w('لا طلبات بموعد بعد.')] : [w(`${DAY_NAMES[topIndex]}.`), w(` تسلّم فيه ${shareWord} طلباتك.`)],
        value: null, source: 'الطلبات المسلَّمة في آخر 3 أشهر، كل طلب في يوم موعده',
        time: { bars: DAY_NAMES.map((label, i) => ({ label, value: count[i]!, current: i === topIndex })), hint: 'عدد الطلبات المسلّمة في آخر 3 أشهر.', counts: true },
      };
    },
  },
  {
    n: 25, question: 'كم معدل الطلب عندي؟', keys: ['معدل', 'الطلب'], shape: 'number',
    build: (s) => {
      const priced = viewOf(s).orders.filter((o) => typeof o.price === 'number' && o.price > 0);
      const avg = priced.length > 0 ? Math.round(priced.reduce((t, o) => t + (o.price ?? 0), 0) / priced.length) : null;
      return {
        n: 25, shape: 'number',
        // 102: الجملة كما في التصميم، وزر «أضف طلباً» يصنع البيانات الناقصة
        sentence: avg === null ? [w('لم تسلّم أي طلب له سعر بعد، فلا معدل أحسبه.')] : [w('تقريباً، من كل الطلبات التي لها سعر.')],
        value: avg === null ? null : { fils: avg },
        source: `معدل ${ordersCount(priced.length)}`,
        ...(avg === null ? { action: { label: 'أضف طلباً', target: 'newOrder' } } : {}),
      };
    },
  },
  {
    n: 26, question: 'كم طلب سلمت هالشهر؟', keys: ['سلمت', 'هالشهر'], shape: 'number',
    // البند 4: «وبالشهر الماضي؟» — العدد على الفترة الجديدة
    followUp: (s, _param, period) => {
      const x = ctx(s);
      const r = periodRange84(x, period);
      const count = saved(x.v).filter((m) => m.op === 'deliver' && m.type === 'in' && inRange(m.date, r)).length;
      return { n: 26, shape: 'number', sentence: [...ordersPart(count), w(period === 'thisMonth' ? ' سلمتها هذا الشهر.' : ` سلمتها ${PERIOD_NAME[period]}.`)], value: { word: ordersCount(count) }, source: `الطلبات المسلّمة ${period === 'thisMonth' ? 'هذا الشهر' : PERIOD_NAME[period]}` };
    },
    build: (s) => {
      const x = ctx(s);
      const delivered = saved(x.v).filter((m) => m.op === 'deliver' && m.type === 'in');
      const count = delivered.filter((m) => inRange(m.date, x.month)).length;
      const before = delivered.filter((m) => inRange(m.date, x.prev)).length;
      return {
        n: 26, shape: 'number',
        sentence: [w(count >= before ? 'سلّمت أكثر من الشهر الماضي.' : 'سلّمت أقل من الشهر الماضي.')],
        value: { word: ordersCount(count) }, source: 'الطلبات المسلَّمة هذا الشهر',
      };
    },
  },
  {
    n: 27, question: 'كم خصمت أو رجّعت؟', keys: ['خصمت'], shape: 'number',
    build: (s) => {
      const x = ctx(s);
      const out = saved(x.v).filter((m) => inRange(m.date, x.month) && m.type === 'out');
      const returns = sumOf(out.filter((m) => m.op === 'return'));
      const discounts = sumOf(out.filter((m) => m.op === 'cancelSale' || m.op === 'priceCorrection' || m.op === 'writeoff'));
      const total = returns + discounts;
      return {
        n: 27, shape: 'number',
        sentence: total === 0 ? [w('لا خصومات ولا مرتجعات هذا الشهر.')] : [w(returns >= discounts ? 'أكثره مرتجعات.' : 'أكثره خصومات.')],
        value: total === 0 ? null : { fils: total }, source: 'المرتجع والخصومات هذا الشهر',
        list: { rows: [{ label: 'مرتجعات', amount: returns }, { label: 'خصومات', amount: discounts }] },
      };
    },
  },
  {
    n: 28, question: 'شو أكبر طلب بعته؟', keys: ['اكبر', 'طلب', 'بعته'], shape: 'list',
    build: (s) => {
      const ranked = viewOf(s).orders
        .filter((o) => typeof o.price === 'number' && o.price > 0 && o.status !== 'cancelled')
        .sort((p, q) => (q.price ?? 0) - (p.price ?? 0));
      const first = ranked[0];
      const rows = ranked.slice(1, 5).map((o) => ({ id: o.id, label: o.content, caption: o.customer, amount: o.price, target: o.id }));
      return {
        n: 28, shape: 'list',
        sentence: first === undefined ? [w('لا طلب مسعّر بعد.')] : [w(`طلب ${first.customer}.`)],
        value: null, source: 'طلبات لها سعر، الأكبر أولاً',
        list: first === undefined ? { rows } : { rows, first: { id: first.id, label: first.content, caption: first.customer, amount: first.price, target: first.id } },
        action: first === undefined ? undefined : { label: 'افتح الطلب', target: first.id },
      };
    },
  },
];
