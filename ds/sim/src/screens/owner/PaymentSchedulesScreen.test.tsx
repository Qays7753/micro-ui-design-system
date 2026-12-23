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
    expect(has('عليك حتى آخر الشهر')).toBe(true);
    expect(has('يبقى بعدها')).toBe(true);
    // البذرة: «فات موعدها» (إيجار أكتوبر) و«هذا الأسبوع» (كهرباء 15/11
    // فاتت — waiting لا أحمر) و«لاحقاً» (اشتراك ديسمبر ودين المورّد
    // 25/11 داخل الشهر = «لاحقاً هذا الشهر»).
    expect(has('فات موعدها')).toBe(true);
    expect(has('إيجار المحل')).toBe(true);
    expect(has('كهرباء وماء')).toBe(true);
    // conf91 ج3 (2.2): ديون «عليك» لم تعد source:'debt' في الجدول —
    // تُقرأ من state.debts بdueDate، ود3 (مورّد الأقمشة) بلا تاريخ
    // فلا يظهر هنا (L8) — يبقى في «لمين عليك».
    // «أضف موعداً» زر أساسي
    expect(screen.getAllByRole('button', { name: 'أضف موعداً' }).length).toBeGreaterThanOrEqual(1);
  });

  test('«يبقى بعدها» من البذرة الحية: 595.500 − 295.000 = 300.500 (conf91 ج3: دين المورّد PS4 خرج من الجدول إلى state.debts) موجبة', async () => {
    await openScreen();
    // البذرة الحية: الرصيد 595.500 والمفتوح المستحق حتى آخر
    // نوفمبر (إيجار شهرين + كهرباء) 295.000 — دين المورّد د3 بلا dueDate فلا يدخل (L8)
    // ⇒ «يبقى بعدها» 50.500 موجبة. الحالة السالبة «ينقصك»
    // يغطيها كاسر المنطق L7 في paymentSchedule.test.
    expect(has('يبقى بعدها')).toBe(true);
    expect(document.body.textContent).toContain('300.500');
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
    // اضغط صف «كهرباء وماء»
    const row = [...document.querySelectorAll('button')].find((b) => (b.textContent ?? '').includes('كهرباء وماء'));
    expect(Boolean(row)).toBe(true);
    press(row!);
    await settle();
    // تفاصيل الدفعة
    expect(screen.getAllByRole('button', { name: 'دفعت' }).length).toBeGreaterThanOrEqual(1);
    press(screen.getAllByRole('button', { name: 'دفعت' })[0]!);
    await settle();
    // النموذج معبّأ بمبلغ الدفعة (205 د) والجهة — ولا حركة قبل الحفظ
    const amountInput = document.querySelector('input[aria-label="المبلغ"]') as HTMLInputElement;
    expect(amountInput.value).toContain('205');
    expect(has('هذا هو موعد: كهرباء وماء')).toBe(true);
    // PS-11: الخيار غير محدد افتراضيًا
    const ps11 = [...document.querySelectorAll('.mds-checkbox')].find((x) => (x.textContent ?? '').includes('هذا هو موعد'));
    expect(ps11?.className.includes('mds-checkbox--selected')).toBe(false);
    // إلغاء دون حفظ (ق5): لا زر «حفظ» ضُغط — الكهرباء ما زالت
    // في قائمة «فات موعدها».
    expect([...document.querySelectorAll('button')].some((b) => (b.textContent ?? '').includes('كهرباء وماء'))).toBe(true);
  });

  test('الحفظ مع تحديد PS-11 يسجّل العملية ويغلق الدفعة (PS-4)', async () => {
    await openScreen();
    const row = [...document.querySelectorAll('button')].find((b) => (b.textContent ?? '').includes('كهرباء وماء'));
    press(row!);
    await settle();
    press(screen.getAllByRole('button', { name: 'دفعت' })[0]!);
    await settle();
    const ps11 = screen.getByRole('checkbox');
    await act(async () => { fireEvent.click(ps11); });
    await settle();
    press(screen.getAllByRole('button', { name: 'حفظ' })[0]!);
    await settle();
    // الدفعة صارت مدفوعة: لا صف كهرباء مفتوح في المجموعات
    // (صفوف المجموعات أزرار ObjectRow تحمل التاريخ مع الاسم).
    // دفعة هذا العام 15/11/2026 تحديدًا لم تعد مفتوحة (المجموعات
    // تعرض أيضًا دفعات الأشهر القادمة المولدة — الفحص على
    // الدفعة المستحقة التي دُفعت، بتاريخها الكامل).
    const openRows = [...document.querySelectorAll('.mds-section button')].filter((b) =>
      (b.textContent ?? '').includes('كهرباء وماء') && (b.textContent ?? '').includes('15/11/2026'),
    );
    expect(openRows).toHaveLength(0);
  });
});

describe('سؤال الانقطاع — 2.6', () => {
  test('صف الإيجار الفائت يفتح السؤال المجمّع (شهران فاتا)', async () => {
    await openScreen();
    // السؤال (2.6) يفتح عند آخر دفعة فائتة وحدها (1/11) —
    // الصفان الفائتان (1/10 و1/11) كلاهما لإيجار المحل، والثاني
    // هو الذي يحمل شرط o.dueOn === w.lastDueOn.
    const rows = [...document.querySelectorAll('button')].filter((b) => (b.textContent ?? '').includes('إيجار المحل'));
    expect(rows.length).toBeGreaterThanOrEqual(2);
    press(rows[1]!);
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
