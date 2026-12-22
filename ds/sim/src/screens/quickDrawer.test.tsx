/**
 * quickDrawer.test.tsx — درج الأزرار السريعة (القرار 81ب —
 * MICRO-FINANCE-UI-1.1 §2): الثمانية بالترتيب الثابت في «مشروعي الآن»
 * و«المالية» معاً، ق2 (الصندوق الواحد: سبعة بلا «تحويل»)، وكل زر يفتح
 * نموذجه القائم على الخيار الصحيح مباشرة («طلب» بتاريخ الغد، والاتجاه
 * مقفول من الزر فلا يظهر سؤال التحصيل/السداد ولا سؤال الإيداع/السحب).
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { App } from '../App';
import { SimProvider, useSim } from '../state/store';
import { FUNDS, SIM_TODAY } from '../data';
import { drawerItemsFor, quickDrawerSheetOf } from './parts';
import { QUICK_DRAWER } from '../texts';

afterEach(cleanup);
beforeEach(async () => {
  window.localStorage.clear();
  window.history.replaceState({}, '');
  await new Promise((r) => setTimeout(r, 25));
});

async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1, pointerType: 'touch' });
  fireEvent.pointerUp(target, { pointerId: 1, pointerType: 'touch' });
  fireEvent.click(target);
  await act(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
}

function renderApp() {
  return render(
    <SimProvider>
      <App />
    </SimProvider>,
  );
}

let simState: ReturnType<typeof useSim> | null = null;
function StateProbe() {
  simState = useSim();
  return null;
}

function renderAppWithProbe() {
  return render(
    <SimProvider>
      <StateProbe />
      <App />
    </SimProvider>,
  );
}

async function ownerOnToday() {
  renderAppWithProbe();
  await press(screen.getByText('ورشة الياسمين للخياطة'));
}

describe('درج الأزرار السريعة (القرار 81ب — §2)', () => {
  test('مفاتيح الأوراق: «بيع» نموذج اليوم، و«طلب» نموذج الغد (الطلب بموعد — P-60)، والبقية مفتاح الحركة', () => {
    expect(quickDrawerSheetOf('sale')).toBe('saleOrder');
    const tomorrow = (() => {
      const d = new Date(`${SIM_TODAY}T00:00:00`);
      d.setDate(d.getDate() + 1);
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    })();
    expect(quickDrawerSheetOf('order')).toBe(`newOrder:${tomorrow}`);
    expect(quickDrawerSheetOf('collect')).toBe('movement:collect');
    expect(quickDrawerSheetOf('pay')).toBe('movement:pay');
    expect(quickDrawerSheetOf('withdraw')).toBe('movement:withdraw');
    expect(quickDrawerSheetOf('deposit')).toBe('movement:deposit');
    expect(quickDrawerSheetOf('transfer')).toBe('movement:transfer');
  });

  test('ق2: «تحويل» بصندوقين فأكثر — وبصندوق واحد سبعة بلا «تحويل»', () => {
    expect(drawerItemsFor(1).map((a) => a.value)).toEqual([
      'sale', 'collect', 'expense', 'order', 'pay', 'withdraw', 'deposit',
    ]);
    expect(drawerItemsFor(2).length).toBe(8);
    expect(drawerItemsFor(FUNDS.length).length).toBe(8);
    // الترتيب الثابت حرفياً §2.2 في القائمة الكاملة.
    expect(QUICK_DRAWER.map((a) => a.value)).toEqual([
      'sale', 'collect', 'expense', 'order', 'pay', 'withdraw', 'deposit', 'transfer',
    ]);
  });

  test('الثمانية بالترتيب الثابت في «مشروعي الآن» — «بيع» المميزة أولًا — وفي «المالية» كذلك', async () => {
    await ownerOnToday();
    const drawer = document.querySelector('.mds-quick-actions-drawer');
    expect(drawer).toBeTruthy();
    const buttons = [...drawer!.querySelectorAll('button.mds-quick-actions-tile')];
    expect(buttons.map((b) => b.textContent)).toEqual([
      'بيع', 'تحصيل', 'مصروف', 'طلب', 'سداد', 'سحب', 'إيداع', 'تحويل',
    ]);
    expect(buttons[0].className).toContain('mds-quick-actions-tile--featured');
    // أسماء القارئ من عمود «للقارئ» §2.2.
    expect(buttons[3].getAttribute('aria-label')).toBe('طلب جديد بموعد');

    // والمالية: الدرج نفسه (الترتيب واحد في الشاشتين — اليد تحفظ المكان).
    await press(screen.getAllByText('المالية')[0]!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 200));
    });
    const financeDrawer = document.querySelector('[data-sim-screen-body="finance"] .mds-quick-actions-drawer');
    expect(financeDrawer).toBeTruthy();
    const financeButtons = [...financeDrawer!.querySelectorAll('button.mds-quick-actions-tile')];
    expect(financeButtons.map((b) => b.textContent)).toEqual([
      'بيع', 'تحصيل', 'مصروف', 'طلب', 'سداد', 'سحب', 'إيداع', 'تحويل',
    ]);
  }, 30000);

  test('«سداد» يفتح نموذج التحصيل مقفولًا على السداد — سؤال «العملية» لا يظهر', async () => {
    await ownerOnToday();
    const drawer = document.querySelector('.mds-quick-actions-drawer')!;
    const pay = [...drawer.querySelectorAll('button.mds-quick-actions-tile')].find((b) =>
      (b.textContent ?? '').includes('سداد'),
    )!;
    await press(pay);
    expect(simState!.ui.sheet).toBe('movement:pay');
    // الاتجاه من الزر مباشرة: لا سؤال (مفتاح «العملية» مخفي)، وخيار
    // «التزام سابق» هو نص السداد.
    expect(screen.queryByRole('radiogroup', { name: 'العملية' })).toBeNull();
    expect(screen.getByText('التزام سابق')).toBeTruthy();
  }, 30000);

  test('«سحب» يفتح نموذج المالك مقفولًا على السحب — و«طلب» نموذج البيع بتاريخ الغد', async () => {
    await ownerOnToday();
    const drawer = document.querySelector('.mds-quick-actions-drawer')!;
    const withdraw = [...drawer.querySelectorAll('button.mds-quick-actions-tile')].find((b) =>
      (b.textContent ?? '').includes('سحب'),
    )!;
    await press(withdraw);
    expect(simState!.ui.sheet).toBe('movement:withdraw');
    expect(screen.getByText('سحب شخصي')).toBeTruthy();

    // «طلب»: نموذج البيع بتاريخ الغد — بعد اليوم = طلب (P-60).
    const close = document.querySelector('[data-ds-check="sheet"] .mds-icon-button');
    await press(close!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 200));
    });
    const order = [...drawer.querySelectorAll('button.mds-quick-actions-tile')].find((b) =>
      (b.textContent ?? '').includes('طلب'),
    )!;
    await press(order);
    const tomorrow = (() => {
      const d = new Date(`${SIM_TODAY}T00:00:00`);
      d.setDate(d.getDate() + 1);
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    })();
    expect(simState!.ui.sheet).toBe(`newOrder:${tomorrow}`);
  }, 30000);

  test('«حوّل» حُذف من عنوان «فلوسك» في «المالية» (81ب-4: فعل واحد في مكان واحد)', async () => {
    await ownerOnToday();
    await press(screen.getAllByText('المالية')[0]!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 200));
    });
    const finance = document.querySelector('[data-sim-screen-body="finance"]');
    expect(finance).toBeTruthy();
    // لا زر «حوّل» في الشاشة كلها — الفعل صار زر «تحويل» في الدرج وحده.
    const hawwal = [...document.querySelectorAll('button')].filter((b) =>
      (b.getAttribute('aria-label') ?? b.textContent ?? '').trim() === 'حوّل',
    );
    expect(hawwal.length).toBe(0);
    // وزر «تحويل» موجود في الدرج.
    const transfer = [...finance!.querySelectorAll('button.mds-quick-actions-tile')].find((b) =>
      (b.textContent ?? '').includes('تحويل'),
    );
    expect(transfer).toBeTruthy();
  }, 30000);
});
