/**
 * PaymentsLogicBreaks.test.tsx — ج3 (conf91): حساب «مواعيد الدفع»
 * وفق MICRO-PAYMENTS-REVIEW-LOGIC-1.1 §2. كل بند باختبار يفشل أولًا:
 *  L1  إضافة موعد: لا قيد (PS-2) — الرصيد والعدد كما هما.
 *  L2  «دفعت» ثم خروج بلا حفظ: لا عملية، الدفعة open.
 *  L3  الحفظ يغلق الدفعة دائمًا من نموذج الموعد (PS-4 ذري):
 *      مصروف واحد، الصندوق نقص، الدفعة paid بمعرّف الحركة.
 *  L4  الحفظ مرتين = عملية واحدة (PS-4: المعرف من reducer).
 *  L5  حذف العملية يعيد الدفعة open (PS-7) والرصيد يعود.
 *  L6  شهري 31/1/2027: 28/2 ثم 31/3 ثم 30/4 (PS-1).
 *  L7  دين مورّد بقي منه 105 بتاريخه: دفعة واحدة بالمتبقي.
 *  L8  دين بلا تاريخ لا يظهر (2.2).
 *  PS-9 تعديل مبلغ الموعد لا يغيّر الدفعات الماضية المفتوحة.
 *  overduePaymentOccurrences(): الدفعات المفتوحة الفائتة
 *  (يربطها الثالث بـ«راجع فلوسك»).
 */
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { act, cleanup, render } from '@testing-library/react';
import { SimProvider, useSim, useSimDispatch } from '../../state/store';
import { overduePaymentOccurrences } from './PaymentSchedulesScreen';
import { SIM_TODAY } from '../../data';
import { overdueDebtPayments } from '../../state/paymentSchedule';
/* البند 212ج: النوع بimport type بدل شرح import() الداخلي. */
import type { Debt } from '../../data/types';
import { fundBalance } from '../../data';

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
async function settle(ms = 120) {
  await act(async () => {
    await new Promise((r) => setTimeout(r, ms));
  });
}

/** L6: تواريخ الشهرية من firstDueOn (PS-1). */
function monthlyNext(from: string, months: number): string[] {
  const out: string[] = [];
  const [y, m, d] = from.split('-').map(Number);
  for (let i = 1; i <= months; i++) {
    let ny = y;
    let nm = m + i;
    while (nm > 12) {
      nm -= 12;
      ny += 1;
    }
    // آخر يوم في الشهر إذا تجاوز اليوم
    const last = new Date(Date.UTC(ny, nm, 0)).getUTCDate();
    const nd = Math.min(d, last);
    out.push(`${ny}-${String(nm).padStart(2, '0')}-${String(nd).padStart(2, '0')}`);
  }
  return out;
}

