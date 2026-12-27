/**
 * اختبارات «راجع فلوسك» (الجزء 3 — القرار 81ج): منطق MICRO-PAYMENTS-
 * REVIEW-LOGIC-1.1 §3/§4 — الخطوات تظهر بحسب ما هو مفتوح، والديون بعد
 * 14 يوماً فقط، وكل جواب يُحفظ فوراً بعمليته (L15)، ولا سؤال تقديري
 * بعد الانقطاع (L16). مدخلان: بطاقة العودة أعلى «مشروعي الآن» (تخفي
 * التذكير الأسبوعي)، والتذكير الأسبوعي (R-8) — ولا شيء يُفتح تلقائياً.
 * خطوة «دفعات فات موعدها» مكانها محجوز: منطقها عند الوكيل الثاني
 * وتُربط في 0.20.0 — ما يعتمد عليها هنا يُكتب «ينتظر 0.20.0».
 */
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { App } from '../../App';
import { MoneyReviewScreen } from './MoneyReviewScreen';
import { SimProvider } from '../../state/store';
import { DATA_VERSION } from '../../state/storage';
import { initialState } from '../../state/initial';
import { fundBalance } from '../../data';
import type { SimState } from '../../state/types';

/** بذرة جزئية في تخزين الجهاز — hydrate يدمجها فوق البذرة الأصلية. */
function seed(patch: Partial<SimState>) {
  window.localStorage.setItem(
    `micro-sim:v${DATA_VERSION}`,
    JSON.stringify({ version: DATA_VERSION, state: patch }),
  );
}

/** غياب محاكى بالأيام (مفتاح اللوحة نفسه يضبط 20؛ الاختبارات تعيّن
 *  العدد الذي تريده). */
function absence(days: number): Partial<SimState> {
  return { reviews: { ...(initialState().reviews), simAbsenceDays: days } };
}

/** طلب مجدول فات موعده (بذرة 1175 بتاريخ مضى). */
function withOverdueOrder(): Partial<SimState> {
  const base = initialState();
  return {
    orders: base.orders.map((o) => (o.id === '1175' ? { ...o, dueDate: '2026-11-25' } : o)),
  };
}

beforeEach(() => {
  window.localStorage.clear();
});

afterEach(() => {
  window.localStorage.clear();
});

/** كبسة عبر أزرار المكتبة (pointerdown/up) — النمط المعتمد، مع سقوط
 *  إلى click الأصلي لعناصر onClick. */
async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1 });
  fireEvent.pointerUp(target, { pointerId: 1 });
  fireEvent.click(target);
  await act(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
}

/** كل نص الشاشة الظاهر (لفحص غياب أسئلة تقديرية). */
function pageText(): string {
  return document.body.textContent ?? '';
}

/** الحالة المحفوظة على الجهاز بعد الجواب — فحص الرصيد وعدد العمليات
 *  (كل جواب يُحفظ فوراً بعمليته: الحركة بعمليتها في المخزن). */
function savedState(): SimState {
  const raw = window.localStorage.getItem(`micro-sim:v${DATA_VERSION}`);
  return (JSON.parse(raw!) as { state: SimState }).state;
}

describe('L12 — غياب يومين ولا شيء مفتوح: العدّ وحده', () => {
  it('لا طلبات ولا ديون ولا دفعات — «عدّ فلوسك» وحده مع جملة الختام', () => {
    // المفتاح مضاء (0.20.0) فخطوة الدفعات صارت حقيقية: «لا شيء مفتوح»
    // يعني الآن بذرة بلا مواعيد مستحقة أيضاً — تُفرَّغ مواعيد الدفع
    // فتبقى غياب يومين بلا طلبات ولا ديون ولا دفعات.
    seed({ ...absence(2), paymentSchedules: [] });
    render(
      <SimProvider>
        <MoneyReviewScreen />
      </SimProvider>,
    );
    expect(screen.getByText('عدّ فلوسك')).toBeTruthy();
    expect(screen.queryByText('طلبات فات موعدها')).toBeNull();
    expect(screen.queryByText('ديون مفتوحة')).toBeNull();
    // لا خطوة دفعات — لا مواعيد مستحقة في البذرة المفرّغة.
    expect(screen.queryByText('دفعات فات موعدها')).toBeNull();
    expect(screen.getByText('ما أنجزته محفوظ. تقدر تكمل الباقي لاحقاً.')).toBeTruthy();
    // العدّ غير مكتمل بعد: زر «ابدأ» ظاهر لا «تم».
    expect(screen.getByText('ابدأ')).toBeTruthy();
  });
});

