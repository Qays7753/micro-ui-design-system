/**
 * admin-day.test.tsx — S-مراجع (خطة 1.5): رحلات الإدارة الكبرى —
 * A-08→A-09 (الحجز لدى الإدارة وورقة إغلاقه)، وA-11→A-06/A-16 (الإشارات
 * والسجل والتنبيه)، وA-15 (المشروع من البحث وإيقاف حجز التوصيل).
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { App } from '../../App';
import { SimProvider } from '../../state/store';

afterEach(cleanup);
beforeEach(() => window.localStorage.clear());

async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1 });
  fireEvent.pointerUp(target, { pointerId: 1 });
  await act(async () => {
    await new Promise((r) => setTimeout(r, 80));
  });
}

async function enterAdmin() {
  render(
    <SimProvider>
      <App />
    </SimProvider>,
  );
  await press(screen.getByText('مراجعة المنصة'));
  const tab = screen.getAllByRole('tab').find((b) => b.textContent?.includes('التوصيل'))!;
  await press(tab);
}

describe('جولة الإدارة — S-مراجع (خطة 1.5)', () => {
  test('A-08→A-09: الحجز لدى الإدارة يُغلق بورقته بترتيبها وقراره يصل الطرفين', async () => {
    await enterAdmin();
    // A-01: صف «حجوزات لدى الإدارة» (بذرة B-20815 withAdmin) يفتح A-08 مفلترة.
    await press(screen.getByText('حجوزات لدى الإدارة'));
    expect(screen.getByText(/لدى الإدارة/)).toBeTruthy();
    const row = screen.getByText(
      (_, el) => el?.classList.contains('mds-object-row') === true && !!el.textContent?.includes('بانتظار الإدارة'),
    );
    await press(row);
    // A-09: «الحجز {N}» وما حدث والسجل والطرفين والمبالغ و«أغلق».
    expect(screen.getByText(/الحجز 20815/)).toBeTruthy();
    expect(screen.getByText('السجل')).toBeTruthy();
    expect(screen.getByText('الطرفان')).toBeTruthy();
    expect(screen.getByText('المبالغ')).toBeTruthy();
    await press(screen.getByText('أغلق'));
    // ورقة الإغلاق بترتيب ر-أ3: النتيجة ثم الاحتساب ثم الملاحظة الإلزامية.
    const outcome = screen.getAllByRole('radio', { name: /مكتمل/ })[0]!;
    fireEvent.click(outcome);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 60));
    });
    fireEvent.click(screen.getAllByRole('radio', { name: 'السائق' })[0]!);
    fireEvent.change(screen.getByLabelText('ملاحظة للطرفين'), { target: { value: 'تحقق الإدارة من التسليم وأغلقت الحجز.' } });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 60));
    });
    const closeBtn = screen.getAllByRole('button', { name: 'أغلق الحجز' }).at(-1)!;
    await press(closeBtn);
    // عاد إلى A-08 والحجز خرج من الطابور (بلا withAdmin بعدها).
    expect(document.querySelector('[data-sim-screen-body="adminHoldings"]')).toBeTruthy();
  });

  test('A-11→A-06/A-16: الإشارات تفتح السجل، والتنبيه يصل، والتجاهل يخرج الطرف', async () => {
    await enterAdmin();
    await press(screen.getByText('الإشارات المتكررة'));
    // سائق (سائد: 3 إشارات مقابل 11 حجزاً) ومشروع (حلويات الريف).
    expect(screen.getByText(/3 إشارة خلال 30 يوماً · 11 حجزاً/)).toBeTruthy();
    expect(screen.getByText(/حلويات بيت الريف/)).toBeTruthy();
    await press(screen.getAllByText(/سائد الحوراني/)[0]!);
    // A-06: سجل السائق بأفعاله (ر-أ5).
    expect(screen.getByText(/السائق 1055/)).toBeTruthy();
    // A-16: نبّه بورقته ومعاينته.
    await press(screen.getByText('نبّه'));
    fireEvent.change(screen.getByLabelText('نص التنبيه'), { target: { value: 'راجع مواعيد تسليمك في الأيام الأخيرة.' } });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 60));
    });
    expect(screen.getByText(/يصل كإشعار/)).toBeTruthy();
    await press(screen.getAllByRole('button', { name: 'أرسل التنبيه' })[0]!);
    // «تجاهل إشاراته» يخرجه من طابور A-11.
    await press(screen.getByText('تجاهل إشاراته'));
    const back = screen.getByRole('button', { name: /رجوع/ });
    await press(back);
    await press(screen.getByRole('button', { name: /رجوع/ }));
    await press(screen.getByText('الإشارات المتكررة'));
    expect(screen.queryByText(/سائد الحوراني/)).toBeNull();
    expect(screen.getByText(/حلويات بيت الريف/)).toBeTruthy();
  });

  test('A-15: المشروع من البحث — معلوماته وحجوزاته وإيقاف حجز التوصيل بفحصه', async () => {
    await enterAdmin();
    // البحث باسم المشروع يفتح A-15 (ر-أ10) — من مربع الشريط (K1.3،
    // L8/القرار 27): لا SearchField في المحتوى؛ الضغط على المربع يفتح
    // البحث في الصفحة نفسها، والنتائج الحية تحت الشريط، وفتح نتيجة
    // المشروع يفتح شاشته.
    const box = document.querySelector('.mds-context-bar-box') as HTMLButtonElement;
    expect(box.getAttribute('aria-label')).toBe('التوصيل — المهام والبحث');
    await press(box);
    const search = screen.getByPlaceholderText('ابحث في التوصيل — المهام والبحث');
    fireEvent.change(search, { target: { value: 'حلويات' } });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 400));
    });
    const projectRow = [...document.querySelectorAll('.mds-context-bar-panel .mds-object-row')].find(
      (r) => !r.textContent!.includes('الحجز') && r.textContent!.includes('حلويات بيت الريف'),
    );
    expect(projectRow).toBeTruthy();
    await press(projectRow!);
    // A-15: الرأس والحالة وتبويباته الثلاثة.
    expect(screen.getByText(/حلويات بيت الريف/)).toBeTruthy();
    expect(screen.getByText('يعمل')).toBeTruthy();
    expect(screen.getByText(/الحجوزات \(/)).toBeTruthy();
    expect(screen.getByText(/الإشارات \(/)).toBeTruthy();
    expect(screen.getByText(/السجل \(/)).toBeTruthy();
    // «أوقف حجز التوصيل»: صفحة الفحص ثم السبب ثم التأكيد.
    await press(screen.getByText('أوقف حجز التوصيل'));
    expect(screen.getByText('افحص قبل التأكيد')).toBeTruthy();
    fireEvent.change(screen.getByLabelText('السبب'), { target: { value: 'إشارات متكررة من عملائه.' } });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 60));
    });
    const stopButtons = screen.getAllByRole('button', { name: 'أوقف حجز التوصيل' });
    await press(stopButtons[stopButtons.length - 1]!);
    const confirmBtn = screen.getAllByRole('button', { name: 'أوقف حجز التوصيل' }).at(-1)!;
    await press(confirmBtn);
    // الحالة انقلبت موقوفة وزر الإعادة ظهر.
    expect(screen.getByText('موقوف عن الحجز')).toBeTruthy();
    expect(screen.getByText('أعد حجز التوصيل')).toBeTruthy();
  });
});
