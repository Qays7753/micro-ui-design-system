/**
 * SaleOrderModes.test.tsx — كاسر وضعي P-60: التعديل (R-17) والمطابقة
 * (من P-52). المرجع: ux-final P-60 — وضع التعديل: قبل التسليم البنود
 * والكميات والسعر النهائي والتاريخ قابلة للتعديل؛ بعد التسليم البنود
 * والتاريخ المخطط والسعر للقراءة فقط؛ ملغى: اسم العميل وتاريخ
 * التسجيل والملاحظة. وضع المطابقة: التاريخ مقفول على تاريخ
 * المطابقة (اليوم)، والزر الوحيد «حفظ وتم التسليم» a.deliver_now،
 * والتحصيل «المبلغ كاملاً» على صندوق الفرق (G-21).
 */
import { afterEach, describe, expect, test } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { SimProvider, useSim, useSimDispatch } from '../../../state/store';
import { SaleOrderForm } from './SaleOrderForm';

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
  const target = (el.closest('button') ?? el) as HTMLElement;
  fireEvent.pointerDown(target, { pointerId: 1 });
  fireEvent.pointerUp(target, { pointerId: 1 });
  fireEvent.click(target);
}

async function settle() {
  await act(async () => { await new Promise((r) => setTimeout(r, 100)); });
}

/** ينشئ طلبًا مجدولًا بدفعة، ويعيده. */
async function makeScheduledOrder(): Promise<{ id: string; getState: () => ReturnType<typeof useSim> }> {
  let state: ReturnType<typeof useSim> | null = null;
  let dispatch: ReturnType<typeof useSimDispatch> | null = null;
  await act(async () => {
    render(
      <SimProvider>
        <Harness onReady={(d) => { dispatch = d; }} />
        <StateCapture onState={(s) => { state = s; }} />
      </SimProvider>,
    );
  });
  const d = dispatch!;
  await act(async () => {
    d({
      type: 'order/save',
      input: { customer: 'سلمى الحوراني', content: 'طقم عرس كامل', price: 45_000, dueDate: '2026-11-27', time: null, durationMinutes: null, lines: [{ product: 'طقم عرس — 7 قطع', qty: 1, unit: 'قطعة', price: 45_000 }] },
    });
  });
  const st = state as never as ReturnType<typeof useSim>;
  const order = st.orders[st.orders.length - 1] as { id: string };
  return { id: order.id, getState: () => state as never as ReturnType<typeof useSim> };
}

describe('P-60 وضع التعديل (R-17)', () => {
  test('قبل التسليم: البنود والسعر والتاريخ قابلة للتعديل، والحفظ تحديث مباشر بلا حركة', async () => {
    // render واحد ينشئ الطلب ويرندر النموذج معًا (نمط probe الثابت).
    let state: ReturnType<typeof useSim> | null = null;
    let dispatch: ReturnType<typeof useSimDispatch> | null = null;
    await act(async () => {
      render(
        <SimProvider>
          <Harness onReady={(d) => { dispatch = d; }} />
          <StateCapture onState={(s) => { state = s; }} />
        </SimProvider>,
      );
    });
    await act(async () => {
      dispatch!({
        type: 'order/save',
        input: { customer: 'سلمى الحوراني', content: 'طقم عرس كامل', price: 45_000, dueDate: '2026-11-27', time: null, durationMinutes: null, lines: [{ product: 'طقم عرس — 7 قطع', qty: 1, unit: 'قطعة', price: 45_000 }] },
      });
    });
    const st0 = state as never as ReturnType<typeof useSim>;
    const id = (st0.orders[st0.orders.length - 1] as { id: string }).id;
    let dispatchCount = 0;
    await act(async () => { cleanup(); });
    await act(async () => {
      render(
        <SimProvider>
          <StateCapture onState={(s) => { state = s; }} />
          <SaleOrderForm onDone={() => {}} editOrderId={id} onDispatch={() => { dispatchCount += 1; }} />
        </SimProvider>,
      );
    });
    const getState = () => state as never as ReturnType<typeof useSim>;
    // النموذج يعرض بند الطلب معبأ
    expect(screen.getByText(/طقم عرس/)).toBeTruthy();
    // السعر معبأ
    const total = screen.getByLabelText(/السعر النهائي/) as HTMLInputElement;
    expect(total.value).toContain('45');
    // التاريخ قابل للتغيير (رقاقات الـchips ظاهرة)
    expect(screen.getByRole('radio', { name: /اليوم/ })).toBeTruthy();
    expect(screen.getByRole('radio', { name: /غداً/ })).toBeTruthy();
    void dispatchCount;
    // غداً ← تعديل التاريخ
    press(screen.getByRole('radio', { name: /غداً/ }));
    await settle();
    // حفظ (مجدول مستقبلي ← «حفظ»)
    const save = screen.getByRole('button', { name: 'حفظ' });
    press(save);
    await settle();
    const after = getState();
    expect(after.orders.find((o) => o.id === id)?.dueDate).toBe('2026-11-28');
    // R-17: بلا حركة مالية إطلاقًا
    const moves = after.movements.filter((m) => m.linkedOrderId === id);
    expect(moves).toHaveLength(0);
  });

  test('بعد التسليم: البنود والتاريخ المخطط والسعر للقراءة فقط — بلا رقاقات ولا تعديل', async () => {
    const { id, getState } = await makeScheduledOrder();
    // سلّم الطلب أولًا
    await act(async () => { cleanup(); });
    let dispatch: ReturnType<typeof useSimDispatch> | null = null;
    await act(async () => {
      render(
        <SimProvider>
          <Harness onReady={(d) => { dispatch = d; }} />
          <StateCapture onState={() => {}} />
        </SimProvider>,
      );
    });
    await act(async () => { dispatch!({ type: 'order/deliver', id }); });
    await act(async () => { cleanup(); });
    await act(async () => {
      render(
        <SimProvider>
          <StateCapture onState={() => {}} />
          <SaleOrderForm onDone={() => {}} editOrderId={id} />
        </SimProvider>,
      );
    });
    // للقراءة: بلا رقاقات تاريخ وبلا «إضافة منتج» وبلا تعديل السعر
    expect(screen.queryByRole('radio', { name: /غداً/ })).toBeNull();
    expect(screen.queryByRole('button', { name: 'إضافة منتج' })).toBeNull();
    const total = screen.queryByLabelText(/السعر النهائي/) as HTMLInputElement | null;
    if (total) expect(total.hasAttribute('readonly') || total.disabled).toBe(true);
    void getState;
  });

  test('ملغى: اسم العميل وتاريخ التسجيل والملاحظة فقط — لا بنود ولا سعر', async () => {
    const { id } = await makeScheduledOrder();
    await act(async () => { cleanup(); });
    let dispatch: ReturnType<typeof useSimDispatch> | null = null;
    await act(async () => {
      render(
        <SimProvider>
          <Harness onReady={(d) => { dispatch = d; }} />
          <StateCapture onState={() => {}} />
        </SimProvider>,
      );
    });
    await act(async () => { dispatch!({ type: 'order/cancelSale', id, kept: 0, refund: { mode: 'later' } }); });
    await act(async () => { cleanup(); });
    await act(async () => {
      render(
        <SimProvider>
          <StateCapture onState={() => {}} />
          <SaleOrderForm onDone={() => {}} editOrderId={id} />
        </SimProvider>,
      );
    });
    // الحقول الثلاثة المتاحة
    expect(screen.getByLabelText(/اسم العميل/)).toBeTruthy();
    expect(screen.getByLabelText(/ملاحظة/)).toBeTruthy();
    // لا بنود ولا سعر نهائي
    expect(screen.queryByRole('button', { name: 'إضافة منتج' })).toBeNull();
    expect(screen.queryByLabelText(/السعر النهائي/)).toBeNull();
  });
});

