/**
 * SA7هـ — الزائر في سوق المواصفة الجديدة (مواصفة السوق 0.2 و0.3.4
 * والقرار 40) — محدث بالجولة 4 (4/04-guest): صفحة الزائر الجديدة
 * (بطاقة الدعوة والمربعان والأقسام وأحدث الإعلانات في صف mini)،
 * والشريط فيه الشعار والبحث و«ادخل»، و«السوق» تفتح الصفحة الكاملة
 * (صف السوق وحقل البحث والشبكة)، والحفظ يفتح «ادخل لتحفظه» وبعد
 * الدخول يُحفظ الإعلان نفسه.
 */
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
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
  return render(<App />);
}

async function enterGuest() {
  renderApp();
  await press(screen.getByText('بلا حساب'));
}

/** من جذر الزائر إلى صفحة السوق كاملة (بلاطة «السوق»). */
async function openFullMarket() {
  const tileText = screen.getByText('مواد وخدمات');
  await press(tileText.closest('button')!);
  await waitFor(() => {
    expect(document.querySelector('.sim-next-toolrow')).toBeTruthy();
  });
}

describe('SA7هـ — the visitor market (مواصفة السوق، الجولة 4)', () => {
  test('الأسعار ظاهرة للزائر في صف أحدث الإعلانات، والبحث في الشريط يفتح الصفحة الكاملة', async () => {
    await enterGuest();
    expect(document.querySelector('.sim-guest-hero')).toBeTruthy();
    expect(document.querySelector('.sim-guest-tiles')).toBeTruthy();
    expect(document.querySelectorAll('.mds-card-strip .mds-listing-card').length).toBeGreaterThan(0);
    const first = document.querySelector('.mds-card-strip .mds-listing-card');
    expect(first?.textContent).toBeTruthy();
    // بلا أرقام هواتف في صفحة الزائر (2.1.7 ق1).
    expect(screen.queryByText(/077 771 7753/)).toBeNull();
    // البحث في الشريط يفتح «بحث السوق الموجود»: صفحة السوق كاملة
    // وحقل البحث فيها (القرار 40).
    fireEvent.click(screen.getByRole('button', { name: /ابحث في السوق/ }));
    await waitFor(() => {
      expect(screen.getByPlaceholderText('ابحث في السوق')).toBeTruthy();
    });
  });

  test('no TabBar, no ContextBar and no AskButton before the login — و«ادخل» في الشريط', async () => {
    await enterGuest();
    expect(screen.queryByRole('tablist')).toBeNull();
    expect(document.querySelector('.mds-guest-shell')).toBeTruthy();
    expect(document.querySelector('.mds-guest-shell [role="banner"]')).toBeTruthy();
    expect(document.querySelector('.sim-ask-anchor')).toBeNull();
    // الجولة 4: «ادخل» آخر الشريط بدل خانة Google الصغيرة — وزر
    // «دخول تجريبي» المكرر باقٍ محذوفاً (الدخول من الأفعال المسوّرة).
    expect(document.querySelector('.mds-guest-shell [role="banner"] [data-ds-check="google-slot"]')).toBeNull();
    expect(screen.getByRole('button', { name: 'ادخل' })).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'دخول تجريبي' })).toBeNull();
  });

  test('صف السوق الكاملة: البحث يفلتر الشبكة حياً (القرار 3/بند 111)', async () => {
    await enterGuest();
    await openFullMarket();
    const grid = '.sim-market-grid2 .mds-listing-card';
    const before = document.querySelectorAll(grid).length;
    expect(before).toBeGreaterThan(1);
    const input = screen.getByPlaceholderText('ابحث في السوق');
    fireEvent.change(input, { target: { value: 'كراتين شحن' } });
    await waitFor(() => {
      expect(document.querySelectorAll(grid).length).toBe(1);
    });
  });

  test('صف السوق الكاملة: البحث ثم صف السوق (أفعال البائع §1.3) ثم الأقسام ثم أحدث الإعلانات', async () => {
    await enterGuest();
    await openFullMarket();
    const follows = (a: Element, b: Element) =>
      (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0;
    const cats = screen.getByRole('group', { name: 'الأقسام' });
    const latest = screen.getAllByText('أحدث الإعلانات')[0]!;
    const addTile = screen.getByRole('button', { name: 'أضف إعلاناً' });
    // زر «+» (أضف إعلاناً) للزائر مسوّر: يفتح ورقة الدخول لا المحرر.
    await press(addTile);
    await waitFor(() => {
      expect(screen.getAllByText('سجّل دخولك لتضيف إعلاناً').length).toBeGreaterThan(0);
    });
    // والترتيب: البحث ثم الأقسام ثم أحدث الإعلانات.
    const search = screen.getByPlaceholderText('ابحث في السوق');
    expect(follows(search, cats)).toBe(true);
    expect(follows(cats, latest)).toBe(true);
  });

  test('الإضافة للزائر مسوّرة من الصفحة الكاملة (لا محرراً) — و4/TEXTS: سطر إنشاء الحساب حُذف من الورقة', async () => {
    await enterGuest();
    await openFullMarket();
    // زر «+» يقود ورقة الدخول بعنوان فعله (M-12) لا المحرر.
    await press(screen.getByRole('button', { name: 'أضف إعلاناً' }));
    await waitFor(() => {
      expect(screen.getAllByText('سجّل دخولك لتضيف إعلاناً').length).toBeGreaterThan(0);
    });
    expect(document.querySelector('[data-sim-screen-body="listingEditor"]')).toBeNull();
    // 4/TEXTS (الجولة 4): سطر «ليس لديك حساب؟ أنشئ حسابًا» أسفل
    // ألواح الدخول حُذف.
    expect(screen.queryByText('ليس لديك حساب؟ أنشئ حسابًا')).toBeNull();
  });

  test('الحفظ قبل الدخول يفتح «ادخل لتحفظه» — وبعد الدخول يُحفظ الإعلان نفسه (الجولة 4 البند 3)', async () => {
    await enterGuest();
    const save = [...document.querySelectorAll<HTMLButtonElement>('.mds-card-strip .mds-listing-card-save')]
      .find((b) => b.getAttribute('aria-pressed') === 'false');
    expect(save).toBeTruthy();
    const cardTitle = save!.closest('.mds-listing-card')?.querySelector('.mds-listing-card-title')?.textContent ?? '';
    fireEvent.click(save!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 60));
    });
    await waitFor(() => {
      expect(screen.getAllByText('ادخل لتحفظه').length).toBeGreaterThan(0);
    });
    await press(screen.getByText('تابع'));
    await waitFor(() => {
      expect(screen.queryByText('ادخل لتحفظه')).toBeNull();
    });
    const savedCard = [...document.querySelectorAll('.mds-card-strip .mds-listing-card')]
      .find((c) => c.querySelector('.mds-listing-card-title')?.textContent === cardTitle);
    expect(savedCard?.querySelector('.mds-listing-card-save')?.getAttribute('aria-pressed')).toBe('true');
    expect(screen.queryByRole('button', { name: 'دخول تجريبي' })).toBeNull();
  });
});