describe('L13 — غياب 10 أيام وطلب ودفعة فات موعدهما (الدفعي مضاء في 0.20.0)', () => {
  it('الخطوات 1 و2 و4 ظاهرة (الدفعات بما هو مفتوح لا بعدد أيام الغياب)، والديون مخفية (أقل من 14)، وبلا بطاقة عودة', () => {
    seed({ ...absence(10), ...withOverdueOrder() });
    render(
      <SimProvider>
        <MoneyReviewScreen />
      </SimProvider>,
    );
    expect(screen.getByText('طلبات فات موعدها (1)')).toBeTruthy();
    expect(screen.getByText('عدّ فلوسك')).toBeTruthy();
    expect(screen.queryByText('ديون مفتوحة')).toBeNull();
    // خطوة «دفعات فات موعدها» (مجموعتا البذرة: إيجار المحل المجمّعة
    // والكهرباء الواحدة) ظاهرة الآن — المفتاح مضاء في 0.20.0
    // (البند 5 من أمر 25/12/2026): تظهر بما هو مفتوح لا بعدد أيام
    // الغياب (L13).
    expect(screen.getByText('دفعات فات موعدها (2)')).toBeTruthy();
  });

  it('بلا بطاقة عودة على «مشروعي الآن» عند 10 أيام (14 يوماً فأكثر فقط)', async () => {
    seed({ ...absence(10), ...withOverdueOrder() });
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('Zman Greens'));
    await waitFor(() => expect(document.querySelector('[data-sim-screen-body="today"], [data-sim-screen="today"]')).toBeTruthy());
    expect(screen.queryByText(/لنبدأ من وضعك الحالي/)).toBeNull();
    // ولا شيء يُفتح تلقائياً: المستخدم على «مشروعي الآن» نفسها.
    expect(document.querySelector('main.sim-shell-screen')!.getAttribute('data-sim-screen')).toBe('today');
  });
});

describe('L15 — خروج بعد الخطوة 1 ثم رجوع: الخطوة 1 مكتملة والعدّ من جديد', () => {
  it('جواب «ما زال قائماً» يُحفظ فوراً ويثبت بعد الرجوع، والعدّ يبدأ من جديد', async () => {
    seed({ ...absence(20), ...withOverdueOrder() });
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('Zman Greens'));
    await waitFor(() => expect(document.querySelector('main.sim-shell-screen')!.getAttribute('data-sim-screen')).toBe('today'));
    // بطاقة العودة أعلى «مشروعي الآن» — «ابدأ» يفتح «راجع فلوسك».
    await press(screen.getByText('ابدأ'));
    await waitFor(() => expect(document.querySelector('main.sim-shell-screen')!.getAttribute('data-sim-screen')).toBe('moneyReview'));
    // الخطوة 1: بطاقة الطلب المتأخر — «ما زال قائماً» (بطاقة الطلب نفسها؛
    // بطاقات الديون تحمل الزر بالاسم نفسه).
    const orderCard = screen.getByText(/شمعة معطرة/).closest('.mds-review-card')!;
    // البند 191 (7856fac06): سعر بطاقة الطلب بلا قيمة يبقى عادياً (§2.5)
    // — لا direction له، وديون الخطوة الثانية بمعنى جهتها (فحصها أدناه).
    expect(orderCard.querySelector('.mds-money--in, .mds-money--out')).toBeNull();
    const stillOpenBtn = [...orderCard.querySelectorAll('button')].find(
      (b) => b.textContent === 'ما زال قائماً',
    )!;
    await press(stillOpenBtn);
    // الخروج (زر الرجوع في الشريط الفرعي) ثم العودة من البطاقة نفسها.
    await press(screen.getByRole('button', { name: /رجوع إلى/ }));
    await waitFor(() => expect(document.querySelector('main.sim-shell-screen')!.getAttribute('data-sim-screen')).toBe('today'));
    await press(screen.getByText('ابدأ'));
    await waitFor(() => expect(document.querySelector('main.sim-shell-screen')!.getAttribute('data-sim-screen')).toBe('moneyReview'));
    // الخطوة 1 مكتملة: «تمّ» بعلامتها والبطاقة منطوية على جوابها.
    expect(screen.getByText('تمّ')).toBeTruthy();
    const collapsedResult = [...document.querySelectorAll('.mds-review-card-collapsed-result')].find(
      (el) => el.textContent === 'ما زال قائماً',
    );
    expect(collapsedResult).toBeTruthy();
    // والعدّ من جديد: لم يُختم اليوم — زر «ابدأ» في خطوة العدّ باقٍ،
    // و«آخر مراجعة» كما كانت (الخروج من منتصف الجولة لا يختمها §3.4).
    expect(screen.getAllByText('ابدأ').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/آخر مراجعة/).textContent).not.toContain('27/11/2026');
  });

  it('«تم التسليم» يسجّل التسليم فعلاً (حركة إيراد) والبطاقة تبقى منطوية والخطوة «تمّ» (ق2)', async () => {
    seed({ ...absence(20), ...withOverdueOrder() });
    const base = initialState();
    const beforeCash = fundBalance(base.movements, 'cash');
    render(
      <SimProvider>
        <MoneyReviewScreen />
      </SimProvider>,
    );
    await press(screen.getByText('تم التسليم'));
    // §3.4/§4.1-2: ما أُجيب في هذه المراجعة يبقى في مكانه منطوياً بجوابه،
    // والعدد ثابت، والخطوة تصير «تمّ» بعد آخر جواب — لا تختفي.
    await waitFor(() => expect(screen.getByText('تمّ')).toBeTruthy());
    expect(screen.getByText('طلبات فات موعدها (1)')).toBeTruthy();
    await waitFor(() => {
      const collapsedResult = [...document.querySelectorAll('.mds-review-card-collapsed-result')].find(
        (el) => el.textContent === 'تم التسليم',
      );
      expect(collapsedResult).toBeTruthy();
    });
    // وبعمليتها: حركة تسليم واحدة 45.000 (1175 بلا دفعات) — قيد إيراد
    // بلا صندوق (القرار 80ب: المال عبر الدفعات أو تحصيل المتبقي)، فالرصيد
    // المسجَّل كما هو، وخط «متبقٍ على 1175» ديناً لك بمبلغه.
    const s = savedState();
    expect(s.movements.length).toBe(base.movements.length + 1);
    const last = s.movements[s.movements.length - 1]!;
    expect(last.op).toBe('deliver');
    expect(last.type).toBe('in');
    expect(last.amount).toBe(45000);
    expect(last.fund).toBeUndefined();
    expect(fundBalance(s.movements, 'cash')).toBe(beforeCash);
    const newRemainder = s.debts.find((d) => d.linkedOrderId === '1175');
    expect(newRemainder?.remaining).toBe(45000);
  });
});

