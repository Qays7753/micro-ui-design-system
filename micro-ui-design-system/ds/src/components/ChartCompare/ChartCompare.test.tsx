import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ar } from '../../i18n/ar';
import { ChartCompare } from './ChartCompare';

const WEEK = [
  { label: 'أحد', value: 120, previous: 90 },
  { label: 'اثنين', value: 200, previous: 180 },
  { label: 'ثلاثاء', value: 90, previous: 110 },
  { label: 'أربعاء', value: 310, previous: 260 },
  { label: 'خميس', value: 260, previous: 240 },
  { label: 'جمعة', value: 180, previous: 160 },
  { label: 'سبت', value: 240, previous: 210 },
];

describe('ChartCompare (BATCH2-SPECS §8.7)', () => {
  it('renders the legend first, then a pair per slot', () => {
    const { container } = render(<ChartCompare items={WEEK} />);
    expect(screen.getByText(ar['chart.thisWeek'].text)).not.toBeNull();
    expect(screen.getByText(ar['chart.lastWeek'].text)).not.toBeNull();
    expect(container.querySelectorAll('.mds-chart-compare-slot').length).toBe(7);
    expect(container.querySelectorAll('.mds-chart-compare-bar--current').length).toBe(7);
    expect(container.querySelectorAll('.mds-chart-compare-bar--previous').length).toBe(7);
  });

  it('ق1: both periods carry the same slot count (each item IS a pair)', () => {
    const { container } = render(<ChartCompare items={WEEK} />);
    const pairs = container.querySelectorAll('.mds-chart-compare-pair');
    pairs.forEach((pair) => {
      expect(pair.querySelectorAll('.mds-chart-compare-bar').length).toBe(2);
    });
  });

  it('the latest slot current bar carries chart-highlight', () => {
    const { container } = render(<ChartCompare items={WEEK} />);
    const currents = container.querySelectorAll('.mds-chart-compare-bar--current');
    expect(currents[6].className).toContain('mds-chart-compare-bar--latest');
    expect(currents[0].className).not.toContain('mds-chart-compare-bar--latest');
  });

  it('the scrub: the drag highlights the slot pair with the badge (23.13)', () => {
    const { container } = render(<ChartCompare items={WEEK} />);
    const plot = container.querySelector('.mds-chart-compare-plot') as HTMLElement;
    plot.getBoundingClientRect = () => ({ left: 0, width: 288 }) as DOMRect;
    fireEvent.pointerDown(plot, { clientX: 150, pointerId: 1 });
    expect(container.querySelector('.mds-chart-compare-bar--scrub')).not.toBeNull();
    expect(container.querySelector('.mds-chart-compare-badge')).not.toBeNull();
    fireEvent.pointerUp(plot, { pointerId: 1 });
    expect(container.querySelector('.mds-chart-compare-bar--scrub')).toBeNull();
    expect(container.querySelector('.mds-chart-compare-badge')).toBeNull();
  });
});
