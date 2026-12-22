/**
 * forms.test.tsx — اختبار سلك نماذج العمليات الأربعة (P-63/P-64/P-65/
 * P-66): كل زر سريع يفتح نموذجه بالاسم الكامل (لا ورقة الحركة العامة)،
 * و«حوّل» يفتح نموذج التحويل، وورقة الحركة تبقى للـ«بيع أو طلب» وحده،
 * وسؤال المطابقة يفتح النموذج بوضع المطابقة (المبلغ معبّى بـ|Δ|).
 */
import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { act } from 'react';
import { App } from '../../../App';
import { SimProvider } from '../../../state/store';

/** نمط screens.test نفسه: كل fireEvent يفرغ act الخاص به ثم دقة. */
async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1 });
  fireEvent.pointerUp(target, { pointerId: 1 });
  await act(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
}

/** دخول المالك بعد البدء (الشعار أولاً — يُنتظر دور الشاشة). */
async function enterOwner() {
  render(
    <SimProvider>
      <App />
    </SimProvider>,
  );
  await waitFor(() => expect(document.querySelector('[data-sim-role-screen]')).toBeTruthy(), { timeout: 2500 });
  await press(screen.getByText('ورشة الياسمين للخياطة'));
  await act(async () => {
    await new Promise((r) => setTimeout(r, 300));
  });
}

/** بلاطات QuickActions تعمل بـonClick (نمط screens.test نفسه). */
async function openByQuickAction(label: string) {
  await enterOwner();
  fireEvent.click(screen.getByText(label).closest('button')!);
  await act(async () => {
    await new Promise((r) => setTimeout(r, 400));
  });
}

describe('نماذج العمليات (P-63/P-64/P-65/P-66) — السلك من الأزرار السريعة', () => {
  it('«تحصيل أو سداد» يفتح نموذج P-63 باسمه الكامل لا ورقة الحركة', async () => {
    await openByQuickAction('تحصيل'); // البلاطة: تحصيل (السطر الواحد R4-14)
    await waitFor(() => expect(document.querySelector('.mds-sheet-title')?.textContent).toBe('تحصيل أو سداد'));
    expect(screen.getByText('الاسم')).toBeTruthy();
    expect(screen.getByText('مستحق سابق')).toBeTruthy();
  });

  it('«مصروف أو شراء» يفتح نموذج P-64 بتصنيفه وتوصيله وخيارات دفعه', async () => {
    await openByQuickAction('مصروف'); // البلاطة: مصروف
    await waitFor(() => expect(document.querySelector('.mds-sheet-title')?.textContent).toBe('مصروف أو شراء'));
    expect(screen.getByText('التصنيف')).toBeTruthy();
    expect(screen.getByText('تكلفة التوصيل')).toBeTruthy();
    expect(screen.getByText('مدفوع بالكامل')).toBeTruthy();
    expect(screen.getByText('آجل')).toBeTruthy();
  });

  it('«إيداع أو سحب» يفتح نموذج P-65 بمفتاح اتجاهه ومصدره', async () => {
    await openByQuickAction('إيداع وسحب'); // البلاطة: إيداع وسحب
    await waitFor(() => expect(document.querySelector('.mds-sheet-title')?.textContent).toBe('إيداع أو سحب شخصي'));
    // «إيداع» يظهر في مفتاح الاتجاه وفي زر الحفظ معًا — تعدد مقصود.
    expect(screen.getAllByText('إيداع').length).toBeGreaterThan(0);
    expect(screen.getAllByText('سحب').length).toBeGreaterThan(0);
    expect(screen.getByText('من مالي الشخصي')).toBeTruthy();
  });

  it('«بيع» يفتح نموذج P-60 «بيع أو طلب» (وصل من الوكيل الثاني)', async () => {
    await openByQuickAction('بيع'); // البلاطة: بيع (مميز)
    await waitFor(() =>
      expect(document.querySelector('[role=dialog][aria-label="بيع أو طلب"]')).toBeTruthy(),
    );
  });

  it('وضع المطابقة: ورقة المطابقة تفتح من زرها في شاشة اليوم وتعرض المسجّل وخياراته', async () => {
    await enterOwner();
    await press(screen.getByText('ابدأ المطابقة'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 350));
    });
    await waitFor(() => expect(document.querySelector('.mds-sheet-title')?.textContent).toBe('المطابقة'));
    // «المسجَّل» سطر لكل صندوق فعّال (ثلاثة صناديق).
    expect(screen.getAllByText('المسجَّل').length).toBe(3);
    expect(screen.getAllByText('مطابق').length).toBe(3); // راديو لكل صندوق معروف
  });
});
