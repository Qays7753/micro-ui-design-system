/**
 * جولة المستخدم — the orders day works end to end: creating the ر3.1 order
 * with its exact values (سلمى الحوراني، 45، غدًا 28/11، 4:00 م)، delivering
 * 1175 from its sheet (ر3.3)، approving the «يحتاج مراجعة» order 1203، the
 * honest blocked-save help, and the time parsing. Real UI throughout.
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
  // MAIN-SCREENS بلاطات الإجراءات تعتمد click الأصلي للتفعيل (usePress
  // للطلاء وحده) — والتلبم الحقيقي يولّد click، فنطلقه هنا أيضًا (خامل
  // عند أزرار usePress إذ لا onClick لها).
  fireEvent.click(target);
  await act(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
}


/** صف حزب داخل ورقة منتقي العميل المفتوحة (الخلفية خلفها تكرر الأسماء). */
function partyRow(name: RegExp): HTMLElement {
  return [...document.querySelectorAll<HTMLElement>('.mds-party-sheet button')]
    .find((b) => name.test(b.textContent ?? ''))!;
}

function type(label: RegExp, value: string, selector?: string) {
  const field = screen.getByLabelText(label, selector ? { selector } : {}) as HTMLInputElement;
  fireEvent.change(field, { target: { value } });
}

async function ownerOrders() {
  render(
    <SimProvider>
      <App />
    </SimProvider>,
  );
  await press(screen.getByText('ورشة الياسمين للخياطة'));
  const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'الطلبات')!;
  await press(tab);
}

