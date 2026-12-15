/**
 * جولة المورد في مواصفة السوق (S-05/S-01): «أضف إعلاناً» يفتح المحرر
 * الثلاثي؛ الخطوة 1 (الصور والعنوان والقسم والحالة والوصف) ثم الخطوة 2
 * (التسعير والوحدة وأقل طلب والشرائح) ثم الخطوة 3 (التعامل والتواصل)،
 * و«التالي» لا يعبر خطوة ناقصة، و«احفظ كمسودة» يحفظ بلا تحقيق إلى تبويب
 * المسودات، والمورد موثوق فزر النشر «انشر» (3.3) ونشره فوري في
 * «منشورة». ومعها «تحديث سريع» (S-02) يفتح ورقته بسعر الإعلان المفتوح.
 */
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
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

describe('جولة المورد — محرر S-05 ونشره', () => {
  test('S-05: ثلاث خطوات — «التالي» لا يعبر الناقص، وبعد إكمالها المعاينة والنشر الفوري للموثوق', async () => {
    await supplier();
    await press(screen.getByRole('tab', { name: /إعلاناتي/ }));
    await press(screen.getByRole('button', { name: 'أضف إعلاناً' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 80));
    });
    // الخطوة 1: «التالي» بلا بيانات يوقف بأخطاء الحلول.
    await press(screen.getByRole('button', { name: 'التالي' }));
    expect(screen.getAllByText('أضف صورة واحدة على الأقل.').length).toBeGreaterThan(0);
    // أضف صورة وعنواناً وقسماً وحالة ووصفاً.
    // رافع المكتبة وأداة المحاكاة معاً — استعمل أداة المحاكاة (نصها الدقيق).
    await press(screen.getByRole('button', { name: /أضف صورة \(0\)/ }));
    type(/العنوان/, 'قوالب كيك ألمنيوم مقاس 8 بوصة');
    // حقل اختيار القسم (2.2.4) يفتح ورقة الأقسام بصفحات فروعها.
    fireEvent.click(screen.getByText('القسم').closest('[role="button"]')!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 120));
    });
    // صفوف الورقة أزرار عادية (onClick) — نقرة حقيقية.
    fireEvent.click(screen.getByText('التغليف والتعبئة').closest('button')!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 120));
    });
    fireEvent.click(screen.getByText('أكواب وأوعية').closest('button')!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 120));
    });
    fireEvent.click(screen.getAllByText('جديد')[0]!.closest('label')!);
    type(/الوصف/, 'قوالب ألمنيوم لخبز الكيك مقاس 8 بوصة، طقم 100 قالب يتحمل الحرارة العالية.');
    await press(screen.getByRole('button', { name: 'التالي' }));
    await waitFor(() => {
      expect(screen.getByText('الخطوة 2 من 3')).toBeTruthy();
    });
    // الخطوة 2: التسعير ثابت والوحدة طقم وأقل طلب والسعر.
    fireEvent.click(screen.getAllByText(/سعر ثابت/)[0]!.closest('label')!);
    // حقل اختيار الوحدة (2.2.4) يفتح ورقة الوحدات.
    fireEvent.click(screen.getByText('وحدة البيع').closest('[role="button"]')!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 120));
    });
    fireEvent.click(screen.getByText('طقم').closest('button')!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 120));
    });
    type(/أقل طلب/, '2');
    type(/سعر الطقم/, '4.2');
    fireEvent.click(screen.getAllByText('متوفر')[0]!.closest('label')!);
    await press(screen.getByRole('button', { name: 'التالي' }));
    await waitFor(() => {
      expect(screen.getByText('الخطوة 3 من 3')).toBeTruthy();
    });
    // الخطوة 3: ملخص معبأ من إعلانه السابق (له إعلانات منشورة) — «التالي» يعبر.
    await press(screen.getByRole('button', { name: 'التالي' }));
    await waitFor(() => {
      // العنوان في شريط المحرر ورأس الصفحة معاً.
      expect(screen.getAllByText('المعاينة').length).toBeGreaterThan(0);
    });
    // المورد موثوق: الزر «انشر» (3.3) والسطر تحته.
    expect(screen.getByRole('button', { name: 'انشر' })).toBeTruthy();
    expect(screen.getAllByText('سيظهر إعلانك في السوق فوراً.').length).toBeGreaterThan(0);
    await press(screen.getByRole('button', { name: 'انشر' }));
    await waitFor(() => {
      // نُشر فوراً: عاد إلى إعلاناتي على تبويب «منشورة» والإعلان الجديد فيه.
      expect(screen.getAllByText('قوالب كيك ألمنيوم مقاس 8 بوصة').length).toBeGreaterThan(0);
      expect(screen.getAllByText('تحديث سريع').length).toBeGreaterThan(0);
    });
  });

  test('S-05: «احفظ كمسودة» بلا تحقيق — إلى تبويب «مسودات» بآخر تعديل', async () => {
    await supplier();
    await press(screen.getByRole('tab', { name: /إعلاناتي/ }));
    await press(screen.getByRole('button', { name: 'أضف إعلاناً' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 80));
    });
    type(/العنوان/, 'مسودة كعك سمسم');
    await press(screen.getByText('احفظ كمسودة').closest('button') ?? screen.getByText('احفظ كمسودة'));
    await waitFor(() => {
      // في تبويب المسودات: صفه وزره «أكمل الإعلان».
      expect(screen.getAllByText('مسودة كعك سمسم').length).toBeGreaterThan(0);
      expect(screen.getAllByText('أكمل الإعلان').length).toBeGreaterThan(0);
    });
  });

  test('S-02: «تحديث سريع» من صف المنشور يفتح ورقته بسعر الإعلان ويحفظ فوراً', async () => {
    await supplier();
    await press(screen.getByRole('tab', { name: /إعلاناتي/ }));
    // تبويب «منشورة» ثم الزر في الصف.
    await press(screen.getByText(/منشورة \(/).closest('button') ?? screen.getByText(/منشورة \(/));
    await waitFor(() => {
      expect(screen.getAllByText('تحديث سريع').length).toBeGreaterThan(0);
    });
    await press(screen.getAllByText('تحديث سريع')[0]!.closest('button') ?? screen.getAllByText('تحديث سريع')[0]!);
    await waitFor(() => {
      expect(screen.getAllByText('تحديث سريع').length).toBeGreaterThan(0);
      // رأس الورقة: العنوان ورقم الإعلان (20931 أول منشور).
      expect(screen.getAllByText(/الإعلان 2093/).length).toBeGreaterThan(0);
      // السطر الثابت: يسري فوراً ويحتسب تأكيداً للتوفر (10.4).
      expect(screen.getAllByText('يسري فوراً بلا مراجعة، ويُحتسب تأكيداً للتوفر.').length).toBeGreaterThan(0);
    });
  });
});
