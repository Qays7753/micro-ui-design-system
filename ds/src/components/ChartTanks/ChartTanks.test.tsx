import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ChartTanks } from './ChartTanks';

const items = (v: Array<number | null>) =>
  v.map((value, i) => ({ id: `${i}`, name: 'سدّدت', value, text: `${value}%`, detail: '345 من 505 د' }));

describe('ChartTanks', () => {
  it('الناقص «—»، وفوق المئة يقف عند المئة', () => {
    const { container } = render(<ChartTanks title="ت" items={items([null, 135, 0, -3])} />);
    expect(container.querySelectorAll('.mds-chart-tanks-liquid')).toHaveLength(1);
    const cells = [...container.querySelectorAll<HTMLElement>('li')];
    expect(cells[0]?.textContent).toContain('—');
    expect(cells[1]?.style.getPropertyValue('--mds-chart-tanks-level')).toBe('100%');
  });
  it('مخفي: لا مستوى ولا رقم، ولو ضُغط', () => {
    const { container } = render(<ChartTanks title="ت" items={items([80, 65])} hidden />);
    fireEvent.click(screen.getAllByRole('button')[0]!);
    expect(container.querySelector('.mds-chart-tanks-liquid')).toBeNull();
    expect(container.textContent).toContain('•••• من •••• د');
    expect(container.textContent).not.toMatch(/\d/);
  });
});
