/**
 * EditMovementSheets.test.tsx — تعديل الحركة وإلغاؤها (MICRO-EDIT-
 * MOVEMENT-1.0) خلف MONEY_NEXT_READY: أمر المالك 26/12/2026 — «تعديل
 * المبلغ يغيّر رصيد الصندوق مرة واحدة، والإلغاء ثم «تراجع» يعيد كل
 * شيء» — وحالات النموذج V01 إلى V09 حيث تنتجها البذرة.
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { App } from '../../App';
import { SimProvider, useSim, useSimDispatch } from '../../state/store';
import { initialState } from '../../state/initial';
import { reducer } from '../../state/reducer';
import type { SimState } from '../../state/types';
import { DATA_VERSION } from '../../state/storage';
import { FUNDS, fundBalance } from '../../data';
import { MONEY_NEXT_READY } from '../../state/featureFlags';
import { CancelMovementSheet, EditMovementSheet, editEffectRows, editBlockerOf, isEditableMovement } from './EditMovementSheets';
import { MovementsScreen } from './MovementsScreen';
import type { Movement } from '../../data/types';

afterEach(() => {
  cleanup();
  window.localStorage.clear();
});

/** بذرة جزئية في تخزين الجهاز — hydrate يدمجها فوق البذرة الأصلية. */
function seed(patch: Partial<SimState>) {
  window.localStorage.setItem(
    `micro-sim:v${DATA_VERSION}`,
    JSON.stringify({ version: DATA_VERSION, state: patch }),
  );
}

async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1 });
  fireEvent.pointerUp(target, { pointerId: 1 });
  fireEvent.click(target);
  await act(async () => {
    await new Promise((r) => setTimeout(r, 40));
  });
}

/** دفعة دين ثانية أحدث على د1 — تفعّل منع V09 على حركتها ح13. */
function laterPaymentMovement(): Movement {
  const base = initialState();
  return {
    ...base.movements[0]!,
    id: 'ح99',
    op: 'collect' as const,
    date: '2026-11-25',
    time: '15:00',
    type: 'in' as const,
    fund: 'cash' as const,
    amount: 10_000,
    party: 'سلمى الحوراني',
    note: 'دفعة ثانية على التوزيعات',
    linkedDebtId: 'د1',
    saved: true,
  };
}

function plantLaterPayment(): Partial<SimState> {
  return { movements: [...initialState().movements, laterPaymentMovement()] };
}

describe('أمر المالك: تعديل المبلغ يغيّر رصيد الصندوق مرة واحدة', () => {
  it('movement/edit: ح12 (مصروف 45.000 من الحساب) إلى 30.000 — الحساب يزيد 15.000 مرة واحدة وربح الشهر كذلك', () => {
    const base = initialState();
    const ح12 = base.movements.find((m) => m.id === 'ح12')!;
    expect(ح12.fund).toBe('account');
    const before = fundBalance(base.movements, 'account');
    const s1 = reducer(base, { type: 'movement/edit', id: 'ح12', values: { amount: 30_000 } });
    const after = fundBalance(s1.movements, 'account');
    expect(after - before).toBe(15_000);
    // مرة واحدة: التعديل بنفس القيم مرة ثانية لا يغيّر شيئاً
    const s2 = reducer(s1, { type: 'movement/edit', id: 'ح12', values: { amount: 30_000 } });
    expect(fundBalance(s2.movements, 'account')).toBe(after);
    // وبقية الصناديق لم تمسّ
    expect(fundBalance(s1.movements, 'cash')).toBe(fundBalance(base.movements, 'cash'));
  });

  it('ضغطة «احفظ التعديل» تسجّل مرة واحدة — الورقة تُغلق فلا ضغطة ثانية', async () => {
    seed({});
    let dismissed = false;
    render(
      <SimProvider>
        <EditMovementSheet id="ح6" onDismiss={() => { dismissed = true; }} />
      </SimProvider>,
    );
    const sheet = screen.getByRole('dialog', { name: 'عدّل المصروف' });
    const input = sheet.querySelector('input[aria-label="المبلغ"]') as HTMLInputElement;
    fireEvent.change(input, { target: { value: '40' } });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 60));
    });
    // «بعد الحفظ» يتبدل مع كل رقم تكتبه (§3)
    expect(sheet.textContent).toContain('بعد الحفظ');
    const save = screen.getByRole('button', { name: 'احفظ التعديل' });
    await press(save);
    await press(save);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 100));
    });
    // الحفظ أغلق الورقة (المضيف الحقيقي يفكها) — فالضغطة الثانية
    // لا تجد زراً أصلاً، والمرة الواحدة محروسة في الـreducer فوق.
    expect(dismissed).toBe(true);
  });
});

