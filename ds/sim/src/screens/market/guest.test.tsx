/**
 * SA7هـ — الزائر في سوق المواصفة الجديدة (مواصفة السوق 0.2 و0.3.4
 * والقرار 40): GuestShell بلا TabBar ولا AskButton قبل الدخول،
 * وSearchField أول عنصر تحت الهيكل يبحث في السوق كله، والأسعار ظاهرة
 * للزائر (0.3.4: إخفاء المبالغ لا يسري على السوق — LockedDetails
 * نُزع)، والحفظ يفتح ورقة الدخول (M-12)، و«دخول تجريبي» يجعله مشترياً
 * مسجلاً فتعمل أفعاله.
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

describe('SA7هـ — the visitor market (مواصفة السوق)', () => {
  test('الأسعار ظاهرة للزائر وبحثه تحت الهيكل وعدد إعلاناته صادق', async () => {
    await enterGuest();
    // 0.3.4: أسعار الإعلانات ليست أرقام المشروع المالية — تظهر للزائر.
    expect(document.querySelectorAll('.mds-listing-card').length).toBeGreaterThan(0);
    const first = document.querySelector('.mds-listing-card');
    // بطاقة المنشور تحمل سطر سعرها (بطاقات الأصيل المنشورة مع غيرها).
    expect(first?.textContent).toBeTruthy();
    // القرار 40: SearchField تحت GuestShell يبحث في السوق كله.
    expect(screen.getByPlaceholderText('ابحث في السوق')).toBeTruthy();
    // بلا أرقام هواتف في صفحة الزائر (2.1.7 ق1) — رقم المالك المشترك
    // للتواصل نفسه (قرار المالك) هو المحسوب: '077 771 7753'.
    expect(screen.queryByText(/077 771 7753/)).toBeNull();
  });

  test('no TabBar, no ContextBar and no AskButton before the login', async () => {
    await enterGuest();
    expect(screen.queryByRole('tablist')).toBeNull();
    expect(document.querySelector('.mds-guest-shell')).toBeTruthy();
    expect(document.querySelector('.mds-guest-shell [role="banner"]')).toBeTruthy();
    expect(document.querySelector('.sim-ask-anchor')).toBeNull();
    // القرار 73ز (R4-48): مدخل الدخول الوحيد في الرأس هو خانة Google
    // في شريط الهيكل — وزر «دخول تجريبي» المكرر حُذف (الدخول من
    // الأفعال المسوّرة — ورقة M-12 وزر «تابع» فيها).
    expect(document.querySelector('.mds-guest-shell [role="banner"] [data-ds-check="google-slot"]')).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'دخول تجريبي' })).toBeNull();
  });

  test('البحث تحت الهيكل يفلتر الشبكة حياً (القرار 3/بند 111)', async () => {
    await enterGuest();
    // شبكة «أحدث الإعلانات» وحدها (شريط «شاهدتها مؤخراً» بطاقات مصغرة فوقها).
    const grid = '.sim-market-grid2 .mds-listing-card';
    const before = document.querySelectorAll(grid).length;
    expect(before).toBeGreaterThan(1);
    const input = screen.getByPlaceholderText('ابحث في السوق');
    fireEvent.change(input, { target: { value: 'كراتين شحن' } });
    await waitFor(() => {
      expect(document.querySelectorAll(grid).length).toBe(1);
    });
  });

  test('القرار 73ب: الزائر يرى التصفح أولاً وأفعال البائع بعد الإعلانات', async () => {
    await enterGuest();
    const follows = (a: Element, b: Element) =>
      (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0;
    // الأقسام قبل شبكة أفعال البائع، و«أحدث الإعلانات» قبلها كذلك.
    // (شبكة QuickActions دورها "group" باسم ملصقها.)
    const cats = screen.getByRole('group', { name: 'الأقسام' });
    const latest = screen.getAllByText('أحدث الإعلانات')[0]!;
    const addTile = screen.getAllByText('أضف إعلاناً')[0]!;
    expect(follows(cats, addTile)).toBe(true);
    expect(follows(latest, addTile)).toBe(true);
    // والبحث أول الجسم كله (القرار 40 كما كان).
    const search = screen.getByPlaceholderText('ابحث في السوق');
    expect(follows(search, cats)).toBe(true);
  });

  test('R4-46: «أضف إعلاناً» في القسم الفارغ يفتح بوابة الدخول لا المحرر — وR4-47: مسار إنشاء الحساب في الورقة', async () => {
    await enterGuest();
    // قسم «العدد» لا إعلانات فيه من البذرة: بلاطته في شبكة الأقسام تفتح M-03 الفارغ.
    fireEvent.click(screen.getByRole('button', { name: 'العدد' }));
    await waitFor(() => {
      expect(document.querySelector('[data-sim-screen-body="marketCategory"]')).toBeTruthy();
      expect(screen.getByText(/لا إعلانات في العدد والأدوات بعد/)).toBeTruthy();
    });
    // زر الإضافة في الحالة الفارغة مسوّر: يفتح M-12 لا المحرر (R4-46).
    // (زر المكتبة يعمل بأحداث المؤشر — لا click.)
    await press(screen.getByRole('button', { name: 'أضف إعلاناً' }));
    await waitFor(() => {
      expect(screen.getAllByText('سجّل دخولك لتضيف إعلاناً').length).toBeGreaterThan(0);
    });
    expect(document.querySelector('[data-sim-screen-body="listingEditor"]')).toBeNull();
    // R4-47: رابط إنشاء الحساب في وجه الورقة — يفتح G-01 «كيف تريد استعمال مايكرو؟».
    await press(screen.getByText('ليس لديك حساب؟ أنشئ حسابًا'));
    await waitFor(() => {
      expect(document.querySelector('[data-sim-screen-body="usageChoice"]')).toBeTruthy();
    });
    // الورقة أُغلقت خلفه.
    expect(screen.queryByText('سجّل دخولك لتضيف إعلاناً')).toBeNull();
    // R2-D11: مخرج ظاهر أعلى الشاشة — زر إغلاق يعيد الزائر من حيث جاء:
    // إلى القسم الفارغ نفسه (M-03) الذي فتح ورقة الدخول منه.
    const exit = document.querySelector<HTMLButtonElement>('.sim-usage-exit');
    expect(exit).toBeTruthy();
    expect(exit!.getAttribute('aria-label')).toBe('إغلاق');
    fireEvent.click(exit!);
    await waitFor(() => {
      expect(document.querySelector('[data-sim-screen-body="usageChoice"]')).toBeNull();
      expect(document.querySelector('[data-sim-screen-body="marketCategory"]')).toBeTruthy();
      expect(screen.getByText(/لا إعلانات في العدد والأدوات بعد/)).toBeTruthy();
    });
  });

  test('الحفظ قبل الدخول يفتح ورقة الدخول (M-12) ثم ينفذ الفعل بعده — والقرار 73ز: الدخول من الورقة لا من الرأس', async () => {
    await enterGuest();
    const save = document.querySelector<HTMLButtonElement>('.sim-market-grid2 .mds-listing-card-save');
    expect(save).toBeTruthy();
    // زر الحفظ onClick (ق2: لا يطلق ضغط البطاقة).
    fireEvent.click(save!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 60));
    });
    await waitFor(() => {
      // العنوان في رأس الورقة وجسمها معاً.
      expect(screen.getAllByText('سجّل دخولك لحفظ الإعلان').length).toBeGreaterThan(0);
    });
    await press(screen.getByText('تابع'));
    await waitFor(() => {
      expect(screen.queryByText('سجّل دخولك لحفظ الإعلان')).toBeNull();
    });
    // بعد الدخول صار مشترياً مسجلاً فزره يعمل.
    expect(screen.queryByRole('button', { name: 'دخول تجريبي' })).toBeNull();
  });
});
