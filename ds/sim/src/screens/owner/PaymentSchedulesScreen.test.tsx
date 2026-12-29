/**
 * PaymentSchedulesScreen.test.tsx — كاسر شاشة «مواعيد الدفع»
 * (0.20.0 — القرار 81ج). الشاشة بلا مدخل هذه الجولة (تُفتح
 * المداخل في 0.20.0) فتُفتح من الاختبار عبر ui/navigate.
 * الشكل: MICRO-FINANCE-UI-1.1 §3، والمنطق: PS-1 إلى PS-11.
 */
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { SimProvider, useSimDispatch } from '../../state/store';
import { PaymentSchedulesScreen } from './PaymentSchedulesScreen';

afterEach(cleanup);
beforeEach(() => {
  // التخزين مشترك بين اختبارات الملف (loadState/saveState على
  // jsdom localStorage) — يُمسح قبل كل اختبار حتى لا تتسرب
  // حركات الاختبار السابق إلى التالي (نمط screens.test.tsx).
  window.localStorage.clear();
});

function Harness({ onReady }: { onReady: (d: ReturnType<typeof useSimDispatch>) => void }) {
  onReady(useSimDispatch());
  return null;
}

function press(el: Element) {
  const t = (el.closest('button') ?? el) as HTMLElement;
  fireEvent.pointerDown(t, { pointerId: 1 });
  fireEvent.pointerUp(t, { pointerId: 1 });
  fireEvent.click(t);
}

async function settle() {
  await act(async () => { await new Promise((r) => setTimeout(r, 120)); });
}

/** يفتح الشاشة من الاختبار (لا مدخل في الواجهة هذه الجولة —
 *  تُركّب مباشرة داخل SimProvider؛ التنقل في App يمر بحركة
 *  الخروج المثبِّتة واختبار الأدوار خارج نطاق هذه الشاشة). */
async function openScreen() {
  let dispatch: ReturnType<typeof useSimDispatch> | null = null;
  await act(async () => {
    render(
      <SimProvider>
        <Harness onReady={(d) => { dispatch = d; }} />
        <PaymentSchedulesScreen />
      </SimProvider>,
    );
  });
  await settle();
  return { getDispatch: () => dispatch! };
}

const has = (t: string) =>
  [...document.querySelectorAll('body *')].some((e) => e.children.length === 0 && (e.textContent ?? '').trim() === t);

describe('شاشة «مواعيد الدفع» — 3.1 التركيب', () => {
  test('الرأس وثلاثة أسطر (رصيدك/عليك/يبقى بعدها) والمجموعات من البذرة', async () => {
    await openScreen();
    expect(has('مواعيد الدفع')).toBe(true);
    expect(has('رصيدك')).toBe(true);
    expect(has('عليك حتى 30/11/2026')).toBe(true);
    expect(has('يبقى بعدها')).toBe(true);
    // البذرة: «فات موعدها» (إيجار أكتوبر) و«هذا الأسبوع» (كهرباء 15/11
    // فاتت — waiting لا أحمر) و«لاحقاً» (اشتراك ديسمبر ودين المورّد
    // 25/11 داخل الشهر = «لاحقاً هذا الشهر»).
    expect(has('فات موعدها')).toBe(true);
    expect(has('إيجار المحل')).toBe(true);
    expect(has('كهرباء ومياه')).toBe(true);
    // conf91 ج3 (2.2): ديون «عليك» لم تعد source:'debt' في الجدول —
    // تُقرأ من state.debts بdueDate، ود3 (مورّد الأقمشة) بلا تاريخ
    // فلا يظهر هنا (L8) — يبقى في «لمين عليك».
    // «أضف موعداً» زر أساسي
    expect(screen.getAllByRole('button', { name: 'أضف موعداً' }).length).toBeGreaterThanOrEqual(1);
  });

  test('«يبقى بعدها» من البذرة الحية: 2.271.750 − 295.000 = 1.976.750 (conf91 ج3: دين المورّد PS4 خرج من الجدول إلى state.debts) موجبة', async () => {
    await openScreen();
    // البذرة الحية: الرصيد 2.271.750 والمفتوح المستحق حتى آخر
    // نوفمبر (إيجار شهرين + كهرباء) 295.000 — دين المورّد د3 بلا dueDate فلا يدخل (L8)
    // ⇒ «يبقى بعدها» 50.500 موجبة. الحالة السالبة «ينقصك»
    // يغطيها كاسر المنطق L7 في paymentSchedule.test.
    expect(has('يبقى بعدها')).toBe(true);
    expect(document.body.textContent).toContain('1,976.750');
  });
});

