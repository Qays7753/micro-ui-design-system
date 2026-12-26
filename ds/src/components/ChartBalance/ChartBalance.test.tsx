import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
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
