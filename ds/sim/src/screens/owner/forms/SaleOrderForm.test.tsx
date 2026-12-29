/**
 * SaleOrderForm.test.tsx — كاسر نموذج «بيع أو طلب» P-60:
 * نموذج واحد يحل محل NewOrderSheet — الفرق تاريخ التسليم فقط.
 * المرجع: micro-final/manage/ux-final.md P-60 (الحقول والأزرار
 * حسب التاريخ)، وconcept §5.1 (البنود والسعر المحسوب القابل
 * للتعديل، والربح المتوقع عند معرفة التكلفة فقط)، وspec-final
 * OP-SALE-CREATE/OP-DELIVER/OP-PREPAYMENT. الشكل MANAGE 2.5/4.1.
 */
import { afterEach, describe, expect, test } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { SimProvider, useSim, useSimDispatch } from '../../../state/store';
import { SaleOrderForm } from './SaleOrderForm';

afterEach(cleanup);

function Harness({ onReady }: { onReady: (d: ReturnType<typeof useSimDispatch>) => void }) {
  onReady(useSimDispatch());
  return null;
}

function StateCapture({ onState }: { onState: (s: ReturnType<typeof useSim>) => void }) {
  onState(useSim());
  return null;
}

function pressSync(el: Element) {
  fireEvent.pointerDown(el);
  fireEvent.pointerUp(el);
}

/** كبسة أزرار المكتبة مع انتظار الحركة (نمط W07 في PriorDebtForm). */
async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1 });
  fireEvent.pointerUp(target, { pointerId: 1 });
  fireEvent.click(target);
  await act(async () => {
    await new Promise((r) => setTimeout(r, 40));
  });
}

/** يستضيف النموذج ويغلقه فعلاً مع onDone (فك التركيب) — W07 يحتاج
 *  معرفة هل بقيت الورقة بعد «اتركه». */
function FormHost() {
  const [closed, setClosed] = useState(false);
  return closed ? null : <SaleOrderForm onDone={() => setClosed(true)} />;
}

async function open() {
  let state: ReturnType<typeof useSim> | null = null;
  await act(async () => {
    render(
      <SimProvider>
        <Harness onReady={() => {}} />
        <StateCapture onState={(s) => { state = s; }} />
        <FormHost />
      </SimProvider>,
    );
  });
  return { getState: () => state as never as ReturnType<typeof useSim> };
}

/** إضافة بند نصي (P-61 يقبل وصفًا وسعرًا مكتوبين — منتجاتي مؤجلة). */
async function addTextLine(desc: string, price: string) {
  pressSync(screen.getByRole('button', { name: 'إضافة منتج' }));
  await act(async () => {
    await Promise.resolve();
  });
  const search = await screen.findByPlaceholderText('اكتب اسم المنتج أو الوصف');
  await act(async () => {
    fireEvent.change(search, { target: { value: desc } });
  });
  pressSync(screen.getByRole('button', { name: new RegExp(`${desc} — وصف نصي`) }));
  await act(async () => {
    await Promise.resolve();
  });
  const priceField = screen.getByLabelText(/سعر البيع للوحدة/) as HTMLInputElement;
  await act(async () => {
    fireEvent.change(priceField, { target: { value: price } });
  });
  pressSync(screen.getByRole('button', { name: 'حفظ' }));
  await act(async () => {
    await Promise.resolve();
  });
}

describe('P-60 — بيع أو طلب (نموذج واحد)', () => {
  test('اليوم (افتراضيًا): بيع مباشر — سؤال «هل حصّلت مبلغاً الآن؟» وزر «حفظ وتم التسليم»', async () => {
    await open();
    expect(screen.getByText('بيع أو طلب')).toBeTruthy();
    // f.collected_now حرفياً
    expect(screen.getByText('هل حصّلت مبلغاً الآن؟')).toBeTruthy();
    // الزر الأساسي لليوم: a.deliver_now
    expect(screen.getByRole('button', { name: 'حفظ وتم التسليم' })).toBeTruthy();
    // تاريخ التسليم بخياراته (radios — «اليوم» و«غداً» في أسمائها)
    expect(screen.getByRole('radio', { name: /اليوم/ })).toBeTruthy();
    expect(screen.getByRole('radio', { name: /غداً/ })).toBeTruthy();
  });

  test('بعد اليوم: طلب — «هل استلمت دفعة؟» واسم العميل إجباري وزر «حفظ»', async () => {
    await open();
    pressSync(screen.getByRole('radio', { name: /غداً/ }));
    await act(async () => {
      await Promise.resolve();
    });
    // f.prepayment_q حرفياً
    expect(screen.getByText('هل استلمت دفعة؟')).toBeTruthy();
    // اسم العميل ظاهر (للطلب)
    expect(screen.getByLabelText(/اسم الزبون/)).toBeTruthy();
    // الزر الأساسي: حفظ
    expect(screen.getByRole('button', { name: /^حفظ$/ })).toBeTruthy();
  });

  test('السعر النهائي يُحسب من البنود ويقبل التعديل', async () => {
    await open();
    await addTextLine('مقلوبة', '18');
    const total = screen.getByLabelText(/السعر النهائي/) as HTMLInputElement;
    expect(total.value).toContain('18');
    await act(async () => {
      fireEvent.change(total, { target: { value: '20' } });
    });
    expect((screen.getByLabelText(/السعر النهائي/) as HTMLInputElement).value).toContain('20');
  });

  test('بيع مباشر اليوم مع «المبلغ كاملاً»: «حفظ وتم التسليم» ينشئ الطلب والتسليم والتحصيل حركة منفصلة', async () => {
    const { getState } = await open();
    const before = getState();
    const movesBefore = before.movements.length;
    await addTextLine('صينية مقلوبة', '18');
    // المبلغ كاملاً (الافتراضي)
    pressSync(screen.getByRole('button', { name: 'المبلغ كاملاً' }));
    pressSync(screen.getByRole('button', { name: 'حفظ وتم التسليم' }));
    await act(async () => {
      await Promise.resolve();
    });
    const after = getState();
    // طلب جديد مكتمل
    const order = after.orders[after.orders.length - 1];
    expect(order.status).toBe('completed');
    // ثلاث حركات: prepayment (التحصيل الفوري)، deliver (الإيراد)، لا متبقٍ
    const added = after.movements.slice(movesBefore) as unknown as { op: string; type: string; amount: number; linkedOrderId?: string }[];
    expect(added.length).toBeGreaterThanOrEqual(2);
    expect(added.some((m) => m.op === 'deliver' && m.amount === 18_000 && m.linkedOrderId === order.id)).toBe(true);
    expect(added.some((m) => m.op === 'prepayment' && m.amount === 18_000 && m.linkedOrderId === order.id)).toBe(true);
    // لا خط متبقٍ (حُصّل كاملًا)
    expect(after.debts.some((d) => d.linkedOrderId === order.id && d.kind === 'saleRemainder')).toBe(false);
  });

  test('الربح المتوقع لا يظهر إلا إذا عُرفت التكلفة (بند نصي بلا تكلفة ← لا ربح)', async () => {
    await open();
    await addTextLine('وصف نصي بلا تكلفة', '10');
    expect(screen.queryByText(/ربح متوقع/)).toBeNull();
  });
});

