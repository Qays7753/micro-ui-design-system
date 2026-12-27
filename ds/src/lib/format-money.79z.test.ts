/**
 * format-money.79z.test.ts — القرار 79(ز) / ف2 (MICRO-POLISH-R2-1.0):
 * كل مبلغ بثلاث خانات عشرية وفاصل آلاف **دائماً**، والعدد بفاصل آلاف
 * — عبر دالة واحدة في المكتبة.
 *
 * - «9.000 د» لا «9 د»، و«1,472.000 د» لا «1,472 د»، و«0.000 د» لا
 *   «0 د»، و«150.000 د» لا «150 د» — القاعدة القديمة (القرار 25:
 *   «الفلوس حين توجد وبلا خانات حين صفراً») تُعدَّل بهذا القرار.
 * - `mode` (compact/detailed) يموت: لم يعد للشكل وضعان — الشكل واحد.
 * - العدد (غير المبلغ) بفاصل آلاف غربي عبر formatCount («1,554»).
 *
 * كُتب هذا الملف قبل التنفيذ فكسر على الشجرة القديمة
 * (logs/79z-vitest-break.log) ثم اخضرّ بعده.
 */
import { describe, expect, it } from 'vitest';
import { getMoneyTexts } from '../i18n/ar';
import { formatCount, formatMoney } from './format-money';

describe('79(ز)/ف2 — three decimals and grouping ALWAYS, one function', () => {
  it('whole amounts carry .000 always (القرار 79ز يعدّل القرار 25)', () => {
    expect(formatMoney(9, { texts: getMoneyTexts() }).display).toBe('9.000 د');
    expect(formatMoney('150', { texts: getMoneyTexts() }).display).toBe('150.000 د');
    expect(formatMoney(0, { texts: getMoneyTexts() }).display).toBe('0.000 د');
    expect(formatMoney(45, { texts: getMoneyTexts() }).display).toBe('45.000 د');
  });

  it('thousands separator ALWAYS with the three decimals', () => {
    // «عليك 1,472 د» التي رآها المالك — الشكل الصحيح بعد القرار:
    expect(formatMoney('1472', { texts: getMoneyTexts() }).display).toBe('1,472.000 د');
    expect(formatMoney('1250000.125', { texts: getMoneyTexts() }).display).toBe('1,250,000.125 د');
    expect(formatMoney('1280', { texts: getMoneyTexts() }).display).toBe('1,280.000 د');
  });

  it('the fraction part is always the full three digits (.000 included)', () => {
    expect(formatMoney('150.000', { texts: getMoneyTexts() }).frac).toBe('.000');
    expect(formatMoney('150', { texts: getMoneyTexts() }).frac).toBe('.000');
    expect(formatMoney('12450', { texts: getMoneyTexts() }).int).toBe('12,450');
    expect(formatMoney('12450', { texts: getMoneyTexts() }).display).toBe('12,450.000 د');
  });

  it('the shape is ONE for directions and debts — «−» for below zero alone (القرار 85 §1 rule 5)', () => {
    expect(formatMoney(9, { flow: 'in', texts: getMoneyTexts() }).display).toBe('9.000 د');
    expect(formatMoney(9, { flow: 'out', texts: getMoneyTexts() }).display).toBe('9.000 د');
    expect(formatMoney(45, { debt: 'forYou', texts: getMoneyTexts() }).display).toBe('لك 45.000 د');
    expect(formatMoney(-3, { texts: getMoneyTexts() }).display).toBe('−3.000 د');
  });

  it('hidden and missing keep their own shapes (no digits to format)', () => {
    expect(formatMoney('12450.125', { hidden: true, texts: getMoneyTexts() }).display).toBe('•••• د');
    expect(formatMoney(null, { texts: getMoneyTexts() }).display).toBe('—');
  });

  it('the screen-reader words stay the full words (12 دينار و500 فلس)', () => {
    expect(formatMoney('12.500', { texts: getMoneyTexts() }).aria).toBe('12 دينار و500 فلس');
    expect(formatMoney(9, { texts: getMoneyTexts() }).aria).toBe('9 دينار');
  });
});

describe('formatCount — العدد بفاصل آلاف (ف2: «1,554»)', () => {
  it('groups western digits every three, no decimals', () => {
    expect(formatCount(1554)).toBe('1,554');
    expect(formatCount(6)).toBe('6');
    expect(formatCount(0)).toBe('0');
    expect(formatCount(999)).toBe('999');
    expect(formatCount(1000)).toBe('1,000');
    expect(formatCount(1000000)).toBe('1,000,000');
  });

  it('accepts numeric strings and keeps a leading minus for negatives', () => {
    expect(formatCount('1554')).toBe('1,554');
    expect(formatCount(-12345)).toBe('−12,345');
  });

  it('is pure: same input, same output', () => {
    expect(formatCount(1554)).toBe(formatCount(1554));
  });
});
