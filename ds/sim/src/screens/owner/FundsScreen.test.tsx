/**
 * FundsScreen.test.tsx — الصناديق (MICRO-FUNDS-1.0) خلف
 * MONEY_NEXT_READY: قبول المواصفة §8 على أرقامها («100 و60: الدمج يعطي
 * 160. ثم الفصل بـ40 يعطي 120 و40» — بزرع حالة نظيفة)، وعلى البذرة
 * الحقيقية (الكاش 892.750 والحساب 1.379.000)، وF01/F05/F06 كما في
 * النموذج — والمفتاح مطفأ فلا مدخل على main.
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { FundsScreen } from './FundsScreen';
import { SimProvider } from '../../state/store';
import { initialState } from '../../state/initial';
import { reducer } from '../../state/reducer';
import { fundBalance, totalBalance } from '../../data';
import { DATA_VERSION } from '../../state/storage';
import type { SimState } from '../../state/types';
import { MONEY_NEXT_READY } from '../../state/featureFlags';
import { App } from '../../App';

afterEach(() => {
  cleanup();
  window.localStorage.clear();
});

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

/** زرع حالة «100 و60»: حركتا افتتاح فقط — الكاش 100 والحساب 60. */
function plant100And60(): Partial<SimState> {
  const base = initialState();
  const cashIn = { ...base.movements[0]!, id: 'ب1', op: 'opening' as const, date: '2026-11-01', time: '09:00', type: 'in' as const, fund: 'cash' as const, amount: 100_000, party: null, note: 'بداية الكاش', saved: true };
  const accIn = { ...cashIn, id: 'ب2', fund: 'account' as const, amount: 60_000, note: 'بداية الحساب' };
  return { movements: [cashIn, accIn] };
}

function mount() {
  return render(
    <SimProvider>
      <FundsScreen />
    </SimProvider>,
  );
}

/** مبالغ Money مقسومة عناصر (الدينار والفلس منفصلان) فتُقرأ من نص
 *  الصفحة كاملة. */
function pageText(): string {
  return document.querySelector('[data-sim-screen-body="funds"]')?.textContent ?? '';
}

describe('قبول المواصفة §8 — زرع 100 و60', () => {
  it('الدمج يعطي 160 كله في الكاش، والفصل بـ40 يعطي 120 و40', () => {
    let s = initialState();
    seed(plant100And60());
    // عبر الreducer مباشرة (الشاشة ترسل الفعلين نفسيهما)
    const planted = { ...initialState(), ...plant100And60() } as SimState;
    s = planted;
    expect(fundBalance(s.movements, 'cash')).toBe(100_000);
    expect(fundBalance(s.movements, 'account')).toBe(60_000);
    const merged = reducer(s, { type: 'funds/merge' });
    expect(fundBalance(merged.movements, 'cash')).toBe(160_000);
    expect(fundBalance(merged.movements, 'account')).toBe(0);
    expect(merged.fundsMerged).toBe(true);
    // المجموع لم يتغير
    expect(totalBalance(merged.movements)).toBe(totalBalance(s.movements));
    const split = reducer(merged, { type: 'funds/split', amount: 40_000 });
    expect(fundBalance(split.movements, 'cash')).toBe(120_000);
    expect(fundBalance(split.movements, 'account')).toBe(40_000);
    expect(split.fundsMerged).toBe(false);
  });

  it('الربح لا يتغير بأي منهما (التحويل لا يدخل الربح)', () => {
    const planted = { ...initialState(), ...plant100And60() } as SimState;
    const merged = reducer(planted, { type: 'funds/merge' });
    const split = reducer(merged, { type: 'funds/split', amount: 40_000 });
    // المجموع واحد في الحالات الثلاث — لا مال خلق ولا فني
    expect(totalBalance(split.movements)).toBe(totalBalance(merged.movements));
    expect(totalBalance(merged.movements)).toBe(totalBalance(planted.movements));
  });
});

