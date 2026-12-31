/**
 * جولة المستخدم — the orders day works end to end: creating the ر3.1 order
 * with its exact values (سلمى الحوراني، 45، غدًا 28/11، 4:00 م)، delivering
 * 1175 from its sheet (ر3.3)، approving the «يتطلب مراجعة» order 1203، the
 * honest blocked-save help, and the time parsing. Real UI throughout.
 *
 * المجموعة 2 (MAIN-SCREENS-1.1 §4): الطلبات طريقتا عرض لنفس الشاشة —
 * التقويم الافتراضي (شبكة المربعات واليوم المحدد تحته) والقائمة أجندة
 * من اليوم فصاعدًا؛ بلا رقاقات فلتر (أزيلت بقرار المواصفة 4.3 —
 * اختباراها القديمان رحلا معها)، واختيار الأيام من الشبكة أو من المواعيد.
 */
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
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
  // للطلاء وحده) — واللمس الحقيقي يولّد click بصورة تفصيل ≥ 1 (أصداء
  // اللمسة) فنطلقه كذلك: فحص ف1 في usePress يتجاهله حتماً (البند 199 —
  // تفصيل 0 كان يسلك مسار المفاتيح ويعتمد على نافذة 100ms تنقضي
  // عشوائياً تحت الضغط)، وclick الأصلي عند البلاطات يعمل كما هو.
  fireEvent.click(target, { detail: 1 });
  await act(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
}


/** صف حزب داخل ورقة منتقي العميل المفتوحة (الخلفية خلفها تكرر الأسماء). */

/** يوم من شبكة شهر داخل ورقة منتقي التاريخ (الشبكة في الشاشة نفسها
 *  خلف الورقة تحمل اليوم نفسه — فالاختيار محصور بورقة المنتقي). */

/** زر من ورقة مفتوحة بالاسم الظاهر — أزرار الشاشة خلفها تحمل النص
 *  نفسه (شبكة الشهر والخط الزمني يرقمان أيامها وساعاتها) فالاختيار
 *  محصور بالورقة العليا. */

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
  await press(screen.getByText('Zman Greens'));
  const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'الطلبات')!;
  await press(tab);
  // انتظار جاهزية الشاشة نفسها (انتقال التبويب يركّبها بعد اللمسة) —
  // القرار 81أ: جاهزية «الطلبات» كلمة «اليوم» في عنوان اليوم الجديد
  // (العنوان 48 دائماً والعدد بجانبه).
  await screen.findByText('اليوم', { selector: '.sim-ordcal-hd__today' });
}

/** بلاطة التبديل بين طريقتي العرض (4.1) — اسمها حسب الوجهة؛ تُنتظر
 *  جاهزتها (تركيب الشاشة خلف الانتقال). */
async function switchView(to: 'list' | 'calendar') {
  const name = to === 'list' ? 'اعرض كقائمة' : 'اعرض كتقويم';
  await press(await screen.findByRole('button', { name }));
}

