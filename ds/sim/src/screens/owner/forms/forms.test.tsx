/**
 * forms.test.tsx — اختبار سلك نماذج العمليات الأربعة (P-63/P-64/P-65/
 * P-66): كل زر سريع يفتح نموذجه بالاسم الكامل (لا ورقة الحركة العامة)،
 * و«حوّل» يفتح نموذج التحويل، وورقة الحركة تبقى للـ«بيع أو طلب» وحده،
 * وسؤال المطابقة يفتح النموذج بوضع المطابقة (المبلغ معبّى بـ|Δ|).
 * فحص المنسق 0.19.0: آخر صندوق مستخدم افتراضيًا، والمبلغ يُعبّى بكامل
 * المتبقي لاسم له خطوط، والحفظ في شريط إجراءات الورقة (§4.1-3).
 */
import { beforeEach, describe, expect, it } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { act } from 'react';
import { App } from '../../../App';
import { SimProvider } from '../../../state/store';

/** نمط screens.test نفسه: كل fireEvent يفرغ act الخاص به ثم دقة. */
async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1 });
  fireEvent.pointerUp(target, { pointerId: 1 });
  await act(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
}

/** دخول المالك بعد البدء (الشعار أولاً — يُنتظر دور الشاشة). */
async function enterOwner() {
  render(
    <SimProvider>
      <App />
    </SimProvider>,
  );
  await waitFor(() => expect(document.querySelector('[data-sim-role-screen]')).toBeTruthy(), { timeout: 2500 });
  await press(screen.getByText('Zman Greens'));
  await act(async () => {
    await new Promise((r) => setTimeout(r, 300));
  });
}

/** بلاطات QuickActions تعمل بـonClick (نمط screens.test نفسه) — وبعد
 *  القرار 81ب أزرار الدرج في الشاشتين الرئيسيتين (والاتجاه فيها مقفول
 *  من الزر)، فدخول الوضع الحر بمفتاح الاتجاه الكامل من «عملية جديدة»
 *  في شاشة الحركات (القائمة القديمة كما هي — ليست من نطاق 81ب). */
async function openByQuickAction(label: string) {
  await enterOwner();
  fireEvent.click(screen.getByText(label).closest('button')!);
  await act(async () => {
    await new Promise((r) => setTimeout(r, 400));
  });
}

/** «عملية جديدة» (شريط فعل شاشة الحركات) — النماذج بمفتاح اتجاهها
 *  الحر: «تحصيل أو سداد» و«إيداع أو سحب» و«مصروف أو شراء» و«بيع أو
 *  طلب» كما في C-07. */
async function openByNewOperation(label: string) {
  await enterOwner();
  const tab = screen.getAllByRole('tab').find((b) => b.textContent === 'المالية')!;
  await press(tab);
  await act(async () => {
    await new Promise((r) => setTimeout(r, 350));
  });
  await press(screen.getAllByText('الكل')[0]!); // رابط الحركات
  await act(async () => {
    await new Promise((r) => setTimeout(r, 350));
  });
  await press(screen.getByRole('button', { name: 'عملية جديدة' }));
  await act(async () => {
    await new Promise((r) => setTimeout(r, 350));
  });
  fireEvent.click(screen.getByText(label).closest('button')!);
  await act(async () => {
    await new Promise((r) => setTimeout(r, 400));
  });
}

/** عنوان الورقة العليا — فلاش-أودِت 1: الورقات تتكدس في DOM
 *  (التحتية تبقى مرکبة تحت العليا) فالعنوان المطلوب آخرها. */
function topSheetTitle(): string | null {
  /* 12-sheet-or-page (أمر المالك 29/12/2026 البند 10): نماذج الكتابة
   *  صارت شاشات كاملة (size="full") فعنوانها .mds-sheet-title-full —
   *  والورقات العادية والألواح القصيرة بعنوانها .mds-sheet-title كما
   *  كانت. */
  return [...document.querySelectorAll('.mds-sheet-title, .mds-sheet-title-full')].pop()?.textContent ?? null;
}

/** جلسة نظيفة لكل اختبار: الحالة المحفوظة على الجهاز (وزرع بيانات
 *  الاختبار في بعضها) لا تتسرب إلى غيره — الاستقلال أقوى للفحص. */
beforeEach(() => {
  window.localStorage.clear();
});

