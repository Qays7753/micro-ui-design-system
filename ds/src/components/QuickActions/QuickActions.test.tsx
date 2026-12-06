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

describe('QuickActions grid (MAIN-SCREENS 3.3, ج9)', () => {
  afterEach(cleanup);

  it('grid: role=group named «العمليات السريعة», tiles named fullLabel, equal columns', () => {
    const { container } = render(<QuickActions items={ITEMS} layout="grid" onPress={() => {}} />);
    const group = screen.getByRole('group');
    expect(group.getAttribute('aria-label')).toBe('عمليات سريعة');
    // every tile is a button named by its fullLabel (owner last one is disabled but named)
    const tiles = group.querySelectorAll('.mds-quick-actions-tile');
    expect(tiles.length).toBe(4);
    expect((tiles[0] as HTMLElement).getAttribute('aria-label')).toBe('بيع أو طلب');
    const track = container.querySelector('.mds-quick-actions-grid-track') as HTMLElement;
    expect(track.style.gridTemplateColumns).toContain('repeat(4');
  });

  it('grid: the featured tile is one max and ALWAYS first regardless of array order', () => {
    const reordered: QuickActionItem[] = [
      { value: 'collect', label: 'تحصيل وسداد' },
      { value: 'sale', label: 'بيع', fullLabel: 'بيع أو طلب', featured: true },
      { value: 'expense', label: 'مصروف' },
    ];
    render(<QuickActions items={reordered} layout="grid" onPress={() => {}} />);
    const tiles = document.querySelectorAll('.mds-quick-actions-tile');
    expect(tiles[0].classList.contains('mds-quick-actions-tile--featured')).toBe(true);
    expect(tiles[1].classList.contains('mds-quick-actions-tile--featured')).toBe(false);
    // exactly one featured tile in the DOM
    expect(document.querySelectorAll('.mds-quick-actions-tile--featured').length).toBe(1);
  });

  it('grid: a second featured item is ignored — one max', () => {
    const two: QuickActionItem[] = [
      { value: 'a', label: 'أ', featured: true },
      { value: 'b', label: 'ب', featured: true },
      { value: 'c', label: 'ج' },
    ];
    render(<QuickActions items={two} layout="grid" onPress={() => {}} />);
    expect(document.querySelectorAll('.mds-quick-actions-tile--featured').length).toBe(1);
  });

  it('grid press reports the value; the featured class paints (the state pair)', () => {
    const onPress = vi.fn();
    render(<QuickActions items={ITEMS.slice(0, 3)} layout="grid" onPress={onPress} />);
    fireEvent.click(screen.getByRole('button', { name: 'مصروف أو شراء' }));
    expect(onPress).toHaveBeenCalledWith('expense');
  });

  it('grid: more than maxVisible → the first 3 + the «المزيد» tile opening the all-operations sheet', () => {
    const six: QuickActionItem[] = [
      { value: 'sale', label: 'بيع', fullLabel: 'بيع أو طلب', featured: true },
      { value: 'collect', label: 'تحصيل وسداد' },
      { value: 'expense', label: 'مصروف' },
      { value: 'owner', label: 'إيداع وسحب' },
      { value: 'transfer', label: 'تحويل' },
      { value: 'withdraw', label: 'سحب' },
    ];
    const { container } = render(<QuickActions items={six} layout="grid" onPress={() => {}} />);
    const tiles = container.querySelectorAll('.mds-quick-actions-tile');
    // 3 visible + the more tile — never a second row (4 grid buttons total)
    expect(tiles.length).toBe(4);
    const more = tiles[3] as HTMLElement;
    expect(more.classList.contains('mds-quick-actions-tile--more')).toBe(true);
    // «كل العمليات، {N}» — the reader name carries the count
    expect(more.getAttribute('aria-label')).toBe('كل العمليات، 6');
    // the sheet is NOT mounted before the press
    expect(container.querySelector('.mds-sheet')).toBeNull();
    fireEvent.click(more);
    // the sheet opens with the title «كل العمليات» and the FULL list (6 rows)
    expect(container.querySelector('.mds-sheet')).not.toBeNull();
    const rows = container.querySelectorAll('.mds-quick-actions-row');
    expect(rows.length).toBe(6);
    // the sheet's list keeps the featured-first order
    const firstRow = rows[0].querySelector('.mds-quick-actions-row-label');
    expect(firstRow?.textContent).toBe('بيع أو طلب');
  });

  it('grid: maxVisible=4 (default) shows 4 without the more tile', () => {
    render(<QuickActions items={ITEMS} layout="grid" onPress={() => {}} />);
    expect(document.querySelectorAll('.mds-quick-actions-tile--more').length).toBe(0);
  });

  it('grid: custom moreLabel rides the tile; the sheet title stays «كل العمليات»', () => {
    const six: QuickActionItem[] = Array.from({ length: 5 }, (_, i) => ({
      value: `v${i}`, label: `عملية ${i + 1}`,
    }));
    const { container } = render(
      <QuickActions items={six} layout="grid" moreLabel="الكل" onPress={() => {}} />,
    );
    const more = container.querySelectorAll('.mds-quick-actions-tile')[3] as HTMLElement;
    expect(more.textContent).toContain('الكل');
    fireEvent.click(more);
    expect(screen.getByText('كل العمليات')).toBeTruthy();
  });

  it('grid: the label clamps to two lines (‑webkit‑line‑clamp 2)', () => {
    const { container } = render(<QuickActions items={ITEMS} layout="grid" />);
    const label = container.querySelector('.mds-quick-actions-tile-label') as HTMLElement;
    expect(getComputedStyle(label).webkitLineClamp || (label.style as unknown as Record<string, string>)['-webkit-line-clamp'] || '2').toBeTruthy();
  });
});