describe('جولة المستخدم — الطلبات تعمل من أولها لآخرها', () => {
test('بند 1 + المجموعة 2: التقويم الافتراضي بمربعات tile (القرار 81أ)، وبلاطة التبديل نفس الشاشة، ورجوع أندرويد يعود للقائمة', async () => {
  await ownerOrders();
  // §4.3: التقويم هو الافتراضي — مبدّل الشهر وحده وشبكة tile تحته،
  // وبلاطة «اعرض كقائمة» في نهاية المبدّل. لا WeekStrip هنا (4.3).
  expect(document.querySelector('[data-sim-orders-view="calendar"]')).toBeTruthy();
  expect(document.querySelector('.mds-period-switcher')).toBeTruthy();
  expect(document.querySelector('.mds-month-grid--tile')).toBeTruthy();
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
  // بلاطة القائمة: نفس الشاشة — أجندة من اليوم (تبديل فوري بلا طبقات
  // تلاشي: رسم الطيّ حتمي لا يعيش إعادة تركيب طبقة خارجة — موثق
  // في رأس الشاشة).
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
  expect(await screen.findByText('لا توجد طلبات في هذا اليوم', {}, { timeout: 2000 })).toBeTruthy();
  expect(screen.queryByRole('button', { name: 'طلب جديد لهذا اليوم' })).toBeNull();
  // K3.3: الضغط يفتح نموذج P-60 بتاريخ اليوم المحدد نفسه — اليوم
  // 24/11 قبل اليوم (27/11) فبيع مباشر: سؤال التحصيل بلفظه
  // (t.collected_now)، والزر الأساسي «حفظ وتم التسليم».
  await press(screen.getByRole('button', { name: 'أضف طلباً ليوم 24/11/2026' }));
  await act(async () => { await new Promise((r) => setTimeout(r, 150)); });
  expect(screen.getByText('بيع أو طلب')).toBeTruthy();
  expect(screen.getByText('هل حصّلت مبلغاً الآن؟')).toBeTruthy();
  expect(screen.getByRole('button', { name: 'حفظ وتم التسليم' })).toBeTruthy();
});

  test('ر3.1: طلب جديد لسلمى 45 د غدًا (نموذج P-60)', async () => {
    await ownerOrders();
    await press(screen.getByRole('button', { name: 'أضف طلباً ليوم 27/11/2026' }));
    // نموذج «بيع أو طلب» P-60 (القرار 80ب — حل محل NewOrderSheet):
    // بند نصي بسعر، ثم غداً، ثم اسم العميل، ثم «حفظ».
    await press(screen.getByRole('button', { name: 'إضافة منتج' }));
    const search = (await screen.findByPlaceholderText('اكتب اسم المنتج أو الوصف')) as HTMLInputElement;
    fireEvent.change(search, { target: { value: 'شمعة معطرة' } });
    // مطابقة تامة: وصف سابق من نوفمبر وطلبات يوم الـ15 معاً — نضغط
    // وصف البذرة نفسه
    await press(screen.getByRole('button', { name: 'شمعة معطرة — قارورة كونكريت' }));
    const priceField = screen.getByLabelText(/سعر البيع للوحدة/) as HTMLInputElement;
    fireEvent.change(priceField, { target: { value: '45' } });
    await press(screen.getByRole('button', { name: 'حفظ' }));
    // غداً تاريخ مستقبلي ← طلب، والعميل إجباري (concept §5.1).
    fireEvent.pointerDown(screen.getByRole('radio', { name: /غداً/ }));
    fireEvent.pointerUp(screen.getByRole('radio', { name: /غداً/ }));
    type(/اسم الزبون/, 'سلمى الحوراني');
    await press(screen.getByRole('button', { name: 'حفظ' }));
    // الطلب الجديد في أجندة القائمة (مجدول — أ2). القرار 83 (المنتج
    // أولاً): السطر الأول عنوان الطلب المشتق من البنود (اشتقاق النموذج
    // نفسه — بند 183: «1 قطعة فستان سهرة») والسطر الثاني اسم العميل
    // ثم رقم الطلب. البحث يجده باسم العميل كما كان.
    await switchView('list');
    expect(screen.getAllByText('1 قطعة شمعة معطرة — قارورة كونكريت').length).toBeGreaterThanOrEqual(1);
    /* جولة المكوّنات (البند 2أ): السطر الثاني بفاصلة «،» لا «·». */
    expect(document.body.textContent ?? '').toMatch(/سلمى الحوراني،\s?طلب/);
  });

  test('نموذج P-60 (MICRO-R8 البند 3): «أضف وقتاً» ثم الساعات السريعة، و«وقت آخر» بساعة الهاتف، و✕ يمسح الوقت والمدة معاً', async () => {
    await ownerOrders();
    await press(screen.getByRole('button', { name: 'أضف طلباً ليوم 27/11/2026' }));
    await act(async () => { await new Promise((r) => setTimeout(r, 150)); });
    expect(screen.getByRole('radio', { name: /اليوم/ })).toBeTruthy();
    // السعر بلا بنود فارغ وفيه «اكتب السعر» (لا 0.000) — وصفر كتبه
    // المستخدم يبقى صفراً.
    const total = screen.getByLabelText(/السعر النهائي/) as HTMLInputElement;
    expect(total.value).toBe('');
    expect(total.placeholder).toBe('اكتب السعر');
    fireEvent.change(total, { target: { value: '0' } });
    expect(total.value.startsWith('0')).toBe(true);
    fireEvent.change(total, { target: { value: '' } });
    // «أضف وقتاً» وحده؛ لا «أضف مدة» قبل الوقت.
    const addTime = screen.getByRole('button', { name: 'أضف وقتاً' });
    expect(screen.queryByRole('button', { name: 'أضف مدة' })).toBeNull();
    // لوح الساعات السريعة («أي ساعة؟») بمجموعاته الثلاث.
    await press(addTime);
    await act(async () => { await new Promise((r) => setTimeout(r, 150)); });
    expect(screen.getByRole('dialog', { name: 'أي ساعة؟' })).toBeTruthy();
    for (const g of ['صباحاً', 'بعد الظهر', 'مساءً']) {
      expect(screen.getAllByText(g).length).toBeGreaterThan(0);
    }
    // «وقت آخر»: ساعة الهاتف 16:30 ثم «اختر 4:30 م» يحفظ.
    const other = document.querySelector('.mds-time-other-input') as HTMLInputElement;
    fireEvent.change(other, { target: { value: '16:30' } });
    await act(async () => { await new Promise((r) => setTimeout(r, 60)); });
    await press(screen.getByRole('button', { name: 'اختر 4:30 م' }));
    await act(async () => { await new Promise((r) => setTimeout(r, 200)); });
    expect(screen.queryByRole('dialog', { name: 'أي ساعة؟' })).toBeNull();
    // سطر «وقت آخر» بمسافة عادية كما النموذج V05 («9:15 م»).
    expect(document.querySelector('.sim-order-time .mds-add-line--set')?.textContent).toMatch(/4:30[\s\u00A0]م/);
    // بعد الوقت تظهر «أضف مدة» (تُختار 45 دقيقة).
    await press(screen.getByRole('button', { name: 'أضف مدة' }));
    await act(async () => { await new Promise((r) => setTimeout(r, 150)); });
    await press(screen.getByRole('radio', { name: '45 دقيقة' }));
    await press(screen.getByRole('button', { name: 'اعتمد المدة' }));
    await act(async () => { await new Promise((r) => setTimeout(r, 200)); });
    expect(document.querySelector('.sim-order-time')?.textContent).toContain('45 دقيقة');
    // ✕ في حقل الوقت يمسح الوقت والمدة معاً.
    const timeClear = document.querySelector('.mds-time-field button[aria-label="مسح"]')!;
    await press(timeClear);
    await act(async () => { await new Promise((r) => setTimeout(r, 200)); });
    expect(document.querySelectorAll('.sim-order-time .mds-add-line--set').length).toBe(0);
    expect(document.querySelector('.mds-duration-field')).toBeNull();
    expect(screen.getByRole('button', { name: 'أضف وقتاً' })).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'أضف مدة' })).toBeNull();
  });

  test('بند 3 (الجولة 4 — MICRO-R8): الحفظ بالوقت والمدة يظهر في القائمة وصفحة الطلب ومشروعي الآن، والتعديل يمسحهما', async () => {
    await ownerOrders();
    await press(screen.getByRole('button', { name: 'أضف طلباً ليوم 27/11/2026' }));
    await act(async () => { await new Promise((r) => setTimeout(r, 150)); });
    // بند بسعر 30 — والطلب لغد (مجدول يظهر في قائمة الغد وقسم «طلبات
    // غداً» في مشروعي الآن؛ المكتمل لا يظهر في القوائم أصلاً).
    await press(screen.getByRole('button', { name: 'إضافة منتج' }));
    const search = (await screen.findByPlaceholderText('اكتب اسم المنتج أو الوصف')) as HTMLInputElement;
    fireEvent.change(search, { target: { value: 'تقصير عباءة' } });
    await act(async () => { await new Promise((r) => setTimeout(r, 60)); });
    await press(screen.getByRole('button', { name: /^تقصير عباءة/ }));
    const priceField = screen.getByLabelText(/سعر البيع للوحدة/) as HTMLInputElement;
    fireEvent.change(priceField, { target: { value: '30' } });
    await press(screen.getByRole('button', { name: 'حفظ' }));
    // غداً: رقاقة التاريخ.
    await press(screen.getByRole('radio', { name: /غداً/ }));
    // «أضف وقتاً» → ساعة سريعة 4:00 م، ثم «أضف مدة» → 45 دقيقة.
    await press(screen.getByRole('button', { name: 'أضف وقتاً' }));
    await act(async () => { await new Promise((r) => setTimeout(r, 150)); });
    await press(screen.getByRole('radio', { name: '4:00 مساءً' }));
    await act(async () => { await new Promise((r) => setTimeout(r, 200)); });
    await press(screen.getByRole('button', { name: 'أضف مدة' }));
    await act(async () => { await new Promise((r) => setTimeout(r, 150)); });
    await press(screen.getByRole('radio', { name: '45 دقيقة' }));
    await press(screen.getByRole('button', { name: 'اعتمد المدة' }));
    await act(async () => { await new Promise((r) => setTimeout(r, 200)); });
    await press(screen.getByRole('button', { name: 'حفظ' }).closest('button')!);
    await act(async () => { await new Promise((r) => setTimeout(r, 400)); });
    // القائمة: الصف الجديد يحمل الوقت والمدة معاً.
    await switchView('list');
    await act(async () => { await new Promise((r) => setTimeout(r, 200)); });
    const row = [...document.querySelectorAll('[data-ds-row]')].find((r) =>
      (r.textContent ?? '').includes('تقصير عباءة'),
    )!;
    expect(row.textContent).toContain('4:00\u00A0م');
    expect(row.textContent).toContain('45 دقيقة');
    // صفحة الطلب: سطرا الوقت والمدة في قسم التواريخ. الصف OrderRow في
    // القائمة والتقويم: ضغطه على محتواه (معالجات الضغط على العمود الداخلي).
    await press(row.querySelector('.mds-order-row-content') ?? row);
    await act(async () => { await new Promise((r) => setTimeout(r, 400)); });
    const sheet = [...document.querySelectorAll('.mds-sheet')].pop()!;
    const rows = [...sheet.querySelectorAll('.mds-object-row')];
    expect(rows.some((r) => (r.textContent ?? '').includes('وقت التسليم المخطط'))).toBe(true);
    expect(sheet.textContent).toContain('4:00\u00A0م');
    expect(sheet.textContent).toContain('45 دقيقة');
    // رجوع ثم «مشروعي الآن»: صف اليوم يحمل الوقت والمدة.
    const close = sheet.querySelector('button[aria-label="أغلق"]')!;
    await press(close);
    await act(async () => { await new Promise((r) => setTimeout(r, 300)); });
    const todayTab = screen.getAllByRole('tab').find((b) => b.textContent === 'مشروعي الآن')!;
    await press(todayTab);
    await act(async () => { await new Promise((r) => setTimeout(r, 400)); });
    const todayRow = [...document.querySelectorAll('.mds-order-row')].find((r) =>
      (r.textContent ?? '').includes('تقصير عباءة'),
    );
    expect(todayRow?.textContent).toContain('4:00\u00A0م');
    expect(todayRow?.textContent).toContain('45 دقيقة');
    // التعديل: صفحة الطلب → «إجراءات» → «تعديل»: النموذج يعرض الوقت
    // المحفوظ، و✕ يمسح الوقت والمدة معاً، والحفظ يُذهبهما من الطلب.
    const ordersTab = screen.getAllByRole('tab').find((b) => b.textContent === 'الطلبات')!;
    await press(ordersTab);
    await act(async () => { await new Promise((r) => setTimeout(r, 400)); });
    // العرض محفوظ (قائمة) — وإلا فبلاطة التبديل.
    if (!document.querySelector('[data-sim-orders-view="list"]')) await switchView('list');
    await act(async () => { await new Promise((r) => setTimeout(r, 200)); });
    const savedRow = [...document.querySelectorAll('[data-ds-row]')].find((r) =>
      (r.textContent ?? '').includes('تقصير عباءة'),
    )!;
    await press(savedRow.querySelector('.mds-order-row-content') ?? savedRow);
    await act(async () => { await new Promise((r) => setTimeout(r, 400)); });
    await press([...document.querySelectorAll('.mds-sheet')].pop()!.querySelector('button[aria-label="إجراءات"]')!);
    await act(async () => { await new Promise((r) => setTimeout(r, 200)); });
    await press(screen.getByRole('button', { name: 'تعديل' }));
    await act(async () => { await new Promise((r) => setTimeout(r, 300)); });
    const form = document.querySelector('.sim-order-form')!;
    expect(form.textContent).toMatch(/4:00[\s\u00A0]م/);
    expect(form.textContent).toContain('45 دقيقة');
    await press(form.querySelector('.mds-time-field button[aria-label="مسح"]')!);
    await act(async () => { await new Promise((r) => setTimeout(r, 200)); });
    expect(form.querySelectorAll('.mds-add-line--set').length).toBe(0);
    await press(screen.getByRole('button', { name: 'حفظ' }).closest('button')!);
    await act(async () => { await new Promise((r) => setTimeout(r, 400)); });
    // النموذج أُغلق وعاد إلى صفحة الطلب: بلا سطر وقت ولا مدة.
    expect(document.querySelector('.sim-order-form')).toBeNull();
    const page = [...document.querySelectorAll('.mds-sheet')].pop()!;
    expect([...page.querySelectorAll('.mds-object-row')].some((r) => (r.textContent ?? '').includes('وقت التسليم'))).toBe(false);
    expect(page.textContent).not.toContain('4:00\u00A0م');
    expect(page.textContent).not.toContain('45 دقيقة');
  }, 20_000);

  test('بند 4 (الجولة 4): «تم الحفظ» بعد الحفظ من النموذج، و«عرض» فيها تفتح الطلب نفسه', async () => {
    await ownerOrders();
    await press(screen.getByRole('button', { name: 'أضف طلباً ليوم 27/11/2026' }));
    await act(async () => { await new Promise((r) => setTimeout(r, 150)); });
    await press(screen.getByRole('button', { name: 'إضافة منتج' }));
    const search = (await screen.findByPlaceholderText('اكتب اسم المنتج أو الوصف')) as HTMLInputElement;
    fireEvent.change(search, { target: { value: 'صبار مزخرف' } });
    await act(async () => { await new Promise((r) => setTimeout(r, 60)); });
    await press(screen.getByRole('button', { name: 'صبار مزخرف — وصف نصي' }));
    const priceField = screen.getByLabelText(/سعر البيع للوحدة/) as HTMLInputElement;
    fireEvent.change(priceField, { target: { value: '20' } });
    await press(screen.getByRole('button', { name: 'حفظ' }));
    // طلب لغد (مجدول) — القطعة تظهر فوق Toast بعد إغلاق النموذج.
    await press(screen.getByRole('radio', { name: /غداً/ }));
    await press(screen.getByRole('button', { name: 'حفظ' }).closest('button')!);
    await act(async () => { await new Promise((r) => setTimeout(r, 400)); });
    const notice = document.querySelector('[data-ds-check="saved-notice"]');
    expect(notice).not.toBeNull();
    expect(screen.getByText('تم الحفظ')).toBeTruthy();
    // رقم الطلب الجديد من صف القائمة (أعلى رقم للمشروع +1).
    await switchView('list');
    await act(async () => { await new Promise((r) => setTimeout(r, 200)); });
    const row = [...document.querySelectorAll('[data-ds-row]')].find((r) =>
      (r.textContent ?? '').includes('صبار مزخرف'),
    )!;
    const num = /طلب (\d+)/.exec(row.textContent ?? '')![1]!;
    // «عرض»: صفحة الطلب نفسه الذي حُفظ للتو تُفتح فوق الشاشة.
    await press(screen.getByText('عرض'));
    await act(async () => { await new Promise((r) => setTimeout(r, 400)); });
    const sheet = [...document.querySelectorAll('.mds-sheet')].pop()!;
    expect(sheet.textContent).toContain(`طلب ${num}`);
    expect(sheet.textContent).toContain('صبار مزخرف');
    // القطعة تختفي مع «عرض» (فعل واحد).
    expect(document.querySelector('[data-ds-check="saved-notice"]')).toBeNull();
  });

  test('P-60: الحفظ معطّل بلا بنود، والسعر النهائي مجموعها', async () => {
    await ownerOrders();
    await press(screen.getByRole('button', { name: 'أضف طلباً ليوم 27/11/2026' }));
    await act(async () => { await new Promise((r) => setTimeout(r, 150)); });
    // بلا بنود لا حفظ (concept §5.1: بند واحد على الأقل).
    const save = screen.getByRole('button', { name: 'حفظ وتم التسليم' }).closest('button')!;
    expect(save.hasAttribute('disabled')).toBe(true);
    // بند نصي بسعر 30
    await press(screen.getByRole('button', { name: 'إضافة منتج' }));
    const search = (await screen.findByPlaceholderText('اكتب اسم المنتج أو الوصف')) as HTMLInputElement;
    fireEvent.change(search, { target: { value: 'تقصير عباءة' } });
    await act(async () => { await new Promise((r) => setTimeout(r, 60)); });
    await press(screen.getByRole('button', { name: /^تقصير عباءة/ }));
    const priceField = screen.getByLabelText(/سعر البيع للوحدة/) as HTMLInputElement;
    fireEvent.change(priceField, { target: { value: '30' } });
    await press(screen.getByRole('button', { name: 'حفظ' }));
    // السعر النهائي 30 (مجموع البنود) والحفظ جاهز (اليوم — بيع مباشر
    // بلا عميل مع «المبلغ كاملاً»).
    const total = screen.getByLabelText(/السعر النهائي/) as HTMLInputElement;
    expect(total.value).toContain('30');
    const saveBtn = screen.getByRole('button', { name: 'حفظ وتم التسليم' }).closest('button')!;
    expect(saveBtn.hasAttribute('disabled')).toBe(false);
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
    // الورقة أُغلقت، وصف المواعيد يحمل شارة الحالة الجديدة
    // (الطلب يظل يومه حتى يُحصَّل)
    expect(screen.getAllByText('مُسلّم – بانتظار الدفع').length).toBeGreaterThanOrEqual(1);
    // التاريخ نفسه يظل تحت يومه في الشبكة
    expect(screen.getAllByText(/1175/).length).toBeGreaterThanOrEqual(1);
  });

  // اختبار «اعتماد الطلب» حُذف: القرار 80 ألغى needsReview و«اعتمد الطلب»
  // من شاشات المالك — الزر الأساسي للمجدول «تم التسليم» (P-21 الجديدة).

  // «ورقة الطلب تحمل بياناته» حُذف: الصفحة الجديدة P-21 (OrderPage) تغطي
  // بياناتها وأزرارها في OrderPage.test (الأقسام الإحدى عشر + PaymentProgress + السجل).

  test('ا-12: طلبا حلويات بيت الريف يظهران بعد التبديل وطلبا ياسمين يختفيان', async () => {
    // كانا عاشقين في ثابت REEF.orders ولا يقرأهما أحد — شاشة الطلبات بعد
    // التبديل كانت فارغة رغم أن البيانات موجودة (جولة المستخدم، لمس حقيقي).
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('Zman Greens'));
    // المجموعة 3: التبديل من لوحة الحساب (مربع الحساب → مشاريعي)
    await press(screen.getByRole('button', { name: 'القائمة' }));
    await screen.findByText('مشاريعي');
    await press(screen.getByText('حلويات بيت الريف').closest('button') ?? screen.getByText('حلويات بيت الريف'));
    const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'الطلبات')!;
    await press(tab);
    // انتظار جاهزية الشاشة بعد انتقال التبويب (بطلها أول عنوانها).
    // القرار 81أ: جاهزية «الطلبات» كلمة «اليوم» في عنوانها الجديد.
    await screen.findByText('اليوم', { selector: '.sim-ordcal-hd__today' });
    // المواعيد من اليوم فصاعدًا تحمل طلبات الريف
    await switchView('list');
    const body = document.body.textContent ?? '';
    expect(body).toContain('2041'); // مؤكد بتاريخ 28/11 ← في يومه من المواعيد
    expect(body).not.toContain('1175'); // عزل المشروعين
    // 2042 مسودة بلا موعد (بيانات ناقصة) — لا يوم لها فلا مكان لها في
    // التقويم ولا المواعيد (§4: الشبكة بالتواريخ) — بيتها «يتطلب إجراءً» في
    // «مشروعي الآن» حيث تنتظر استكمال بياناتها.
    const todayTab = screen.getAllByRole('tab').find((b) => b.textContent === 'مشروعي الآن')!;
    await press(todayTab);
    await screen.findByText('يتطلب إجراءً');
    expect(document.body.textContent ?? '').toContain('2042');
  });
});