describe('L16 — لا سؤال عن مبيعات أو مصاريف تقديرية في أي مسار بعد الانقطاع', () => {
  it('شاشة المراجعة بعد انقطاع 20 يوماً: لا «كم بعت» ولا «كم صرفت» ولا تقدير', () => {
    seed({ ...absence(20), ...withOverdueOrder() });
    render(
      <SimProvider>
        <MoneyReviewScreen />
      </SimProvider>,
    );
    const text = pageText();
    expect(text).not.toMatch(/كم بعت/);
    expect(text).not.toMatch(/كم صرفت/);
    expect(text).not.toMatch(/تقريب/);
    expect(text).not.toMatch(/كم بيعك/);
    // الجملة الوحيدة عن الغياب محايدة (ق4).
    expect(screen.getByText(/مرّ 20 يوماً على آخر تسجيل. لنبدأ من وضعك الحالي./)).toBeTruthy();
  });
});

describe('الديون بعد 14 يوماً — تُسدَّد بعمليتها فوراً', () => {
  it('«حُصِّل أو سُدِّد» بصندوقين (قرار المالك 24/12/2026) يفتح ورقة اختيار الصندوق (P-14): الاسم والمبلغ غير قابل للتعديل و«تأكيد» يسجل على المختار', async () => {
    seed(absence(20));
    const base = initialState();
    const beforeAccount = fundBalance(base.movements, 'account');
    render(
      <SimProvider>
        <MoneyReviewScreen />
      </SimProvider>,
    );
    // سبعة ديون مفتوحة في البذرة — والعدد في اسم الخطوة نفسه (ق6).
    expect(screen.getByText('ديون مفتوحة (7)')).toBeTruthy();
    // البند 191 (7856fac06): ألوان بطاقات المراجعة (§2.3/ف5) — ديون «لك»
    // أخضر (in) و«عليك» بترولي (out): سلمى (د1 لك) و«معمل النور»
    // (د3 عليك) من بذرة الديون نفسها.
    const cards = [...document.querySelectorAll('.mds-review-card')];
    const forYou = cards.find((c) => c.textContent?.includes('سلمى الحوراني'));
    const against = cards.find((c) => c.textContent?.includes('معمل النور'));
    expect(forYou?.querySelector('.mds-money--in')).toBeTruthy();
    expect(against?.querySelector('.mds-money--out')).toBeTruthy();
    const settleButtons = screen.getAllByText('حُصِّل أو سُدِّد');
    const before = document.querySelectorAll('.mds-review-card').length;
    await press(settleButtons[0]!);
    // ورقة P-14 (ux §3.9/P-14): العنوان والاسم والمبلغ — كامل المتبقي
    // غير قابل للتعديل (بلا حقل مبلغ أصلاً) — واختيار الصندوق.
    const sheet = document.querySelector('.mds-sheet')!;
    expect(sheet).toBeTruthy();
    expect(sheet.textContent).toContain('سلمى الحوراني');
    expect(sheet.textContent).toContain('187.500');
    expect(sheet.querySelector('input')).toBeNull();
    // «رجوع» يعيد بلا حركة ولا جواب.
    await press(screen.getByText('رجوع'));
    expect(savedState().movements.length).toBe(base.movements.length);
    // أعد الفتح واختر «الحساب» ثم «تأكيد».
    await press(screen.getAllByText('حُصِّل أو سُدِّد')[0]!);
    await press(screen.getByText('الحساب'));
    await press(screen.getByText('تأكيد'));
    // البطاقة تبقى منطوية بجوابها والعدد ثابت (ق2 — كان ينزل من 7 إلى 6).
    expect(document.querySelectorAll('.mds-review-card').length).toBe(before);
    await waitFor(() => {
      const collapsed = [...document.querySelectorAll('.mds-review-card-collapsed-result')].find(
        (el) => el.textContent === 'حُصِّل أو سُدِّد',
      );
      expect(collapsed).toBeTruthy();
    });
    // وبعمليتها: حركة تحصيل واحدة 187.500 على الصندوق المختار (د1 سلمى
    // الحوراني)، والدين مسدد بالكامل، ورصيد الصندوق زاد بمتبقيه.
    const s = savedState();
    expect(s.movements.length).toBe(base.movements.length + 1);
    const last = s.movements[s.movements.length - 1]!;
    expect(last.op).toBe('collect');
    expect(last.type).toBe('in');
    expect(last.fund).toBe('account');
    expect(last.amount).toBe(187500);
    const d1 = s.debts.find((d) => d.id === 'د1')!;
    expect(d1.settled).toBe(true);
    expect(d1.remaining).toBe(0);
    expect(fundBalance(s.movements, 'account')).toBe(beforeAccount + 187500);
  });

  it('قبل 14 يوماً لا تظهر خطوة الديون أصلاً', () => {
    seed(absence(13));
    render(
      <SimProvider>
        <MoneyReviewScreen />
      </SimProvider>,
    );
    expect(screen.queryByText('ديون مفتوحة')).toBeNull();
  });
});

