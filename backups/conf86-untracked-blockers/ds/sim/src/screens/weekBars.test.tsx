/**
 * weekBars.test.tsx — الجزء 3 (مراجعة هاتف المالك 18/12): انحدار تشارت
 * المالية — التراكوتا فوق اسم «اليوم» نفسه (لا آخر فتحة)، والأسبوع
 * الماضي يضيء أحدث يوم فيه دخل فعلاً. تحسينات 12/2026 (الوكيل الأول):
 * الرسم الآن من ChartBars المكتبة — الاختبارات على صنوفها، والصفر
 * صادق بلا عمود عند المكتبة (§8.0) فرحلت أرضية الـ٦٪ المحلية.
 */
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { WeekBars } from './parts';

const bars = (container: HTMLElement) =>
  Array.from(container.querySelectorAll('.mds-chart-bars-bar')) as HTMLElement[];
const latestOf = (container: HTMLElement) =>
  bars(container).findIndex((b) => b.className.includes('mds-chart-bars-bar--latest'));

describe('WeekBars — الجزء 3: عمود اليوم فوق اسم يومه', () => {
  it('التراكوتا فوق فتحة «اليوم» — لا فوق آخر فتحة عمياء (شكوى المالك: العمود المضيء مُزاح)', () => {
    // البذرة: اليوم = الجمعة (SIM_TODAY = 2026-11-27، فتحة 5)، والسبت
    // بعدها. الإضاءة القديمة كانت على آخر فتحة (سبت) فظهرت التراكوتا
    // مزاحة عن اسم يومها.
    const { container } = render(
      <WeekBars values={[30, 10, 0, 35, 170, 55, 0]} todayIndex={5} label="دخل هذا الأسبوع" ariaLabel="رسم" onAskAbout={() => {}} />,
    );
    expect(latestOf(container)).toBe(5);
    expect(bars(container)[6]!.className).not.toContain('mds-chart-bars-bar--latest');
    expect(bars(container)[5]!.className).toContain('mds-chart-bars-bar--latest');
  });

  it('أرضيات الـ٦٪ رحلت مع رسم sim-bars: صفر الدخل صادق بلا عمود عند المكتبة حتى لاسم «اليوم» (§8.0)', () => {
    const { container } = render(
      <WeekBars values={[30, 10, 0, 35, 170, 0, 0]} todayIndex={5} label="دخل هذا الأسبوع" ariaLabel="رسم" onAskAbout={() => {}} />,
    );
    const all = bars(container);
    expect(all.length).toBe(7);
    const d5 = all[5]!.style.blockSize; // الجمعة — «اليوم» صفر الدخل
    const d6 = all[6]!.style.blockSize; // سبت — مستقبل لم يأتِ
    expect(d5).toBe('0%'); // صادق بلا عمود — سلوك المكتبة نفسه
    expect(d6).toBe('0%');
    expect(all[5]!.className).toContain('mds-chart-bars-bar--latest');
  });

  it('أسبوع ماضٍ بلا اليوم فيه: الإضاءة لأحدث يوم له دخل فعلاً (§8.0 «الأحدث»)، ولا إضاءة إن خلا الأسبوع', () => {
    const past = render(
      <WeekBars values={[30, 10, 0, 35, 170, 55, 0]} label="دخل هذا الأسبوع" ariaLabel="رسم" onAskAbout={() => {}} />,
    );
    expect(latestOf(past.container)).toBe(5); // آخر يوم فيه دخل، لا سبت الصفر
    const empty = render(
      <WeekBars values={[0, 0, 0, 0, 0, 0, 0]} label="دخل هذا الأسبوع" ariaLabel="رسم" onAskAbout={() => {}} />,
    );
    // عقد المكتبة (§8.0): السلسلة المغلقة تضيء آخر عنصر دائماً — وعموده
    // الصفري بلا ارتفاع فلا يُرسم منه شيء، فالأسبوع الخالي بلا تراكوتا
    // مرئية رغم الصنف (سلوك ChartBars نفسه).
    expect(latestOf(empty.container)).toBe(6);
    expect(bars(empty.container)[6]!.style.blockSize).toBe('0%');
  });

  it('الرسم من المكتبة: ChartBars هو الراسم وأسماء الأيام تمر له محوراً', () => {
    const { container } = render(
      <WeekBars values={[30, 10, 0, 35, 170, 55, 0]} todayIndex={5} label="دخل هذا الأسبوع" ariaLabel="رسم" onAskAbout={() => {}} />,
    );
    expect(container.querySelector('.mds-chart-bars')).not.toBeNull();
    expect(container.querySelector('.sim-bars')).toBeNull(); // الرسم المحلي رحل
    const axis = [...container.querySelectorAll('.mds-chart-bars-axis-label, .mds-chart-bars-label')].map((l) => l.textContent);
    expect(axis).toContain('أحد');
    expect(axis).toContain('جمعة');
  });
});
