import { describe, expect, it } from 'vitest';
import { initialState } from './initial';
import { reducer } from './reducer';
import { returnEffect } from './manageOps';
describe('dbg', () => {
  it('return effect stamps credits', () => {
    const fx = returnEffect({ orderId: 'o1', customer: null, netRevenue: 100_000, outstanding: 70_000, amount: 80_000, refund: { mode: 'now', fund: 'cash' }, date: '2026-11-27', debtId: 'د9' });
    expect(fx.movements[0]!.debtCredits).toEqual({ 'د9': 70_000 });
  });
  it('reducer return journey', () => {
    let s = initialState();
    s = reducer(s, { type: 'order/save', input: { customer: 'أم ليث', content: 'مقلوبة', price: 100_000, dueDate: '2026-12-22', time: null, durationMinutes: null } });
    const order = s.orders[s.orders.length - 1]!;
    s = reducer(s, { type: 'order/deliver', id: order.id });
    s = reducer(s, { type: 'movement/save', input: { type: 'in', op: 'collect', fund: 'cash', amount: 30_000, party: 'أم ليث', note: 'تحصيل', linkedOrderId: order.id } });
    s = reducer(s, { type: 'order/return', id: order.id, amount: 80_000, refund: { mode: 'now', fund: 'cash' } });
    const rets = s.movements.filter((m) => m.op === 'return');
    expect(rets.map((m) => ({ a: m.amount, c: m.debtCredits }))).toEqual([{ a: 80_000, c: { 'د9': 70_000 } }, { a: 10_000, c: undefined }]);
    const line = s.debts.find((d) => d.linkedOrderId === order.id && d.kind === 'saleRemainder')!;
    expect({ paid: line.paid, remaining: line.remaining }).toEqual({ paid: 100_000, remaining: 0 });
  });
});
