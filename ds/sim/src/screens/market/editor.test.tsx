/**
 * R4-36 — ساعات التواصل في محرر الإعلان (S-05 الخطوة 3): تحليل رقمي
 * بالدقائق يقبل «9:00 ص إلى 5:00 م» (كانت مقارنة معجمية ترفض أطول نطاق
 * عمل طبيعي)، ويرفض الصيغة غير الرقمية برسالة واضحة. R4-40 — ورقة
 * «التحديث السريع» بقواعد المحرر نفسها: الحد الأدنى للطلب 3 بمضاعف 10 لا يُحفظ.
 */
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, test } from 'vitest';
import { App } from '../../App';
import { SimProvider } from '../../state/store';
import { parseArabicTimeMinutes } from './marketParts';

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

/** المورد ← إعلاناتي (§5: مجموعة «منشورة») ← تفاصيل «طحين فاخر» (20932 — إعلانه). */
async function openOwnListingDetails() {
  renderApp();
  await press(screen.getByText('مخبز الأصيل للجملة'));
  await press(screen.getByRole('tab', { name: /إعلاناتي/ }));
  // §5: بلا تبويبات — صف «طحين فاخر» في مجموعة «منشورة» مباشرة.
  const row = [...document.querySelectorAll('.mds-order-row')].find((r) => r.textContent?.includes('طحين فاخر'));
  expect(row).toBeTruthy();
  // ضغطة الصف على طبقة محتواه (حيث معالجات المؤشر) لا على جذره.
  await press(row!.querySelector('.mds-order-row-content')!);
  await waitFor(() => {
    expect(document.querySelector('[data-sim-screen-body="marketListing"]')).toBeTruthy();
  });
}

describe('R4-36 — ساعات التواصل بتحليل رقمي في المحرر', () => {
  test('«من 9:00 ص إلى 5:00 م» نطاق صحيح يتقدم للمعاينة — والوحدة ترفض ما لا يُفهم', () => {
    // الوحدة نفسها: الدقائق من منتصف الليل.
    expect(parseArabicTimeMinutes('9:00 ص')).toBe(540);
    expect(parseArabicTimeMinutes('5:00 م')).toBe(1020);
    expect(parseArabicTimeMinutes('21:30')).toBe(1290);
    expect(parseArabicTimeMinutes('12 ص')).toBe(0);
    expect(parseArabicTimeMinutes('12 م')).toBe(720);
    expect(parseArabicTimeMinutes('٩:٠٠ ص')).toBe(540);
    expect(parseArabicTimeMinutes('تسعة')).toBeNull();
    expect(parseArabicTimeMinutes('9:61')).toBeNull();
    expect(parseArabicTimeMinutes('')).toBeNull();
  });

  test('المحرر يقبل النطاق الطبيعي ويرفض غير الرقمي برسالته', async () => {
    await openOwnListingDetails();
    // عرض المورد: زر «عدّل» في شريطه يفتح المحرر على إعلانه.
    await press(screen.getAllByText('عدّل').find((b) => b.closest('button'))!);
    await waitFor(() => {
      expect(document.querySelector('[data-sim-screen-body="listingEditor"]')).toBeTruthy();
    });
    // خطوتان إلى «التعامل والتواصل».
    await press(screen.getByText('التالي'));
    await press(screen.getByText('التالي'));
    await waitFor(() => {
      expect(screen.getByText('التعامل والتواصل')).toBeTruthy();
    });
    // القرار 10: الخطوة الثالثة تفتح ملخصاً — «عدّل» يفتح الحقول.
    await press(screen.getByText('عدّل'));
    // أوقات محددة: راديو + يوم + النطاق الطبيعي.
    fireEvent.click(screen.getByLabelText('أوقات محددة'));
    fireEvent.click(screen.getByLabelText('السبت'));
    fireEvent.change(screen.getByLabelText('من'), { target: { value: '9:00 ص' } });
    fireEvent.change(screen.getByLabelText('إلى'), { target: { value: '5:00 م' } });
    await press(screen.getByText('التالي'));
    // النطاق الصحيح يتقدم إلى المعاينة — بلا خطأ النهاية/البداية
    // (العنوان في الشريط ورأس الصفحة معاً).
    expect(screen.queryByText('اجعل وقت النهاية بعد وقت البداية.')).toBeNull();
    expect(screen.getAllByText('المعاينة').length).toBeGreaterThan(0);
    expect(document.querySelector('.sim-editor-preview')).toBeTruthy();

    // تراجع وجرّب صيغة غير رقمية: الرسالة تقول اكتب وقتاً بالأرقام.
    // (زر رجوع المحرر صار Button المكتبة — يعمل بأحداث المؤشر عبر
    // usePress — فالضغطة الكاملة لا click وحده. جرد الوكيل الخامس.)
    await press(screen.getByText('رجوع'));
    fireEvent.change(screen.getByLabelText('إلى'), { target: { value: 'خمسة مساءً' } });
    await press(screen.getByText('التالي'));
    expect(screen.getAllByText('اكتب وقتاً بالأرقام، مثل 9:00 ص.').length).toBeGreaterThan(0);
    expect(document.querySelector('.sim-editor-preview')).toBeNull();
  });
});

