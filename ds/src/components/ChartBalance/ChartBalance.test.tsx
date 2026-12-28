import { fireEvent, render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ChartBalance } from './ChartBalance';

const draw = (income: number | null, expense: number | null, hidden = false) => {
  const { container } = render(
    <ChartBalance
      title="هذا الأسبوع"
      income={{ name: 'دخل', value: income, text: String(income), unit: 'د' }}
      expense={{ name: 'خرج', value: expense, text: String(expense), unit: 'د' }}
      center={{ label: 'زاد معك', text: '5.000', unit: 'د' }}
      emptyText="لا شيء مسجّل في هذا الأسبوع"
      hiddenCenterLabel="زاد أو نقص"
      hidden={hidden}
    />,
  );
  const length = (kind: string) =>
    parseFloat(container.querySelector<SVGPathElement>(`.mds-chart-balance-arc--${kind}`)?.style.strokeDasharray ?? '');
  return { container, income: length('income'), expense: length('expense') };
};

describe('ChartBalance', () => {
  it('يميل بالرقمين', () => {
    const same = draw(150, 150);
    expect(same.income).toBeCloseTo(same.expense, 1);
    expect(draw(294.75, 136.75).income).toBeGreaterThan(same.income);
    expect(draw(180, 262.5).expense).toBeGreaterThan(same.expense);
  });
  it('مخفي أو ناقص: رمادي كله، بلا أرقام', () => {
    const hidden = draw(294.75, 136.75, true);
    expect([hidden.income, hidden.expense]).toEqual([0, 0]);
    expect(hidden.container.textContent).not.toMatch(/\d/);
    const missing = draw(294.75, null);
    expect([missing.income, missing.expense]).toEqual([0, 0]);
    expect(missing.container.textContent).toContain('—');
  });
  it('صفر وصفر', () => {
    expect(draw(0, 0).container.textContent).toContain('لا شيء مسجّل');
  });
});

describe('ChartBalance MICRO-R7 (2/09-week-and-month §أ) — الرأس', () => {
  const steps = (
    income: number,
    expense: number,
    extra: Record<string, unknown> = {},
    title = 'هذا الأسبوع',
    caption = '22 إلى 28/11',
  ) => {
    const { container } = render(
      <ChartBalance
        title={title}
        caption={caption}
        income={{ name: 'دخل', value: income, text: String(income), unit: 'د' }}
        expense={{ name: 'خرج', value: expense, text: String(expense), unit: 'د' }}
        center={{ label: 'زاد معك', text: '5.000', unit: 'د' }}
        emptyText="لا شيء مسجّل في هذا الأسبوع"
        hiddenCenterLabel="زاد أو نقص"
        {...extra}
      />,
    );
    return container;
  };

  it('«التالي» أول الرأس على اليمين بسهم arrow-next خام، و«السابق» آخره بسهم arrow-prev — لا انعكاس', () => {
    const c = steps(294.75, 136.75, {
      previous: { label: 'الأسبوع السابق', onPress: () => {} },
      next: { label: 'الأسبوع التالي', onPress: () => {} },
    });
    const header = c.querySelector('.mds-chart-balance-header')!;
    const kids = Array.from(header.children);
    // العمود الأول (يمين RTL) زر «التالي» والأخير «السابق» — والوسط
    // تسمية العنوان (بلا onReturn).
    expect((kids[0] as HTMLElement).getAttribute('aria-label')).toBe('الأسبوع التالي');
    expect((kids[2] as HTMLElement).getAttribute('aria-label')).toBe('الأسبوع السابق');
    expect((kids[1] as HTMLElement).className).toContain('mds-chart-balance-heading');
    const svgs = Array.from(header.querySelectorAll('.mds-chart-balance-step svg'));
    expect(svgs).toHaveLength(2);
    for (const svg of svgs) expect(svg.classList.contains('mds-icon-flip')).toBe(false);
    // العنوان h2 حقيقي بلا onReturn، والتاريخ تحته معزول
    expect(kids[1]!.querySelector('h2')?.textContent).toBe('هذا الأسبوع');
    expect(kids[1]!.querySelector('.mds-chart-balance-caption')?.textContent).toContain('22 إلى 28/11');
  });

  it('onReturn: الوسط كله زر — «ارجع» بعد التاريخ والقارئ يسمع العنوان معها (W02)', () => {
    const onReturn = vi.fn();
    const c = steps(180, 262.5, {
      previous: { label: 'الأسبوع السابق', onPress: () => {} },
      next: { label: 'الأسبوع التالي', onPress: () => {} },
      onReturn: { label: 'ارجع', srLabel: 'ارجع لهذا الأسبوع', onPress: onReturn },
    }, 'الأسبوع الماضي', '15 إلى 21/11');
    const middle = c.querySelector('.mds-chart-balance-heading') as HTMLButtonElement;
    expect(middle.tagName).toBe('BUTTON');
    expect(middle.getAttribute('aria-label')).toBe('الأسبوع الماضي، ارجع لهذا الأسبوع');
    const cap = middle.querySelector('.mds-chart-balance-caption')!;
    expect(cap.textContent).toContain('15 إلى 21/11');
    expect(cap.querySelector('.mds-chart-balance-return')?.textContent).toBe('ارجع');
    fireEvent.click(middle);
    expect(onReturn).toHaveBeenCalledTimes(1);
  });

  it('لا أسبوع بعده: الزر يبهت ولا يختفي (disabled يقيم مكانه)', () => {
    const c = steps(294.75, 136.75, {
      previous: { label: 'الأسبوع السابق', onPress: () => {} },
      next: { label: 'الأسبوع التالي', onPress: () => {}, disabled: true },
    });
    const next = c.querySelector('.mds-chart-balance-step') as HTMLButtonElement;
    expect(next.getAttribute('aria-label')).toBe('الأسبوع التالي');
    expect(next.hasAttribute('disabled')).toBe(true);
  });
});
