/**
 * المجموعة 4 — واجهة السائق (مواصفة 3.3 الجزء 9): TabBar رباعي (9.0)
 * «الطلبات» و«عملي» و«سجلّي» و«ملفي»، والدخول على الطلبات حيث يوجد طلب
 * جديد بانتظار رده (س1 — B-20931)، و«بانتظار موافقتهم على السعر» (س2 —
 * B-20925)، وعملي بحجوزاته المؤكدة وزر الإجراء في الصف (س3)، وسجلّي
 * بتقييمه وأجزائه الثلاثة، وملفي بحالته واستقبال الطلبات.
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, test } from 'vitest';
import { App } from '../../App';
import { SimProvider } from '../../state/store';
import { DATA_VERSION } from '../../state/storage';

afterEach(cleanup);

async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1 });
  fireEvent.pointerUp(target, { pointerId: 1 });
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

/** Renders and enters the driver role → «الطلبات». */
async function enterDriver() {
  renderApp();
  await press(screen.getByText('عمر الزعبي'));
}

/** يفتح تبويبًا من شريط السائق الرباعي (9.0). */
async function openTab(label: string) {
  const tab = screen.getAllByRole('tab').find((b) => b.textContent?.includes(label));
  expect(tab).toBeTruthy();
  await press(tab!);
}

describe('المجموعة 4 — واجهة السائق (الجزء 9)', () => {
  test('D-05 الطلبات: البطل والأربعة تبويبات، وطلب جديد بانتظار رده (س1)، وبانتظار موافقتهم (س2)', async () => {
    await enterDriver();
    // 9.0: أربعة تبويبات على الشريط السفلي (التسمية وحدها — الشارة
    // رقم منفصل داخل خانة البداية).
    const tabs = screen.getAllByRole('tab');
    expect(tabs.length).toBe(4);
    expect(tabs.map((t) => t.textContent).join(' ')).toContain('الطلبات');
    expect(tabs.map((t) => t.textContent).join(' ')).toContain('عملي');
    expect(tabs.map((t) => t.textContent).join(' ')).toContain('سجلّي');
    expect(tabs.map((t) => t.textContent).join(' ')).toContain('ملفي');
    // 2.3 (D-05): بطل «طلبات جديدة» بعدد ما لم يُرد عليه، والسطر الثالث.
    expect(screen.getByText('طلبات جديدة')).toBeTruthy();
    expect(screen.getAllByText('1').length).toBeGreaterThanOrEqual(1);
    // س1: الطلب الجديد (B-20931) صفًا في الأجندا — الضغط يفتح D-06.
    /* أمر الجولة 3 (البند 3 — DIAGNOSIS 242): السطر الثاني في OrderRow
       نص خام بلا عقد أجزاء، فالرقم يُطابق احتواءً (exact: false) لا
       تطابقاً حرفياً لعقدة وحده. */
    expect(screen.getAllByText('20931', { exact: false }).length).toBeGreaterThanOrEqual(1);
    // س2: بانتظار موافقتهم على السعر (B-20925 عرض 3.5 د).
    expect(screen.getByText('بانتظار موافقتهم على السعر')).toBeTruthy();
    expect(screen.getAllByText('20925', { exact: false }).length).toBeGreaterThanOrEqual(1);
  });

  test('D-06: تفاصيل الطلب الجديد — بطاقة س1 بزرّيها «وافق» و«اعتذر»، وقسم المشروع، والمسار', async () => {
    await enterDriver();
    await press(screen.getAllByText('20931', { exact: false })[0]!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 120));
    });
    expect(screen.getByText('طلب جديد من Zman Greens.')).toBeTruthy();
    expect(screen.getAllByText('وافق').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('اعتذر')).toBeTruthy();
    // قسم المشروع أولًا (13.4.2).
    expect(screen.getByText('المشروع')).toBeTruthy();
    expect(screen.getAllByText('اتصل').length).toBeGreaterThanOrEqual(1);
  });

  test('D-06 ورقة القبول: زر «وافق بـ» يعرض السعر بصيغة المال الواحدة (79ز) لا نص الحقل الخام — جولة المكوّنات البند 5', async () => {
    await enterDriver();
    await press(screen.getAllByText('20931', { exact: false })[0]!);
    await act(async () => { await new Promise((r) => setTimeout(r, 120)); });
    await press(screen.getAllByText('وافق')[0]!);
    const field = document.querySelector('.mds-sheet input[inputmode="decimal"]') as HTMLInputElement | null;
    expect(field).toBeTruthy();
    // المستخدم يكتب «3.5» كما يكتبها في الحقل.
    fireEvent.change(field!, { target: { value: '3.5' } });
    const btn = screen.getAllByRole('button').find((b) => (b.textContent ?? '').includes('وافق بـ'));
    expect(btn).toBeTruthy();
    expect(btn!.textContent).toContain('وافق بـ 3.500 د');
    expect(btn!.textContent).not.toContain('3.5 د');
  });

  test('D-08 عملي: بطل عمل اليوم، والحجز المؤكد بزره في الصف (س3 «استلمت»)', async () => {
    await enterDriver();
    await openTab('عملي');
    expect(screen.getByText('عمل اليوم')).toBeTruthy();
    // الحجوزات المؤكدة (س3) — زر الإجراء التالي «استلمت» في كل صف.
    expect(screen.getAllByText('استلمت').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('20912', { exact: false }).length).toBeGreaterThanOrEqual(1);
  });

  test('D-11 سجلّي: التقييم والأجزاء الثلاثة، وD-13 ملفي: الحالة والاستقبال', async () => {
    await enterDriver();
    await openTab('سجلّي');
    expect(screen.getByText('تقييمك')).toBeTruthy();
    expect(screen.getByText('توصيلاتي')).toBeTruthy();
    expect(screen.getByText('تقييماتي')).toBeTruthy();
    expect(screen.getByText('مبالغ لديك')).toBeTruthy();
    // توصيلاتي: الأحدث أولًا (B-20801 مكتمل).
    expect(screen.getAllByText('20801', { exact: false }).length).toBeGreaterThanOrEqual(1);

    await openTab('ملفي');
    expect(screen.getAllByText('الحالة').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('تستقبل الطلبات')).toBeTruthy();
    expect(screen.getByText('أوقف الاستقبال')).toBeTruthy();
    /* 165 (D-15 §2719): القائمة صارت صفًّا لكل خط وزر «أضف خطاً» —
       العنوان الواحد بقي لحالة «لا خطوط ثابتة» فقط. */
    expect(screen.getByText('عمّان ← الزرقاء')).toBeTruthy();
    expect(screen.getByText('أضف خطاً')).toBeTruthy();
    expect(screen.getByText('أسعاري')).toBeTruthy();
    expect(screen.getByText('معلوماتي')).toBeTruthy();
  });

  test('D-13: إيقاف الاستقبال بالتأكيد ثم استئنافه — والشريط المثبت يظهر', async () => {
    await enterDriver();
    await openTab('ملفي');
    await press(screen.getByText('أوقف الاستقبال'));
    // ConfirmSheet (13.9 من الكونسبت §4.6) — نصه وزره.
    expect(screen.getAllByText('هل توقف استقبال الطلبات؟').length).toBeGreaterThanOrEqual(1);
    await press(screen.getAllByText('أوقف الاستقبال').at(-1)!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 120));
    });
    // الحالة انعكست في ملفي نفسها، والشريط المثبت أول محتوى «الطلبات» (9.0).
    expect(screen.getByText('استقبال الطلبات متوقف')).toBeTruthy();
    await openTab('الطلبات');
    expect(screen.getByText('أوقفت استقبال الطلبات، فلا تظهر في الدليل.')).toBeTruthy();
    await press(screen.getByText('استأنف الاستقبال'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 120));
    });
    await openTab('ملفي');
    expect(screen.getAllByText('تستقبل الطلبات').length).toBeGreaterThanOrEqual(1);
  });
});

