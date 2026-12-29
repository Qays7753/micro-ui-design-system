/**
 * ProductFirstBreaks.test.tsx — كاسر «المنتج أولاً» (القرار 83،
 * PRODUCT-FIRST-NAMING) لصفحة الطلب والنموذج (conf90 الجزء 2):
 *  1. رأس صفحة الطلب عنوان الطلب (content) لا اسم العميل،
 *     والعلامة أيقونة طلب لا حرفًا من اسم شخص، ولا «بدون اسم».
 *  2. اسم العميل سطر ثانوي في الجسم إن وُجد، ويغيب إن لم يوجد.
 *  3. الاسم اختياري دائمًا: طلب بموعد بلا اسم يُحفظ (أُلغي
 *     E-NAME-REQUIRED-FOR-DEBT وإجبار isFuture).
 *  4. دين بلا اسم يظهر بسببه: تسليم طلب بلا اسم يفتح خط
 *     «متبقٍ» حزبه عنوان الطلب (content) لا «—».
 */
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { act, cleanup, render } from '@testing-library/react';
import { SimProvider, useSim, useSimDispatch } from '../../../state/store';
import { ObjectSheetShell } from '../../Sheets';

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

describe('المنتج أولاً — القرار 83 (conf90 ج2)', () => {
  test('1+2: الرأس عنوان الطلب، والعميل سطر ثانوي إن وُجد، والعلامة أيقونة', async () => {
    await act(async () => {
      render(
        <SimProvider>
          <Harness onReady={() => {}} />
          <ObjectSheetShell title="طلب 1172" refId="1172" onDismiss={() => {}} />
        </SimProvider>,
      );
    });
    await settle();
    const header = document.querySelector('.mds-object-header');
    const headerText = header?.textContent ?? '';
    // العنوان = content لا اسم العميل
    expect(headerText).toContain('توزيعة عصارية — عبوة كونكريت × 150');
    // الرأس لم يعد اسم العميل
    expect(headerText).not.toContain('سسلمى');
    // العلامة أيقونة (لا حرفًا من اسم شخص): مارك بلا نص حرف
    const mark = header?.querySelector('.mds-object-header-mark');
    const markText = (mark?.textContent ?? '').trim();
    expect(markText.length).toBeLessThanOrEqual(1);
    expect(mark?.querySelector('svg, img, [class*="icon"], [class*="Icon"]') ?? mark?.querySelector('[data-ds-check]')).toBeTruthy();
    // لا «بدون اسم» في الصفحة كلها
    expect(document.querySelector('.mds-sheet-panel')?.textContent ?? '').not.toContain('بدون اسم');
    // العميل سطر ثانوي في الجسم (موجود لأن 1172 باسم)
    expect(document.querySelector('.mds-sheet-panel')?.textContent ?? '').toContain('سلمى الحوراني');
  });

  test('3: الاسم اختياري دائمًا — طلب بموعد بلا اسم يُحفظ', async () => {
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
    const before = (state as never as ReturnType<typeof useSim>).orders.length;
    await act(async () => {
      dispatch!({
        type: 'order/save',
        input: {
          customer: '',
          content: '2 كغ منسف',
          price: 20_000,
          dueDate: '2026-12-01',
          time: null,
          durationMinutes: null,
        },
      });
    });
    await settle();
    const after = (state as never as ReturnType<typeof useSim>).orders;
    expect(after.length).toBe(before + 1);
    const saved = after[after.length - 1]!;
    expect(saved.customer).toBe('');
    expect(saved.content).toBe('2 كغ منسف');
  });

  test('4ب: «حفظ وتم التسليم» فعل واحد — بلا اسم وبقية لا يُحفظ أي جزء (لا طلب ولا حركة)', async () => {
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
    const before = state as never as ReturnType<typeof useSim>;
    const ordersBefore = before.orders.length;
    const movementsBefore = before.movements.length;
    await act(async () => {
      dispatch!({
        type: 'order/saveDelivered',
        input: {
          customer: '',
          content: 'تفصيل شمعة معطرة',
          price: 45_000,
          dueDate: '2026-12-01',
          time: null,
          durationMinutes: null,
        },
        collect: { fund: 'cash', amount: 10_000 },
      });
    });
    await settle(300);
    const st = state as never as ReturnType<typeof useSim>;
    expect(st.orders.length).toBe(ordersBefore); // لا طلب
    expect(st.movements.length).toBe(movementsBefore); // ولا حركة تحصيل
    expect(st.debts.length).toBe(before.debts.length); // ولا دين
    // وبالاسم: الفعل الواحد ينشئ الطلب والحركة والتسليم معاً
    await act(async () => {
      dispatch!({
        type: 'order/saveDelivered',
        input: {
          customer: 'سلمى الحوراني',
          content: 'تفصيل شمعة معطرة',
          price: 45_000,
          dueDate: '2026-12-01',
          time: null,
          durationMinutes: null,
        },
        collect: { fund: 'cash', amount: 10_000 },
      });
    });
    await settle(300);
    const after = state as never as ReturnType<typeof useSim>;
    const order = after.orders[after.orders.length - 1]!;
    expect(order.status).toBe('deliveredUnpaid');
    expect(order.customer).toBe('سلمى الحوراني');
    expect(after.movements.length).toBe(movementsBefore + 2); // تحصيل + إيراد
    const debt = after.debts.find((d) => (d as { linkedOrderId?: string }).linkedOrderId === order.id);
    expect(debt).toBeTruthy();
    expect(debt!.party).toBe('سلمى الحوراني');
  });

  test('4: الدين لازم له اسم (قرار المالك الجديد) — تسليم طلب بلا اسم وبقي مبلغ يُرفض، وبالاسم يُفتح خط حزبه الاسم', async () => {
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
        type: 'order/save',
        input: {
          customer: '',
          content: 'تفصيل شمعة معطرة',
          price: 45_000,
          dueDate: '2026-12-01',
          time: null,
          durationMinutes: null,
        },
      });
    });
    await settle();
    const orders = (state as never as ReturnType<typeof useSim>).orders;
    const id = orders[orders.length - 1]!.id;
    // تسليم بلا اسم وبقي مبلغ يُرفض في الـreducer — لا حالة جديدة
    await act(async () => {
      dispatch!({ type: 'order/deliver', id });
    });
    await settle(300);
    const before = state as never as ReturnType<typeof useSim>;
    const order = before.orders.find((o) => o.id === id)!;
    expect(order.status).toBe('scheduled'); // لم يُسلَّم: الاسم مطلوب في شاشة التسليم
    expect(before.debts.find((d) => (d as { linkedOrderId?: string }).linkedOrderId === id)).toBeUndefined();
    // في شاشة التسليم يُطلب الاسم ويُمرر مع الفعل — وخط الدين
    // يحزب الاسم لا عنوان الطلب (الديون القديمة بلا اسم تبقى كما هي)
    await act(async () => { dispatch!({ type: 'order/deliver', id, customer: 'سلمى الحوراني' }); });
    await settle(300);
    const st = state as never as ReturnType<typeof useSim>;
    const debt = st.debts.find((d) => (d as { linkedOrderId?: string }).linkedOrderId === id && !d.settled);
    expect(debt).toBeTruthy();
    expect(debt!.party).toBe('سلمى الحوراني');
    expect(st.orders.find((o) => o.id === id)!.customer).toBe('سلمى الحوراني');
  });
});