describe('الشاشة على البذرة الحقيقية (F01/F05/F06)', () => {
  it('F01: الرصيد المتاح 2.271.750، وبطاقتا الكاش والحساب برصيديهما، والأفعال الثلاثة', () => {
    seed({});
    mount();
    expect(screen.getByText('الرصيد المتاح')).toBeTruthy();
    expect(pageText()).toContain('2,271');
    expect(pageText()).toContain('271.750');
    expect(screen.getByText('نقد')).toBeTruthy();
    expect(screen.getByText('حساب')).toBeTruthy();
    expect(screen.getByText('حوّل بينهما')).toBeTruthy();
    expect(screen.getByText('مطابقة الرصيد')).toBeTruthy();
    expect(screen.getByText('ادمج الصندوقين')).toBeTruthy();
    expect(screen.getByText('يصير كله في النقد')).toBeTruthy();
    expect(screen.getByText('عدّ ما معك وقارنه')).toBeTruthy();
  });

  it('F04: تأكيد الدمج بصندوقيه وسهمه ومجموعه ونصه — والدمج يعمل', async () => {
    seed({});
    mount();
    await press(screen.getByText('ادمج الصندوقين'));
    const sheet = screen.getByRole('dialog', { name: 'تدمج الصندوقين؟' });
    expect(sheet.textContent).toContain('نقد');
    expect(sheet.textContent).toContain('حساب');
    expect(sheet.textContent).toContain('مجموع فلوسك لا يتغير. تفصلهما متى شئت.');
    expect(screen.getByRole('button', { name: 'رجوع' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'ادمجهما' })).toBeTruthy();
    await press(screen.getByRole('button', { name: 'ادمجهما' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 150));
    });
    // F05: الإطار المتقطع في مكان الحساب وراجع فلوسك وحده
    expect(await screen.findByText('افصل الحساب')).toBeTruthy();
    expect(screen.getByText('يرجع صندوقين كما كان')).toBeTruthy();
    expect(screen.queryByText('ادمج الصندوقين')).toBeNull();
    expect(screen.queryByText('حوّل بينهما')).toBeNull();
    // والكاش صار يحمل المجموع
    expect(pageText()).toContain('2,271');
  });

  it('F06: «كم في الحساب الآن؟» — المربعان يتبدلان، وأكثر مما معك يمنع', async () => {
    seed({});
    mount();
    await press(screen.getByText('ادمج الصندوقين'));
    await press(screen.getByRole('button', { name: 'ادمجهما' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 150));
    });
    await press(screen.getByText('افصل الحساب'));
    const sheet = screen.getByRole('dialog', { name: 'كم في الحساب الآن؟' });
    expect(sheet.textContent).toContain('يبقى في النقد');
    expect(sheet.textContent).toContain('في الحساب');
    const input = sheet.querySelector('input[aria-label="المبلغ في الحساب"]') as HTMLInputElement;
    // اكتب 200 — المربعان يتبدلان (2.071.750 و200.000)
    fireEvent.change(input, { target: { value: '200' } });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 60));
    });
    expect(sheet.textContent).toContain('2,071');
    expect(sheet.textContent).toContain('071.750');
    expect(sheet.textContent).toContain('200.000');
    // أكثر مما معك: الخطأ والزر معطل والمربعان على آخر صحيح
    fireEvent.change(input, { target: { value: '9999' } });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 60));
    });
    expect(sheet.textContent).toContain('أكثر مما معك. اكتب حتى 2,271.750 د.');
    expect(screen.getByRole('button', { name: 'افصل الحساب' }).hasAttribute('disabled')).toBe(true);
    expect(sheet.textContent).toContain('071.750');
    // صفر مقبول
    fireEvent.change(input, { target: { value: '0' } });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 60));
    });
    expect(screen.getByRole('button', { name: 'افصل الحساب' }).hasAttribute('disabled')).toBe(false);
  });
});

describe('لا مدخل على main (المفتاح مطفأ)', () => {
  it('المفتاح مطفأ — والمفتاح funds ليس في خريطة الشاشات الظاهرة', () => {
    expect(MONEY_NEXT_READY).toBe(false);
    const { container } = render(<App />);
    expect(container.querySelector('[data-sim-screen-body="funds"]')).toBeNull();
    expect(screen.getByText('Zman Greens')).toBeTruthy();
  });
});
