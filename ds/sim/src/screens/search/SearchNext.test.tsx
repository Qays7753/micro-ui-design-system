/**
 * SearchNext.test.tsx — البحث الجديد (micro-r4/2-search، أمر المالك
 * 27/12 الجزء 2): «لا مدخل على main» مع SEARCH_NEXT_READY = false
 * (علم main الحقيقي): شاشات الجزء الأول المربوطة (الطلبات والتوصيل)
 * ترسم الشكل القائم نفسه ولا شيء من PageSearch يُرسم.
 *
 * السلوكيات بعلم مقلوب في SearchNextReady.test.tsx (نمط البيت).
 */
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { App } from '../App';
import { SimProvider } from '../state/store';

afterEach(cleanup);
beforeEach(() => window.localStorage.clear());

async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1 });
  fireEvent.pointerUp(target, { pointerId: 1 });
  await act(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
}

describe('SearchNext خلف SEARCH_NEXT_READY = false (main)', () => {
  test('لا مدخل على main: الشاشتان المربوطتان (الطلبات والتوصيل) بلا PageSearch وشكلُهما القائم كما هو', async () => {
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    // الطلبات
    await press(screen.getAllByRole('button', { name: 'الطلبات' })[0]!);
    expect(document.querySelector('.mds-page-search')).toBeNull();
    expect(document.querySelector('.mds-context-bar')).not.toBeNull();
    // التوصيل
    await press(screen.getAllByRole('button', { name: 'التوصيل' })[0]!);
    expect(document.querySelector('.mds-page-search')).toBeNull();
    expect(document.querySelector('.mds-context-bar')).not.toBeNull();
    // والمربع القائم يبحث كما كان (K1.3): مربع الشريط في ⋯
    expect(document.querySelector('[data-sim-bar] .mds-context-bar')).not.toBeNull();
  });
});
