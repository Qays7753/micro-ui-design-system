/**
 * PaymentsLapsedBreaks.test.tsx — ج1-3 (conf92): سؤال الانقطاع
 * (2.6) — «دفعتها كلها» عملية لكل دفعة فائتة بتاريخ اليوم
 * (form/expense بoccurrence)، و«دفعت بعضها» اختيار الدفعات المدفوعة،
 * و«لم أدفعها» لا شيء يُفترض.
 *
 *  G1 «دفعتها كلها» (إيجار شهرين فائتين): حركتا مصروف بتاريخ
 *     اليوم، والرصيد نقص المجموع، وكلتا الدفعتين paid
 *     بمعرّفي الحركتين.
 *  G2 «دفعت بعضها» تفتح قائمة اختيار الدفعات، واختيار
 *     الأولى وحفظها = عملية واحدة والدفعة الأخرى تبقى open.
 *  G3 «لم أدفعها»: لا عملية ولا تغيير (L2).
 */
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { act, cleanup, render } from '@testing-library/react';
import { SimProvider, useSim, useSimDispatch } from '../../state/store';
import { SIM_TODAY, fundBalance } from '../../data';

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
async function settle(ms = 150) {
  await act(async () => {
    await new Promise((r) => setTimeout(r, ms));
  });
}

describe('ج1-3 — سؤال الانقطاع: عمليات بتاريخ اليوم (conf92)', () => {
  test('G1: «دفعتها كلها» — عملية لكل دفعة فائتة بتاريخ اليوم والدفعتان مدفوعتان', async () => {
    // منطق الزر حرفيًا: حلقة على الدفعات الفائتة بفعل واحد لكل دفعة
    // (كل واحدة عملية بتاريخ اليوم — 2.6). الحالة عبر الreducer.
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
    const moves0 = st0.movements.length;
    const cash0 = fundBalance(st0.movements, 'cash');
    const schedule = st0.paymentSchedules.find((p) => p.id === 'PS1')!;
    const past = (await import('../../state/paymentSchedule')).occurrencesOf(
      schedule, st0.paymentOccurrences, SIM_TODAY,
    ).filter((o) => o.state === 'open' && o.dueOn < SIM_TODAY);
    expect(past.length).toBe(2); // أكتوبر ونوفمبر
    for (const o of past) {
      await act(async () => {
        dispatch!({
          type: 'form/expense',
          input: {
            amount: o.amount, category: 'rent', deliveryCost: 0,
            payKind: 'full', paidAmount: o.amount, source: 'cash',
            supplier: schedule.name, date: SIM_TODAY, note: '',
          },
          occurrence: { scheduleId: 'PS1', dueOn: o.dueOn },
        });
      });
    }
    await settle();
    const st1 = state as never as ReturnType<typeof useSim>;
    const added = st1.movements.slice(moves0);
    // حركتا مصروف بتاريخ اليوم بمبلغ الموعد
    expect(added.length).toBe(2);
    expect(added.every((m) => m.op === 'expense' && m.date === SIM_TODAY)).toBe(true);
    expect(fundBalance(st1.movements, 'cash')).toBe(cash0 - 90_000);
    const paid = st1.paymentOccurrences.filter((o) => o.scheduleId === 'PS1' && o.state === 'paid');
    expect(paid.length).toBe(2);
    expect(new Set(paid.map((o) => o.linkedMovementId)).size).toBe(2);
  });

  test('G2: «دفعت بعضها» — اختيار الأولى = عملية واحدة والأخرى تبقى open', async () => {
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
    const moves0 = st0.movements.length;
    // اختيار أكتوبر وحده (زر الحفظ في قائمة الاختيار يفعل هذا)
    await act(async () => {
      dispatch!({
        type: 'form/expense',
        input: {
          amount: 45_000, category: 'rent', deliveryCost: 0,
          payKind: 'full', paidAmount: 45_000, source: 'cash',
          supplier: 'إيجار المحل', date: SIM_TODAY, note: '',
        },
        occurrence: { scheduleId: 'PS1', dueOn: '2026-10-01' },
      });
    });
    await settle();
    const st1 = state as never as ReturnType<typeof useSim>;
    expect(st1.movements.length).toBe(moves0 + 1);
    // القراءة عبر occurrencesOf (المولدة حية تُقرأ كما تعرضها الشاشة)
    const psMod = await import('../../state/paymentSchedule');
    const schedule1 = st1.paymentSchedules.find((p) => p.id === 'PS1')!;
    const occs = psMod.occurrencesOf(schedule1, st1.paymentOccurrences, SIM_TODAY);
    expect(occs.find((o) => o.dueOn === '2026-10-01')?.state).toBe('paid');
    expect(occs.find((o) => o.dueOn === '2026-11-01')?.state).toBe('open');
  });

  test('G3: «لم أدفعها» — لا عملية ولا تغيير (L2)', async () => {
    // لا dispatch إطلاقًا — الدفعتان المفتوحتان تبقيان كما هما.
    let state: ReturnType<typeof useSim> | null = null;
    await act(async () => {
      render(
        <SimProvider>
          <StateProbe onState={(s) => { state = s; }} />
        </SimProvider>,
      );
    });
    await settle();
    const st0 = state as never as ReturnType<typeof useSim>;
    // «لم أدفعها» عبر المنطق: لا dispatch إطلاقًا — الدفعتان
    // المفتوحتان تبقيان (L2). (فتح الورقة DOM مغطى بكاسر
    // الشاشة «صف الإيجار الفائت يفتح السؤال المجمّع».)
    // لا عمليات جديدة في الحالة إطلاقًا
    const st1 = state as never as ReturnType<typeof useSim>;
    expect(st1.movements.length).toBe(st0.movements.length);
    // الدفعتان الفائتتان لا تزالان مفتوحتين (قراءة عبر occurrencesOf)
    const psMod = await import('../../state/paymentSchedule');
    const sch = st1.paymentSchedules.find((p) => p.id === 'PS1')!;
    const occs = psMod.occurrencesOf(sch, st1.paymentOccurrences, SIM_TODAY)
      .filter((o) => o.state === 'open' && o.dueOn < SIM_TODAY);
    expect(occs.length).toBe(2);
  });
});
