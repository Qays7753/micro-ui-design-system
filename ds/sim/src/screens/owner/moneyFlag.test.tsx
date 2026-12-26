/**
 * moneyFlag.test.tsx — «لا مدخل على main» (أمر المالك 26/12/2026 —
 * شاشات المال الجديدة): مع MONEY_NEXT_READY = false لا شيء من شاشات
 * المال يُرسم ولا مدخل يصل إليها — الشاشات القائمة كما هي، وعنصر
 * الشاشة غير موجود في الشجرة أبدًا. يُشغَّل المفتاح في اختبار الشاشة
 * نفسها (FinanceWeekScreen.test.tsx) حيث تُركّب مباشرة.
 */
import { act, fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MONEY_NEXT_READY } from '../../state/featureFlags';
import { App } from '../../App';
import { SimProvider } from '../../state/store';

describe('MONEY_NEXT_READY = false على main (لا مدخل)', () => {
  it('المفتاح مطفأ بالفعل في featureFlags.ts', () => {
    expect(MONEY_NEXT_READY).toBe(false);
  });

  it('شاشة الأدوار القائمة تظهر ولا أثر لشاشة «هذا الأسبوع»', () => {
    const { container } = render(<App />);
    // لا عنصر من الشاشة في الشجرة
    expect(container.querySelector('[data-sim-screen-body="financeWeek"]')).toBeNull();
    expect(container.querySelector('.mds-chart-balance')).toBeNull();
    // وشاشة الأدوار القائمة حاضرة كما كانت
    expect(screen.getByText('Zman Greens')).toBeTruthy();
  });

  it('المالك داخل مشروعه فلا «هذا الأسبوع» في أي تبويب', async () => {
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    // دخول المالك: لمس صف مشروعه في شاشة الأدوار
    const row = screen.getByText('Zman Greens');
    fireEvent.pointerDown(row, { pointerId: 1 });
    fireEvent.pointerUp(row, { pointerId: 1 });
    fireEvent.click(row);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 60));
    });
    // التبويبات الخمسة كما هي — لا تبويب ولا زر يشير إلى الشاشة الجديدة
    const tabs = await screen.findAllByRole('tab');
    expect(tabs.map((b) => b.textContent)).toEqual(['المالية', 'الطلبات', 'مشروعي الآن', 'التوصيل', 'السوق']);
    expect(screen.queryByRole('heading', { name: 'هذا الأسبوع' })).toBeNull();
    expect(document.querySelector('[data-sim-screen-body="financeWeek"]')).toBeNull();
  });
});
