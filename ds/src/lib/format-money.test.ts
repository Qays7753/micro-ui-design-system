import { describe, expect, it } from 'vitest';
import { getMoneyTexts } from '../i18n/ar';
import { formatMoney, type MoneyAriaTexts } from './format-money';

/** BRIEF section 8, case by case. */
describe('formatMoney', () => {
  it('formats plain amounts with unit and grouping (79ز: 3 decimals ALWAYS)', () => {
    expect(formatMoney(45, { texts: getMoneyTexts() }).display).toBe('45.000 د');
    expect(formatMoney('1280', { texts: getMoneyTexts() }).display).toBe('1,280.000 د');
    expect(formatMoney('1250000.125', { texts: getMoneyTexts() }).display).toBe('1,250,000.125 د');
    expect(formatMoney(0, { texts: getMoneyTexts() }).display).toBe('0.000 د');
  });

  it('keeps fils at exactly three digits ALWAYS — zero included (79ز repeals the drop)', () => {
    expect(formatMoney('2.250', { texts: getMoneyTexts() }).display).toBe('2.250 د');
    expect(formatMoney('12.500', { texts: getMoneyTexts() }).display).toBe('12.500 د');
    expect(formatMoney('145.750', { texts: getMoneyTexts() }).display).toBe('145.750 د');
    expect(formatMoney('150.000', { texts: getMoneyTexts() }).display).toBe('150.000 د');
    expect(formatMoney('12450.125', { texts: getMoneyTexts() }).frac).toBe('.125');
    expect(formatMoney('12450.100', { texts: getMoneyTexts() }).frac).toBe('.100');
    expect(formatMoney('12450', { texts: getMoneyTexts() }).frac).toBe('.000');
  });

  it('renders direction magnitudes unsigned — no «+» and no «−» (القرار 85 §1 rule 5)', () => {
    const inResult = formatMoney(45, { direction: 'in', texts: getMoneyTexts() });
    const outResult = formatMoney(45, { direction: 'out', texts: getMoneyTexts() });
    const transfer = formatMoney(45, { direction: 'transfer', texts: getMoneyTexts() });
    const loss = formatMoney(140, { direction: 'loss', texts: getMoneyTexts() });
    expect(inResult.display).toBe('45.000 د');
    expect(outResult.display).toBe('45.000 د');
    expect(transfer.display).toBe('45.000 د');
    // توضيح 1: the loss is a POSITIVE value — red with no sign.
    expect(loss.display).toBe('140.000 د');
    expect(inResult.sign).toBe('');
    expect(outResult.sign).toBe('');
    // The old `flow` name keeps the SAME new behavior (alias, توضيح 2).
    expect(formatMoney(45, { flow: 'in', texts: getMoneyTexts() }).display).toBe('45.000 د');
    expect(formatMoney(45, { flow: 'out', texts: getMoneyTexts() }).display).toBe('45.000 د');
    // The ONE sign in all of manage: below zero alone (U+2212).
    const below = formatMoney('-35', { texts: getMoneyTexts() });
    expect(below.sign.charCodeAt(0)).toBe(0x2212);
  });

  it('renders negative values negative without a direction — «سالب 35 دينار» (§6; MICRO-UI-TEXTS-2026-12-31)', () => {
    const result = formatMoney('-35', { texts: getMoneyTexts() });
    expect(result.display).toBe('−35.000 د');
    expect(result.aria).toBe('سالب 35 دينار');
    // A direction renders the MAGNITUDE — the raw sign is consumed at the
    // primitive level; the Money component guards the negative+direction
    // input itself (renders it below-zero and warns in development).
    expect(formatMoney('-35', { flow: 'out', texts: getMoneyTexts() }).display).toBe('35.000 د');
  });

  it('keeps the negative of a U+2212 string — moneyText re-entry (لوحة المؤشرات: parse reads the real minus like the ASCII one)', () => {
    // المحاكاة يعيد تركيب أجزاء formatMoney في moneyText: `${r.sign}${r.int}${r.frac}`
    // بعلامة الطرح الحقيقية U+2212، وتمرير سلسلته ثانية إلى Statement/Money
    // (صفوف «المرتجعات والخصومات» و«المصاريف» و«السحوبات») يجب أن يحفظ السالب
    // — لا أن تبتلعه filter أرقام parseFils.
    const result = formatMoney('−1,069.750', { texts: getMoneyTexts() });
    expect(result.sign).toBe('−'); // U+2212 — لم يعد يسقط
    expect(result.sign.charCodeAt(0)).toBe(0x2212);
    expect(result.display).toBe('−1,069.750 د');
    expect(result.aria).toBe('سالب 1069 دينار و750 فلس');
    // كلا حاملي السالبية (ASCII '-' والطرح الحقيقية '−') يوصلان النتيجة نفسها.
    expect(formatMoney('−35.000', { texts: getMoneyTexts() }).display).toBe(
      formatMoney('-35.000', { texts: getMoneyTexts() }).display,
    );
  });

  it('formats debts as لك / عليك with no sign', () => {
    const forYou = formatMoney(45, { debt: 'forYou', texts: getMoneyTexts() });
    const againstYou = formatMoney(20, { debt: 'againstYou', texts: getMoneyTexts() });
    expect(forYou.display).toBe('لك 45.000 د');
    expect(forYou.aria).toBe('لك 45 دينار');
    expect(againstYou.display).toBe('عليك 20.000 د');
    expect(againstYou.sign).toBe('');
  });

  it('hides amounts as four bullets with unit, no sign, no fils', () => {
    const result = formatMoney('12450.125', { hidden: true, flow: 'in', texts: getMoneyTexts() });
    expect(result.display).toBe('•••• د');
    expect(result.int).toBe('');
    expect(result.frac).toBe('');
    expect(result.sign).toBe('');
    expect(result.aria).toBe('المبلغ مخفي');
    // Debt word stays visible (BRIEF 23.22: «لك •••• د»).
    expect(formatMoney(45, { debt: 'forYou', hidden: true, texts: getMoneyTexts() }).display).toBe('لك •••• د');
  });

  it('renders missing values as an em dash, never zero', () => {
    for (const input of [null, undefined]) {
      const result = formatMoney(input, { texts: getMoneyTexts() });
      expect(result.missing).toBe(true);
      expect(result.display).toBe('—');
      expect(result.unit).toBe('');
      expect(result.aria).toBe('القيمة غير متوفرة');
    }
  });

  it('produces full-word screen-reader sentences (§6: وارد/صادر/تحويل; loss reads bare)', () => {
    expect(formatMoney('-35', { texts: getMoneyTexts() }).aria).toBe('سالب 35 دينار');
    expect(formatMoney('12.500', { texts: getMoneyTexts() }).aria).toBe('12 دينار و500 فلس');
    expect(formatMoney('12450.125', { texts: getMoneyTexts() }).aria).toBe('12450 دينار و125 فلس');
    expect(formatMoney(45, { debt: 'forYou', texts: getMoneyTexts() }).aria).toBe('لك 45 دينار');
    expect(formatMoney(12.5, { direction: 'in', texts: getMoneyTexts() }).aria).toBe('وارد 12 دينار و500 فلس');
    expect(formatMoney(3, { direction: 'out', texts: getMoneyTexts() }).aria).toBe('صادر 3 دينار');
    expect(formatMoney(20, { direction: 'transfer', texts: getMoneyTexts() }).aria).toBe('تحويل 20 دينار');
    // توضيح 1: the loss reads its bare amount — the adjacent label carries it.
    expect(formatMoney(140, { direction: 'loss', texts: getMoneyTexts() }).aria).toBe('140 دينار');
  });

  it('returns parts so the component can draw the 4px unit gap', () => {
    const result = formatMoney('-12450.125', { texts: getMoneyTexts() });
    expect(result.sign).toBe('−');
    expect(result.int).toBe('12,450');
    expect(result.frac).toBe('.125');
    expect(result.unit).toBe('د');
  });

  it('is pure: identical inputs give identical results', () => {
    const texts: MoneyAriaTexts = getMoneyTexts();
    const a = formatMoney('12.500', { flow: 'out', texts });
    const b = formatMoney('12.500', { flow: 'out', texts });
    expect(a).toEqual(b);
  });


  it('79ز: the shape is ONE — mode is gone, 3 decimals and grouping always (قرار 25 معدَّل)', () => {
    const texts = getMoneyTexts();
    expect(formatMoney('3.500', { texts }).display).toBe('3.500 د');
    expect(formatMoney('12.350', { texts }).display).toBe('12.350 د');
    expect(formatMoney('12', { texts }).display).toBe('12.000 د');
    // وقارئ الشاشة بالكلمات الكاملة دائماً — العرض وحده لا يمس الفلوس
    const c = formatMoney('3.500', { texts });
    expect(c.aria).toBe('3 دينار و500 فلس');
  });

  it('whole (لوحة المؤشرات): zero fils drop the decimal part — real fils never rounded (ف2)', () => {
    const texts = getMoneyTexts();
    // الصفري فلس: الجزء العشري يسقط كله في display وفي الأجزاء معاً
    const w = formatMoney('1379.000', { whole: true, texts });
    expect(w.display).toBe('1,379' + '\u00A0' + 'د');
    expect(w.int).toBe('1,379');
    expect(w.frac).toBe('');
    // وقراء الشاشة بالكلمات كالمعتاد (أصفار الفلس لا تُذكر أصلاً)
    expect(w.aria).toBe('1379 دينار');
    // الفلس الحقيقي باقٍ بثلاث خاناته — لا تقريب أبداً (ف2)
    const wf = formatMoney('1379.125', { whole: true, texts });
    expect(wf.display).toBe('1,379.125' + '\u00A0' + 'د');
    expect(wf.frac).toBe('.125');
    // بلا الخيار: الشكل الواحد كما هو («1.379.000 د»)
    expect(formatMoney('1379.000', { texts }).display).toBe('1,379.000' + '\u00A0' + 'د');
    // الخفي والمفقود لا يمسه الخيار
    expect(formatMoney('1379.000', { whole: true, hidden: true, texts }).display).toBe('••••' + '\u00A0' + 'د');
    expect(formatMoney(null, { whole: true, texts }).display).toBe('—');
  });
});
