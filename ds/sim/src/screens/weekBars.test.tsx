/**
 * weekBars.test.tsx — الجزء 3 (مراجعة هاتف المالك 18/12): انحدار تشارت
 * المالية — التراكوتا فوق اسم «اليوم» نفسه (لا آخر فتحة)، واليوم يُرسم
 * ولو صفر دخلُه، والأسبوع الماضي يضيء أحدث يوم فيه دخل فعلاً، ونطاق
 * أسماء الأيام محجوز ثابتاً فقاع الأعمدة سطر واحد مهما التفّ الاسم.
 */
import { render } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { WeekBars } from './parts';

const bars = (container: HTMLElement) =>
  Array.from(container.querySelectorAll('.sim-bars__bar')) as HTMLElement[];
const latestOf = (container: HTMLElement) =>
  bars(container).findIndex((b) => b.className.includes('sim-bars__bar--latest'));

describe('WeekBars — الجزء 3: عمود اليوم فوق اسم يومه', () => {
  it('التراكوتا فوق فتحة «اليوم» — لا فوق آخر فتحة عمياء (شكوى المالك: العمود المضيء مُزاح)', () => {
    // البذرة: اليوم = الجمعة (SIM_TODAY = 2026-11-27، فتحة 5)، والسبت
    // بعدها. الإضاءة القديمة كانت على آخر فتحة (سبت) فظهرت التراكوتا
    // مزاحة عن اسم يومها.
    const { container } = render(
      <WeekBars values={[30, 10, 0, 35, 170, 55, 0]} todayIndex={5} label="دخل هذا الأسبوع" ariaLabel="رسم" onAskAbout={() => {}} />,
    );
    expect(latestOf(container)).toBe(5);
    expect(bars(container)[6]!.className).not.toContain('sim-bars__bar--latest');
    expect(bars(container)[5]!.className).toContain('sim-bars__bar--latest');
  });

  it('اليوم يُرسم دائماً ولو صفر دخلُه — أرضية ٦٪ له وحده، فلا يقف اسم اليوم بلا عمود', () => {
    const { container } = render(
      <WeekBars values={[30, 10, 0, 35, 170, 0, 0]} todayIndex={5} label="دخل هذا الأسبوع" ariaLabel="رسم" onAskAbout={() => {}} />,
    );
    const all = bars(container);
    const d2 = all[2]!; // ثلاثاء — يوم عادي صفر الدخل
    const d5 = all[5]!; // الجمعة — «اليوم» صفر الدخل
    const d6 = all[6]!; // سبت — مستقبل لم يأتِ
    expect(d5.style.height).toBe('6%'); // اليوم صفر الدخل — عمود حاضر
    expect(d2.style.height).toBe('0%'); // يوم عادي صفر — صادق بلا عمود
    expect(d6.style.height).toBe('0%'); // مستقبل — لا عمود
    expect(d5.className).toContain('sim-bars__bar--latest');
  });

  it('أسبوع ماضٍ بلا اليوم فيه: الإضاءة لأحدث يوم له دخل فعلاً (§8.0 «الأحدث»)، ولا إضاءة إن خلا الأسبوع', () => {
    const past = render(
      <WeekBars values={[30, 10, 0, 35, 170, 55, 0]} label="دخل هذا الأسبوع" ariaLabel="رسم" onAskAbout={() => {}} />,
    );
    expect(latestOf(past.container)).toBe(5); // آخر يوم فيه دخل، لا سبت الصفر
    const empty = render(
      <WeekBars values={[0, 0, 0, 0, 0, 0, 0]} label="دخل هذا الأسبوع" ariaLabel="رسم" onAskAbout={() => {}} />,
    );
    expect(latestOf(empty.container)).toBe(-1); // لا دخل فلا إضاءة وهمية
  });

  it('نطاق أسماء الأيام محجوز ثابتاً — قاع الأعمدة سطر واحد مهما التفّ اسم اليوم بخط أكبر', () => {
    const css = readFileSync(join(__dirname, '../sim.css'), 'utf8');
    // المكدس مطلق فوق النطاق المحجوز: نهايته خط واحد في كل خلية.
    expect(css).toMatch(/\.sim-bars__stack\s*\{[^}]*position:\s*absolute[^}]*block-size:\s*calc\(100% - var\(--mds-size-chart-label-height\)\)/s);
    // الاسم مطلق داخل نطاقه بارتفاع الرمز، سطراً واحداً مقصوصاً — طول
    // الخلية لا يتبع طول اسمها أبداً (هذا كان يرفع عمود الاسم الملتف).
    expect(css).toMatch(/\.sim-bars__day\s*\{[^}]*position:\s*absolute[^}]*block-size:\s*var\(--mds-size-chart-label-height\)[^}]*white-space:\s*nowrap/s);
    expect(css).toMatch(/\.sim-bars__cell\s*\{[^}]*position:\s*relative/s);
  });
});
