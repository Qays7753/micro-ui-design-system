/**
 * componentsRound.test.tsx — جولة المكوّنات (الوكيل الأول، 2026-12-31):
 * عيوب ظهرت في رحلة المورد باللمس (نشر ← ظهور ← تعديل ← إيقاف) وفي
 * رحلة الزائر (دخول ← تفاصيل ← طلب الدخول)، كل واحد منها في أصله:
 *  - المحرر: «كل <قسم>» اختيار صحيح وكان يُرفض (الحقل يظهر اسم القسم
 *    و«التالي» لا يمضي).
 *  - المحرر: خطأ «الحالة» لم يكن يظهر من أي مكان — الزر لا يمضي بلا
 *    سبب ظاهر.
 *  - ورقة ⋮ من صف إعلاناتي: «أبلغ عن الإعلان» على إعلانك أنت.
 *  - StartFlow J05: بطاقات الأدوار StartCard من المكتبة (كانت أزراراً
 *    خاماً برسم يدوي).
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

/** المورد ← «أضف إعلاناً» ← المحرر على الخطوة 1. */
async function openNewListingEditor() {
  renderApp();
  await press(screen.getByText('مخبز الأصيل للجملة'));
  await press(screen.getByRole('tab', { name: /إعلاناتي/ }));
  await press(screen.getByRole('button', { name: 'أضف إعلاناً' }));
  await waitFor(() => {
    expect(document.querySelector('[data-sim-screen-body="listingEditor"]')).toBeTruthy();
  });
}

/** الخطوة 1 كاملة بلا «الحالة»: صورة + «كل <قسم>» + عنوان + وصف. */
async function fillStep1WithoutCondition() {
  await press(screen.getByRole('button', { name: /أضف صورة \(0\)/ }));
  // القسم: «التغليف والتعبئة» ثم «كل التغليف والتعبئة» (القسم كله).
  // حقل الانتقاء div بonClick (لا زر) — نقرة كالإصبع على نصه.
  fireEvent.click(screen.getByText('القسم'));
  await press(screen.getByText('التغليف والتعبئة'));
  await press(screen.getByText('كل التغليف والتعبئة'));
  fireEvent.change(screen.getByPlaceholderText('كراتين شحن مضلعة 40×30 سم'), {
    target: { value: 'أكياس شرنك تجربة 50 سم' },
  });
  fireEvent.change(document.querySelector('textarea') as HTMLTextAreaElement, {
    target: { value: 'شرنك شفاف عالي الجودة للمحلات والمخابز، يجهز خلال يومين.' },
  });
}

describe('جولة المكوّنات — المحرر', () => {
  test('«كل <قسم>» اختيار صحيح: الخطوة 1 تمضي إلى السعر (كان يُرفض بلا سبب)', async () => {
    await openNewListingEditor();
    await fillStep1WithoutCondition();
    // Radio: مدخل حقيقي type=radio باسم الخيار (23.17).
    fireEvent.click(screen.getByRole('radio', { name: 'جديد' }));
    await press(screen.getByText('التالي'));
    await waitFor(() => {
      // الخطوة 2: عنوان «السعر» وطريقة التسعير — لا خطأ قسم.
      expect(screen.getByText('طريقة التسعير')).toBeTruthy();
      expect(screen.queryByText('اختر القسم.')).toBeNull();
    });
  });

  test('خطأ «الحالة» يظهر تحت مجموعته حين يضغط «التالي» بلا اختيار', async () => {
    await openNewListingEditor();
    await fillStep1WithoutCondition();
    await press(screen.getByText('التالي'));
    await waitFor(() => {
      expect(screen.getByText('اختر حالة المنتج.')).toBeTruthy();
    });
    // لا يزال في الخطوة 1.
    expect(screen.queryByText('طريقة التسعير')).toBeNull();
  });
});

describe('جولة المكوّنات — ورقة ⋮ من صف إعلاناتي', () => {
  test('لا «أبلغ عن الإعلان» على إعلانك أنت؛ «أوقف الإعلان» و«احذف نهائياً» باقية', async () => {
    renderApp();
    await press(screen.getByText('مخبز الأصيل للجملة'));
    await press(screen.getByRole('tab', { name: /إعلاناتي/ }));
    // صف منشور لإعلانه (بسكويت شاي): أفعال صاحب الإعلان فيه.
    const more = screen.getByRole('button', { name: /خيارات أخرى، .*بسكويت/ });
    await press(more);
    await waitFor(() => {
      expect(screen.getByText('أوقف الإعلان')).toBeTruthy();
      expect(screen.getByText('احذف نهائياً')).toBeTruthy();
    });
    expect(screen.queryByText('أبلغ عن الإعلان')).toBeNull();
  });
});
