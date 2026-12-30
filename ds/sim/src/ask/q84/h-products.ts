/**
 * MICRO-R8 — ح. المنتجات والأسعار (61–69): من بنود الطلبات وتكاليف
 * المنتجات. الربح هنا «متوقع» من السعر والتكلفة، ولا يُقال ربحاً حقيقياً.
 */
import { PRODUCTS, SIM_TODAY, productUnitCost } from '../../data';
import type { Question84 } from './shared';
import { ITEMS, addDays, agoWord, countText, productNamed, soldByProduct, viewOf, w } from './shared';

const PIECES = ['قطعة واحدة', 'قطعتان', 'قطع', 'قطعة'];
const withProfit = (p: { profit: number | null }) => p.profit !== null;

export const H_PRODUCTS: Question84[] = [
  {
    n: 61, question: 'شو أكثر منتج مبيعاً؟', keys: ['اكثر', 'منتج', 'مبيعا'], shape: 'list',
    build: (s) => {
      const ranked = soldByProduct(viewOf(s)).sort((p, q) => q.qty - p.qty);
      const top = ranked[0];
      return {
        n: 61, shape: 'list',
        sentence: top === undefined ? [w('لا مبيعات مسجّلة بعد.')] : [w(`${top.name}.`)],
        value: null, source: 'كم بيع من كل منتج في طلباتك، الأكثر مبيعاً أولاً',
        list: { rows: ranked.slice(0, 5).map((p) => ({ id: p.id, label: p.name, caption: countText(p.qty, PIECES[0]!, PIECES[1]!, PIECES[2]!, PIECES[3]!), amount: p.revenue, target: p.id })) },
      };
    },
  },
  {
    n: 62, question: 'شو أكثر منتج بربّحني؟', keys: ['بربحني'], shape: 'list',
    build: (s) => {
      const ranked = soldByProduct(viewOf(s)).filter(withProfit).sort((p, q) => (q.profit ?? 0) - (p.profit ?? 0));
      const top = ranked[0];
      return {
        n: 62, shape: 'list',
        sentence: top === undefined ? [w('لا ربح متوقع يُحسب قبل أن تكتب التكاليف.')] : [w(`${top.name}. هذا ربح متوقع، من السعر والتكلفة.`)],
        value: null, source: 'الربح المتوقع من السعر والتكلفة، الأكبر أولاً',
        list: { rows: ranked.slice(0, 5).map((p) => ({ id: p.id, label: p.name, caption: 'ربح متوقع', amount: p.profit, target: p.id })) },
      };
    },
  },
  {
    n: 63, question: 'شو ببيع كثير وربحه قليل؟', keys: ['كثير', 'قليل'], shape: 'list',
    build: (s) => {
      const sold = soldByProduct(viewOf(s))
        .filter((p) => p.qty >= 2 && p.margin !== null && p.margin < 0.15)
        .sort((p, q) => q.qty - p.qty);
      const top = sold[0];
      return {
        n: 63, shape: 'list',
        sentence: top === undefined ? [w('لا منتج يُباع كثيراً وربحه قليل.')] : [w(`${top.name}. يُباع كثيراً، وربحه المتوقع قليل.`)],
        value: null, source: 'كم بيع من كل منتج وربح الحبة المتوقع منه',
        list: { rows: sold.slice(0, 5).map((p) => ({ id: p.id, label: p.name, caption: countText(p.qty, PIECES[0]!, PIECES[1]!, PIECES[2]!, PIECES[3]!), amount: p.profit, target: p.id })) },
        action: top === undefined ? undefined : { label: 'جرّب سعراً آخر', target: `trial:${top.id}` },
      };
    },
  },
  {
    n: 64, question: 'كم بربح بالحبة من [منتج]؟', keys: ['بالحبه'], shape: 'number',
    build: (_s, param) => {
      const p = productNamed(param);
      if (p === undefined) return { n: 64, shape: 'number', sentence: [w('لا منتج بهذا الاسم عندك.')], value: null, source: 'السعر ناقص التكلفة' };
      const cost = productUnitCost(p);
      if (cost === null) {
        return { n: 64, shape: 'number', sentence: [w(`لا أعرف تكلفة «${p.name}» بعد.`)], value: null, source: 'السعر ناقص التكلفة', action: { label: 'أضف التكلفة', target: `product:${p.id}` } };
      }
      return { n: 64, shape: 'number', sentence: [w('هذا ربحك المتوقع من الحبة.')], value: { fils: p.unitPrice - cost }, source: `السعر ناقص التكلفة (${p.name})` };
    },
  },
  {
    n: 65, question: 'شو المنتجات اللي ما انباعت من شهر؟', keys: ['انباعت'], shape: 'list',
    build: (s) => {
      const sold = new Map(soldByProduct(viewOf(s)).map((p) => [p.id, p]));
      const stale = PRODUCTS.filter((p) => !p.archived).filter((p) => {
        const last = sold.get(p.id)?.last;
        return last === undefined || last === '' || last < addDays(SIM_TODAY, -30);
      });
      return {
        n: 65, shape: 'list',
        sentence: stale.length === 0 ? [w('كل المنتجات بيعت خلال شهر.')] : [w(`${countText(stale.length, ITEMS[0], ITEMS[1], ITEMS[2], ITEMS[3])} لم تُبع منذ شهر.`)],
        value: null, source: 'آخر بيع لكل منتج من طلباتك',
        list: {
          rows: stale.slice(0, 5).map((p) => {
            const last = sold.get(p.id)?.last;
            return { id: p.id, label: p.name, caption: last === undefined || last === '' ? 'لم تُبع' : `آخر بيع ${agoWord(last)}`, amount: null, target: p.id };
          }),
          ...(stale.length > 5 ? { more: { label: `كل المنتجات (${stale.length})`, count: stale.length } } : {}),
        },
      };
    },
  },
  {
    n: 66, question: 'شو أغلى مكوّن بهالمنتج؟', keys: ['اغلي', 'مكون'], shape: 'list',
    build: (_s, param) => {
      const p = productNamed(param, true);
      if (p === undefined) return { n: 66, shape: 'list', sentence: [w('لا أعرف مكونات هذا المنتج.')], value: null, source: `تكلفة مكوّنات ${param ?? 'المنتج'}، الأغلى أولاً` };
      const parts = [...p.components].sort((x, y) => y.cost - x.cost);
      const total = productUnitCost(p) ?? 0;
      const top = parts[0];
      if (top === undefined) return { n: 66, shape: 'list', sentence: [w('لا أعرف مكونات هذا المنتج.')], value: null, source: `تكلفة مكوّنات ${p.name}، الأغلى أولاً` };
      return {
        n: 66, shape: 'list',
        sentence: [w(`${top.name}. ${top.cost * 3 >= total ? 'ثلث التكلفة تقريباً.' : 'أغلى مكوناته.'}`)],
        value: null, source: `تكلفة مكوّنات ${p.name}، الأغلى أولاً`,
        list: { rows: parts.map((cm) => ({ label: cm.name, amount: cm.cost })) },
      };
    },
  },
  {
    n: 67, question: 'لو غلي مكوّن، كم بصير ربحي؟', keys: ['غلي'], shape: 'trial',
    build: (_s, param) => {
      const p = productNamed(param, true);
      return {
        n: 67, shape: 'trial',
        sentence: [w('اكتب السعر الجديد للمكوّن.')],
        value: null, source: `تكلفة مكوّنات ${p?.name ?? 'المنتج'} وسعره`, trial: { kind: 'markup' },
        action: p === undefined ? { label: 'أضف التكلفة', target: 'screen:products' } : undefined,
      };
    },
  },
  {
    n: 68, question: 'بكم أبيع عشان أربح 30%؟', keys: ['اربح', '30'], shape: 'trial',
    build: () => {
      const known = PRODUCTS.some((p) => !p.archived && productUnitCost(p) !== null);
      return {
        n: 68, shape: 'trial',
        sentence: [w('جرّب النسبة، والسعر يتغير معك.')],
        value: null, source: 'تكلفة المنتج وسعره', trial: { kind: 'margin' },
        action: known ? undefined : { label: 'أضف التكلفة', target: 'screen:products' },
      };
    },
  },
  {
    n: 69, question: 'شو المنتجات اللي ما حطيت تكلفتها؟', keys: ['تكلفتها'], shape: 'list',
    build: (s) => {
      const noCost = (s.products ?? PRODUCTS).filter((p) => !p.archived && productUnitCost(p) === null);
      return {
        n: 69, shape: 'list',
        sentence: [w(`${countText(noCost.length, ITEMS[0], ITEMS[1], ITEMS[2], ITEMS[3])}. لا أعرف ربحك منها قبل أن تكتب تكلفتها.`)],
        value: null, source: 'منتجات بلا تكلفة',
        list: {
          // 307: صف المنتج بلا خانة قيمة (لا مبلغ له هنا)
          rows: noCost.slice(0, 5).map((p) => ({ id: p.id, label: p.name, target: p.id })),
          ...(noCost.length > 5 ? { more: { label: `كل المنتجات (${noCost.length})`, count: noCost.length } } : {}),
        },
      };
    },
  },
];
