/**
 * Part2Flag.test.tsx — الجزء 2 من أمر الوكيل الثالث (23/12/2026):
 * زرّا بطاقة «رصيدك» وخطوة «دفعات فات موعدها» خلف مفتاح واحد مطفأ
 * (featureFlags.PAYMENTS_REVIEW_READY — يُقلب في 0.20.0 فقط):
 *  1. المفتاح مطفأ الآن (أمر المنسق) — يُقلب مع 0.20.0 وحدها.
 *  2. تجميع دفعات الخطوة الثانية: أكثر من دفعة فاتت من موعد = مجموعة
 *     واحدة (سؤال مجمّع 2.6/L14)، والواحدة مجموعتها، ودين «عليك» ذو
 *     تاريخ يُعرف بمعرّفه لاستثنائه من خطوة الديون (§3.2).
 *  3. جواب الدفعات يُحفظ (review/answerPayment) ويمسحه «إنهاء» العدّ
 *     (recon/end عند الإتمام) فتبدأ مراجعة نظيفة (ق2/§3.4).
 *  4. مطفأ: لا خطوة دفعات في المراجعة ولا زرّين على بطل «المالية».
 */
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { App } from '../../App';
import { PAYMENTS_REVIEW_READY } from '../../state/featureFlags';
import { groupLatePayments } from './MoneyReviewScreen';
import { SimProvider } from '../../state/store';
import { DATA_VERSION } from '../../state/storage';
import { initialState } from '../../state/initial';
import { reducer } from '../../state/reducer';
import type { SimState } from '../../state/types';

/** بذرة جزئية في تخزين الجهاز — hydrate يدمجها فوق البذرة الأصلية. */
function seed(patch: Partial<SimState>) {
  window.localStorage.setItem(
    `micro-sim:v${DATA_VERSION}`,
    JSON.stringify({ version: DATA_VERSION, state: patch }),
  );
}

/** غياب محاكى بالأيام (مفتاح اللوحة نفسه يضبط 20). */
function absence(days: number): Partial<SimState> {
  return { reviews: { ...(initialState().reviews), simAbsenceDays: days } };
}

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

afterEach(() => {
  cleanup();
  window.localStorage.clear();
});

describe('الجزء 2 — مفتاح واحد مطفأ لزرّي البطاقة وخطوة الدفعات', () => {
  it('المفتاح مطفأ الآن — لا يُقلب إلا مع 0.20.0 (أمر المنسق: لا تشغّل المفتاح)', () => {
    expect(PAYMENTS_REVIEW_READY).toBe(false);
  });

  it('التجميع: ثلاث دفعات فاتت من موعد = مجموعة واحدة بالمجموع والمدى، ودفعة واحدة مجموعتها، والدين يُعرف بمعرّفه', () => {
    const groups = groupLatePayments([
      { scheduleId: 'p1', dueOn: '2026-09-05', amount: 25_000, name: 'إيجار المحل' },
      { scheduleId: 'p1', dueOn: '2026-10-05', amount: 25_000, name: 'إيجار المحل' },
      { scheduleId: 'p1', dueOn: '2026-11-05', amount: 25_000, name: 'إيجار المحل' },
      { scheduleId: 'p2', dueOn: '2026-11-20', amount: 12_500, name: 'اشتراك الهاتف' },
      { scheduleId: 'debt:د3', dueOn: '2026-11-25', amount: 12_500, name: 'أبو محمد (بقالة النور)' },
    ]);
    expect(groups).toHaveLength(3);
    const rent = groups.find((g) => g.id === 'p1')!;
    expect(rent.occurrences).toHaveLength(3);
    expect(rent.total).toBe(75_000);
    expect(rent.firstDueOn).toBe('2026-09-05');
    expect(rent.lastDueOn).toBe('2026-11-05');
    expect(rent.debtId).toBeNull();
    const phone = groups.find((g) => g.id === 'p2')!;
    expect(phone.occurrences).toHaveLength(1);
    expect(phone.total).toBe(12_500);
    // دين «عليك» ذو تاريخ: معرّفه يُستخرج لاستثنائه من خطوة الديون.
    const debt = groups.find((g) => g.id === 'debt:د3')!;
    expect(debt.debtId).toBe('د3');
    // الترتيب: أقدم أول دفعة فاتت أولاً.
    expect(groups.map((g) => g.id)).toEqual(['p1', 'p2', 'debt:د3']);
  });

  it('جواب الدفعات يُحفظ فوراً (review/answerPayment) ويُمسح عند «إنهاء» العدّ فتبدأ مراجعة نظيفة', () => {
    let s = reducer(initialState(), { type: 'review/answerPayment', groupId: 'p1', value: 'notPaid' });
    expect(s.reviews.payments.p1).toBe('notPaid');
    // «إنهاء» العدّ (recon/end بعد الإتمام — الخطوة 53 بلا فرق ولا
    // أسئلة) يمسح أجوبة الدفعات كما يمسح الطلبات والديون (ق2).
    s = reducer(
      { ...s, ui: { ...s.ui, recon: { step: 53, countings: [], proposal: null, questionFund: null, unknownRemaining: 0, resultLines: [], questionsAsked: 0 } } },
      { type: 'recon/end' },
    );
    expect(s.reviews.payments).toEqual({});
    expect(s.reviews.orders).toEqual({});
    expect(s.reviews.lastDone).toBe('2026-11-27');
  });

  it('مطفأ: المراجعة بلا خطوة «دفعات فات موعدها» وبطل «المالية» بلا زرّي «مواعيد الدفع» و«راجع فلوسك»', async () => {
    seed(absence(20));
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('ورشة الياسمين للخياطة'));
    await waitFor(() => expect(document.querySelector('main.sim-shell-screen')!.getAttribute('data-sim-screen')).toBe('today'));
    await press(screen.getByText('ابدأ'));
    await waitFor(() => expect(document.querySelector('main.sim-shell-screen')!.getAttribute('data-sim-screen')).toBe('moneyReview'));
    // لا خطوة دفعات — المفتاح مطفأ.
    expect(document.querySelector('[data-review-step="payments"]')).toBeNull();
    expect(screen.queryByText('دفعات فات موعدها')).toBeNull();
    // وبطل «المالية» بلا الزرّين — البطاقة بحالتها القائمة (لا أزرار).
    const back = screen.queryByRole('button', { name: /رجوع إلى/ });
    if (back) await press(back);
    const financeTab = [...document.querySelectorAll('.mds-tab-bar button')].find(
      (b) => b.textContent === 'المالية',
    )!;
    await press(financeTab);
    await waitFor(() => expect(document.querySelector('[data-sim-screen-body="finance"]')).toBeTruthy());
    expect(screen.queryByText('مواعيد الدفع')).toBeNull();
    expect(screen.queryByText('راجع فلوسك')).toBeNull();
    expect(document.querySelector('.mds-hero-surface .mds-hero-actions')).toBeNull();
  });
});
