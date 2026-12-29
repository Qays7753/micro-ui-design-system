/**
 * guestMenu.test.tsx — القرار 35 وملاحظة البند 127 (لصاحب البند 115) ثم
 * **القرار 72ب (17/12/2026، البند 145-ب): مبدّل المشروع لا يظهر في
 * الشريط الفرعي لأي دور — مدخل لوحة الحساب في الشاشات الرئيسية وحدها
 * (زر القائمة).** البند 134 أسقط المبدّل للزائر؛ القرار عمّمه: لا
 * .mds-project-switcher في شريط فرعي لأي دور، وكل دور يفتح لوحته من
 * زر القائمة في شاشاته الرئيسية. الزائر يبقى كما قرر 35: لا رقم هاتف
 * في DOM، ولا NotificationsButton ولا AskButton ولا زر قائمة (شاشاته
 * الرئيسية GuestShell أصلاً فالنفي ليس على فراغ).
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

/** أول بطاقة إعلان منشورة من شبكة السوق تفتح M-09 (market/openListing).
 * الجولة 4: من جذر الزائر بلاطة «السوق» إلى الصفحة الكاملة أولاً. */
async function openFirstListing() {
  const marketTile = screen.queryByText('مواد وخدمات')?.closest('button') ?? null;
  if (marketTile) {
    await press(marketTile);
    await act(async () => { await new Promise((r) => setTimeout(r, 120)); });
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

/** فتح لوحة الحساب إن وُجد مدخلها (زر القائمة وحده بعد 72ب)، وقراءة رأسها. */
async function openPanelIfEntry(): Promise<string | null> {
  const entry = document.querySelector('button[aria-label="القائمة"]');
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

  test('المالك في M-09 نفسها: لا مبدّل في الفرعي (72ب)، وزر القائمة في الرئيسي وحده يفتح اللوحة', async () => {
    await enterRole('Zman Greens');
    const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'السوق')!;
    expect(tab).toBeTruthy();
    await press(tab);
    await openFirstListing();
    // القرار 72ب: الشريط الفرعي بلا مبدّل لكل الأدوار — زر الرجوع وحده.
    expect(document.querySelector('.mds-project-switcher')).toBeNull();
    expect(screen.getAllByRole('button', { name: /رجوع إلى السوق/ }).length).toBeGreaterThan(0);
    // ولا مدخل لوحة في الشاشة الفرعية أصلاً — لوحة الحساب تغلق خلفه.
    expect(await openPanelIfEntry()).toBeNull();
    // والمالك في شاشته الرئيسية: زر القائمة (variant main) هو المدخل وحده.
    const back = screen.getAllByRole('button', { name: /رجوع إلى السوق/ })[0]!;
    await press(back);
    await waitFor(() => {
      expect(document.querySelector('[data-sim-screen-body="market"]')).toBeTruthy();
    });
    expect(document.querySelector('button[aria-label="القائمة"]')).toBeTruthy();
    // وفتحها يفتح لوحة الحساب (رأسها اسم المشروع — 21.1).
    const panelHead = await openPanelIfEntry();
    expect(panelHead).toBeTruthy();
    expect(panelHead).toContain('Zman Greens');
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
