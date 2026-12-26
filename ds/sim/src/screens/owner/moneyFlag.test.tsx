/**
 * moneyFlag.test.tsx — «لا شيء يتغير على main» (أمر المالك 26/12/2026 —
 * شاشات المال الجديدة): مع MONEY_NEXT_READY = false بطاقة «هذا الأسبوع»
 * (الميزان) لا تُرسم في «المالية» — بطاقة «دخل هذا الأسبوع» القديمة
 * ورسمها وصف الفترة كما هما، ولا شاشة مستقلة ولا مفتاح شاشة لأي منها.
 * يُشغَّل المفتاح في اختبار البطاقة نفسها (WeekBalanceCard.test.tsx)
 * حيث تُركّب مباشرة.
 */
import { act, fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MONEY_NEXT_READY } from '../../state/featureFlags';
import { App } from '../../App';
import { SimProvider } from '../../state/store';
import { SCREEN_NAMES } from '../../texts';

/** كبسة عبر أزرار المكتبة — النمط المعتمد. */
async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1 });
  fireEvent.pointerUp(target, { pointerId: 1 });
  fireEvent.click(target);
  await act(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
}

async function enterFinance() {
  render(
    <SimProvider>
      <App />
    </SimProvider>,
  );
  await press(screen.getByText('Zman Greens'));
  const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'المالية')!;
  await press(tab);
}

describe('MONEY_NEXT_READY = false على main (بطاقة الميزان في مكانها)', () => {
  it('المفتاح مطفأ بالفعل في featureFlags.ts', () => {
    expect(MONEY_NEXT_READY).toBe(false);
  });

  it('«المالية» كما هي: صف الفترة وبطاقة دخل هذا الأسبوع — ولا ميزان', async () => {
    await enterFinance();
    // البطاقة القديمة برسمها (ChartBars داخل WeekBars)
    expect(screen.getByText('دخل هذا الأسبوع')).toBeTruthy();
    expect(document.querySelector('.sim-week-bars')).toBeTruthy();
    // لا أثر لبطاقة الميزان ولا لكلماتها
    expect(document.querySelector('.mds-chart-balance')).toBeNull();
    expect(screen.queryByText('زاد معك')).toBeNull();
    expect(screen.queryByText('نقص معك')).toBeNull();
    expect(screen.queryByText('لا شيء مسجّل في هذا الأسبوع')).toBeNull();
  });

  it('لا شاشة مستقلة ولا مفتاح شاشة لها — خريطة الأسماء كما كانت', () => {
    expect('financeWeek' in SCREEN_NAMES).toBe(false);
    // ولا زر ولا تبويب يشير إليها في شاشة الأدوار
    const { container } = render(<App />);
    expect(container.querySelector('[data-sim-screen-body="financeWeek"]')).toBeNull();
    expect(screen.getByText('Zman Greens')).toBeTruthy();
  });
});
