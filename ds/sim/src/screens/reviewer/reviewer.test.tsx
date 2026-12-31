/**
 * SA7د — the reviewer's three screens (§5.1 المراجع / م1 §6.5): the queue at
 * its ReviewQueueItem places with the DecisionCard place per item, the
 * reports and the driver approval, behind the three-tab TabBar.
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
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

/** Renders and enters the reviewer role → «المراجعة». */
async function enterReviewer() {
  renderApp();
  await press(screen.getByText('مراجعة المنصة'));
}

describe('SA7د — the reviewer screens (§5.1)', () => {
  test('المراجعة: the queue oldest-first — real rows that open the decision sheets', async () => {
    await enterReviewer();
    expect(screen.getAllByText('المراجعة').length).toBeGreaterThanOrEqual(2); // header + tab
    // §5.2.8: ع3 (5 hours) then ع8 (3 hours, first listing) then ع4-تعديل —
    // المرحلة 3: الصفوف ReviewQueueItem الحقيقية تفتح ورقة القرار.
    const queue = document.querySelectorAll('.mds-review-queue-item');
    expect(queue.length).toBe(3);
    expect(screen.getByText('خبز صاج طازج — ربطة 10')).toBeTruthy();
    // السطر الثاني مقسوم: caption «إعلان جديد 1.500 د مخبز الأصيل للجملة»
    // (moneyText وفق قرار 25: بلا تقريب — فلوس الع3 1500 تظهر «1.500»)
    //  (بلا فواصل — البند 104: الوحدة الملحومة أعرض من عمود caption على f200)
    //  والعمر نهاية الصف «منذ 5 ساعات» (ReviewQueueItem الحقيقي)
    expect(screen.getByText('إعلان جديد 1.500 د مخبز الأصيل للجملة')).toBeTruthy();
    expect(screen.getByText(/منذ 5 ساعات/)).toBeTruthy();
    expect(screen.getByText('مقلوبة مجمدة — صينية 4 أشخاص')).toBeTruthy();
    expect(screen.getByText('كعك بالسمسم — كيس 1 كغ')).toBeTruthy();
    await press(screen.getByText('خبز صاج طازج — ربطة 10'));
    // ورقة القرار الحقيقية (DecisionCard): بنود التحقق + اتصال + اعتمد/ارفض
    expect(screen.getByText('أجريت اتصال التحقق')).toBeTruthy();
    expect(screen.getByText('اعتمد العرض')).toBeTruthy();
    expect(screen.getByText('ارفض العرض')).toBeTruthy();
    expect(document.querySelector('[data-ds-check="decision-card"]')).toBeTruthy();
    expect(document.querySelector('[data-sim-later]')).toBeNull();
  });

  test('البلاغات: ع6 with its most-common reason — the row opens أبقِ/أوقف', async () => {
    await enterReviewer();
    // القرار 49: شارة العدد تسبق الاسم في نص زر التبويب — المطابقة بلاحقة.
    const tab = screen.getAllByRole('tab').find((b) => b.textContent?.endsWith('البلاغات'))!;
    await press(tab);
    expect(screen.getByText(/قماش ساتان أبيض — لفّة 25 م/)).toBeTruthy();
    expect(screen.getByText(/السبب الأكثر تكرارًا: معلومات مضللة/)).toBeTruthy();
    expect(screen.getByText('3 بلاغات')).toBeTruthy();
    await press(screen.getByText(/قماش ساتان أبيض — لفّة 25 م/));
    expect(screen.getByText('أبقِ الإعلان')).toBeTruthy();
    expect(screen.getByText('أوقف الإعلان')).toBeTruthy();
    expect(screen.getAllByText('معلومات مضللة').length).toBeGreaterThanOrEqual(1); // السبب في القائمة خلف الورقة وفي صفوفها
  });

  test('السائقون (A-05): كل السائقين بالدليل — الصف يفتح سجل السائق (A-06)', async () => {
    await enterReviewer();
    const tab = screen.getAllByRole('tab').find((b) => b.textContent?.endsWith('السائقون'))!;
    await press(tab);
    // الدليل كاملاً بحالاته (مواصفة A-05 + R4-31): عمر وسائد ومهند —
    // والفلتر يفتح على «الكل» (عنوان «كل السائقين» يصدق من أول نظرة)،
    // وخلية «الحالة ▾» في سطر النتيجة بلا اختيار بعد.
    expect(screen.getAllByText(/عمر الزعبي/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/سائد الحوراني/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByRole('button', { name: /الحالة/ })).toBeTruthy();
    // «قيد المراجعة»: مهند المتقدم في طابور A-02 يظهر هنا بحالته.
    await press(screen.getByRole('button', { name: /الحالة/ }));
    await press(screen.getByRole('option', { name: /قيد المراجعة/ }));
    expect(screen.getAllByText(/مهند العامري/).length).toBeGreaterThanOrEqual(1);
    // الاختيار أغلق القائمة — إعادة فتحها للمسح من أول خيار (الكل).
    await press(screen.getByRole('button', { name: 'الحالة، قيد المراجعة' }));
    await press(screen.getByRole('option', { name: 'الكل' }));
    await press(screen.getAllByText(/سائد الحوراني/)[0]!);
    // A-06 سجل السائق: رأسه بترقيمه وتبويباه.
    expect(screen.getByText(/السائق 1055/)).toBeTruthy();
    expect(screen.getByText(/الحجوزات \(/)).toBeTruthy();
    expect(screen.getByText(/التقييمات \(/)).toBeTruthy();
    expect(screen.getByText('نبّه')).toBeTruthy();
    expect(screen.getByText('أوقف السائق')).toBeTruthy();
  });

  test('السائقون (A-05, البند 149): صف السائق بلا صورة لا يحمل علامة كيان — أيقونة على مربّع العلامة فتبقى المحاذاة (C5/القرار 33 + 13.37)', async () => {
    await enterReviewer();
    const tab = screen.getAllByRole('tab').find((b) => b.textContent?.endsWith('السائقون'))!;
    await press(tab);
    // مهند D-1061 بلا صورة عمدًا (DRIVERS_WITHOUT_PHOTO): صفه التشغيلي
    // لا يحمل EntityMark — الحرف يكرر الاسم المكتوب بجانبه (C5)،
    // والاستثناء في القرار 33 للصورة وحدها.
    const mohandRow = screen.getByText(/مهند العامري/).closest('button')!;
    expect(mohandRow.querySelector('.mds-entity-mark')).toBeNull();
    // ويبدأ صفه بأيقونة ProfileIcon على مربّع عرض العلامة 44
    // (sim-driver-lead-icon — حل الوكيل الرابع في القرار 76 ب3:
    // الفتحة تمتد بمحتواها فتبقى نصوص الصفوف على خط واحد 13.37).
    expect(mohandRow.querySelector('.sim-driver-lead-icon')).not.toBeNull();
    // والسائقون ذوو الصور (عمر وسائد من DELIVERY-PHOTOS-R4) تحتفظ
    // صفوفهم بالعلامة-الصورة المسموحة استثناءً.
    const saedRow = screen.getByText(/سائد الحوراني/).closest('button')!;
    expect(saedRow.querySelector('.mds-entity-mark')).not.toBeNull();
    const omarRow = screen.getByText(/عمر الزعبي/).closest('button')!;
    expect(omarRow.querySelector('.mds-entity-mark')).not.toBeNull();
  });

  test('A-02/A-03: يزن — من «طلبات السائقين» إلى مراجعته بوثائقه وقرارها', async () => {
    await enterReviewer();
    const tab = screen.getAllByRole('tab').find((b) => b.textContent?.includes('التوصيل'))!; // R4-27: الشارة تلحق عدد المهام قبل الاسم
    await press(tab);
    // A-01: صف «طلبات السائقين» يفتح A-02.
    await press(screen.getByText('طلبات السائقين'));
    expect(screen.getAllByText(/يزن القضاة/).length).toBeGreaterThanOrEqual(1);
    // شارة التكرار حقيقية: لوحة يزن مسجّلة لسائد (بيانات البذرة نفسها) —
    // هاتف يزن رقم المالك المشترك فلا يميّزه (قرار المالك)، والتمييز
    // بالمعرّف واللوحة.
    expect(screen.getByText('تكرار')).toBeTruthy();
    await press(screen.getAllByText(/يزن القضاة/)[0]!);
    // A-03 بترتيب ر-أ1: تنبيه التكرار أولًا، ثم المعلومات، ثم الوثائق الثلاث.
    expect(screen.getByText(/مسجّل لسائق آخر/)).toBeTruthy();
    expect(screen.getByText('الهاتف')).toBeTruthy();
    expect(screen.getAllByText(/الهوية/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/رخصة القيادة/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/إثبات المركبة/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('اتصل')).toBeTruthy();
    // «اقبل السائق» لا يعمل حتى تُقبل كل الوثائق.
    expect(screen.getByText('افحص كل وثائقه وقبلها قبل قبول السائق.')).toBeTruthy();
  });

  test('the reviewer has no notifications — the real EmptyState', async () => {
    await enterReviewer();
    await press(screen.getByRole('button', { name: 'الإشعارات' }));
    expect(screen.getByText('ستظهر الإشعارات هنا.')).toBeTruthy();
    expect(document.querySelector('[data-sim-later="NotificationCenter"]')).toBeNull();
  });
});
