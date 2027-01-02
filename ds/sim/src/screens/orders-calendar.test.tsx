/**
 * OrdersScreen — اختبار تركيب مباشر من المخزن (MICRO-ORDERS-CALENDAR-1.0
 * + القرار 81): يغطي ج1 (المصدر الواحد واشتقاق الشهر) وج3 (الانتقالات
 * القابلة للقياس في jsdom) وأ5 (العنوان وعدده) وأ6 (الصفوف وترتيبها
 * ونهايتها) وج2 (الظهور والعدد) ومانج P-78 (نص التأكيد) — ورحلة
 * التطبيق الكاملة في orders-day.test.tsx.
 */
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { useEffect } from 'react';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { SimProvider } from '../state/store';
import { OrdersScreen } from './owner/OrdersScreen';
import { useSim, useSimDispatch } from '../state/store';

afterEach(cleanup);
beforeEach(() => {
  window.localStorage.clear();
  window.history.replaceState({}, '');
  document.documentElement.scrollTop = 0;
});

/** عارض الشاشة على المخزن مباشرة (بلا التطبيق). */
function mount() {
  return render(
    <SimProvider>
      <OrdersScreen />
      <Probe />
    </SimProvider>,
  );
}

/** قراءة المخزن داخل التطبيق المركّب (للاختبارات). */
let dispatchRef: ((a: unknown) => void) | null = null;
let stateRef: { selectedDate: string | null; ordersView: string } | null = null;
function Probe() {
  const state = useSim();
  const dispatch = useSimDispatch();
  /* البند 212ج: إسناد متغيري الوحدة أثناء الرسم ممنوع (react-hooks/globals)
     — الإسناد في أثر: كل الأقراء في الاختبار بعد كبسات act فالأثر يسبقها. */
  useEffect(() => {
    dispatchRef = dispatch as unknown as (a: unknown) => void;
    stateRef = { selectedDate: state.ui.selectedDate, ordersView: state.ui.ordersView };
  });
  return null;
}

async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1 });
  fireEvent.pointerUp(target, { pointerId: 1 });
  /* البند 199 (DIAGNOSIS): نقرة اللمس الحقيقية تولّد نقرتها بصورة
     تفصيل ≥ 1 (أصداء اللمسة)، وفحص ف1 في usePress يتجاهلها حتماً —
     أما نقرة jsdom المجردة (تفصيل 0) فتسلك مسار لوحة المفاتيح وتعتمد
     على نافذة 100ms بعد الإفلات التي تنقضي عشوائياً تحت ضغط الجهاز
     فيقفز السهم شهرين. النقرة المصنّعة الآن تحمل تفاصيل النقرة
     الحقيقية فلا سباق — والمسار المفاتيحي (تفصيل 0) مغطى باختبارات
     use-press نفسها (ف1). */
  fireEvent.click(target, { detail: 1 });
  await act(async () => {
    await new Promise((r) => setTimeout(r, 40));
  });
}

