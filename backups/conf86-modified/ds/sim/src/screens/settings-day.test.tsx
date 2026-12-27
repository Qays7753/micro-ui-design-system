/**
 * settings-day.test.tsx — جولة الإعدادات (ACCOUNT-PANEL-1.0 §6، أمر
 * المالك 2026-12-06): الصفحات الثلاث صفحات كاملة من مكوّنات المكتبة،
 * تُفتح مؤقتًا من ورقة ProjectSwitcher، واللوحة الجانبية (أ16) لا تُقلَّد.
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { App } from '../App';
import { SimProvider } from '../state/store';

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

/** دخول دور المالك ثم فتح لوحة الحساب (مدخل الإعدادات — §5.1). */
async function openSwitcher() {
  render(
    <SimProvider>
      <App />
    </SimProvider>,
  );
  await press(screen.getByText('ورشة الياسمين للخياطة'));
  // المجموعة 3 (§5.1): مربع الحساب يفتح لوحة الحساب الجانبية
  await press(screen.getByRole('button', { name: 'القائمة' }));
  // اللوحة تركب ويرسم جسمها (الرأس أولًا)
  await screen.findByText('مشاريعي');
}

/** فتح صفحة إعدادات من الورقة. */
async function openSettings(name: string) {
  await openSwitcher();
  await press(screen.getByText(name).closest('button')!);
}

describe('صفحات الإعدادات الثلاث (ACCOUNT-PANEL-1.0 §6)', () => {
  test('لوحة الحساب تحمل صفوف الإعدادات الثلاثة وتفتح صفحة المشروع (P-11)', async () => {
    await openSettings('إعدادات المشروع');
    // عنوان القسم وتسمية الحقل يحملان النص نفسه — يكفي وجود القسمين
    expect(screen.getAllByText('اسم المشروع').length).toBeGreaterThanOrEqual(2);
    expect(screen.getAllByText('شعار المشروع').length).toBeGreaterThanOrEqual(1);
    expect(document.querySelector('[data-sim-settings-page="إعدادات المشروع"]')).toBeTruthy();
  });

  test('P-11: الاسم الإلزامي — الخطأ «أدخل الاسم»، و«حفظ» يظهر مع التغيير', async () => {
    await openSettings('إعدادات المشروع');
    const input = document.querySelector<HTMLInputElement>('.mds-name-field input')
      ?? (screen.getByRole('textbox') as HTMLInputElement);
    fireEvent.change(input, { target: { value: '' } });
    expect(screen.getByText('أدخل الاسم')).toBeTruthy();
    fireEvent.change(input, { target: { value: 'ورشة الياسمين' } });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 80));
    });
    expect(screen.getByText('حفظ')).toBeTruthy();
  });

  test('إعدادات التطبيق: التثبيت وحول مايكرو والإشعارات (قرار 73و)', async () => {
    await openSettings('إعدادات التطبيق');
    expect(document.querySelector('[data-sim-settings-page="إعدادات التطبيق"]')).toBeTruthy();
    expect(screen.getByText('ابدأ والمبالغ مخفية')).toBeTruthy();
    expect(screen.getByText('حول مايكرو')).toBeTruthy(); // قرار 73و
    // jsdom ليس مثبّتًا: صف التثبيت ظاهر ويفتح ورقة الخطوات
    await press(screen.getByText('ثبّت مايكرو على هاتفك').closest('button')!); // قرار 73و
    expect(screen.getByText(/افتح مايكرو في متصفح الهاتف/)).toBeTruthy();
    // «جرّب الإشعار» يظهر Toast المكتبة (عنوان القسم والصف يحملان الاسم)
    const notifRow = screen.getAllByText('الإشعارات').map((e) => e.closest('button')).find(Boolean)!;
    await press(notifRow);
    expect(screen.getByText('هذا شكل إشعار مايكرو')).toBeTruthy();
  });

  test('إعدادات الحساب: الحذف بخطوتين (ConfirmSheet) ثم العودة لشاشة الأدوار', async () => {
    await openSettings('إعدادات الحساب');
    expect(screen.getByText('طريقة الدخول')).toBeTruthy();
    await press(screen.getByText('احذف الحساب').closest('button')!);
    // عنوان الورقة يحمل السؤال نفسه — وجوده يكفي
    expect(screen.getAllByText('احذف الحساب؟').length).toBeGreaterThanOrEqual(1);
    // الزر الأحمر داخل ConfirmSheet يحمل النص نفسه — نضغط داخل الورقة
    const sheetBtn = [...document.querySelectorAll('.mds-confirm-sheet button')]
      .find((b) => b.textContent === 'احذف الحساب')!;
    await press(sheetBtn);
    expect(screen.getAllByText('متأكد تمامًا؟').length).toBeGreaterThanOrEqual(1);
    const finalBtn = [...document.querySelectorAll('.mds-confirm-sheet button')]
      .find((b) => b.textContent === 'احذف نهائيًا')!;
    await press(finalBtn);
    // المحاكاة تتظاهر: العودة إلى شاشة الأدوار
    expect(document.querySelector('[data-sim-role-screen]')).toBeTruthy();
  });

  test('زر الرجوع يعيد إلى الشاشة التي جاءت منها (ح09)', async () => {
    await openSettings('إعدادات التطبيق');
    const back = screen.getByLabelText(/رجوع إلى مشروعي الآن/);
    await press(back.closest('button')!);
    expect(screen.getByText('رصيدك')).toBeTruthy();
  });
});
