/**
 * PaymentsPS11Breaks.test.tsx — ج1-4 (conf92): PS-11 في نموذج
 * المصروف المفتوح من الأزرار السريعة وحده:
 *  - له دفعة مفتوحة بالتصنيف نفسه ضمن 10 أيام ⇒ خيار ظاهر
 *    غير محدد: «هذا هو موعد: {الاسم} {التاريخ}».
 *  - تحديده مع الحفظ يغلق الدفعة (payment/pay الذري).
 *  - دون تحديده تبقى الدفعة مفتوحة (لا إغلاق تلقائي) — L11.
 *  - النموذج المفتوح من «مواعيد الدفع» (scheduleOcc) لا يعرض
 *    الخيار (دفعته معروفة أصلًا).
 *  - دفعة بتصنيف مختلف أو بعد 10 أيام ⇒ لا خيار.
 */
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { act, cleanup, fireEvent, render } from '@testing-library/react';
import { SimProvider, useSim, useSimDispatch } from '../../state/store';
import { ExpenseForm } from './forms/ExpenseForm';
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
function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1, pointerType: 'touch' });
  fireEvent.pointerUp(target, { pointerId: 1, pointerType: 'touch' });
  fireEvent.click(target);
}

/** إضافة موعد دفعة بالحالة (PS-11 يقرأ الجدول). */
async function addSchedule(
  dispatch: ReturnType<typeof useSimDispatch>,
  input: { id: string; name: string; amount: number; firstDueOn: string; category: string; repeat?: 'none' | 'monthly' },
) {
  await act(async () => {
    dispatch({
      type: 'paymentSchedule/add',
      input: {
        id: input.id, name: input.name, amount: input.amount,
        firstDueOn: input.firstDueOn, repeat: input.repeat ?? 'none', category: input.category,
        stoppedOn: null, source: 'user',
      },
    } as never);
  });
  await settle(100);
}

