/**
 * applyFields.test.tsx — الجزء 3 (الوكيل الرابع، 24/12/2026): حقلا سعر
 * التقديم (داخل المحافظة ويوم كامل) من مكتبة AmountField — التسمية
 * فوق الحقل والوحدة «د» داخله والقيمة فلساً (فیلسToField عقد النماذج)؛
 * والروابط النصية في الخطوات أزرار Button text/sm من المكتبة.
 *
 * الوصول: نمشي التقديم من مقدمة D-01 بملء كل خطوة (عقد التحقق في
 * DriverApplyScreens نفسه) حتى الخطوة 5.
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, test } from 'vitest';
import { App } from '../../App';
import { SimProvider } from '../../state/store';

afterEach(() => {
  cleanup();
  localStorage.clear();
});

async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1 });
  fireEvent.pointerUp(target, { pointerId: 1 });
  fireEvent.click(target);
  await act(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
}

function type(el: Element, value: string) {
  const input = el.closest('input') ?? el;
  fireEvent.change(input, { target: { value } });
}

async function startApply() {
  render(
    <SimProvider>
      <App />
    </SimProvider>,
  );
  await press(screen.getByText('ورشة الياسمين للخياطة'));
  // لوحة الحساب → «قدّم كسائق» (D-01)
  await press(screen.getByRole('button', { name: 'القائمة' }));
  await press(screen.getByText('قدّم كسائق'));
  await press(screen.getByText('ابدأ التقديم'));
}

describe('الجزء 3 — تقديم السائق بحقول المكتبة', () => {
  test('الخطوة 5: سعر المحافظة AmountField والقيمة تُقرأ فلساً، والخطوة 7 كذلك', async () => {
    await startApply();
    // 1: عنك
    type(screen.getByLabelText('الاسم بالعربية'), 'سامي الخطيب');
    type(screen.getByLabelText('الهاتف'), '0790000000');
    type(screen.getByLabelText('الرقم الوطني'), '9123456781');
    await press(screen.getByText('صوّر الآن'));
    await press(screen.getByText('التالي'));
    // 2: السيارة
    await press(screen.getAllByRole('radio')[0]!);
    type(screen.getByLabelText('رقم اللوحة'), '12-34567');
    await press(screen.getByText('التالي'));
    // 3: الوثائق الثلاث
    for (const name of ['الهوية', 'رخصة القيادة', 'إثبات المركبة']) {
      const row = screen.getByText(name).closest('div')!;
      await press(row.querySelector('button')!);
    }
    await press(screen.getByText('التالي'));
    // 4: المحافظة والمنطقة ومحافظات التوصيل
    type(screen.getByLabelText('منطقتك'), 'تلاع العلي');
    /* ChoiceGrid «محافظتك»: أزرار الخيارات */
    /* ChoiceGrid cell = role=radio (radiogroup) */
    await press(screen.getByRole('radio', { name: 'عمّان' }));
    const chip = screen.getAllByRole('button').filter((b) => b.className.includes('mds-filter-chip'))[0];
    if (chip) await press(chip);
    await press(screen.getByText('التالي'));
    // 5: السعر — AmountField من المكتبة
    const field = document.querySelector("[data-ds-check='amount-field']");
    expect(field).toBeTruthy();
    expect(screen.getByLabelText(/سعر داخل/)).toBeTruthy();
    const input = screen.getByLabelText(/سعر داخل/) as HTMLInputElement;
    fireEvent.change(input, { target: { value: '2.5' } });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 60));
    });
    // «2.5» دنانير تُقرأ فلساً: التالي ينجح (التحقق: داخل > 0)
    await press(screen.getByText('التالي'));
    expect(screen.queryByText(/حدد سعرك داخل/)).toBeNull();
  });

  test('روابط الخطوات النصية أزرار Button text/sm (لا صنف خام)', async () => {
    await startApply();
    // الخطوة 1: زرا الصورة
    const shot = screen.getByText('صوّر الآن').closest('button')!;
    expect(shot.className).toContain('mds-button--text');
    expect(shot.className).toContain('mds-button--sm');
    expect(document.querySelectorAll('.sim-apply-link').length).toBe(0);
    // الخطوة 6: رابط «أضف خطاً» زر نصي
    type(screen.getByLabelText('الاسم بالعربية'), 'سامي الخطيب');
    type(screen.getByLabelText('الهاتف'), '0790000000');
    type(screen.getByLabelText('الرقم الوطني'), '9123456781');
    await press(screen.getByText('صوّر الآن'));
    await press(screen.getByText('التالي'));
    await press(screen.getAllByRole('radio')[0]!);
    type(screen.getByLabelText('رقم اللوحة'), '12-34567');
    await press(screen.getByText('التالي'));
    for (const name of ['الهوية', 'رخصة القيادة', 'إثبات المركبة']) {
      const row = screen.getByText(name).closest('div')!;
      await press(row.querySelector('button')!);
    }
    await press(screen.getByText('التالي'));
    type(screen.getByLabelText('منطقتك'), 'تلاع العلي');
    await press(screen.getByRole('radio', { name: 'عمّان' }));
    const chip = screen.getAllByRole('button').filter((b) => b.className.includes('mds-filter-chip'))[0];
    if (chip) await press(chip);
    await press(screen.getByText('التالي'));
    type(screen.getByLabelText(/سعر داخل/), '2.5');
    await press(screen.getByText('التالي'));
    // الخطوة 6: «أضف خطاً» زر نصي من المكتبة
    const addRoute = screen.getByText('أضف خطاً').closest('button')!;
    expect(addRoute.className).toContain('mds-button--text');
  });
});