test('D-05 (خطة 1.3): طلبان في مجموعة واحدة — صف أفعال بزر «وافق على الكل» وحده يفتح D-07، ورأس المجموعة بلا ضغط', async () => {
  window.localStorage.clear();
  // المالك يحجز توصيلاً ثانياً عند عمر — الطلب الأول B-20931 (الياسمين،
  // اليوم 27/11) في البذرة، والحجز الجديد بنفس المشروع واليوم.
  renderApp();
  await press(screen.getByText('Zman Greens'));
  await press(screen.getAllByRole('tab').find((b) => b.textContent === 'التوصيل')!);
  /* MICRO-R7 (14-delivery §3): مربع «احجز توصيلاً» الغامق يفتح دليل
     السائقين مباشرة — بلاطة «دليل السائقين» القديمة حُذفت من
     المربعين. */
  await press(screen.getByRole('button', { name: 'احجز توصيلاً' }));
  await press(screen.getByText('عمر الزعبي'));
  await press(screen.getByText('احجز'));
  const type = (label: RegExp, value: string) => {
    const field = screen.getByLabelText(label) as HTMLInputElement;
    fireEvent.change(field, { target: { value } });
  };
  type(/المحافظة \(التسليم\)/, 'الزرقاء');
  type(/المنطقة/, 'حي معصوم');
  type(/وصف العنوان/, 'بناية 12، الطابق الثاني');
  type(/اسم المستلم/, 'سلمى الحوراني');
  type(/هاتف المستلم/, '0793444555');
  await press(screen.getByRole('button', { name: 'التالي' }));
  // التاريخان افتراضهما اليوم (27/11) — نفس مجموعة B-20931.
  await press(screen.getByRole('button', { name: 'التالي' }));
  await press(screen.getByText('أي وقت في اليوم'));
  await press(screen.getByRole('button', { name: 'التالي' }));
  await press(screen.getByRole('button', { name: 'أرسل الطلب' }));
  // O-07: أرسل الطلب من ورقة المراجعة ينشئ الطلب (زرّها هو الأخير —
  // زر النموذج لا يزال في الشريط تحتها).
  await press(screen.getAllByRole('button', { name: 'أرسل الطلب' }).at(-1)!);
  await act(async () => {
    await new Promise((r) => setTimeout(r, 120));
  });
  // الإرسال فتح O-10 (شاشة فرعية بلا مربع حساب) — الرجوع إلى التبويب
  // يرجع مربع الحساب لفتح اللوحة.
  await press(screen.getByRole('button', { name: /رجوع إلى/ }));
  await act(async () => {
    await new Promise((r) => setTimeout(r, 120));
  });
  // الخروج ثم دخول السائق.
  await press(screen.getByRole('button', { name: 'القائمة' }));
  await press(screen.getByText('سجّل الخروج'));
  await act(async () => {
    await new Promise((r) => setTimeout(r, 250));
  });
  await press(screen.getByText('عمر الزعبي'));
  // صف الأفعال: زر واحد «وافق على الكل» (P6.1) تحت البطل، ورأس مجموعة
  // المشروع «2 طلبات» بلا ضغط (الفعل في مكان واحد).
  const approveAll = screen.getAllByText('وافق على الكل').find((b) => b.closest('button'));
  expect(approveAll).toBeTruthy();
  expect(screen.getByText('طلبان')).toBeTruthy();
  // الضغط يفتح D-07 لمجموعة الياسمين.
  await press(approveAll!);
  expect(screen.getByText('وافق على طلبات Zman Greens')).toBeTruthy();
});

