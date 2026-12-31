/**
 * Part2Flag.test.tsx — الجزء 2 من أمر الوكيل الثالث (23/12/2026)،
 * وُقّف على 0.20.0 (البند 5 من أمر 25/12/2026): المفتاح مضاء الآن
 * (featureFlags.PAYMENTS_REVIEW_READY = true) — زرّا بطل «المالية»
 * («مواعيد الدفع» و«مطابقة الرصيد») وخطوة «دفعات فات موعدها» في المراجعة
 * ظاهرون معاً:
 *  1. المفتاح مضاء — لا يُطفأ بعد اليوم.
 *  2. تجميع دفعات الخطوة الثانية: أكثر من دفعة فاتت من موعد = مجموعة
 *     واحدة (سؤال مجمّع 2.6/L14)، والواحدة مجموعتها، ودين «عليك» ذو
 *     تاريخ يُعرف بمعرّفه لاستثنائه من خطوة الديون (§3.2).
 *  3. جواب الدفعات يُحفظ (review/answerPayment) ويمسحه «إنهاء» العدّ
 *     (recon/end عند الإتمام) فتبدأ مراجعة نظيفة (ق2/§3.4).
 *  4. مضاء: الزرّان على بطل «المالية» يفتحان شاشتيهما، والشاشتان
 *     تُجرَّبان إلى نهايتهما والرجوع.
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

describe('الجزء 2 — مفتاح واحد مضاء لزرّي البطاقة وخطوة الدفعات (0.20.0)', () => {
  it('المفتاح مضاء — الزران وخطوة الدفعات ظاهرون معاً (البند 5 من أمر 25/12/2026)', () => {
    expect(PAYMENTS_REVIEW_READY).toBe(true);
  });

  it('التجميع: ثلاث دفعات فاتت من موعد = مجموعة واحدة بالمجموع والمدى، ودفعة واحدة مجموعتها، والدين يُعرف بمعرّفه', () => {
    const groups = groupLatePayments([
      { scheduleId: 'p1', dueOn: '2026-09-05', amount: 25_000, name: 'إيجار المحل' },
      { scheduleId: 'p1', dueOn: '2026-10-05', amount: 25_000, name: 'إيجار المحل' },
      { scheduleId: 'p1', dueOn: '2026-11-05', amount: 25_000, name: 'إيجار المحل' },
      { scheduleId: 'p2', dueOn: '2026-11-20', amount: 12_500, name: 'اشتراك الهاتف' },
      { scheduleId: 'debt:د3', dueOn: '2026-11-25', amount: 12_500, name: 'أبو محمد (محل النور للهدايا)' },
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

  it('مضاء: زرّا «مواعيد الدفع» و«مطابقة الرصيد» على بطل «المالية»، والشاشتان إلى نهايتهما والرجوع', async () => {
    seed(absence(20));
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('Zman Greens'));
    await waitFor(() => expect(document.querySelector('main.sim-shell-screen')!.getAttribute('data-sim-screen')).toBe('today'));
    // «المالية»: الزرّان على البطل (المفتاح مضاء).
    const financeTab = [...document.querySelectorAll('.mds-tab-bar button')].find(
      (b) => b.textContent === 'المالية',
    )!;
    await press(financeTab);
    await waitFor(() => expect(document.querySelector('[data-sim-screen-body="finance"]')).toBeTruthy());
    const payDates = screen.getByRole('button', { name: 'مواعيد الدفع' });
    const review = screen.getByRole('button', { name: 'مطابقة الرصيد' });
    expect(payDates).toBeTruthy();
    expect(review).toBeTruthy();
    expect(document.querySelector('.mds-hero-surface .mds-hero-actions')).toBeTruthy();

    // ── «مواعيد الدفع» إلى نهايتها والرجوع ─────────────────────────
    await press(payDates);
    await waitFor(() => expect(document.querySelector('main.sim-shell-screen')!.getAttribute('data-sim-screen')).toBe('paymentSchedules'));
    // البذرة الحية: «فات موعدها» (إيجار المحل — شهران) و«هذا الأسبوع»
    // (كهرباء ومياه) و«الشهر القادم» (اشتراك ديسمبر).
    expect(screen.getByText('فات موعدها')).toBeTruthy();
    expect(screen.getByText('الشهر القادم')).toBeTruthy();
    // صف الكهرباء يفتح تفاصيل الدفعة و«دفعت» يفتح نموذج المصروف معبّأً
    // بلا تسجيل (PS-3) — نغلقه بلا حفظ.
    const row = [...document.querySelectorAll('[data-ds-check="object-row"]')].find(
      (r) => (r.textContent ?? '').includes('كهرباء ومياه'),
    ) as HTMLElement;
    await press(row.querySelector('.mds-object-row-area') ?? row);
    const paid = screen.getAllByRole('button', { name: 'دفعت' })[0]!;
    await press(paid);
    expect(document.querySelector('.mds-sheet')?.getAttribute('aria-label')).toBe('مصروف أو شراء');
    fireEvent.click(document.querySelector('.mds-scrim') ?? document.querySelector('.mds-sheet')!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 120));
    });
    // الرجوع إلى «المالية» (زر رجوع شريط «مواعيد الدفع» اسمه «رجوع» وحده).
    await press(screen.getByRole('button', { name: /^رجوع/ }));
    await waitFor(() => expect(document.querySelector('main.sim-shell-screen')!.getAttribute('data-sim-screen')).toBe('finance'));

    // ── «مطابقة الرصيد» إلى نهايتها والرجوع ───────────────────────────
    await press(screen.getByRole('button', { name: 'مطابقة الرصيد' }));
    await waitFor(() => expect(document.querySelector('main.sim-shell-screen')!.getAttribute('data-sim-screen')).toBe('moneyReview'));
    // الخطوة 2 ظاهرة الآن (المفتاح مضاء): مجموعتا البذرة — إيجار المحل
    // (مجمّعة: شهران) والكهرباء (واحدة).
    expect(screen.getByText('دفعات فات موعدها (2)')).toBeTruthy();
    // أجوبهما بلا عملية («لم أدفعها» و«لن أدفعه هذه المرة») فلا تتبدل
    // الأرصدة قبل العدّ.
    await press(screen.getByRole('button', { name: 'لم أدفعها' }));
    await press(screen.getByRole('button', { name: 'لن أدفعه هذه المرة' }));
    await waitFor(() => expect(screen.getAllByText('تمّ').length).toBe(1));
    // الديون السبعة: أولها «حُصِّل أو سُدِّد» (بورقة الصندوق) والباقي
    // «ما زال قائماً» — حتى تكتمل الخطوة.
    await press(screen.getAllByText('حُصِّل أو سُدِّد')[0]!);
    await press(screen.getByText('حساب'));
    await press(screen.getByText('تأكيد'));
    let guard = 0;
    let stillOpen = [...document.querySelectorAll('.mds-review-card-buttons button')].find(
      (b) => b.textContent === 'ما زال قائماً',
    );
    while (stillOpen && guard++ < 14) {
      await press(stillOpen);
      await act(async () => {
        await new Promise((r) => setTimeout(r, 150));
      });
      stillOpen = [...document.querySelectorAll('.mds-review-card-buttons button')].find(
        (b) => b.textContent === 'ما زال قائماً',
      );
    }
    expect(stillOpen).toBeUndefined();
    // العدّ إلى نهايته: مطابق × 3 ثم «التالي» ثم «حسناً» — فتنتهي
    // المراجعة النظيفة (§3.4: كل الخطوات «تمّ»).
    await press(document.querySelector('.sim-review-count button')!);
    await waitFor(() => expect(screen.getByText(/رصيدك المسجَّل/)).toBeTruthy());
    const matches = screen
      .getAllByRole('radio', { name: 'مطابق' })
      .map((r) => r.closest('label')?.querySelector('input') ?? r);
    for (const m of matches) await press(m);
    await press(screen.getByText('التالي'));
    await waitFor(() => expect(screen.getByText('الرصيد مطابق')).toBeTruthy());
    await press(screen.getByText('حسناً'));
    // الرجوع إلى «المالية» (زر رجوع المراجعة «رجوع إلى مشروعي الآن» —
    // ui/back يعود إلى الشاشة التي فتحتها: المالية).
    await press(screen.getByRole('button', { name: /^رجوع/ }));
    await waitFor(() => expect(document.querySelector('main.sim-shell-screen')!.getAttribute('data-sim-screen')).toBe('finance'));
  });
});
