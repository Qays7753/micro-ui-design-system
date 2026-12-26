/**
 * tools/planning.test.ts — أدوات التخطيط 2 إلى 5 «أدواتي»: الدوال النقية
 * (MICRO-TOOLS-1.0 §4 مع أمثلة القسم 7 من 37 إلى 42). المال بالفلس
 * والتقريب نصف لأعلى، والأعداد مقرّبة لأعلى.
 */
import { describe, expect, test } from 'vitest';
import {
  computeHourValue,
  computeInvoiceShare,
  computeSalesQuantity,
  countText,
  hourValueErrors,
  IDEA_STEP_SENTENCES,
  ideaStep,
  ideaStepHasToolButton,
  invoiceShareErrors,
  firstLine,
  salesQuantityErrors,
  unitCount,
} from './planning';

describe('الأداة 2 «قيمة ساعة عملك» — معيار 37', () => {
  test('300 و20 و5 ⇒ 3.000 للساعة و100 ساعة في الشهر', () => {
    const r = computeHourValue({ pay: 300_000, days: 20, hours: 5 })!;
    expect(r.hourly).toBe(3_000);
    expect(r.monthlyHours).toBe(100);
  });

  test('الأيام 32 مرفوضة، والساعات 0 مرفوضة، والكسر مقبول', () => {
    expect(hourValueErrors({ pay: 300_000, days: 32, hours: 5 }).days).toBe('اكتب عدداً من 1 إلى 31.');
    expect(hourValueErrors({ pay: 300_000, days: 20, hours: 0 }).hours).toBe('اكتب عدداً أكبر من 0 وحتى 24.');
    expect(computeHourValue({ pay: 300_000, days: 32, hours: 5 })).toBeNull();
    expect(computeHourValue({ pay: 300_000, days: 20, hours: 0 })).toBeNull();
    // الساعات 5.5 مقبولة: 20 × 5.5 = 110 ساعة.
    expect(computeHourValue({ pay: 330_000, days: 20, hours: 5.5 })!.monthlyHours).toBe(110);
  });

  test('المقابل 0 مقبول والنتيجة 0.000 د', () => {
    expect(computeHourValue({ pay: 0, days: 20, hours: 5 })!.hourly).toBe(0);
  });

  test('نصف فلس لأعلى: 100 ÷ 3 ⇒ 33333.33… ⇒ 33333، وعند النصف بالضبط لأعلى', () => {
    expect(computeHourValue({ pay: 100_000, days: 1, hours: 3 })!.hourly).toBe(33_333);
    // 5005 ÷ 2 = 2502.5 ⇒ 2503 (نصف لأعلى).
    expect(computeHourValue({ pay: 5_005, days: 1, hours: 2 })!.hourly).toBe(2_503);
  });
});

