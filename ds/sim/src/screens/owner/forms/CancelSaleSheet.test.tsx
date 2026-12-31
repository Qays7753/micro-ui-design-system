/**
 * CancelSaleSheet.test.tsx — كاسر نافذة إلغاء الطلب P-73 (Q15):
 * «كم المبلغ الذي ستحتفظ به؟» ثم «تم الرد الآن» أو «لاحقاً».
 * المرجع: ux-final P-73 والرحلة 3.11 (دفعة 20، احتفاظ 12، رد 8 الآن ←
 * الإيراد +12 والصندوق −8)، وspec-final OP-CANCEL-SALE، والشكل
 * MANAGE 4.3. لا دفعات = لا أسئلة: تأكيد مباشر بلا قيد (13.5).
 */
import { afterEach, describe, expect, test } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { SimProvider, useSim, useSimDispatch } from '../../../state/store';
import { CancelSaleSheet } from './CancelSaleSheet';

afterEach(cleanup);

function Harness({ onReady }: { onReady: (d: ReturnType<typeof useSimDispatch>) => void }) {
  onReady(useSimDispatch());
  return null;
}

function StateCapture({ onState }: { onState: (s: ReturnType<typeof useSim>) => void }) {
  onState(useSim());
  return null;
}

function press(el: Element) {
  fireEvent.pointerDown(el);
  fireEvent.pointerUp(el);
}

async function openSheetWithPrepaidOrder(): Promise<{
  orderId: string;
  dispatch: ReturnType<typeof useSimDispatch>;
  getState: () => ReturnType<typeof useSim>;
}> {
  let dispatch: ReturnType<typeof useSimDispatch> | null = null;
  let state: ReturnType<typeof useSim> | null = null;
  await act(async () => {
    render(
      <SimProvider>
        <Harness onReady={(d) => { dispatch = d; }} />
        <StateCapture onState={(s) => { state = s; }} />
      </SimProvider>,
    );
  });
  const d = dispatch!;
  // رحلة 3.11 حرفيًا: طلب مجدول عليه دفعة 20 من النقد.
  await act(async () => {
    d({
      type: 'order/save',
      input: { customer: 'سلمى الحوراني', content: 'ورق عنب — 2 كغ', price: 45_000, dueDate: '2026-12-23', time: null, durationMinutes: null },
    });
  });
  const st = (state as never as ReturnType<typeof useSim>);
  const order = st.orders[st.orders.length - 1] as { id: string; status: string };
  await act(async () => {
    d({ type: 'movement/save', input: { type: 'in', op: 'prepayment', fund: 'cash', amount: 20_000, party: 'سلمى الحوراني', note: 'دفعة مقدمة', linkedOrderId: order.id } });
  });
  // افتح النافذة على طلبنا (render ثانٍ بعد cleanup)
  await act(async () => {
    cleanup();
    render(
      <SimProvider>
        <Harness onReady={(d2) => { dispatch = d2; }} />
        <StateCapture onState={(s2) => { state = s2; }} />
        <CancelSaleSheet orderId={order.id} onDone={() => {}} />
      </SimProvider>,
    );
  });
  expect(
    (state as never as ReturnType<typeof useSim>).orders.find((o) => o.id === order.id)?.status,
  ).toBe('scheduled');
  return {
    orderId: order.id,
    dispatch: d,
    getState: () => state as never as ReturnType<typeof useSim>,
  };
}

