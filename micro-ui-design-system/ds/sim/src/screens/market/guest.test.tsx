/**
 * SA7هـ — the visitor's market (§5.1 الزائر / §5.8): the GuestShell and
 * GoogleSignInSlot places carry their markers (no TabBar, no AskButton
 * before the login), the shared market body shows the prices LOCKED, and
 * «دخول تجريبي» rides the slot in part B (ر5.1's flow completes then).
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, test } from 'vitest';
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

function renderApp() {
  // App carries its own SimProvider (the store the guestLogin flip uses).
  return render(<App />);
}

/** Renders and enters the guest role → السوق. */
async function enterGuest() {
  renderApp();
  await press(screen.getByText('بلا حساب'));
}

describe('SA7هـ — the visitor market (§5.1)', () => {
  test('the market shows 5 listings with the prices LOCKED for the visitor', async () => {
    await enterGuest();
    expect(document.querySelectorAll('.mds-listing-card').length).toBe(5);
    // 10.2 (9): لا رقم في الصفحة للزائر — كتلة القفل (النقاط) في مكان
    //  السعر بكل بطاقة، وsrها يقول إن السعر يظهر بعد الدخول
    const lockedPrices = document.querySelectorAll('.mds-listing-card .mds-listing-card-unit[aria-hidden="true"]');
    expect(lockedPrices.length).toBe(5);
    expect(screen.queryByText(/22 د/)).toBeNull();
    expect(screen.queryByText(/كيسان/)).toBeNull();
    expect(screen.getByPlaceholderText('ابحث في السوق')).toBeTruthy();
  });

  test('no TabBar, no ContextBar and no AskButton before the login', async () => {
    await enterGuest();
    expect(screen.queryByRole('tablist')).toBeNull();
    // GuestShell الحقيقي: الشريط role=banner بالشعار وخانة Google، وبلا AskButton
    expect(document.querySelector('.mds-guest-shell')).toBeTruthy();
    expect(document.querySelector('.mds-guest-shell [role="banner"]')).toBeTruthy();
    expect(document.querySelector('.mds-google-slot')).toBeTruthy();
    expect(document.querySelector('.sim-ask-anchor')).toBeNull();
    // ر5.1's demo sign-in: a REAL secondary button rides the slot (جولة
    // الناقد — the journey was a dead end without it).
    expect(screen.getByRole('button', { name: 'دخول تجريبي' })).toBeTruthy();
  });

  test('«دخول تجريبي» flips the market to the registered buyer state (ر5.1)', async () => {
    await enterGuest();
    // The REAL button in the slot: pressing it flips the market — prices
    // show, the LockedDetails notes drop, and the slot notes the login.
    await press(screen.getByRole('button', { name: 'دخول تجريبي' }));
    // الأسعار ظهرت: الرقم في البطاقة ووحدتها («/ كيسان» من قاموس المكتبة)
    const priced = [...document.querySelectorAll('.mds-listing-card')].find((el) => el.textContent?.includes('22'));
    // السعر «22 د» ووحدته «/ كيسان» في بطاقة واحدة (سبانَن — getAllByText)
    expect(priced?.textContent).toContain('كيسان');
    expect(priced?.textContent).toContain('22');
    expect(screen.queryByRole('button', { name: 'دخول تجريبي' })).toBeNull();
  });
});