describe('الأداة 3 «كم أحتاج أن أبيع؟» — معيار 38', () => {
  test('10 و6 و200 ⇒ 50 وحدة، وكل بيع يساهم بـ 4.000', () => {
    const { result, priceNotAboveCost } = computeSalesQuantity({ price: 10_000, unitCost: 6_000, expenses: 200_000, target: null })!;
    expect(priceNotAboveCost).toBe(false);
    expect(result!.units).toBe(50);
    expect(result!.contribution).toBe(4_000);
    expect(result!.coveringUnits).toBeNull();
  });

  test('مع هدف 100 ⇒ 75 وحدة، ومنها 50 وحدة للتغطية', () => {
    const { result } = computeSalesQuantity({ price: 10_000, unitCost: 6_000, expenses: 200_000, target: 100_000 })!;
    expect(result!.units).toBe(75);
    expect(result!.coveringUnits).toBe(50);
  });

  test('المصاريف 0 وبلا هدف ⇒ 0 وحدة (نتيجة صحيحة)، والسعر 0 مرفوض', () => {
    const { result } = computeSalesQuantity({ price: 10_000, unitCost: 6_000, expenses: 0, target: null })!;
    expect(result!.units).toBe(0);
    expect(salesQuantityErrors({ price: 0, unitCost: 6_000, expenses: 0, target: null }).price).toBe('اكتب مبلغاً أكبر من صفر.');
  });

  test('معيار 39: سعر 6 وتكلفة 6 ⇒ لا عدد بل الحالة، ولا رقم في مكان النتيجة', () => {
    const { result, priceNotAboveCost } = computeSalesQuantity({ price: 6_000, unitCost: 6_000, expenses: 200_000, target: null });
    expect(priceNotAboveCost).toBe(true);
    expect(result).toBeNull();
  });

  test('مقرّبة لأعلى: 100 ÷ 3.5 = 28.57 ⇒ 29 وحدة', () => {
    const { result } = computeSalesQuantity({ price: 10_000, unitCost: 6_500, expenses: 100_000, target: null })!;
    expect(result!.units).toBe(29);
  });

  test('المعدود: وحدة/وحدتان/3-10 وحدات/11+ وحدة/0 وحدة', () => {
    expect(unitCount(1)).toBe('وحدة');
    expect(unitCount(2)).toBe('وحدتان');
    expect(unitCount(3)).toBe('3 وحدات');
    expect(unitCount(10)).toBe('10 وحدات');
    expect(unitCount(11)).toBe('11 وحدة');
    expect(unitCount(50)).toBe('50 وحدة');
    expect(unitCount(0)).toBe('0 وحدة');
  });
});

describe('الأداة 4 «نصيب المشروع من فاتورة» — معيار 40', () => {
  test('80 و25% ⇒ نصيب 20.000 وخارج 60.000 والأساس «25%»', () => {
    const r = computeInvoiceShare({ invoice: 80_000, basis: { kind: 'percent', percent: 25 } })!;
    expect(r.share).toBe(20_000);
    expect(r.outside).toBe(60_000);
    expect(r.basisText).toBe('25%');
  });

  test('30 من 120 تعطي النتيجة نفسها والأساس «30 من 120، أي 25%»', () => {
    const r = computeInvoiceShare({ invoice: 80_000, basis: { kind: 'usage', own: 30, total: 120 } })!;
    expect(r.share).toBe(20_000);
    expect(r.outside).toBe(60_000);
    expect(r.basisText).toBe('30 من 120، أي 25%');
  });

  test('النسبة 0 مقبولة ⇒ نصيب 0.000، وخارج الحد مرفوض', () => {
    const r = computeInvoiceShare({ invoice: 80_000, basis: { kind: 'percent', percent: 0 } })!;
    expect(r.share).toBe(0);
    expect(invoiceShareErrors({ invoice: 80_000, basis: { kind: 'percent', percent: 101 } }).percent).toBe('اكتب نسبة بين 0 و100.');
  });

  test('إجمالي 0 أو فارغ ⇒ رسالته، والاستخدام فوق الإجمالي ⇒ رسالته', () => {
    expect(invoiceShareErrors({ invoice: 80_000, basis: { kind: 'usage', own: 30, total: 0 } }).total).toBe('أدخل إجمالي الاستخدام، أكبر من صفر.');
    expect(invoiceShareErrors({ invoice: 80_000, basis: { kind: 'usage', own: 130, total: 120 } }).total).toBe('استخدام المشروع لا يزيد عن الإجمالي.');
  });

  test('الحقول الرقمية الفارغة ⇒ «اكتب رقماً. اكتب 0 إن لم يوجد.»', () => {
    expect(invoiceShareErrors({ invoice: 80_000, basis: { kind: 'percent', percent: null } }).percent).toBe('اكتب رقماً. اكتب 0 إن لم يوجد.');
    expect(invoiceShareErrors({ invoice: 80_000, basis: { kind: 'usage', own: null, total: 120 } }).own).toBe('اكتب رقماً. اكتب 0 إن لم يوجد.');
  });

  test('نصف فلس لأعلى في النصيب: 80 × ثلث = 26,666.67 ⇒ 26,667', () => {
    const r = computeInvoiceShare({ invoice: 80_000, basis: { kind: 'usage', own: 1, total: 3 } })!;
    expect(r.share).toBe(26_667);
  });
});