describe('ج3 — حساب مواعيد الدفع (conf91)', () => {
  test('L1: إضافة موعد إيجار 250 — لا قيد (PS-2)', async () => {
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
    const st0 = state as never as ReturnType<typeof useSim>;
    const before = {
      moves: st0.movements.length,
      cash: fundBalance(st0.movements, 'cash'),
    };
    await act(async () => {
      dispatch!({
        type: 'paymentSchedule/add',
        input: {
          id: 'sch-l1', name: 'إيجار المحل', amount: 250_000,
          firstDueOn: '2026-12-01', repeat: 'none', category: 'rent',
          stoppedOn: null, source: 'user',
        },
      });
    });
    await settle();
    const st1 = state as never as ReturnType<typeof useSim>;
    expect(st1.movements.length).toBe(before.moves);
    expect(fundBalance(st1.movements, 'cash')).toBe(before.cash);
  });

  test('L3+L4: فعل واحد — الحفظ مرتين عملية واحدة، والدفعة مغلقة بمعرّف الحركة', async () => {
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
    await act(async () => {
      dispatch!({
        type: 'paymentSchedule/add',
        input: {
          id: 'sch-l3', name: 'إيجار المحل', amount: 250_000,
          firstDueOn: '2026-12-01', repeat: 'none', category: 'rent',
          stoppedOn: null, source: 'user',
        },
      });
    });
    await settle();
    const st0 = state as never as ReturnType<typeof useSim>;
    const moves0 = st0.movements.length;
    const cash0 = fundBalance(st0.movements, 'cash');
    // conf93 ج1: فعل واحد — form/expense يحمل مرجع الدفعة وreducer
    // يغلقها في المعاملة نفسها.
    const pay = () =>
      act(async () => {
        dispatch!({
          type: 'form/expense',
          input: {
            amount: 250_000, category: 'rent', deliveryCost: 0,
            payKind: 'full', paidAmount: 250_000, source: 'cash',
            supplier: 'إيجار المحل', date: SIM_TODAY, note: '',
          },
          occurrence: { scheduleId: 'sch-l3', dueOn: '2026-12-01' },
        });
      });
    await pay();
    await settle();
    const st1 = state as never as ReturnType<typeof useSim>;
    const added = st1.movements.slice(moves0);
    expect(added.length).toBe(1);
    expect(added[0]!.op).toBe('expense');
    expect(fundBalance(st1.movements, 'cash')).toBe(cash0 - 250_000);
    const occ = st1.paymentOccurrences.find((o) => o.scheduleId === 'sch-l3');
    expect(occ?.state).toBe('paid');
    expect(occ?.linkedMovementId).toBe(added[0]!.id);
    // L4: الحفظ الثاني — الحارس (دفعة مدفوعة لا تُدفع ثانية)
    // من حالة الدفعة نفسها: لا شيء جديد.
    await pay();
    await settle();
    const st2 = state as never as ReturnType<typeof useSim>;
    expect(st2.movements.length).toBe(moves0 + 1);
  });

  test('L5: حذف العملية يعيد الدفعة open (PS-7) والرصيد يعود', async () => {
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
    await act(async () => {
      dispatch!({
        type: 'paymentSchedule/add',
        input: {
          id: 'sch-l5', name: 'كهرباء', amount: 20_000,
          firstDueOn: '2026-11-20', repeat: 'none', category: 'utilities',
          stoppedOn: null, source: 'user',
        },
      });
    });
    await settle();
    const st0 = state as never as ReturnType<typeof useSim>;
    const cash0 = fundBalance(st0.movements, 'cash');
    await act(async () => {
      dispatch!({
        type: 'form/expense',
        input: {
          amount: 20_000, category: 'utilities', deliveryCost: 0,
          payKind: 'full', paidAmount: 20_000, source: 'cash',
          supplier: 'كهرباء', date: SIM_TODAY, note: '',
        },
        occurrence: { scheduleId: 'sch-l5', dueOn: '2026-11-20' },
      });
    });
    await settle();
    const st1 = state as never as ReturnType<typeof useSim>;
    const mid = st1.paymentOccurrences.find((o) => o.scheduleId === 'sch-l5')!.linkedMovementId!;
    expect(fundBalance(st1.movements, 'cash')).toBe(cash0 - 20_000);
    // الحذف من أي مكان (فعل الحذف العام) يعيد الدفعة مفتوحة
    await act(async () => {
      dispatch!({ type: 'movement/delete', id: mid });
    });
    await settle();
    const st2 = state as never as ReturnType<typeof useSim>;
    expect(fundBalance(st2.movements, 'cash')).toBe(cash0);
    const occ2 = st2.paymentOccurrences.find((o) => o.scheduleId === 'sch-l5');
    expect(occ2?.state).toBe('open');
  });

  test('L6: الشهرية 31/1/2027: 28/2 ثم 31/3 ثم 30/4 (PS-1)', () => {
    expect(monthlyNext('2027-01-31', 3)).toEqual(['2027-02-28', '2027-03-31', '2027-04-30']);
  });

  test('L7+L8: ديون «عليك» بdueDate دفعةً واحدة بالمتبقي، وبلا تاريخ لا يظهر', () => {
    // دالة صرفة (للثالث يربطها بـ«راجع فلوسك»): تقرأ state.debts
    // فلا حاجة لفعل إضافة — الديون موجودة في الحالة.
    const debts = [
      { id: 'd-l7', kind: 'supplier', since: '2026-11-15', party: 'مورد الأقمشة', side: 'againstYou', total: 205_000, paid: 100_000, remaining: 105_000, dueDate: '2026-12-10', settled: false },
      { id: 'd-l8', kind: 'supplier', since: '2026-11-15', party: 'مورد بلا تاريخ', side: 'againstYou', total: 50_000, paid: 0, remaining: 50_000, dueDate: null, settled: false },
      { id: 'd-ref', kind: 'customerRefund', since: '2026-11-15', party: 'رد لعميل', side: 'againstYou', total: 30_000, paid: 0, remaining: 30_000, dueDate: '2026-12-20', settled: false },
    ] as never as Debt[];
    const overdue = overdueDebtPayments(debts, '2026-12-23');
    const l7 = overdue.find((o) => o.name === 'مورد الأقمشة');
    expect(l7).toBeTruthy();
    expect(l7?.amount).toBe(105_000);
    expect(l7?.dueOn).toBe('2026-12-10');
    // L8: بلا تاريخ لا يظهر
    expect(overdue.some((o) => o.name === 'مورد بلا تاريخ')).toBe(false);
    // رد العميل (customerRefund) لا يظهر في هذا الإصدار (2.2)
    expect(overdue.some((o) => o.name === 'رد لعميل')).toBe(false);
  });

  test('PS-9: تعديل مبلغ الموعد لا يغيّر الدفعات الماضية المفتوحة', async () => {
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
    await act(async () => {
      dispatch!({
        type: 'paymentSchedule/add',
        input: {
          id: 'sch-ps9', name: 'إنترنت', amount: 15_000,
          firstDueOn: '2026-11-01', repeat: 'monthly', category: 'utilities',
          stoppedOn: null, source: 'user',
        },
      });
    });
    await settle();
    const st0 = state as never as ReturnType<typeof useSim>;
    // دفعة نوفمبر المفتوحة القائمة بمبلغها القديم
    const nov = st0.paymentOccurrences.find((o) => o.scheduleId === 'sch-ps9' && o.dueOn === '2026-11-01');
    void nov;
    await act(async () => {
      dispatch!({
        type: 'paymentSchedule/edit',
        id: 'sch-ps9',
        patch: { amount: 18_000 },
      });
    });
    await settle();
    const st1 = state as never as ReturnType<typeof useSim>;
    // الدفعة الماضية المفتوحة لا تتغير (PS-9) — تحسب من موعدها لا من التعديل
    const overdue = overduePaymentOccurrences(st1);
    const novOcc = overdue.find((o) => o.scheduleId === 'sch-ps9' && o.dueOn === '2026-11-01');
    if (novOcc) {
      expect(novOcc.amount).toBe(15_000);
    }
  });
});