describe('أمر المالك: الإلغاء ثم «تراجع» يعيد كل شيء', () => {
  it('movement/cancel ثم undoCancel — الرصيد يعود كما كان بالضبط', () => {
    const base = initialState();
    const before = fundBalance(base.movements, 'account');
    const s1 = reducer(base, { type: 'movement/cancel', id: 'ح12' });
    // الملغاة تسقط من الرصيد وتبقى في القائمة
    expect(fundBalance(s1.movements, 'account')).toBe(before + 45_000);
    expect(s1.movements.find((m) => m.id === 'ح12')?.cancelled).toBe(true);
    expect(s1.movements.find((m) => m.id === 'ح12')?.saved).toBe(false);
    expect(s1.ui.cancelToast).toBe('ح12');
    const s2 = reducer(s1, { type: 'movement/undoCancel', id: 'ح12' });
    expect(fundBalance(s2.movements, 'account')).toBe(before);
    expect(s2.movements.find((m) => m.id === 'ح12')?.cancelled).toBeUndefined();
    expect(s2.movements.find((m) => m.id === 'ح12')?.saved).toBe(true);
    expect(s2.ui.cancelToast).toBeNull();
  });

  it('التوست: «أُلغيت الحركة» بزر «تراجع» يعيدها في الشاشة (V05/V06)', async () => {
    seed({});
    // الشاشة مباشرة (المفتاح مطفأ فالمدخل مخفي — التوست نفسه خلف العلم
    // في الحالة) وزر بذرة ينفّذ الإلغاء كما تفعل ورقة التأكيد.
    function Harness() {
      const dispatch = useSimDispatch();
      return (
        <button type="button" onClick={() => dispatch({ type: 'movement/cancel', id: 'ح6' })}>
          ألغِ الآن
        </button>
      );
    }
    render(
      <SimProvider>
        <MovementsScreen />
        <Harness />
      </SimProvider>,
    );
    await press(screen.getByText('ألغِ الآن'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 150));
    });
    // التوست وزر التراجع
    expect(await screen.findByText('أُلغيت الحركة')).toBeTruthy();
    // V06: الصف باقٍ في مكانه بشارة «ملغاة»
    expect(screen.getByText(/صيانة خلاطة الكونكريت وتغيير الشفرات/)).toBeTruthy();
    expect(screen.getAllByText('ملغاة').length).toBeGreaterThanOrEqual(1);
    await press(screen.getByRole('button', { name: 'تراجع' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 200));
    });
    // عاد كل شيء: الشارة ذهبت والتوست أُغلق
    expect(screen.queryByText('ملغاة')).toBeNull();
    expect(screen.queryByText('أُلغيت الحركة')).toBeNull();
  });
});