describe('الأداة 5 «راجع فكرتك» — معيار 41', () => {
  test('لا إجابة ⇒ «أجب عن سؤال واحد الآن.»', () => {
    const empty = ['', '', '  ', '', ''];
    expect(ideaStep(empty)).toBe('noAnswer');
    expect(IDEA_STEP_SENTENCES.noAnswer).toBe('أجب عن سؤال واحد الآن.');
    expect(ideaStep(['', 'إجابة', '', '', ''])).not.toBe('noAnswer');
  });

  test('مسافات فقط = غير مجابة', () => {
    expect(ideaStep(['   ', '', '', '', ''])).toBe('noAnswer');
  });

  test('بلا مشترٍ أو بلا طريقة وصول ⇒ «اسأل زبوناً محتملاً عن رأيه.»', () => {
    expect(ideaStep(['صناديق', '', 'تكلفة وسعر', 'إنستغرام', 'شيء'])).toBe('askCustomer');
    expect(ideaStep(['صناديق', 'أصدقاء', 'تكلفة وسعر', '', 'شيء'])).toBe('askCustomer');
    expect(IDEA_STEP_SENTENCES.askCustomer).toBe('اسأل زبوناً محتملاً عن رأيه.');
  });

  test('بلا تكلفة وسعر ⇒ جملة الأداة 1 وبزرها', () => {
    expect(ideaStep(['صناديق', 'أصدقاء', '', 'إنستغرام', 'شيء'])).toBe('calcCost');
    expect(IDEA_STEP_SENTENCES.calcCost).toBe('احسب تكلفة أول نموذج في أداة «التكلفة والسعر».');
    expect(ideaStepHasToolButton('calcCost')).toBe(true);
  });

  test('بلا ما تتأكد منه ⇒ «حدد أصغر معلومة…» بلا زر', () => {
    expect(ideaStep(['صناديق', 'أصدقاء', 'تكلفة وسعر', 'إنستغرام', ''])).toBe('smallestInfo');
    expect(IDEA_STEP_SENTENCES.smallestInfo).toBe('حدد أصغر معلومة تحتاج التأكد منها قبل أول التزام مالي.');
    expect(ideaStepHasToolButton('smallestInfo')).toBe(false);
  });

  test('الكل مجاب ⇒ «جرّب حساب تكلفة أول نسخة فعلية…» وبزرها', () => {
    expect(ideaStep(['صناديق', 'أصدقاء', 'تكلفة وسعر', 'إنستغرام', 'شيء'])).toBe('tryActual');
    expect(IDEA_STEP_SENTENCES.tryActual).toBe('جرّب حساب تكلفة أول نسخة فعلية وقارنها بتقديرك.');
    expect(ideaStepHasToolButton('tryActual')).toBe(true);
  });

  test('أول ما ينطبق يتقدم: الناقص في المشتري قبل التكلفة', () => {
    expect(ideaStep(['صناديق', '', '', '', ''])).toBe('askCustomer');
    expect(ideaStep(['', 'أصدقاء', '', 'إنستغرام', ''])).toBe('calcCost');
  });
});

describe('عدد الساعات والكسور في العرض', () => {
  test('countText يقص الأصفار: 110، و5.5، و7.25', () => {
    expect(countText(110)).toBe('110');
    expect(countText(5.5)).toBe('5.5');
    expect(countText(7.25)).toBe('7.25');
  });

  test('firstLine: أول سطر فقط من إجابة متعددة الأسطر', () => {
    expect(firstLine('صناديق هدايا جاهزة\nسطر ثانٍ')).toBe('صناديق هدايا جاهزة');
    expect(firstLine('  سطر واحد  ')).toBe('سطر واحد');
  });
});
