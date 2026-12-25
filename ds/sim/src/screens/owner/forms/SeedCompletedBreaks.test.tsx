/**
 * SeedCompletedBreaks.test.tsx — ج2 (conf91): الطلبات المكتملة في
 * البذرة مدفوعة القبض فعلًا (1180 و1186 كانتا «مكتمل» بحركة
 * deliver وحدها — إيراد لا قبض — فيظهر لهما زر «تحصيل» على
 * مكتمل). «المكتمل» يعني مسلّمًا ومدفوعًا:
 *  - كل طلب completed في البذرة متبقيه صفر (orderPaid = price).
 *  - صفحة الطلب بلا زر «تحصيل» ولا «لن يُحصَّل».
 *  - الرصيد الظاهر (صناديق: cash+account+wallet) لم يتغير:
 *    2.271.750 د — القبض القديم يوازيه خفض الرصيد الافتتاحي
 *    بالمقدار نفسه.
 */
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { act, cleanup, render } from '@testing-library/react';
import { SimProvider, useSim } from '../../../state/store';
import { ObjectSheetShell } from '../../Sheets';
import { MOVEMENTS, ORDERS, orderPaid, fundBalance, FUNDS } from '../../../data';

afterEach(cleanup);
beforeEach(() => {
  window.localStorage.clear();
});

function StateProbe({ onState }: { onState: (s: ReturnType<typeof useSim>) => void }) {
  onState(useSim());
  return null;
}

describe('ج2 — الطلبات المكتملة مدفوعة القبض (conf91)', () => {
  test('كل طلب completed في البذرة متبقيه صفر', () => {
    for (const o of ORDERS) {
      if (o.status !== 'completed') continue;
      const paid = orderPaid(o, MOVEMENTS);
      expect(
        paid,
        `الطلب ${o.id} «مكتمل» لكن المدفوع ${paid} من ${o.price}`,
      ).toBe(o.price);
    }
  });

  test('1180 و1186 لهما حركة قبض (collect) تاريخية بمبلغ كامل', () => {
    for (const id of ['1180', '1186']) {
      const order = ORDERS.find((o) => o.id === id)!;
      const collects = MOVEMENTS.filter(
        (m) => m.saved && m.linkedOrderId === id && m.op === 'collect' && m.type === 'in',
      );
      const total = collects.reduce((s, m) => s + m.amount, 0);
      expect(total).toBe(order.price);
      // بتاريخ قديم (لا اليوم المختلق)
      expect(collects[0]!.date <= '2026-12-01').toBe(true);
    }
  });

  test('الرصيد الظاهر لم يتغير: صناديق البذرة الصافية 2.271.750 د', () => {
    // القبض القديم الجديد (535.000) يوازيه خفض الرصيد الافتتاحي
    // بالمقدار نفسه (1.953.000 → 1.418.000) فصافي الصناديق
    // الثلاثة يبقى 2271750 فلس بالضبط.
    const total = FUNDS.reduce((s, f) => s + fundBalance(MOVEMENTS, f.id), 0);
    expect(total).toBe(2_271_750);
    const opening = MOVEMENTS.find((m) => m.op === 'opening');
    expect(opening?.amount).toBe(2_864_500);
  });

  test('صفحة 1180 المكتملة بلا زر «تحصيل» ولا «لن يُحصَّل»', async () => {
    let state: ReturnType<typeof useSim> | null = null;
    await act(async () => {
      render(
        <SimProvider>
          <StateProbe onState={(s) => { state = s; }} />
          <ObjectSheetShell title="طلب 1180" refId="1180" onDismiss={() => {}} />
        </SimProvider>,
      );
    });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 150));
    });
    /* conf96 ب1-2 (البند 195 — تضييق بلا إضعاف): السجل المالي صار
       MovementRow (ألوان المال) فصارت صفوفه أزرارًا تحمل كلمة
       العملية في نصها — «تحصيل» في صفوف السجل مشروعة (حركة قبض
       تاريخية مدفوعة). نستثني صفوف السجل وحدها (.mds-movement-row)،
       ويبقى النفي على كل زر آخر في الشاشة وعلى شريط الأفعال. */
    const buttons = [...document.querySelectorAll('button')]
      .filter((b) => !b.closest('.mds-movement-row'))
      .map((b) => (b.textContent ?? '').trim());
    const bar = [...document.querySelectorAll('.mds-action-bar')].map((b) => b.textContent ?? '');
    const actionable = buttons.join('|') + '|' + bar.join('|');
    expect(actionable).not.toContain('تحصيل');
    expect(actionable).not.toContain('لن يُحصَّل');
    const st = state as unknown as ReturnType<typeof useSim>;
    const o = st.orders.find((x) => x.id === '1180')!;
    expect(orderPaid(o, st.movements)).toBe(o.price);
  });
});
