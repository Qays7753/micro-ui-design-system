/**
 * BalanceKnownSource.test.tsx — البند 1 (جولة المكوّنات، 31/12/2026):
 * معرفة رصيد كل صندوق من مصدر واحد — `fundOpeningKnown` (state/projectStage)
 * يقرأ مفتاح اللوحة «افتتاحي غير معروف (الكاش)»، وكل شاشة تعرض رصيداً
 * أو مجموعاً تقرأ منه وحده لا من المفتاح ولا من الحركات وحدها.
 *
 *  الخلف: مواعيد الدفع قرأته دون المفتاح فظهر «رصيدك» برقم وهو غير
 *  معروف (K2 في PaymentsRemainsBreaks). هنا القراءات الأخرى في شاشات
 *  الوكيل الثاني: ورقة المطابقة (كانت تقرأ المفتاح وحده) واختيار
 *  الصندوق في التحويل (كان يرقّم من الحركات وحدها).
 */
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { act, cleanup, render } from '@testing-library/react';
import { SimProvider, useSimDispatch } from '../../state/store';
import { ReconSheet } from './ReconSheet';
import { TransferForm } from './forms/TransferForm';
import { fundBalance } from '../../data';
import type { FundId } from '../../data/types';
import { initialState } from '../../state/initial';
import { moneyText } from '../parts';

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
const balanceOf = (fund: FundId) => moneyText(fundBalance(initialState().movements, fund));

describe('معرفة الرصيد من مصدر واحد — fundOpeningKnown يقرأ المفتاح', () => {
  test('ورقة المطابقة: بلا المفتاح رصيد الصندوقين برقميه كما كان', async () => {
    await act(async () => {
      render(
        <SimProvider>
          <ReconSheet onDismiss={() => {}} />
        </SimProvider>,
      );
    });
    await settle();
    expect(has(balanceOf('cash'))).toBe(true);
    expect(has(balanceOf('account'))).toBe(true);
    expect(has('غير معروف')).toBe(false);
  });

  test('ورقة المطابقة مع المفتاح: جملة §7.3، والكاش «غير معروف» بلا رقم، والحساب برقمه', async () => {
    let dispatch: ReturnType<typeof useSimDispatch> | null = null;
    await act(async () => {
      render(
        <SimProvider>
          <Harness onReady={(d) => { dispatch = d; }} />
          <ReconSheet onDismiss={() => {}} />
        </SimProvider>,
      );
    });
    await settle();
    await act(async () => {
      dispatch!({ type: 'toggles/set', patch: { unknownOpening: true } });
    });
    await settle();
    expect(has('رصيد الكاش المسجَّل غير معروف حتى المطابقة. أدخل الموجود في الصناديق.')).toBe(true);
    // الكاش غير معروف: لا رقم له في الورقة — والحساب معروف برقمه.
    expect(has(balanceOf('cash'))).toBe(false);
    expect(has(balanceOf('account'))).toBe(true);
  });

  test('اختيار الصندوق في التحويل: مع المفتاح لا رصيد تحت الكاش، ورصيد الحساب باقٍ', async () => {
    const pickerText = () => document.querySelector('.mds-fund-picker')?.textContent ?? '';
    let dispatch: ReturnType<typeof useSimDispatch> | null = null;
    await act(async () => {
      render(
        <SimProvider>
          <Harness onReady={(d) => { dispatch = d; }} />
          <TransferForm onDismiss={() => {}} />
        </SimProvider>,
      );
    });
    await settle();
    expect(pickerText()).toContain(balanceOf('cash'));
    expect(pickerText()).toContain(balanceOf('account'));
    await act(async () => {
      dispatch!({ type: 'toggles/set', patch: { unknownOpening: true } });
    });
    await settle();
    expect(pickerText()).not.toContain(balanceOf('cash'));
    expect(pickerText()).toContain(balanceOf('account'));
  });
});
