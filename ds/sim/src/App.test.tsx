/**
 * App smoke test (SA6): the ROLE screen (§5.8) renders at once — the
 * opening logo (MICRO-R6) rides ABOVE it, never delaying the page — with
 * its five rows and the version; entering the owner role shows the shell
 * — the sim bar (§5.4.1 with decisions 3+4: no note button, panels hidden)
 * above the screen area, and the SA7 screen placeholder underneath.
 */
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { App } from './App';
import { SIM_VERSION } from './version';
import { DATA_VERSION } from './state/storage';

describe('App (the SA6 shell)', () => {
  afterEach(() => {
    window.localStorage.clear();
    cleanup();
  });

  it('shows the role screen from the first moment, with the five roles and the version', async () => {
    render(<App />);
    await waitFor(
      () => {
        expect(document.querySelector('[data-sim-role-screen]')).toBeTruthy();
      },
      { timeout: 2500 },
    );
    // §5.8: the five rows — name and role only, no explanation text.
    expect(screen.getByText('Zman Greens')).toBeTruthy();
    expect(screen.getByText('عمر الزعبي')).toBeTruthy();
    expect(screen.getByText('مخبز الأصيل للجملة')).toBeTruthy();
    expect(screen.getByText('مراجعة المنصة')).toBeTruthy();
    expect(screen.getByText('بلا حساب')).toBeTruthy();
    // §5.9: the version at the bottom, LTR-isolated.
    expect(document.querySelector('[data-sim-version]')?.getAttribute('data-sim-version')).toBe(SIM_VERSION);
  });

  it('م4: the dev bar is hidden by default in the experience — the panel key alone shows it', async () => {
    render(<App />);
    await waitFor(
      () => expect(document.querySelector('[data-sim-role-screen]')).toBeTruthy(),
      { timeout: 2500 },
    );
    // لوحة المحاكاة تُفتح من شارة النسخة (شاشة الأدوار وحدها).
    const badge = document.querySelector('[data-sim-version]')!;
    await act(async () => {
      fireEvent.pointerDown(badge, { pointerId: 1 });
      await new Promise((r) => setTimeout(r, 600));
      fireEvent.pointerUp(badge, { pointerId: 1 });
    });
    expect(document.querySelector('.sim-panel')).toBeTruthy();
    // مفتاح «إظهار شريط المطوّر» (switch حقيقي) يُشغَّل.
    const key = screen.getByRole('switch', { name: 'إظهار شريط المطوّر' }) as HTMLInputElement;
    // React يحوّل onChange مربع الاختيار على click — تسلسل المؤشر الكامل.
    await act(async () => {
      fireEvent.pointerDown(key, { pointerId: 1 });
      fireEvent.pointerUp(key, { pointerId: 1 });
      fireEvent.click(key);
    });
    expect(key.checked).toBe(true);
    // المفتاح لا يُحفظ في اللقطة — يبدأ مخفيًا عند كل فتح (أداة لا تجربة).
    const raw = JSON.parse(window.localStorage.getItem(`micro-sim:v${DATA_VERSION}`)!);
    expect(raw.state?.toggles?.devBar ?? false).toBe(false);
    // الدخول والمفتاح على: الشريط يظهر في الهيكل (الأحداث الاصطناعية
    // تعبر اللوحة المفتوحة في jsdom).
    const row = screen.getByText('Zman Greens').closest('button')!;
    fireEvent.pointerDown(row);
    fireEvent.pointerUp(row);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 60));
    });
    expect(document.querySelector('[data-sim-bar]')).toBeTruthy();
    // The task label before any task.
    expect(document.querySelector('.sim-bar__task')?.textContent).toBe('المهام');
  });

  it('the version badge (below the roles screen only, م4) opens the panel on a long press (decision 4)', async () => {
    render(<App />);
    await waitFor(
      () => expect(document.querySelector('[data-sim-role-screen]')).toBeTruthy(),
      { timeout: 2500 },
    );
    // م4: الشارة أسفل شاشة الأدوار وحدها — اللوحة تُفتح من هنا بضغطة مطوّلة.
    const badge = document.querySelector('[data-sim-version]')!;
    await act(async () => {
      fireEvent.pointerDown(badge, { pointerId: 1 });
      await new Promise((r) => setTimeout(r, 600));
      fireEvent.pointerUp(badge, { pointerId: 1 });
    });
    // لوحة المحاكاة opened with its sections (§5.7).
    expect(document.querySelector('.sim-panel')).toBeTruthy();
    expect(screen.getByText('بلا اتصال')).toBeTruthy();
    expect(screen.getByText('إخفاء المبالغ')).toBeTruthy();
    expect(screen.getByText('غيّر الدور')).toBeTruthy();
    expect(screen.getByText('إظهار شريط المطوّر')).toBeTruthy();
    // «أعد البيانات» موجودة في اللوحة وأخرى في شاشة الأدوار نفسها.
    expect(screen.getAllByText('أعد البيانات').length).toBeGreaterThanOrEqual(2);
  });

  it('خط 200% marks the shell (data-sim-font) — the tiles stack hook (جولة الناقد)', async () => {
    // jsdom lacks the label→checkbox activation (the real toggle is proven
    // in the touch audit: computed 200%), so this drives the REAL hydration
    // path: a stored identity with fontScale 200 comes back from the device.
    window.localStorage.setItem(
      `micro-sim:v${DATA_VERSION}`,
      JSON.stringify({
        version: DATA_VERSION,
        state: { identity: { fontScale: 200 }, movements: [], orders: [], deliveries: [], listings: [], debts: [], drivers: [], notifications: [], reviewQueue: [], reportsQueue: [], driversQueue: [] },
      }),
    );
    render(<App />);
    await waitFor(
      () => expect(document.querySelector('[data-sim-role-screen]')).toBeTruthy(),
      { timeout: 2500 },
    );
    const row = screen.getByText('Zman Greens').closest('button')!;
    fireEvent.pointerDown(row);
    fireEvent.pointerUp(row);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 60));
    });
    expect(document.documentElement.style.fontSize).toBe('200%');
    expect(document.querySelector('[data-sim-app="ready"]')?.getAttribute('data-sim-font')).toBe('200');
    window.localStorage.clear();
  });
});
