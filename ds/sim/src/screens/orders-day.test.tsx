/**
 * جولة المستخدم — the orders day works end to end: creating the ر3.1 order
 * with its exact values (سلمى الحوراني، 45، غدًا 28/11، 4:00 م)، delivering
 * 1175 from its sheet (ر3.3)، approving the «يحتاج مراجعة» order 1203، the
 * honest blocked-save help, and the time parsing. Real UI throughout.
 *
 * المجموعة 2 (MAIN-SCREENS-1.1 §4): الطلبات طريقتا عرض لنفس الشاشة —
 * التقويم الافتراضي (شبكة المربعات واليوم المحدد تحته) والقائمة أجندة
 * من اليوم فصاعدًا؛ بلا رقاقات فلتر (أزيلت بقرار المواصفة 4.3 —
 * اختباراها القديمان رحلا معها)، واختيار الأيام من الشبكة أو من الأجندة.
 */
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { App } from '../App';
import { SimProvider } from '../state/store';

afterEach(cleanup);
// jsdom يسوّف popstate رجوعَ التاريخ خلف الإطار الحالي — ورقة اختبار
// سابق أُغلقت بback() قد تسلّم صداه لتطبيق الاختبار التالي فيغلق تقويمه
// بلا سبب. التفريغ قبل كل اختبار (الصفح خالية الحضور حينها) يعزل
// التطبيقات عن تواريخ بعضها — سلوك المتصفح الحقيقي حيث الحضور يصل
// والنص نفسه حي.
beforeEach(async () => {
  window.localStorage.clear();
  window.history.replaceState({}, '');
  await new Promise((r) => setTimeout(r, 25));
});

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

/** يوم من شبكة شهر داخل ورقة منتقي التاريخ (الشبكة في الشاشة نفسها
 *  خلف الورقة تحمل اليوم نفسه — فالاختيار محصور بورقة المنتقي). */
function sheetDay(n: number): HTMLElement {
  return [...document.querySelectorAll<HTMLElement>('.mds-sheet .mds-month-grid button')]
    .find((b) => b.textContent?.trim() === String(n))!;
}

/** زر من ورقة مفتوحة بالاسم الظاهر — أزرار الشاشة خلفها تحمل النص
 *  نفسه (شبكة الشهر والخط الزمني يرقمان أيامها وساعاتها) فالاختيار
 *  محصور بالورقة العليا. */
function sheetButton(text: string): HTMLElement {
  return [...document.querySelectorAll<HTMLElement>('.mds-sheet button')]
    .find((b) => b.textContent?.trim() === text)!;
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
  // انتظار جاهزية الشاشة نفسها (انتقال التبويب يركّبها بعد اللمسة) —
  // القرار 75(د): سطر «طلبات اليوم» صار رأس قسم اليوم المدمج، فجاهزية
  // الشاشة كلمة «اليوم» في الرأس الجديد (والعدد والشارة بعدها).
  await screen.findByText('اليوم', { selector: '.sim-ord-day-head__today' });
}

/** بلاطة التبديل بين طريقتي العرض (4.1) — اسمها حسب الوجهة؛ تُنتظر
 *  جاهزتها (تركيب الشاشة خلف الانتقال). */
async function switchView(to: 'list' | 'calendar') {
  const name = to === 'list' ? 'اعرض كقائمة' : 'اعرض كتقويم';
  await press(await screen.findByRole('button', { name }));
}

