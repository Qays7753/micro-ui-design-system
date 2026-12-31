/**
 * shapes.test.ts — أشكال أجوبة البند 5 (أمر المالك 30/12/2026): كل شكل
 * بسؤاله الحقيقي من بيانات المشروع وبمكونات المكتبة الموجودة وحدها —
 * والدليل يفحص جملة الشكل ومصدره وحوافّه (بيانات ناقصة، سالب، مبالغ
 * مخفية، أسماء ومبالغ طويلة) وبلا أفعال تابعة (دعوة لا صفر: لا جزء
 * nav في غير الملخص، والملخص أسطره تفتح شاشاتها — النقل وحده).
 */
import { describe, expect, it } from 'vitest';
import { initialState } from '../state/initial';
import type { SimState } from '../state/types';
import { answerQuestion } from './ask';
import type { AskPart } from './types';

const S = () => ({ ...initialState(), role: 'owner' } as unknown as SimState);
const ask = (q: string, state: SimState = S()) => answerQuestion(state, q, 12 * 60);

/** جملة الجواب كاملة (أجزاؤه المركّبة كنص واحد كما يقرؤه القارئ). */
const sentenceOf = (r: { status: string; parts?: AskPart[] }): string => {
  if (r.status !== 'answer') return '';
  return JSON.stringify(r.parts);
};

