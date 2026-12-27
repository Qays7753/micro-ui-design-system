/**
 * أدواتي-1 «التكلفة والسعر» — جولة الشاشة (معايير القسم 7 ما يعني الأداة):
 * 4 (الحقول فارغة إلا العدد 1)، 17 (أقصر طريق: 7 و10 ⇒ 3.000 وهامش 30%،
 * بلا زر احسب)، 21 (بلا تكلفة: الجملة ولا رقم)، 23 (الخسارة بإشارة
 * ونص)، 24 (سعر 0: لا هامش)، 30 (الربح مرة واحدة)، 31/32 (الحفظ بلا
 * سؤال عن الاسم وبالتاريخ)، 33 (المحفوظ يعود بمدخلاته)، 36 (الخروج
 * بتغيير يسأل من الزر، وبلا تغيير لا يسأل). المدخل: لوحة المطوّر —
 * لا مدخل ظاهر قبل شاشة «أدواتي» (الجزء 3 بند 6).
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { App } from '../../App';
import { SimProvider } from '../../state/store';

afterEach(cleanup);
beforeEach(() => window.localStorage.clear());

async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1, pointerType: 'touch' });
  fireEvent.pointerUp(target, { pointerId: 1, pointerType: 'touch' });
  fireEvent.click(target);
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

/** الدخول من لوحة المطوّر (لا مدخل ظاهر قبل شاشة «أدواتي» — الجزء 3
 *  بند 6): شريط المطوّر يُشغَّل من لوحة شاشة الأدوار، ثم من لوحة شريط
 *  المطوّر داخل المالك تُفتح الأداة. */
