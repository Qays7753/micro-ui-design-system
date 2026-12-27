/**
 * marketKitFlag.test.tsx — «لا مدخل على main» (أمر المالك 26/12 الجزء 2،
 * قاعدة الشاشات الجديدة): مع MARKET_NEXT_READY = false لا شيء من شاشة
 * النموذج يُرسم — تفاصيل الإعلان القائمة (M-09) تُفتح كما كانت، ولا
 * أثر لجذر kit في الشجرة أبداً، و‎?detail= لا يفتح شيئاً (عقد الباب —
 * كالباب ‎?panel). تُختبر الشاشة نفسها في marketKit.states بمفتاح مقلوب.
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, test } from 'vitest';
import { MARKET_NEXT_READY } from '../../state/featureFlags';
import { App } from '../../App';

afterEach(cleanup);

async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1 });
  fireEvent.pointerUp(target, { pointerId: 1 });
  await act(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
}

describe('MARKET_NEXT_READY = false على main (لا مدخل)', () => {
  test('المفتاح مطفأ بالفعل في featureFlags.ts', () => {
    expect(MARKET_NEXT_READY).toBe(false);
  });

  test('فتح تفاصيل إعلان يرسم M-09 القائمة ولا أثر لجذر الشاشة الجديدة', async () => {
    render(<App />);
    await press(screen.getByText('Zman Greens'));
    await press(screen.getAllByRole('tab').find((b) => b.textContent === 'السوق')!);
    const card = [...document.querySelectorAll('.mds-listing-card')].find((c) =>
      c.textContent?.includes('شرنك تغليف شفاف 50 سم'),
    );
    expect(card).toBeTruthy();
    await press(card!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 80));
    });
    expect(document.querySelector('[data-sim-screen-body="marketListing"]')).toBeTruthy();
    expect(document.querySelector('[data-sim-screen-body="marketListing-kit"]')).toBeNull();
    // ولا قسم «كيف تشتري» من النموذج في الشاشة القائمة
    expect(screen.queryByText('كيف تشتري')).toBeNull();
  });

  test('‎?detail=20944 لا يفتح شيئاً والمفتاح مطفأ', async () => {
    window.history.replaceState({}, '', '/?detail=20944');
    try {
      render(<App />);
      await act(async () => {
        await new Promise((r) => setTimeout(r, 80));
      });
      expect(document.querySelector('[data-sim-screen-body="marketListing-kit"]')).toBeNull();
      expect(screen.queryByText('كيف تشتري')).toBeNull();
    } finally {
      window.history.replaceState({}, '', '/');
    }
  });
});
