/**
 * dashboardNext.test.tsx — رحلة «لوحة المؤشرات» القادمة خلف المفتاح
 * (design-kit/4-dashboard — أمر المالك 27/12/2026): المفتاح يُفتح داخل
 * هذا الملف وحده (vi.mock) فلا أثر له على main. D01 اللوحة الكاملة
 * بأرقامها من بذرة المحاكاة، والمقارنة مع «المالية» للفترة نفسها
 * («الرصيد المتاح» = بطل «المالية»، و«لك» و«عليك» = بطاقتيها)، وD02
 * المبالغ مخفية (‎?dash=hidden والتبديل حي)، وD03 شهر فيه خسارة
 * (‎?dash=loss — حزيران 2026 من البذرة)، وD04 مشروع جديد بلا حركات
 * (‎?dash=new)، وD05 بعد الضغط (يوم، وبند، وإنجاز)، والرجوع يعيد إلى
 * «مشروعي الآن».
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { App } from '../../App';
import type * as featureFlagsModule from '../../state/featureFlags';
import { SimProvider } from '../../state/store';
import { DEBTS, MOVEMENTS, SIM_TODAY, debtsSummary, totalBalance } from '../../data';
import { periodFigures, periodRange } from '../../indicators';
import { moneyText } from '../parts';

// البقية من الأصل (importOriginal): كل مفتاح جديد (MONEY_NEXT_READY،
// PANEL_NEXT_READY، …) يأتي بقيمته الحقيقية false فلا ينكسر الاختبار
// مع كل مفتاح يضيفه وكيل آخر — المقلوب هنا وحده DASHBOARD_NEXT_READY.
vi.mock('../../state/featureFlags', async (importOriginal) => ({
  ...(await importOriginal<typeof featureFlagsModule>()),
  DASHBOARD_NEXT_READY: true,
}));

afterEach(cleanup);
beforeEach(async () => {
  window.localStorage.clear();
  // الجذر بلا استعلام (نمط marketKit.states: العنوان فارغ والمسار
  // ثالث الوسائط — بلا مسار يبقى استعلام ‎?dash من اختبار سابق).
  window.history.replaceState({}, '', '/');
  await new Promise((r) => setTimeout(r, 25));
});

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

async function openDashboardFromToday() {
  renderApp();
  await press(screen.getByText('Zman Greens'));
  await press(screen.getByRole('button', { name: 'لوحة المؤشرات' }));
  await act(async () => {
    await new Promise((r) => setTimeout(r, 200));
  });
  expect(document.querySelector('[data-sim-screen-body="indicatorsNext"]')).not.toBeNull();
}

/** فتح اللوحة من مدخل القياس ‎?dash=... (بلا مدخل مستخدم). */
async function openByMeasure(query: string) {
  window.history.replaceState({}, '', query);
  renderApp();
  await act(async () => {
    await new Promise((r) => setTimeout(r, 300));
  });
  expect(document.querySelector('[data-sim-screen-body="indicatorsNext"]')).not.toBeNull();
}

/** خلية ChartQuad/الرسوم باسمها: النص مرسوم مرتين (الهالة والنص) فتؤخذ
 *  أول مطابقة — الخلية (li) واحدة للحالتي معاً. */
const cellOf = (label: string) => {
  const cell = screen.getAllByText(label)[0]?.closest('li');
  expect(cell).not.toBeNull();
  return cell!.textContent ?? '';
};

/* أرقام تشرين الثاني 2026 من البذرة (27/11/2026) — تُحسب هنا من دوال
   المحاكاة نفسها لا تُنسخ: مقارنة الشاشتين على الوجه نفسه. */
const monthRange = periodRange('month', SIM_TODAY, MOVEMENTS[0]!.date);
const month = periodFigures(
  { movements: MOVEMENTS, debts: DEBTS, orders: [], funds: [], today: SIM_TODAY },
  monthRange,
  { unknownOpening: false },
);
const cashText = moneyText(totalBalance(MOVEMENTS));
const forYouText = moneyText(debtsSummary(DEBTS).forYou);
const againstYouText = moneyText(debtsSummary(DEBTS).againstYou);
/* مبيعات آخر 7 أيام من الحساب نفسه (REV: التسليم والبيع المباشر —
   الدفعات المقدمة ليست مبيعات). */
