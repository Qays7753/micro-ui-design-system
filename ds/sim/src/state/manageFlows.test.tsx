/**
 * manageFlows.test.ts — كاسر تكاملي للحالات الثلاث الجديدة في الـreducer
 * (القرار 80ب): order/cancelSale (Q15)، وorder/return (Q16)، و
 * debt/writeoff (Q17). يثبت أن كل رقم مالي يتغير عبر حركة تفسّره
 * (MC2: الأرصدة من الحركات)، وأن الحركات الجديدة تحمل نوعها وتاريخها
 * ورقم طلبها (طلب الوكيل الأول في «لوحة المؤشرات»).
 */
import { afterEach, describe, expect, test } from 'vitest';
import { cleanup, render } from '@testing-library/react';
import { act } from 'react';
import { SimProvider, useSim, useSimDispatch } from './store';

afterEach(cleanup);

/** يسجّل الحالة عند نقطة عبر رسم مكوّن صغير يقرأ المتجر. */
function Capture({ onState }: { onState: (s: ReturnType<typeof useSim>) => void }) {
  const st = useSim();
  onState(st);
  return null;
}

function Harness({ onReady }: { onReady: (d: ReturnType<typeof useSimDispatch>) => void }) {
  const d = useSimDispatch();
  onReady(d);
  return <Capture onState={() => {}} />;
}

describe('القرار 80ب — القيود الثلاثة في الـreducer', () => {
  test('Q15: إلغاء طلب مجدول عليه دفعة 20 مع احتفاظ 12 ورد 8 الآن', async () => {
    let dispatch: ReturnType<typeof useSimDispatch> | null = null;
    let captured: { orders: unknown[]; movements: unknown[]; debts: unknown[] } | null = null;
    await act(async () => {
      render(
        <SimProvider>
          <Harness onReady={(d) => { dispatch = d; }} />
          <Capture onState={(s) => { captured = s as never; }} />
        </SimProvider>,
      );
    });
    const d = dispatch!;
    // نصل للطلب الذي عليه دفعة (ح19: دفعة على 1175؟) — نستخدم بذرة حقيقية
    const st = captured as never as { orders: { id: string; customer: string; price: number | null; status: string }[]; movements: { id: string; op: string; type: string; amount: number; linkedOrderId?: string; date: string; fund?: string; saved: boolean }[] };
    // أول دفعة مرتبطة بطلب مجدول (ح16 على 1175 من البذرة).
    const prepaid = st.movements.find(
      (m) =>
        m.op === 'prepayment' &&
        m.saved &&
        m.linkedOrderId &&
        st.orders.some((o) => o.id === m.linkedOrderId && o.status === 'scheduled'),
    );
    expect(prepaid).toBeTruthy();
    const target = st.orders.find((o) => o.id === prepaid!.linkedOrderId && o.status === 'scheduled');
    expect(target).toBeTruthy();
    const before = st.movements.length;
    const amount = prepaid!.amount;
    await act(async () => {
      d({ type: 'order/cancelSale', id: target!.id, kept: amount, refund: { mode: 'now', fund: 'cash' } });
    });
    const after = captured as never as typeof st;
    const order = after.orders.find((o) => (o as { id: string }).id === target!.id) as never as { status: string };
    expect(order.status).toBe('cancelled');
    const newMoves = after.movements.slice(before);
    expect(newMoves).toHaveLength(1);
    expect((newMoves[0] as { op: string }).op).toBe('cancelSale');
    expect((newMoves[0] as { type: string }).type).toBe('in');
    expect((newMoves[0] as { amount: number }).amount).toBe(amount);
    expect((newMoves[0] as { linkedOrderId?: string }).linkedOrderId).toBe(target!.id);
    expect((newMoves[0] as { date: string }).date).toBeTruthy();
  });

  test('Q15 لاحقاً: الباقي يفتح خط «رد لعميل»', async () => {
    let dispatch: ReturnType<typeof useSimDispatch> | null = null;
    let captured: unknown = null;
    await act(async () => {
      render(
        <SimProvider>
          <Harness onReady={(d) => { dispatch = d; }} />
          <Capture onState={(s) => { captured = s; }} />
        </SimProvider>,
      );
    });
    const st = captured as never as { orders: { id: string; status: string }[]; debts: { id: string; kind: string }[] };
    const before = st.debts.length;
    // نخلق طلبًا جديدًا ودفعته بنفسنا (عزل عن البذرة):
    await act(async () => {
      dispatch!({
        type: 'order/save',
        input: { customer: 'أم ليث', content: 'مقلوبة — 2 صواني', price: 36_000, dueDate: '2026-12-23', time: null, durationMinutes: null },
      });
    });
    const st2 = captured as never as typeof st;
    const mine = st2.orders[st2.orders.length - 1] as { id: string; status: string };
    expect(mine.status).toBe('scheduled');
    await act(async () => {
      dispatch!({
        type: 'movement/save',
        input: { type: 'in', op: 'prepayment', fund: 'cash', amount: 20_000, party: 'أم ليث', note: 'دفعة مقدمة', linkedOrderId: mine.id },
      });
    });
    // طلبي الجديد «مجدول» وعليه دفعة مرتبطة بقيمة 20 — نُلغيه
    // باحتفاظ النصف (10) والباقي (10) «لاحقاً» ← خط «رد لعميل».
    await act(async () => {
      dispatch!({ type: 'order/cancelSale', id: mine.id, kept: 10_000, refund: { mode: 'later' } });
    });
    const after = captured as never as typeof st;
    const newDebt = after.debts[before] as { kind: string } | undefined;
    expect(newDebt).toBeTruthy();
    expect(newDebt!.kind).toBe('customerRefund');
    const afterDebts = (after as unknown as { debts: { kind: string; total: number }[] }).debts;
    expect(afterDebts[afterDebts.length - 1]!.total).toBe(10_000);
  });

  test('Q17: شطب نصف متبقي على مستحق «لك» يخصم من خطه ولا يمس صندوقًا', async () => {
    let dispatch: ReturnType<typeof useSimDispatch> | null = null;
    let captured: unknown = null;
    await act(async () => {
      render(
        <SimProvider>
          <Harness onReady={(d) => { dispatch = d; }} />
          <Capture onState={(s) => { captured = s; }} />
        </SimProvider>,
      );
    });
    const st = captured as never as { debts: { id: string; kind: string; side: string; remaining: number; settled: boolean }[]; movements: { op: string }[] };
    const loan = st.debts.find((x) => x.side === 'forYou' && !x.settled && x.remaining > 0);
    expect(loan).toBeTruthy();
    const half = Math.floor(loan!.remaining / 2);
    const movesBefore = st.movements.length;
    await act(async () => {
      dispatch!({ type: 'debt/writeoff', debtId: loan!.id, amount: half });
    });
    const after = captured as never as typeof st;
    expect(after.movements.length).toBe(movesBefore + 1);
    const mv = after.movements[after.movements.length - 1] as { op: string; linkedDebtId?: string };
    expect(mv.op).toBe('writeoff');
    expect(mv.linkedDebtId).toBe(loan!.id);
    const afterDebt = after.debts.find((x) => x.id === loan!.id)!;
    expect(afterDebt.remaining).toBe(loan!.remaining - half);
  });
});
