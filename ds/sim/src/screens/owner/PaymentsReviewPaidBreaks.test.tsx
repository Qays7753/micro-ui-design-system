/**
 * PaymentsReviewPaidBreaks.test.tsx — أمر 24/12 (ج1): أجوبة الدفعات في
 * «مطابقة الرصيد» عبر الشاشة — إصلاح عطل البند 188 (markPaid بمعرّف حركة
 * مخترع: الدفعات تُغلق والرصيد لا يتحرك). المفتاح مطفأ في main (أمر
 * المنسق — يُقلب مع 0.20.0 وحدها)؛ هذا الملف يشغّله في جهازه وحده:
 *
 *  R1 «دفعتها كلها» (إيجار المحل، دفعتان 90.000): الرصيد ينقص بمجموعها
 *     مرة واحدة، وعدد العمليات +2، وكل دفعة paid بمعرّف حركة موجودة
 *     فعلاً (لا معرّف مخترع)، والجواب يُحفظ والدفعة تختفي من الخطوة،
 *     وToast «تراجع» بعدها.
 *  R2 «تراجع» (البند 4): يعيد كل شيء — الرصيد والعمليات وسجلات الدفع
 *     مفتوحة والبطاقة بلا جواب.
 *  R3 «دفعت» الفردي (كهرباء ومياه 205.000، البند 3): النموذج القائم
 *     يفتح فوق المراجعة معبّأً، وبعد الحفظ يعود إلى المراجعة والدفعة
 *     تختفي منها، والرصيد −205.000 بعملية واحدة مربوطة بحركة موجودة،
 *     و«تراجع» يعيدها.
 *  R4 فتح «دفعت» ثم الرجوع بلا حفظ: لا جواب ولا عملية (PS-3 — لا
 *     يُسجَّل شيء قبل «حفظ»).
 */
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { act, cleanup, fireEvent, render, waitFor } from '@testing-library/react';
import { SimProvider, useSim, useSimDispatch } from '../../state/store';

// المفتاح مشغّل في هذا الملف وحده (الاختبار يجري مسار 0.20.0 قبل
// قلبها) — مطفأ في main بأمر المنسق ولا يُقلب هنا.
vi.mock('../../state/featureFlags', () => ({ PAYMENTS_REVIEW_READY: true }));

import { MoneyReviewScreen } from './MoneyReviewScreen';
import { SIM_TODAY, fundBalance, totalBalance } from '../../data';
import { occurrencesOf } from '../../state/paymentSchedule';

function Harness({ onReady }: { onReady: (d: ReturnType<typeof useSimDispatch>) => void }) {
  onReady(useSimDispatch());
  return null;
}
function StateProbe({ onState }: { onState: (s: ReturnType<typeof useSim>) => void }) {
  onState(useSim());
  return null;
}
async function settle(ms = 150) {
  await act(async () => {
    await new Promise((r) => setTimeout(r, ms));
  });
}
function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1, pointerType: 'touch' });
  fireEvent.pointerUp(target, { pointerId: 1, pointerType: 'touch' });
  fireEvent.click(target);
}

/** المراجعة فوق مخزن نظيف — المفتاح مشغّل فخطوة الدفعات ظاهرة. */
async function openReview() {
  let dispatch: ReturnType<typeof useSimDispatch> | null = null;
  let state: ReturnType<typeof useSim> | null = null;
  await act(async () => {
    render(
      <SimProvider>
        <Harness onReady={(d) => { dispatch = d; }} />
        <StateProbe onState={(s) => { state = s; }} />
        <MoneyReviewScreen />
      </SimProvider>,
    );
  });
  await settle(300);
  return {
    dispatch: dispatch!,
    get state() { return state as never as ReturnType<typeof useSim>; },
  };
}

/** زر بنصه المقصوص حرفياً (لا جزء من نص أطول). */
function buttonBy(text: string): HTMLButtonElement {
  const b = [...document.querySelectorAll('button')].find(
    (x) => (x.textContent ?? '').trim() === text,
  );
  expect(b, `زر «${text}»`).toBeTruthy();
  return b!;
}

/** بطاقات خطوة الدفعات الظاهرة الآن. */
function paymentCards(): HTMLElement[] {
  const box = document.querySelector('[data-review-step-cards="payments"]');
  expect(box).toBeTruthy();
  return [...box!.querySelectorAll('.mds-review-card')] as HTMLElement[];
}

beforeEach(() => {
  window.localStorage.clear();
});
afterEach(() => {
  cleanup();
  window.localStorage.clear();
});