describe('المشروعان — نطاق المشروع الحالي وحده (الخلل السابق: ياسمين وريف معاً)', () => {
  it('الريف: طلباته المتأخرة وحده وبلا خطوة ديون، وعدّه بنقده وحده', async () => {
    const base = initialState();
    seed({
      reviews: { ...base.reviews, simAbsenceDays: 20 },
      // طلب متأخر في كل مشروع: 2041 للريف و1175 للياسمين — في الريف
      // يظهر طلب الريف وحده.
      orders: base.orders.map((o) =>
        o.id === '2041' || o.id === '1175' ? { ...o, dueDate: '2026-11-25' } : o,
      ),
    });
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('Zman Greens'));
    await waitFor(() => expect(document.querySelector('main.sim-shell-screen')!.getAttribute('data-sim-screen')).toBe('today'));
    // التبديل إلى الريف (مربع الحساب → مشاريعي — ا-12).
    await press(screen.getByRole('button', { name: 'القائمة' }));
    await screen.findByText('مشاريعي');
    await press(screen.getByText('حلويات بيت الريف').closest('button') ?? screen.getByText('حلويات بيت الريف'));
    await waitFor(() => expect(document.querySelector('main.sim-shell-screen')!.getAttribute('data-sim-screen')).toBe('today'));
    // بطاقة العودة في مشروع الريف تفتح مراجعة الريف.
    await press(screen.getByText('ابدأ'));
    await waitFor(() => expect(document.querySelector('main.sim-shell-screen')!.getAttribute('data-sim-screen')).toBe('moneyReview'));
    // طلب الريف وحده (خالد الزعبي) — وطلبات الياسمين لا تظهر.
    expect(screen.getByText(/خالد الزعبي/)).toBeTruthy();
    expect(screen.queryByText(/شمعة معطرة/)).toBeNull();
    // الريف بلا ديون (projectView) — لا خطوة ديون رغم الانقطاع 20 يوماً.
    expect(screen.queryByText('ديون مفتوحة')).toBeNull();
    // والعدّ بنقد الريف وحده: 170.000 درج الكاش، بلا حساب ولا محفظة.
    await press(document.querySelector('.sim-review-count button')!);
    await waitFor(() => expect(screen.getByText(/رصيدك المسجَّل/)).toBeTruthy());
    const line = screen.getByText(/رصيدك المسجَّل/).textContent ?? '';
    expect(line).toContain('170.000');
    expect(line).toContain('درج الكاش');
    expect(line).not.toContain('الحساب');
    expect(line).not.toContain('المحفظة');
  });
});