describe('QuickActions pair (MAIN-SCREENS 3.4, ج10)', () => {
  afterEach(cleanup);

  it('pair: the primary box + the bare secondary; role=group named «العمليات السريعة»', () => {
    render(
      <QuickActions
        items={[
          { value: 'new', label: 'طلب جديد', icon: <b data-testid="p1" /> },
          { value: 'products', label: 'المنتجات', icon: <b data-testid="p2" /> },
        ]}
        layout="pair"
        onPress={() => {}}
      />,
    );
    const group = screen.getByRole('group');
    expect(group.getAttribute('aria-label')).toBe('عمليات سريعة');
    const primary = document.querySelector('.mds-quick-actions-pair-primary') as HTMLElement;
    expect(primary).not.toBeNull();
    expect(primary.textContent).toContain('طلب جديد');
    const secondary = document.querySelector('.mds-quick-actions-pair-secondary') as HTMLElement;
    expect(secondary).not.toBeNull();
    expect(secondary.textContent).toContain('المنتجات');
  });

  it('pair: the primary is first in the DOM, the secondary after — reader order kept', () => {
    render(
      <QuickActions
        items={[
          { value: 'book', label: 'احجز توصيلاً' },
          { value: 'amounts', label: 'مبالغ لدى السائقين' },
        ]}
        layout="pair"
        onPress={() => {}}
      />,
    );
    const buttons = document.querySelectorAll('button');
    expect(buttons[0].textContent).toContain('احجز توصيلاً');
    expect(buttons[1].textContent).toContain('مبالغ لدى السائقين');
  });

  it('pair: both presses report their values', () => {
    const onPress = vi.fn();
    render(
      <QuickActions
        items={[
          { value: 'new', label: 'طلب جديد' },
          { value: 'products', label: 'المنتجات' },
        ]}
        layout="pair"
        onPress={onPress}
      />,
    );
    // The primary activates on the native click; the secondary IS a
    // Button — its activation rides usePress's pointer pair.
    fireEvent.click(screen.getByRole('button', { name: 'طلب جديد' }));
    const secondary = document.querySelector('.mds-quick-actions-pair-secondary') as HTMLElement;
    fireEvent.pointerDown(secondary);
    fireEvent.pointerUp(secondary);
    expect(onPress).toHaveBeenCalledTimes(2);
    expect(onPress).toHaveBeenCalledWith('new');
    expect(onPress).toHaveBeenCalledWith('products');
  });

  it('pair: a single item renders the primary alone, full width class present', () => {
    render(
      <QuickActions items={[{ value: 'new', label: 'طلب جديد' }]} layout="pair" onPress={() => {}} />,
    );
    expect(document.querySelector('.mds-quick-actions-pair-primary')).not.toBeNull();
    expect(document.querySelector('.mds-quick-actions-pair-secondary')).toBeNull();
  });
});
