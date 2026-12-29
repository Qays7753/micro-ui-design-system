import { test } from 'vitest';
import { MOVEMENTS, FUNDS, ORDERS, DEBTS, orderPaid } from '../data/index';
test('balances', () => {
  for (const o of ORDERS) {
    const linked = MOVEMENTS.filter(m => m.linkedOrderId === o.id);
    console.log('ORDER', o.id, o.status, 'price', o.price, 'prepaid', o.prepaid, 'paid', orderPaid(o, MOVEMENTS),
      '| mv:', linked.map(m => `${m.id}:${m.op}:${m.type}${m.fund?':'+m.fund:''}:${m.amount}${!m.saved?'(draft)':''}`).join(' ') || 'NONE');
  }
  for (const d of DEBTS) console.log('DEBT', d.id, d.kind, d.party, 'total', d.total, 'paid', d.paid, 'rem', d.remaining, 'order', d.linkedOrderId, 'settled', d.settled, 'voided', d.voided ?? false);
});