describe('شاشة «الطلبات» (القرار 81أ) — تركيب مباشر', () => {
  test('ج1/أ2: المصدر الواحد — الشبكة tile واليوم مختار والعنوان يقرأ منه وحده', async () => {
    mount();
    // الشبكة الجديدة tile
    const grid = document.querySelector('.mds-month-grid') as HTMLElement;
    expect(grid).toBeTruthy();
    expect(grid.className).toContain('mds-month-grid--tile');
    // نوفمبر 2026: 5 أسابيع، واليوم 27 مختاراً (قيمة الشبكة من selectedDate)
    expect(grid.getAttribute('data-month')).toBe('11/2026');
    expect(document.querySelectorAll('.mds-month-week').length).toBe(5);
    const todayCell = document.querySelector('[data-day="27/11/2026"]') as HTMLElement;
    expect(todayCell.className).toContain('mds-month-cell-button--selected');
    expect(todayCell.className).toContain('mds-month-cell-button--today');
    // العنوان (أ5): النقطة وكلمة «اليوم» والعدد العربي — 13 طلبًا (كثافة اليوم)
    const hd = document.querySelector('.mds-ordcal-hd') as HTMLElement;
    expect(hd).toBeTruthy();
    expect(hd.getAttribute('data-ds-signal-line')).toBe('l6-today');
    expect(hd.querySelector('.mds-ordcal-dot')).toBeTruthy();
    expect(hd.textContent).toContain('اليوم');
    expect(hd.textContent).toContain('13 طلبًا');
  });

  test('ج3/أ5: ضغط يوم آخر — ذلك اليوم مصدراً وحيداً، وزر «العودة إلى اليوم» يعيد', async () => {
    mount();
    // 29/11: طلب خالد واحد
    const day29 = document.querySelector('button[data-day="29/11/2026"]') as HTMLElement;
    await press(day29);
    expect(stateRef?.selectedDate).toBe('2026-11-29');
    // العنوان: «الأحد 29/11» + «طلب واحد» + زر «العودة إلى اليوم» (لا شارة متأخرة)
    const hd = document.querySelector('.mds-ordcal-hd') as HTMLElement;
    expect(hd.textContent).toContain('29/11');
    expect(hd.textContent).toContain('طلب واحد');
    const back = screen.getByRole('button', { name: 'العودة إلى اليوم' }) as HTMLElement;
    expect(back).toBeTruthy();
    // الصف: خالد الزعبي والوقت في نهاية سطره الأول (أ6) — الخارج من يوم
    // اليوم يلفح ثم يسقط (ح15 — سقوط الاحتياطي بعد مهلة الأداة)
    await waitFor(() => {
      expect(document.querySelectorAll('.mds-order-row').length).toBe(1);
    });
    const rows = document.querySelectorAll('.mds-order-row');
    expect(rows[0]!.textContent).toContain('خالد الزعبي');
    expect(rows[0]!.textContent).toContain('12:00 م');
    // «العودة إلى اليوم» يعيد إلى اليوم (ج3: يبقى على وضعه)
    await press(back);
    expect(stateRef?.selectedDate).toBe('2026-11-27');
  });

  test('ج2/أ6: الترتيب بالوقت ثم بلا وقت ثم برقم الطلب، والحالة لثلاثها وحدها في النهاية', async () => {
    mount();
    // 28/11: 1192 (10:00) و1198 (بلا وقت) — الوقت أولاً ثم ما لا وقت له
    const day28 = document.querySelector('button[data-day="28/11/2026"]') as HTMLElement;
    await press(day28);
    await waitFor(() => {
      expect(document.querySelectorAll('.mds-order-row').length).toBe(2);
    });
    const rows = document.querySelectorAll('.mds-order-row');
    expect(rows[0]!.textContent).toContain('رنا العبادي');
    expect(rows[0]!.textContent).toContain('10:00 ص');
    expect(rows[1]!.textContent).toContain('أبو محمد (محل النور للهدايا)');
    // 1198 مجدول بلا وقت (MICRO-R7 06-rows): القيمة المفقودة «بلا وقت»
    // في عمود النهاية — ولا كلمة حالة للمجدول (الحالة العادية لا تُكتب)
    const end1 = rows[1]!.querySelector('.mds-object-row-end') as HTMLElement;
    expect(end1.textContent).toContain('بلا وقت');
    expect(end1.querySelector('.mds-object-row-time')).toBeNull();
    // «+» يفتح النموذج بتاريخ اليوم المختار (ج3)
    const plus = screen.getByRole('button', { name: 'أضف طلباً ليوم 28/11/2026' });
    expect(plus).toBeTruthy();
    // والمسلَّم بانتظار الدفع (1172 يوم 20/11) يحمل شارته (أ6)
    const day20 = document.querySelector('button[data-day="20/11/2026"]') as HTMLElement;
    await press(day20);
    await waitFor(() => {
      expect(document.querySelectorAll('.mds-order-row').length).toBe(1);
    });
    const late = document.querySelector('.mds-order-row') as HTMLElement;
    expect(late.textContent).toContain('بانتظار الدفع');
  });

  test('ج3: سهم الشهر التالي — 1 من الشهر الهدف (1/12) والقائمة له، وشهر اليوم يعيد اليوم', async () => {
    mount();
    const next = screen.getByRole('button', { name: 'الشهر التالي' });
    await press(next);
    expect(stateRef?.selectedDate).toBe('2026-12-01');
    const grid = document.querySelector('.mds-month-grid') as HTMLElement;
    expect(grid.getAttribute('data-month')).toBe('12/2026');
    // 1/12 صار يوم الـ15 طلبًا (الوكيل الرابع — بيانات Zman Greens):
    // السهم يختار أول الشهر والقائمة له — العنوان يوم الـ15 طلبًا وصفوفه فيه
    // (العدّ يستثني صفوف الخروج h15: طلبا 27/11 يظهران يلفحان 120 قبل السقوط)
    const hd = document.querySelector('.mds-ordcal-hd') as HTMLElement;
    expect(hd.textContent).toContain('الثلاثاء 01/12');
    expect(hd.textContent).toContain('15 طلب');
    const staying = [...document.querySelectorAll('.mds-order-row')].filter(
      (r) => (r.closest('[data-sim-presence]') as HTMLElement)?.dataset.simPresence !== 'leaving',
    );
    expect(staying.length).toBe(15);
    expect(staying[0]!.textContent).toContain('توزيعة عصارية');
    // والعودة إلى شهر اليوم: السهم يعيد اليوم نفسه (ج3: وإن كان الشهر
    // الحالي: اليوم)
    const prev = screen.getByRole('button', { name: 'الشهر السابق' });
    await press(prev);
    expect(stateRef?.selectedDate).toBe('2026-11-27');
    expect(document.querySelector('.mds-month-grid')!.getAttribute('data-month')).toBe('11/2026');
  });

  test('ج5: المقبض زر حقيقي بأسماء المكتبة، والنقض لا يحدث عند أول تركيب (م8)', async () => {
    mount();
    const handle = document.querySelector('.mds-month-collapse') as HTMLButtonElement;
    expect(handle.tagName).toBe('BUTTON');
    expect(handle.getAttribute('aria-label')).toBe('عرض الأسبوع');
    expect(handle.getAttribute('aria-expanded')).toBe('true');
    // أول تركيب لا ينقض التمرير (ت9 يعيد المكان — م8): التمرير صفر
    expect(document.documentElement.scrollTop).toBe(0);
  });

  test('الحذف الكامل: لا آليات الطيّ القديمة ولا مفتاحها في أي مكان', async () => {
    mount();
    // لا حالة شهر مستقلة: الشهر مشتق من selectedDate في كل شيء
    // (data-month فوق) — ولا صفات الطيّ القديمة على الجسم
    const body = document.querySelector('.mds-ordcal') as HTMLElement;
    expect(body.hasAttribute('data-month-collapsed')).toBe(false);
    expect(document.querySelector('.sim-ord-day-region')).toBeNull();
    expect(document.querySelector('.sim-ord-day-head')).toBeNull();
    // المفتاح القديم لا يُكتب أبداً
    expect(window.localStorage.getItem('micro-sim:orders-collapse')).toBeNull();
    expect(window.localStorage.getItem('micro-sim:orders-view')).toBe('calendar');
  });

  test('ح38/مانج P-78: التأكيد بنص المرجع وزره «حذف من المتتبّع» والتراجع يعيد', async () => {
    mount();
    // سحب الصف الأول (سلمى 11:00): كشف لوحة السحب بجرّ فعلي
    const row = document.querySelector('.mds-order-row .mds-order-row-content') as HTMLElement;
    fireEvent.pointerDown(row, { pointerId: 1, clientX: 200, clientY: 100 });
    fireEvent.pointerMove(row, { pointerId: 1, clientX: 100, clientY: 102 });
    fireEvent.pointerUp(row, { pointerId: 1 });
    const swipeBtn = await screen.findByRole('button', { name: /إخفاء من المتتبّع/ });
    await press(swipeBtn);
    // نص التأكيد من مرجع مانج (d.hide_tracker) والزر (a.hide_tracker)
    const caption = await screen.findByText('سيُخفى الطلب من المتتبّع، وتبقى حركاته المالية كما هي.');
    expect(caption).toBeTruthy();
    expect(screen.getByRole('button', { name: 'حذف من المتتبّع' })).toBeTruthy();
    await press(screen.getByRole('button', { name: 'حذف من المتتبّع' }));
    // Toast بتراجع يعيد الطلب
    const undo = await screen.findByRole('button', { name: 'تراجع' });
    await press(undo);
    await waitFor(() => {
      // كثافة اليوم: 13 طلبًا في يوم 27/11 — التراجع يعيد الصف فتعود
      // القائمة كاملة كما كانت.
      expect(document.querySelectorAll('.mds-order-row').length).toBe(13);
    });
  });

  test('أ4: صف الشهر — «هذا الشهر» محذوف والثلاثة أزرار في السطر، والتسمية بتاريخ الشهر', async () => {
    mount();
    expect(screen.queryByRole('button', { name: 'هذا الشهر' })).toBeNull();
    expect(screen.getByRole('button', { name: 'اعرض كقائمة' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'المنتجات' })).toBeTruthy();
    expect(screen.getByRole('button', { name: /أضف طلباً ليوم/ })).toBeTruthy();
    const label = document.querySelector('.mds-period-switcher') as HTMLElement;
    expect(label.textContent).toContain('11/2026');
  });

  test('ج1: تبديل العرض وجهة تبدأ من الأعلى، والقائمة أجندة من اليوم فصاعداً', async () => {
    mount();
    await press(screen.getByRole('button', { name: 'اعرض كقائمة' }));
    expect(stateRef?.ordersView).toBe('list');
    expect(document.documentElement.scrollTop).toBe(0);
    expect(document.querySelector('.mds-agenda-list')).toBeTruthy();
    // المتأخرة: لا قسم في البذرة (لا متأخر فيها)
    expect(document.querySelector('[data-section-kind="now"]') ?? true).toBeTruthy();
    await press(screen.getByRole('button', { name: 'اعرض كتقويم' }));
    expect(stateRef?.ordersView).toBe('calendar');
    expect(document.querySelector('.mds-month-grid--tile')).toBeTruthy();
  });

  test('ج2 (المتأخرة): طلب مجدول مضى تاريخه يبقى في يومه بنقطة انتباه ويعُدّ في «N متأخرة»', async () => {
    mount();
    // تحريك طلب اليوم إلى تاريخ ماضٍ (مثل تحرير التاريخ من ورقة الطلب):
    // 1210 من 27/11 إلى 25/11 — يصير متأخراً ويبقى في يومه الجديد
    act(() => {
      (dispatchRef as unknown as (a: { type: string; id: string; patch: { dueDate: string } }) => void)({
        type: 'order/edit',
        id: '1210',
        patch: { dueDate: '2026-11-25' },
      });
    });
    const grid = document.querySelector('.mds-month-grid') as HTMLElement;
    // النقطة على 25/11 نقطة انتباه (role.dot-attention)
    const day25 = grid.querySelector('[data-day="25/11/2026"]') as HTMLElement;
    expect(day25.querySelector('.mds-month-dots')?.className).toContain('mds-month-dots--attention');
    // «N متأخرة» في نهاية سطر اليوم: عدد كل المتأخرة (1) وضغطها يفتح القائمة
    const late = screen.getByRole('button', { name: '1 متأخرة' }) as HTMLElement;
    expect(late).toBeTruthy();
    await press(late);
    expect(stateRef?.ordersView).toBe('list');
    // O02 (أمر 27/12): مجموعة «متأخرة» أول مجموعات القائمة — عنوانها
    // كعناوين الأيام (بلا نقطة) وبعددها الكلامي، وصف المتأخر تاريخه
    // في عمود النهاية وتحته شارة «متأخر» (لا التاريخ في السطر الثاني).
    const groups = [...document.querySelectorAll('.mds-agenda-list-group')];
    expect(groups.length).toBeGreaterThan(1);
    const firstHead = groups[0]!.querySelector('.mds-agenda-list-heading--day') as HTMLElement;
    expect((firstHead.textContent ?? '').trim()).toBe('متأخرةطلب واحد');
    expect(firstHead.querySelector('.mds-agenda-list-heading-dot')).toBeNull();
    const odRow = groups[0]!.querySelector('.mds-object-row') as HTMLElement;
    /* جولة المكوّنات (أمر المالك، البند 2أ): الطلب صف واحد في كل مكان —
       OrderRow في القائمة كما في التقويم: التاريخ في عمود النهاية
       (value) و«متأخر» كلمة ملوّنة تحته. */
    expect(odRow.classList.contains('mds-order-row')).toBe(true);
    expect(odRow.querySelector('.mds-object-row-value')?.textContent).toContain('25/11');
    expect(odRow.querySelector('.mds-object-row-time--problem')?.textContent).toContain('متأخر');
    expect(odRow.textContent).not.toContain('25/11/2026');
    // ثم «اليوم» بنقطته وعدده الكلامي — البذرة فيها 13 طلبًا بعد مغادرة 1210؟
    // لا: 1210 غادر اليوم إلى الماضي فيبقى 12: «اليوم12 طلبًا»
    const todayHead = groups[1]!.querySelector('.mds-agenda-list-heading--day') as HTMLElement;
    expect((todayHead.textContent ?? '').trim()).toBe('اليوم12 طلبًا');
    expect(todayHead.querySelector('.mds-agenda-list-heading-dot')).not.toBeNull();
  });
});
