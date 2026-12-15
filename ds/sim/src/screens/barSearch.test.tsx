/**
 * barSearch.test.tsx — S3 (K1.3، وL8، والقراران 27 و40): اختبارات بحث
 * مربع الشريط في المحاكاة: الفتح في الصفحة نفسها، والنتائج الحية،
 * والاعتماد وفلترة الشاشة وسطره، والمسح، والخروج بلا اعتماد = إلغاء،
 * ومغادرة الشاشة تمسح البحث، وعمليات البحث الأخيرة على الجهاز (لكل
 * شاشة، مع × لكل صف و«امسح الكل» — قرار المالك 62).
 */
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { App } from '../App';
import { SimProvider } from '../state/store';
import {
  clearRecentSearches,
  loadRecentSearches,
  pushRecentSearch,
  removeRecentSearch,
} from './barSearch';

afterEach(cleanup);
beforeEach(() => window.localStorage.clear());

async function press(el: Element) {
  const target = (el.closest('button') ?? el) as HTMLElement;
  fireEvent.pointerDown(target, { pointerId: 1 });
  fireEvent.pointerUp(target, { pointerId: 1 });
  fireEvent.click(target);
  await act();
}

async function act() {
  const { act: actFn } = await import('@testing-library/react');
  await actFn(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
}

async function enterOwner() {
  render(
    <SimProvider>
      <App />
    </SimProvider>,
  );
  await press(screen.getByText('ورشة الياسمين للخياطة'));
}

function boxButton(): HTMLButtonElement {
  return document.querySelector('.mds-context-bar-box') as HTMLButtonElement;
}

describe('S3 — بحث مربع الشريط (K1.3) في المحاكاة', () => {
  it('الضغط على المربع يفتح البحث في الصفحة نفسها: الحقل بالاسم، والكتابة تعرض النتائج الحية، والمطابق بوزن 600', async () => {
    await enterOwner();
    const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'السوق')!;
    await press(tab);
    const box = boxButton();
    expect(box.getAttribute('aria-label')).toBe('السوق');
    await press(box);
    const input = screen.getByPlaceholderText('ابحث في السوق') as HTMLInputElement;
    expect(input).toBeTruthy();
    // النتائج الحية: صفوف النتائج تحت الشريط (فوق الغشاء).
    fireEvent.change(input, { target: { value: 'طحين' } });
    await waitFor(() => {
      expect(document.querySelectorAll('.mds-context-bar-panel .mds-object-row').length).toBeGreaterThan(0);
    });
    // المطابق بوزن 600 (K1.3): سبان التمييز داخل التسمية.
    expect(document.querySelector('.sim-barsearch-hit')).toBeTruthy();
    expect(document.querySelector('.sim-barsearch-hit')!.textContent).toBe('طحين');
  });

  it('لا نتائج: حالة empty بلغة المكتبة — «لا نتائج لـ«…» في السوق.»', async () => {
    await enterOwner();
    const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'السوق')!;
    await press(tab);
    await press(boxButton());
    const input = screen.getByPlaceholderText('ابحث في السوق');
    fireEvent.change(input, { target: { value: 'كلمة غير موجودة قطعاً' } });
    await waitFor(() => {
      expect(screen.getByText(/لا نتائج لـ«كلمة غير موجودة قطعاً» في السوق/)).toBeTruthy();
    });
  });

  it('الاعتماد يفلتر الشاشة ويسطر «بحث: …»، والمسح من السطر يعيدها كاملة، ومغادرة الشاشة تمسح البحث', async () => {
    await enterOwner();
    const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'السوق')!;
    await press(tab);
    expect(document.querySelectorAll('.mds-listing-card').length).toBe(5);
    await press(boxButton());
    const input = screen.getByPlaceholderText('ابحث في السوق');
    fireEvent.change(input, { target: { value: 'خيوط' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    await waitFor(() => {
      expect(document.querySelectorAll('.mds-listing-card').length).toBe(1);
    });
    // الخروج من البحث (زر الرجوع) والسطر المعتمد تحت الشريط.
    await press(document.querySelector('.mds-context-bar-back')!);
    await waitFor(() => {
      expect(screen.getByText('بحث: خيوط')).toBeTruthy();
    });
    // المسح من السطر يعيد الشاشة كاملة (لا فلترة صامتة تبقى).
    const appliedClear = document.querySelector('.mds-context-bar-applied-clear') as HTMLButtonElement;
    expect(appliedClear).toBeTruthy();
    await press(appliedClear);
    await waitFor(() => {
      expect(document.querySelectorAll('.mds-listing-card').length).toBe(5);
    });
    // مغادرة الشاشة تمسح البحث المعتمد (K1.3): ابحث ثم غادر ثم عُد.
    await press(boxButton());
    const input2 = screen.getByPlaceholderText('ابحث في السوق');
    fireEvent.change(input2, { target: { value: 'خيوط' } });
    fireEvent.keyDown(input2, { key: 'Enter' });
    await press(document.querySelector('.mds-context-bar-back')!);
    await waitFor(() => {
      expect(screen.getByText('بحث: خيوط')).toBeTruthy();
    });
    const todayTab = screen.getAllByRole('tab').find((b) => b.textContent?.includes('مشروعي الآن'))!;
    await press(todayTab);
    const marketTab = screen.getAllByRole('tab').find((b) => b.textContent === 'السوق')!;
    await press(marketTab);
    await waitFor(() => {
      expect(document.querySelectorAll('.mds-listing-card').length).toBe(5);
    });
    expect(screen.queryByText('بحث: خيوط')).toBeNull();
  });

  it('الكتابة بلا اعتماد ثم الخروج = إلغاء: لا فلترة صامتة تخفي البيانات', async () => {
    await enterOwner();
    const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'السوق')!;
    await press(tab);
    await press(boxButton());
    const input = screen.getByPlaceholderText('ابحث في السوق');
    fireEvent.change(input, { target: { value: 'خيوط' } });
    // الخروج بلا Enter: الشاشة تعود كاملة.
    await press(document.querySelector('.mds-context-bar-back')!);
    await waitFor(() => {
      expect(document.querySelectorAll('.mds-listing-card').length).toBe(5);
    });
    expect(screen.queryByText('بحث: خيوط')).toBeNull();
  });

  it('الصفحة التي لا بحث فيها: لا بحث في شريطها — دليل السائقين (O-01) مربعه عنوان عارٍ لا زر', async () => {
    await enterOwner();
    // دليل السائقين (21.1 عمود المالك): «السائقون بلا بحث — الفلاتر هي
    // الأداة» — مربعه عنوان عارٍ لا زر بحث.
    const deliveryTab = screen.getAllByRole('tab').find((b) => b.textContent === 'التوصيل')!;
    await press(deliveryTab);
    await press(screen.getByRole('button', { name: 'دليل السائقين' }));
    await waitFor(() => {
      expect(document.querySelector('[data-sim-screen-body="driverDirectory"]')).toBeTruthy();
    });
    expect(document.querySelector('.mds-context-bar-box')).toBeNull();
    expect(document.querySelector('.mds-search-field')).toBeNull();
  });

  it('عمليات البحث الأخيرة على الجهاز: لكل شاشة، تُحفظ بالاعتماد، و× لكل صف، و«امسح الكل» (قرار 62)', async () => {
    await enterOwner();
    const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'السوق')!;
    await press(tab);
    // ابحث فعلاً (اعتماد) — يُحفظ.
    await press(boxButton());
    const input = screen.getByPlaceholderText('ابحث في السوق');
    fireEvent.change(input, { target: { value: 'خيوط' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    await press(document.querySelector('.mds-context-bar-back')!);
    await waitFor(() => {
      expect(screen.getByText('بحث: خيوط')).toBeTruthy();
    });
    expect(loadRecentSearches('market')).toContain('خيوط');
    // امسح البحث المعتمد أولاً (فتح المربع ثانية يعيد نصه في الحقل —
    // K1.2: query يبذّر المسودة — فالسجلّ يظهر حين يكون الحقل فارغاً).
    const appliedClear = document.querySelector('.mds-context-bar-applied-clear') as HTMLButtonElement;
    await press(appliedClear);
    await waitFor(() => {
      expect(screen.queryByText('بحث: خيوط')).toBeNull();
    });
    // افتح البحث ثانية: السجلّ تحت الشريط مع × لكل صف و«امسح الكل».
    await press(boxButton());
    await waitFor(() => {
      expect(document.querySelectorAll('.mds-context-bar-recent-row').length).toBe(1);
      expect(document.querySelector('.mds-context-bar-recent-row')!.textContent).toContain('خيوط');
    });
    // امسح الكل (قرار المالك 62): القائمة تخلو والتخزين يخلو.
    const clearAll = [...document.querySelectorAll<HTMLButtonElement>('.mds-context-bar-panel button')]
      .find((b) => b.textContent === 'امسح الكل')!;
    expect(clearAll).toBeTruthy();
    await press(clearAll);
    await waitFor(() => {
      expect(document.querySelectorAll('.mds-context-bar-recent-row').length).toBe(0);
    });
    expect(loadRecentSearches('market')).toEqual([]);
  });

  it('وحدة التخزين: لكل شاشة سجلّها، بلا تكرار، وحتى 5 (quality.recent-searches-max)', () => {
    const key = 'movements' as const;
    clearRecentSearches(key);
    pushRecentSearch(key, 'أ');
    pushRecentSearch(key, 'ب');
    pushRecentSearch(key, 'أ'); // تكرار يصعد للأعلى لا يضاعف
    expect(loadRecentSearches(key)).toEqual(['أ', 'ب']);
    for (const w of ['ج', 'د', 'هـ', 'و', 'ز']) pushRecentSearch(key, w);
    expect(loadRecentSearches(key).length).toBe(5);
    expect(loadRecentSearches(key)[0]).toBe('ز');
    removeRecentSearch(key, 'ز');
    expect(loadRecentSearches(key)).not.toContain('ز');
    clearRecentSearches(key);
    expect(loadRecentSearches(key)).toEqual([]);
  });
});
