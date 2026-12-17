/**
 * guestMenu.test.tsx — القرار 35 وملاحظة البند 127 المعلقة لصاحب البند 115:
 * «الزائر: لا رقم هاتف في DOM، ولا NotificationsButton ولا AskButton ولا
 * زر قائمة». الزائر شاشاته الرئيسية GuestShell بلا شريط أصلاً، وشاشاته
 * الفرعية (M-09 تفاصيل الإعلان) تمر من ContextBarShell — فكان المبدّل
 * (target="panel") في كتلة leading يظهر له ويفتح لوحة الحساب ببيانات
 * المالك. الزائر الآن: لا مبدّل في الفرعي ولا زر قائمة في الرئيسي
 * (الحارس — شاشاته الرئيسية GuestShell أصلاً فالنفي ليس على فراغ)،
 * والمالك والسائق يريان المدخلين كاملين في الشاشات نفسها.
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

/** الدخول بدور من شاشة الأدوار (ر5.1) ثم الانتقال إلى أول شاشة له. */
async function enterRole(rowText: string) {
  render(
    <SimProvider>
      <App />
    </SimProvider>,
  );
  await press(screen.getByText(rowText));
}

/** أول بطاقة إعلان منشورة من شبكة السوق تفتح M-09 (market/openListing). */
async function openFirstListing() {
  const cards = [...document.querySelectorAll('.sim-market-grid2 .mds-listing-card')].filter(
    (c) => !c.classList.contains('mds-listing-card--unavailable'),
  );
  expect(cards.length).toBeGreaterThan(0);
  await press(cards[0]!);
  await waitFor(() => {
    expect(document.querySelector('[data-sim-screen-body="marketListing"]')).toBeTruthy();
  });
}

/** فتح لوحة الحساب إن وُجد مدخلها، وقراءة رأسها. */
async function openPanelIfEntry(): Promise<string | null> {
  const entry =
    document.querySelector('button[aria-label="القائمة"]') ??
    document.querySelector('.mds-project-switcher');
  if (!entry) return null;
  await press(entry);
  await waitFor(() => {
    expect(document.querySelector('.mds-side-panel')).toBeTruthy();
  });
  return document.querySelector('.mds-side-panel')?.textContent ?? null;
}

describe('القرار 35 — زر القائمة للزائر (ملاحظة البند 127 لصاحب 115)', () => {
  test('الزائر في M-09: لا مبدّل في الشريط الفرعي ولا زر قائمة، ولا لوحة تُفتح له', async () => {
    await enterRole('بلا حساب');
    // شاشته الرئيسية GuestShell: لا ContextBar أصلاً (النفي ليس على فراغ —
    // الجسم موجود والزر غائب).
    expect(document.querySelector('[data-sim-screen-body="market"]')).toBeTruthy();
    expect(document.querySelector('.mds-context-bar')).toBeNull();
    expect(document.querySelector('.mds-guest-shell')).toBeTruthy();
    expect(document.querySelector('button[aria-label="القائمة"]')).toBeNull();
    await openFirstListing();
    // الشريط الفرعي موجود (زر الرجوع) — والنفي بعده صادق.
    expect(document.querySelector('.mds-context-bar')).toBeTruthy();
    expect(screen.getAllByRole('button', { name: /رجوع إلى السوق/ }).length).toBeGreaterThan(0);
    // القرار 35: لا مبدّل ولا زر قائمة — فلا طريق إلى لوحة الحساب.
    expect(document.querySelector('.mds-project-switcher')).toBeNull();
    expect(document.querySelector('button[aria-label="القائمة"]')).toBeNull();
    expect(await openPanelIfEntry()).toBeNull();
  });

  test('المالك في M-09 نفسها: المبدّل في الفرعي كامل', async () => {
    await enterRole('ورشة الياسمين للخياطة');
    const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'السوق')!;
    expect(tab).toBeTruthy();
    await press(tab);
    await openFirstListing();
    expect(document.querySelector('.mds-project-switcher')).toBeTruthy();
    // والمالك في شاشته الرئيسية: زر القائمة (variant main) موجود.
    const back = screen.getAllByRole('button', { name: /رجوع إلى السوق/ })[0]!;
    await press(back);
    await waitFor(() => {
      expect(document.querySelector('[data-sim-screen-body="market"]')).toBeTruthy();
    });
    expect(document.querySelector('button[aria-label="القائمة"]')).toBeTruthy();
  });

  test('السائق في شاشته الرئيسية: زر القائمة معه، وبلا مبدّل (شاشاته كلها main)', async () => {
    await enterRole('عمر الزعبي');
    await waitFor(() => {
      expect(document.querySelector('.mds-context-bar')).toBeTruthy();
    });
    // شاشاته الأربع كلها variant main (9.0): زر القائمة موجود في كل واحدة.
    expect(document.querySelector('button[aria-label="القائمة"]')).toBeTruthy();
    expect(document.querySelector('.mds-project-switcher')).toBeNull();
    // وفتحه يفتح لوحة الحساب (رأسها اسم السائق — 21.1).
    const panelHead = await openPanelIfEntry();
    expect(panelHead).toBeTruthy();
    expect(panelHead).toContain('عمر الزعبي');
  });
});