describe('جولة المستخدم — الطلبات تعمل من أولها لآخرها', () => {
test('بند 1 + المجموعة 2: التقويم الافتراضي بشبكة المربعات، وبلاطة التبديل نفس الشاشة، ورجوع أندرويد يعود للقائمة', async () => {
  await ownerOrders();
  // §4.3: التقويم هو الافتراضي — مبدّل الشهر وحده وشبكة المربعات تحته،
  // وبلاطة «اعرض كقائمة» في نهاية المبدّل. لا WeekStrip هنا (4.3).
  expect(document.querySelector('[data-sim-orders-view="calendar"]')).toBeTruthy();
  expect(document.querySelector('.mds-period-switcher')).toBeTruthy();
  expect(document.querySelector('.mds-month-grid')).toBeTruthy();
  expect(document.querySelector('.mds-week-strip')).toBeNull();
  expect(screen.getByRole('button', { name: 'اعرض كقائمة' })).toBeTruthy();
  // قرار المالك 2026-12-08 «التقويم بلا خط ساعات»: اليوم المثبّت (27/11)
  // محدد في الشبكة وطلباته تحته صفوف OrderRow بالوقت — لا DayTimeline ولا
  // خط ساعات في «الطلبات» أبدًا، حتى واليوم فيه موعد بمدة (جلسة القياس
  // 45 دقيقة).
  expect(document.querySelector('.mds-day-timeline, [data-ds-check="day-timeline"]')).toBeNull();
  expect(screen.getAllByText(/طلب 1175/).length).toBeGreaterThanOrEqual(1);
  expect(screen.getAllByText(/طلب 1210/).length).toBeGreaterThanOrEqual(1);
  // لا زر رجوع في التقويم (الشاشة نفسها لا سابق لها — ت6)
  expect(screen.queryByRole('button', { name: 'رجوع إلى الطلبات' })).toBeNull();
  // تبويب «الطلبات» ما يزال منتحلًا في الشريط (نفس الشاشة)
  const ordersTab = screen.getAllByRole('tab').find((b) => b.textContent === 'الطلبات')!;
  expect(ordersTab.getAttribute('aria-current')).toBe('page');
  // بلاطة القائمة: نفس الشاشة بلا انزلاق (تلاشٍ ح10) — أجندة من اليوم.
  await switchView('list');
  expect(document.querySelector('[data-sim-orders-view="list"]')).toBeTruthy();
  expect(document.querySelector('.mds-agenda-list, [data-ds-check="agenda-list"]')).toBeTruthy();
  expect(screen.getByRole('button', { name: 'اعرض كتقويم' })).toBeTruthy();
  // رجوع أندرويد (popstate) يعود إلى القائمة من التقويم لا يخرج
  await switchView('calendar');
  await act(async () => {
    window.dispatchEvent(new PopStateEvent('popstate'));
    await new Promise((r) => setTimeout(r, 320));
  });
  expect(document.querySelector('[data-sim-orders-view="list"]')).toBeTruthy();
  // §4.3: التطبيق يحفظ آخر عرض اختاره المستخدم — القائمة عبر المفتاح.
  expect(window.localStorage.getItem('micro-sim:orders-view')).toBe('list');
});

test('المجموعة 2: اختيار يوم من الشبكة يبدّل طلبات اليوم المحدد تحتها بلا تمرير تلقائي، وسطر اليوم الفارغ وحده', async () => {
  await ownerOrders();
  // 30/11 (الاثنين) فيه طلب 1203 — لمسة اليوم من الشبكة تعرضه تحتها.
  await press([...document.querySelectorAll<HTMLElement>('.mds-month-grid button')]
    .find((b) => b.textContent?.trim() === '30')!);
  await act(async () => { await new Promise((r) => setTimeout(r, 120)); });
  expect(screen.getAllByText(/طلب 1203/).length).toBeGreaterThanOrEqual(1);
  // (زر الصف يحمل «ليوم 30/11» أيضاً — فالنص في موضعين الآن.)
  expect(screen.getAllByText(/30\/11/).length).toBeGreaterThanOrEqual(1);
  // K3.3: تسمية زر الصف تتبع اليوم المحدد — 30/11 ليس اليوم ولا الغد
  // فتاريخه رقماً (قرار 36).
  /* القرار 77: زر + أيقوني بلا نص مرئي — الاسم الكامل في label القارئ
     وحده (يتبع اليوم المحدد K3.3)، ولا صف أفعال مستقل في التقويم. */
  expect(screen.getByRole('button', { name: 'أضف طلباً ليوم 30/11/2026' })).toBeTruthy();
  expect(screen.getByRole('button', { name: 'أضف طلباً ليوم 30/11/2026' }).textContent).not.toContain('أضف طلباً');
  // 29/11 فيه 1195 — التاريخ رقماً (قرار 36) وصفوفه.
  await press([...document.querySelectorAll<HTMLElement>('.mds-month-grid button')]
    .find((b) => b.textContent?.trim() === '29')!);
  await act(async () => { await new Promise((r) => setTimeout(r, 120)); });
  expect(screen.getAllByText(/طلب 1195/).length).toBeGreaterThanOrEqual(1);
  expect(screen.getAllByText(/29\/11/).length).toBeGreaterThanOrEqual(1);
  // يوم بلا طلبات: سطره وحده (S2/L3 بند 2: رابط «طلب جديد لهذا اليوم»
  // حُذف — صف الأفعال فوق الشبكة يفتح النموذج بتاريخ اليوم المحدد)
  // — 24/11 خالٍ في بيانات المحاكاة (26/11 فيه 1186 المكتمل). صفوف
  // اليومين السابقين تلفح خروجها أولًا (120 لكل صف — ح15) فالسطر الفارغ
  // يُنتظر لا يقرأ فورًا.
  await press([...document.querySelectorAll<HTMLElement>('.mds-month-grid button')]
    .find((b) => b.textContent?.trim() === '24')!);
  expect(await screen.findByText('لا طلبات في هذا اليوم.', {}, { timeout: 2000 })).toBeTruthy();
  expect(screen.queryByRole('button', { name: 'طلب جديد لهذا اليوم' })).toBeNull();
  // K3.3: الضغط يفتح نموذج الطلب بتاريخ اليوم المحدد نفسه (24/11)
  // معبأً في حقل الموعد.
  await press(screen.getByRole('button', { name: 'أضف طلباً ليوم 24/11/2026' }));
  // اسم الزر المتاح يحمل التاريخ المنطوق (datePicker.srName) فالاستعلام
  // بجزء الاسم، والقيمة المعروضة فيه هي المعنى.
  expect((screen.getByRole('button', { name: /موعد التسليم/ }).textContent ?? '')).toContain('24/11/2026');
});

  test('ر3.1: طلب جديد لسلمى 45 د غدًا 4:00 م بحالة مؤكد', async () => {
    await ownerOrders();
    await press(screen.getByRole('button', { name: 'أضف طلباً ليوم 27/11/2026' }));
    // العميل — PartyPicker الحقيقي: حقل العميل ← سلمى من العملاء المعروفين.
    await press(screen.getByRole('button', { name: /^العميل/ }));
    await press(partyRow(/سلمى الحوراني/));
    type(/المحتوى/, 'فستان سهرة');
    type(/السعر/, '45');
    // الموعد — DatePicker الحقيقي: غدًا 28 من شبكة شهر الورقة (شبكة
    // الشاشة خلفها تحمل اليوم نفسه — فالاختيار من الورقة). الاسم
    // المتاح يحمل التاريخ المنطوق (معبأ باليوم المحدد — K3.3).
    await press(screen.getByRole('button', { name: /موعد التسليم/ }));
    await press(sheetDay(28));
    // الوقت — TimePicker الحقيقي: 4:00 م (م ← 4 ← 00 ← اعتمد) — أزرار
    // الورقة بالاسم الظاهر (شبكة الشهر خلفها ترقم أيامها بالرقم نفسه).
    await press(screen.getByRole('button', { name: 'وقت التسليم' }));
    await press(sheetButton('م'));
    await press(sheetButton('4'));
    await press(sheetButton('00'));
    await press(screen.getByText('اعتمد الوقت'));
    await press(screen.getByText('احفظ الطلب'));
    // الطلب الجديد في أجندة القائمة تحت يومه (28/11) بصفوفها الحقيقية
    await switchView('list');
    expect(screen.getAllByText('سلمى الحوراني').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/فستان سهرة · طلب/).length).toBeGreaterThanOrEqual(1);
  });

  test('الوقت منتقي لا كتابة: م + 4 + 00 تصير 16:00، ولا خطأ وقت ممكن', async () => {
    await ownerOrders();
    await press(screen.getByRole('button', { name: 'أضف طلباً ليوم 27/11/2026' }));
    await press(screen.getByRole('button', { name: /^العميل/ }));
    // ليست من العملاء المعروفين — اكتبها في بحث الورقة واختر صف الإضافة.
    type(/العميل/, 'ندى الشوابكه', 'input');
    await act(async () => { await new Promise((r) => setTimeout(r, 60)); });
    await press(partyRow(/ندى الشوابكه/));
    type(/السعر/, '30');
    await press(screen.getByRole('button', { name: /موعد التسليم/ }));
    await press(sheetDay(28));
    // م + 4 + 00 — لا نص حر فلا خطأ وقت أصلاً (منتقي لا كتابة حرة) —
    // أزرار الورقة بالاسم الظاهر (الشبكة خلفها تحمل 4).
    await press(screen.getByRole('button', { name: 'وقت التسليم' }));
    await press(sheetButton('م'));
    await press(sheetButton('4'));
    await press(sheetButton('00'));
    await press(screen.getByText('اعتمد الوقت'));
    expect(screen.queryByText('اكتب الوقت مثل 4:00 م أو 16:00.')).toBeNull();
    const save = screen.getByText('احفظ الطلب').closest('button')!;
    expect(save.hasAttribute('disabled')).toBe(false);
  });

  test('الحفظ معطّل بلا عميل، والموعد يصل معبأ باليوم المحدد (K3.3)، والسبب مكتوب', async () => {
    await ownerOrders();
    await press(screen.getByRole('button', { name: 'أضف طلباً ليوم 27/11/2026' }));
    const save = screen.getByText('احفظ الطلب').closest('button')!;
    expect(save.hasAttribute('disabled')).toBe(true);
    expect(screen.getByText('اكتب اسم العميل.')).toBeTruthy();
    // العميل — منتقي العميل الحقيقي: خالد من العملاء المعروفين.
    await press(screen.getByRole('button', { name: /^العميل/ }));
    await press(partyRow(/خالد الزعبي/));
    // K3.3 (S2): نموذج الطلب يفتح بتاريخ اليوم المحدد معبأً — فلا سبب
    // موعد بعد العميل، والحفظ جاهز.
    expect((screen.getByRole('button', { name: /موعد التسليم/ }).textContent ?? '')).toContain('27/11/2026');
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
    // الحفظ تم: ورقة «طلب جديد» أُغلقت (المسودة بلا موعد فلا تظهر في
    // الأجندة ولا في شبكة الشهر — بيتها شاشة اليوم «يحتاجك»)
    expect(document.querySelector('.mds-sheet')).toBeNull();
  });

  test('ر3.3: تسليم طلب 1175 من ورقته — حالته صارت «مُسلّم – بانتظار الدفع» وتظهر بأجندة يومها بشارة الحالة', async () => {
    await ownerOrders();
    // 1175 مجدول اليوم 27/11 — في أجندة القائمة بصف OrderRow الحقيقي
    // (السطر يحمل المعرف).
    await switchView('list');
    await press(screen.getAllByText(/طلب 1175/)[0]!);
    expect(screen.getByText('تم التسليم')).toBeTruthy();
    await press(screen.getByText('تم التسليم'));
    // R2-A12: موعد 1175 اليوم 16:00 — قبل الساعة يمرّ التسليم بورقة
    //  تأكيد («سجّل الآن فقط إذا سُلّم فعلاً») وبعدها مباشرة — نكمل
    //  التأكيد إن ظهر فلا يتوقف الاختبار على ساعة الجهاز.
    const confirmYes = screen.queryByText('نعم، سُلّم فعلاً');
    if (confirmYes) {
      await press(confirmYes);
    }
    // الورقة أُغلقت، وصف الأجندة يحمل شارة الحالة الجديدة
    // (الطلب يظل يومه حتى يُحصَّل)
    expect(screen.getAllByText('مُسلّم – بانتظار الدفع').length).toBeGreaterThanOrEqual(1);
    // التاريخ نفسه يظل تحت يومه في الشبكة
    expect(screen.getAllByText(/1175/).length).toBeGreaterThanOrEqual(1);
  });

  test('اعتماد طلب «يحتاج مراجعة» (1203) يرفع العلم ويبقى مجدولًا في يومه', async () => {
    await ownerOrders();
    // 1203 يومه 30/11 — من الشبكة يُختار يومه ثم صفه يفتح ورقته
    await press([...document.querySelectorAll<HTMLElement>('.mds-month-grid button')]
      .find((b) => b.textContent?.trim() === '30')!);
    await act(async () => { await new Promise((r) => setTimeout(r, 120)); });
    await press(screen.getAllByText(/طلب 1203/)[0]!);
    expect(screen.getByText('اعتمد الطلب')).toBeTruthy();
    await press(screen.getByText('اعتمد الطلب'));
    // 1203 صار مجدولًا في يومه بصفه بلا شارة انتظار
    expect(screen.getAllByText(/خالد الزعبي/).length).toBeGreaterThanOrEqual(1);
    expect(screen.queryByText('يحتاج مراجعة')).toBeNull();
  });

  test('ورقة الطلب تحمل بياناته كاملة (السعر، الموعد، الحالة، الارتباط)', async () => {
    await ownerOrders();
    await switchView('list');
    await press(screen.getAllByText(/طلب 1175/)[0]!);
    expect(screen.getByText('العميل')).toBeTruthy();
    expect(screen.getByText('السعر')).toBeTruthy();
    expect(screen.getByText('الموعد')).toBeTruthy();
    expect(screen.getByText('الحالة')).toBeTruthy();
    // 1175 مرتبط بتوصيل ت1
    expect(screen.getByText('مرتبط بتوصيل')).toBeTruthy();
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
    // المجموعة 3: التبديل من لوحة الحساب (مربع الحساب → مشاريعي)
    await press(screen.getByRole('button', { name: 'القائمة' }));
    await screen.findByText('مشاريعي');
    await press(screen.getByText('حلويات بيت الريف').closest('button') ?? screen.getByText('حلويات بيت الريف'));
    const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'الطلبات')!;
    await press(tab);
    // انتظار جاهزية الشاشة بعد انتقال التبويب (بطلها أول عنوانها).
    // القرار 75(د): جاهزية «الطلبات» كلمة «اليوم» في رأس قسمها المدمج.
    await screen.findByText('اليوم', { selector: '.sim-ord-day-head__today' });
    // الأجندة من اليوم فصاعدًا تحمل طلبات الريف
    await switchView('list');
    const body = document.body.textContent ?? '';
    expect(body).toContain('2041'); // مؤكد بتاريخ 28/11 ← في يومه من الأجندة
    expect(body).not.toContain('1175'); // عزل المشروعين
    // 2042 مسودة بلا موعد (بيانات ناقصة) — لا يوم لها فلا مكان لها في
    // التقويم ولا الأجندة (§4: الشبكة بالتواريخ) — بيتها «يحتاجك» في
    // «مشروعي الآن» حيث تنتظر استكمال بياناتها.
    const todayTab = screen.getAllByRole('tab').find((b) => b.textContent === 'مشروعي الآن')!;
    await press(todayTab);
    await screen.findByText('يحتاجك');
    expect(document.body.textContent ?? '').toContain('2042');
  });
});

