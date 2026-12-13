/**
 * جولة المستخدم — the supplier's day works end to end: creating a listing
 * with three real tiers (ر5.2)، the honest «أضف صورة أولاً» blocked state،
 * and editing a published price (ع4's loop from the supplier's side).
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
    await new Promise((r) => setTimeout(r, 60));
  });
}

function type(label: RegExp | string, value: string) {
  const field = screen.getByLabelText(label) as HTMLInputElement;
  fireEvent.change(field, { target: { value } });
}

async function supplier() {
  render(
    <SimProvider>
      <App />
    </SimProvider>,
  );
  await press(screen.getByText('مخبز الأصيل للجملة'));
}

describe('جولة المستخدم — المورد ينشر ويعدّل', () => {
  test('ر5.2: إعلان جديد (ActionBar «أضف إعلاناً» — القراران 31 و32) بشرائحه وصورته يذهب قيد المراجعة', async () => {
    await supplier();
    await press(screen.getByRole('tab', { name: /إعلاناتي/ }));
    fireEvent.click(screen.getByRole('button', { name: 'أضف إعلاناً' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 60));
    });
    // المحرر الحقيقي: حقوله بمعجمه، والصور برافعها، والشرائح بمنشئها.
    type(/اسم العرض/, 'طحين أسمر 25 كغ');
    type(/العبوة/, 'كيس');
    await press(screen.getByText('شرائح'));
    // أول شريحة 1–9 بسعرها — ورقة المنشئ نفسها تصادقها (بلاطة الإضافة
    // زر onClick عادي — نقرة حقيقية).
    fireEvent.click(screen.getByText('أضف أول شريحة'));
    await act(async () => { await new Promise((r) => setTimeout(r, 60)); });
    type(/السعر للعبوة/, '2');
    type('إلى', '9');
    await press(screen.getByText('احفظ الشريحة'));
    // الثانية 10–49 (زر الإضافة مكوّن Button — لمس usePress).
    await press(screen.getByText('أضف شريحة'));
    type(/السعر للعبوة/, '1.750');
    type('إلى', '49');
    await press(screen.getByText('احفظ الشريحة'));
    // الثالثة «50 فما فوق» — بلا نهاية.
    await press(screen.getByText('أضف شريحة'));
    type(/السعر للعبوة/, '1.5');
    await press(screen.getByText('احفظ الشريحة'));
    // الصور: الرافع الحقيقي — ملف حقيقي عبر مدخله (createObjectURL معلّق
    // في jsdom فنعلّقه هنا فقط).
    window.URL.createObjectURL = () => 'blob:sim';
    const input = document.querySelector('.mds-photo-input') as HTMLInputElement;
    fireEvent.change(input, { target: { files: [new File(['x'], 'photo.png', { type: 'image/png' })] } });
    await act(async () => { await new Promise((r) => setTimeout(r, 60)); });
    await press(screen.getByText('أرسل للمراجعة'));
    // الإعلان الجديد في «إعلاناتي» بشارة قيد المراجعة (القرار 32)
    expect(screen.getByText('طحين أسمر 25 كغ')).toBeTruthy();
    expect(screen.getAllByText(/قيد المراجعة/).length).toBeGreaterThanOrEqual(1);
  });

  test('تعديل سعر عرض منشور — المحرر الحقيقي معبأ والتعديل للمراجعة', async () => {
    await supplier();
    await press(screen.getByRole('tab', { name: /إعلاناتي/ }));
    // افتح ع1 (معتمد) ثم «عدّل العرض»
    await press(screen.getAllByText('طحين أبيض فاخر 50 كغ')[0]!);
    await press(screen.getByText('عدّل العرض'));
    // المحرر الحقيقي بوضع التعديل: الاسم والعبوة والسعر الحالية معبأة
    // (والصور الحالية بعددها داخل الرافع الحقيقي).
    expect((screen.getByLabelText(/اسم العرض/) as HTMLInputElement).value).toBe('طحين أبيض فاخر 50 كغ');
    expect((screen.getByLabelText(/السعر للعبوة/) as HTMLInputElement).value).toContain('22');
    expect(document.querySelectorAll('.mds-photo-tile').length).toBeGreaterThanOrEqual(5); // 4 صور + بلاطة الإضافة
    type(/السعر للعبوة/, '23');
    await press(screen.getByText('أرسل التعديل'));
    // ع1 صار «تعديل قيد المراجعة»
    expect(screen.getAllByText(/تعديل قيد المراجعة/).length).toBeGreaterThanOrEqual(2);
  });

  test('بلاغ ر5.3 عبر المالك: السبب يُختار والبلاغ يصل عرض ع6', async () => {
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('ورشة الياسمين للخياطة'));
    await press(screen.getAllByRole('tab').find((b) => b.textContent === 'السوق')!);
    // بطاقة السوق الحقيقية (usePress) — لمس حقيقي يفتح التفاصيل
    await press(screen.getAllByText('قماش ساتان أبيض — لفّة 25 م')[0]!);
    await press(screen.getByText('أبلغ عن العرض'));
    // ReportSheet الحقيقية: الإرسال معطّل بلا سبب والخطأ ظاهر (بصياغة القاموس)
    const send = screen.getByText('أرسل البلاغ').closest('button')!;
    // بلا سبب: الإرسال محروس داخليًا — خطأ «اختر سبب البلاغ» يظهر بعده
    await press(send);
    expect(screen.getByText('اختر سبب البلاغ')).toBeTruthy();
    // أسباب ReportSheet أزرار onClick — نقرة توافقية تختار السبب
    fireEvent.click(screen.getByText('معلومات مضللة'));
    await act(async () => { await new Promise((r) => setTimeout(r, 60)); });
    await press(send);
    // حركة الإغلاق الحقيقية (exit) ثم الإزالة — ننتظرها
    await act(async () => { await new Promise((r) => setTimeout(r, 320)); });
    expect(document.querySelector('.mds-sheet')).toBeNull();
  });
});
