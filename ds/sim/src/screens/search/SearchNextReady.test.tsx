/**
 * SearchNextReady.test.tsx — البحث الجديد والمفتاح مفتوح (vi.mock ساكن
 * — نمط البيت): مربع اسم الصفحة يكبر ويصير بحثاً (micro-r4/2-search
 * §0–§8): فتح وإلغاء، والنتائج بمجموعاتها، وبلا نتائج، وبعد البحث
 * شارة الكلمة، و«إلغاء» يبقيها ويرجع الصفحة، والبحث داخل صفحته وحدها.
 * على main لا شيء من هذا يصل (SearchNext.test.tsx يثبت اللا-مدخل).
 */
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { App } from '../../App';
import { SimProvider } from '../../state/store';
import type * as FeatureFlags from '../../state/featureFlags';

vi.mock('../../state/featureFlags', async (importOriginal) => {
  const orig = await importOriginal<typeof FeatureFlags>();
  /* السوق يحتاج مفتاحيه معاً: جولة السوق الجديدة التي رُبط فيها البحث. */
  return { ...orig, SEARCH_NEXT_READY: true, MARKET_NEXT_READY: true };
});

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
  // انتقال الشاشة أطول من نقرة التبويب — المربع يُنتظر لا يُفترض
  await screen.findByRole('button', { name: /اضغط للبحث/ });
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

/** مربع اسم الصفحة — زر الفتح داخل h1 باسم «اضغط للبحث». */
function searchBox(): HTMLElement {
  const btn = screen.getAllByRole('button').find((b) => (b.getAttribute('aria-label') ?? '').includes('اضغط للبحث'));
  if (!btn) throw new Error('مربع البحث غير موجود');
  return btn;
}

