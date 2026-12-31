/**
 * dashboardNextFlag.test.tsx — «لا مدخل على main» («لوحة المؤشرات» القادمة
 * خلف DASHBOARD_NEXT_READY): المفتاح مطفأ فعلاً، وتطبيق المحاكاة لا
 * يرسم شيئاً من الجولة القادلة — زر «المؤشرات» في «مشروعي الآن» يفتح
 * اللوحة القائمة كما هي، ومدخل القياس ‎?dash=... لا يعمل مع المفتاح
 * المغلق. الرحلة نفسها في dashboardNext.test.tsx حيث يُفتح المفتاح داخل
 * الاختبار وحده.
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { App } from '../../App';
import { SimProvider } from '../../state/store';
import { DASHBOARD_NEXT_READY } from '../../state/featureFlags';

afterEach(cleanup);
beforeEach(async () => {
  window.localStorage.clear();
  // الجذر بلا استعلام (نمط marketKit.states: العنوان فارغ والمسار
  // ثالث الوسائط — بلا مسار يبقى استعلام ‎?dash من اختبار سابق).
  window.history.replaceState({}, '', '/');
  await new Promise((r) => setTimeout(r, 25));
});

async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1, pointerType: 'touch' });
  fireEvent.pointerUp(target, { pointerId: 1, pointerType: 'touch' });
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

describe('DASHBOARD_NEXT_READY = false على main (لا مدخل)', () => {
  test('المفتاح مطفأ فعلاً في featureFlags.ts', () => {
    expect(DASHBOARD_NEXT_READY).toBe(false);
  });

  test('زر «المؤشرات» يفتح اللوحة القائمة — ولا شيء من الجولة القادمة يُرسم', async () => {
    renderApp();
    await press(screen.getByText('Zman Greens'));
    await press(screen.getByRole('button', { name: 'لوحة المؤشرات' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 200));
    });
    // اللوحة القائمة كما هي، والجديدة غائبة.
    expect(document.querySelector('[data-sim-screen-body="indicators"]')).not.toBeNull();
    expect(document.querySelector('[data-sim-screen-body="indicatorsNext"]')).toBeNull();
    expect(document.querySelector('.sim-dash-hero')).toBeNull();
  });

  test('مدخل القياس ‎?dash=normal لا يعمل مع المفتاح المغلق — شاشة الأدوار أولاً', async () => {
    window.history.replaceState({}, '', '?dash=normal');
    renderApp();
    await act(async () => {
      await new Promise((r) => setTimeout(r, 200));
    });
    // لم يدخل المالك ولم تُرسم اللوحة الجديدة — شاشة الأدوار كما هي.
    expect(document.querySelector('[data-sim-screen-body="indicatorsNext"]')).toBeNull();
    expect(screen.getByText('Zman Greens')).toBeTruthy();
  });
});