describe('نماذج العمليات (P-63/P-64/P-65/P-66) — السلك من الأزرار السريعة', () => {
  it('«تحصيل أو سداد» يفتح نموذج P-63 باسمه الكامل لا ورقة الحركة', async () => {
    await openByQuickAction('تحصيل'); // البلاطة: تحصيل (السطر الواحد R4-14)
    await waitFor(() => expect(document.querySelector('.mds-sheet-title, .mds-sheet-title-full')?.textContent).toBe('تحصيل أو سداد'));
    expect(screen.getByText('الاسم')).toBeTruthy();
    expect(screen.getByText('دين قديم لك')).toBeTruthy();
  });

  it('«مصروف أو شراء» يفتح نموذج P-64 بتصنيفه وتوصيله وخيارات دفعه', async () => {
    await openByQuickAction('مصروف'); // البلاطة: مصروف
    await waitFor(() => expect(document.querySelector('.mds-sheet-title, .mds-sheet-title-full')?.textContent).toBe('مصروف أو شراء'));
    expect(screen.getByText('التصنيف')).toBeTruthy();
    expect(screen.getByText('تكلفة التوصيل')).toBeTruthy();
    expect(screen.getByText('مدفوع بالكامل')).toBeTruthy();
    expect(screen.getByText('آجل')).toBeTruthy();
  });

  it('«إيداع أو سحب» يفتح نموذج P-65 بمفتاح اتجاهه ومصدره (من «عملية جديدة» — أزرار الدرج تقفل الاتجاه)', async () => {
    await openByNewOperation('إيداع أو سحب شخصي'); // القائمة بالأسماء الكاملة (ListRow يعرض fullLabel)
    await waitFor(() => expect(topSheetTitle()).toBe('إيداع أو سحب شخصي'));
    // «إيداع» و«سحب» في مفتاح الاتجاه؛ وزر الحفظ «حفظ» في شريط الإجراءات.
    expect(screen.getAllByText('إيداع').length).toBeGreaterThan(0);
    expect(screen.getAllByText('سحب').length).toBeGreaterThan(0);
    expect(screen.getByText('من مالي الشخصي')).toBeTruthy();
    // فحص المنسق البند 2: الحفظ في شريط إجراءات الورقة (§4.1-3) —
    // داخل الورقة العليا (شريط «عملية جديدة» في شاشة الحركات خلفها).
    const topSheet = [...document.querySelectorAll('.mds-sheet')].pop()!;
    expect(topSheet.querySelector('.mds-action-bar')).not.toBeNull();
    expect(topSheet.querySelector('.mds-action-bar button')?.textContent).toBe('حفظ');
  });

  it('«بيع» يفتح نموذج P-60 «بيع أو طلب» (وصل من الوكيل الثاني)', async () => {
    await openByQuickAction('بيع'); // البلاطة: بيع (مميز)
    await waitFor(() =>
      expect(document.querySelector('[role=dialog][aria-label="بيع أو طلب"]')).toBeTruthy(),
    );
  });

  it('وضع المطابقة: ورقة المطابقة تفتح من رحلتها الحقيقية في شاشة اليوم وتعرض المسجّل وخياراته', async () => {
    // قرار المالك 24/12/2026: حُذفت المحفظة (كانت الصندوق السالب في
    //  البذرة) — الصندوق السالب يُحرَس ببيانات اختبار: تحويل مزروع 950 د
    //  من الكاش يجعله سالباً والإجمالي كما هو (النمط القائم — القرار 92:
    //  رصيد الكاش 892.750 فالزرع 950 د يبقيه تحت الصفر).
    // MICRO-R7 (05 §3): بطاقة الموقف حُذفت — الصندوق السالب صف «راجع
    //  الكاش، صار تحت الصفر» داخل «يحتاجك» وزره «راجع الكاش» يفتح شاشة
    //  «راجع فلوسك»، و«ابدأ» في «عدّ فلوسك» فيها يفتح ورقة المطابقة.
    const base = (await import('../../../state/initial')).initialState();
    const { DATA_VERSION } = await import('../../../state/storage');
    window.localStorage.setItem(
      `micro-sim:v${DATA_VERSION}`,
      JSON.stringify({
        version: DATA_VERSION,
        state: {
          movements: [...base.movements, { ...base.movements[0]!, id: 'اختبار-تحويل-سالب', op: 'transfer' as const, date: '2026-11-28', time: '08:00', type: 'transfer' as const, from: 'cash' as const, to: 'account' as const, amount: 950_000, party: null, note: 'اختبار', saved: true }],
        },
      }),
    );
    await enterOwner();
    // الصف السالب في المعروض دائماً (بين أكبر مبلغين أياً كان موضع العرض
    // الذي تنتهي ساعته) — وزر «راجع الكاش» في الكبيرة وحدها (جدول 05 §4)،
    // فمدخل «راجع فلوسك» من زر المالية (رحلة حقيقية مستقرة عن الساعة).
    const needs = document.querySelector('[data-section-kind="needs-you"]')!;
    expect(needs.textContent).toContain('راجع الكاش، صار تحت الصفر');
    await press(screen.getAllByText('المالية')[0]!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 350));
    });
    await press(screen.getByRole('button', { name: 'راجع فلوسك' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 350));
    });
    // شاشة «راجع فلوسك»: «ابدأ» في «عدّ فلوسك» آخرها يفتح ورقة المطابقة.
    const countStart = document.querySelector('[data-review-step="count"] button');
    expect(countStart).toBeTruthy();
    await press(countStart as HTMLElement);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 350));
    });
    await waitFor(() => expect(document.querySelector('.mds-sheet-title, .mds-sheet-title-full')?.textContent).toBe('راجع فلوسك'));
    // «المسجَّل» سطر لكل صندوق فعّال (صندوقان — قرار المالك: لا محفظة).
    expect(screen.getAllByText('المسجَّل').length).toBe(2);
    expect(screen.getAllByText('مطابق').length).toBe(2); // راديو لكل صندوق معروف
  });
});

