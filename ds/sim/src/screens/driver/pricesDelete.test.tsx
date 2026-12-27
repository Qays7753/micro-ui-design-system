/**
 * pricesDelete.test.tsx — R4-17/R2-B5 (دفعة «العين الجديدة»): حذف سعر
 * في «أسعاري» لم يعد فعل الضغط الأول الخفي — الصف نفسه لا يحذف، وزر
 * «حذف» الصريح بنغمة المشكلة (danger) في طرف الصف يحذف ويوقظ Toast
 * «تراجع» (5000 كما في 23.12) يعيد الصف إلى مكانه حتى «احفظ الأسعار».
 * الجملة الإرشادية الثابتة «اضغط سعراً في القائمة لحذفه.» حُذفت —
 * الفعل صار يعلن نفسه بنفسه.
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, test } from 'vitest';
import { App } from '../../App';
import { SimProvider } from '../../state/store';

afterEach(cleanup);

async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1 });
  fireEvent.pointerUp(target, { pointerId: 1 });
  fireEvent.click(target);
  await act(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
}

/** يدخل السائق ثم يفتح «أسعاري» من «ملفي» (خطة 1.3 — D-14). */
async function openPrices() {
  render(
    <SimProvider>
      <App />
    </SimProvider>,
  );
  await press(screen.getByText('عمر الزعبي'));
  const tab = screen.getAllByRole('tab').find((b) => b.textContent?.includes('ملفي'));
  expect(tab).toBeTruthy();
  await press(tab!);
  // الدخول بصف «أسعاري» في مجموعة «عملي» (و، القرار 75: الأزرار داخل
  // المحتوى صارت صفوفاً تفتح — D-14 شاشة فرعية). انتظار أطول: دخول
  // الشاشة بحركة forward (arrival) في jsdom يحتاج أكثر من 120ms ليكتمل
  // ويُرسل data-sim-screen-body.
  await act(async () => {
    await new Promise((r) => setTimeout(r, 300));
  });
  const priceRow = screen.getAllByRole('button').find((b) => (b.textContent ?? '').includes('أسعاري'));
  expect(priceRow).toBeTruthy();
  await press(priceRow!);
  await act(async () => {
    await new Promise((r) => setTimeout(r, 400));
  });
  expect(document.querySelector('[data-sim-screen="driverPrices"]')).toBeTruthy();
}

describe('R4-17 — حذف سعر في «أسعاري» صريح بتراجع', () => {
  test('لمسة الصف لا تحذف؛ زر «حذف» يحذف ويعطي تراجعًا يعيد الصف', async () => {
    await openPrices();

    // بذرة البيانات تحمل أسعار طرق — الصفوف بلا onPress الآن (الحذف فعل
    // معلن في طرف الصف، لا ضغطة خفية على الصف كله).
    const rowsBefore = document.querySelectorAll('.mds-object-row').length;
    expect(rowsBefore).toBeGreaterThan(0);

    // لمسة الصف (النص) لا تحذف: الصف بلا onPress، فالضغط على نصه لا يغيّر شيئاً.
    const rowText = screen.getAllByText(/←/)[0]!;
    fireEvent.click(rowText);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 80));
    });
    expect(document.querySelectorAll('.mds-object-row').length).toBe(rowsBefore);

    // زر الحذف الصريح بنغمة المشكلة: يحذف الصف ويوقظ التوست.
    const delButton = screen.getAllByRole('button', { name: /احذف سعر/ })[0]!;
    expect(delButton).toBeTruthy();
    await press(delButton);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 80));
    });
    expect(document.querySelectorAll('.mds-object-row').length).toBe(rowsBefore - 1);
    expect(screen.getAllByText(/حُذف سعر/).length).toBeGreaterThan(0);
    // الجملة الإرشادية القديمة حُذفت من الشاشة.
    expect(screen.queryByText('اضغط سعراً في القائمة لحذفه.')).toBeNull();

    // «تراجع» يعيد الصف نفسه.
    await press(screen.getByText('تراجع'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 80));
    });
    expect(document.querySelectorAll('.mds-object-row').length).toBe(rowsBefore);
  });
});
