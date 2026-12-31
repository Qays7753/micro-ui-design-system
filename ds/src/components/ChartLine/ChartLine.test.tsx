import { fireEvent, render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ChartLine } from './ChartLine';

const YEAR = Array.from({ length: 12 }, (_, i) => ({
  label: `${11 - i}/2025`,
  value: 900 + i * 120 + (i % 3) * 40,
}));

describe('ChartLine (BATCH2-SPECS §8.4)', () => {
  it('ق1: fewer than 12 points never renders (the app draws bars)', () => {
    const { container } = render(
      <ChartLine items={Array.from({ length: 11 }, (_, i) => ({ label: String(i), value: i }))} />,
    );
    expect(container.querySelector('.mds-chart-line')).toBeNull();
  });

  it('renders the line, the area, and the endpoint dot for 12 points', () => {
    const { container } = render(<ChartLine items={YEAR} />);
    expect(container.querySelector('.mds-chart-line-stroke')).not.toBeNull();
    expect(container.querySelector('.mds-chart-line-area')).not.toBeNull();
    expect(container.querySelector('.mds-chart-line-dot')).not.toBeNull();
  });

  it('four x labels at most, from the latest (§8.4)', () => {
    const { container } = render(<ChartLine items={YEAR} />);
    expect(container.querySelectorAll('.mds-chart-line-label').length).toBeLessThanOrEqual(4);
  });

  it('the scrub: a drag shows the point value badge; the release restores (23.13)', () => {
    const { container } = render(<ChartLine items={YEAR} />);
    const plot = container.querySelector('.mds-chart-line-plot') as HTMLElement;
    plot.getBoundingClientRect = () => ({ left: 0, width: 320 }) as DOMRect;
    fireEvent.pointerDown(plot, { clientX: 80, pointerId: 1 });
    expect(container.querySelector('.mds-chart-line-scrub-dot')).not.toBeNull();
    expect(container.querySelector('.mds-chart-line-badge')).not.toBeNull();
    fireEvent.pointerUp(plot, { pointerId: 1 });
    expect(container.querySelector('.mds-chart-line-scrub-dot')).toBeNull();
    expect(container.querySelector('.mds-chart-line-badge')).toBeNull();
  });

  it('hidden: the badge hides, the line stays (§8.0 المخفية)', () => {
    const { container } = render(<ChartLine items={YEAR} hidden />);
    const plot = container.querySelector('.mds-chart-line-plot') as HTMLElement;
    plot.getBoundingClientRect = () => ({ left: 0, width: 320 }) as DOMRect;
    fireEvent.pointerDown(plot, { clientX: 100, pointerId: 1 });
    expect(container.querySelector('.mds-chart-line-badge')).toBeNull();
    expect(container.querySelector('.mds-chart-line-stroke')).not.toBeNull();
  });
});
