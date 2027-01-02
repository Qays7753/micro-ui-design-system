import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ar } from '../../i18n/ar';
import { MetricSmall } from './MetricSmall';
import { MetricSmallStates } from './MetricSmall.states';

const LABEL = ar['nav.finance'].text;

describe('MetricSmall (BRIEF 9.3: Metric anatomy at number-lg)', () => {
  it('renders the Metric anatomy with the small value class', () => {
    const { container } = render(<MetricSmall label={LABEL} value="1,245" />);
    expect(container.querySelector('.mds-metric-small')).not.toBeNull();
    expect(container.querySelector('.mds-metric-label')?.textContent).toBe(LABEL);
    expect(container.querySelector('.mds-metric-value-whole')?.textContent).toBe('1,245');
    expect(MetricSmallStates).toContain('default');
  });

  it('renders «—» in the small value typography when missing (owner decision)', () => {
    const { container } = render(<MetricSmall label={LABEL} />);
    expect(container.querySelector('.mds-metric-value')?.textContent).toContain('—');
    expect(MetricSmallStates).toContain('missing');
  });

  it('shows the small skeleton when loading (9.3)', () => {
    const { container } = render(<MetricSmall label={LABEL} loading />);
    expect(container.querySelector('.mds-metric-skeleton')).not.toBeNull();
    expect(MetricSmallStates).toContain('loading');
  });
});

describe('MICRO-ADMIN: press, compare, failure', () => {
  const week = { label: 'آخر 7 أيام', previousLabel: 'السبعة قبلها' };
  const change = (c: HTMLElement) => c.querySelector('.mds-metric-small-change');
  it('without the new props the markup is Metric alone', () => {
    const { container } = render(<MetricSmall label={LABEL} value="6" />);
    expect((container.firstElementChild as HTMLElement).className).toBe('mds-metric mds-metric-small');
    expect(container.querySelector('button')).toBeNull();
  });
  it('is one button that says its name and number; the source link steps aside', () => {
    const onPress = vi.fn();
    render(<MetricSmall label="مسجلون" value="6" debt="من 6" onPress={onPress} />);
    const button = screen.getByRole('button', { name: /مسجلون.*6/ });
    fireEvent.click(button, { detail: 0 });
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(screen.queryByText('من 6')).toBeNull();
  });
  it('disabled never opens', () => {
    const onPress = vi.fn();
    render(<MetricSmall label="مسجلون" value="0" disabled onPress={onPress} />);
    fireEvent.click(screen.getByRole('button'), { detail: 0 });
    expect(onPress).not.toHaveBeenCalled();
  });
  it('says the change in words, on one scale', () => {
    const { container } = render(<MetricSmall label="م" value="6" compare={{ ...week, value: 30, previous: 40, better: 'more' }} />);
    expect(change(container)!.textContent).toBe('أقل بـ10');
    expect(change(container)!.className).toContain('--bad');
    const bars = [...container.querySelectorAll<HTMLElement>('.mds-metric-small-bar')].map((b) => b.style.inlineSize || b.getAttribute('style'));
    expect(String(bars[0])).toContain('75%');
    expect(String(bars[1])).toContain('100%');
  });
  it('colours only what the app calls good or bad', () => {
    const { container, rerender } = render(<MetricSmall label="م" compare={{ ...week, value: 9, previous: 5 }} />);
    expect(change(container)!.className).toContain('--neutral');
    rerender(<MetricSmall label="م" compare={{ ...week, value: 9, previous: 5, better: 'less' }} />);
    expect(change(container)!.className).toContain('--bad');
  });
  it('an unknown period is «—» and no comparison; a known zero is a zero', () => {
    const { container, rerender } = render(<MetricSmall label="م" value="1" compare={{ ...week, value: 9, previous: null }} />);
    expect(change(container)!.textContent).toBe('لا مقارنة بعد');
    expect(container.textContent).toContain('—');
    rerender(<MetricSmall label="م" value="0" compare={{ ...week, value: 0, previous: 0 }} />);
    expect(change(container)!.textContent).toBe('لا تغيّر');
  });
  it('money keeps its fils in the difference', () => {
    const { container } = render(<MetricSmall label="م" compare={{ ...week, value: '8420.500', previous: '7965.250', variant: 'money' }} />);
    expect(change(container)!.textContent).toContain('455');
    expect(change(container)!.textContent).toContain('.250');
  });
  it('a failed number hides its old value and retries', () => {
    const onRetry = vi.fn();
    const onPress = vi.fn();
    const { container } = render(<MetricSmall label="م" value="6" onPress={onPress} onRetry={onRetry} />);
    expect(container.querySelector('.mds-metric-value')!.textContent).toContain('—');
    fireEvent.click(screen.getByRole('button'), { detail: 0 });
    expect(onRetry).toHaveBeenCalledTimes(1);
    expect(onPress).not.toHaveBeenCalled();
  });
});
