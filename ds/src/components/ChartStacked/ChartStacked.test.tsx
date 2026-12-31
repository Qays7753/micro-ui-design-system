import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ChartStacked } from './ChartStacked';

const MONTH_OUT = [
  { label: 'مواد', value: 180, percent: 60 },
  { label: 'توصيل', value: 75, percent: 25 },
  { label: 'غير ذلك', value: 45, percent: 15 },
];

describe('ChartStacked (BATCH2-SPECS §8.5)', () => {
  it('renders one bar with the parts and the legend rows', () => {
    const { container } = render(<ChartStacked items={MONTH_OUT} />);
    expect(container.querySelectorAll('.mds-chart-stacked-part').length).toBe(3);
    expect(container.querySelectorAll('.mds-chart-stacked-row').length).toBe(3);
    expect(screen.getByText('مواد')).not.toBeNull();
  });

  it('ق1: four parts at most — a fifth never renders', () => {
    const { container } = render(
      <ChartStacked
        items={[
          ...MONTH_OUT,
          { label: 'رابع', value: 20, percent: 5 },
          { label: 'خامس', value: 10, percent: 3 },
        ]}
      />,
    );
    expect(container.querySelectorAll('.mds-chart-stacked-part').length).toBe(4);
  });

  it('ق2: the legend percents sum to 100 (±1)', () => {
    render(<ChartStacked items={MONTH_OUT} />);
    const sum = MONTH_OUT.reduce((s, d) => s + d.percent, 0);
    expect(Math.abs(sum - 100)).toBeLessThanOrEqual(1);
  });

  it('the parts carry the rank colors (the first is brand-anchor)', () => {
    const { container } = render(<ChartStacked items={MONTH_OUT} />);
    const first = container.querySelector('.mds-chart-stacked-part--1');
    expect(first).not.toBeNull();
    expect(container.querySelector('.mds-chart-stacked-part--4')).toBeNull();
  });

  it('hidden: the legend values hide; the bar stays (§8.0 المخفية)', () => {
    const { container } = render(<ChartStacked items={MONTH_OUT} hidden />);
    expect(container.querySelector('.mds-chart-stacked-value')).toBeNull();
    expect(container.querySelectorAll('.mds-chart-stacked-part').length).toBe(3);
  });
});

describe('ChartStacked — the title is never clamped (ROUND-FIX B5, R4/2)', () => {
  it('`label` renders the answer as the head line ABOVE the chart, before the img in the document', () => {
    // The review's picture (lib-review/4 §2): the answer title was cut
    // after two lines on the 200% font («…أعـ…»). The chart now owns its
    // title (lib/chart-kit ChartTitle): one block, no clamp.
    const { container } = render(<ChartStacked label="خارج الشهر: المواد 60% والتوصيل 25%" items={MONTH_OUT} />);
    expect(container.querySelector('.mds-chart-title')?.textContent).toBe('خارج الشهر: المواد 60% والتوصيل 25%');
    expect(container.firstElementChild?.classList.contains('mds-chart-title')).toBe(true);
    expect(container.querySelector('[role="img"]')?.getAttribute('aria-label')?.startsWith('خارج الشهر: المواد 60% والتوصيل 25%. ')).toBe(true);
  });
});
