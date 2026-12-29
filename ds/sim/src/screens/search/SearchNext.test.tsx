/**
 * SearchNext.test.tsx — البحث الجديد (micro-r4/2-search، أمر المالك
 * 27/12 الجزء 2): «لا مدخل على main» مع SEARCH_NEXT_READY = false
 * (علم main الحقيقي): الصفحات الخمس المربوطة (المالية والطلبات
 * ومشروعي الآن والتوصيل والسوق ورئيسية سوق الزائر الجديدة) ترسم
 * الشكل القائم نفسه ولا شيء من PageSearch يُرسم.
 *
 * السلوكيات بعلم مقلوب في SearchNextReady.test.tsx (نمط البيت).
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { App } from '../../App';
import { SimProvider } from '../../state/store';

afterEach(cleanup);
beforeEach(() => window.localStorage.clear());

/** الدخول بدور المالك ثم تبويب بالاسم. */
async function ownerTab(label: string) {
  render(
    <SimProvider>
      <App />
    </SimProvider>,
  );
  await press(screen.getByText('Zman Greens'));
  const tab = screen.getAllByRole('tab').find((b) => b.textContent === label)!;
  await press(tab);
}

async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1 });
  fireEvent.pointerUp(target, { pointerId: 1 });
  // زر onClick المباشر (مربع البحث و«إلغاء») يحتاج النقرة نفسها؛
  // أزرار usePress تتجاهلها كصدى (نمط ds-states نفسه).
  fireEvent.click(target);
  await act(async () => {
    await new Promise((r) => setTimeout(r, 120));
  });
}

describe('SearchNext خلف SEARCH_NEXT_READY = false (main)', () => {
  test('لا مدخل على main: الصفحات الخمس بلا PageSearch وشكلُها القائم كما هو', async () => {
    for (const tab of ['المالية', 'الطلبات', 'مشروعي الآن', 'التوصيل', 'السوق']) {
      await ownerTab(tab);
      expect(document.querySelector('.mds-page-search')).toBeNull();
      expect(document.querySelector('.mds-context-bar')).not.toBeNull();
      cleanup();
      window.localStorage.clear();
    }
  });

  test('لا مدخل على main: رئيسية سوق الزائر (خلف MARKET_NEXT_READY) بلا بحث PageSearch', async () => {
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('بلا حساب'));
    expect(document.querySelector('.mds-page-search')).toBeNull();
    /* الجولة 4 (4/04-guest): بحث الزائر انتقل إلى شريط الهيكل — الزر
     * يفتح «بحث السوق الموجود» (صفحة السوق وحقلها)، فلا حقل في الجذر. */
    expect(document.querySelector('.mds-guest-search')).not.toBeNull();
    expect(document.querySelector('.mds-search-field')).toBeNull();
  });
});
