import { readFileSync } from 'node:fs';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ar } from '../../i18n/ar';
import { ChartBars } from './ChartBars';

const DAYS = [
  { label: '23/11', value: 120 },
  { label: '24/11', value: 200 },
  { label: '25/11', value: 90 },
  { label: '26/11', value: 310 },
  { label: '27/11', value: 260 },
  { label: '28/11', value: 180 },
  { label: '29/11', value: 240 },
];

describe('ChartBars (BATCH2-SPECS §8.1/8.2 + MANAGE 3.12)', () => {
  it('renders one bar per item with the axis labels (§8.1)', () => {
    const { container } = render(<ChartBars items={DAYS} />);
    expect(container.querySelectorAll('.mds-chart-bars-bar').length).toBe(7);
    expect(screen.getByText('26/11')).not.toBeNull();
  });

  it('the latest bar carries chart-highlight (§8.1 colors)', () => {
    const { container } = render(<ChartBars items={DAYS} />);
    const bars = container.querySelectorAll('.mds-chart-bars-bar');
    expect(bars[6].className).toContain('mds-chart-bars-bar--latest');
    expect(bars[0].className).not.toContain('mds-chart-bars-bar--latest');
  });

  it('the app designates the latest point (Part 3, the owner\'s phone review): a week chart marks TODAY even mid-array; an out-of-range designation falls back to the last item', () => {
    // TODAY = Friday (index 5) inside the seven-day week: the terracotta
    // must sit on ITS name, never blindly on the week's final slot.
    const { container } = render(<ChartBars items={DAYS} latest={5} />);
    const bars = container.querySelectorAll('.mds-chart-bars-bar');
    expect(bars[5].className).toContain('mds-chart-bars-bar--latest');
    expect(bars[6].className).not.toContain('mds-chart-bars-bar--latest');
    // a malformed designation never crashes the chart: the closed series'
    // own last item stays the latest.
    const fb = render(<ChartBars items={DAYS} latest={99} />);
    const fbBars = fb.container.querySelectorAll('.mds-chart-bars-bar');
    expect(fbBars[6].className).toContain('mds-chart-bars-bar--latest');
  });

  it('§8.2: negatives draw BELOW the zero line in problem color with «−»', () => {
    const { container } = render(
      <ChartBars
        items={[
          { label: 'أسبوع 1', value: 40 },
          { label: 'أسبوع 2', value: 85 },
          { label: 'أسبوع 3', value: -35 },
          { label: 'أسبوع 4', value: 60 },
        ]}
      />,
    );
    expect(container.querySelector('.mds-chart-bars-zero')).not.toBeNull();
    const bars = container.querySelectorAll('.mds-chart-bars-bar');
    expect(bars[2].className).toContain('mds-chart-bars-bar--negative');
    expect(screen.getByText('−35')).not.toBeNull();
    expect(bars[3].className).toContain('mds-chart-bars-bar--latest-negative');
  });

  it('q1 of 8.2: no brand-signal color with negative data', () => {
    const { container } = render(
      <ChartBars items={[{ label: 'أ', value: 5 }, { label: 'ب', value: -3 }]} />,
    );
    expect(container.querySelector('.mds-chart-bars-bar--negative')).not.toBeNull();
    // the stylesheet maps the negative bar to the problem color — never
    // brand-signal (the negative-block check)
    const css = readFileSync('src/components/ChartBars/ChartBars.css', 'utf-8');
    const negativeBlock = css.slice(css.indexOf('.mds-chart-bars-bar--negative'));
    expect(negativeBlock).toContain('status-problem-fg');
    expect(negativeBlock).not.toContain('brand-signal');
  });

  it('MANAGE 3.12 q1: the incomplete bar renders with the outline class', () => {
    const { container } = render(
      <ChartBars
        items={[
          { label: 'أ', value: 5 },
          { label: 'ب', value: 3, incomplete: true },
        ]}
      />,
    );
    const bar = container.querySelectorAll('.mds-chart-bars-bar')[1];
    expect(bar.className).toContain('mds-chart-bars-bar--incomplete');
  });

  it('MANAGE 3.12 q2: the legend shows ONLY with an incomplete bar', () => {
    const { container, rerender } = render(<ChartBars items={DAYS} />);
    expect(container.querySelector('.mds-chart-bars-legend')).toBeNull();
    rerender(<ChartBars items={[{ label: 'أ', value: 5 }, { label: 'ب', value: 3, incomplete: true }]} />);
    expect(container.querySelector('.mds-chart-bars-legend')).not.toBeNull();
    expect(screen.getByText(ar['chart.incomplete'].text)).not.toBeNull();
  });

  it('the sr name reads the incomplete triple (3.12 item 3)', () => {
    render(<ChartBars items={[{ label: '22/11', value: 5 }, { label: 'ب', value: 3, incomplete: true }]} />);
    const img = screen.getByRole('img');
    expect(img.getAttribute('aria-label')).toContain('بيانات غير مكتملة');
  });

  it('the scrub: a drag highlights the bar and its value badge (23.13)', () => {
    const { container } = render(<ChartBars items={DAYS} />);
    const plot = container.querySelector('.mds-chart-bars-plot') as HTMLElement;
    const rect = { left: 0, width: 288 } as DOMRect;
    plot.getBoundingClientRect = () => rect;
    fireEvent.pointerDown(plot, { clientX: 200, pointerId: 1 });
    expect(container.querySelector('.mds-chart-bars-bar--scrub')).not.toBeNull();
    expect(container.querySelector('.mds-chart-bars-badge')).not.toBeNull();
    fireEvent.pointerUp(plot, { pointerId: 1 });
    expect(container.querySelector('.mds-chart-bars-bar--scrub')).toBeNull();
    expect(container.querySelector('.mds-chart-bars-badge')).toBeNull();
  });

  it('hidden: the badge and the written negative value hide (§8.0 hidden)', () => {
    const { container } = render(
      <ChartBars items={[{ label: 'أ', value: 5 }, { label: 'ب', value: -3 }]} hidden />,
    );
    const plot = container.querySelector('.mds-chart-bars-plot') as HTMLElement;
    plot.getBoundingClientRect = () => ({ left: 0, width: 100 }) as DOMRect;
    fireEvent.pointerDown(plot, { clientX: 50, pointerId: 1 });
    expect(container.querySelector('.mds-chart-bars-badge')).toBeNull();
    expect(container.querySelector('.mds-chart-bars-negative-value')).toBeNull();
  });
});
