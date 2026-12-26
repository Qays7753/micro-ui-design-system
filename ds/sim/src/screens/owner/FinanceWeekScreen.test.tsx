/**
 * FinanceWeekScreen.test.tsx — «هذا الأسبوع» (design-kit/7-finance-week)
 * خلف MONEY_NEXT_READY: بطاقة الميزان بأسبوع حي من بذرة Zman Greens،
 * وحالات النموذج الثماني حيث تنتجها البذرة نفسها: W01 المكان (الميزان
 * ثم «فلوسك»)، وW02 زاد، وW03 نقص، وW05 أسبوع فارغ، وW06 المبالغ
 * مخفية، وW07 دخل فقط (الأرقام من حركات الأسبوع المحفوظة وحدها —
 * ف13: لا تحويل ولا مسودة).
 */
import { act, fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FinanceWeekScreen } from './FinanceWeekScreen';
import { SimProvider, useSimDispatch } from '../../state/store';

/** كبسة عبر أزرار المكتبة — النمط المعتمد. */
async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1 });
  fireEvent.pointerUp(target, { pointerId: 1 });
  fireEvent.click(target);
  await act(async () => {
    await new Promise((r) => setTimeout(r, 40));
  });
}

/** مفتاح الإخفاء داخل الشجرة (المستخدم يقلبه من اللوحة). */
function HiddenToggle() {
  const dispatch = useSimDispatch();
  return (
    <button type="button" onClick={() => dispatch({ type: 'amountsHidden/set', hidden: true })}>
      اخفِ
    </button>
  );
}

function mount() {
  const r = render(
    <SimProvider>
      <FinanceWeekScreen />
      <HiddenToggle />
    </SimProvider>,
  );
  return r;
}

/** مبالغ ChartFigure مقسومة عناصر (الدينار والفلس منفصلان — المكوّن لا
 *  ينسّف النص) فتُقرأ من نص بطاقة الميزان كاملة. */
function balanceTextOf(): string {
  const card = document.querySelector('.mds-chart-balance');
  return card?.textContent ?? '';
}

describe('«هذا الأسبوع» — بطاقة الميزان بأسبوع حي (W01-W07)', () => {
  it('W01/W02: الأسبوع الحالي «زاد معك» بأرقامه الحية من الحركات، ثم «فلوسك» تحتها', () => {
    mount();
    // 22-28/11: دخل 409.750 (ح3+ح7+ح8+ح10+ح11+ح13) وخرج 92.500 (ح9+ح12)
    // والفرق 317.250 زاد معك — من الحركات المحفوظة وحدها.
    expect(screen.getAllByText('هذا الأسبوع').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('22 إلى 28/11')).toBeTruthy();
    expect(screen.getByText('زاد معك')).toBeTruthy();
    expect(balanceTextOf()).toContain('317.250');
    expect(screen.getByText('دخل')).toBeTruthy();
    expect(balanceTextOf()).toContain('409.750');
    expect(screen.getByText('خرج')).toBeTruthy();
    expect(balanceTextOf()).toContain('92.500');
    // «فلوسك» تحتها كما في W01: الأربع بطاقات (الكاش والحساب ولك وعليك)
    expect(screen.getByText('فلوسك')).toBeTruthy();
    expect(screen.getByText('الكاش')).toBeTruthy();
    expect(screen.getByText('الحساب')).toBeTruthy();
    expect(screen.getByText('لك')).toBeTruthy();
    expect(screen.getByText('عليك')).toBeTruthy();
  });

  it('W03: الأسبوع الماضي «نقص معك» — والتنقل بالسهمين يعمل', async () => {
    mount();
    // «الأسبوع التالي» معطل في الأسبوع الحالي (W01)
    const next = screen.getByRole('button', { name: 'الأسبوع التالي' });
    expect(next.hasAttribute('disabled')).toBe(true);
    await press(screen.getByRole('button', { name: 'الأسبوع السابق' }));
    // 15-21/11: دخل 310.750 وخرج 367.500 — نقص معك 56.750
    expect(screen.getByText('الأسبوع الماضي')).toBeTruthy();
    expect(screen.getByText('15 إلى 21/11')).toBeTruthy();
    expect(screen.getByText('نقص معك')).toBeTruthy();
    expect(balanceTextOf()).toContain('56.750');
    // والعودة بالتالي تعمل الآن
    expect(screen.getByRole('button', { name: 'الأسبوع التالي' }).hasAttribute('disabled')).toBe(false);
  });

  it('W07 ثم W05: قبل أسبوعين دخل فقط، وقبل 3 أسابيع أسبوع فارغ', async () => {
    mount();
    await press(screen.getByRole('button', { name: 'الأسبوع السابق' }));
    await press(screen.getByRole('button', { name: 'الأسبوع السابق' }));
    // 8-14/11: دخل 450.000 وحده (ح1) — دخل فقط والفرق كله زاد
    expect(screen.getByText('8 إلى 14/11')).toBeTruthy();
    expect(screen.getByText('قبل أسبوعين')).toBeTruthy();
    expect(balanceTextOf()).toContain('450.000');
    expect(screen.getByText('زاد معك')).toBeTruthy();
    await press(screen.getByRole('button', { name: 'الأسبوع السابق' }));
    // 1-7/11: لا شيء — أسبوع فارغ (W05)
    expect(screen.getByText('1 إلى 7/11')).toBeTruthy();
    expect(screen.getByText('قبل 3 أسابيع')).toBeTruthy();
    expect(screen.getByText('لا شيء مسجّل في هذا الأسبوع')).toBeTruthy();
    // «السابق» معطل عند أقدم أسبوع
    expect(screen.getByRole('button', { name: 'الأسبوع السابق' }).hasAttribute('disabled')).toBe(true);
  });

  it('W06: مع إخفاء المبالغ الميزان رمادي كله والوسط «زاد أو نقص»', async () => {
    mount();
    await press(screen.getByText('اخفِ'));
    expect(screen.getByText('زاد أو نقص')).toBeTruthy();
    // لا يظهر أيهما أكبر: لا «زاد معك» ولا «نقص معك» ولا رقم الفرق
    expect(screen.queryByText('زاد معك')).toBeNull();
    expect(screen.queryByText('نقص معك')).toBeNull();
    expect(balanceTextOf()).not.toContain('317.250');
  });
});
