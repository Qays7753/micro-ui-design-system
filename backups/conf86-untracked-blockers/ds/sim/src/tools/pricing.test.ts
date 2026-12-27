/**
 * الأداة 1 «التكلفة والسعر» — الدوال النقية (MICRO-TOOLS-1.0 §5 مع
 * قرارات المالك 2026-12-22 التي تتقدم على المواصفة عند التعارض):
 * - المال بالفلس عدداً صحيحاً، والتقريب نصف لأعلى إلى أقرب فلس.
 * - وقت العمل مرة واحدة للحساب كله لا للوحدة: «دقائق العمل للكمية
 *   كلها» (قرار المالك في البند 11).
 * - «إيرادات أخرى» و«مصاريف أخرى» أكثر من سطر (المبلغ لازم والوصف
 *   اختياري) — تصحيح المنسّق على المواصفة.
 * - الزيادة على التكلفة تقبل فوق 100%، والهامش 100% فأكثر مرفوض،
 *   ونسبة الخصم والعمولة بين 0 و100.
 *
 * معايير القسم 7 من 17 إلى 24 أساس هذه الاختبارات.
 */
import { afterEach, describe, expect, test } from 'vitest';
import {
  accountDisplayName,
  calculatePricing,
  formatMarginPercent,
  suggestSellingPrice,
  unitCostOf,
  type PricingInput,
} from './pricing';

/** حساب بأقصر طريق: منتج واحد بتكلفة مباشرة. */
function baseInput(cost: number | null, price: number | null, qty = 1): PricingInput {
  return {
    products: [
      {
        id: 'p1', name: 'صندوق هدايا', kind: 'product', qty,
        costMethod: 'direct', directCost: cost, totalCost: null, components: [], price,
      },
    ],
    workTime: { minutes: null, hourlyRate: null, certainty: null },
    extras: {
      delivery: null, packaging: null, waste: null,
      otherExpenses: [], otherRevenues: [],
      experiment: {
        discountKind: null, discountValue: null,
        commissionKind: null, commissionValue: null, commissionBasis: null,
      },
      title: null,
    },
  };
}

/** أرقام القسم 7/18: مكونات 1×2 و2×0.500 و1×3 و1×1 ⇒ تكلفة 7.000. */
function componentsInput(): PricingInput {
  const input = baseInput(null, 10_000, 10);
  input.products[0]!.costMethod = 'components';
  input.products[0]!.components = [
    { id: 'c1', name: 'خشب', qty: 1, unit: '', unitCost: 2_000 },
    { id: 'c2', name: 'شوكولاتة', qty: 2, unit: '', unitCost: 500 },
    { id: 'c3', name: 'لعبة', qty: 1, unit: '', unitCost: 3_000 },
    { id: 'c4', name: 'وردة', qty: 1, unit: '', unitCost: 1_000 },
  ];
  return input;
}

afterEach(() => undefined);