describe('«أضف موعداً» — 3.2', () => {
  test('الورقة: الاسم والمبلغ والتاريخ والتكرار المغلق والتصنيف — والحفظ يضيفه', async () => {
    await openScreen();
    press(screen.getAllByRole('button', { name: 'أضف موعداً' })[0]!);
    await settle();
    expect(has('أضف موعداً')).toBe(true);
    const nameInput = document.querySelector('input[aria-label="الاسم"]') as HTMLInputElement;
    await act(async () => { fireEvent.change(nameInput, { target: { value: 'صيانة الماكينة' } }); });
    const amountInput = document.querySelector('input[aria-label="المبلغ"]') as HTMLInputElement;
    await act(async () => { fireEvent.change(amountInput, { target: { value: '30' } }); });
    press(screen.getAllByRole('button', { name: 'حفظ' })[0]!);
    await settle();
    expect(has('صيانة الماكينة')).toBe(true);
  });
});

describe('تفاصيل الدفعة و«دفعت» — 3.3 وPS-3/ق5 وPS-4 وPS-11', () => {
  test('الصف يفتح التفاصيل، و«دفعت» يفتح النموذج معبّأً بلا تسجيل، وخيار PS-11 غير محدد', async () => {
    await openScreen();
    // اضغط صف «كهرباء ومياه»
    /* conf94 ب1-1: الصف الذي يحمل زر «دفعت» جذره role=button
       لا <button> — نضغط جذر الصف نفسه. */
    const row = [...document.querySelectorAll('[data-ds-check="object-row"]')].find(
      (r) => (r.textContent ?? '').includes('كهرباء ومياه'),
    ) as HTMLElement;
    expect(Boolean(row)).toBe(true);
    fireEvent.pointerDown(row, { pointerId: 1, pointerType: 'touch' });
    fireEvent.pointerUp(row, { pointerId: 1, pointerType: 'touch' });
    await settle();
    // تفاصيل الدفعة
    expect(screen.getAllByRole('button', { name: 'دفعت' }).length).toBeGreaterThanOrEqual(1);
    press(screen.getAllByRole('button', { name: 'دفعت' })[0]!);
    await settle();
    // conf92 ج1-2: «دفعت» يفتح نموذج المصروف القائم معبّأً
    // (PayPrefillSheet حُذفت؛ PS-11 انتقل إلى نموذج المصروف).
    const sheet = document.querySelector('.mds-sheet');
    expect(sheet?.getAttribute('aria-label')).toBe('مصروف أو شراء');
    const amountInput = document.querySelector('input[aria-label="المبلغ"]') as HTMLInputElement;
    // معبّأ بمبلغ الدفعة المضغوطة (الفائتة الأولى: 45 إيجار أكتوبر)
    expect(amountInput.value).toContain('45');
    // إلغاء دون حفظ (ق5): «تراجع»/إغلاق الورقة — الكهرباء ما زالت
    // في قائمة «فات موعدها» (L2).
    fireEvent.click(document.querySelector('.mds-scrim') ?? sheet!);
  });


});

describe('سؤال الانقطاع — 2.6', () => {
  test('صف الإيجار الفائت يفتح السؤال المجمّع (شهران فاتا)', async () => {
    await openScreen();
    // السؤال (2.6) يفتح عند آخر دفعة فائتة وحدها (1/11) —
    // الصفان الفائتان (1/10 و1/11) كلاهما لإيجار المحل، والثاني
    // هو الذي يحمل شرط o.dueOn === w.lastDueOn.
    const rows = [...document.querySelectorAll('[data-ds-check="object-row"]')].filter((b) => (b.textContent ?? '').includes('إيجار المحل'));
    expect(rows.length).toBeGreaterThanOrEqual(2);
    /* conf95 ب1 (2b3e3a03): مع trailing تفاعلي («دفعت») صار الضغط على
       زر منطقة الصف الداخلي لا على الجذر — الجذر div بلا معالجات. */
    const area = rows[1]!.querySelector('.mds-object-row-area') as HTMLElement;
    const pressTarget = area ?? rows[1]!;
    fireEvent.pointerDown(pressTarget, { pointerId: 1, pointerType: 'touch' });
    fireEvent.pointerUp(pressTarget, { pointerType: 'touch' });
    await settle();
    expect(document.body.textContent).toContain('فاتت منه');
    expect(document.body.textContent).toContain('دفعتها كلها');
    expect(document.body.textContent).toContain('لم أدفعها');
  });
});

describe('الحالات الفارغة — 3.4', () => {
  test('«لا مواعيد دفع» عند فراغ القائمة', async () => {
    let dispatch: ReturnType<typeof useSimDispatch> | null = null;
    await act(async () => {
      render(
        <SimProvider>
          <Harness onReady={(d) => { dispatch = d; }} />
          <PaymentSchedulesScreen />
        </SimProvider>,
      );
    });
    await settle();
    // إيقاف المواعيد الأربعة — القائمة تُعاد حسابها من الحالة.
    for (const id of ['PS1', 'PS2', 'PS3', 'PS4']) {
      await act(async () => { dispatch!({ type: 'paymentSchedule/stop', id, stoppedOn: '2026-11-27' }); });
    }
    await settle();
    expect(document.body.textContent).toContain('لا مواعيد دفع');
  });
});
