import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { FilterBar, FilterRow } from './index';

const quick = [
  { id: 'a', label: 'من عمّان', selected: true, onPress: vi.fn() },
  { id: 'b', label: 'بكب', selected: false, onPress: vi.fn() },
];

describe('SearchFilters (MICRO-R7)', () => {
  it('العدد يظهر فوق الصفر فقط، والمختار aria-pressed', () => {
    const open = vi.fn();
    const { container, rerender } = render(<FilterBar label="حدّد بحثك" count={0} onOpen={open} quick={quick} quickLabel="بحث سريع" />);
    expect(container.querySelector('.mds-filter-bar-count')).toBeNull();
    rerender(<FilterBar label="حدّد بحثك" count={2} onOpen={open} quick={quick} quickLabel="بحث سريع" />);
    expect(container.querySelector('.mds-filter-bar-count')?.textContent).toBe('2');
    expect(screen.getByRole('button', { name: 'من عمّان' }).getAttribute('aria-pressed')).toBe('true');
    fireEvent.click(screen.getByRole('button', { name: 'بكب' }));
    expect(quick[1].onPress).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole('button', { name: /حدّد بحثك/ }));
    expect(open).toHaveBeenCalledTimes(1);
  });

  it('زر المحفوظين يظهر حين يُمرر وحده', () => {
    const { rerender } = render(<FilterBar label="حدّد بحثك" count={0} onOpen={() => {}} quick={[]} quickLabel="بحث سريع" />);
    expect(screen.queryByRole('button', { name: 'المحفوظون' })).toBeNull();
    rerender(<FilterBar label="حدّد بحثك" count={0} onOpen={() => {}} saved={{ label: 'المحفوظون', selected: true, onPress: () => {} }} quick={[]} quickLabel="بحث سريع" />);
    expect(screen.getByRole('button', { name: 'المحفوظون' }).getAttribute('aria-pressed')).toBe('true');
  });

  it('صف الاختيار يقول الاسم والقيمة', () => {
    const press = vi.fn();
    render(<FilterRow label="من أين؟" value="عمّان" chosen onPress={press} />);
    fireEvent.click(screen.getByRole('button', { name: /من أين؟\s*عمّان/ }));
    expect(press).toHaveBeenCalledTimes(1);
  });
});