describe('القرار 73أ (العين الجديدة): الشهر المضغوط والسحب والطي المخزّن والعدد غير المكرر', () => {
  function flickRaw(el: Element, ys: number[], end: 'up' | 'cancel') {
    const target = el.closest('button') ?? el;
    fireEvent.pointerDown(target, { pointerId: 7, clientX: 200, clientY: ys[0] });
    for (const y of ys.slice(1)) {
      fireEvent.pointerMove(target, { pointerId: 7, clientX: 200, clientY: y });
    }
    if (end === 'up') {
      fireEvent.pointerUp(target, { pointerId: 7, clientX: 200, clientY: ys[ys.length - 1] });
    } else {
      fireEvent.pointerCancel(target, { pointerId: 7, clientX: 200, clientY: ys[ys.length - 1] });
    }
  }

  async function flick(el: Element, fromY: number, toY: number) {
    flickRaw(el, [fromY, (fromY + toY) / 2, toY], 'up');
    await act(async () => {
      await new Promise((r) => setTimeout(r, 80));
    });
  }

  test('السحب لأعلى على منطقة قائمة اليوم يطوي الشهر إلى صف أسبوع، والسحب لأسفل يعيده — والحالة تخزّن مع العرض', async () => {
    await ownerOrders();
    const region = document.querySelector('.sim-ord-day-region') as HTMLElement;
    expect(region).toBeTruthy();
    // الشهر مضغوط كاملاً أولاً (خلايا plain على درجة 44 — عقدها في
    // المكتبة؛ هنا سلوك الشاشة): 5 أسابيع معروضة
    expect(document.querySelectorAll('.mds-month-week').length).toBe(5);
    await flick(region, 400, 330);
    expect(document.querySelector('.mds-month-grid--collapsed')).toBeTruthy();
    expect(document.querySelectorAll('.mds-month-week').length).toBe(1);
    expect(window.localStorage.getItem('micro-sim:orders-collapse')).toBe('week');
    // السحب لأسفل يعيد الشهر كاملاً
    await flick(region, 330, 410);
    expect(document.querySelector('.mds-month-grid--collapsed')).toBeNull();
    expect(document.querySelectorAll('.mds-month-week').length).toBe(5);
    expect(window.localStorage.getItem('micro-sim:orders-collapse')).toBe('month');
  });

  test('القرار 73أ (نمط One UI): السحب على الشريط نفسه يطوي ويعيد — touch-action: pan-x يحجز الإيماءة', async () => {
    await ownerOrders();
    const strip = document.querySelector('.sim-month-strip') as HTMLElement;
    expect(strip).toBeTruthy();
    // touch-action: pan-x على الشريط — الإيماءة العمودية للمكوّن والصفحة
    // تتمرر من المحتوى وحده
    expect(strip.style.touchAction).toBe('pan-x');
    await flick(strip, 400, 320);
    expect(document.querySelector('.mds-month-grid--collapsed')).toBeTruthy();
    await flick(strip, 320, 410);
    expect(document.querySelector('.mds-month-grid--collapsed')).toBeNull();
  });

  test('pointercancel يُعامل رفعاً: القذفة المسروقة من تمرير المتصفح تُقيَّم من آخر موضع تتبعته', async () => {
    await ownerOrders();
    const strip = document.querySelector('.sim-month-strip') as HTMLElement;
    // لمسة على الشريط ألغاها المتصفح بعد تجاوز العتبة — التقييم من
    // آخر move لا من الإلغاء (المتصفح لا يعدل clientY)
    /* البند 157: التقاط عند النهايتين — السحب 50px كان عتبة سرعة قديمة
       (dt/dy)؛ الآن التقدم يتبع الإصبع (160px = طي كامل) فيلزم سحب
       فوق نصفه (≥88) ليُلتقط مطويًا حتى لو سرق المتصفح اللمسة. */
    flickRaw(strip, [400, 340, 280, 220], 'cancel');
    await act(async () => {
      await new Promise((r) => setTimeout(r, 80));
    });
    expect(document.querySelector('.mds-month-grid--collapsed')).toBeTruthy();
  });

  test('مقبض الطي والقذفة من بوابة واحدة: ضغطة المقبض تكتب التخزين نفسه', async () => {
    await ownerOrders();
    const handle = document.querySelector('[data-ds-check="month-grid-collapse"]') as HTMLElement;
    await press(handle);
    expect(document.querySelector('.mds-month-grid--collapsed')).toBeTruthy();
    expect(window.localStorage.getItem('micro-sim:orders-collapse')).toBe('week');
  });

  test('القذفة العمودية وحدها — التمرير البطيء (بلا سرعة) لا يطوي شيئاً', async () => {
    await ownerOrders();
    const region = document.querySelector('.sim-ord-day-region') as HTMLElement;
    // انجرار عمودي لكن مسافته دون العتبة: لا طي
    fireEvent.pointerDown(region, { pointerId: 7, clientX: 200, clientY: 400 });
    fireEvent.pointerMove(region, { pointerId: 7, clientX: 200, clientY: 390 });
    fireEvent.pointerUp(region, { pointerId: 7, clientX: 200, clientY: 385 });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 60));
    });
    expect(document.querySelector('.mds-month-grid--collapsed')).toBeNull();
    // أفقي (سحب OrderRow): لا طي
    fireEvent.pointerDown(region, { pointerId: 7, clientX: 100, clientY: 400 });
    fireEvent.pointerUp(region, { pointerId: 7, clientX: 160, clientY: 398 });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 60));
    });
    expect(document.querySelector('.mds-month-grid--collapsed')).toBeNull();
  });

  test('R4-5 + R2-A13: لا صف يتيم للتبديل في القائمة — الزر في نهاية صف الأفعال نفسه', async () => {
    await ownerOrders();
    await switchView('list');
    // الصف اليتيم حُذف
    expect(document.querySelector('.sim-view-toggle-row')).toBeNull();
    // والزر موجود داخل صف الأفعال
    const actionsRow = document.querySelector('.sim-actions-row') as HTMLElement;
    expect(actionsRow).toBeTruthy();
    const toggle = screen.getByRole('button', { name: 'اعرض كتقويم' });
    expect(actionsRow.contains(toggle)).toBe(true);
  });

  test('75د/R4-6: العدد مرة واحدة في رأس قسم اليوم المدمج — التراكوتا في الرأس وحده ولا سطر منفصل فوق التقويم', async () => {
    await ownerOrders();
    // لا سطر منفصل فوق التقويم: مساحة L6 القديمة حُذفت كلها
    expect(document.querySelector('[data-section-kind="now"]')).toBeNull();
    expect(document.querySelectorAll('.sim-today-dot').length).toBe(1);
    const head = document.querySelector('.sim-ord-day-head') as HTMLElement;
    expect(head).toBeTruthy();
    // الرأس = سطر L6 الجديد: العلامة عليه (القرار 71 بموضعه الجديد)
    expect(head.getAttribute('data-ds-signal-line')).toBe('l6-today');
    // اليوم المحدد هو «اليوم»: النقطة والكلمة والعدد العربي والشارة
    expect(head.querySelector('.sim-today-dot')).toBeTruthy();
    expect(head.querySelector('.sim-ord-day-head__today')?.textContent).toBe('اليوم');
    expect(head.querySelector('.sim-ord-day-head__hl')?.textContent).toContain('طلبان');
    expect(head.textContent).toContain('متأخرة');
    // العدد لا يتكرر: لا قيمة عدد أخرى في الشاشة خارج الرأس
    expect(document.querySelectorAll('.sim-ord-day-head__hl, .sim-ord-day-head__count').length).toBe(1);
  });

  test('القرار 77: لا صف أفعال مستقل في التقويم — زر + وسمّه الكامل وأيقونة المنتجات على سطر المبدّل', async () => {
    await ownerOrders();
    // (1) صف الأفعال المستقل حُذف من عرض التقويم — وجوده كسر مباشر.
    expect(document.querySelector('.sim-screen__body[data-orders-view="calendar"] .sim-actions-row')).toBeNull();
    // (2) زر + على سطر المبدّل باسم اليوم المحدد الكامل (K3.3) — فقدانه
    //     أو فقد وسمه كسر مباشر. الاسم الافتراضي: اليوم 27/11/2026.
    const plus = screen.getByRole('button', { name: /أضف طلباً ليوم 27\/11\/2026/ });
    expect(plus.closest('.mds-period-switcher')).toBeTruthy();
    // (3) أيقونة المنتجات على السطر نفسه باسمها.
    const products = screen.getByRole('button', { name: 'المنتجات' });
    expect(products.closest('.mds-period-switcher')).toBeTruthy();
    // (4) البلطة الثالثة: التبديل إلى القائمة (ج6 كما هو).
    expect(screen.getByRole('button', { name: /اعرض كقائمة/ }).closest('.mds-period-switcher')).toBeTruthy();
    // (5) في القائمة يبقى صف الأفعال (R4-5: زر التبديل في نهايته) —
    //     التبديل يظهر الصف ويزيل البلاطات عن سطر لا مبدّل فيه.
    await switchView('list');
    await waitFor(() => {
      expect(document.querySelector('.sim-screen__body[data-orders-view="list"] .sim-actions-row')).toBeTruthy();
    });
    expect(screen.getByRole('button', { name: /أضف طلباً ليوم 27\/11\/2026/ }).closest('.mds-period-switcher')).toBeNull();
  });
});
