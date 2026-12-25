/**
 * القرار 92 (Zman Greens) — اختبارا المطابقة والسلامة:
 *
 * 1) لا رصيد سالب في أي يوم في أي صندوق: نمرّ على الحركات مرتبة
 *    بالتاريخ والوقت ونتبع أثر كل صندوق — لا ينزل تحت الصفر أبداً
 *    (تصميم zman_design.py يضمنه بالسدّادتين الافتتاحيتين، وهذا الاختبار
 *    يثبته على البيانات المولّدة نفسها).
 *
 * 2) المطابقة: مجموع الطلبات والحركات والصناديق وما لك وما عليك هو
 *    نفسه في كل شاشة تعرضه — الشاشات كلها تقرأ من محددات الفهرس
 *    نفسها (fundBalance/totalBalance/debtsSummary)، وهذا الاختبار يثبت
 *    أن ما يُعرض في «المالية» و«راجع فلوسك» و«لوحة المؤشرات» يساوي
 *    حرفياً ما تعطيه البيانات، وأن محددات لوحة المؤشرات تتوازن معها.
 */
import { render, screen, act, fireEvent, cleanup } from '@testing-library/react';
import { afterEach, describe, expect, test } from 'vitest';
import { App } from '../App';
import { SimProvider } from '../state/store';
import { DEBTS, MOVEMENTS, ORDERS, FUNDS, SIM_TODAY } from './index';
import { debtsSummary, fundBalance, movementEffectOnFund, totalBalance, orderPaid } from './index';
import { holdings, netWorthFigures } from '../indicators/figures';

const press = async (el: Element) => {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1 });
  fireEvent.pointerUp(target, { pointerId: 1 });
  await act(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
};

afterEach(() => {
  cleanup();
  window.localStorage.clear();
  window.history.replaceState({}, '');
});

describe('القرار 92 · لا رصيد سالب في أي يوم في أي صندوق', () => {
  test('مسار كل صندوق فوق الصفر من أول حركة إلى اليوم', () => {
    // مرتبة زمنياً (تاريخ ثم وقت — ترتيب المصفوفة نفسه احتياطاً)
    const sorted = [...MOVEMENTS]
      .filter((m) => m.saved)
      .sort((a, b) => (a.date === b.date ? (a.time ?? '').localeCompare(b.time ?? '') : a.date.localeCompare(b.date)));
    const run: Record<string, number> = {};
    for (const m of sorted) {
      for (const f of FUNDS) {
        run[f.id] = (run[f.id] ?? 0) + movementEffectOnFund(m, f.id);
        expect(run[f.id]).toBeGreaterThanOrEqual(0);
      }
    }
    // والنهاية هي أرصدة الصناديق المعروضة بالضبط
    for (const f of FUNDS) expect(run[f.id]).toBe(fundBalance(MOVEMENTS, f.id));
  });
});

describe('القرار 92 · المطابقة: المجاميع نفسها في كل شاشة تعرضها', () => {
  const CASH = fundBalance(MOVEMENTS, 'cash');
  const ACCOUNT = fundBalance(MOVEMENTS, 'account');
  const TOTAL = totalBalance(MOVEMENTS);
  const SUM = debtsSummary(DEBTS);

  test('البيانات: كل بند طلب يساوي سعره وكل دين متوازن والقبض من الحركات وحده', () => {
    for (const o of ORDERS) {
      if (o.price === null) continue;
      const linesTotal = (o.lines ?? []).reduce((s, l) => s + l.qty * (l.price ?? 0), 0);
      expect(Math.round(linesTotal)).toBe(o.price);
    }
    for (const d of DEBTS) expect(d.paid + d.remaining).toBe(d.total);
    // 1172: المدفوع من حركة التحصيل المرتبطة وحدها (ح13)
    const o1172 = ORDERS.find((o) => o.id === '1172')!;
    expect(orderPaid(o1172, MOVEMENTS)).toBe(150_000);
    // والتاريخ المثبت لا يتزحزح
    expect(SIM_TODAY).toBe('2026-11-27');
    expect(CASH).toBe(892_750);
    expect(ACCOUNT).toBe(1_379_000);
    expect(TOTAL).toBe(2_271_750);
    expect(SUM.forYou).toBe(257_500);
    expect(SUM.againstYou).toBe(1_472_000);
  });

  test('لوحة المؤشرات تتوازن مع الصناديق والمستحقات حرفياً (معيار 25)', () => {
    const input = { movements: MOVEMENTS, debts: DEBTS, orders: ORDERS, funds: FUNDS, today: SIM_TODAY };
    const h = holdings(input);
    expect(h.boxes.map((b) => b.balance)).toEqual([CASH, ACCOUNT]);
    expect(h.boxes.reduce((s, b) => s + b.balance, 0)).toBe(TOTAL);
    expect(h.receivables).toBe(SUM.forYou);
    expect(h.owed.total).toBe(SUM.againstYou);
    expect(h.whatYouHave).toBe(TOTAL + SUM.forYou);
    const nw = netWorthFigures(input, { unknownOpening: false });
    expect(nw.netWorth).toBe(h.whatYouHave - h.whatYouOwe);
  });

  test('الشاشات: «المالية» تعرض أرصدة الصناديق ولك وعليك من الأرقام نفسها', async () => {
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('Zman Greens'));
    const financeTab = [...document.querySelectorAll('.mds-tab-bar button')].find(
      (b) => b.textContent === 'المالية',
    )!;
    await press(financeTab);
    const body = document.querySelector('[data-sim-screen-body="finance"]');
    expect(body).toBeTruthy();
    const text = body!.textContent ?? '';
    // أرصدة الصناديق كما حسبتها البيانات
    expect(text).toContain('892.750');
    expect(text).toContain('1,379.000');
    // «لك» و«عليك» كما حسبتها debtsSummary
    expect(text).toContain('257.500');
    expect(text).toContain('1,472.000');
  });

  test('«راجع فلوسك» و«المالية» و«لوحة المؤشرات» تقرأ الديون نفسها: لك من ثلاثة ديون غير مسددة', () => {
    // بطاقات «راجع فلوسك» (الخطوة 2) تعرض ديون «لك» غير المسددة
    // الثلاثة بمتبقياتها — وهي نفسها التي تجمعها debtsSummary وتعرضها
    // بلاطة «لك» في «المالية» و«ما لديك» في اللوحة (MoneyReviewScreen.test
    // يعرضها منفصلة بالقيم نفسها).
    const open = DEBTS.filter((d) => d.side === 'forYou' && !d.settled);
    expect(open.map((d) => d.remaining)).toEqual([187_500, 45_000, 25_000]);
    expect(open.reduce((s, d) => s + d.remaining, 0)).toBe(SUM.forYou);
    const against = DEBTS.filter((d) => d.side === 'againstYou' && !d.settled);
    expect(against.reduce((s, d) => s + d.remaining, 0)).toBe(SUM.againstYou);
  });
});
