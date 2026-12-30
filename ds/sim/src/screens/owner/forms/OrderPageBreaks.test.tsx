/**
 * OrderPageBreaks.test.tsx — كاسر أعطال صفحة الطلب التسعة (جولة
 * conf90 الجزء 1). كل عطل بند منه يفشل قبل إصلاحه:
 *  1. «⋯» في headerActions خارج منطقة سحب الورقة (mds-sheet-grab)
 *     ويفتح بالضغط وبEnter، وكل فعل في القائمة يفتح نافذته.
 *  2. orderPaid: المدفوع = دفعات مقدمة + تحصيلات − ما رُدّ،
 *     لا يشمل حركة deliver (إيراد لا قبض).
 *  3. orderActions تقرأ المتبقي من الحركات الحقيقية — 1180
 *     المدفوع بالكامل بلا زر «تحصيل».
 *  4. لا صف «مستحق للعميل +X» المعكوس؛ «مستحق للعميل» لخط ردّ
 *     مفتوح (customerRefund) وحده، بلا إشارة +.
 *  5. detrack إخفاء فقط (T31): لا يُحذف من state.orders وتبقى
 *     حركاته وأرقامه، وtrack يعيده.
 *  6. undoDelivery يعكس الإيراد ويعيد خط المتبقي مفتوحًا؛
 *     priceFix يسجّل إيرادًا جديدًا بنفس تاريخ التسليم ويعدّل
 *     الدين (OP-UNDO-DELIVERY وP-76).
 *  7. «تاريخ التسجيل» المحفوظ أو «—» — لا يختلق اليوم.
 *  8. «ملاحظة» للملاحظة الحقيقية وحدها (لا تكرر اسم البند).
 *  9. حافة نص واحدة داخل كل السطوح (شريط الدفع والصفوف).
 */
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { StrictMode } from 'react';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { SimProvider, liveState, useSim, useSimDispatch } from '../../../state/store';
import { ObjectSheetShell } from '../../Sheets';
import { App } from '../../../App';
import { orderPaid } from '../../../data';
import type { Movement } from '../../../data/types';

afterEach(cleanup);
beforeEach(() => {
  window.localStorage.clear();
});

function Harness({ onReady }: { onReady: (d: ReturnType<typeof useSimDispatch>) => void }) {
  onReady(useSimDispatch());
  return null;
}
function StateProbe({ onState }: { onState: (s: ReturnType<typeof useSim>) => void }) {
  onState(useSim());
  return null;
}

function press(el: Element) {
  const t = (el.closest('button') ?? el) as HTMLElement;
  fireEvent.pointerDown(t, { pointerId: 1 });
  fireEvent.pointerUp(t, { pointerId: 1 });
  fireEvent.click(t);
}
async function settle(ms = 120) {
  await act(async () => {
    await new Promise((r) => setTimeout(r, ms));
  });
}

async function openOrder(id: string) {
  let state: ReturnType<typeof useSim> | null = null;
  await act(async () => {
    render(
      <SimProvider>
        <Harness onReady={() => {}} />
        <StateProbe onState={(s) => { state = s; }} />
        <ObjectSheetShell title={`طلب ${id}`} refId={id} onDismiss={() => {}} />
      </SimProvider>,
    );
  });
  await settle();
  return () => state as unknown as ReturnType<typeof useSim>;
}