describe('12-sheet-or-page (الجولة 4 البند 5) — شاشات كتابة و✕ يسأل', () => {
  test('النموذج شاشة كتابة كاملة (size=full) و✕ فوق كتابة غير محفوظة يسأل (W07)', async () => {
    const { getState } = await open();
    expect(document.querySelector('.mds-sheet--size-full')).not.toBeNull();
    // كتابة غير محفوظة: بند + سعر — ثم ✕ (زر «أغلق» أول الرأس)
    await addTextLine('شاشة كتابة', '15');
    // لم يبق متغير form المهجور على الشاشة (12-sheet-or-page §2)
    expect(document.querySelector('.mds-sheet--form')).toBeNull();
    const close = document.querySelector('.mds-sheet-contextbar button[aria-label="أغلق"]')!;
    expect(close).not.toBeNull();
    // الكبسات هنا تُنتظر (40ms): الإغلاق يمضي حركته ثم onDismiss يسأل
    await press(close);
    expect(screen.getByText('تترك ما كتبته؟')).toBeTruthy();
    // «أكمل الكتابة»: يبقى النموذج بكل ما كُتب
    await press(screen.getByRole('button', { name: 'أكمل الكتابة' }));
    expect(document.querySelector('[data-ds-check="confirm-sheet"]')).toBeNull();
    expect(screen.getByText('شاشة كتابة')).toBeTruthy();
    // «اتركه»: يغلق النموذج كله
    await press(close);
    await press(screen.getByRole('button', { name: 'اتركه' }));
    expect(screen.queryByText('بيع أو طلب')).toBeNull();
    expect(getState().orders.some((o) => (o.content ?? '').includes('شاشة كتابة'))).toBe(false);
  });

  test('بعد الحفظ لا سؤال (saved): ✕ بلا W07 والورقة تُغلق', async () => {
    const { getState } = await open();
    await addTextLine('حفظ بلا سؤال', '12');
    pressSync(screen.getByRole('button', { name: 'حفظ وتم التسليم' }));
    await act(async () => { await new Promise((r) => setTimeout(r, 60)); });
    // لا W07 بعد الحفظ — والنموذج فُكّ تركيبه (onDone غلقه)
    expect(screen.queryByText('تترك ما كتبته؟')).toBeNull();
    expect(screen.queryByText('بيع أو طلب')).toBeNull();
    expect(getState().ui.savedNotice?.label).toBe('تم الحفظ');
  });
});

describe('conf94 ب3 — سطر البند ObjectRow (جدول 1ج)', () => {
  test('L1: البند المضاف صف ObjectRow بمبلغ Money — لا عنصر خام sim-sale-line، وضغطه يفتح التعديل', async () => {
    await open();
    await addTextLine('معطف صوف', '25');
    // صف ObjectRow فعلي بdata-ds-check — لا صنف sim-sale-line الخام
    const row = document.querySelector('[data-ds-check="object-row"]');
    expect(row).toBeTruthy();
    expect(row!.textContent).toContain('معطف صوف');
    expect(document.querySelectorAll('.sim-sale-line').length).toBe(0);
    // المجموع مبلغ Money (3 خانات وفاصل آلاف) في السطر
    expect(row!.textContent).toContain('25.000');
    // الضغط يفتح التعديل (قبل التسليم)
    fireEvent.pointerDown(row!, { pointerId: 1, pointerType: 'touch' });
    fireEvent.pointerUp(row!, { pointerId: 1, pointerType: 'touch' });
    await act(async () => { await Promise.resolve(); });
    expect(document.body.textContent).toContain('تعديل البند');
  });
});