describe('أمر 24/12 ج1 — أجوبة الدفعات عبر الشاشة (البند 188)', () => {
  test('R1+R2: «دفعتها كلها» — الرصيد ينقص بمجموع الدفعات بعمليات موجودة فعلاً، و«تراجع» يعيد كل شيء', async () => {
    const ctx = await openReview();
    const st0 = ctx.state;
    const total0 = totalBalance(st0.movements);
    const cash0 = fundBalance(st0.movements, 'cash');
    const moves0 = st0.movements.length;
    // الخطوة ظاهرة بمجموعتيها: إيجار المحل (دفعتان) وكهرباء ومياه (واحدة).
    expect(document.querySelector('[data-review-step="payments"]')).toBeTruthy();
    expect(buttonBy('دفعتها كلها')).toBeTruthy();
    expect(buttonBy('دفعت')).toBeTruthy();

    // R1 — «دفعتها كلها» لإيجار المحل (90.000 = دفعتان 45.000).
    press(buttonBy('دفعتها كلها'));
    await settle(400);

    const st1 = ctx.state;
    // الرصيد ينقص بمجموع الدفعات مرة واحدة (كان لا يتحرك أصلاً).
    expect(totalBalance(st1.movements)).toBe(total0 - 90_000);
    expect(fundBalance(st1.movements, 'cash')).toBe(cash0 - 90_000);
    // عدد العمليات يزيد بعددها (+2 لا أكثر).
    expect(st1.movements.length).toBe(moves0 + 2);
    // كل دفعة مدفوعة بمعرّف حركة موجودة فعلاً — بمبلغها وتاريخ اليوم.
    const ps1a = st1.paymentSchedules.find((p) => p.id === 'PS1')!;
    const past1 = occurrencesOf(ps1a, st1.paymentOccurrences, SIM_TODAY).filter(
      (o) => o.dueOn < SIM_TODAY,
    );
    expect(past1).toHaveLength(2);
    for (const o of past1) {
      expect(o.state).toBe('paid');
      const mv = st1.movements.find((m) => m.id === o.linkedMovementId);
      expect(mv, `حركة الدفعة ${o.dueOn} موجودة فعلاً`).toBeTruthy();
      expect(mv!.op).toBe('expense');
      expect(mv!.amount).toBe(45_000);
      expect(mv!.date).toBe(SIM_TODAY);
    }
    // الجواب محفوظ والدفعة اختفت من المراجعة، وToast التراجع ظاهر.
    expect(st1.reviews.payments['PS1']).toBe('paidAll');
    expect(paymentCards().some((c) => (c.textContent ?? '').includes('إيجار المحل'))).toBe(false);
    expect(document.body.textContent).toContain('سُجّل دفعها كلها');

    // R2 — «تراجع» يعيد كل شيء (البند 4).
    press(buttonBy('تراجع'));
    await settle(300);

    const st2 = ctx.state;
    expect(totalBalance(st2.movements)).toBe(total0);
    expect(fundBalance(st2.movements, 'cash')).toBe(cash0);
    expect(st2.movements.length).toBe(moves0);
    const ps1b = st2.paymentSchedules.find((p) => p.id === 'PS1')!;
    const past2 = occurrencesOf(ps1b, st2.paymentOccurrences, SIM_TODAY).filter(
      (o) => o.dueOn < SIM_TODAY,
    );
    for (const o of past2) {
      expect(o.state).toBe('open');
      expect(o.linkedMovementId == null).toBe(true);
    }
    expect(st2.reviews.payments['PS1']).toBeUndefined();
    // البطاقة عادت بلا جواب — زرّها ظاهر من جديد.
    expect(buttonBy('دفعتها كلها')).toBeTruthy();
    expect(paymentCards().some((c) => (c.textContent ?? '').includes('إيجار المحل'))).toBe(true);
  });

  test('R3: «دفعت» الفردي — النموذج فوق المراجعة، والحفظ يعود إليها والدفعة تختفي، و«تراجع» يعيدها', async () => {
    const ctx = await openReview();
    const st0 = ctx.state;
    const cash0 = fundBalance(st0.movements, 'cash');
    const moves0 = st0.movements.length;

    // «دفعت» الفردي لكهرباء ومياه (205.000 — المجموعة الوحيدة بسؤال فردي).
    press(buttonBy('دفعت'));
    await settle(300);

    // النموذج القائم يفتح فوق المراجعة نفسها (لا مغادرة) معبّأً بمبلغ الدفعة.
    const sheet = document.querySelector('.mds-sheet') as HTMLElement | null;
    expect(sheet).toBeTruthy();
    expect(sheet!.getAttribute('aria-label')).toBe('مصروف أو شراء');
    expect(document.querySelector('[data-review-step="payments"]')).toBeTruthy();
    const amountInput = sheet!.querySelector('input[aria-label="المبلغ"]') as HTMLInputElement;
    /* 12-sheet-or-page (البند 10): النموذج شاشة كاملة — الحقل يعرض
     *  الخام أثناء التركيز («205») والمجماع عند الغشاوة («205.000»
     *  بقاعدة الثلاث كسور 79(ز)/ف2) — القيمة الفلسية واحدة، فنثبت
     *  القيمة لا صيغة العرض. */
    expect(Math.round(Number.parseFloat(amountInput.value) * 1000)).toBe(205_000);

    // التصنيف ومصدر الدفع ثم «حفظ» — فعل واحد بالنموذج القائم نفسه.
    press([...sheet!.querySelectorAll('button')].find((b) => (b.textContent ?? '').trim() === 'كهرباء ومياه')!);
    await settle(120);
    press([...sheet!.querySelectorAll('button')].find((b) => (b.textContent ?? '').trim() === 'نقد')!);
    await settle(120);
    press([...sheet!.querySelectorAll('button')].find((b) => (b.textContent ?? '').trim() === 'حفظ')!);
    await settle(600);

    // عاد إلى المراجعة بعد الحفظ: الورقة أُغلقت والدفعة اختفت منها.
    await waitFor(() => expect(document.querySelector('.mds-sheet')).toBeNull());
    const st1 = ctx.state;
    expect(fundBalance(st1.movements, 'cash')).toBe(cash0 - 205_000);
    expect(st1.movements.length).toBe(moves0 + 1);
    const ps2a = st1.paymentSchedules.find((p) => p.id === 'PS2')!;
    const occ1 = occurrencesOf(ps2a, st1.paymentOccurrences, SIM_TODAY).find(
      (o) => o.dueOn === '2026-11-15',
    )!;
    expect(occ1.state).toBe('paid');
    expect(st1.movements.some((m) => m.id === occ1.linkedMovementId)).toBe(true);
    expect(st1.reviews.payments['PS2']).toBe('paid');
    expect(paymentCards().some((c) => (c.textContent ?? '').includes('كهرباء ومياه'))).toBe(false);
    expect(document.body.textContent).toContain('سُجّل الدفع · كهرباء ومياه');

    // «تراجع» يعيد كل شيء.
    press(buttonBy('تراجع'));
    await settle(300);

    const st2 = ctx.state;
    expect(fundBalance(st2.movements, 'cash')).toBe(cash0);
    expect(st2.movements.length).toBe(moves0);
    const ps2b = st2.paymentSchedules.find((p) => p.id === 'PS2')!;
    const occ2 = occurrencesOf(ps2b, st2.paymentOccurrences, SIM_TODAY).find(
      (o) => o.dueOn === '2026-11-15',
    )!;
    expect(occ2.state).toBe('open');
    expect(st2.reviews.payments['PS2']).toBeUndefined();
    expect(buttonBy('دفعت')).toBeTruthy();
  });

  test('R4: فتح «دفعت» ثم الرجوع بلا حفظ — لا جواب ولا عملية (PS-3)', async () => {
    const ctx = await openReview();
    const st0 = ctx.state;
    const moves0 = st0.movements.length;

    press(buttonBy('دفعت'));
    await settle(300);
    expect(document.querySelector('.mds-sheet')).toBeTruthy();
    // وهو مفتوح: لا جواب ولا عملية (لا يُسجَّل شيء قبل «حفظ»).
    expect(ctx.state.movements.length).toBe(moves0);
    expect(ctx.state.reviews.payments['PS2']).toBeUndefined();

    // الرجوع بلا حفظ (إغلاق الورقة من الستار بزوج لمساته نفسها —
    // بعد نافذة دخولها lg؛ النقر الأعزل يُتجاهل بحارس اللمس الشبحية).
    await settle(500);
    const scrim = document.querySelector('.mds-sheet-scrim') as HTMLElement;
    fireEvent.pointerDown(scrim, { pointerId: 7 });
    fireEvent.pointerUp(scrim, { pointerId: 7 });
    await waitFor(() => expect(document.querySelector('.mds-sheet')).toBeNull());
    await settle(200);

    const st1 = ctx.state;
    expect(st1.movements.length).toBe(moves0);
    expect(fundBalance(st1.movements, 'cash')).toBe(fundBalance(st0.movements, 'cash'));
    const ps2 = st1.paymentSchedules.find((p) => p.id === 'PS2')!;
    const occ = occurrencesOf(ps2, st1.paymentOccurrences, SIM_TODAY).find(
      (o) => o.dueOn === '2026-11-15',
    )!;
    expect(occ.state).toBe('open');
    expect(st1.reviews.payments['PS2']).toBeUndefined();
    // لا Toast — ما بلا عملية لا تراجع له.
    expect([...document.querySelectorAll('button')].some((b) => (b.textContent ?? '').trim() === 'تراجع')).toBe(false);
  });
});