describe('فكّ معرّف ورقة النموذج بوضع المطابقة (round-trip الأسئلة → النموذج)', () => {
  it('كل سؤال يفتح نموذجه بالمبلغ والصندوق والقفل الصحيحين', async () => {
    const { parseFormSheetId } = await import('./shared');
    // الأسئلة كما تبنيها ReconSheet.questionSheet
    const expense = parseFormSheetId('form:expense:recon:full:account:15000');
    expect(expense).toMatchObject({ name: 'expense', recon: { lock: 'full', fund: 'account', amount: 15000 } });
    const pay = parseFormSheetId('form:collect:recon:pay:cash:5000');
    expect(pay).toMatchObject({ name: 'collect', recon: { lock: 'pay', fund: 'cash', amount: 5000 } });
    const loan = parseFormSheetId('form:owner:recon:withdraw-loan:cash:10000');
    expect(loan).toMatchObject({ name: 'owner', recon: { lock: 'withdraw-loan', fund: 'cash', amount: 10000 } });
    const borrow = parseFormSheetId('form:owner:recon:deposit-borrowed:account:7000');
    expect(borrow).toMatchObject({ name: 'owner', recon: { lock: 'deposit-borrowed', fund: 'account', amount: 7000 } });
    expect(parseFormSheetId('form:expense')?.recon).toBeNull();
  });
});