describe('المدخلان — بطاقة العودة والتذكير الأسبوعي (ولا شيء يُفتح تلقائياً)', () => {
  it('بعد 14 يوماً: البطاقة أعلى «مشروعي الآن» وتفتح الشاشة، والتذكير الأسبوعي مخفي', async () => {
    seed(absence(20));
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('Zman Greens'));
    await waitFor(() => expect(document.querySelector('main.sim-shell-screen')!.getAttribute('data-sim-screen')).toBe('today'));
    expect(screen.getByText(/مرّ 20 يوماً على آخر تسجيل. لنبدأ من وضعك الحالي./)).toBeTruthy();
    // التذكير الأسبوعي مخفي عند ظهور البطاقة.
    expect(screen.queryByText(/هل يطابق الموجود فعلاً/)).toBeNull();
    // «ابدأ» يفتح «راجع فلوسك» (شاشة مستقلة برجوع).
    await press(screen.getByText('ابدأ'));
    await waitFor(() => expect(document.querySelector('main.sim-shell-screen')!.getAttribute('data-sim-screen')).toBe('moneyReview'));
    await press(screen.getByRole('button', { name: /رجوع إلى/ }));
    await waitFor(() => expect(document.querySelector('main.sim-shell-screen')!.getAttribute('data-sim-screen')).toBe('today'));
  });

  it('التذكير الأسبوعي (R-8): بعد 7 أيام من آخر مطابقة وفيها حركة — يفتح الشاشة نفسها', async () => {
    const base = initialState();
    seed({
      reviews: { ...base.reviews, lastDone: '2026-11-19', simAbsenceDays: 0 },
      movements: base.movements.map((m) => ({ ...m, date: m.date > '2026-11-26' ? '2026-11-26' : m.date })),
    });
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('Zman Greens'));
    await waitFor(() => expect(document.querySelector('main.sim-shell-screen')!.getAttribute('data-sim-screen')).toBe('today'));
    expect(screen.getByText(/رصيدك المسجَّل .+ هل يطابق الموجود فعلاً/)).toBeTruthy();
    await press(screen.getByText('راجع فلوسك'));
    await waitFor(() => expect(document.querySelector('main.sim-shell-screen')!.getAttribute('data-sim-screen')).toBe('moneyReview'));
  });

  it('بعد إتمام العدّ اليوم تختفي البطاقة (تبقى حتى إكمال الخطوات)', async () => {
    seed({ ...absence(20) });
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('Zman Greens'));
    await waitFor(() => expect(document.querySelector('main.sim-shell-screen')!.getAttribute('data-sim-screen')).toBe('today'));
    expect(screen.getByText(/لنبدأ من وضعك الحالي/)).toBeTruthy();
    // أدخل الشاشة وأكمل العدّ: كل الصناديق «مطابق» ثم «التالي» ثم «حسناً».
    await press(screen.getByText('ابدأ'));
    await waitFor(() => expect(document.querySelector('main.sim-shell-screen')!.getAttribute('data-sim-screen')).toBe('moneyReview'));
    await press(document.querySelector('.sim-review-count button')!);
    await waitFor(() => expect(screen.getByText(/رصيدك المسجَّل/)).toBeTruthy());
    const matches = screen
      .getAllByRole('radio', { name: 'مطابق' })
      .map((r) => r.closest('label')?.querySelector('input') ?? r);
    for (const m of matches) await press(m);
    await press(screen.getByText('التالي'));
    await waitFor(() => expect(screen.getByText('فلوسك مطابقة')).toBeTruthy());
    await press(screen.getByText('حسناً'));
    // البطاقة من «مشروعي الآن» وجملة الانقطاع من الشاشة — كلاهما بعد
    // إكمال المراجعة (تبقى حتى إكمال الخطوات ثم تختفي).
    await waitFor(() => expect(screen.queryByText(/لنبدأ من وضعك الحالي/)).toBeNull());
    // وخطوة العدّ في الشاشة صارت «تم» بنتيجتها.
    expect(screen.getByText('تمّ')).toBeTruthy();
    expect(screen.getByText('فلوسك مطابقة.')).toBeTruthy();
  });
});

/* ══════════════════════════════════════════════════════════════════════
 * الجزء 2 (جولة 0.19.1) — أعطال «راجع فلوسك» السبعة: المبالغ بالفلس
 * الخام (×1000)، ثبات البطاقات والعدد و«تمّ»، «تراجع» بنمط Toast،
 * الصندوق والمبلغ وفق P-14/§7.2، صفحة الطلب لطلب بلا سعر أو ملغى عليه
 * دفعة، الشكل (الرأس على الخلفية والعدد بجانب الاسم)، والمنتج أولاً
 * (القرار 83).
 * ══════════════════════════════════════════════════════════════════════ */

describe('ق1 — المبالغ بالدينار لا بالفلس الخام (كانت مضروبة بألف)', () => {
  it('دين 45.000 يظهر «45.000» لا «45,000.000»، و1,280.000 كذلك — والاختبار يقرأ النص الظاهر', () => {
    seed(absence(20));
    render(
      <SimProvider>
        <MoneyReviewScreen />
      </SimProvider>,
    );
    const text = pageText();
    expect(text).toContain('45.000');
    expect(text).not.toContain('45,000.000');
    expect(text).toContain('1,280.000');
    expect(text).not.toContain('1,280,000.000');
    // وطاقة الطلب كذلك: 1175 سعره 45.000 (شمعة معطرة).
    const amounts = [...document.querySelectorAll('.mds-review-card-amount')].map((el) => el.textContent);
    expect(amounts.some((a) => (a ?? '').startsWith('45.000'))).toBe(true);
  });

  it('طلب بلا سعر: لا مبلغ على بطاقته (لا صفر ولا فلس خام)', async () => {
    const base = initialState();
    seed({
      ...absence(20),
      orders: base.orders.map((o) => (o.id === '1175' ? { ...o, dueDate: '2026-11-25', price: null } : o)),
    });
    render(
      <SimProvider>
        <MoneyReviewScreen />
      </SimProvider>,
    );
    const card = screen.getByText(/شمعة معطرة/).closest('.mds-review-card')!;
    expect(card.querySelector('.mds-review-card-amount')).toBeNull();
  });
});