describe('القرار 81أ (MICRO-ORDERS-CALENDAR): الطيّ من تمرير الصفحة وحده، والحذف الكامل للآلية القديمة', () => {
  test('مقبض المكتبة زر بأسمائها، والآلية القديمة ميتة بلا كتابة أبداً', async () => {
    await ownerOrders();
    // المقبض زر المكتبة الحقيقي (ج5) — أسماؤه من قائمة نصوص المكتبة
    const handle = document.querySelector('[data-ds-check="month-grid-collapse"]') as HTMLElement;
    expect(handle.tagName).toBe('BUTTON');
    expect(handle.getAttribute('aria-label')).toBe('عرض الأسبوع');
    expect(handle.getAttribute('aria-expanded')).toBe('true');
    // لا صنف مطوي ثنائي بعد اليوم (ج1: المطوي من التمرير لا متغير مستقل)
    expect(document.querySelector('.mds-month-grid--collapsed')).toBeNull();
    // مفتاح التخزين القديم لا يُكتب أبداً (حُذف حذفاً كاملاً لا تعطيلاً)
    expect(window.localStorage.getItem('micro-sim:orders-collapse')).toBeNull();
    // ولا منطقة القذفة القديمة ولا صفاتها ولا شريطها
    expect(document.querySelector('.sim-ord-day-region')).toBeNull();
    expect(document.querySelector('.sim-screen__body[data-month-collapsed]')).toBeNull();
    expect(document.querySelector('.sim-month-strip')).toBeNull();
  });

  test('الطيّ يتبع تمرير الصفحة (ب2): الحدث يرسم القص مباشرة بلا قذفة مخصوصة', async () => {
    await ownerOrders();
    // jsdom بلا تخطيط (الصفوف صفرية الارتفاع) — الحساب الكامل في
    // اختبارات المكتبة (useMonthFold) وفي المتصفح. هنا عقد الشاشة:
    // الشبكة tile والقص مكتوب من التركيب الأول.
    const grid = document.querySelector('.mds-month-grid') as HTMLElement;
    expect(grid.className).toContain('mds-month-grid--tile');
    expect(document.documentElement.scrollTop).toBe(0);
    // والتمرير نفسه يرسم (مستمع المحرك على النافذة — ت7)
    await act(async () => {
      document.documentElement.scrollTop = 88;
      window.dispatchEvent(new Event('scroll'));
      await new Promise((r) => setTimeout(r, 90));
    });
    expect(grid.style.getPropertyValue('--mds-month-clip')).not.toBe('');
    document.documentElement.scrollTop = 0;
  });

  test('أمر 27/12 (O02): شريط الأدوات نفسه في العرضين — لا صف أفعال نصي، والتبديل لا يحرّك إلا أيقونة الزر الأخير', async () => {
    await ownerOrders();
    // الصف اليتيم حُذف، وصف الأزرار النصية («أضف طلباً لليوم»/«المنتجات») معه:
    // القائمة تفتح على صف الأدوات نفسه (الشهر بسهميه ثم + الداكن فالمنتجات
    // فزر العرض) — مبدّل واحد لا زرين نصيين.
    expect(document.querySelector('.sim-view-toggle-row')).toBeNull();
    const toolsRow = () => document.querySelector('.sim-ordcal-tools');
    // مواضع الأزرار قبل التبديل — MICRO-R7 (2/09 §ب، قرار المالك
    // «اليمين هو التالي»): «التالي» أولاً على اليمين و«السابق» آخره،
    // ووسط الشريط زر الرجوع لليوم (onToday إلى backToToday — srNow
    // «{label}، العودة إلى اليوم» كما النموذج).
    const posBefore = [...document.querySelectorAll('.sim-ordcal-tools button')]
      .map((b) => b.getAttribute('aria-label'));
    expect(posBefore).toEqual(['الشهر التالي', '11/2026، العودة إلى اليوم', 'الشهر السابق', 'أضف طلباً ليوم 27/11/2026', 'المنتجات', 'اعرض كقائمة']);
    await switchView('list');
    // نفس الصف ما زال في مكانه (لا صف يتيم ولا أزرار نصية)
    expect(document.querySelector('.sim-ordcal-tools')).toBe(toolsRow());
    expect(document.querySelector('.sim-actions-row')).toBeNull();
    expect(document.querySelector(".sim-screen__body[data-sim-orders-view='list'] .sim-ordcal-tools")).toBeTruthy();
    // والزر الأخير وحده بدل أيقونته وعنوانه
    const posAfter = [...document.querySelectorAll('.sim-ordcal-tools button')]
      .map((b) => b.getAttribute('aria-label'));
    expect(posAfter).toEqual(['الشهر التالي', '11/2026، العودة إلى اليوم', 'الشهر السابق', 'أضف طلباً ليوم 27/11/2026', 'المنتجات', 'اعرض كتقويم']);
    const toggle = screen.getByRole('button', { name: 'اعرض كتقويم' });
    expect(toggle.closest('.mds-period-switcher')).toBeTruthy();
  });

  test('75د/R4-6 (بقرار 81أ): العدد مرة واحدة في عنوان اليوم — التراكوتا في العنوان وحده، و«N متأخرة» إن وُجدت وحدها', async () => {
    await ownerOrders();
    // لا سطر منفصل فوق التقويم: مساحة L6 القديمة حُذفت كلها
    expect(document.querySelector('[data-section-kind="now"]')).toBeNull();
    expect(document.querySelectorAll('.sim-today-dot').length).toBe(1);
    const head = document.querySelector('.sim-ordcal-hd') as HTMLElement;
    expect(head).toBeTruthy();
    // العنوان = النقطة وكلمة «اليوم» بالتراكوتا والعدد العربي ثانوي
    // (أ5) — وحدة إشارة واحدة بعلامة l6-today (الفحص 34)
    expect(head.getAttribute('data-ds-signal-line')).toBe('l6-today');
    expect(head.querySelector('.sim-today-dot')).toBeTruthy();
    expect(head.querySelector('.sim-ordcal-hd__today')?.textContent).toBe('اليوم');
    // كثافة اليوم (26/12/2026): 13 طلبًا — العدد العربي للجملة
    expect(head.querySelector('.sim-ordcal-hd__count')?.textContent).toContain('13 طلبًا');
    // القرار 4: شارة «لا متأخرة» حُذفت — لا كلمة «متأخرة» حين لا
    // متأخر في البيانات (البذرة لا متأخر فيها)، ولا شارة إطلاقاً
    expect(head.textContent).not.toContain('متأخرة');
    // العدد لا يتكرر: لا قيمة عدد أخرى في الشاشة خارج العنوان
    expect(document.querySelectorAll('.sim-ordcal-hd__count').length).toBe(1);
  });

  test('القرار 77: لا صف أفعال مستقل في العرضين — الأزرار الثلاثة على سطر المبدّل دائماً', async () => {
    await ownerOrders();
    // (1) صف الأفعال المستقل حُذف من عرض التقويم — وجوده كسر مباشر.
    expect(document.querySelector(".sim-screen__body[data-sim-orders-view='calendar'] .sim-actions-row")).toBeNull();
    // (2) زر + على سطر المبدّل باسم اليوم المحدد الكامل (K3.3) — فقدانه
    //     أو فقد وسمه كسر مباشر. الاسم الافتراضي: اليوم 27/11/2026.
    const plus = screen.getByRole('button', { name: /أضف طلباً ليوم 27\/11\/2026/ });
    expect(plus.closest('.mds-period-switcher')).toBeTruthy();
    // (3) أيقونة المنتجات على السطر نفسه باسمها.
    const products = screen.getByRole('button', { name: 'المنتجات' });
    expect(products.closest('.mds-period-switcher')).toBeTruthy();
    // (4) البلطة الثالثة: التبديل إلى القائمة (ج6 كما هو).
    expect(screen.getByRole('button', { name: /اعرض كقائمة/ }).closest('.mds-period-switcher')).toBeTruthy();
    // (5) في القائمة يبقى الشريط نفسه بالأزرار الثلاثة نفسها (O02):
    //     زر + ما زال على سطر المبدّل — الشريط واحد في العرضين.
    await switchView('list');
    await waitFor(() => {
      expect(document.querySelector(".sim-screen__body[data-sim-orders-view='list'] .sim-ordcal-tools")).toBeTruthy();
    });
    expect(screen.getByRole('button', { name: /أضف طلباً ليوم 27\/11\/2026/ }).closest('.mds-period-switcher')).toBeTruthy();
  });

  test('O02 (أمر 27/12): عناوين مجموعات القائمة — متأخرة أولاً، واليوم بنقطته وعدده الكلامي بلا تاريخ، وغداً، فاليوم والتاريخ، والكمية في نهاية العنوان لا تُقص', async () => {
    await ownerOrders();
    await switchView('list');
    const heads = [...document.querySelectorAll('.mds-agenda-list-heading--day')];
    expect(heads.length).toBeGreaterThan(0);
    const texts = heads.map((h) => (h.textContent ?? '').trim());
    // البذرة لا متأخر فيها: أول عنوان «اليوم» (لا «متأخرة»)، بلا تاريخ،
    // وعدده كلامي عربي: 13 طلبًا
    expect(texts[0]).toBe('اليوم13 طلبًا');
    // «اليوم» بالنقطة واللون (hl)، ولا نقطة لغيره
    expect(heads[0]!.querySelector('.mds-agenda-list-heading-dot')).not.toBeNull();
    expect(heads[0]!.querySelector('.mds-agenda-list-hl')?.textContent).toBe('اليوم');
    // غداً بلا تاريخ وبعدده الكلامي
    expect(texts).toContain('غداًطلبان');
    // الأيام البعيدة باسم اليوم والتاريخ بلا سنة
    expect(texts.some((t) => t.startsWith('الأحد 29/11'))).toBe(true);
    // الكمية × 600 أول سطر الوصف في طلبها في القائمة (البندان 215
    // و216 بعد MICRO-R7 القسم 5 — الكمية في السطر الثاني)
    const row600 = [...document.querySelectorAll('.mds-object-row')]
      .find((r) => (r.textContent ?? '').includes('600'));
    expect(row600).toBeTruthy();
    /* OrderRow (البند 2أ): الكمية أول أجزاء السطر الثاني (caption). */
    expect(row600!.querySelector('.mds-object-row-caption')?.textContent).toContain('× 600');
  });

  /* أمر المالك 27/12 الجزء 2 (القائمة مع البحث) والجزء 3 (شريط 320) —
   * عقد CSS لا يُقاس في jsdom (التثبيت والالتفاف من المتصفح) فيثبّت
   * بالقواعد نفسها، والقياس الحي في tools/orders_row_check.py على
   * البناء في الحالتين (المفتاح مفتوحاً ومطفأً):
   * (1) داخل صفحة البحث لا شريط سياق داخل حاوية التمرير فحجزه في
   *     مواضع التثبيت يصفر — وإلا دُفع صف الأدوات لأسفل ورسم عنوان
   *     «اليوم» فوقه فاختفى الشريط كله.
   * (2) قائمة المواعيد بسياق رسم معزول — عنوانها المثبّت (z=sticky
   *     نفسه لصف الأدوات، وبعده في DOM) يمرّ تحت الصف أثناء التمرير
   *     فلا يرسم فوقه.
   * (3) على 320 لا يلتف صف الأدوات (O03 سطر واحد 56): فجوة المبدّل
   *     وحدها هي كل الفارق، فتُصفّر دون 360. */
  test('أمر 27/12 ج2/ج3: عقد CSS — صف الأدوات داخل صفحة البحث لا يختفي، وعلى 320 سطر واحد', () => {
    const css = readFileSync(join(__dirname, '../sim.css'), 'utf8');
    // (1) حجز الشريط يصفر داخل مضيف البحث
    expect(css).toMatch(/\.sim-screen--searchnext \.sim-ordcal \{\s*--sim-ordcal-bar-h: 0px;\s*\}/);
    // (2) القائمة معزولة الرسم فعناوينها تحت صف الأدوات دائماً —
    //     جولة المكوّنات (أمر المالك، البند 3): العقد صار خيار `tight`
    //     في المكوّن نفسه (AgendaList.css) والشاشة تستعمله؛ لا قاعدة
    //     خارجية في sim.css تغيّر المواعيد بعد اليوم.
    const agendaCss = readFileSync(join(__dirname, '../../../src/components/AgendaList/AgendaList.css'), 'utf8');
    expect(agendaCss).toMatch(/\.mds-agenda-list--tight \{[^}]*isolation: isolate;/s);
    expect(agendaCss).toMatch(/\.mds-agenda-list--tight \.mds-agenda-list-group \{\s*gap: 0;/);
    // (3) على 320: السطر واحد كما في O03 — الشريط وحيد الحجم في المكوّن
    //     نفسه بلا فجوة أصلاً (mds-period-switcher--bar، MICRO-R7 §ب)؛
    //     قاعدة sim.css القديمة كانت ميتة بعده (القياس قبل/بعد: 48
    //     وسطر واحد على 320 بلا قاعدة)، فحُذفت بلا خيار.
    const periodCss = readFileSync(join(__dirname, '../../../src/components/PeriodSwitcher/PeriodSwitcher.css'), 'utf8');
    expect(periodCss).toMatch(/\.mds-period-switcher--bar \{\s*gap: 0;\s*\}/);
    // والشاشة تطلب خيار المواعيد لا قاعدة من خارجها
    const screen = readFileSync(join(__dirname, 'owner/OrdersScreen.tsx'), 'utf8');
    expect(screen).toMatch(/<AgendaList\s+tight\s/);
    expect(css).not.toMatch(/\.sim-ordcal(?:-tools)? \.(?:mds-agenda-list|mds-period-switcher|mds-order-row|mds-agenda-list-group)/);
  });
});