describe('P-60 وضع المطابقة (من P-52، G-21)', () => {
  test('التاريخ مقفل على اليوم، وزر وحيد «حفظ وتم التسليم»، والتحصيل كامل على صندوق الفرق', async () => {
    let state: ReturnType<typeof useSim> | null = null;
    await act(async () => {
      render(
        <SimProvider>
          <StateCapture onState={(s) => { state = s; }} />
          <SaleOrderForm
            onDone={() => {}}
            recon={{ fund: 'cash', amount: 12_500 }}
          />
        </SimProvider>,
      );
    });
    // التاريخ مقفل: سطر التاريخ معروض لا رقاقات
    expect(screen.queryByRole('radio', { name: /غداً/ })).toBeNull();
    expect(screen.getByText(/2026/)).toBeTruthy();
    // التحصيل مقفل على «المبلغ كاملاً» — لا سؤال فلوس قابل للتغيير
    expect(screen.queryByRole('radio', { name: /جزء/ })).toBeNull();
    // الزر الوحيد
    expect(screen.getByRole('button', { name: 'حفظ وتم التسليم' })).toBeTruthy();
    expect(screen.queryByRole('button', { name: /^حفظ$/ })).toBeNull();
    // أضف بندًا بسعر الفرق 12.500 واحفظ
    press(screen.getByRole('button', { name: 'إضافة منتج' }));
    await act(async () => { await Promise.resolve(); });
    const search = (await screen.findByPlaceholderText('اكتب اسم المنتج أو الوصف')) as HTMLInputElement;
    await act(async () => { fireEvent.change(search, { target: { value: 'قماش ساتان' } }); });
    press(screen.getByRole('button', { name: /^قماش ساتان/ }));
    await act(async () => { await Promise.resolve(); });
    const priceField = screen.getByLabelText(/سعر البيع للوحدة/) as HTMLInputElement;
    await act(async () => { fireEvent.change(priceField, { target: { value: '12.5' } }); });
    press(screen.getByRole('button', { name: 'حفظ' }));
    await act(async () => { await Promise.resolve(); });
    const beforeMoves = (state as never as ReturnType<typeof useSim>).movements.length;
    press(screen.getByRole('button', { name: 'حفظ وتم التسليم' }));
    await act(async () => { await Promise.resolve(); });
    const after = state as never as ReturnType<typeof useSim>;
    const added = after.movements.slice(beforeMoves) as unknown as { op: string; fund?: string; amount: number; linkedOrderId?: string }[];
    // طلب مكتمل + تحصيل كامل على صندوق الفرق (cash) + إيراد التسليم
    const order = after.orders[after.orders.length - 1];
    expect(order.status).toBe('completed');
    expect(added.some((m) => m.op === 'deliver' && m.amount === 12_500 && m.linkedOrderId === order.id)).toBe(true);
    expect(added.some((m) => m.op === 'prepayment' && m.amount === 12_500 && m.fund === 'cash' && m.linkedOrderId === order.id)).toBe(true);
  });
});