describe('P-73 — نافذة إلغاء الطلب', () => {
  test('تعرض سؤال الاحتفاظ معبّأ بكامل الدفعة (الافتراضي) وصندوق الرد', async () => {
    await openSheetWithPrepaidOrder();
    // f.keep_amount حرفياً
    expect(screen.getByText('كم المبلغ الذي ستحتفظ به؟')).toBeTruthy();
    // الافتراضي: كامل الدفعة 20.000 معبّى
    expect((screen.getByLabelText(/كم المبلغ الذي ستحتفظ به/) as HTMLInputElement).value).toContain('20');
    // f.refund_now حرفياً
    expect(screen.getByRole('button', { name: 'تم الرد الآن' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'لاحقاً' })).toBeTruthy();
  });

  test('رحلة 3.11: دفعة 20، احتفاظ 12 ورد 8 الآن ← الإيراد +12 والصندوق −8 وحركة الرد من الصندوق', async () => {
    const { orderId, getState } = await openSheetWithPrepaidOrder();
    const before = getState();
    const movesBefore = before.movements.length;
    // اكتب الاحتفاظ 12.000
    const field = screen.getByLabelText(/كم المبلغ الذي ستحتفظ به/) as HTMLInputElement;
    await act(async () => {
      fireEvent.change(field, { target: { value: '12' } });
    });
    // اختر «تم الرد الآن» ثم «تأكيد» — الضغط خارج act ثم الانتظار
    // (نمط probe: usePress يكتمل بين pointerUp ومعالجة الحالة).
    press(screen.getByRole('button', { name: 'تم الرد الآن' }));
    press(screen.getByRole('button', { name: 'تأكيد' }));
    await act(async () => {
      await Promise.resolve();
    });
    const after = getState();
    // الحالة «ملغى»
    expect(after.orders.find((o) => o.id === orderId)?.status).toBe('cancelled');
    // حركتان: الإيراد المحتفَظ به، والرد من الصندوق
    const added = after.movements.slice(movesBefore);
    expect(added).toHaveLength(2);
    const [keep, refund] = added as unknown as { op: string; type: string; amount: number; fund?: string; linkedOrderId?: string }[];
    expect(keep.op).toBe('cancelSale');
    expect(keep.type).toBe('in');
    expect(keep.amount).toBe(12_000);
    expect(keep.linkedOrderId).toBe(orderId);
    expect(refund.type).toBe('out');
    expect(refund.amount).toBe(8_000);
    expect(refund.fund).toBe('cash');
  });

  test('«لاحقاً»: الباقي يفتح خط «رد لعميل» ولا يمس صندوقًا', async () => {
    const { orderId, getState } = await openSheetWithPrepaidOrder();
    const before = getState();
    const debtsBefore = before.debts.length;
    const movesBefore = before.movements.length;
    const field = screen.getByLabelText(/كم المبلغ الذي ستحتفظ به/) as HTMLInputElement;
    await act(async () => {
      fireEvent.change(field, { target: { value: '10' } });
    });
    press(screen.getByRole('button', { name: 'لاحقاً' }));
    press(screen.getByRole('button', { name: 'تأكيد' }));
    await act(async () => {
      await Promise.resolve();
    });
    const after = getState();
    expect(after.orders.find((o) => o.id === orderId)?.status).toBe('cancelled');
    // حركة الاحتفاظ وحدها (لا رد من صندوق)
    const added = after.movements.slice(movesBefore);
    expect(added).toHaveLength(1);
    // خط «رد لعميل» جديد بالباقي 10 (دفعة 20، احتفظ 10)
    const newDebt = after.debts[debtsBefore] as { kind: string; total: number } | undefined;
    expect(newDebt?.kind).toBe('customerRefund');
    expect(newDebt?.total).toBe(10_000);
  });

  test('بلا دفعات: لا سؤال احتفاظ — تأكيد مباشر «ملغى» بلا أي قيد', async () => {
    let state: ReturnType<typeof useSim> | null = null;
    await act(async () => {
      render(
        <SimProvider>
          <StateCapture onState={(s) => { state = s; }} />
          {/* 1190: مجدول بلا دفعات مرتبطة */}
          <CancelSaleSheet orderId="1190" onDone={() => {}} />
        </SimProvider>,
      );
    });
    const movesBefore = (state as never as ReturnType<typeof useSim>).movements.length;
    expect(screen.queryByText('كم المبلغ الذي ستحتفظ به؟')).toBeNull();
    press(screen.getByRole('button', { name: 'تأكيد' }));
    await act(async () => {
      await Promise.resolve();
    });
    const after = state as never as ReturnType<typeof useSim>;
    expect(after.orders.find((o) => o.id === '1190')?.status).toBe('cancelled');
    expect(after.movements.length).toBe(movesBefore); // لا قيد أصلًا
  });

  test('12-sheet-or-page (الجولة 4 البند 5): شاشة كتابة كاملة و✕ فوق تعديل غير محفوظ يسأل (W07)', async () => {
    const { orderId, getState } = await openSheetWithPrepaidOrder();
    // شاشة كتابة كاملة — لا متغير form المهجور
    expect(document.querySelector('.mds-sheet--size-full')).not.toBeNull();
    expect(document.querySelector('.mds-sheet--form')).toBeNull();
    // عدّل المحتفَظ به (كتابة غير محفوظة) ثم ✕: يسأل أولاً
    const keep = screen.getByLabelText(/كم المبلغ الذي ستحتفظ به؟/) as HTMLInputElement;
    await act(async () => {
      fireEvent.change(keep, { target: { value: '10.000' } });
      await Promise.resolve();
    });
    const close = document.querySelector('.mds-sheet-contextbar button[aria-label="أغلق"]')!;
    press(close);
    await act(async () => { await new Promise((r) => setTimeout(r, 80)); });
    expect(screen.getByText('تترك ما كتبته؟')).toBeTruthy();
    // «أكمل الكتابة»: يبقى ما كُتب، ثم «اتركه» يغلق بلا إلغاء
    press(screen.getByRole('button', { name: 'أكمل الكتابة' }));
    await act(async () => { await Promise.resolve(); });
    expect((screen.getByLabelText(/كم المبلغ الذي ستحتفظ به؟/) as HTMLInputElement).value).toContain('10');
    press(close);
    await act(async () => { await new Promise((r) => setTimeout(r, 80)); });
    press(screen.getByRole('button', { name: 'اتركه' }));
    await act(async () => { await new Promise((r) => setTimeout(r, 80)); });
    expect(getState().orders.find((o) => o.id === orderId)?.status).not.toBe('cancelled');
  });
});