describe('R4-40 — التحديث السريع بقواعد المحرر نفسها', () => {
  test('الحد الأدنى للطلب 3 بمضاعف 5 لا يُحفظ — والرسالة نفسها — و10 يُحفظ', async () => {
    await openOwnListingDetails();
    await press(screen.getAllByText('تحديث سريع').find((b) => b.closest('button'))!);
    await waitFor(() => {
      expect(document.querySelector('.mds-sheet')).toBeTruthy();
    });
    // البداية: قيم الإعلان سليمة فالحفظ مفعّل.
    const saveBtn = () => screen.getByText('احفظ').closest('button')!;
    expect((saveBtn() as HTMLButtonElement).disabled).toBe(false);
    // الحد الأدنى للطلب 3 ليس من مضاعفات 5 — رسالة المحرر نفسها والحفظ معطّل.
    const minInput = screen.getByLabelText('الحد الأدنى للطلب');
    fireEvent.change(minInput, { target: { value: '3' } });
    await waitFor(() => {
      expect(screen.getAllByText('الحد الأدنى للطلب يجب أن يكون من مضاعفات 5.').length).toBeGreaterThan(0);
    });
    expect((saveBtn() as HTMLButtonElement).disabled).toBe(true);
    // قيمة سالبة أو صفر: رسالة الحد الأدنى للطلب نفسها.
    fireEvent.change(minInput, { target: { value: '0' } });
    await waitFor(() => {
      expect(screen.getAllByText('اكتب أقل كمية تقبلها.').length).toBeGreaterThan(0);
    });
    // 10 من مضاعفات 5: يُحفظ وتُغلق الورقة.
    fireEvent.change(minInput, { target: { value: '10' } });
    await waitFor(() => {
      expect((saveBtn() as HTMLButtonElement).disabled).toBe(false);
    });
    await press(screen.getByText('احفظ'));
    await waitFor(() => {
      expect(screen.queryByText('احفظ')).toBeNull();
    });
  });
});

describe('دفعة المحرر — R4-43/R4-44/R4-45/R2-D14', () => {
  test('R4-45: شريط التقدم ثلاثة أجزاء كما يقول «الخطوة N من 3»، وR4-44: الإغلاق أيقونة X لا حرف', async () => {
    await openOwnListingDetails();
    await press(screen.getAllByText('عدّل').find((b) => b.closest('button'))!);
    await waitFor(() => {
      expect(document.querySelector('[data-sim-screen-body="listingEditor"]')).toBeTruthy();
    });
    // R4-45: ثلاثة أجزاء وحدّ أقصى 3 — الأولى مكتملة في الخطوة 1.
    const bar = document.querySelector('.sim-editor-progress')!;
    expect(bar.getAttribute('aria-valuemax')).toBe('3');
    expect(bar.getAttribute('aria-valuenow')).toBe('1');
    const parts = bar.querySelectorAll('.sim-editor-progress__part');
    expect(parts.length).toBe(3);
    expect(bar.querySelectorAll('.is-done').length).toBe(1);
    // R4-44: زر الإغلاق يحمل أيقونة (svg) لا الحرف النصي «✕» —
    // وهو الآن IconButton المكتبة باسمه المقروء «إغلاق» (جرد الوكيل الخامس).
    const close = document.querySelector<HTMLButtonElement>('button[aria-label="إغلاق"]')!;
    expect(close.querySelector('svg')).toBeTruthy();
    expect(close.textContent).not.toContain('✕');
  });

  test('R4-43: زر حذف الصور الفوري «أزل الأخيرة» حُذف — الحذف من قائمة البلاطة بتأكيدها', async () => {
    await openOwnListingDetails();
    await press(screen.getAllByText('عدّل').find((b) => b.closest('button'))!);
    await waitFor(() => {
      expect(document.querySelector('[data-sim-screen-body="listingEditor"]')).toBeTruthy();
    });
    // بلاطات الصور موجودة وزر الإضافة الواحد (بديل منتقي الملفات) باقٍ.
    expect(document.querySelectorAll('.mds-photo-tile').length).toBeGreaterThan(0);
    expect(screen.getAllByText(/أضف صورة \(/).length).toBe(1);
    // المسرب الثاني للحذف الفوري بلا تأكيد لم يبقَ له وجود.
    expect(screen.queryByText('أزل الأخيرة')).toBeNull();
  });

  test('R2-D14: ورقة الخروج تُغلق بحالة مغادرة (تلاشٍ) لا تختفي قفزةً', async () => {
    await openOwnListingDetails();
    await press(screen.getAllByText('عدّل').find((b) => b.closest('button'))!);
    await waitFor(() => {
      expect(document.querySelector('[data-sim-screen-body="listingEditor"]')).toBeTruthy();
    });
    // تعديل يجعل المسودة «متسخة» فيفتح «✕» حوار الخروج.
    fireEvent.change(screen.getByLabelText('العنوان'), { target: { value: 'طحين فاخر مخصص للمخابز — كيس 50 كغ + جودة أعلى' } });
    await press(document.querySelector('button[aria-label="إغلاق"]')!);
    await waitFor(() => {
      expect(document.querySelector('.sim-editor-exit')).toBeTruthy();
    });
    // «تابع التعديل» (زر مكتبة — أحداث المؤشر): حالة المغادرة (is-leaving)
    // ثم الإخفاء — والمحرر باقٍ. المغادرة 80ms وضغط المؤشر ينتظر 60ms
    // فتُلحق الحالة قبل انقضائها.
    await press(screen.getByText('تابع التعديل'));
    expect(document.querySelector('.sim-editor-exit')!.classList.contains('is-leaving')).toBe(true);
    await waitFor(() => {
      expect(document.querySelector('.sim-editor-exit')).toBeNull();
    });
    expect(document.querySelector('[data-sim-screen-body="listingEditor"]')).toBeTruthy();
  });
});