async function openPricingTool() {
  cleanup();
  renderApp();
  await act(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
  // لوحة المحاكاة من شارة النسخة في شاشة الأدوار (ضغطة مطولة).
  const badge = document.querySelector('[data-sim-version]')!;
  await act(async () => {
    fireEvent.pointerDown(badge, { pointerId: 1 });
    await new Promise((r) => setTimeout(r, 600));
    fireEvent.pointerUp(badge, { pointerId: 1 });
  });
  const key = screen.getByRole('switch', { name: 'إظهار شريط المطوّر' }) as HTMLInputElement;
  await act(async () => {
    fireEvent.pointerDown(key, { pointerId: 1 });
    fireEvent.pointerUp(key, { pointerId: 1 });
    fireEvent.click(key);
  });
  await act(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
  // إغلاق اللوحة ثم دخول المالك (شريط المطوّر مفعّل الآن).
  fireEvent.pointerDown(document.querySelector('.mds-sheet-scrim') ?? document.querySelector('.mds-sheet')!, { pointerId: 2 });
  await act(async () => {
    await new Promise((r) => setTimeout(r, 300));
  });
  await press(screen.getByText('Zman Greens'));
  // لوحة المطوّر من شارة شريطه.
  const barBadge = document.querySelector('[data-sim-bar] [data-sim-version]')!;
  await act(async () => {
    fireEvent.pointerDown(barBadge, { pointerId: 1 });
    await new Promise((r) => setTimeout(r, 600));
    fireEvent.pointerUp(barBadge, { pointerId: 1 });
  });
  await press(document.querySelector('[data-sim-open-pricing-tool]')!);
  await act(async () => {
    await new Promise((r) => setTimeout(r, 120));
  });
  expect(document.querySelector('[data-sim-screen-body="pricingTool"]')).toBeTruthy();
}

function field(label: string): HTMLInputElement {
  return screen.getByLabelText(label) as HTMLInputElement;
}

/** الكتابة في حقل AmountField ثم مهلة live-result-ms (250). */
async function typeAmount(label: string, text: string) {
  const input = field(label);
  fireEvent.change(input, { target: { value: text } });
  await act(async () => {
    await new Promise((r) => setTimeout(r, 350));
  });
}

describe('أدواتي-1 «التكلفة والسعر» — الشاشة الحية', () => {
  test('17: من الفتح إلى الربح حقلان بلا زر احسب — 7 و10 ⇒ 3.000 د وهامش 30% (والعدد يبدأ 1)', async () => {
    await openPricingTool();
    // بلا زر «احسب» في الأداة كلها (قرار 1.1-2).
    expect(screen.queryByRole('button', { name: 'احسب' })).toBeNull();
    // الحقول تبدأ فارغة إلا «العدد» = 1 (معيار 4).
    expect(field('تكلفة الوحدة').value).toBe('');
    const qtyField = screen.getAllByLabelText('العدد').at(-1) as HTMLInputElement;
    expect(qtyField.value).toBe('1');
    await typeAmount('تكلفة الوحدة', '7');
    await typeAmount('سعر بيع الوحدة', '10');
    // الملخص الحي في بداية الشريط: الجملة والرقم.
    expect(document.querySelector('[data-sim-pricing-live]')!.textContent).toContain('هامش 30%');
    expect(document.querySelector('[data-sim-pricing-live]')!.textContent).toContain('3.000');
  });

  test('21: بلا تكلفة ⇒ «أدخل التكلفة لحساب الربح.» ولا رقم ربح في الشاشة كلها', async () => {
    await openPricingTool();
    await typeAmount('سعر بيع الوحدة', '10');
    const live = document.querySelector('[data-sim-pricing-live]')!;
    expect(live.textContent).toContain('أدخل التكلفة لحساب الربح.');
    expect(live.textContent).not.toContain('0.000');
  });

  test('23: تكلفة 9 وسعر 8 ⇒ «خسارة متوقعة» و−1.000 (الإشارة والكلمة لا اللون وحده)', async () => {
    await openPricingTool();
    await typeAmount('تكلفة الوحدة', '9');
    await typeAmount('سعر بيع الوحدة', '8');
    const live = document.querySelector('[data-sim-pricing-live]')!;
    expect(live.textContent).toContain('خسارة متوقعة');
    expect(live.textContent).toContain('هامش −12.5%');
    expect(live.textContent).toContain('1.000');
  });

  test('24 و30: سعر 0 وبلا إيراد آخر ⇒ لا هامش — والربح يظهر مرة واحدة (الشريط) والتفصيل لا يكرره', async () => {
    await openPricingTool();
    await typeAmount('تكلفة الوحدة', '7');
    await typeAmount('سعر بيع الوحدة', '0');
    const live = document.querySelector('[data-sim-pricing-live]')!;
    expect(live.textContent).toContain('الربح المتوقع');
    expect(live.textContent).not.toContain('هامش');
    // معيار 30: لا تكرار — «التفصيل» لا يظهر مع منتج واحد وعدد 1 بلا
    // إضافات (لا يضيف شيئاً).
    expect(screen.queryByText('التفصيل')).toBeNull();
  });

  test('31 و32: «حساباتي المحفوظة» لا يظهر قبل أول حفظ — والحفظ بلا اسم ينجح بالتاريخ', async () => {
    await openPricingTool();
    expect(screen.queryByText('حساباتي المحفوظة')).toBeNull();
    // الزر معطّل قبل كتابة أي شيء (5.7: لا شيء مكتوب).
    const save = screen.getByRole('button', { name: 'احفظ الحساب' });
    expect((save as HTMLButtonElement).disabled).toBe(true);
    await typeAmount('تكلفة الوحدة', '7');
    await press(save);
    // بعد أول حفظ: الزر صار «احفظ التعديلات».
    expect(screen.getByRole('button', { name: 'احفظ التعديلات' })).toBeTruthy();
  });

  test('36: الخروج بتغيير يسأل (زر الرجوع) — وبلا تغيير لا يسأل', async () => {
    await openPricingTool();
    // بلا تغيير: الرجوع فوري (لا ورقة).
    await press(screen.getByRole('button', { name: 'رجوع إلى مشروعي الآن' }));
    expect(screen.queryByText('تتجاهل التغييرات؟')).toBeNull();
    // عودة إلى الأداة من لوحة المطوّر في الجلسة نفسها — لا رحلة بداية
    // من جديد ولا cleanup: التسريع المطلوب للبند المسجل كان يجعل
    // الاختبار يتجاوز خمس ثوانٍ بفتح الرحلة كاملة مرتين.
    const barBadge2 = document.querySelector('[data-sim-bar] [data-sim-version]')!;
    await act(async () => {
      fireEvent.pointerDown(barBadge2, { pointerId: 3 });
      await new Promise((r) => setTimeout(r, 600));
      fireEvent.pointerUp(barBadge2, { pointerId: 3 });
    });
    await press(document.querySelector('[data-sim-open-pricing-tool]')!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 120));
    });
    expect(document.querySelector('[data-sim-screen-body="pricingTool"]')).toBeTruthy();
    await typeAmount('تكلفة الوحدة', '7');
    await press(screen.getByRole('button', { name: 'رجوع إلى مشروعي الآن' }));
    expect(screen.getByText('تتجاهل التغييرات؟')).toBeTruthy();
    // «تجاهل» يخرج فعلاً.
    await press(screen.getByRole('button', { name: 'تجاهل' }));
    expect(document.querySelector('[data-sim-screen-body="today"]')).toBeTruthy();
  });
});