describe('ج1-4 — PS-11: خيار الموعد في نموذج المصروف من الأزرار السريعة (conf92)', () => {
  test('H1: دفعة بالتصنيف نفسه (إيجار) بعد 4 أيام — الخيار ظاهر غير محدد (L11)', async () => {
    let dispatch: ReturnType<typeof useSimDispatch> | null = null;
    await act(async () => {
      render(
        <SimProvider>
          <Harness onReady={(d) => { dispatch = d; }} />
          <ExpenseForm onDismiss={() => {}} recon={null} />
        </SimProvider>,
      );
    });
    await settle(200);
    // دفعة إيجار بعد 4 أيام من اليوم
    const in4 = new Date(`${SIM_TODAY}T00:00:00Z`);
    in4.setUTCDate(in4.getUTCDate() + 4);
    const iso4 = in4.toISOString().slice(0, 10);
    await addSchedule(dispatch!, { id: 'ps11-rent', name: 'إيجار المحل', amount: 45_000, firstDueOn: iso4, category: 'إيجار' });
    // نختار تصنيف «إيجار» في النموذج — الخيار يظهر عند تطابق التصنيف
    const rentBtn = [...document.querySelectorAll('button')].find((b) => (b.textContent ?? '').trim() === 'إيجار');
    press(rentBtn!);
    await settle(150);
    // الخيار ظاهر في نموذج المصروف — غير محدد
    expect(document.body.textContent).toContain('هذا هو موعد');
    expect(document.body.textContent).toContain('إيجار المحل');
    const opt = document.querySelector('[data-ds-check="ps11"], .mds-checkbox');
    expect(opt?.className.includes('mds-checkbox--selected')).toBe(false);
  });

  test('H2: دفعة بعد 12 يومًا (خارج النافذة) — لا خيار', async () => {
    let dispatch: ReturnType<typeof useSimDispatch> | null = null;
    await act(async () => {
      render(
        <SimProvider>
          <Harness onReady={(d) => { dispatch = d; }} />
          <ExpenseForm onDismiss={() => {}} recon={null} />
        </SimProvider>,
      );
    });
    await settle(200);
    const d12 = new Date(`${SIM_TODAY}T00:00:00Z`);
    d12.setUTCDate(d12.getUTCDate() + 12);
    await addSchedule(dispatch!, { id: 'ps11-far', name: 'إيجار بعيد', amount: 45_000, firstDueOn: d12.toISOString().slice(0, 10), category: 'إيجار' });
    expect(document.body.textContent).not.toContain('هذا هو موعد');
  });

  test('H3: تحديد الخيار مع الحفظ يغلق الدفعة (L11: دون تحديده تبقى مفتوحة)', async () => {
    // conf93 ج1-7: فعل واحد — الخيار المحدد يجعل occurrence
    // على form/expense نفسها، فالمصروف الواحد يغلق الدفعة
    // (لا حركة دفع ثانية). moves0 + 1 لا +2. لا تحديد ⇒ لا
    // occurrence ⇒ الدفعة مفتوحة (لا إغلاق تلقائي).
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
    const in4 = new Date(`${SIM_TODAY}T00:00:00Z`);
    in4.setUTCDate(in4.getUTCDate() + 4);
    const iso4 = in4.toISOString().slice(0, 10);
    await addSchedule(dispatch!, { id: 'ps11-b', name: 'إيجار المحل', amount: 45_000, firstDueOn: iso4, category: 'إيجار' });
    const st0 = state as never as ReturnType<typeof useSim>;
    const moves0 = st0.movements.length;
    const cash0 = fundBalance(st0.movements, 'cash');
    // الحفظ مع الخيار المحدد — كما يفعل save() في النموذج: فعل واحد
    await act(async () => {
      dispatch!({
        type: 'form/expense',
        input: {
          amount: 45_000, category: 'rent', deliveryCost: 0,
          payKind: 'full', paidAmount: 45_000, source: 'cash',
          supplier: '', date: SIM_TODAY, note: '',
        },
        occurrence: { scheduleId: 'ps11-b', dueOn: iso4 },
      });
    });
    await settle();
    const st1 = state as never as ReturnType<typeof useSim>;
    // فعل واحد: المصروف وحده — +1 لا +2، والرصيد نقص مرة واحدة
    expect(st1.movements.length).toBe(moves0 + 1);
    expect(fundBalance(st1.movements, 'cash')).toBe(cash0 - 45_000);
    const psMod = await import('../../state/paymentSchedule');
    const occ1 = psMod.occurrencesOf(
      st1.paymentSchedules.find((p) => p.id === 'ps11-b')!, st1.paymentOccurrences, SIM_TODAY,
    ).find((o) => o.dueOn === iso4);
    expect(occ1?.state).toBe('paid');
    expect(occ1?.linkedMovementId).toBe(st1.movements[st1.movements.length - 1]!.id);
    // L11: دون تحديد الخيار — دفعة ثانية تبقى مفتوحة (لا إغلاق تلقائي)
    await addSchedule(dispatch!, { id: 'ps11-c', name: 'إيجار المحل', amount: 30_000, firstDueOn: iso4, category: 'إيجار' });
    const moves1 = st1.movements.length;
    await act(async () => {
      dispatch!({
        type: 'form/expense',
        input: {
          amount: 30_000, category: 'rent', deliveryCost: 0,
          payKind: 'full', paidAmount: 30_000, source: 'cash',
          supplier: '', date: SIM_TODAY, note: '',
        },
      });
    });
    await settle();
    const st2 = state as never as ReturnType<typeof useSim>;
    expect(st2.movements.length).toBe(moves1 + 1);
    const occ2 = psMod.occurrencesOf(
      st2.paymentSchedules.find((p) => p.id === 'ps11-c')!, st2.paymentOccurrences, SIM_TODAY,
    ).find((o) => o.dueOn === iso4);
    expect(occ2?.state).toBe('open');
  });
});