test('D-03/D-04 (إصلاح الأسلاك): بعد الإرسال المقدمة تعرض الحالة، والقبول يفتح «مرحباً بك» بمهام أول يوم — كانت D-04 بلا طريق إليها', async () => {
  const applyOf = (status: 'review' | 'accepted') => ({
    step: 8, name: 'رائد النجار', phone: '0790000111', nationalId: '9988776655',
    photo: true, vehicleKind: 'بكب', plate: '23-11223',
    docs: { id: true, license: true, vehicle: true },
    governorate: 'عمّان', district: 'طبربور', provinces: ['الزرقاء'],
    insidePrice: 3000, prices: [], fullDay: { enabled: true, price: 8000 },
    acceptMicro: true, pledge: true, status, reason: null,
  });
  // (1) قيد المراجعة: «قدّم كسائق» يفتح D-03 لا صفحة البدء.
  window.localStorage.setItem(`micro-sim:v${DATA_VERSION}`, JSON.stringify({ version: DATA_VERSION, state: { driverApply: applyOf('review') } }));
  renderApp();
  await press(screen.getByText('Zman Greens'));
  await press(screen.getByRole('button', { name: 'القائمة' }));
  await press(screen.getByText('قدّم كسائق'));
  expect(screen.getByText('طلبك لدى الإدارة')).toBeTruthy();
  expect(screen.getByText('قيد المراجعة')).toBeTruthy();
  cleanup();
  window.localStorage.clear();
  // (2) القبول: نفس المدخل يفتح D-04 «مرحباً بك» برقمه ومهام أول يوم.
  window.localStorage.setItem(`micro-sim:v${DATA_VERSION}`, JSON.stringify({ version: DATA_VERSION, state: { driverApply: applyOf('accepted') } }));
  renderApp();
  await press(screen.getByText('Zman Greens'));
  await press(screen.getByRole('button', { name: 'القائمة' }));
  await press(screen.getByText('قدّم كسائق'));
  expect(screen.getByText('أنت سائق في مايكرو')).toBeTruthy();
  expect(screen.getAllByText(/رقمك/).length).toBeGreaterThanOrEqual(1);
  expect(screen.getByText('مهام يومك الأول')).toBeTruthy();
  // أول مهمة تفتح صفحة الإشعارات (G-05 — خطة 1.4؛ تعمل افتراضياً فخطوة
  // «جرّب الإشعار»).
  await press(screen.getByText('فعّل الإشعارات وجرّبها'));
  expect(screen.getByText('جرّب الإشعار')).toBeTruthy();
  // «اذهب إلى الطلبات» يدخل واجهة السائق (تبديل يحفظ البيانات).
  await press(screen.getByRole('button', { name: /رجوع/ }));
  await act(async () => {
    await new Promise((r) => setTimeout(r, 150));
  });
  await press(screen.getByText('اذهب إلى الطلبات'));
  await act(async () => {
    await new Promise((r) => setTimeout(r, 250));
  });
  expect(document.querySelector('[data-sim-screen-body="driverOrders"]')).toBeTruthy();
});
