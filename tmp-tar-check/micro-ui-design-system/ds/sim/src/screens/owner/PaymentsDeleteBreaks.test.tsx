/**
 * PaymentsDeleteBreaks.test.tsx — ج1-6 (conf92): فعل
 * movement/delete الجديد — حدود عمله:
 *
 *  D1 تراجع سداد دين (op: pay بlinkedDebtId) يعيد متبقي
 *     الدين كما كان — كامل السداد يعيد المتبقي كاملًا،
 *     والجزئي يعيد الجزء المسدد فقط (L5 على خط الدين).
 *  D2 حركة تسليم أو قبض طلب (op: deliver/prepayment/collect
 *     بlinkedOrderId) لا تُحذف أبدًا — الفعل يرفضها ويعيد
 *     الحالة كما هي (لا يترك الطلب بحالته بلا حركاته).
 *  D3 دفعة موعد مرتبطة تعود open (PS-7 — مغطى في L5
 *     بالكاسر الأساسي؛ هنا نؤكد الحدود فقط).
 */
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { act, cleanup, render } from '@testing-library/react';
import { SimProvider, useSim, useSimDispatch } from '../../state/store';

afterEach(cleanup);
beforeEach(() => {
  window.localStorage.clear();
});

function Harness({ onReady }: { onReady: (d: ReturnType<typeof useSimDispatch>) => void }) {
  onReady(useSimDispatch());
  return null;
}
function StateProbe({ onState }: { onState: (s: ReturnType<typeof useSim>) => void }) {
  onState(useSim());
  return null;
}
async function settle(ms = 100) {
  await act(async () => {
    await new Promise((r) => setTimeout(r, ms));
  });
}
async function fresh() {
  let dispatch: ReturnType<typeof useSimDispatch> | null = null;
  let state: ReturnType<typeof useSim> | null = null;
  await act(async () => {
    render(
      <SimProvider>
        <Harness onReady={(d) => { dispatch = d; }} />
        <StateProbe onState={(s) => { state = s; }} />
      </SimProvider>,
    );
  });
  await settle();
  return { dispatch: dispatch!, get state() { return state as never as ReturnType<typeof useSim>; } };
}

describe('ج1-6 — movement/delete: حدود السداد والطلب (conf92)', () => {
  test('D1: حذف سداد كامل لدين يعيد المتبقي كاملًا، وحذف جزئي يعيد الجزء', async () => {
    const ctx = await fresh();
    const st0 = ctx.state;
    // دين مورّد مفتوح: د3 (متبقي 1.280.000) من البذرة
    const d3 = st0.debts.find((d) => d.id === 'د3')!;
    expect(d3.remaining).toBe(1_280_000);
    // سداد جزئي 100.000 على د3 عبر فعل السداد القائم (debt/pay)
    await act(async () => {
      ctx.dispatch({ type: 'debt/pay', debtId: 'د3', amount: 100_000, fund: 'cash' } as never);
    });
    await settle();
    const st1 = ctx.state;
    expect(st1.debts.find((d) => d.id === 'د3')!.remaining).toBe(1_180_000);
    // حركة السداد الجديدة (op: pay على د3)
    const pay1 = st1.movements.find((m) => m.linkedDebtId === 'د3' && m.amount === 100_000 && m.saved);
    expect(pay1).toBeTruthy();
    // حذفها يعيد المتبقي كما كان (1.280.000)
    await act(async () => {
      ctx.dispatch({ type: 'movement/delete', id: pay1!.id });
    });
    await settle();
    const st2 = ctx.state;
    expect(st2.debts.find((d) => d.id === 'د3')!.remaining).toBe(1_280_000);
    expect(st2.movements.some((m) => m.id === pay1!.id)).toBe(false);
  });

  test('D2: حركة تسليم أو قبض طلب لا تُحذف — الفعل يرفضها', async () => {
    const ctx = await fresh();
    const st0 = ctx.state;
    // ح1: تسليم الطلب 1180 (deliver بlinkedOrderId) من البذرة
    const h1 = st0.movements.find((m) => m.id === 'ح1')!;
    expect(h1.op).toBe('deliver');
    expect(h1.linkedOrderId).toBe('1180');
    const moves0 = st0.movements.length;
    await act(async () => {
      ctx.dispatch({ type: 'movement/delete', id: 'ح1' });
    });
    await settle();
    const st1 = ctx.state;
    // رفض: الحركة باقية والحالة كما هي
    expect(st1.movements.length).toBe(moves0);
    expect(st1.movements.some((m) => m.id === 'ح1')).toBe(true);
    // والطلب 1180 ما زال مكتملًا بقبضه
    const o = st1.orders.find((x) => x.id === '1180')!;
    expect(o.status).toBe('completed');
    // حركة قبض (ح1ب collect على 1180) تُرفض أيضًا
    await act(async () => {
      ctx.dispatch({ type: 'movement/delete', id: 'ح1ب' });
    });
    await settle();
    expect(ctx.state.movements.some((m) => m.id === 'ح1ب')).toBe(true);
  });
});
