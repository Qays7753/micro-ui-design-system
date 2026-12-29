/**
 * WeekBalanceCard.test.tsx — بطاقة «هذا الأسبوع» داخل «المالية» خلف
 * MONEY_NEXT_READY (المفتاح مطفأ على main فتُركّب البطاقة مباشرة):
 * حالات النموذج W01 إلى W08 حيث تنتجها بذرة Zman Greens نفسها — الأرقام
 * من الحركات المحفوظة وحدها (ف13: لا تحويل ولا مسودة).
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { WeekBalanceCard } from './WeekBalanceCard';
import { SimProvider, useSimDispatch } from '../../state/store';

/* حالة الإخفاء تُحفظ في تخزين الجهاز فتسرب بين الاختبارات — تنظيف
 * التخزين بعد كل اختبار (النمط القائم في Part2Flag). */
afterEach(() => {
  cleanup();
  window.localStorage.clear();
});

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
  return render(
    <SimProvider>
      <WeekBalanceCard />
      <HiddenToggle />
    </SimProvider>,
  );
}

/** مبالغ ChartFigure مقسومة عناصر (الدينار والفلس منفصلان — المكوّن لا
 *  ينسّف النص) فتُقرأ من نص البطاقة كاملة. */
function cardText(): string {
  return document.querySelector('.mds-chart-balance')?.textContent ?? '';
}

async function prev() {
  await press(screen.getByRole('button', { name: 'الأسبوع السابق' }));
}

describe('بطاقة «هذا الأسبوع» — الميزان بأسبوع حي (W01-W08)', () => {
  it('W01/W02: الأسبوع الحالي «زاد معك» بأرقامه الحية، و«التالي» معطل', () => {
    mount();
    // 22-28/11: دخل 409.750 وخرج 92.500 — زاد معك 317.250 (من المحفوظات
    // وحدها: لا تحويل ح17 ولا مسودة draft-1).
    expect(screen.getByText('هذا الأسبوع')).toBeTruthy();
    expect(screen.getByText((_, el) => el !== null && el.classList.contains('mds-chart-balance-caption') && el.textContent === '22 إلى 28/11')).toBeTruthy();
    expect(screen.getByText('زاد معك')).toBeTruthy();
    expect(cardText()).toContain('317.250');
    expect(cardText()).toContain('409.750');
    expect(cardText()).toContain('92.500');
    expect(screen.getByRole('button', { name: 'الأسبوع التالي' }).hasAttribute('disabled')).toBe(true);
    expect(screen.getByRole('button', { name: 'الأسبوع السابق' }).hasAttribute('disabled')).toBe(false);
  });

  it('W03: «الأسبوع الماضي» نقص معك — والعودة بالتالي تعمل', async () => {
    mount();
    await prev();
    expect(screen.getByText('الأسبوع الماضي')).toBeTruthy();
    expect(screen.getByText((_, el) => el !== null && el.classList.contains('mds-chart-balance-caption') && el.textContent?.startsWith('15 إلى 21/11') === true)).toBeTruthy();
    expect(screen.getByText('نقص معك')).toBeTruthy();
    expect(cardText()).toContain('56.750');
    expect(screen.getByRole('button', { name: 'الأسبوع التالي' }).hasAttribute('disabled')).toBe(false);
    await press(screen.getByRole('button', { name: 'الأسبوع التالي' }));
    expect(screen.getByText('هذا الأسبوع')).toBeTruthy();
  });

  it('W07 ثم W05: قبل أسبوعين دخل فقط، وقبل 3 أسابيع أسبوع فارغ', async () => {
    mount();
    await prev();
    await prev();
    // 8-14/11: ح1 وحدها (تسليم 450.000) — دخل فقط والفرق كله زاد
    expect(screen.getByText((_, el) => el !== null && el.classList.contains('mds-chart-balance-caption') && el.textContent?.startsWith('8 إلى 14/11') === true)).toBeTruthy();
    expect(screen.getByText('قبل أسبوعين')).toBeTruthy();
    expect(screen.getByText('زاد معك')).toBeTruthy();
    expect(cardText()).toContain('450.000');
    await prev();
    // 1-7/11: لا شيء مسجّل (W05)
    expect(screen.getByText((_, el) => el !== null && el.classList.contains('mds-chart-balance-caption') && el.textContent?.startsWith('1 إلى 7/11') === true)).toBeTruthy();
    expect(screen.getByText('قبل 3 أسابيع')).toBeTruthy();
    expect(screen.getByText('لا شيء مسجّل في هذا الأسبوع')).toBeTruthy();
  });

  it('W06: مع إخفاء المبالغ الميزان رمادي كله والكلمة «زاد أو نقص»', async () => {
    mount();
    await press(screen.getByText('اخفِ'));
    expect(screen.getByText('زاد أو نقص')).toBeTruthy();
    expect(screen.queryByText('زاد معك')).toBeNull();
    expect(screen.queryByText('نقص معك')).toBeNull();
    expect(cardText()).not.toContain('317.250');
  });

  it('السقف: «السابق» يقف عند أسبوع أقدم حركة (افتتاحية 1/12/2025)', async () => {
    mount();
    // أقدم حركة: ح22 في 2025-12-01 — أسبوعها يبدأ الأحد 30/11/2025،
    // ومن 22/11/2026 إليها 51 أسبوعاً بالضبط.
    for (let i = 0; i < 51; i++) {
      await prev();
    }
    const btn = screen.getByRole('button', { name: 'الأسبوع السابق' });
    expect(btn.hasAttribute('disabled')).toBe(true);
    // وأسبوعه يعرض الافتتاحيتين (ح22 وح23 في 1/12: دخل 5.879.250)
    expect(cardText()).toContain('5,879.250');
  });
});
