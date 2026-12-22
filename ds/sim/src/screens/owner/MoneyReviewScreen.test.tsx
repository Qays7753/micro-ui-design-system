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
    seed(absence(2));
    render(
      <SimProvider>
        <MoneyReviewScreen />
      </SimProvider>,
    );
    expect(screen.getByText('عدّ فلوسك')).toBeTruthy();
    expect(screen.queryByText('طلبات فات موعدها')).toBeNull();
    expect(screen.queryByText('ديون مفتوحة')).toBeNull();
    // لا خطوة دفعات في هذه النسخة — مكانها محجوز (0.20.0).
    expect(screen.queryByText('دفعات فات موعدها')).toBeNull();
    expect(screen.getByText('ما أنجزته محفوظ. تقدر تكمل الباقي لاحقاً.')).toBeTruthy();
    // العدّ غير مكتمل بعد: زر «ابدأ» ظاهر لا «تم».
    expect(screen.getByText('ابدأ')).toBeTruthy();
  });
});

describe('L13 — غياب 10 أيام وطلب ودفعة فات موعدهما (الجزء الدفعي ينتظر 0.20.0)', () => {
  it('الخطوتان 1 و4 ظاهرتان، والديون مخفية (أقل من 14)، وبلا بطاقة عودة', () => {
    seed({ ...absence(10), ...withOverdueOrder() });
    render(
      <SimProvider>
        <MoneyReviewScreen />
      </SimProvider>,
    );
    expect(screen.getByText('طلبات فات موعدها')).toBeTruthy();
    expect(screen.getByText('(1)')).toBeTruthy();
    expect(screen.getByText('عدّ فلوسك')).toBeTruthy();
    expect(screen.queryByText('ديون مفتوحة')).toBeNull();
    // خطوة «دفعات فات موعدها» (دفعة إيجار المحل مفتوحة فات موعدها في
    // بذرة المواعيد): منطقها عند الوكيل الثاني وتُربط في 0.20.0 —
    // «ينتظر 0.20.0»: لا تُرسم في هذه النسخة حتى لا تعدّ ما لا يعمل.
    expect(screen.queryByText('دفعات فات موعدها')).toBeNull();
  });

  it('بلا بطاقة عودة على «مشروعي الآن» عند 10 أيام (14 يوماً فأكثر فقط)', async () => {
    seed({ ...absence(10), ...withOverdueOrder() });
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('ورشة الياسمين للخياطة'));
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
    await press(screen.getByText('ورشة الياسمين للخياطة'));
    await waitFor(() => expect(document.querySelector('main.sim-shell-screen')!.getAttribute('data-sim-screen')).toBe('today'));
    // بطاقة العودة أعلى «مشروعي الآن» — «ابدأ» يفتح «راجع فلوسك».
    await press(screen.getByText('ابدأ'));
    await waitFor(() => expect(document.querySelector('main.sim-shell-screen')!.getAttribute('data-sim-screen')).toBe('moneyReview'));
    // الخطوة 1: بطاقة الطلب المتأخر — «ما زال قائماً» (بطاقة الطلب نفسها؛
    // بطاقات الديون تحمل الزر بالاسم نفسه).
    const orderCard = screen.getByText(/فستان سهرة/).closest('.mds-review-card')!;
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

  it('«تم التسليم» يسجّل التسليم فعلاً (حركة إيراد) ويخرج الطلب من المتأخرة', async () => {
    seed({ ...absence(20), ...withOverdueOrder() });
    const base = initialState();
    const beforeCash = fundBalance(base.movements, 'cash');
    render(
      <SimProvider>
        <MoneyReviewScreen />
      </SimProvider>,
    );
    await press(screen.getByText('تم التسليم'));
    // البطاقة منطوية بجوابها والطلب غادر قائمة المتأخرة (خطوة مكتملة).
    await waitFor(() => expect(screen.queryByText('طلبات فات موعدها')).toBeNull());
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
  it('«حُصِّل أو سُدِّد» يسدد كامل المتبقي (حركة تحصيل على النقد) ويطوي البطاقة', async () => {
    seed(absence(20));
    const base = initialState();
    const beforeCash = fundBalance(base.movements, 'cash');
    render(
      <SimProvider>
        <MoneyReviewScreen />
      </SimProvider>,
    );
    expect(screen.getByText('ديون مفتوحة')).toBeTruthy();
    // دين «لك» من البذرة: سلمى الحوراني 45.000 متبقياً — أول بطاقة دين.
    expect(screen.getByText(/سلمى الحوراني/)).toBeTruthy();
    const settleButtons = screen.getAllByText('حُصِّل أو سُدِّد');
    const before = document.querySelectorAll('.mds-review-card').length;
    await press(settleButtons[0]!);
    // الدَّين سُدِّد بعمليته (كامل المتبقي فوراً) فغادر قائمة المفتوحة —
    // بطاقة تحمل المبلغ نفسها والاسم نفسه لا تعود، والعدد نقص.
    await waitFor(() => {
      expect(document.querySelectorAll('.mds-review-card').length).toBeLessThan(before);
    });
    expect(screen.queryByText('12,500.000')).toBeNull();
    // وبعمليتها: حركة تحصيل واحدة 45.000 على النقد (د1 سلمى الحوراني)،
    // والدين مسدد بالكامل، والرصيد زاد بمتبقيه.
    const s = savedState();
    expect(s.movements.length).toBe(base.movements.length + 1);
    const last = s.movements[s.movements.length - 1]!;
    expect(last.op).toBe('collect');
    expect(last.type).toBe('in');
    expect(last.fund).toBe('cash');
    expect(last.amount).toBe(45000);
    const d1 = s.debts.find((d) => d.id === 'د1')!;
    expect(d1.settled).toBe(true);
    expect(d1.remaining).toBe(0);
    expect(fundBalance(s.movements, 'cash')).toBe(beforeCash + 45000);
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
    await press(screen.getByText('ورشة الياسمين للخياطة'));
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
    expect(screen.queryByText(/فستان سهرة/)).toBeNull();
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
    await press(screen.getByText('ورشة الياسمين للخياطة'));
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
    await press(screen.getByText('ورشة الياسمين للخياطة'));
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
    await press(screen.getByText('ورشة الياسمين للخياطة'));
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
    await waitFor(() => expect(screen.getByText('اكتملت المطابقة')).toBeTruthy());
    await press(screen.getByText('حسناً'));
    // البطاقة من «مشروعي الآن» وجملة الانقطاع من الشاشة — كلاهما بعد
    // إكمال المراجعة (تبقى حتى إكمال الخطوات ثم تختفي).
    await waitFor(() => expect(screen.queryByText(/لنبدأ من وضعك الحالي/)).toBeNull());
    // وخطوة العدّ في الشاشة صارت «تم» بنتيجتها.
    expect(screen.getByText('تمّ')).toBeTruthy();
    expect(screen.getByText('فلوسك مطابقة.')).toBeTruthy();
  });
});