const last7 = Array.from({ length: 7 }, (_, i) => {
  const d = new Date(`${SIM_TODAY}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + i - 6);
  return d.toISOString().slice(0, 10);
});
const salesWeek = last7.reduce(
  (s, d) =>
    s + periodFigures(
      { movements: MOVEMENTS, debts: DEBTS, orders: [], funds: [], today: SIM_TODAY },
      { start: d, end: d },
      { unknownOpening: false },
    ).sales,
  0,
);
const salesAvgText = moneyText(Math.round(salesWeek / 7 / 1000) * 1000);

describe('«لوحة المؤشرات» القادمة خلف المفتاح', () => {
  test('زر «المؤشرات» في «مشروعي الآن» يفتحها، والرجوع يعيد إلى الشاشة نفسها', async () => {
    await openDashboardFromToday();
    expect(screen.getByText('ربحك هذا الشهر')).toBeTruthy();

    await press(screen.getByRole('button', { name: 'رجوع إلى مشروعي الآن' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 200));
    });
    expect(document.querySelector('[data-sim-screen-body="today"]')).not.toBeNull();
  }, 30000);

  test('مدخل القياس ‎?dash=normal يفتحها بلا مدخل مستخدم', async () => {
    await openByMeasure('?dash=normal');
    expect(screen.getByText('ربحك هذا الشهر')).toBeTruthy();
  }, 30000);

  test('D01: أرقام اللوحة من بذرة المحاكاة — البطل والأقسام الثمانية', async () => {
    await openDashboardFromToday();

    // البطل: ربح الشهر من periodFigures، وجملة الفرق عن تشرين الأول.
    expect(document.querySelector('.sim-dash-hero-big')?.textContent).toContain(
      moneyText(month.netProfit),
    );
    expect(screen.getByText(/أعلى من الشهر الماضي بـ/)).toBeTruthy();
    expect(document.querySelector('.sim-dash-hero-two')?.textContent).toContain(
      moneyText(month.netSales),
    );

    // مالك: الرصيد المتاح = مجموع الصناديق، و«لك» و«عليك» من الخطوط المفتوحة.
    expect(cellOf('الرصيد المتاح')).toContain(cashText);
    expect(cellOf('لك')).toContain(forYouText);
    expect(cellOf('عليك')).toContain(againstYouText);
    expect(cellOf('مصروف يومي')).toContain('17');
    expect(cellOf('الطلب الواحد')).toContain('238');

    // يتطلب إجراءً: أقرب دفعة، والطلبات المسلّمة بلا دفع، وأكثر مصروف زاد.
    expect(screen.getByText('دفعة عليك بعد 4 أيام')).toBeTruthy();
    expect(screen.getByText(/45.000 د لإيجار المحل/)).toBeTruthy();
    expect(screen.getByText('طلب واحد سُلّم ولم يُدفع')).toBeTruthy();
    expect(screen.getByText(/بقي لك 187.500 د/)).toBeTruthy();
    expect(screen.getByText('المواد والتغليف زاد 46%')).toBeTruthy();

    // مبيعات آخر 7 أيام: المجموع والمعدل والنسبة عن الأسبوع الماضي.
    expect(document.querySelector('.sim-dash-sales-total')?.textContent).toContain(moneyText(salesWeek));
    expect(document.querySelector('.sim-dash-sales-side')?.textContent).toContain(salesAvgText);
    expect(screen.getByText('66%')).toBeTruthy();

    // طلباتك هذا الشهر: 17 قادمة، و0 متأخرة، و1 بانتظار الدفع، و2 مكتملة.
    expect(cellOf('المجموع')).toContain('20');
    expect(cellOf('قادمة')).toContain('17');
    expect(cellOf('متأخرة')).toContain('0');
    expect(cellOf('بانتظار الدفع')).toContain('1');
    expect(cellOf('مكتملة')).toContain('2');

    // أين يذهب مالك: المجموع في الوسط، وبنود تشرين الثاني.
    expect(screen.getByText('مصاريف الشهر')).toBeTruthy();
    expect(document.querySelector('.mds-chart-ring-total')?.textContent).toContain('460.000');
    expect(screen.getByText('أدوات')).toBeTruthy();

    // إنجازك هذا الشهر: المكعبات الأربعة بنسبها.
    expect(screen.getByText('سلّمت')).toBeTruthy();
    expect(screen.getByText('بالموعد')).toBeTruthy();
    expect(screen.getByText('سدّدت')).toBeTruthy();
    expect(screen.getByText('حصّلت')).toBeTruthy();

    // التفاصيل: المداخل الأربعة.
    expect(screen.getByText('قائمة الدخل')).toBeTruthy();
    expect(screen.getByText('الأكثر مبيعاً')).toBeTruthy();
    expect(screen.getByText('الأكثر ربحاً')).toBeTruthy();
    expect(screen.getByText('المركز المالي')).toBeTruthy();
  }, 45000);

  test('المقارنة مع «المالية»: «الرصيد المتاح» = بطلها، و«لك» و«عليك» = بطاقتيها — وربح الشهر = قائمة الدخل', async () => {
    await openDashboardFromToday();
    const dashCash = cellOf('الرصيد المتاح');
    const dashForYou = cellOf('لك');
    const dashAgainst = cellOf('عليك');
    const dashProfit = document.querySelector('.sim-dash-hero-big')?.textContent ?? '';

    // «المالية» بالتبويب نفسه: من الشاشات الفرعية نرجع أولاً (شريط
    // التبويبات على الرئيسيات وحدها)، ثم التبويب.
    await press(screen.getByRole('button', { name: 'رجوع إلى مشروعي الآن' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 300));
    });
    await press(screen.getAllByRole('tab').find((b) => b.textContent === 'المالية')!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 300));
    });
    const financeHero = document.querySelector('.mds-hero-surface')?.textContent ?? '';
    expect(financeHero).toContain(cashText);
    // MICRO-R7 (2/08): «لك» و«عليك» قطعتا MoneyQuad في «فلوسك».
    const forYouTile = screen.getByText('لك').closest('.mds-money-quad-cell')?.textContent ?? '';
    const againstTile = screen.getByText('عليك').closest('.mds-money-quad-cell')?.textContent ?? '';
    expect(forYouTile).toContain(forYouText);
    expect(againstTile).toContain(againstYouText);

    // الأرقام نفسها التي عرضتها اللوحة (المقارنة على الوجه لا على المصدر).
    expect(dashCash).toContain(cashText);
    expect(dashForYou).toContain(forYouText);
    expect(dashAgainst).toContain(againstYouText);

    // «قائمة الدخل» (قائمة الدخل): صافي الربح = رقم البطل.
    await press(screen.getAllByRole('tab').find((b) => b.textContent === 'مشروعي الآن')!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 300));
    });
    await press(screen.getByRole('button', { name: 'لوحة المؤشرات' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 300));
    });
    expect(document.querySelector('.sim-dash-hero-big')?.textContent).toContain(moneyText(month.netProfit));
    expect(dashProfit).toContain(moneyText(month.netProfit));
    await press(screen.getByText('قائمة الدخل'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 300));
    });
    expect(document.querySelector('[data-sim-screen-body="incomeList"]')).not.toBeNull();
    const statement = document.querySelector('[data-sim-screen-body="incomeList"]')?.textContent ?? '';
    expect(statement).toContain('صافي الربح');
    expect(statement).toContain(moneyText(month.netProfit));
  }, 45000);

  test('D02 (‎?dash=hidden): المبالغ نقاط، والتبديل بالعين حي', async () => {
    await openByMeasure('?dash=hidden');

    // البطل والبطاقات: «••••» مكان كل مبلغ.
    expect(document.querySelector('.sim-dash-hero-big')?.textContent).toContain('••••');
    expect(cellOf('الرصيد المتاح')).toContain('••••');
    expect(cellOf('لك')).toContain('••••');
    expect(document.querySelector('.sim-dash-sales-total')?.textContent).toContain('••••');
    // محور المبيعات بلا أرقام، والمعدل غائب.
    expect(document.querySelector('.sim-dash-bars-axis')?.children.length).toBe(0);
    expect(screen.queryByText(/في اليوم/)).toBeNull();
    // سطور «يتطلب إجراءً»: مبالغها نقاط، والنسبة سقطت من «زاد».
    expect(screen.getByText(/•••• د لإيجار المحل/)).toBeTruthy();
    expect(screen.getByText(/بقي لك •••• د/)).toBeTruthy();
    expect(screen.getByText('المواد والتغليف زاد')).toBeTruthy();
    expect(screen.queryByText('المواد والتغليف زاد 46%')).toBeNull();
    // تفصيلا السداد والتحصيل نقاط — والنسب والمكعبات تبقى كما في النموذج.
    expect(screen.getByText('15%')).toBeTruthy();
    expect(screen.getByText('100%')).toBeTruthy();
    expect(screen.getByText('0%')).toBeTruthy();
    expect(screen.getByText('37%')).toBeTruthy();

    // العين تعمل: الضغط يعيد المبالغ.
    await press(screen.getByRole('button', { name: 'إظهار المبالغ' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 200));
    });
    expect(document.querySelector('.sim-dash-hero-big')?.textContent).toContain(moneyText(month.netProfit));
  }, 45000);

  test('D03 (‎?dash=loss): شهر حزيران 2026 من البذرة — خسارة وخط الصفر', async () => {
    await openByMeasure('?dash=loss');

    expect(screen.getByText('خسارتك هذا الشهر')).toBeTruthy();
    expect(document.querySelector('.sim-dash-hero-big')?.textContent).toContain('95.000');
    expect(screen.getByText('مصاريفك أكبر من مبيعاتك')).toBeTruthy();
    // أول سطر «يتطلب إجراءً»: الخسارة بالنقطة الحمراء.
    expect(screen.getByText('خسرت هذا الشهر')).toBeTruthy();
    expect(screen.getByText(/95.000 د، والمصاريف هي السبب/)).toBeTruthy();
    expect(document.querySelector('.sim-dash-needs-dot--problem')).not.toBeNull();
    // خط الصفر مرسوم: أربعة مسارات في الرسم (الصفر والمساحة والسابق والحالي).
    expect(document.querySelectorAll('.sim-dash-hero-chart svg path').length).toBe(4);
    // لا دفعة قادمة في تلك اللحظة (مواعيد البذرة تبدأ في تشرين الأول) —
    // سطر الخسارة وحده في «يتطلب إجراءً».
    expect(screen.queryByText(/دفعة عليك/)).toBeNull();
    // لا ديون بعد في تلك اللحظة: المستحقات والالتزامات صفرا البذرة، والطلب الواحد «—».
    expect(cellOf('لك')).toContain('0.000');
    expect(cellOf('عليك')).toContain('0.000');
    expect(cellOf('الطلب الواحد')).toContain('—');
  }, 45000);

  test('D04 (‎?dash=new): مشروع جديد بلا حركات — الفرغ ثم «مالك»', async () => {
    await openByMeasure('?dash=new');

    expect(screen.getByText('سجّل أول عملية بيع، وستظهر مؤشراتك هنا')).toBeTruthy();
    // بلا فترة ولا بطل: الشبكة الظاهرة للفترة غائبة، وزر البيع يفتح ورقته.
    expect(screen.queryByText('الأسبوع')).toBeNull();
    expect(screen.queryByText('ربحك هذا الشهر')).toBeNull();
    // الرصيد المتاح = مجموع حركتي الافتتاح من البذرة.
    expect(cellOf('الرصيد المتاح')).toContain(moneyText(2864500 + 3014750));
    expect(cellOf('لك')).toContain('0.000');
    expect(cellOf('عليك')).toContain('0.000');
    expect(cellOf('مصروف يومي')).toContain('0');
    expect(cellOf('الطلب الواحد')).toContain('—');
    await press(screen.getByText('سجّل بيعاً'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 300));
    });
    expect(screen.getByText('بيع أو طلب')).toBeTruthy();
  }, 45000);

  test('D05: بعد الضغط — يوم، وبند، وإنجاز', async () => {
    await openDashboardFromToday();

    // اليوم: فقاعة عمود السبت تظهر قيمته وقيمة الماضي، وضغطة ثانية تخفيها.
    const saturday = screen.getByRole('button', {
      name: /سبت، 80.000 دينار، والأسبوع الماضي 450.000/,
    });
    await press(saturday);
    expect(saturday.className).toContain('sim-dash-day--open');
    expect(saturday.textContent).toContain('الماضي 450.000');
    await press(saturday);
    expect(saturday.className).not.toContain('sim-dash-day--open');

    // البند: صف «تنقّل» يحلقة «أين يذهب مالك» يبقى وحده ويظهر نسبته في
    // الوسط — الزر يُمسك أولاً: بعد الضغط يحمل الوسط الاسم أيضاً
    // فتضاعف مطابقة النص.
    const transportRow = screen
      .getAllByText('تنقّل')
      .find((el) => el.closest('button'))!
      .closest('button')!;
    await press(transportRow);
    expect(document.querySelector('.mds-chart-ring-total')?.textContent).toContain('6%');
    expect(document.querySelector('.mds-chart-ring-label')?.textContent).toContain('تنقّل');
    await press(transportRow);
    expect(document.querySelector('.mds-chart-ring-total')?.textContent).toContain('460.000');

    // الإنجاز: مكعب «حصّلت» يظهر تفصيله، وضغطة ثانية تخفيه.
    const collectTank = screen.getByRole('button', { name: /حصّلت/ });
    await press(collectTank);
    expect(screen.getByText(/150.000 من 407.500 د/)).toBeTruthy();
    await press(collectTank);
    expect(screen.queryByText(/150.000 من 407.500 د/)).toBeNull();
  }, 45000);
});