describe('الأداة 1 — الدوال النقية (أمثلة القسم 7 من 17 إلى 24)', () => {
  test('17: تكلفة 7 وسعر 10 ⇒ ربح 3.000 د وهامش 30%', () => {
    const r = calculatePricing(baseInput(7_000, 10_000));
    expect(r.profit).toBe(3_000);
    expect(r.marginPct).not.toBeNull();
    expect(formatMarginPercent(r.marginPct!)).toBe('30%');
  });

  test('18: المكونات 1×2 و2×0.500 و1×3 و1×1 ⇒ تكلفة الوحدة 7.000 — وعدد 10 وسعر 10: إجمالي 100 وتكاليف 70 وربح 30 وهامش 30%', () => {
    const input = componentsInput();
    expect(unitCostOf(input.products[0]!).unitCost).toBe(7_000);
    const r = calculatePricing(input);
    expect(r.productsValue).toBe(100_000);
    expect(r.total).toBe(100_000);
    expect(r.totalCosts).toBe(70_000);
    expect(r.profit).toBe(30_000);
    expect(formatMarginPercent(r.marginPct!)).toBe('30%');
  });

  test('19: مع توصيل 3 وإيراد آخر 5 ومصروف آخر 2 ⇒ إجمالي 105 وتكاليف 75 وربح 30 وهامش 28.57%', () => {
    const input = componentsInput();
    input.extras.delivery = 3_000;
    input.extras.otherRevenues = [{ amount: 5_000, description: 'تغليف هدية' }];
    input.extras.otherExpenses = [{ amount: 2_000, description: 'لاصق' }];
    const r = calculatePricing(input);
    expect(r.total).toBe(105_000);
    expect(r.totalCosts).toBe(75_000);
    expect(r.profit).toBe(30_000);
    expect(formatMarginPercent(r.marginPct!)).toBe('28.57%');
  });

  test('20: تكلفة 9: هامش 25% ⇒ 12.000 — وزيادة 25% ⇒ 11.250 (والزيادة فوق 100% مقبولة والهامش 100 فأكثر مرفوض)', () => {
    expect(suggestSellingPrice(9_000, 'margin', 25)).toBe(12_000);
    expect(suggestSellingPrice(9_000, 'markup', 25)).toBe(11_250);
    expect(suggestSellingPrice(9_000, 'markup', 150)).toBe(22_500);
    expect(suggestSellingPrice(9_000, 'margin', 100)).toBeNull();
    expect(suggestSellingPrice(9_000, 'margin', 125)).toBeNull();
  });

  test('21: بلا تكلفة ⇒ «أدخل التكلفة لحساب الربح.» ولا رقم ربح', () => {
    const r = calculatePricing(baseInput(null, 10_000));
    expect(r.profit).toBeNull();
    expect(r.incompleteHint).toBe('أدخل التكلفة لحساب الربح.');
  });

  test('22: مكوّن بلا تكلفة ⇒ اسمه في النقص و«مجموع جزئي» لا «تكلفة الوحدة»', () => {
    const input = componentsInput();
    input.products[0]!.components[3]!.unitCost = null; // الوردة بلا تكلفة
    const u = unitCostOf(input.products[0]!);
    expect(u.unitCost).toBeNull();
    expect(u.partial).toBe(6_000); // 2 + 2×0.5 + 3 = 6.000
    expect(u.missingNames).toEqual(['وردة']);
    const r = calculatePricing(input);
    expect(r.profit).toBeNull();
    expect(r.incompleteHint).toBe('أكمل «وردة» لحساب الربح.');
  });

  test('23: تكلفة 9 وسعر 8 ⇒ خسارة −1.000 وهامش −12.5%', () => {
    const r = calculatePricing(baseInput(9_000, 8_000));
    expect(r.profit).toBe(-1_000);
    expect(formatMarginPercent(r.marginPct!)).toBe('−12.5%');
  });

  test('24: سعر 0 وبلا إيراد آخر ⇒ الإجمالي صفر ولا هامش يظهر (وصفر محسوب لا ناقص)', () => {
    const r = calculatePricing(baseInput(7_000, 0));
    expect(r.total).toBe(0);
    expect(r.marginPct).toBeNull();
    expect(r.profit).toBe(-7_000);
  });

  test('وقت العمل مرة واحدة للحساب كله لا للوحدة (قرار المالك في البند 11)', () => {
    const input = baseInput(7_000, 10_000, 10); // عدد 10
    input.workTime = { minutes: 60, hourlyRate: 3_000, certainty: 'estimate' };
    const r = calculatePricing(input);
    // 60 دقيقة × 3.000 د/ساعة = 3.000 مرة واحدة، لا × 10.
    expect(r.workTimeCost).toBe(3_000);
    expect(r.totalCosts).toBe(73_000);
    // الدقائق الكسرية: 90 دقيقة بساعة 2.000 ⇒ 3.000.
    const input2 = baseInput(0, 0, 1);
    input2.workTime = { minutes: 90, hourlyRate: 2_000, certainty: null };
    expect(calculatePricing(input2).workTimeCost).toBe(3_000);
  });

  test('الخصم: مبلغ أو نسبة من قيمة المنتجات، ولا يزيد عنها (مرفوض برسالة)', () => {
    const input = baseInput(7_000, 10_000, 10); // قيمة المنتجات 100.000
    input.extras.experiment.discountKind = 'percent';
    input.extras.experiment.discountValue = 10;
    const r = calculatePricing(input);
    expect(r.discount).toBe(10_000);
    expect(r.total).toBe(90_000);
    const bad = baseInput(7_000, 10_000, 10);
    bad.extras.experiment.discountKind = 'amount';
    bad.extras.experiment.discountValue = 100_001;
    expect(calculatePricing(bad).invalid).toContain('الخصم لا يزيد عن قيمة المنتجات.');
    const badPct = baseInput(7_000, 10_000, 10);
    badPct.extras.experiment.discountKind = 'percent';
    badPct.extras.experiment.discountValue = 101;
    expect(calculatePricing(badPct).invalid).toContain('اكتب نسبة بين 0 و100.');
  });

  test('العمولة: مبلغ أو نسبة، وأساس النسبة «المنتجات بعد الخصم» أو «إجمالي الحساب»', () => {
    const base = () => {
      const input = baseInput(7_000, 10_000, 10);
      input.extras.experiment.discountKind = 'percent';
      input.extras.experiment.discountValue = 10;
      input.extras.otherRevenues = [{ amount: 5_000, description: '' }];
      return input;
    };
    const afterDiscount = base();
    afterDiscount.extras.experiment.commissionKind = 'percent';
    afterDiscount.extras.experiment.commissionValue = 3;
    afterDiscount.extras.experiment.commissionBasis = 'afterDiscount';
    expect(calculatePricing(afterDiscount).commission).toBe(2_700); // 3% من 90
    const onTotal = base();
    onTotal.extras.experiment.commissionKind = 'percent';
    onTotal.extras.experiment.commissionValue = 3;
    onTotal.extras.experiment.commissionBasis = 'total';
    expect(calculatePricing(onTotal).commission).toBe(2_850); // 3% من 95
    const noBasis = base();
    noBasis.extras.experiment.commissionKind = 'percent';
    noBasis.extras.experiment.commissionValue = 3;
    expect(calculatePricing(noBasis).invalid).toContain('اختر أساس النسبة.');
  });

  test('التكلفة للكمية كاملة: للوحدة = المبلغ ÷ العدد، بنصف لأعلى إلى فلس', () => {
    const input = baseInput(null, 10_000, 3);
    input.products[0]!.costMethod = 'total';
    input.products[0]!.totalCost = 10_000; // 10 د لثلاث ⇒ 3.3333… د = 3333.33 فلس ⇒ 3333
    expect(unitCostOf(input.products[0]!).unitCost).toBe(3_333);
    // ونصف لأعلى فعلاً عند الكسر ≥ نصف فلس: 5 د لثلاث ⇒ 1666.67 ⇒ 1667.
    const up = baseInput(null, 10_000, 3);
    up.products[0]!.costMethod = 'total';
    up.products[0]!.totalCost = 5_000;
    expect(unitCostOf(up.products[0]!).unitCost).toBe(1_667);
  });

  test('السعر الفارغ ⇒ «أدخل السعر لحساب الربح.» ومنتج ناقص بين عدة يذكر باسمه', () => {
    const noPrice = calculatePricing(baseInput(7_000, null));
    expect(noPrice.profit).toBeNull();
    expect(noPrice.incompleteHint).toBe('أدخل السعر لحساب الربح.');
    // لا تكلفة ولا سعر معاً (5.2): «أدخل التكلفة والسعر.»
    const neither = calculatePricing(baseInput(null, null));
    expect(neither.incompleteHint).toBe('أدخل التكلفة والسعر.');
    const multi = baseInput(7_000, 10_000);
    multi.products.push({
      id: 'p2', name: 'كرت تهنئة', kind: 'product', qty: 1,
      costMethod: 'direct', directCost: null, totalCost: null, components: [], price: null,
    });
    const r = calculatePricing(multi);
    expect(r.profit).toBeNull();
    expect(r.incompleteHint).toBe('أكمل «كرت تهنئة» لحساب الربح.');
    multi.products[1]!.name = '';
    expect(calculatePricing(multi).incompleteHint).toBe('أكمل المنتج 2 لحساب الربح.');
  });

  test('الهامش حتى خانتين عشريتين بلا أصفار زائدة', () => {
    expect(formatMarginPercent(30)).toBe('30%');
    expect(formatMarginPercent(28.571428)).toBe('28.57%');
    expect(formatMarginPercent(0)).toBe('0%');
    expect(formatMarginPercent(-12.5)).toBe('−12.5%');
  });

  test('أسطر متعددة في «إيرادات أخرى» و«مصاريف أخرى» تُجمع كلها (تصحيح المنسّق)', () => {
    const input = baseInput(7_000, 10_000, 10); // قيمة المنتجات 100.000
    input.extras.otherRevenues = [
      { amount: 3_000, description: 'تغليف هدية' },
      { amount: 2_000, description: 'بطاقة' },
    ];
    input.extras.otherExpenses = [
      { amount: 1_500, description: 'لاصق' },
      { amount: 500, description: 'شريط' },
    ];
    const r = calculatePricing(input);
    expect(r.otherRevenues).toBe(5_000); // 3.000 + 2.000
    expect(r.total).toBe(105_000);
    // المصاريف الأخرى تُجمع داخل إجمالي التكاليف: 70 + 2 = 72.
    expect(r.totalCosts).toBe(72_000);
    expect(r.profit).toBe(33_000);
  });

  test('اسم الحساب (5.7 ومعيار 32): العنوان، ثم اسم المنتج، ثم التاريخ والوقت', () => {
    const withTitle = baseInput(7_000, 10_000);
    withTitle.extras.title = 'ورشة العيد';
    expect(accountDisplayName(withTitle, '2026-12-24T10:42:00.000Z')).toBe('ورشة العيد');
    const withName = baseInput(7_000, 10_000);
    withName.products[0]!.name = 'صندوق هدايا';
    expect(accountDisplayName(withName, '2026-12-24T10:42:00.000Z')).toBe('صندوق هدايا');
    // بلا أي اسم: «حساب 24/12/2026، 12:42 م» (بالتوقيت المحلي، وصباحاً ص).
    const bare = baseInput(7_000, 10_000);
    bare.products[0]!.name = ''; // القالب يحمل اسماً — الحساب بلا اسم فعلاً
    const morning = accountDisplayName(bare, '2026-12-24T08:05:00.000Z');
    expect(morning).toMatch(/^حساب \d{1,2}\/\d{1,2}\/\d{4}، \d{1,2}:\d{2} ص$/);
    const evening = accountDisplayName(bare, '2026-12-24T20:05:00.000Z');
    expect(evening).toMatch(/^حساب \d{1,2}\/\d{1,2}\/\d{4}، \d{1,2}:\d{2} م$/);
  });
});
