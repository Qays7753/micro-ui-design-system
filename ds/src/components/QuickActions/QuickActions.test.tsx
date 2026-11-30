/**
 * QuickActions tests — MANAGE-COMPONENTS-SPECS §2.1 item 9.
 */
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { QuickActions } from './QuickActions';
import type { QuickActionItem } from './QuickActions.types';

const ITEMS: QuickActionItem[] = [
  { value: 'sale', label: 'بيع', fullLabel: 'بيع أو طلب', icon: <b data-testid="i1" /> },
  { value: 'collect', label: 'تحصيل وسداد', fullLabel: 'تحصيل وسداد', icon: <b data-testid="i2" /> },
  { value: 'expense', label: 'مصروف', fullLabel: 'مصروف أو شراء' },
  { value: 'owner', label: 'إيداع وسحب', fullLabel: 'إيداع وسحب', disabled: true },
];

afterEach(cleanup);

describe('QuickActions', () => {
  it('row: the DOM order equals the items order and the toolbar is named', () => {
    render(<QuickActions items={ITEMS} onPress={() => {}} />);
    const toolbar = screen.getByRole('toolbar');
    expect(toolbar.getAttribute('aria-label')).toBe('عمليات سريعة');
    const chips = toolbar.querySelectorAll('.mds-quick-actions-chip');
    expect(chips.length).toBe(4);
    expect(chips[0].getAttribute('aria-label')).toBe('بيع أو طلب'); // ق4
  });

  it('ق3: the chip class carries the 48 touch floor (ds-measure verifies the computed box in a real browser)', () => {
    render(<QuickActions items={ITEMS.slice(0, 1)} />);
    const chip = screen.getByRole('button', { name: 'بيع أو طلب' });
    expect(chip.className).toContain('mds-quick-actions-chip');
  });

  it('row press reports the value; a disabled chip presses nothing', () => {
    const onPress = vi.fn();
    render(<QuickActions items={ITEMS} onPress={onPress} />);
    // The activation rides the native click (one path for touch, Space
    // and Enter); usePress paints the pressed state without firing.
    fireEvent.click(screen.getByRole('button', { name: 'بيع أو طلب' }));
    expect(onPress).toHaveBeenCalledWith('sale');
    onPress.mockClear();
    fireEvent.click(screen.getByRole('button', { name: 'إيداع وسحب' }));
    expect(onPress).not.toHaveBeenCalled();
    // Keyboard: Space/Enter dispatch a click on a focused button — the
    // same single path.
    fireEvent.keyDown(screen.getByRole('button', { name: 'بيع أو طلب' }), { key: ' ' });
    fireEvent.click(screen.getByRole('button', { name: 'بيع أو طلب' }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('empty items render nothing at all (§2.1 item 4)', () => {
    const { container } = render(<QuickActions items={[]} />);
    expect(container.firstElementChild).toBeNull();
  });

  it('list: a named list of row buttons carrying the full labels', () => {
    render(<QuickActions items={ITEMS} layout="list" onPress={() => {}} />);
    // the list rows fire through usePress too
    const list = screen.getByRole('list');
    expect(list.getAttribute('aria-label')).toBe('عمليات سريعة');
    expect(list.querySelectorAll('[role="listitem"]').length).toBe(4);
    expect(screen.getByRole('button', { name: 'مصروف أو شراء' })).toBeTruthy();
  });

  it('no position fixed or sticky anywhere in the component (ق2)', () => {
    const { container } = render(<QuickActions items={ITEMS} />);
    for (const el of container.querySelectorAll<HTMLElement>('*')) {
      const st = getComputedStyle(el);
      expect(st.position === 'fixed' || st.position === 'sticky').toBe(false);
    }
  });
});
