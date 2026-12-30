/* مؤقت — أرقام Zman Greens قبل تعديل حساب المبيعات (يُحذف ولا يُرفع). */
import { describe, it } from 'vitest';
import { MOVEMENTS, ORDERS, DEBTS, FUNDS, SIM_TODAY, WEEK_START, WEEK_END } from './data';
import { periodFigures } from './indicators/figures';
import type { Movement } from './data/types';

const iso = (d: Date): string => d.toISOString().slice(0, 10);
const day = (offset: number): string => {
  const d = new Date(`${SIM_TODAY}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + offset);
  return iso(d);
};

/** BEFORE: حساب بطاقة اليوم الحالي (sale وحدها — كما في TodayScreen). */
const daySalesBefore = (rows: readonly Movement[], date: string): number =>
  rows
    .filter((m) => m.saved && !m.cancelled && m.date === date && m.type === 'in' && m.op === 'sale')
    .reduce((s, m) => s + m.amount, 0);

const d = (fils: number): string => (fils / 1000).toFixed(3);

describe('أرقام Zman Greens — قبل التعديل', () => {
  it('البطاقة والخط الصغير', () => {
    console.log('=== البطاقة (قبل) ===');
    console.log('مبيعات اليوم 11-27:', d(daySalesBefore(MOVEMENTS, SIM_TODAY)));
    console.log('مبيعات أمس 11-26:', d(daySalesBefore(MOVEMENTS, day(-1))));
    const sparkBefore: string[] = [];
    for (let i = 13; i >= 0; i--) sparkBefore.push(d(daySalesBefore(MOVEMENTS, day(-i))));
    console.log('الخط الصغير (آخر 14 يوماً):', sparkBefore.join(' | '));
  });

  it('أرقام مشروعك (periodFigures — قبل)', () => {
    const input = { movements: MOVEMENTS, debts: DEBTS, orders: ORDERS, funds: FUNDS, today: SIM_TODAY };
    const month = periodFigures(input, { start: '2026-11-01', end: '2026-11-30' }, { unknownOpening: false });
    const week = periodFigures(input, { start: WEEK_START, end: WEEK_END }, { unknownOpening: false });
    console.log('=== لوحة المؤشرات (قبل) ===');
    console.log('شهر 11/2026: مبيعات', d(month.sales), '· مرتجعات وخصومات', d(month.returnsAndDiscounts), '· صافي المبيعات', d(month.netSales), '· مصاريف', d(month.expenses), '· صافي الربح', d(month.netProfit), '· من كل 10', month.per10);
    console.log('أسبوع 22–28/11: مبيعات', d(week.sales), '· مرتجعات وخصومات', d(week.returnsAndDiscounts), '· صافي المبيعات', d(week.netSales), '· مصاريف', d(week.expenses), '· صافي الربح', d(week.netProfit));
  });

  it('«اسأل» — الخامس (sale وحدها، بلا تعديل)', () => {
    const askDaySales = (rows: readonly Movement[], date: string): number =>
      rows.filter((m) => m.saved && m.date === date && m.type === 'in' && m.op === 'sale').reduce((s, m) => s + m.amount, 0);
    console.log('=== اسأل (قبل وبعد — لا يتغير) ===');
    console.log('اسأل مبيعات اليوم 11-27:', d(askDaySales(MOVEMENTS, SIM_TODAY)));
    console.log('اسأل مبيعات أمس 11-26:', d(askDaySales(MOVEMENTS, day(-1))));
  });

  it('حركة اليوم المرشحة للتغيير', () => {
    const interesting = MOVEMENTS.filter((m) => m.saved && m.date >= '2026-11-14' && (m.op === 'sale' || m.op === 'deliver' || m.op === 'prepayment' || m.op === 'cancelSale'));
    console.log('=== حركات البيع/التسليم/الدفع 11-14 → 11-27 ===');
    for (const m of interesting) console.log(m.id, m.op, m.type, m.date, d(m.amount), m.linkedOrderId ?? '');
  });
});