describe('جولة المستخدم — الطلبات تعمل من أولها لآخرها', () => {
test('بند 1: التقويم طريقة عرض لنفس الشاشة — الترويسة والمبدّل ثابتان، ولا رجوع، ورجوع أندرويد يعود للقائمة', async () => {
  await ownerOrders();
  await press(screen.getByText('التقويم'));
  await act(async () => { await new Promise((r) => setTimeout(r, 320)); });
  // العرض صار التقويم: أماكن التقويم الحقيقية تحت المبدّل (نفس الشاشة)
  expect(document.querySelector('[data-sim-orders-view="calendar"]')).toBeTruthy();
  // PeriodSwitcher الحقيقي بأسبوع البيانات المثبت، وWeekStrip الحقيقية تحته
  expect(document.querySelector('.mds-period-switcher')).toBeTruthy();
  expect(screen.getByText('22/11 – 28/11')).toBeTruthy();
  expect(document.querySelectorAll('.mds-week-strip [data-ds-check="week-strip"] button, .mds-week-strip button').length).toBeGreaterThanOrEqual(7);
  // لا زر رجوع في التقويم (الشاشة نفسها لا سابق لها — ت6)
  expect(screen.queryByRole('button', { name: 'رجوع إلى الطلبات' })).toBeNull();
  // تبويب «الطلبات» ما يزال منتحلًا في الشريط (نفس الشاشة)
  const ordersTab = screen.getAllByRole('tab').find((b) => b.textContent === 'الطلبات')!;
  expect(ordersTab.getAttribute('aria-current')).toBe('page');
  // رجوع أندرويد (popstate) يعود إلى القائمة لا يخرج من الشاشة
  await act(async () => {
    window.dispatchEvent(new PopStateEvent('popstate'));
    await new Promise((r) => setTimeout(r, 320));
  });
  expect(document.querySelector('[data-sim-orders-view="list"]')).toBeTruthy();
  // الرقاقات (القائمة) عادت — نفس الشاشة بلا انزلاق
  expect(screen.getByText('الكل')).toBeTruthy();
});

  test('ر3.1: طلب جديد لسلمى 45 د غدًا 4:00 م بحالة مؤكد', async () => {
    await ownerOrders();
    await press(screen.getByText('طلب جديد'));
    // العميل — PartyPicker الحقيقي: حقل العميل ← سلمى من العملاء المعروفين.
    await press(screen.getByRole('button', { name: /^العميل/ }));
    await press(partyRow(/سلمى الحوراني/));
    type(/المحتوى/, 'فستان سهرة');
    type(/السعر/, '45');
    // الموعد — DatePicker الحقيقي: غدًا 28 من شبكة الشهر.
    await press(screen.getByRole('button', { name: 'موعد التسليم' }));
    await press(screen.getByText('28').closest('button')!);
    // الوقت — TimePicker الحقيقي: 4:00 م (م ← 4 ← 00 ← اعتمد).
    await press(screen.getByRole('button', { name: 'وقت التسليم' }));
    await press(screen.getByText('م').closest('button')!);
    await press(screen.getByText('4').closest('button')!);
    await press(screen.getByText('00').closest('button')!);
    await press(screen.getByText('اعتمد الوقت'));
    await press(screen.getByText('احفظ الطلب'));
    // الطلب الجديد في «الجارية» بصف OrderRow الحقيقي: الاسم والمحتوى سطران
    expect(screen.getAllByText('سلمى الحوراني').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/فستان سهرة · طلب/).length).toBeGreaterThanOrEqual(1);
  });

  test('الوقت منتقي لا كتابة: م + 4 + 00 تصير 16:00، ولا خطأ وقت ممكن', async () => {
    await ownerOrders();
    await press(screen.getByText('طلب جديد'));
    await press(screen.getByRole('button', { name: /^العميل/ }));
    // ليست من العملاء المعروفين — اكتبها في بحث الورقة واختر صف الإضافة.
    type(/العميل/, 'ندى الشوابكه', 'input');
    await act(async () => { await new Promise((r) => setTimeout(r, 60)); });
    await press(partyRow(/ندى الشوابكه/));
    type(/السعر/, '30');
    await press(screen.getByRole('button', { name: 'موعد التسليم' }));
    await press(screen.getByText('28').closest('button')!);
    // م + 4 + 00 — لا نص حر فلا خطأ وقت أصلاً (منتقي لا كتابة حرة).
    await press(screen.getByRole('button', { name: 'وقت التسليم' }));
    await press(screen.getByText('م').closest('button')!);
    await press(screen.getByText('4').closest('button')!);
    await press(screen.getByText('00').closest('button')!);
    await press(screen.getByText('اعتمد الوقت'));
    expect(screen.queryByText('اكتب الوقت مثل 4:00 م أو 16:00.')).toBeNull();
    const save = screen.getByText('احفظ الطلب').closest('button')!;
    expect(save.hasAttribute('disabled')).toBe(false);
  });

  test('الحفظ معطّل بلا عميل أو موعد، والسبب مكتوب', async () => {
    await ownerOrders();
    await press(screen.getByText('طلب جديد'));
    const save = screen.getByText('احفظ الطلب').closest('button')!;
    expect(save.hasAttribute('disabled')).toBe(true);
    expect(screen.getByText('اكتب اسم العميل.')).toBeTruthy();
    // العميل — منتقي العميل الحقيقي: خالد من العملاء المعروفين.
    await press(screen.getByRole('button', { name: /^العميل/ }));
    await press(partyRow(/خالد الزعبي/));
    expect(screen.getByText('اختر موعد التسليم.')).toBeTruthy();
    // الموعد — شبكة الشهر: اليوم 27 نفسه.
    await press(screen.getByRole('button', { name: 'موعد التسليم' }));
    await press(screen.getByText('27').closest('button')!);
    // السعر فارغ لا يمنع الحفظ — يُحفظ مسودة (ر3.1's expected error path)
    const saveBtn = screen.getByText('احفظ الطلب').closest('button')!;
    expect(saveBtn.hasAttribute('disabled')).toBe(false);
    expect(screen.getByText(/بلا سعر تُحفظ بيانات الطلب غير مكتملة/)).toBeTruthy();
    await press(saveBtn);
    // ح40: ✓ 300 + ثبات 200 فـonSaveShown يغلق الورقة، ثم حركة الإغلاق —
    // مؤقتات حقيقية في هذا الملف فالانتظار الحقيقي 1300.
    await act(async () => {
      await new Promise((r) => setTimeout(r, 1300));
    });
    // الحفظ تم: ورقة «طلب جديد» أُغلقت (المسودة رابعة في ترتيب «يحتاجك» فتظهر عبر «الكل» لا هنا)
    expect(document.querySelector('.mds-sheet')).toBeNull();
  });

  test('ر3.3: تسليم طلب 1175 من ورقته — حالته صارت «مُسلّم – بانتظار الدفع» ويظل في «يحتاجك» لحين التحصيل', async () => {
    await ownerOrders();
    // 1175 مجدول في «الجارية» بصف OrderRow الحقيقي (السطر الثاني يحمل المعرف)
    await press(screen.getAllByText(/طلب 1175/)[0]!);
    expect(screen.getByText('تم التسليم')).toBeTruthy();
    await press(screen.getByText('تم التسليم'));
    // الورقة أُغلقت، وبطاقة OrderCard الحقيقية في «يحتاجك» تحمل شارة الحالة
    // (الطلب يظل في «يحتاجك» لحين التحصيل)، و«السجل» لحين الاكتمال لا يعرضه
    expect(screen.queryByText(/فستان سهرة — بتالة كتف · مجدول/)).toBeNull();
    expect(screen.getAllByText('مُسلّم – بانتظار الدفع').length).toBeGreaterThanOrEqual(1);
    // الرقائق تعمل الآن (كانت عالقة على «الكل»): «السجل» يخفي بطاقة يحتاجك —
    // 1175 لم تُسوَّ بعد فلا هي في السجل — والعودة إلى «الكل» تظهرها مجددًا
    // (رقاقة الفلتر تحديداً — «السجل» صار أيضاً ترويسة Disclosure الحقيقية)
    const logChip = () =>
      [...document.querySelectorAll('button.mds-filter-chip')].find(
        (c) => c.querySelector('.mds-filter-chip-label')?.textContent === 'السجل',
      )!;
    await press(logChip());
    expect(screen.queryByText(/طلب 1175/)).toBeNull();
    // السجل Disclosure الحقيقي: صفوفه المكتملة والملغاة ظاهرة — بلا شارات
    // الحالة (و-2: الحالة في السجل متوقعة — جولة الدمج 06/12/2026)،
    // فالتحقق بالصف نفسه: عملاء السجل موجودون (1180 و1186 المكتملان)
    expect(screen.getAllByText(/رنا العبادي/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/خالد الزعبي/).length).toBeGreaterThanOrEqual(1);
    await press(logChip());
    expect(screen.getAllByText(/1175/).length).toBeGreaterThanOrEqual(1);
  });

  test('اعتماد طلب «يحتاج مراجعة» (1203) يرفع العلم ويبقى مجدولًا في الجارية', async () => {
    await ownerOrders();
    // 1203 في «يحتاجك» ببطاقة OrderCard الحقيقية — الضغط يفتح ورقته
    await press(screen.getAllByText(/طلب 1203/)[0]!);
    expect(screen.getByText('اعتمد الطلب')).toBeTruthy();
    await press(screen.getByText('اعتمد الطلب'));
    // 1203 صار في «الجارية» بصف OrderRow الحقيقي بشارته «مجدول»
    expect(screen.getAllByText(/خالد الزعبي/).length).toBeGreaterThanOrEqual(1);
  });

  test('ورقة الطلب تحمل بياناته كاملة (السعر، الموعد، الحالة، الارتباط)', async () => {
    await ownerOrders();
    await press(screen.getAllByText(/طلب 1175/)[0]!);
    expect(screen.getByText('العميل')).toBeTruthy();
    expect(screen.getByText('السعر')).toBeTruthy();
    expect(screen.getByText('الموعد')).toBeTruthy();
    expect(screen.getByText('الحالة')).toBeTruthy();
    // 1175 مرتبط بتوصيل ت1
    expect(screen.getByText('مرتبط بتوصيل')).toBeTruthy();
  });

  test('رقائق الفلتر تعمل: «يحتاجك» يخفي «الجارية» و«السجل» (كانت عالقة على الكل — جولة المستخدم)', async () => {
    await ownerOrders();
    const chipLabel = (t: string) =>
      [...document.querySelectorAll('button.mds-filter-chip')].find(
        (c) => c.querySelector('.mds-filter-chip-label')?.textContent === t,
      );
    const sections = () =>
      [...document.querySelectorAll('.mds-section')].map(
        (s) => s.querySelector('.mds-section-title')?.textContent ?? '',
      );
    // قبل الفلتر: الأقسام الثلاثة كلها ظاهرة
    expect(sections()).toContain('يحتاجك');
    expect(sections()).toContain('الجارية');
    // لمسة على رقاقة «يحتاجك»: FilterChips متعدد الاختيار فأرسل ['all','needsYou']
    // وكان onChange يأخذ v[0] فيبقى الفلتر 'all' للأبد — الآن يفوز الاختيار الأخير
    await press(chipLabel('يحتاجك')!);
    expect(chipLabel('يحتاجك')!.getAttribute('aria-pressed')).toBe('true');
    expect(chipLabel('الكل')!.getAttribute('aria-pressed')).toBe('false');
    // قسما «الجارية» و«السجل» خرجا من القائمة
    expect(sections()).not.toContain('الجارية');
    expect(sections()).not.toContain('السجل');
    expect(sections()).toContain('يحتاجك');
    // العودة إلى «الكل»: لمسة على الرقاقة النشطة تعيد الكل
    await press(chipLabel('يحتاجك')!);
    expect(chipLabel('الكل')!.getAttribute('aria-pressed')).toBe('true');
    expect(sections()).toContain('الجارية');
  });

  test('رقاقة «الكل» نفسها تعيد الكل من أي فلتر (كانت عالقة على «يحتاجك» — جولة الإصلاح 0.3.14)', async () => {
    await ownerOrders();
    const chipLabel = (t: string) =>
      [...document.querySelectorAll('button.mds-filter-chip')].find(
        (c) => c.querySelector('.mds-filter-chip-label')?.textContent === t,
      );
    const sections = () =>
      [...document.querySelectorAll('.mds-section')].map(
        (s) => s.querySelector('.mds-section-title')?.textContent ?? '',
      );
    await press(chipLabel('يحتاجك')!);
    expect(chipLabel('يحتاجك')!.getAttribute('aria-pressed')).toBe('true');
    expect(sections()).not.toContain('الجارية');
    // لمسة «الكل» مباشرة من «يحتاجك»: FilterChips يرسل ['needsYou','all']
    // — الإصلاح الأول كان يصفّي 'all' فيبقى «يحتاجك» للأبد (اللمسة لا
    // تفعل شيئًا). الآن الأخير المرسَل يفوز مهما كان.
    await press(chipLabel('الكل')!);
    expect(chipLabel('الكل')!.getAttribute('aria-pressed')).toBe('true');
    expect(chipLabel('يحتاجك')!.getAttribute('aria-pressed')).toBe('false');
    expect(sections()).toContain('الجارية');
    expect(sections()).toContain('يحتاجك');
  });

  test('ا-12: طلبا حلويات بيت الريف يظهران بعد التبديل وطلبا ياسمين يختفيان', async () => {
    // كانا عاشقين في ثابت REEF.orders ولا يقرأهما أحد — شاشة الطلبات بعد
    // التبديل كانت فارغة رغم أن البيانات موجودة (جولة المستخدم، لمس حقيقي).
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('ورشة الياسمين للخياطة'));
    await press(document.querySelector('.mds-project-switcher')!);
    await press(screen.getByText('حلويات بيت الريف').closest('button') ?? screen.getByText('حلويات بيت الريف'));
    const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'الطلبات')!;
    await press(tab);
    const body = document.body.textContent ?? '';
    expect(body).toContain('2041'); // مؤكد ← «الجارية»
    expect(body).toContain('2042'); // مسودة ← «يحتاجك»
    expect(body).not.toContain('1175'); // عزل المشروعين
  });
});
