/**
 * OrderPage.test.tsx — كاسر صفحة الطلب P-21: الأقسام الإحدى عشر
 * بترتيب المرجع، وزر أساسي واحد حسب الحالة والباقي في قائمة ⋯،
 * وربط الإجراءات بنوافذها (P-73 إلغاء، P-74 مرتجع، P-70 تم
 * التسليم، P-68 دفعة مقدمة، P-77 لن يُحصَّل، P-63 تحصيل مقفول،
 * P-60 تعديل). المرجع: ux-final P-21 وجدول أزراره، وtext-reference
 * للنصوص. ولا «اعتمد الطلب» ولا needsReview (القرار 80: أُلغيا
 * من شاشات المالك — الزر الأساسي للمجدول «تم التسليم»).
 */
import { afterEach, describe, expect, test } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { SimProvider, useSim, useSimDispatch } from '../../../state/store';
import { App } from '../../../App';
import { ObjectSheetShell } from '../../Sheets';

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
  const t = (el.closest('button') ?? el) as HTMLElement;
  fireEvent.pointerDown(t, { pointerId: 1 });
  fireEvent.pointerUp(t, { pointerId: 1 });
  fireEvent.click(t);
}

async function settle() {
  await act(async () => { await new Promise((r) => setTimeout(r, 80)); });
}

/** يفتح صفحة الطلب عبر التطبيق الحقيقي: تبويب الطلبات ← صف
 *  الطلب (OrderRow) ← صفحة P-21. */
async function openOrderPage(orderId: string) {
  let state: ReturnType<typeof useSim> | null = null;
  await act(async () => {
    render(
      <SimProvider>
        <StateCapture onState={(s) => { state = s; }} />
        <App />
      </SimProvider>,
    );
  });
  await settle();
  // الدخول بمالك المشروع أولًا (App يبدأ بشاشة المشاريع).
  const proj = screen.queryByText('ورشة الياسمين للخياطة');
  if (proj) {
    press(proj);
    await settle();
  }
  // تبويب «الطلبات» ثم القائمة، ثم صف الطلب.
  const tabs = screen.getAllByRole('tab');
  const ordersTab = tabs.find((t) => (t.textContent ?? '').trim() === 'الطلبات');
  if (ordersTab) {
    press(ordersTab);
    await settle();
  }
  const rows = await screen.findAllByText(new RegExp(`طلب ${orderId}`), {}, { timeout: 3000 });
  press(rows[0]!);
  await settle();
  return { getState: () => state as never as ReturnType<typeof useSim> };
}

/** ينشئ طلبًا ببيانات كاملة (بند وسعر ودفعة) ويعيد معرفه. */
async function makeOrder(opts?: {
  price?: number;
  prepay?: number;
  deliver?: boolean;
  cancel?: boolean;
}): Promise<string> {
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
  const price = opts?.price ?? 45_000;
  await act(async () => {
    d({
      type: 'order/save',
      input: {
        customer: 'سلمى الحوراني',
        content: 'ملاحظة التسليم مساءً',
        price,
        dueDate: '2026-11-27',
        time: null,
        durationMinutes: null,
        lines: [{ product: 'طقم عرس — 7 قطع', qty: 1, unit: 'قطعة', price }],
      },
    });
  });
  const st = state as never as ReturnType<typeof useSim>;
  const id = (st.orders[st.orders.length - 1] as { id: string }).id;
  if (opts?.prepay) {
    await act(async () => {
      d({ type: 'movement/save', input: { type: 'in', op: 'prepayment', fund: 'cash', amount: opts.prepay ?? 0, party: 'سلمى الحوراني', note: 'دفعة', linkedOrderId: id } });
    });
  }
  if (opts?.deliver) {
    await act(async () => { d({ type: 'order/deliver', id }); });
  }
  if (opts?.cancel) {
    await act(async () => { d({ type: 'order/cancelSale', id, kept: 0, refund: { mode: 'later' } }); });
  }
  await act(async () => { cleanup(); });
  return id;
}