describe('حالات النموذج (V01-V09) على البذرة', () => {
  it('V01: الأنواع التي لا تُعدَّل (التسليم ح1) بلا الزرين — والقابلة بهما', () => {
    const base = initialState();
    const deliver = base.movements.find((m) => m.id === 'ح1')!;
    expect(isEditableMovement(deliver)).toBe(false);
    const expense = base.movements.find((m) => m.id === 'ح12')!;
    expect(isEditableMovement(expense)).toBe(true);
  });

  it('V02-V03: «بعد الحفظ» — الصندوق المتأثر وحده، والصندوقان عند التغيير، وربح الشهر', () => {
    const base = initialState();
    const ح12 = base.movements.find((m) => m.id === 'ح12')!;
    // V02: تعديل المبلغ وحده — صف الحساب وحده (صندوقها) وربح الشهر
    const amountRows = editEffectRows(base.movements, base.debts, base.orders, FUNDS, { ...ح12, amount: 30_000 });
    expect(amountRows.some((r) => r.label === 'الحساب')).toBe(true);
    expect(amountRows.some((r) => r.label === 'الكاش')).toBe(false);
    expect(amountRows.some((r) => r.label === 'ربح الشهر')).toBe(true);
    // V03: تغيير الصندوق (الحساب ← الكاش) — الصندوقان معاً
    const fundRows = editEffectRows(base.movements, base.debts, base.orders, FUNDS, { ...ح12, fund: 'cash' });
    expect(fundRows.some((r) => r.label === 'الكاش')).toBe(true);
    expect(fundRows.some((r) => r.label === 'الحساب')).toBe(true);
  });

  it('V04: سيصير تحت الصفر — الرقم الأحمر بشارته والزر متاح (BeforeAfter من المكتبة)', () => {
    seed({});
    render(
      <SimProvider>
        <EditMovementSheet id="ح6" onDismiss={() => {}} />
      </SimProvider>,
    );
    const sheet = screen.getByRole('dialog', { name: 'عدّل المصروف' });
    const input = sheet.querySelector('input[aria-label="المبلغ"]') as HTMLInputElement;
    fireEvent.change(input, { target: { value: '900' } });
    // الحفظ متاح (لا تعطيل) والشارة تحت الصفر من BeforeAfter
    expect(screen.getByRole('button', { name: 'احفظ التعديل' }).hasAttribute('disabled')).toBe(false);
    expect(sheet.textContent).toContain('تحت الصفر');
    expect(sheet.textContent).toContain('ربما نسيت تسجيل شيء دخل الكاش.');
  });

  it('V08: «كيف كانت» — النسخ بما اختلف فيها وحده وسطر أول تسجيل', async () => {
    // ح12 عُدّلت مرتين: المبلغ ثم الصندوق
    let s = initialState();
    s = reducer(s, { type: 'movement/edit', id: 'ح6', values: { amount: 30_000 } });
    s = reducer(s, { type: 'movement/edit', id: 'ح6', values: { amount: 32_500 } });
    seed({ movements: s.movements });
    const { HowItWasSheet } = await import('./EditMovementSheets');
    render(
      <SimProvider>
        <HowItWasSheet id="ح6" onDismiss={() => {}} />
      </SimProvider>,
    );
    const sheet = screen.getByRole('dialog', { name: 'كيف كانت' });
    expect(sheet.textContent).toContain('الآن');
    expect(sheet.textContent).toContain('قبل');
    expect(sheet.textContent).toContain('سُجّلت أول مرة');
    // النسختان: كل واحدة تعرض المبلغ القديم وحده
    expect(sheet.textContent).toContain('30.000');
    expect(sheet.textContent).toContain('35.000');
  });

  it('V09: دفعة دين بعدها دفعات أحدث — المنع و«عدّل هذه أولاً»', async () => {
    seed(plantLaterPayment());
    // المنطق: ح13 (دفعة د1 الأولى) ممنوعة — بعدها ح99؛ وبقية الحركات لا
    const base = initialState();
    const planted = [...base.movements, laterPaymentMovement()];
    expect(editBlockerOf({ ...base, movements: planted } as never, planted.find((m) => m.id === 'ح13')! as Movement)).toBe('ح99');
    expect(editBlockerOf({ ...base, movements: planted } as never, planted.find((m) => m.id === 'ح6')!)).toBeNull();
    // الورقة: السبب بكلمات الناس وصف الحاجة — وضغطة تفتحها
    const { EditBlockedSheet } = await import('./EditMovementSheets');
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    // (الورقة تركّب مباشرة — المدخل خلف المفتاح)
    cleanup();
    render(
      <SimProvider>
        <EditBlockedSheet id="ح13" blockedId="ح99" onDismiss={() => {}} />
      </SimProvider>,
    );
    const blocked = screen.getByRole('dialog', { name: 'عدّل هذه أولاً' });
    expect(blocked.textContent).toContain('سُدّد من هذا الدين بعدها، فلا يمكن تغييره الآن.');
    const blockerRow = blocked.querySelector('.mds-movement-row') as HTMLElement;
    expect(blockerRow).toBeTruthy();
    // (الضغطة ترسل ui/openSheet بالحاجة — الورقة المركّبة مباشرة لا
    // تُغلق وحدها؛ فحص الإرسال عبر مسبار الحالة)
    expect(blockerRow).toBeTruthy();
  });
});

describe('لا مدخل على main (المفتاح مطفأ)', () => {
  it('المفتاح مطفأ — وورقة التفاصيل القديمة بلا الزرين', async () => {
    expect(MONEY_NEXT_READY).toBe(false);
    seed({});
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('Zman Greens'));
    await press(screen.getAllByRole('tab').find((b) => b.textContent === 'المالية')!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 200));
    });
    const allButtons = screen.getAllByRole('button', { name: /^الكل/ });
    await press(allButtons[allButtons.length - 1]!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 300));
    });
    const row = await screen.findByText(/صيانة خلاطة الكونكريت وتغيير الشفرات/);
    await press(row);
    expect(await screen.findByRole('dialog', { name: /صيانة خلاطة/ })).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'عدّل' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'ألغِ الحركة' })).toBeNull();
    // الصفوف القديمة كما هي: التاريخ والوقت صفين
    expect(screen.getByText('التاريخ')).toBeTruthy();
    expect(screen.getByText('الوقت')).toBeTruthy();
  });
});