describe('فحص المنسق 0.19.0 — النماذج الأربعة (الافتراضيات وشريط الحفظ)', () => {
  /** الجزء المضغوط من مجموعة «الصندوق»: زرها المضغوط اسمه صندوقه. */
  function pressedFundIn(groupLabel: string): string | null {
    const group = document.querySelector(`[role="group"][aria-label="${groupLabel}"]`);
    return group?.querySelector<HTMLButtonElement>('button[aria-pressed="true"]')?.textContent ?? null;
  }

  it('البند 1: «تحصيل أو سداد» يفتح و«الحساب» مختار — آخر صندوق استُخدم (ح20 من الحساب)', async () => {
    await openByQuickAction('تحصيل');
    await waitFor(() => expect(document.querySelector('.mds-sheet-title, .mds-sheet-title-full')?.textContent).toBe('تحصيل أو سداد'));
    expect(pressedFundIn('الصندوق')).toBe('الحساب');
  });

  it('البند 1: «إيداع أو سحب شخصي» يفتح و«الحساب» مختار — آخر صندوق استُخدم', async () => {
    await openByNewOperation('إيداع أو سحب شخصي');
    await waitFor(() => expect(topSheetTitle()).toBe('إيداع أو سحب شخصي'));
    expect(pressedFundIn('الصندوق')).toBe('الحساب');
  });

  it('جدول حقول P-63: اسم له خطوط مفتوحة ← المبلغ يُعبّى بكامل المتبقي (سلمى الحوراني 187.500 د)', async () => {
    await openByQuickAction('تحصيل');
    await waitFor(() => expect(document.querySelector('.mds-sheet-title, .mds-sheet-title-full')?.textContent).toBe('تحصيل أو سداد'));
    const input = document.querySelector<HTMLInputElement>('.mds-name-field input');
    expect(input).not.toBeNull();
    fireEvent.change(input!, { target: { value: 'سلمى الحوراني' } });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 60));
    });
    // د1: متبقي 45000 فلس = 45 د — كامل المتبقي معبّى (عرض الحقل بثلاث
    // خانات: 187.500) قابلًا للتعديل.
    const amount = screen.getByLabelText('المبلغ') as HTMLInputElement;
    expect(amount.value).toBe('187.500');
    // وكتابة المستخدم تُحترم: تعديل المبلغ لا يُداس بتغيير الاسم بعده.
    fireEvent.change(amount, { target: { value: '20' } });
    fireEvent.change(input!, { target: { value: 'أبو محمد (محل النور للهدايا)' } });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 60));
    });
    expect((screen.getByLabelText('المبلغ') as HTMLInputElement).value).toBe('20.000');
  });

  it('البند 2: «مصروف أو شراء» زره «حفظ» داخل شريط إجراءات الورقة ومصدر الدفع «الحساب» افتراضيًا', async () => {
    await openByQuickAction('مصروف');
    await waitFor(() => expect(document.querySelector('.mds-sheet-title, .mds-sheet-title-full')?.textContent).toBe('مصروف أو شراء'));
    const bar = document.querySelector('.mds-sheet .mds-action-bar');
    expect(bar).not.toBeNull();
    expect(bar?.querySelector('button')?.textContent).toBe('حفظ');
    // مصدر الدفع C-03: «الحساب» مختار (آخر صندوق) — يظهر مع «مدفوع بالكامل».
    expect(pressedFundIn('مصدر الدفع')).toBe('الحساب');
  });

  it('P-66 «تحويل»: مختاران برصيد كل صندوق، وزر «حفظ» في الشريط، والتبديل يقلب الصندوقين', async () => {
    await enterOwner();
    await press(screen.getAllByText('المالية')[0]!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 350));
    });
    // القرار 81ب: «تحويل» زر في الدرج (حُذف «حوّل» من عنوان «فلوسك» —
    // فعل واحد في مكان واحد) — والبلاطة تُفعّل بـonClick الأصلي.
    fireEvent.click(screen.getByRole('button', { name: 'تحويل بين الصناديق' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 400));
    });
    await waitFor(() => expect(document.querySelector('.mds-sheet-title, .mds-sheet-title-full')?.textContent).toBe('تحويل'));
    // مختاران (من/إلى): كل صندوق رقاقة برصيده تحتها («تحت كل صندوق رصيده
    // الحالي») — لا سطر اتجاه مكرر ولا Well أرصدة منفصل بعد المبلغ.
    const pickers = document.querySelectorAll('.mds-fund-picker');
    expect(pickers.length).toBeGreaterThanOrEqual(2);
    const selectedIn = (root: Element | null | undefined) =>
      root?.querySelector('[role="radio"][aria-checked="true"]')?.textContent ?? '';
    // الافتراضي: من الكاش (رصيده 892.750) إلى الحساب (رصيده 1.379.000).
    expect(selectedIn(pickers[0])).toContain('الكاش');
    expect(selectedIn(pickers[0])).toMatch(/892/);
    expect(selectedIn(pickers[1])).toContain('الحساب');
    expect(selectedIn(pickers[1])).toMatch(/1,379/); // رصيد الحساب 1.379.000
    expect(document.querySelector('.mds-sheet .mds-action-bar button')?.textContent).toBe('حفظ');
    // زر التبديل يقلب الصندوقين فورًا (زر المكتبة يعمل باللمس لا click).
    await press(screen.getByRole('button', { name: 'تبديل الصندوقين' }));
    const flipped = document.querySelectorAll('.mds-fund-picker');
    expect(selectedIn(flipped[0])).toContain('الحساب');
    expect(selectedIn(flipped[1])).toContain('الكاش');
  });
});