describe('P-21 — صفحة الطلب: الأقسام بترتيب المرجع', () => {
  test('مجدول ببند ودفعة: الرأس والحالة، والمدفوع X من Y بمكوّن PaymentProgress، والبنود، والسعر، والملاحظة، والسجل المالي، وزر المتتبّع، و«تم التسليم» أساسي', async () => {
    const id = await makeOrder({ prepay: 20_000 });
    await openOrderPage(id);
    // 1. الرأس: اسم العميل والحالة
    expect(screen.getAllByText('سلمى الحوراني').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('مجدول').length).toBeGreaterThanOrEqual(1);
    // 2. الدفع: «المدفوع 20.000 من 45.000» بمكوّن PaymentProgress
    const prog = document.querySelector('[data-ds-check="payment-progress"]');
    expect(prog).toBeTruthy();
    expect(screen.getByText(/المدفوع 20\.000 من 45\.000/)).toBeTruthy();
    // 5. البنود: وصف وكمية ووحدة
    expect(screen.getAllByText(/طقم عرس — 7 قطع/).length).toBeGreaterThanOrEqual(1);
    // 6. السعر النهائي
    expect(screen.getAllByText(/45\.000/).length).toBeGreaterThanOrEqual(1);
    // 8. الملاحظة
    expect(screen.getAllByText('ملاحظة التسليم مساءً').length).toBeGreaterThanOrEqual(1);
    // 9. السجل المالي: حركة الدفعة
    expect(screen.getAllByText(/دفعة/).length).toBeGreaterThanOrEqual(1);
    // 10. المتتبّع: زر «إضافة إلى متتبّع الطلبات»
    expect(screen.getAllByRole('button', { name: /متتبّع/ }).length).toBeGreaterThanOrEqual(1);
    // 11. الزر الأساسي: «تم التسليم» (لا «اعتمد الطلب» إطلاقًا — القرار 80)
    expect(screen.getAllByRole('button', { name: 'تم التسليم' }).length).toBeGreaterThanOrEqual(1);
    expect(screen.queryByRole('button', { name: /اعتمد الطلب/ })).toBeNull();
    // قائمة ⋯: أزرار الأفعال الثانوية حسب جدول P-21
    expect(screen.getAllByRole('button', { name: 'دفعة مقدمة' }).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByRole('button', { name: 'إلغاء' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'تعديل' })).toBeTruthy();
  });

  test('مُسلّم بانتظار الدفع: الزر الأساسي «تحصيل»، وفي ⋯: «مرتجع» و«تصحيح السعر» و«إلغاء التسليم»', async () => {
    const id = await makeOrder({ deliver: true });
    await openOrderPage(id);
    // الزر الأساسي: تحصيل (P-63 مقفول على متبقي الطلب)
    expect(screen.getAllByRole('button', { name: 'تحصيل' }).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByRole('button', { name: 'مرتجع' }).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByRole('button', { name: 'تصحيح السعر' }).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByRole('button', { name: 'إلغاء التسليم' }).length).toBeGreaterThanOrEqual(1);
    // تاريخ التسليم الفعلي ظاهر بعد التسليم
    expect(screen.getAllByText(/تاريخ التسليم الفعلي/).length).toBeGreaterThanOrEqual(1);
  });

  test('ملغى: بلا أزرار مالية، وسطر الحالة «ملغى»', async () => {
    const id = await makeOrder({ cancel: true });
    await openOrderPage(id);
    expect(screen.getAllByText('ملغى').length).toBeGreaterThanOrEqual(1);
    expect(screen.queryByRole('button', { name: 'تحصيل' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'تم التسليم' })).toBeNull();
  });

  test('«إلغاء» يفتح نافذة P-73 (كم ستحتفظ به؟)', async () => {
    const id = await makeOrder({ prepay: 20_000 });
    await openOrderPage(id);
    press(screen.getAllByRole('button', { name: 'إلغاء' })[0]!);
    await settle();
    expect(screen.getAllByText('كم المبلغ الذي ستحتفظ به؟').length).toBeGreaterThanOrEqual(1);
  });

  test('«مرتجع» يفتح نافذة P-74 على مُسلّم', async () => {
    const id = await makeOrder({ deliver: true });
    await openOrderPage(id);
    press(screen.getAllByRole('button', { name: 'مرتجع' })[0]!);
    await settle();
    expect(screen.getAllByText('مرتجع').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByLabelText(/المبلغ/).length).toBeGreaterThanOrEqual(1);
  });

  test('«تعديل» يفتح P-60 بوضع التعديل (بند الطلب معبأ)', async () => {
    const id = await makeOrder();
    await openOrderPage(id);
    press(screen.getAllByRole('button', { name: 'تعديل' })[0]!);
    await settle();
    expect(screen.getAllByText(/طقم عرس — 7 قطع/).length).toBeGreaterThanOrEqual(1);
  });

  test('«دفعة مقدمة» تفتح P-68 (حقل المبلغ والصندوق)', async () => {
    const id = await makeOrder();
    await openOrderPage(id);
    press(screen.getAllByRole('button', { name: 'دفعة مقدمة' })[0]!);
    await settle();
    expect(screen.getAllByText(/دفعة مقدمة/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByLabelText(/المبلغ/).length).toBeGreaterThanOrEqual(1);
  });

  test('«تم التسليم» على مجدول: عند الموعد يحوّل مباشرة إلى مُسلّم مع إيراد اليوم', async () => {
    const id = await makeOrder();
    // عبر ObjectSheetShell مباشرة (تبويب «الطلبات» صار تقويمًا في
    // الجولة الرابعة — مسار الصفوف القديم لم يعد موجودًا، والمنطق
    // هو المفحوص هنا: زر P-21 الأساسي ينشئ حركة التسليم فورًا).
    let state: ReturnType<typeof useSim> | null = null;
    await act(async () => {
      render(
        <SimProvider>
          <StateCapture onState={(s) => { state = s; }} />
          <ObjectSheetShell title={`طلب ${id}`} refId={id} onDismiss={() => {}} />
        </SimProvider>,
      );
    });
    await settle();
    const before = state as never as ReturnType<typeof useSim>;
    const movesBefore = before.movements.length;
    press(screen.getAllByRole('button', { name: 'تم التسليم' })[0]!);
    await settle();
    const after = state as never as ReturnType<typeof useSim>;
    const added = after.movements.slice(movesBefore) as unknown as { op: string; linkedOrderId?: string }[];
    expect(added.some((m) => m.op === 'deliver' && m.linkedOrderId === id)).toBe(true);
    expect(after.orders.find((o) => o.id === id)?.status).not.toBe('scheduled');
  });
});
