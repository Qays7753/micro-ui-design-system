/**
 * ReturnSheet.test.tsx — كاسر نافذة المرتجع P-74 (Q16) على طلب مُسلَّم.
 * المرجع: ux-final P-74 والرحلة 3.12 (تسليم 100، تحصيل 30، مرتجع 80
 * مع رد فوري ← المتبقي 0 ورد 10 من الصندوق)، وspec-final OP-RETURN
 * (r ≤ صافي إيراد الطلب E-RETURN-AMOUNT)، والشكل MANAGE 4.3.
 */
import { afterEach, describe, expect, test } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { SimProvider, useSim, useSimDispatch } from '../../../state/store';
import { ReturnSheet } from './ReturnSheet';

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

/** يستضيف المرتجع ويغلقه فعلاً مع onDone (فك التركيب) — W07 يحتاج
 *  معرفة هل بقيت الورقة بعد «اتركه». */
function ReturnHost({ orderId }: { orderId: string }) {
  const [closed, setClosed] = useState(false);
  return closed ? null : <ReturnSheet orderId={orderId} onDone={() => setClosed(true)} />;
}

/** يسلّم طلبًا جديدًا كاملًا ثم يحصّل جزءًا — ليصبح الموقف حرفيًا
 * كما في الرحلة 3.12: تسليم 100، محصّل 30، متبقٍ 70. */
async function deliverAndPartCollect() {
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
  // طلب جديد مكتمل البيانات بتاريخ اليوم (بيع مباشر مجدول)
  await act(async () => {
    d({
      type: 'order/save',
      input: { customer: 'أم ليث', content: 'مقلوبة — صينيتان', price: 100_000, dueDate: '2026-12-22', time: null, durationMinutes: null },
    });
  });
  const st1 = state as never as ReturnType<typeof useSim>;
  const order = st1.orders[st1.orders.length - 1] as { id: string };
  await act(async () => {
    d({ type: 'order/deliver', id: order.id });
    // التحصيل الفوري الجزئي: 30 من صندوق النقد على خط المتبقي
    d({ type: 'movement/save', input: { type: 'in', op: 'collect', fund: 'cash', amount: 30_000, party: 'أم ليث', note: 'تحصيل', linkedOrderId: order.id } });
  });
  return { orderId: order.id, dispatch: d, getState: () => state as never as ReturnType<typeof useSim> };
}

describe('P-74 — نافذة المرتجع', () => {
  test('رحلة 3.12: مرتجع 80 مع «تم الرد الآن» ← متبقٍ 0 ورد 10 من الصندوق', async () => {
    const { orderId, getState } = await deliverAndPartCollect();
    const before = getState();
    // خط المتبقي على الطلب = 70 (سُلّم 100 وحُصّل 30)
    const line = before.debts.find((x) => x.linkedOrderId === orderId && x.kind === 'saleRemainder');
    expect(line?.remaining).toBe(70_000);
    let state: ReturnType<typeof useSim> | null = null;
    await act(async () => {
      cleanup();
      render(
        <SimProvider>
          <StateCapture onState={(s) => { state = s; }} />
          <ReturnSheet orderId={orderId} onDone={() => {}} />
        </SimProvider>,
      );
    });
    const movesBefore = (state as never as ReturnType<typeof useSim>).movements.length;
    const field = screen.getByLabelText(/المبلغ/) as HTMLInputElement;
    await act(async () => {
      fireEvent.change(field, { target: { value: '80' } });
    });
    press(screen.getByRole('button', { name: 'تم الرد الآن' }));
    press(screen.getByRole('button', { name: 'تأكيد' }));
    await act(async () => {
      await Promise.resolve();
    });
    const after = state as never as ReturnType<typeof useSim>;
    const added = after.movements.slice(movesBefore);
    expect(added).toHaveLength(2);
    const [ret, refund] = added as unknown as { op: string; type: string; amount: number; fund?: string; linkedOrderId?: string }[];
    expect(ret.op).toBe('return');
    expect(ret.amount).toBe(80_000);
    expect(ret.linkedOrderId).toBe(orderId);
    expect(refund.type).toBe('out');
    expect(refund.amount).toBe(10_000); // 80 − 70 المتبقي
    // المتبقي على الخط صار 0
    const lineAfter = after.debts.find((x) => x.linkedOrderId === orderId && x.kind === 'saleRemainder');
    expect(lineAfter?.remaining).toBe(0);
  });

  test('مرتجع أكبر من صافي إيراد الطلب مرفوض (E-RETURN-AMOUNT)', async () => {
    const { orderId } = await deliverAndPartCollect();
    await act(async () => {
      cleanup();
      render(
        <SimProvider>
          <StateCapture onState={() => {}} />
          <ReturnHost orderId={orderId} />
        </SimProvider>,
      );
    });
    const field = screen.getByLabelText(/المبلغ/) as HTMLInputElement;
    await act(async () => {
      fireEvent.change(field, { target: { value: '120' } }); // أكبر من إيراد 100
    });
    press(screen.getByRole('button', { name: 'تم الرد الآن' }));
    press(screen.getByRole('button', { name: 'تأكيد' }));
    await act(async () => {
      await Promise.resolve();
    });
    // E-RETURN-AMOUNT حرفيًا من spec-final §11
    expect(screen.getByText('مبلغ المرتجع أكبر من قيمة الطلب')).toBeTruthy();
  });

  test('12-sheet-or-page (الجولة 4 البند 5): شاشة كتابة كاملة و✕ فوق مبلغ غير محفوظ يسأل (W07)', async () => {
    const { orderId } = await deliverAndPartCollect();
    await act(async () => {
      cleanup();
      render(
        <SimProvider>
          <StateCapture onState={() => {}} />
          <ReturnHost orderId={orderId} />
        </SimProvider>,
      );
    });
    // شاشة كتابة كاملة — لا متغير form المهجور
    expect(document.querySelector('.mds-sheet--size-full')).not.toBeNull();
    expect(document.querySelector('.mds-sheet--form')).toBeNull();
    const field = screen.getByLabelText(/المبلغ/) as HTMLInputElement;
    await act(async () => {
      fireEvent.change(field, { target: { value: '40' } });
      await Promise.resolve();
    });
    const close = document.querySelector('.mds-sheet-contextbar button[aria-label="أغلق"]')!;
    press(close);
    await act(async () => { await new Promise((r) => setTimeout(r, 80)); });
    expect(screen.getByText('تترك ما كتبته؟')).toBeTruthy();
    press(screen.getByRole('button', { name: 'أكمل الكتابة' }));
    await act(async () => { await Promise.resolve(); });
    expect((screen.getByLabelText(/المبلغ/) as HTMLInputElement).value).toContain('40');
    press(close);
    await act(async () => { await new Promise((r) => setTimeout(r, 80)); });
    press(screen.getByRole('button', { name: 'اتركه' }));
    await act(async () => { await new Promise((r) => setTimeout(r, 80)); });
    expect(screen.queryByText('مرتجع')).toBeNull();
  });
});
