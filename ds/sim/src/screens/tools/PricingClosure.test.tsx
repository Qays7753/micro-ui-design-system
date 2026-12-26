/**
 * أدواتي-1 «التكلفة والسعر» — جولة إقفال الأداة (الجزء 1 من أمر الوكيل
 * الرابع): معايير القسم 7 التي لم يغطها ملف الشاشة الأول وما تغطيه
 * اختبارات الدوال النقية. هنا ما يعني الشاشة الحية:
 * 4 (الحقول تبدأ فارغة إلا العدد 1)، 9 («ابدأ من جديد» + «تراجع»)،
 * 11 (تطبيع «٧٫٥» ⇒ 7.5 في الحقول الرقمية)، 12 (فاصل الآلاف)،
 * 14 (لا أزرار تشغيلية)، 15 (لا SegmentedControl ولا PeriodSwitcher)،
 * 22 (مكوّن ناقص: شارة و«مجموع جزئي» واسمه في الشريط)،
 * 25+43 (الكتابة السريعة لا تُومض خسارة، وaria-live مهذّب)،
 * 26 (تبديل الطريقة لا يجمع والرجوع يعيد القيم)، 27 (السعر المقترح لا
 * يدخل إلا بزرّه)، 28 (أربعة مكونات بفتح واحد)، 29 (منتجان صفوف والحذف
 * يعيد الحقول)، 31 (المدخل يظهر بعد أول حفظ ويختفي بحذف آخر حساب)،
 * 32 (الحفظ بلا اسم ينجح باسم التاريخ والوقت)، 33 (إغلاق المحاكي وفتحه)،
 * 34 («احفظ نسخة» لا تغيّر الأصل و«احفظ التعديلات» لا تنشئ ثانياً)،
 * 35 (فشل الحفظ: النص المحدد والمدخلات باقية)،
 * 36 (الخروج بتغيير يسأل من رجوع النظام وسحب الحافة — الزر مغطى في
 * ملف الشاشة الأول).
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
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

/** الدخول من لوحة المطوّر (لا مدخل ظاهر قبل شاشة «أدواتي»). */
async function openPricingTool() {
  cleanup();
  renderApp();
  await act(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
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
  fireEvent.pointerDown(document.querySelector('.mds-sheet-scrim') ?? document.querySelector('.mds-sheet')!, { pointerId: 2 });
  await act(async () => {
    await new Promise((r) => setTimeout(r, 300));
  });
  await press(screen.getByText('ورشة الياسمين للخياطة'));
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

async function typeAmount(label: string, text: string) {
  const input = field(label);
  fireEvent.change(input, { target: { value: text } });
  await act(async () => {
    await new Promise((r) => setTimeout(r, 350));
  });
}

async function typeText(label: string, text: string, pick: 'last' | 'first' = 'last') {
  const all = screen.getAllByLabelText(label);
  const input = (pick === 'last' ? all.at(-1) : all[0]) as HTMLInputElement;
  fireEvent.change(input, { target: { value: text } });
  await act(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
}

const liveText = () => document.querySelector('[data-sim-pricing-live]')!.textContent ?? '';

/** تحويل الطريقة إلى «احسبها من المكونات». */
async function useComponentsMethod() {
  await press(screen.getByText('طريقة أخرى للتكلفة'));
  await act(async () => {
    await new Promise((r) => setTimeout(r, 120));
  });
  fireEvent.click(screen.getByText('احسبها من المكونات'));
  await act(async () => {
    await new Promise((r) => setTimeout(r, 200));
  });
}

/** إضافة مكوّن من ورقته: الاسم، الكمية، التكلفة، ثم «أضف المكوّن». */
async function addComponent(name: string, qty: string, cost: string, another = false) {
  await act(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
  fireEvent.change(screen.getAllByLabelText('الاسم').at(-1) as HTMLInputElement, { target: { value: name } });
  fireEvent.change(screen.getByLabelText('الكمية للوحدة الواحدة'), { target: { value: qty } });
  fireEvent.change(screen.getByLabelText('تكلفة الواحدة'), { target: { value: cost } });
  await act(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
  await press(another ? screen.getByText('أضف مكوّناً آخر') : screen.getByText('أضف المكوّن'));
}

describe('أدواتي-1 — إقفال معايير القسم 7', () => {
  test('4 و14 و15: الحقول فارغة إلا العدد 1 — ولا أزرار تشغيلية ولا SegmentedControl ولا PeriodSwitcher', async () => {
    await openPricingTool();
    // 4: كل الحقول الرقمية الظاهرة تبدأ فارغة إلا «العدد» = 1.
    expect(field('تكلفة الوحدة').value).toBe('');
    expect(field('سعر بيع الوحدة').value).toBe('');
    const qtyField = screen.getAllByLabelText('العدد').at(-1) as HTMLInputElement;
    expect(qtyField.value).toBe('1');
    expect(field('الاسم').value).toBe('');
    // 14: لا أزرار تشغيلية ولا قراءة لبيانات المشروع.
    expect(screen.queryByText('سجّل مصروفاً')).toBeNull();
    expect(screen.queryByText('أنشئ طلباً')).toBeNull();
    expect(screen.queryByText('احفظ كمنتج')).toBeNull();
    // 15: لا SegmentedControl ولا PeriodSwitcher في أي موضع.
    expect(document.querySelector('.mds-segmented')).toBeNull();
    expect(document.querySelector('.mds-period-switcher')).toBeNull();
  }, 20000);

  test('9: «ابدأ من جديد» يفرّغ بلا سؤال مع توست و«تراجع» يعيد الحقول والنتيجة', async () => {
    await openPricingTool();
    await typeAmount('تكلفة الوحدة', '7');
    await typeAmount('سعر بيع الوحدة', '10');
    expect(liveText()).toContain('3.000');
    await press(screen.getByText('ابدأ من جديد'));
    // فرّغ بلا سؤال: الحقول فارغة والتوست ظاهر.
    expect(field('تكلفة الوحدة').value).toBe('');
    expect(field('سعر بيع الوحدة').value).toBe('');
    expect(screen.getByText('فُرّغت الحقول.')).toBeTruthy();
    // «تراجع» يعيد الحقول والنتيجة نفسها.
    await press(screen.getByText('تراجع'));
    expect(field('تكلفة الوحدة').value).toBe('7.000');
    expect(field('سعر بيع الوحدة').value).toBe('10.000');
    expect(liveText()).toContain('3.000');
  }, 20000);

  test('11: «٧٫٥» في الحقل الرقمي تصير 7.5 — والفاصلة العربية العشرية مقبولة', async () => {
    await openPricingTool();
    // دقائق العمل (TextField numeric): «٧٥» ⇒ 75.
    await press(document.querySelector('[data-sim-demand="وقت العمل"]')!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 150));
    });
    fireEvent.change(screen.getByLabelText('دقائق العمل للكمية كلها'), { target: { value: '٧٥' } });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 60));
    });
    await press(screen.getByText('طبّق على الحساب'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 120));
    });
    expect(document.querySelector('[data-sim-demand="وقت العمل"]')!.textContent).toContain('75 دقيقة');
    // كمية المكوّن (TextField decimal): «٧٫٥» ⇒ 7.5.
    await useComponentsMethod();
    await press(screen.getByText('أضف مكوّناً'));
    await addComponent('خشب', '٧٫٥', '2');
    expect(document.querySelector('[data-sim-pricing-components]')!.textContent).toContain('7.5');
  }, 20000);

  test('12: المبلغ بثلاث خانات وفاصل آلاف عبر Money في الملخص الحي', async () => {
    await openPricingTool();
    await typeAmount('تكلفة الوحدة', '10000');
    await typeAmount('سعر بيع الوحدة', '12472');
    // الربح 2,472 دينار — بفاصل الآلاف وثلاث خانات عشرية.
    expect(liveText()).toContain('2,472.000');
  }, 20000);

  test('22: مكوّن بلا تكلفة ⇒ شارة «ناقص» و«مجموع جزئي» واسمه في بداية الشريط', async () => {
    await openPricingTool();
    await useComponentsMethod();
    // خشب مكتمل 1×2.000 ثم وردة بلا تكلفة.
    await press(screen.getByText('أضف مكوّناً'));
    await addComponent('خشب', '1', '2');
    await press(screen.getByText('أضف مكوّناً'));
    await addComponent('وردة', '1', '');
    // الشارة على صف الوردة وما ينقصه تحتها.
    expect(document.querySelector('[data-sim-pricing-components]')!.textContent).toContain('ناقص');
    expect(document.querySelector('[data-sim-pricing-components]')!.textContent).toContain('أدخل التكلفة');
    // «مجموع جزئي» لا «تكلفة الوحدة».
    expect(document.querySelector('[data-sim-pricing-components]')!.textContent).toContain('مجموع جزئي 2.000 د');
    expect(document.querySelector('[data-sim-pricing-components]')!.textContent).not.toContain('تكلفة الوحدة 7.000 د');
    // الاسم في بداية الشريط — بعد مهلة live-result-ms.
    await act(async () => {
      await new Promise((r) => setTimeout(r, 350));
    });
    expect(liveText()).toContain('أكمل «وردة» لحساب الربح.');
  }, 20000);

  test('25 و43: كتابة «10» بسرعة لا تُظهر «خسارة متوقعة» — والجملة aria-live مهذبة', async () => {
    await openPricingTool();
    await typeAmount('تكلفة الوحدة', '7');
    // جملة الملخص منطقة حية مهذبة (43): قارئ الشاشة يسمعها بعد التوقف.
    expect(document.querySelector('.sim-pricing__live-caption')!.getAttribute('aria-live')).toBe('polite');
    // «1» ثم «0» داخل مهلة live-result-ms (250): لا وميض خسارة.
    const input = field('سعر بيع الوحدة');
    fireEvent.change(input, { target: { value: '1' } });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 100));
    });
    expect(liveText()).not.toContain('خسارة متوقعة');
    fireEvent.change(input, { target: { value: '10' } });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 100));
    });
    expect(liveText()).not.toContain('خسارة متوقعة');
    await act(async () => {
      await new Promise((r) => setTimeout(r, 350));
    });
    expect(liveText()).toContain('3.000');
    expect(liveText()).not.toContain('خسارة متوقعة');
  }, 20000);

  test('26: تبديل طريقة التكلفة لا يجمع طريقتين — والرجوع يعيد قيم الأولى', async () => {
    await openPricingTool();
    await typeAmount('تكلفة الوحدة', '7');
    await typeAmount('سعر بيع الوحدة', '10');
    expect(liveText()).toContain('3.000');
    // إلى «التكلفة للكمية كاملة»: 7 لعدد 1 ⇒ للوحدة 7.000 — لا جمع 7+7.
    await press(screen.getByText('طريقة أخرى للتكلفة'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 120));
    });
    fireEvent.click(screen.getByText('التكلفة للكمية كاملة'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 200));
    });
    expect(field('تكلفة الكمية كاملة').value).toBe('');
    await typeAmount('تكلفة الكمية كاملة', '7');
    expect(screen.getByLabelText('تكلفة الكمية كاملة').getAttribute('aria-describedby') ?? '').toBeDefined();
    expect(liveText()).toContain('3.000');
    // الرجوع إلى «أدخل التكلفة»: القيمة 7 كما كانت.
    await press(screen.getByText('طريقة أخرى للتكلفة'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 120));
    });
    fireEvent.click(screen.getByText('أدخل التكلفة'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 200));
    });
    expect(field('تكلفة الوحدة').value).toBe('7.000');
    expect(liveText()).toContain('3.000');
  }, 20000);

  test('27: «السعر المقترح» لا يدخل حقل السعر إلا بضغط «استخدم هذا السعر»', async () => {
    await openPricingTool();
    await typeAmount('تكلفة الوحدة', '9');
    await press(screen.getByText('ساعدني في تحديد السعر'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 150));
    });
    // هامش 25% ⇒ 12.000 — وحقل السعر ما زال فارغاً.
    fireEvent.click(screen.getByText('هامش من سعر البيع'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 60));
    });
    fireEvent.change(screen.getByLabelText('الهامش (%)'), { target: { value: '25' } });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 60));
    });
    expect(document.querySelector('.mds-sheet')!.textContent).toContain('12.000');
    expect(field('سعر بيع الوحدة').value).toBe('');
    await press(screen.getByText('استخدم هذا السعر'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 150));
    });
    expect(field('سعر بيع الوحدة').value).toBe('12.000');
    await act(async () => {
      await new Promise((r) => setTimeout(r, 350));
    });
    expect(liveText()).toContain('3.000');
  }, 20000);

  test('28: أربعة مكونات بفتح الورقة مرة واحدة — والورقة تبقى مفتوحة بينها', async () => {
    await openPricingTool();
    await useComponentsMethod();
    await press(screen.getByText('أضف مكوّناً'));
    // الفتح الواحد: «أضف مكوّناً آخر» يضيف ويفرّغ وهي مفتوحة.
    await addComponent('خشب', '1', '2', true);
    expect((screen.getAllByLabelText('الاسم').at(-1) as HTMLInputElement).value).toBe('');
    await addComponent('شوكولاتة', '2', '0.5', true);
    await addComponent('لعبة', '1', '3', true);
    await addComponent('وردة', '1', '1');
    // أربعة صفوف وتكلفة الوحدة 7.000 — الورقة أُغلقت بالإضافة الأخيرة.
    const box = document.querySelector('[data-sim-pricing-components]')!;
    expect(box.textContent).toContain('خشب');
    expect(box.textContent).toContain('شوكولاتة');
    expect(box.textContent).toContain('لعبة');
    expect(box.textContent).toContain('وردة');
    expect(box.textContent).toContain('تكلفة الوحدة 7.000 د');
    await typeAmount('سعر بيع الوحدة', '10');
    expect(liveText()).toContain('3.000');
  }, 20000);

  test('29: منتجان صفوف لا حقول — وحذف أحدهما يعيد حقول الباقي بقيمها، و«تراجع» يعيد', async () => {
    await openPricingTool();
    await typeAmount('تكلفة الوحدة', '7');
    await typeAmount('سعر بيع الوحدة', '10');
    // إضافة منتج ثانٍ من ورقته.
    await press(screen.getByText('أضف منتجاً أو خدمة'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 150));
    });
    fireEvent.change(screen.getAllByLabelText('تكلفة الوحدة').at(-1) as HTMLInputElement, { target: { value: '2' } });
    fireEvent.change(screen.getAllByLabelText('سعر بيع الوحدة').at(-1) as HTMLInputElement, { target: { value: '3' } });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 60));
    });
    await press(screen.getByText('أضف المنتج'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 150));
    });
    // صفوف لا حقول.
    expect(document.querySelector('[data-sim-pricing-products]')).toBeTruthy();
    expect(screen.queryByLabelText('تكلفة الوحدة')).toBeNull();
    // فتح المنتج الثاني وحذفه: يعيد حقول الأول إلى الشاشة بقيمها.
    await press(screen.getByText('المنتج 2'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 150));
    });
    await press(screen.getByText('احذف المنتج'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 150));
    });
    expect(screen.getByText('حُذف المنتج.')).toBeTruthy();
    expect(field('تكلفة الوحدة').value).toBe('7.000');
    expect(field('سعر بيع الوحدة').value).toBe('10.000');
    expect(liveText()).toContain('3.000');
    // «تراجع» يعيد المنتج الثاني.
    await press(screen.getByText('تراجع'));
    expect(document.querySelector('[data-sim-pricing-products]')).toBeTruthy();
  }, 20000);

  test('31 و32: المدخل يظهر بعد أول حفظ باسم التاريخ والوقت — ويختفي بحذف آخر حساب', async () => {
    await openPricingTool();
    await typeAmount('تكلفة الوحدة', '7');
    await press(screen.getByRole('button', { name: 'احفظ الحساب' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 150));
    });
    // 32: حفظ بلا أي اسم ينجح — باسم التاريخ والوقت.
    await press(screen.getByText('ابدأ من جديد'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 150));
    });
    // 31: المدخل ظاهر بعد أول حفظ مع العدد.
    const entry = screen.getByText('حساباتي المحفوظة');
    expect(document.querySelector('[data-sim-screen-body="pricingTool"]')!.textContent).toMatch(/حساباتي المحفوظة\s*1/);
    await press(entry);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 200));
    });
    expect(document.querySelector('[data-sim-screen-body="pricingSaved"]')).toBeTruthy();
    const nameText = screen.getByText(/^حساب \d{1,2}\/\d{1,2}\/\d{4}،/).textContent!;
    expect(nameText).toMatch(/^حساب /);
    // فتح الحساب ثم حذفه من «⋯»: آخر حساب ⇒ يعود إلى الأداة والمدخل مختفٍ.
    await press(screen.getByText(nameText));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 200));
    });
    expect(screen.getByText('حساب سابق؛ راجع الأسعار قبل استخدامه.')).toBeTruthy();
    await press(screen.getByRole('button', { name: 'المزيد' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 150));
    });
    await press(screen.getByText('احذف الحساب'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 150));
    });
    expect(screen.getByText('حذف هذا الحساب؟')).toBeTruthy();
    expect(screen.getByText('لن يُحذف أي طلب أو منتج.')).toBeTruthy();
    await press(screen.getByRole('button', { name: 'احذف الحساب' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 250));
    });
    expect(document.querySelector('[data-sim-screen-body="pricingTool"]')).toBeTruthy();
    expect(screen.getByText('حُذف الحساب.')).toBeTruthy();
    await act(async () => {
      await new Promise((r) => setTimeout(r, 3200));
    });
    expect(screen.queryByText('حساباتي المحفوظة')).toBeNull();
  }, 20000);

  test('33: إغلاق المحاكي وفتحه ⇒ المحفوظ يعود بمدخلاته كلها ومنها المكونات وطريقة التكلفة', async () => {
    await openPricingTool();
    await useComponentsMethod();
    await press(screen.getByText('أضف مكوّناً'));
    await addComponent('خشب', '1', '2');
    await typeAmount('سعر بيع الوحدة', '10');
    await typeText('الاسم', 'صندوق هدايا', 'first');
    await press(screen.getByRole('button', { name: 'احفظ الحساب' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 150));
    });
    // إغلاق المحاكي وفتحه: التخزين يُقرأ من جديد (المسودة تسقط) — المدخل
    // ظاهر مباشرة.
    await openPricingTool();
    await press(screen.getByText('حساباتي المحفوظة'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 200));
    });
    await press(screen.getByText('صندوق هدايا'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 200));
    });
    // المكونات وطريقة التكلفة والسعر عادت كلها.
    expect(document.querySelector('[data-sim-pricing-components]')!.textContent).toContain('1 × 2.000');
    expect(document.querySelector('[data-sim-pricing-components]')!.textContent).toContain('تكلفة الوحدة 2.000 د');
    expect(field('سعر بيع الوحدة').value).toBe('10.000');
    expect(liveText()).toContain('8.000');
  }, 20000);

  test('34: «احفظ التعديلات» لا تنشئ حساباً ثانياً — و«احفظ نسخة» لا تغيّر الأصل', async () => {
    await openPricingTool();
    await typeAmount('تكلفة الوحدة', '7');
    await typeAmount('سعر بيع الوحدة', '10');
    await typeText('الاسم', 'صندوق هدايا', 'first');
    await press(screen.getByRole('button', { name: 'احفظ الحساب' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 150));
    });
    // تعديل المفتوح ثم «احفظ التعديلات».
    await typeAmount('تكلفة الوحدة', '9');
    await press(screen.getByRole('button', { name: 'احفظ التعديلات' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 150));
    });
    // نسخة من «⋯»: تُفتح هي باسم «نسخة من صندوق هدايا» والأصل لا يتغير.
    await press(screen.getByRole('button', { name: 'المزيد' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 150));
    });
    await press(screen.getByText('احفظ نسخة'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 150));
    });
    expect(screen.getByText('حُفظت النسخة.')).toBeTruthy();
    // تعديل النسخة إلى تكلفة 5 ثم الحفظ — الأصل يبقى 9.
    await typeAmount('تكلفة الوحدة', '5');
    await press(screen.getByRole('button', { name: 'احفظ التعديلات' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 150));
    });
    // الخروج النظيف ثم فحص القائمة: حسابان لا ثلاثة.
    await press(screen.getByRole('button', { name: 'رجوع إلى مشروعي الآن' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 150));
    });
    await openPricingTool();
    await press(screen.getByText('حساباتي المحفوظة'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 200));
    });
    const rows = document.querySelectorAll('[data-sim-screen-body="pricingSaved"] .mds-object-row');
    expect(rows.length).toBe(2);
    const box = document.querySelector('[data-sim-screen-body="pricingSaved"]')!.textContent ?? '';
    expect(box).toContain('صندوق هدايا');
    expect(box).toContain('نسخة من صندوق هدايا');
    // المبالغ بعقد Money داخل الجملة (قرار 7: تخفى بخلفية الصفحة) —
    // الرقم الظاهر في نص الصف، والكاملة للقارئ تحمله معه.
    expect(box).toContain('التكلفة 9.000');
    expect(box).toContain('التكلفة 5.000');
  }, 20000);

  test('35: فشل الحفظ ⇒ التوست النصي المحدد وكل المدخلات باقية والزر كما كان', async () => {
    await openPricingTool();
    await typeAmount('تكلفة الوحدة', '7');
    // تخريب الوصول للجهاز: الحفظ يفشل وحده (ما قبله نجا) — العضو على
    // نموذج Storage كي يقبله jsdom (التعيين على المثيل يُتجاهل صامتاً).
    const sabotage = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('quota exceeded', 'QuotaExceededError');
    });
    try {
      await press(screen.getByRole('button', { name: 'احفظ الحساب' }));
      await act(async () => {
        await new Promise((r) => setTimeout(r, 200));
      });
      expect(screen.getByText('لم يُحفظ الحساب. حاول مرة أخرى.')).toBeTruthy();
      // المدخلات باقية والزر كما كان: «احفظ الحساب» مفعّلاً لا «احفظ التعديلات».
      expect(field('تكلفة الوحدة').value).toBe('7.000');
      const save = screen.getByRole('button', { name: 'احفظ الحساب' }) as HTMLButtonElement;
      expect(save.disabled).toBe(false);
      expect(screen.queryByRole('button', { name: 'احفظ التعديلات' })).toBeNull();
    } finally {
      sabotage.mockRestore();
    }
  }, 20000);

  test('36 (رجوع النظام): popstate من الأداة بتغيير يرفع سؤال الخروج — و«تابع التعديل» يبقى', async () => {
    await openPricingTool();
    await typeAmount('تكلفة الوحدة', '7');
    // رجوع أندرويد/المتصفح: جسر التاريخ يحوّله إلى ui/back فيسأل (5.8).
    await act(async () => {
      window.history.pushState({ t: 1 }, '');
      window.dispatchEvent(new PopStateEvent('popstate'));
      await new Promise((r) => setTimeout(r, 200));
    });
    expect(screen.getByText('تتجاهل التغييرات؟')).toBeTruthy();
    await press(screen.getByRole('button', { name: 'تابع التعديل' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 200));
    });
    expect(screen.queryByText('تتجاهل التغييرات؟')).toBeNull();
    expect(document.querySelector('[data-sim-screen-body="pricingTool"]')).toBeTruthy();
    expect(field('تكلفة الوحدة').value).toBe('7.000');
  }, 20000);

  test('36 (سحب الحافة): إيماءة الحافة من الأداة بتغيير ترفع سؤال الخروج أيضاً', async () => {
    // iOS المثبّت وحده يفعّل السحب من الحافة (useEdgeBack مفعّل في standalone).
    (window.navigator as unknown as { standalone?: boolean }).standalone = true;
    await openPricingTool();
    await typeAmount('تكلفة الوحدة', '7');
    const layer = document.querySelector('[data-sim-edge-layer="on"]');
    expect(layer).toBeTruthy();
    // البداية في أول 24px من الحافة اليمنى ثم السحب يساراً إلى الإتمام.
    await act(async () => {
      fireEvent.pointerDown(layer!, { pointerId: 9, pointerType: 'touch', clientX: 0, button: 0 });
      await new Promise((r) => setTimeout(r, 30));
      fireEvent.pointerMove(layer!, { pointerId: 9, pointerType: 'touch', clientX: -100 });
      await new Promise((r) => setTimeout(r, 60));
      fireEvent.pointerUp(layer!, { pointerId: 9, pointerType: 'touch', clientX: -100 });
      await new Promise((r) => setTimeout(r, 60));
    });
    // jsdom لا يطلق transitionend: نطلقه نحن كما يفعل المتصفح عند انتهاء
    // حركة الإفلات — عندها فقط يستدعي onBack (ح09).
    await act(async () => {
      const te = new Event('transitionend') as Event & { propertyName: string };
      te.propertyName = 'transform';
      layer!.dispatchEvent(te);
      await new Promise((r) => setTimeout(r, 200));
    });
    expect(screen.getByText('تتجاهل التغييرات؟')).toBeTruthy();
    // «تجاهل» يخرج فعلاً إلى مشروعي الآن.
    await press(screen.getByRole('button', { name: 'تجاهل' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 200));
    });
    expect(document.querySelector('[data-sim-screen-body="today"]')).toBeTruthy();
    delete (window.navigator as unknown as { standalone?: boolean }).standalone;
  }, 20000);

  test('قرار المالك (البند 7): مع إخفاء المبالغ — الأرقام ظاهرة داخل الأداة، ومخفية في «حساباتي المحفوظة»', async () => {
    // الدخول من المدخل الحقيقي: لوحة الحساب → «أدواتي» → الأداة 1.
    cleanup();
    renderApp();
    await act(async () => {
      await new Promise((r) => setTimeout(r, 60));
    });
    await press(screen.getByText('ورشة الياسمين للخياطة'));
    await press(screen.getByRole('button', { name: 'القائمة' }));
    await screen.findByText('مشاريعي');
    // إخفاء المبالغ شغّال (المفتاح هو الصف نفسه).
    await press(screen.getByText('إخفاء المبالغ'));
    await press(document.querySelector('[data-sim-account-tools] .mds-object-row')!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 200));
    });
    await press(screen.getByText('التكلفة والسعر'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 200));
    });
    expect(document.querySelector('[data-sim-screen-body="pricingTool"]')).toBeTruthy();
    await typeAmount('تكلفة الوحدة', '7');
    await typeAmount('سعر بيع الوحدة', '10');
    // داخل الأداة: الرقم ظاهر دائماً — لا «••••» في أي مكان منها.
    const tool = document.querySelector('[data-sim-screen-body="pricingTool"]')!;
    expect(tool.textContent).toContain('3.000');
    expect(tool.textContent).not.toContain('••••');
    // الحفظ ثم «حساباتي المحفوظة»: المبالغ مخفية هناك (قد تُفتح أمام
    // الناس). المدخل يظهر بعد «ابدأ من جديد» — المفتوح بعد الحفظ هو
    // المحفوظ نفسه فيختفي مدخل القائمة (معيار 31).
    await press(screen.getByRole('button', { name: 'احفظ الحساب' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 200));
    });
    await press(screen.getByText('ابدأ من جديد'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 200));
    });
    await press(screen.getByText('حساباتي المحفوظة'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 200));
    });
    const saved = document.querySelector('[data-sim-screen-body="pricingSaved"]')!;
    expect(saved.textContent).toContain('••••');
    // لا رقم حقيقي في DOM القائمة المخفية — ولا في نص قارئ الشاشة.
    expect(saved.textContent).not.toContain('7.000');
    expect(saved.textContent).not.toContain('10.000');
  }, 20000);
});
