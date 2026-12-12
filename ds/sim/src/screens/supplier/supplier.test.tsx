/**
 * SA7ج — the supplier's screens (§5.1 المورد): the SegmentedControl
 * «إعلاناتي» / «السوق» (القرار 32), his own listings as REAL ObjectRows
 * with the ListingStatusBadge's place, the ListingEditor form sheet's real
 * fields opened from the ActionBar «أضف إعلاناً» (القرار 31), and the
 * market part reusing the shared body.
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

/** Renders and enters the supplier role → «إعلاناتي». */
async function enterSupplier() {
  renderApp();
  await press(screen.getByText('مخبز الأصيل للجملة'));
}

describe('SA7ج — the supplier screens (§5.1)', () => {
  test('إعلاناتي: his five listings as real rows with their badge words, and the ActionBar «أضف إعلاناً» (القراران 31 و32)', async () => {
    await enterSupplier();
    // القرار 32: «عروضي» ← «إعلاناتي» في كل مواضعها.
    expect(screen.getAllByText('إعلاناتي').length).toBeGreaterThanOrEqual(2); // header + segment
    // القرار 31: فعل الإنشاء في ActionBar أسفل الشاشة (P6.2) لا في الترويسة.
    expect(screen.queryByRole('button', { name: 'عرض جديد' })).toBeNull();
    expect(screen.getByRole('button', { name: 'أضف إعلاناً' })).toBeTruthy();
    // ع1–ع5: his own listings only (not ع6–ع8 of other suppliers).
    expect(screen.getByText('طحين أبيض فاخر 50 كغ')).toBeTruthy();
    expect(screen.getByText('معمول تمر فاخر — علبة 24')).toBeTruthy();
    expect(screen.getAllByRole('button').filter((b) => /خبز صاج/.test(b.textContent ?? '')).length).toBe(1);
    // المرحلة 3: الشارة ListingStatusBadge الحقيقية في كل صف بكلمات
    //  قاموس المكتبة، والسبب الإلزامي مع المرفوض.
    expect(document.querySelectorAll('.mds-listing-status').length).toBe(5);
    expect(screen.getAllByText(/قيد المراجعة/).length).toBeGreaterThanOrEqual(2);
    expect(screen.getAllByText(/مرفوض/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('الصور غير واضحة')).toBeTruthy();
    // No TabBar for the supplier.
    expect(screen.queryByRole('tablist')).toBeNull();
  });

  test('«أضف إعلاناً» (ActionBar) opens the REAL ListingEditor with the real PhotoUploader inside', async () => {
    await enterSupplier();
    await press(screen.getByRole('button', { name: 'أضف إعلاناً' }));
    // المحرر الحقيقي (م1 §5.6): حقوله ومفاتيحه.
    expect(screen.getByText('اسم العرض')).toBeTruthy();
    expect(screen.getByText('العبوة')).toBeTruthy();
    expect(screen.getByText('متوفر')).toBeTruthy();
    expect(screen.getByText('أرسل للمراجعة')).toBeTruthy();
    // الرافع الحقيقي داخل المحرر: بلاطة الإضافة (بلا علامات).
    expect(document.querySelectorAll('.mds-photo-uploader').length).toBe(1);
    expect(screen.getByText('أضف صورة')).toBeTruthy();
    expect(document.querySelector('[data-sim-later]')).toBeNull();
    // بلا صورة: المحرر يصادق اسمه وعبوته وسعره أولًا (معطّل بلاها)، وبعد
    // امتلائها يصل الإرسال إلى بوابة الصور — خطأ الرافع نفسه (ق2).
    fireEvent.change(screen.getByLabelText(/اسم العرض/) as HTMLInputElement, { target: { value: 'طحين أسمر' } });
    fireEvent.change(screen.getByLabelText(/العبوة/) as HTMLInputElement, { target: { value: 'كيس' } });
    fireEvent.change(screen.getByLabelText(/السعر للعبوة/) as HTMLInputElement, { target: { value: '2' } });
    await press(screen.getByText('أرسل للمراجعة'));
    expect(screen.getByText('أضف صورة واحدة على الأقل.')).toBeTruthy();
  });

  test('«السوق» segment: the shared market body with the supplier segments', async () => {
    await enterSupplier();
    await press(screen.getByText('السوق'));
    // The 5 visible listings of the shared market.
    expect(document.querySelectorAll('.mds-listing-card').length).toBe(5);
    expect(screen.getByPlaceholderText('ابحث في السوق')).toBeTruthy();
    // The segments stay for the way back to إعلاناتي.
    await press(screen.getAllByText('إعلاناتي').find((b) => b.closest('button'))!);
    expect(screen.getByText('معمول تمر فاخر — علبة 24')).toBeTruthy();
  });

  test('القرار 56: مربع حساب المورد اسم عمله لا مشروع المالك، ورأس اللوحة كذلك', async () => {
    await enterSupplier();
    // مربع الحساب في الشريط الفرعي: «مخبز الأصيل للجملة · مورد» — لا «ورشة
    // الياسمين» (مشروع المالك الذي تتركه الحالة عليه).
    const box = document.querySelector('.mds-project-switcher') as HTMLElement | null;
    expect(box).not.toBeNull();
    expect(box!.textContent).toContain('مخبز الأصيل للجملة');
    expect(box!.textContent).toContain('مورد');
    expect(box!.textContent).not.toContain('ورشة الياسمين');
    // وفتحه يعرض رأس اللوحة نفسه: الاسم عملُه (h2 بمعرّف العنوان) والواجهة
    // «كمورد» لا اسم مشروع المالك.
    await press(box!);
    const head = await waitFor(() => {
      const el = document.getElementById('sim-account-panel-title');
      if (!el) throw new Error('panel head not mounted yet');
      return el;
    });
    expect(head.textContent).toBe('مخبز الأصيل للجملة');
    expect(screen.getByText('كمورد')).toBeTruthy();
    // سطر الدور في رأس اللوحة «مورد» (الاستعلام بالفئة: الكلمة في مربع
    // الشريط أيضًا).
    expect(document.querySelector('.sim-account-role')?.textContent).toBe('مورد');
  });
});