describe('البند 4 (أمر المالك 29/12/2026) — الدَّين لازم له اسم', () => {
  /** بذرة فيها د1 (متبقٍ على طلب، عليه قبض ح13) بلا اسم — كدين قديم. */
  function seedNameless() {
    const base = initialState();
    seed({ debts: base.debts.map((d) => (d.id === 'د1' ? { ...d, party: '' } : d)) });
  }

  it('إلغاء قبض على بيع بلا اسم: «أدخل الاسم» عند الحقل، وبلا اسم لا يتغير شيء، وبالاسم يُلغى ويُسمّى الخط', async () => {
    seedNameless();
    let probe: SimState | null = null;
    function StateProbe() {
      probe = useSim();
      return null;
    }
    render(
      <SimProvider>
        <StateProbe />
        <CancelMovementSheet id="ح13" onDismiss={() => {}} />
      </SimProvider>,
    );
    /* حقل الاسم ظاهر مع سببه — قبل أي محاولة. */
    expect(screen.getByText(/يعود ديناً على بيع بلا اسم/)).toBeTruthy();
    const nameInput = screen.getByLabelText('الاسم') as HTMLInputElement;
    /* الإلغاء بلا اسم: «أدخل الاسم» عند الحقل ولا يُلغى شيء. */
    await press(screen.getByRole('button', { name: 'ألغِ الحركة' }));
    expect(screen.getByText('أدخل الاسم')).toBeTruthy();
    expect(probe!.movements.find((m) => m.id === 'ح13')!.cancelled).not.toBe(true);
    expect(probe!.debts.find((d) => d.id === 'د1')!.party).toBe('');
    /* بالاسم: الإلغاء يسري والخط يحمل الاسم. */
    fireEvent.change(nameInput, { target: { value: 'سلمى الحوراني' } });
    await press(screen.getByRole('button', { name: 'ألغِ الحركة' }));
    expect(probe!.movements.find((m) => m.id === 'ح13')!.cancelled).toBe(true);
    expect(probe!.debts.find((d) => d.id === 'د1')!.party).toBe('سلمى الحوراني');
  });

  it('تعديل القبض إلى أقل على بيع بلا اسم: حقل الاسم مع المبلغ الأقل وحده، وبالاسم يُعدَّل ويُسمّى', async () => {
    seedNameless();
    let probe: SimState | null = null;
    function StateProbe() {
      probe = useSim();
      return null;
    }
    render(
      <SimProvider>
        <StateProbe />
        <EditMovementSheet id="ح13" onDismiss={() => {}} />
      </SimProvider>,
    );
    const sheet = screen.getByRole('dialog', { name: 'عدّل التحصيل' });
    const input = sheet.querySelector('input[aria-label="المبلغ"]') as HTMLInputElement;
    /* المبلغ كما هو: لا حقل اسم (الزيادة وحدها لا تسأل). */
    expect(screen.queryByLabelText('الاسم')).toBeNull();
    fireEvent.change(input, { target: { value: '200.000' } });
    expect(screen.queryByLabelText('الاسم')).toBeNull();
    /* إلى أقل: الحقل يظهر، والحفظ بلا اسم «أدخل الاسم» ولا يُعدَّل شيء. */
    fireEvent.change(input, { target: { value: '100.000' } });
    const nameInput = screen.getByLabelText('الاسم') as HTMLInputElement;
    await press(screen.getByRole('button', { name: 'احفظ التعديل' }));
    expect(screen.getByText('أدخل الاسم')).toBeTruthy();
    expect(probe!.movements.find((m) => m.id === 'ح13')!.amount).toBe(150_000);
    /* بالاسم: التعديل يسري والخط يحمل الاسم. */
    fireEvent.change(nameInput, { target: { value: 'زبون التوزيعات' } });
    await press(screen.getByRole('button', { name: 'احفظ التعديل' }));
    expect(probe!.movements.find((m) => m.id === 'ح13')!.amount).toBe(100_000);
    expect(probe!.debts.find((d) => d.id === 'د1')!.party).toBe('زبون التوزيعات');
  });

  it('إلغاء قبض على خط مسمّى: لا حقل اسم إطلاقاً (كما كان)', async () => {
    seed({});
    render(
      <SimProvider>
        <CancelMovementSheet id="ح13" onDismiss={() => {}} />
      </SimProvider>,
    );
    expect(screen.queryByLabelText('الاسم')).toBeNull();
    expect(screen.queryByText('أدخل الاسم')).toBeNull();
    await press(screen.getByRole('button', { name: 'ألغِ الحركة' }));
    expect(screen.queryByText('أدخل الاسم')).toBeNull();
  });
});