describe('ق2 — ثبات الجلسة: ما أُجيب يبقى والعدد ثابت و«تمّ» ومراجعة جديدة نظيفة', () => {
  it('بعد إجابة كل البطاقات: الخطوتان «تمّ» والبطاقات منطوية، وبعد الخروج والرجوع كما هي', async () => {
    seed({ ...absence(20), ...withOverdueOrder() });
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('Zman Greens'));
    await waitFor(() => expect(document.querySelector('main.sim-shell-screen')!.getAttribute('data-sim-screen')).toBe('today'));
    await press(screen.getByText('ابدأ'));
    await waitFor(() => expect(document.querySelector('main.sim-shell-screen')!.getAttribute('data-sim-screen')).toBe('moneyReview'));
    // الطلب: «ما زال قائماً» (بطاقة الطلب — بطاقات الديون تحمل الزر بالاسم نفسه).
    const orderCard = screen.getByText(/شمعة معطرة/).closest('.mds-review-card')!;
    await press([...orderCard.querySelectorAll('button')].find((b) => b.textContent === 'ما زال قائماً')!);
    // الدفعات (المفتاح مضاء في 0.20.0): مجموعتا البذرة بأجوبين بلا
    // عملية («لم أدفعها» للمجمّعة و«لن أدفعه هذه المرة» للواحدة) فلا
    // تتبدل الأرصدة قبل العدّ.
    await press(screen.getByRole('button', { name: 'لم أدفعها' }));
    await press(screen.getByRole('button', { name: 'لن أدفعه هذه المرة' }));
    // الديون السبعة: أولها «حُصِّل أو سُدِّد» (بورقة الصندوق) والباقي «ما زال قائماً».
    await press(screen.getAllByText('حُصِّل أو سُدِّد')[0]!);
    await press(screen.getByText('الحساب'));
    await press(screen.getByText('تأكيد'));
    let guard = 0;
    let stillOpenBtn = [...document.querySelectorAll('.mds-review-card-buttons button')].find(
      (b) => b.textContent === 'ما زال قائماً',
    );
    while (stillOpenBtn && guard++ < 14) {
      await press(stillOpenBtn);
      await act(async () => {
        await new Promise((r) => setTimeout(r, 150));
      });
      stillOpenBtn = [...document.querySelectorAll('.mds-review-card-buttons button')].find(
        (b) => b.textContent === 'ما زال قائماً',
      );
    }
    expect(stillOpenBtn).toBeUndefined();
    // الخطوات الثلاث «تمّ» والعدد ثابت في الأسماء: (1) و(2) و(7).
    // «لن أدفعه هذه المرة» (PS-8) أسقطت مجموعة الكهرباء من الخطوة
    // (لا أثر مالياً) فبقي في اسمها (1) بعد الإجابة.
    await waitFor(() => expect(screen.getAllByText('تمّ').length).toBe(3));
    expect(screen.getByText('طلبات فات موعدها (1)')).toBeTruthy();
    expect(screen.getByText('دفعات فات موعدها (1)')).toBeTruthy();
    expect(screen.getByText('ديون مفتوحة (7)')).toBeTruthy();
    // تسع بطاقات منطوية بأجوبتها (مجموعة الكهرباء المُتخطاة سقطت).
    expect(document.querySelectorAll('.mds-review-card').length).toBe(9);
    // الخروج والرجوع: كما هي (L15) — أجوبة الجلسة محفوظة والخطوات «تمّ».
    await press(screen.getByRole('button', { name: /رجوع إلى/ }));
    await waitFor(() => expect(document.querySelector('main.sim-shell-screen')!.getAttribute('data-sim-screen')).toBe('today'));
    await press(screen.getByText('ابدأ'));
    await waitFor(() => expect(document.querySelector('main.sim-shell-screen')!.getAttribute('data-sim-screen')).toBe('moneyReview'));
    expect(screen.getAllByText('تمّ').length).toBe(3);
    expect(document.querySelectorAll('.mds-review-card').length).toBe(9);
  });

  it('بعد «إنهاء» العدّ تبدأ مراجعة جديدة نظيفة: الأجوبة تُمسح والخطوات تعود بلا أجوبة', async () => {
    seed({ ...absence(20), ...withOverdueOrder() });
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('Zman Greens'));
    await waitFor(() => expect(document.querySelector('main.sim-shell-screen')!.getAttribute('data-sim-screen')).toBe('today'));
    await press(screen.getByText('ابدأ'));
    await waitFor(() => expect(document.querySelector('main.sim-shell-screen')!.getAttribute('data-sim-screen')).toBe('moneyReview'));
    // أجب الطلب «ما زال قائماً».
    const orderCard = screen.getByText(/شمعة معطرة/).closest('.mds-review-card')!;
    await press([...orderCard.querySelectorAll('button')].find((b) => b.textContent === 'ما زال قائماً')!);
    // أكمل العدّ: مطابق × 3 ثم «التالي» ثم «حسناً».
    await press(document.querySelector('.sim-review-count button')!);
    await waitFor(() => expect(screen.getByText(/رصيدك المسجَّل/)).toBeTruthy());
    const matches = screen
      .getAllByRole('radio', { name: 'مطابق' })
      .map((r) => r.closest('label')?.querySelector('input') ?? r);
    for (const m of matches) await press(m);
    await press(screen.getByText('التالي'));
    await waitFor(() => expect(screen.getByText('فلوسك مطابقة')).toBeTruthy());
    await press(screen.getByText('حسناً'));
    // مراجعة جديدة نظيفة (§3.4): الأجوبة مُسحت — الطلب عاد بلا جواب
    // (ما زال فات موعده) والديون كذلك، والجلسة الجديدة تبدأ من الصفر
    // (جواب الدفعات يمسح معها — ق2).
    await waitFor(() => {
      const s = savedState();
      expect(Object.keys(s.reviews.orders)).toHaveLength(0);
      expect(Object.keys(s.reviews.debts)).toHaveLength(0);
      expect(Object.keys(s.reviews.payments)).toHaveLength(0);
    });
    expect(screen.getByText('طلبات فات موعدها (1)')).toBeTruthy();
    expect(screen.getByText('ديون مفتوحة (7)')).toBeTruthy();
    // وبطاقات الخطوتين مفتوحة من جديد — لا منطوية بجواب قديم (خطوة
    // العدّ وحدها تبقى «تمّ» بعدد اليوم).
    expect(document.querySelectorAll('.mds-review-card-collapsed-result').length).toBe(0);
    expect(document.querySelector('[data-review-step="orders"]')!.querySelector('button')).toBeTruthy();
  });
});

