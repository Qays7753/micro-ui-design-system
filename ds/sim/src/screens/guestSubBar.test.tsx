/**
 * guestSubBar.test.tsx — البند 127 (القرار 35، والجدول 21.1، و21.3):
 * الشريط الفرعي للزائر بلا إشعارات وبلا «اسأل» — الزائر في شاشة فرعية
 * (M-09 تفاصيل الإعلان) لا يرى الزرين إطلاقاً (فحص 13.35 نفسه: لا
 * .mds-notifications-button ولا .mds-ask-button في صفحته)، والمالك في
 * الشاشة نفسها يرى الزرين — الفرع الرئيسي وزر القائمة خارج البند.
 */
import { afterEach, describe, expect, test } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { App } from '../App';
import { SimProvider } from '../state/store';

afterEach(cleanup);

async function act() {
  const { act: actFn } = await import('@testing-library/react');
  await actFn(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
}

async function press(el: Element) {
  const target = (el.closest('button') ?? el) as HTMLElement;
  fireEvent.pointerDown(target, { pointerId: 1 });
  fireEvent.pointerUp(target, { pointerId: 1 });
  fireEvent.click(target);
  await act();
}

/** الزائر: «بلا حساب» من شاشة الأدوار (ر5.1). */
async function enterGuest() {
  render(
    <SimProvider>
      <App />
    </SimProvider>,
  );
  await press(screen.getByText('بلا حساب'));
}

/** المالك: Zman Greens (الدور الافتراضي في شاشة الأدوار). */
async function enterOwner() {
  render(
    <SimProvider>
      <App />
    </SimProvider>,
  );
  await press(screen.getByText('Zman Greens'));
}

/** أول بطاقة إعلان منشورة من شبكة السوق تفتح M-09 (market/openListing).
 * الجولة 4: من جذر الزائر بلاطة «السوق» إلى الصفحة الكاملة أولاً. */
async function openFirstListing() {
  const marketTile = screen.queryByText('مواد وخدمات')?.closest('button') ?? null;
  if (marketTile) {
    await press(marketTile);
    await act();
  }
  const cards = [...document.querySelectorAll('.sim-market-grid2 .mds-listing-card')].filter(
    (c) => !c.classList.contains('mds-listing-card--unavailable'),
  );
  expect(cards.length).toBeGreaterThan(0);
  await press(cards[0]!);
  await waitFor(() => {
    expect(document.querySelector('[data-sim-screen-body="marketListing"]')).toBeTruthy();
  });
}

describe('البند 127 — الشريط الفرعي للزائر (القرار 35)', () => {
  test('الزائر في M-09 بلا إشعارات وبلا «اسأل»، والمالك في الشاشة نفسها معه الزران', async () => {
    // الزائر: سوقه ثم تفاصيل الإعلان — الشريط الفرعي بلا الزرين.
    await enterGuest();
    await openFirstListing();
    // الشريط الفرعي نفسه موجود (زر الرجوع)، وإلا صار النفي على فراغ.
    expect(document.querySelector('.mds-context-bar')).toBeTruthy();
    expect(screen.getAllByRole('button', { name: /رجوع إلى السوق/ }).length).toBeGreaterThan(0);
    // البند 127 / القرار 35: لا جرس ولا «اسأل» لفرع الزائر. النفي على اسم
    // الجرس نفسه لا على صنف مكوّن قديم (زر الجرس في الشاشات الفرعية صار
    // بلاطة IconButton بمربع أبيض — أمر المنسق 27/12 الجزء 3 «طابق
    // النموذج» — فصنف NotificationsButton لم يعد يوجد لأحد).
    expect(screen.queryAllByRole('button', { name: /الإشعارات/ }).length).toBe(0);
    expect(document.querySelector('.mds-ask-button')).toBeNull();
    // المرساة (طبقة الوصول ح32/ح33) تسقط كلها مع الزر في فرع الزائر.
    expect(document.querySelector('.sim-ask-anchor')).toBeNull();
    cleanup();

    // المالك: تبويب «السوق» ثم البطاقة — الشاشة نفسها بزريها كاملين.
    await enterOwner();
    const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'السوق')!;
    expect(tab).toBeTruthy();
    await press(tab);
    await openFirstListing();
    expect(document.querySelector('.mds-context-bar')).toBeTruthy();
    expect(screen.getAllByRole('button', { name: /رجوع إلى السوق/ }).length).toBeGreaterThan(0);
    const bell = screen
      .getAllByRole('button', { name: /الإشعارات/ })
      .find((b) => b.closest('.mds-context-bar'));
    expect(bell).toBeTruthy();
    // الجرس بمربعه الأبيض (طابق النموذج — المنسق 27/12): المربع 40 داخل
    // لمس 48، نفس جرس الشاشة الرئيسية. جولة الإصلاح 31/12 (ROUND-FIX
    // القسم 7، البند 7): الجرس من مكوّن NotificationsButton (D9) — المربع
    // صنفه الخاص لا بلاطة IconButton.
    expect(bell!.classList.contains('mds-notifications-button')).toBe(true);
    expect(bell!.querySelector('.mds-notifications-button-tile')).toBeTruthy();
    expect(document.querySelector('.mds-ask-button')).toBeTruthy();
    expect(document.querySelector('.sim-ask-anchor')).toBeTruthy();
  });
});
