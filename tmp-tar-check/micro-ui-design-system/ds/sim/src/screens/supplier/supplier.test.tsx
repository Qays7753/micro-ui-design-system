/**
 * SA7ج — شاشات المورد في مواصفة السوق (S-01 إعلاناتي والقرار 50):
 * ثلاثة تبويبات لTabBar المورد، وإعلاناتي بشاشتها الجديدة: صفّا بيانات
 * المورد والتوثيق، و«آخر 30 يوماً»، والتبويبات الخمسة بأعدادها،
 * وصفوف OrderRow بشاراتها التسع وأزرارها السريعة، وActionBar
 * «أضف إعلاناً» يفتح محرر S-05 (الخطوة الأولى)، و«السوق» جسم M-01
 * المشترك بلا بحث للمورد (21.1).
 */
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, test } from 'vitest';
import { App } from '../../App';
import { SimProvider } from '../../state/store';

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
  return render(
    <SimProvider>
      <App />
    </SimProvider>,
  );
}

async function enterSupplier() {
  renderApp();
  await press(screen.getByText('مخبز الأصيل للجملة'));
}

describe('SA7ج — المورد في مواصفة السوق (S-01)', () => {
  test('إعلاناتي: التبويبات الخمسة بأعدادها وصفوفه بشاراتها وأزرارها السريعة (قرار 11)', async () => {
    await enterSupplier();
    const tabs = screen.getAllByRole('tab');
    expect(tabs.map((b) => b.textContent?.replace(/[0-9]/g, ''))).toEqual(['السوق', 'إعلاناتي', 'المحفوظة']);
    // القرار 50: شارة «إعلاناتي» بعدد إعلانات السوق نفسها (aseel — 12)،
    // لا الإعلانات القديمة ما قبل السوق (كانت 5).
    expect(tabs[1]!.textContent).toContain('12');
    await press(screen.getByRole('tab', { name: /إعلاناتي/ }));
    // §5: المجموعات الثابتة بترتيبها — لا رقائق ولا تبويبات (ف20)،
    // و«أضف إعلاناً» أيقونة في الشريط العلوي.
    const titles = [...document.querySelectorAll('.sim-market-group__title')].map((t) => t.textContent ?? '');
    expect(titles).toEqual(['تحتاج إجراء (4)', 'قيد المراجعة (1)', 'منشورة (4)', 'موقوفة (2)', 'مسودات (1)']);
    expect(screen.getByRole('button', { name: 'أضف إعلاناً' }).closest('.mds-context-bar')).toBeTruthy();
    // صفّا المورد والتوثيق (§5: في أسفل الصفحة تحت «حسابك كمورد»).
    expect(screen.getByText('حسابك كمورد')).toBeTruthy();
    expect(screen.getByText('بيانات المورد')).toBeTruthy();
    expect(screen.getByText('التوثيق')).toBeTruthy();
    // أزرار «تحتاج إجراء» السريعة (أكّد التوفر، وعدّل وأعد الإرسال —
    // والبقية في «⋯» قرار 11) وسبب الإدارة في سطر السبب بلا «السبب:».
    expect(screen.getAllByText('أكّد التوفر').length).toBeGreaterThan(0);
    expect(screen.getAllByText('عدّل وأعد الإرسال').length).toBeGreaterThan(0);
    expect(screen.getAllByText(/غير واضحة/).length).toBeGreaterThan(0);
    // §5: صفوف المنشورة بلا زر — الضغط على الصف يفتح الإعلان — ومعها
    // «تعديل قيد المراجعة» الشارة الثانية (3.1 — 20941).
    const publishedGroup = [...document.querySelectorAll('.sim-market-group')].find(
      (g) => (g.querySelector('.sim-market-group__title')?.textContent ?? '').includes('منشورة'),
    ) as HTMLElement;
    expect(publishedGroup).toBeTruthy();
    expect(publishedGroup.querySelectorAll('.mds-order-row-action').length).toBe(0);
    expect(screen.getAllByText('تعديل قيد المراجعة').length).toBeGreaterThan(0);
  });

  test('«أضف إعلاناً» يفتح محرر S-05 بثلاث خطوات (القرار 10)، والصور أولاً', async () => {
    await enterSupplier();
    await press(screen.getByRole('tab', { name: /إعلاناتي/ }));
    await press(screen.getByRole('button', { name: 'أضف إعلاناً' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 80));
    });
    // المحرر الثلاثي: الخطوة 1 «الإعلان» و«التالي» و«احفظ كمسودة».
    expect(screen.getByText('الخطوة 1 من 3')).toBeTruthy();
    expect(screen.getByText('الإعلان')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'التالي' })).toBeTruthy();
    expect(screen.getByText('احفظ كمسودة')).toBeTruthy();
    // رافع الصور الحقيقي وأداة المحاكاة.
    expect(document.querySelectorAll('.mds-photo-uploader').length).toBe(1);
    expect(document.querySelector('[data-sim-later]')).toBeNull();
    // «التالي» بلا صور ولا عنوان ولا قسم ولا وصف: أخطاء الحلول (23.17).
    await press(screen.getByRole('button', { name: 'التالي' }));
    await waitFor(() => {
      expect(screen.getAllByText('أضف صورة واحدة على الأقل.').length).toBeGreaterThan(0);
    });
    expect(screen.getAllByText('اكتب عنواناً من 8 أحرف على الأقل.').length).toBeGreaterThan(0);
    expect(screen.getAllByText('اختر القسم.').length).toBeGreaterThan(0);
    expect(screen.getAllByText('اكتب وصفاً من 20 حرفاً على الأقل.').length).toBeGreaterThan(0);
  });

  test('«السوق» tab (قرار 50): جسم M-01 المشترك بلا بحث للمورد (21.1)', async () => {
    await enterSupplier();
    // قرار 50: أفتح على «السوق» — جسم M-01 (بلا مبدّل).
    expect(document.querySelectorAll('.sim-market-grid2 .mds-listing-card').length).toBeGreaterThan(5);
    // 21.1 عمود المورد: لا بحث في سوق المورد — لا SearchField في
    // المحتوى (بحثه في «إعلاناتي» وحدها من مربع الشريط).
    expect(document.querySelector('.mds-search-field')).toBeNull();
    expect(document.querySelector('.mds-context-bar-box')).toBeNull();
    await press(screen.getByRole('tab', { name: /إعلاناتي/ }));
    // §5: المجموعات بلا رقائق — «تحتاج إجراء» أولاً بحالاتها الأربع.
    const titles = [...document.querySelectorAll('.sim-market-group__title')].map((t) => t.textContent ?? '');
    expect(titles[0]).toContain('تحتاج إجراء');
  });

  test('القرار 56: رأس لوحة المورد اسم عمله لا مشروع المالك (115/K4 — مربع الحساب حُذف من الشريط)', async () => {
    await enterSupplier();
    await press(screen.getByRole('button', { name: 'القائمة' }));
    const head = await waitFor(() => {
      const el = document.getElementById('sim-account-panel-title');
      if (!el) throw new Error('panel head not mounted yet');
      return el;
    });
    expect(head.textContent).toBe('مخبز الأصيل للجملة');
    expect(screen.getByText('كمورد')).toBeTruthy();
    expect(document.querySelector('.sim-account-role')?.textContent).toBe('مورد');
    // القرار 50: «ابدأ مشروعاً في مايكرو» بالعربية — والخطة 1.7: لا
    // «إعدادات المشروع» للمورد بلا مشروع (كانت تعرض باسم مشروع المالك).
    expect(screen.getByText('ابدأ مشروعاً في مايكرو')).toBeTruthy();
    expect(screen.queryByText('إعدادات المشروع')).toBeNull();
  });
});