describe('SearchNext والمفتاح مفتوح', () => {
  test('الطلبات: المربع اسم الصفحة، والفتح يظهر «ابحث في الطلبات»، والكتابة تجد بمجموعتها، والإلغاء يغلق', async () => {
    await ownerTab('الطلبات');
    // المربع يحمل اسم الصفحة (§0) والقارئ يسمعه (§9)
    expect(screen.getAllByText('الطلبات').length).toBeGreaterThanOrEqual(1);
    expect(searchBox().getAttribute('aria-expanded')).toBe('false');
    await press(searchBox());
    // الحقل مأخوذ التركيز باسم «ابحث في الطلبات» (§9)
    expect(document.activeElement?.getAttribute('aria-label')).toBe('ابحث في الطلبات');
    // الكتابة: بعد المهلة تظهر النتائج بمجموعتها (طلبات) والجزء عريض
    const input = document.activeElement as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'عصارية' } });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 400));
    });
    await waitFor(() => expect(screen.getByText('طلبات', { selector: '.sim-searchnext-group__title' })).toBeTruthy());
    expect(screen.getAllByText(/عصارية|عصاريات/).length).toBeGreaterThanOrEqual(1);
    // الإلغاء يغلق ويرجع اسم الصفحة
    await press(screen.getByRole('button', { name: 'إلغاء' }));
    expect(searchBox().getAttribute('aria-expanded')).toBe('false');
  });

  test('الطلبات: بلا نتائج — «لا يوجد …» وجملة «هذا البحث في هذه الصفحة فقط»', async () => {
    await ownerTab('الطلبات');
    await press(searchBox());
    const input = document.activeElement as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'زربرشن' } });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 400));
    });
    expect(screen.getByText('لا يوجد «زربرشن» في الطلبات')).toBeTruthy();
    expect(screen.getByText('هذا البحث في هذه الصفحة فقط. جرّب كلمة أقصر.')).toBeTruthy();
  });

  test('الطلبات: «بحث» يعتمد الكلمة — شارة تحت الشريط بعدد، والمسح يعيد الصفحة كاملة، و«إلغاء» يبقيها (§7)', async () => {
    await ownerTab('الطلبات');
    await press(searchBox());
    const input = document.activeElement as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'عصارية' } });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 400));
    });
    fireEvent.keyDown(input, { key: 'Enter' });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 100));
    });
    // §7: المربع رجع اسم الصفحة، والكلمة نزلت تحته بشارة مع العدد
    expect(searchBox().getAttribute('aria-expanded')).toBe('false');
    const chip = document.querySelector('.sim-searchnext-applied__chip');
    expect(chip).not.toBeNull();
    expect(chip!.textContent).toContain('عصارية');
    expect(document.querySelector('.sim-searchnext-applied__count')?.textContent).toMatch(/طلب|طلبان|\d+ طلبات/);
    // «إلغاء» بعد البحث يبقي الكلمة المعتمدة (§7) — الفتح بعد لحظة
    // مستخدم حقيقية (الواقي في المضيف يتجاهل صدى مفتاح الإرسال نفسه)
    await act(async () => {
      await new Promise((r) => setTimeout(r, 260));
    });
    await press(searchBox());
    await press(screen.getByRole('button', { name: 'إلغاء' }));
    expect(document.querySelector('.sim-searchnext-applied__chip')).not.toBeNull();
    // الضغط على الشارة في أي مكان منها يمسح ويعيد الصفحة كاملة
    await fireEvent.click(document.querySelector('.sim-searchnext-applied__chip')!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 80));
    });
    expect(document.querySelector('.sim-searchnext-applied__chip')).toBeNull();
  });

  test('التوصيل: البحث داخل صفحته — كلمة موجودة في السوق وحدها لا تجد شيئاً هنا (§0)', async () => {
    await ownerTab('التوصيل');
    await press(searchBox());
    const input = document.activeElement as HTMLInputElement;
    // «قماش ساتان» موجود في السوق وحده — لا نتيجة في التوصيل
    fireEvent.change(input, { target: { value: 'ساتان' } });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 400));
    });
    expect(screen.getByText('لا يوجد «ساتان» في التوصيل')).toBeTruthy();
    // وكلمة سائقة موجودة في بيانات التوصيل تجد (المطابقة بتطبيع micro-r4)
    fireEvent.change(input, { target: { value: 'عمر الزعبي' } });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 400));
    });
    expect(screen.getByText('توصيلات', { selector: '.sim-searchnext-group__title' })).toBeTruthy();
    expect(screen.getAllByText('عمر الزعبي').length).toBeGreaterThanOrEqual(1);
  });

  test('المالية ومشروعي الآن: المربع اسم الصفحة في كل منهما، والنتائج في نطاقها', async () => {
    await ownerTab('المالية');
    expect(searchBox().getAttribute('aria-label')).toContain('المالية');
    await press(searchBox());
    const input = document.activeElement as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'الكاش' } });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 400));
    });
    expect(screen.getAllByText(/الكاش/).length).toBeGreaterThanOrEqual(1);
    await press(screen.getByRole('button', { name: 'إلغاء' }));
    cleanup();
    window.localStorage.clear();
    await ownerTab('مشروعي الآن');
    expect(searchBox().getAttribute('aria-label')).toContain('مشروعي الآن');
    await press(searchBox());
    const input2 = document.activeElement as HTMLInputElement;
    // مشروعي الآن يبحث في ظاهرها وحده (§0): ما ليس فيها لا يُوجد
    fireEvent.change(input2, { target: { value: 'زربرشن' } });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 400));
    });
    expect(screen.getByText('لا يوجد «زربرشن» في مشروعي الآن')).toBeTruthy();
  });

  test('السوق (مفتاحاه معاً): الأقسام دائماً في الفارغ، والنتائج مجموعات قسم وإعلانات، والزائره تحته', async () => {
    await ownerTab('السوق');
    await press(searchBox());
    // §6: السوق دائماً — الأقسام في شاشة البحث الفارغة
    expect(document.querySelector('.sim-searchnext-cats')).not.toBeNull();
    const input = document.activeElement as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'كراتين' } });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 400));
    });
    expect(screen.getByText('إعلانات', { selector: '.sim-searchnext-group__title' })).toBeTruthy();
    expect(screen.getAllByText(/كراتين/).length).toBeGreaterThanOrEqual(1);
    await press(screen.getByRole('button', { name: 'إلغاء' }));
    // الزائر: حقه تحت الشريط يصعد (§8) — placement=below
    cleanup();
    window.localStorage.clear();
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('بلا حساب'));
    const guestBox = screen.getAllByRole('button').find((b) => (b.getAttribute('aria-label') ?? '').includes('اضغط للبحث'));
    expect(guestBox).toBeTruthy();
    expect(guestBox!.closest('.mds-page-search')?.classList.contains('mds-page-search--below')).toBe(true);
  });

  test('عيوب المنسق 2+3: نتائج التوصيل غرضها أولاً والسائق والرقم ثانياً، و«خالد» في المالية يجد حركاته ودينه بمبالغها', async () => {
    await ownerTab('التوصيل');
    await press(searchBox());
    const input = document.activeElement as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'عصاريات' } });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 400));
    });
    // القرار 83: الغرض أولاً — لا «20931 / عمر الزعبي» أرقاماً وحدها
    const rows = [...document.querySelectorAll('.sim-searchnext-group .mds-object-row')];
    expect(rows.length).toBeGreaterThan(0);
    for (const r of rows) {
      const label = r.querySelector('.mds-object-row-label, b, [class*="label"]')?.textContent ?? r.textContent ?? '';
      expect(label.trim().length).toBeGreaterThan(0);
      expect(label).not.toMatch(/^\d+$/);
    }
    expect(document.querySelector('.sim-searchnext-group .mds-object-row')?.textContent ?? '').toMatch(/حجز/);
    // المالية: «خالد» يجد حركاته (دينار/بيع/تحصيل) ودينه بمبلغه لا بتكرار «لك وعليك»
    cleanup();
    window.localStorage.clear();
    await ownerTab('المالية');
    await press(searchBox());
    const input2 = document.activeElement as HTMLInputElement;
    fireEvent.change(input2, { target: { value: 'خالد' } });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 400));
    });
    const text = document.querySelector('.mds-page-search-results')?.textContent ?? '';
    expect(text).toContain('حركات');
    expect(text).toContain('لك وعليك');
    // سطره الثاني مبلغ (لك X د) لا تكرار للمجموعة
    expect(text).toMatch(/لك [\d.]+/);
    const groupTitles = [...document.querySelectorAll('.sim-searchnext-group__title')].map((e) => e.textContent);
    expect(groupTitles).toContain('حركات');
  });
});

