/**
 * PaymentsRemainsBreaks.test.tsx — ج1-5 (conf92): «يبقى بعدها»
 * (2.5) وصندوق غير معروف الرصيد (L10) وL9.
 *
 *  K1 (L9 — مثال 2.5): 595.500 − (45.000 + 205.000 + 250.000)
 *     = 95.500 عبر remainsAfterwards بدفعات المثال حتى آخر الشهر.
 *  K2 (L10): صندوق غير معروف الرصيد (toggles.unknownOpening) —
 *     الشاشة تعرض «عليك حتى …» وحده: لا «رصيدك» ولا «يبقى بعدها».
 *  K3: مع رصيد معروف تعرض الثلاثة أسطر كما كانت.
 */
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { act, cleanup, render } from '@testing-library/react';
import { SimProvider, useSimDispatch } from '../../state/store';
import { PaymentSchedulesScreen } from './PaymentSchedulesScreen';
import { remainsAfterwards } from '../../state/paymentSchedule';
import { SIM_TODAY } from '../../data';

afterEach(cleanup);
beforeEach(() => {
  window.localStorage.clear();
});

function Harness({ onReady }: { onReady: (d: ReturnType<typeof useSimDispatch>) => void }) {
  onReady(useSimDispatch());
  return null;
}
async function settle(ms = 200) {
  await act(async () => {
    await new Promise((r) => setTimeout(r, ms));
  });
}
function has(text: string) {
  return document.body.textContent?.includes(text) ?? false;
}

describe('ج1-5 — «يبقى بعدها» والصندوق غير المعروف (conf92)', () => {
  test('K1 (L9): مثال 2.5 — 595.500 − 500.000 = 95.500', () => {
    // دفعات المثال حتى آخر الشهر: إيجار 45.000 + كهرباء
    // 205.000 + دين مورّد 250.000 = 500.000 (كلها ≤ آخر الشهر)
    const [y, m] = SIM_TODAY.split('-').map(Number);
    const lastOfMonth = `${y}-${String(m).padStart(2, '0')}-28`;
    const open = [
      { dueOn: '2026-10-01', amount: 45_000 },
      { dueOn: '2026-11-15', amount: 205_000 },
      { dueOn: lastOfMonth, amount: 250_000 },
    ];
    expect(remainsAfterwards(595_500, open, SIM_TODAY)).toBe(95_500);
    // دفعة بعد الشهر لا تدخل الحساب
    const withNext = [...open, { dueOn: '2027-02-01', amount: 99_000 }];
    expect(remainsAfterwards(595_500, withNext, SIM_TODAY)).toBe(95_500);
    // السالب: «ينقصك» بقيمة موجبة
    expect(remainsAfterwards(100_000, open, SIM_TODAY)).toBe(-400_000);
    // رصيد مجهول: null (لا «يبقى بعدها»)
    expect(remainsAfterwards(null, open, SIM_TODAY)).toBeNull();
  });

  test('K2 (L10): صندوق غير معروف — «عليك حتى …» وحده، لا «رصيدك» ولا «يبقى بعدها»', async () => {
    let dispatch: ReturnType<typeof useSimDispatch> | null = null;
    await act(async () => {
      render(
        <SimProvider>
          <Harness onReady={(d) => { dispatch = d; }} />
          <PaymentSchedulesScreen />
        </SimProvider>,
      );
    });
    await settle(300);
    // نجعل الافتتاحية مجهولة (مفتاح لوحة المحاكاة نفسه)
    await act(async () => {
      dispatch!({ type: 'toggles/set', patch: { unknownOpening: true } });
    });
    await settle(300);
    // «عليك حتى» ظاهر وحده — لا «رصيدك» ولا «يبقى بعدها»
    expect(has('عليك حتى')).toBe(true);
    expect(has('رصيدك')).toBe(false);
    expect(has('يبقى بعدها')).toBe(false);
    expect(has('ينقصك')).toBe(false);
  });

  test('K3: رصيد معروف — الأسطر الثلاثة ظاهرة', async () => {
    await act(async () => {
      render(
        <SimProvider>
          <PaymentSchedulesScreen />
        </SimProvider>,
      );
    });
    await settle(300);
    expect(has('رصيدك')).toBe(true);
    expect(has('عليك حتى')).toBe(true);
    expect(has('يبقى بعدها')).toBe(true);
  });
});