describe('ق3 — «تراجع» بنمط Toast بعد كل جواب يسجل عملية', () => {
  it('تسديد دين: «تراجع» يعكس العملية ويعيد البطاقة بلا جواب والرصيد وعدد العمليات كما كانا', async () => {
    seed(absence(20));
    const base = initialState();
    render(
      <SimProvider>
        <MoneyReviewScreen />
      </SimProvider>,
    );
    await press(screen.getAllByText('حُصِّل أو سُدِّد')[0]!);
    await press(screen.getByText('الحساب'));
    await press(screen.getByText('تأكيد'));
    await waitFor(() => expect(screen.getByText('تراجع')).toBeTruthy());
    // العملية سُجلت: حركة واحدة والدين مسدد.
    let s = savedState();
    expect(s.movements.length).toBe(base.movements.length + 1);
    expect(s.debts.find((d) => d.id === 'د1')!.settled).toBe(true);
    // «تراجع»: يعكسها ويعيد البطاقة بلا جواب معاً.
    await press(screen.getByText('تراجع'));
    s = savedState();
    expect(s.movements.length).toBe(base.movements.length);
    expect(s.debts.find((d) => d.id === 'د1')!.settled).toBe(false);
    expect(s.debts.find((d) => d.id === 'د1')!.remaining).toBe(187500);
    expect(s.reviews.debts['د1']).toBeUndefined();
    expect(screen.getAllByText('حُصِّل أو سُدِّد').length).toBe(7);
  });

  it('تسليم طلب: «تراجع» يلغي حركة الإيراد ويعيد الطلب مجدولاً والبطاقة بلا جواب', async () => {
    seed({ ...absence(20), ...withOverdueOrder() });
    const base = initialState();
    render(
      <SimProvider>
        <MoneyReviewScreen />
      </SimProvider>,
    );
    await press(screen.getByText('تم التسليم'));
    await waitFor(() => expect(screen.getByText('تراجع')).toBeTruthy());
    expect(savedState().movements.length).toBe(base.movements.length + 1);
    await press(screen.getByText('تراجع'));
    const s = savedState();
    expect(s.movements.length).toBe(base.movements.length);
    expect(s.orders.find((o) => o.id === '1175')!.status).toBe('scheduled');
    expect(s.reviews.orders['1175']).toBeUndefined();
    // البطاقة مفتوحة بأسئلتها من جديد.
    expect(screen.getByText('تم التسليم')).toBeTruthy();
  });

  it('إلغاء طلب بلا دفعة: «تراجع» يعكس الإلغاء', async () => {
    seed({ ...absence(20), ...withOverdueOrder() });
    render(
      <SimProvider>
        <MoneyReviewScreen />
      </SimProvider>,
    );
    await press(screen.getByText('أُلغي'));
    await waitFor(() => expect(screen.getByText('تراجع')).toBeTruthy());
    expect(savedState().orders.find((o) => o.id === '1175')!.status).toBe('cancelled');
    await press(screen.getByText('تراجع'));
    const s = savedState();
    expect(s.orders.find((o) => o.id === '1175')!.status).toBe('scheduled');
    expect(s.reviews.orders['1175']).toBeUndefined();
  });
});

describe('ق5 — طلب بلا سعر أو ملغى عليه دفعة: صفحة الطلب نفسها لا التبويب', () => {
  it('«تم التسليم» على طلب بلا سعر يفتح صفحة الطلب فوق المراجعة — والرجوع يعيد إليها، ولا يسجل جواباً', async () => {
    const base = initialState();
    seed({
      ...absence(20),
      orders: base.orders.map((o) => (o.id === '1175' ? { ...o, dueDate: '2026-11-25', price: null } : o)),
    });
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('Zman Greens'));
    await waitFor(() => expect(document.querySelector('main.sim-shell-screen')!.getAttribute('data-sim-screen')).toBe('today'));
    await press(screen.getByText('ابدأ'));
    await waitFor(() => expect(document.querySelector('main.sim-shell-screen')!.getAttribute('data-sim-screen')).toBe('moneyReview'));
    await press(screen.getByText('تم التسليم'));
    // ورقة صفحة الطلب فوق المراجعة — لا انتقال إلى تبويب «الطلبات».
    await waitFor(() => expect(document.querySelector('.mds-sheet')).toBeTruthy());
    expect(document.querySelector('main.sim-shell-screen')!.getAttribute('data-sim-screen')).toBe('moneyReview');
    // ولا جواب قبل أن تتم العملية.
    expect(savedState().reviews.orders['1175']).toBeUndefined();
    // الرجوع منها يعيد إلى المراجعة في مكانها.
    await press(document.querySelector('.mds-sheet-close button')!);
    await waitFor(() => {
      const sheets = [...document.querySelectorAll('.mds-sheet')].filter(
        (s) => !s.className.includes('mds-sheet--leaving'),
      );
      expect(sheets.length).toBe(0);
    });
    expect(document.querySelector('main.sim-shell-screen')!.getAttribute('data-sim-screen')).toBe('moneyReview');
    expect(screen.getByText('تم التسليم')).toBeTruthy();
  });

  it('«أُلغي» على طلب عليه دفعة يفتح صفحة الطلب ولا يكتب جواب cancelled قبل الإلغاء', async () => {
    const base = initialState();
    seed({
      ...absence(20),
      orders: base.orders.map((o) => (o.id === '1175' ? { ...o, dueDate: '2026-11-25', prepaid: 20000 } : o)),
    });
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('Zman Greens'));
    await waitFor(() => expect(document.querySelector('main.sim-shell-screen')!.getAttribute('data-sim-screen')).toBe('today'));
    await press(screen.getByText('ابدأ'));
    await waitFor(() => expect(document.querySelector('main.sim-shell-screen')!.getAttribute('data-sim-screen')).toBe('moneyReview'));
    await press(screen.getByText('أُلغي'));
    await waitFor(() => expect(document.querySelector('.mds-sheet')).toBeTruthy());
    expect(document.querySelector('main.sim-shell-screen')!.getAttribute('data-sim-screen')).toBe('moneyReview');
    // لا 'cancelled' يُكتب لطلب عليه دفعة بلا إلغاء فعلي (ق5).
    expect(savedState().reviews.orders['1175']).toBeUndefined();
    expect(savedState().orders.find((o) => o.id === '1175')!.status).toBe('scheduled');
  });
});