describe('بند 5 — الأشكال التسعة بأجوبتها (أمر المالك 30/12/2026)', () => {
  it('نص: «وين صار طلب رنا؟» — كلام يذكر حالته وموعده، بلا أفعال تابعة', () => {
    const r = ask('وين صار طلب رنا؟');
    expect(r.status).toBe('answer');
    const text = sentenceOf(r);
    expect(text).toContain('طلب رنا العبادي');
    expect(text).toContain('قادم');
    expect(text).toContain('27/11'); // أقرب مواعيدها المجدولة (طلبها اليوم 09:00)
    // نص لا رقم: لا مبلغ في الجواب
    expect(text).not.toMatch(/\d\.\d{3} د/);
  });

  it('نص — بيانات ناقصة: لا طلب لرنا → يقولها بلا تخمين', () => {
    const state = S();
    const empty = { ...state, orders: state.orders.filter((o) => !o.customer.includes('رنا')) } as SimState;
    const r = ask('وين صار طلب رنا؟', empty);
    expect(sentenceOf(r)).toContain('لا طلب لرنا');
  });

  it('رقم: «كم معدل الطلب عندي؟» — الرقم من الطلبات المسعّرة نفسها', () => {
    const r = ask('كم معدل الطلب عندي؟');
    expect(r.status).toBe('answer');
    if (r.status !== 'answer') return;
    const num = r.parts.find((p) => p.kind === 'computed');
    expect(num).toBeTruthy();
    expect(sentenceOf(r)).toContain('معدل طلبك');
  });

  it('رقم — بيانات ناقصة: لا طلبات مسعّرة → لا معدل مخترع', () => {
    const state = S();
    const none = { ...state, orders: state.orders.map((o) => ({ ...o, price: null })) } as SimState;
    const r = ask('كم معدل الطلب عندي؟', none);
    expect(sentenceOf(r)).toContain('لا طلبات مسعّرة');
  });

  it('رقم وتفصيل: «كم معي الآن؟» — الرقم وتحته صناديقه', () => {
    const r = ask('كم معي الآن؟');
    expect(r.status).toBe('answer');
    if (r.status !== 'answer') return;
    const table = r.parts.find((p) => p.kind === 'table');
    expect(table).toBeTruthy();
    expect(JSON.stringify(table)).toContain('نقد');
    expect(JSON.stringify(table)).toContain('حساب');
    expect(sentenceOf(r)).toContain('الرصيد المتاح');
  });

  it('قائمة: «مين أحصّل منه أول؟» — الأقدم أولاً بجدولها', () => {
    const r = ask('مين أحصّل منه أول؟');
    expect(r.status).toBe('answer');
    if (r.status !== 'answer') return;
    expect(sentenceOf(r)).toContain('أول من تحصّل منه');
    const table = r.parts.find((p) => p.kind === 'table');
    expect(JSON.stringify(table)).toContain('سلمى الحوراني'); // دينها الأقدم (20/11)
    expect(JSON.stringify(table)).toContain('منذ');
    // لا أفعال تابعة: لا صف فتح في غير الملخص
    expect(r.parts.some((p) => p.kind === 'nav')).toBe(false);
  });

  it('مقارنة: «ليش ربحي نزل أو زاد؟» — الاتجاه والشهران من حساب المؤشرات', () => {
    const r = ask('ليش ربحي نزل أو زاد؟');
    expect(r.status).toBe('answer');
    const text = sentenceOf(r);
    expect(text).toMatch(/ربحك (زاد|نزل) هذا الشهر/);
    expect(text).toContain('تشرين الأول'); // الشهر الماضي
    const computed = JSON.stringify(r.status === 'answer' ? r.parts.find((p) => p.kind === 'computed') : null);
    expect(computed).toContain('صافي مبيعات');
  });

  it('زمن: «شو أحسن شهر ربحت فيه؟» — الشهر وربحه', () => {
    const r = ask('شو أحسن شهر ربحت فيه؟');
    expect(r.status).toBe('answer');
    const text = sentenceOf(r);
    expect(text).toContain('أحسن شهر ربحت فيه');
    // الشهر الحقيقي الأفضل من البذرة: آب بربح 615.000 د (قناة المبلغ)
    expect(text).toContain('آب');
    expect(text).toContain('"fils":615000');
  });

  it('زمن — بيانات ناقصة: لا أشهر وراءه → «—» بلا رقم مخترع', () => {
    const state = S();
    const fresh = {
      ...state,
      movements: state.movements.filter((m) => m.date >= '2026-11-01'),
    } as SimState;
    // أول حركة داخل الشهر الجاري: الأشهر قبله فارغة، والجاري فيه ربح
    const r = ask('شو أحسن شهر ربحت فيه؟', fresh);
    expect(sentenceOf(r)).toMatch(/أحسن شهر|ما ربحت/);
  });

  it('مواعيد: «شو لازم أدفع هالأسبوع؟» — ما فات موعده منها بجدوله', () => {
    const r = ask('شو لازم أدفع هالأسبوع؟');
    expect(r.status).toBe('answer');
    if (r.status !== 'answer') return;
    const text = sentenceOf(r);
    // الدفعات المفتوحة كلها فاتت مواعيدها في البذرة: إيجاران (1/10 و1/11)
    // وكهرباء 15/11 — كلها «لازم أدفع»
    // MICRO-R8: الجملة بلا مبلغ، تبدأ بالأقدم الفائتة (كلام فصحى)
    expect(text).toContain('ابدأ بـ');
    expect(text).toContain('فموعدها فات');
    expect(text).not.toContain('هالأسبوع');
    const table = JSON.stringify(r.parts.find((p) => p.kind === 'table'));
    expect(table).toContain('كهرباء ومياه');
    expect(table).toContain('"amount":205000');
    expect(table).toContain('إيجار المحل');
  });

  it('مواعيد — لا مستحق هذا الأسبوع → يقولها بلا جدول', () => {
    const state = S();
    const none = { ...state, paymentSchedules: [], debts: state.debts.map((d) => ({ ...d, dueDate: '2026-12-31' })) } as SimState;
    const r = ask('شو لازم أدفع هالأسبوع؟', none);
    expect(sentenceOf(r)).toContain('لا دفعات مستحقة هذا الأسبوع');
  });

  it('ملخص: «كيف وضعي المالي؟» — خمسة أسطر كل واحد يفتح شاشته (دعوة لا صفر)', () => {
    const r = ask('كيف وضعي المالي؟');
    expect(r.status).toBe('answer');
    if (r.status !== 'answer') return;
    const navs = r.parts.filter((p) => p.kind === 'nav');
    expect(navs.length).toBe(5);
    const targets = navs.map((n) => (n as { target: string }).target);
    expect(targets).toContain('screen:finance');
    expect(targets).toContain('screen:indicators');
    expect(targets).toContain('screen:moneyReview');
    // لا فعل مالي: أهداف النقل وحدها
    expect(targets.every((t) => t.startsWith('screen:'))).toBe(true);
  });

  it('تجربة «تجربة، لا تُحفظ»: «بكم أبيع عشان أربح 30%؟» — السعر من التكلفة الحقيقية', () => {
    const r = ask('بكم أبيع عشان أربح 30%؟');
    expect(r.status).toBe('answer');
    if (r.status !== 'answer') throw new Error('لم يجب');
    const text = sentenceOf(r);
    expect(text).toContain('تجربة، لا تُحفظ');
    // التوزيعة: تكلفة 1.100 د ÷ 0.7 → بِع بـ1.571 د (قناة المبلغ)
    expect(text).toContain('"fils":1571');
    const table = JSON.stringify(r.parts.find((p) => p.kind === 'table'));
    // طباعة UV DTF بلا تكلفة معروفة → «—» لا رقم مخترع
    expect(table).toContain('طباعة UV DTF');
    expect(table).toContain('—');
    // لا شيء يُخزن: لا nav ولا فعل
    expect(r.parts.some((p) => p.kind === 'nav')).toBe(false);
  });

  it('الإخفاء يسري على أشكال البند 5: المبالغ تفرغ والكلام يبقى', () => {
    const state = { ...S(), amountsHidden: true } as SimState;
    const cases = [
      ['كم معي الآن؟', 'الرصيد المتاح'],
      ['مين أحصّل منه أول؟', 'أول من تحصّل منه'],
      ['شو لازم أدفع هالأسبوع؟', 'ابدأ بـ'],
      ['بكم أبيع عشان أربح 30%؟', 'تجربة، لا تُحفظ'],
      ['كيف وضعي المالي؟', 'وضعك المالي'],
    ] as const;
    for (const [q, word] of cases) {
      const r = ask(q, state);
      if (r.status !== 'answer') throw new Error(`لم يجب: ${q}`);
      // لا مبلغ ظاهر في أي جزء (القنوات تفرغ، والكلمات تبقى)
      const text = JSON.stringify(r.parts);
      expect(text, q).toContain(word);
      expect(text, q).not.toMatch(/\d\.\d{3} د/);
    }
  });
});