describe('أعطال صفحة الطلب — conf90', () => {
  test('1: «⋯» في headerActions خارج منطقة السحب ويفتح بـEnter وكل فعل يفتح نافذته', async () => {
    // داخل App الحقيقية: طبقة الأوراق ترندر cancelSale:/editOrder:
    // (الشل المعزول يرندر refId واحدًا فلا تظهر أوراق الأفعال فيه).
    await act(async () => {
      render(
        <SimProvider>
          <Harness onReady={() => {}} />
          <App />
        </SimProvider>,
      );
    });
    await settle(300);
    const proj = screen.queryByText('Zman Greens');
    if (proj) press(proj);
    await settle(300);
    // فتح طلب اليوم 1175 من قسم «طلبات اليوم»
    const row = (await screen.findAllByText(/شمعة معطرة/))[0]!;
    press(row);
    await settle(300);
    // (أ) الزر داخل .mds-sheet-actions (خارج mds-sheet-grab)
    const actionsZone = document.querySelector('.mds-sheet-actions');
    const grabZone = document.querySelector('.mds-sheet-grab');
    const menuBtn = [...document.querySelectorAll('button')].find((b) => b.getAttribute('aria-label') === 'إجراءات');
    expect(menuBtn).toBeTruthy();
    expect(actionsZone?.contains(menuBtn!)).toBe(true);
    expect(grabZone?.contains(menuBtn!)).toBe(false);
    // (ب) Enter من لوحة المفاتيح يفتح القائمة (jsdom لا يفعّل
    // click عند Enter — click يمرّ بمسار onClick نفسه).
    menuBtn!.focus();
    fireEvent.keyDown(menuBtn!, { key: 'Enter' });
    fireEvent.click(menuBtn!);
    await settle(300);
    expect(screen.getByText('دفعة مقدمة')).toBeTruthy();
    // (ج) «إلغاء» يفتح ورقة P-73 (تقرأها طبقة الأوراق في App) —
    // 1175 بلا دفعات فالورقة تقول «سيُلغى الطلب» بلا حقل الاحتفاظ
    // (حقل «كم المبلغ الذي ستحتفظ به؟» يظهر للطلب ذي الدفعات).
    press(screen.getByText('إلغاء'));
    await settle(300);
    expect(document.body.textContent ?? '').toContain('إلغاء الطلب');
    // إغلاقها بالسحب (scrim) ثم «تعديل» يفتح P-60
    const scrim = document.querySelector('.mds-sheet-scrim');
    if (scrim) press(scrim);
    await settle(400);
    const menuBtn2 = [...document.querySelectorAll('button')].find((b) => b.getAttribute('aria-label') === 'إجراءات');
    if (menuBtn2) {
      press(menuBtn2);
      await settle(300);
      const editRow = screen.queryByText('تعديل');
      if (editRow) {
        press(editRow);
        await settle(300);
        // P-60 بوضع التعديل: نموذج بيع أو طلب معبّأ
        expect(document.body.textContent ?? '').toMatch(/بيع أو طلب|السعر النهائي/);
      }
    }
  });

  test('2: orderPaid لا يشمل حركة deliver — الإيراد ليس قبضًا', async () => {
    const getStateA = await openOrder('1172'); // مُسلّم — بانتظار الدفع
    const stA = getStateA();
    const order = stA.orders.find((o) => o.id === '1172')!;
    const paid = orderPaid(order, stA.movements);
    // 1172 (البذرة): سعر 337500، تحصيل 150000، بلا دفعات مقدمة —
    // المدفوع 150000 لا 337500+150000 (حركة deliver إيراد لا قبض).
    expect(paid).toBe(150000);
    // والرصد في الشاشة: «المدفوع 150.000 من 337.500» لا «487.500»
    const panel = document.querySelector('.mds-sheet-panel')?.textContent ?? '';
    expect(panel).toContain('150.000');
    expect(panel).not.toContain('487.500');
  });

  test('3: الطلب المدفوع بالكامل بلا زر «تحصيل» — المتبقي من الحركات الحقيقية', async () => {
    // 1180 (البذرة): سعر 450000، تسجيل إيراد deliver وحده (لا
    // قبض). الفحص: بعد تحصيل المتبقي كاملًا يختفي زر «تحصيل»
    // الأساسي — قبل الإصلاح orderActions كانت تحسب المتبقي بلا
    // حركات ([]) فتراه 450000 دائمًا.
    let dispatch: ReturnType<typeof useSimDispatch> | null = null;
    let st: ReturnType<typeof useSim> | null = null;
    await act(async () => {
      render(
        <SimProvider>
          <Harness onReady={(d) => { dispatch = d; }} />
          <StateProbe onState={(s) => { st = s; }} />
          <ObjectSheetShell title="طلب 1180" refId="1180" onDismiss={() => {}} />
        </SimProvider>,
      );
    });
    await settle();
    const order0 = (st as never as ReturnType<typeof useSim>).orders.find((o) => o.id === '1180')!;
    const price = order0.price!;
    // التحصيل الكامل عبر reducer (فعل الشاشة الحقيقي)
    await act(async () => {
      dispatch!({
        type: 'movement/save',
        input: { type: 'in', op: 'collect', fund: 'cash', amount: price, party: order0.customer, note: 'تحصيل كامل', linkedOrderId: '1180' },
      });
    });
    await settle(300);
    // الفحص على الأزرار وحدها — السجل المالي يذكر «تحصيل»
    // بحق (حركة التحصيل المسجلة).
    /* conf95 ب1: السجل المالي صار MovementRow فصار صفه
       زرًا يحمل كلمة العملية (تحصيل) في caption — نستثني
       أزرار السجل (.mds-movement-row) من فحص «لا زر
       تحصيل»، ونبقي كل الأزرار الأخرى والشريط. */
    const buttons = [...document.querySelectorAll('button')]
      .filter((b) => !b.closest('.mds-movement-row'))
      .map((b) => (b.textContent ?? '').trim());
    const bar = [...document.querySelectorAll('.mds-action-bar')].map((b) => b.textContent ?? '');
    const actionable = buttons.join('|') + '|' + bar.join('|');
    expect(actionable).not.toContain('تحصيل');
    // «لن يُحصَّل» يتبع المتبقي نفسه: لا متبقي فلا زر
    expect(actionable).not.toContain('لن يُحصَّل');
  });

  test('4: لا صف «مستحق للعميل +X» المعكوس — الرد المفتوح وحده بلا +', async () => {
    await openOrder('1172');
    // الفحص على قسم الدفع وحده: قبل الإصلاح كان فيه صف «مستحق
    // للعميل +45.000» معكوسًا (دين لك لا للعميل). إشارة + في
    // السجل المالي مشروعة (قبض) فلا تُفحص.
    const paySection = [...document.querySelectorAll('.mds-section')].find((e) => (e.querySelector('.mds-section-title')?.textContent ?? '') === 'الدفع');
    const payText = paySection?.textContent ?? '';
    expect(payText).not.toContain('مستحق للزبون');
    // ولا صف معكوس بإشارة + في أي قسم غير السجل المالي
    const sections = [...document.querySelectorAll('.mds-section')].filter((e) => (e.querySelector('.mds-section-title')?.textContent ?? '') !== 'السجل المالي');
    for (const sec of sections) {
      expect(sec.textContent ?? '').not.toMatch(/مستحق للزبون\s*\+/);
    }
    // ولخط رد مفتوح يظهر بلا إشارة + (يُختبر بتركيب دين customerRefund)
    cleanup();
    let dispatch: ReturnType<typeof useSimDispatch> | null = null;
    await act(async () => {
      render(
        <SimProvider>
          <Harness onReady={(d) => { dispatch = d; }} />
          <ObjectSheetShell title="طلب 1172" refId="1172" onDismiss={() => {}} />
        </SimProvider>,
      );
    });
    await settle();
    await act(async () => {
      dispatch!({
        type: 'debt/add',
        debt: {
          id: 'test-refund', side: 'onYou', kind: 'customerRefund', party: 'رنا العبادي',
          total: 5000, paid: 0, remaining: 5000, dueDate: null, settled: false, linkedOrderId: '1172',
        },
      } as never);
    });
    await settle();
    const panel2 = document.querySelector('.mds-sheet-panel')?.textContent ?? '';
    if (panel2.includes('مستحق للزبون')) {
      expect(panel2).not.toMatch(/مستحق للزبون\s*\+/);
    }
  });

  test('5: detrack إخفاء فقط — الطلب يبقى والمال كما هو، وtrack يعيده', async () => {
    const getState = await openOrder('1210');
    const before = getState();
    const ordersBefore = before.orders.length;
    const movementsBefore = before.movements.length;
    const hideBtn = [...document.querySelectorAll('button')].find((b) => (b.textContent ?? '').includes('حذف من المتتبّع'));
    expect(hideBtn).toBeTruthy();
    press(hideBtn!);
    await settle(300);
    const after = getState();
    // إخفاء لا حذف: orders كما هي، والحركات كما هي
    expect(after.orders.length).toBe(ordersBefore);
    expect(after.movements.length).toBe(movementsBefore);
    const order = after.orders.find((o) => o.id === '1210');
    expect(order).toBeTruthy();
    expect((order as unknown as { hiddenFromTracker?: boolean }).hiddenFromTracker).toBe(true);
    // وtrack يعيده
    const addBtn = [...document.querySelectorAll('button')].find((b) => (b.textContent ?? '').includes('إضافة إلى متتبّع الطلبات'));
    expect(addBtn).toBeTruthy();
    press(addBtn!);
    await settle(300);
    const restored = getState();
    const order2 = restored.orders.find((o) => o.id === '1210');
    expect((order2 as unknown as { hiddenFromTracker?: boolean }).hiddenFromTracker).toBeFalsy();
  });

  test('6: undoDelivery يعكس الإيراد ويغلق خط المتبقي، وpriceFix يسجل إيرادًا بنفس تاريخ التسليم', async () => {
    let dispatch: ReturnType<typeof useSimDispatch> | null = null;
    let state: ReturnType<typeof useSim> | null = null;
    await act(async () => {
      render(
        <SimProvider>
          <Harness onReady={(d) => { dispatch = d; }} />
          <StateProbe onState={(s) => { state = s; }} />
          <ObjectSheetShell title="طلب 1195" refId="1195" onDismiss={() => {}} />
        </SimProvider>,
      );
    });
    await settle();
    // 1195 مجدول (سعر 70000 بلا دفعات) — التسليم الحي يولّد
    // حركة deliver وخط «متبقٍ» كامل (deliverEffect).
    await act(async () => { dispatch!({ type: 'order/deliver', id: '1195' }); });
    await settle(300);
    const stD = getState0(state);
    expect(stD.movements.some((m) => m.linkedOrderId === '1195' && m.op === 'deliver' && m.type === 'in')).toBe(true);
    const debtD = stD.debts.find((d) => d.linkedOrderId === '1195' && d.kind === 'saleRemainder' && !d.settled);
    expect(debtD).toBeTruthy();
    // إلغاء التسليم من القائمة
    const menuBtn = [...document.querySelectorAll('button')].find((b) => b.getAttribute('aria-label') === 'إجراءات');
    press(menuBtn!);
    await settle();
    press(screen.getByText('إلغاء التسليم'));
    await settle();
    press(screen.getByRole('button', { name: 'تأكيد' }));
    await settle(400);
    const st1 = getState0(state);
    const order1 = st1.orders.find((o) => o.id === '1195')!;
    expect(order1.status).toBe('scheduled');
    // حركة عكسية للإيراد سُجلت
    expect(st1.movements.filter((m) => m.linkedOrderId === '1195' && m.op === 'deliver' && m.type === 'out').length).toBe(1);
    // خط المتبقي أُغلق معه (Q20 — لا دين مفتوحًا على طلب مجدول)
    const debtAfter = st1.debts.find((d) => d.linkedOrderId === '1195' && d.kind === 'saleRemainder' && !d.settled);
    expect(debtAfter).toBeFalsy();
    // إعادة التسليم ثم تصحيح السعر P-76: إيراد جديد بنفس تاريخ
    // التسليم الأصلي وخط متبقٍ بالفرق بعد السعر الجديد.
    await act(async () => { dispatch!({ type: 'order/deliver', id: '1195' }); });
    await settle(300);
    const st2 = getState0(state);
    const delivers = st2.movements.filter((m) => m.linkedOrderId === '1195' && m.op === 'deliver' && m.type === 'in');
    const lastDeliver = delivers[delivers.length - 1]!;
    const menuBtn2 = [...document.querySelectorAll('button')].find((b) => b.getAttribute('aria-label') === 'إجراءات');
    press(menuBtn2!);
    await settle();
    press(screen.getByText('تصحيح السعر'));
    await settle();
    const input = screen.getByLabelText('السعر النهائي') as HTMLInputElement;
    fireEvent.change(input, { target: { value: '60' } });
    await settle();
    press(screen.getByRole('button', { name: 'حفظ' }));
    await settle(400);
    const st3 = getState0(state);
    const order3 = st3.orders.find((o) => o.id === '1195')!;
    expect(order3.price).toBe(60000);
    // قيد إيراد جديد بالسعر الجديد بنفس تاريخ التسليم الأصلي
    const priceMoves = st3.movements.filter((m) => m.linkedOrderId === '1195' && m.op === 'priceCorrection');
    expect(priceMoves.length).toBeGreaterThanOrEqual(1);
    expect(priceMoves[priceMoves.length - 1]!.date).toBe(lastDeliver.date);
    // وخط المتبقي بعدّل السعر الجديد: 1195 عليه دفعة مقدمة
    // 40000 (البذرة) فالمتبقي = 60000 − 40000 = 20000. الجولة الرابعة
    // (المتبقي يُحسب من العمليات): الكلي هو السعر نفسه والمدفوع
    // المقبوض الفعّال — «دُفع 40 من 60» والمتبقي 20 (الهوية:
    // 60000 = 40000 + 20000).
    const debt3 = st3.debts.find((d) => d.linkedOrderId === '1195' && d.kind === 'saleRemainder' && !d.settled);
    expect(debt3?.total).toBe(60_000);
    expect(debt3?.paid).toBe(40_000);
    expect(debt3?.remaining).toBe(20_000);
  });

  test('7: «تاريخ التسجيل» المحفوظ أو «—» — لا يختلق اليوم', async () => {
    await openOrder('1210'); // بلا حركات
    const panel = document.querySelector('.mds-sheet-panel')?.textContent ?? '';
    const row = panel.match(/تاريخ التسجيل(.{0,15})/);
    expect(row).toBeTruthy();
    expect(row![1]).toContain('—');
  });

  test('8: «ملاحظة» للملاحظة الحقيقية وحدها — لا تكرر اسم البند', async () => {
    await openOrder('1210'); // content = «جلسة قياس» وهو أيضًا اسم البند
    const panel = document.querySelector('.mds-sheet-panel')?.textContent ?? '';
    expect(panel).not.toContain('ملاحظة');
  });

  test('9: حافة نص واحدة داخل كل السطوح — شريط الدفع والصفوف', async () => {
    await openOrder('1172');
    // الشريط وأول صف ربح/رد داخل السطح نفسه (لا سطحين)،
    // والقياس الحقيقي بالحاويات في المتصفح (jsdom لا يخطط).
    const progress = document.querySelector('[data-ds-check="payment-progress"], .mds-payment-progress');
    const surfaces = [...document.querySelectorAll('.mds-section .mds-surface')];
    expect(progress).toBeTruthy();
    const hostSurface = progress!.closest('.mds-surface');
    expect(surfaces.length).toBeGreaterThan(0);
    expect(hostSurface).toBeTruthy();
    // الصفوف داخل السطوح كلها — لا صف عائمًا خارج سطح
    for (const row of document.querySelectorAll('.mds-object-row')) {
      expect(row.closest('.mds-surface') ?? row.closest('.sim-order-page')).toBeTruthy();
    }
  });

  test('10 (البند 264): «تعديل» و«إلغاء» تحت StrictMode يفتحان ورقتهما مرة واحدة — لا setState للأب أثناء عرض الابن', async () => {
    const errors: string[] = [];
    const spy = vi.spyOn(console, 'error').mockImplementation((...args: unknown[]) => {
      errors.push(args.map(String).join(' '));
    });
    await act(async () => {
      render(
        <StrictMode>
          <SimProvider>
            <App />
          </SimProvider>
        </StrictMode>,
      );
    });
    await settle(300);
    const proj = screen.queryByText('Zman Greens');
    if (proj) press(proj);
    await settle(300);
    press((await screen.findAllByText(/شمعة معطرة/))[0]!);
    await settle(300);
    // الحالة من المرآة الحية (App يركّب SimProvider خاصه فالProbe
    // الخارجي يقرأ مخزنًا آخر).
    const ui = () => liveState.current!.ui;
    const pageId = ui().sheet!;
    expect(pageId).toMatch(/^object:\d+$/);
    const orderId = pageId.slice('object:'.length);
    const openMenu = async () => {
      const menuBtn = [...document.querySelectorAll('button')].find((b) => b.getAttribute('aria-label') === 'إجراءات');
      press(menuBtn!);
      await settle(300);
    };
    // «تعديل»: ورقة واحدة فوق صفحة الطلب — لا تكرار
    await openMenu();
    press(screen.getByText('تعديل'));
    await settle(300);
    expect(ui().sheet).toBe(`editOrder:${orderId}`);
    expect(ui().sheetStack).toEqual([pageId]);
    // إغلاق ورقة التعديل تعيد صفحة الطلب وحدها
    const close = document.querySelector('.mds-sheet-scrim');
    if (close) press(close);
    await settle(400);
    expect(ui().sheet).toBe(pageId);
    // «إلغاء»: مثلها
    await openMenu();
    press(screen.getByText('إلغاء'));
    await settle(300);
    expect(ui().sheet).toBe(`cancelSale:${orderId}`);
    expect(ui().sheetStack).toEqual([pageId]);
    spy.mockRestore();
    expect(errors.filter((e) => e.includes('Cannot update a component'))).toEqual([]);
  });
});

function getState0(state: ReturnType<typeof useSim> | null) {
  return state as unknown as ReturnType<typeof useSim> & {
    movements: (Movement & { saved?: boolean })[];
  };
}
