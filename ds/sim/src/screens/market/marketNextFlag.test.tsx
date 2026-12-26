/**
 * marketNextFlag.test.tsx — «لا مدخل على main» (السوق 2.0 خلف
 * MARKET_NEXT_READY): المفتاح مطفأ فعلاً، وتطبيق المحاكاة لا يرسم
 * شيئاً من الجولة القادمة — الرئيسية القائمة كما هي. الرحلة نفسها
 * في marketNextJourney.test.tsx حيث يُفتح المفتاح داخل الاختبار وحده.
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, test, vi } from 'vitest';
import { App } from '../../App';
import { SimProvider } from '../../state/store';
import { MARKET_NEXT_READY } from '../../state/featureFlags';

afterEach(cleanup);

async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1, pointerType: 'touch' });
  fireEvent.pointerUp(target, { pointerId: 1, pointerType: 'touch' });
  // بلاطات QuickActions تحمل التفعيل في click الأصلي (usePress للطلاء
  // وحده) كما tabbar21 — وبقية usePress بلا onClick فلا ازدواج.
  fireEvent.click(target);
  await act(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
}

function renderApp() {
  return render(
    <SimProvider>
      <App />
    </SimProvider>,
  );
}

async function openMarketTab() {
  await press(screen.getByText('Zman Greens'));
  await press(screen.getAllByRole('tab').find((b) => b.textContent === 'السوق')!);
}

describe('MARKET_NEXT_READY = false على main (لا مدخل)', () => {
  test('المفتاح مطفأ فعلاً في featureFlags.ts', () => {
    expect(MARKET_NEXT_READY).toBe(false);
  });

  test('لا شيء من الجولة القادمة يُرسم — الرئيسية القائمة كما هي', async () => {
    renderApp();
    await openMarketTab();
    expect(document.querySelector('[data-sim-screen-body="marketNext-home"]')).toBeNull();
    expect(document.querySelector('.sim-next-toolrow')).toBeNull();
    expect(document.querySelector('[data-sim-screen-body="market"]')).not.toBeNull();
    // الرئيسية القائمة: بلاطات الأقسام ذات الأيقونات (لا الرسومات).
    expect(document.querySelector('.mds-quick-actions-tile--art')).toBeNull();
    expect(document.querySelector('.mds-quick-actions-grid--art-home')).toBeNull();
  });
});