describe('ق6 — الشكل: الرأس على الخلفية والعدد بجانب الاسم و«ابدأ» وحده في النهاية', () => {
  it('لا Surface يلف رؤوس الخطوات وبطاقاتها، والعدد في اسم الخطوة نفسه', () => {
    seed({ ...absence(20), ...withOverdueOrder() });
    render(
      <SimProvider>
        <MoneyReviewScreen />
      </SimProvider>,
    );
    // العدد بجانب اسم الخطوة في السطر نفسه (لا فوق «ابدأ»).
    expect(screen.getByText('ديون مفتوحة (7)')).toBeTruthy();
    expect(screen.getByText('طلبات فات موعدها (1)')).toBeTruthy();
    // لا سطح يلف البطاقات (كانت بطاقات داخل بطاقة).
    const ordersCards = document.querySelector('[data-review-step-cards="orders"]')!;
    expect(ordersCards.closest('.mds-surface')).toBeNull();
    const debtsCards = document.querySelector('[data-review-step-cards="debts"]')!;
    expect(debtsCards.closest('.mds-surface')).toBeNull();
    // ولا سطح يلف رأس الخطوة — «ابدأ» وحده في نهاية الرأس بلا قيمة فوقه.
    const head = screen.getByText('طلبات فات موعدها (1)').closest('.mds-object-row')!;
    expect(head.closest('.mds-surface')).toBeNull();
    expect(head.querySelector('.mds-object-row-value')).toBeNull();
    expect(head.querySelectorAll('button')).toHaveLength(1);
  });
});

describe('ق7 — المنتج أولاً (القرار 83)', () => {
  it('بطاقة الطلب عنوانها المنتج والعميل مع الرقم والموعد في السطر الثاني', () => {
    seed({ ...absence(20), ...withOverdueOrder() });
    render(
      <SimProvider>
        <MoneyReviewScreen />
      </SimProvider>,
    );
    // البندان 215/216: الاسم والكمية مفصولان — الاسم يقص وحده بعد سطرين
    // و«× 18» في الذيل المحفوظ (قارئ الشاشة يسمع «... كونكريت × 18»).
    const card = screen.getByText('شمعة معطرة — قارورة كونكريت').closest('.mds-review-card')!;
    expect(card).toBeTruthy();
    expect(card.querySelector('.mds-review-card-title-end')?.textContent).toBe('× 18');
    expect(card.querySelector('.mds-review-card-surface')?.getAttribute('aria-label')).toContain('× 18');
    expect(card).toBeTruthy();
    const caption = card.querySelector('.mds-review-card-caption')?.textContent ?? '';
    expect(caption).toContain('سلمى الحوراني');
    expect(caption).toContain('الطلب 1175');
    expect(caption).toContain('25/11/2026');
  });

  it('بطاقة الدين: الاسم عنواناً والسبب ثم «لك» أو «عليك» تحته', () => {
    seed(absence(20));
    render(
      <SimProvider>
        <MoneyReviewScreen />
      </SimProvider>,
    );
    const card = screen.getByText('سلمى الحوراني').closest('.mds-review-card')!;
    const caption = card.querySelector('.mds-review-card-caption')?.textContent ?? '';
    expect(caption).toContain('متبقٍ على طلب');
    expect(caption).toContain('لك');
    // دين «عليك»: مؤسسة الخطيب — مورد · عليك.
    const supplier = screen.getByText('معمل النور للشمع الخام والفتائل والعطور').closest('.mds-review-card')!;
    const supplierCaption = supplier.querySelector('.mds-review-card-caption')?.textContent ?? '';
    expect(supplierCaption).toContain('مورد');
    expect(supplierCaption).toContain('عليك');
    // ولا «بدون اسم» في الشاشة كلها.
    expect(pageText()).not.toContain('بدون اسم');
  });
});
