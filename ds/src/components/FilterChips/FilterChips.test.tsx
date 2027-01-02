import { render, screen, fireEvent } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import { ar } from '../../i18n/ar';
import { FilterChips } from './FilterChips';
import { FilterChipsStates } from './FilterChips.states';
import type { FilterCell } from './FilterChips.types';

// Labels come from the dictionary (no Arabic literals here — ds-copy).
const IN = ar['movement.in'].text;
const OUT = ar['movement.out'].text;
const TRANSFER = ar['movement.transfer'].text;
const ALL = ar['button.all'].text;
const GROUP = ar['title.today'].text;

function threeChips() {
  return [
    { value: 'in', label: IN },
    { value: 'out', label: OUT },
    { value: 'transfer', label: TRANSFER },
  ];
}

describe('FilterChips (BRIEF 9.1, 23.16, 23.2)', () => {
  it('renders a labelled group of chip buttons (29.1)', () => {
    render(<FilterChips leading={threeChips()} value={[]} onChange={() => {}} label={GROUP} />);
    expect(screen.getByRole('group', { name: GROUP })).not.toBeNull();
    expect(screen.getAllByRole('button')).toHaveLength(3);
    expect(FilterChipsStates).toContain('default');
  });

  it('marks the selected chips with aria-pressed and the check icon (9.1, 23.2)', () => {
    const { container } = render(
      <FilterChips leading={threeChips()} value={['in']} onChange={() => {}} label={GROUP} />,
    );
    const inChip = screen.getByRole('button', { name: IN });
    expect(inChip.getAttribute('aria-pressed')).toBe('true');
    expect(inChip.className).toContain('mds-filter-chip--selected');
    expect(container.querySelector('.mds-filter-chip-check')).not.toBeNull();
    expect(screen.getByRole('button', { name: OUT }).getAttribute('aria-pressed')).toBe('false');
  });

  it('toggles a chip into and out of the selection through onChange (23.18)', () => {
    const onChange = vi.fn();
    const { rerender } = render(
      <FilterChips leading={threeChips()} value={[]} onChange={onChange} label={GROUP} />,
    );
    // usePress listens to pointer events, not click (BRIEF 23.2 press model).
    fireEvent.pointerDown(screen.getByRole('button', { name: IN }));
    fireEvent.pointerUp(screen.getByRole('button', { name: IN }));
    expect(onChange).toHaveBeenCalledWith(['in']);

    rerender(
      <FilterChips leading={threeChips()} value={['in']} onChange={onChange} label={GROUP} />,
    );
    fireEvent.pointerDown(screen.getByRole('button', { name: IN }));
    fireEvent.pointerUp(screen.getByRole('button', { name: IN }));
    expect(onChange).toHaveBeenLastCalledWith([]);
  });

  it('keeps multiple chips selected at once (multi-select)', () => {
    render(
      <FilterChips leading={threeChips()} value={['in', 'transfer']} onChange={() => {}} label={GROUP} />,
    );
    expect(screen.getByRole('button', { name: IN }).getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByRole('button', { name: TRANSFER }).getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByRole('button', { name: OUT }).getAttribute('aria-pressed')).toBe('false');
  });

  it('disables the whole row and single chips (23.24(15))', () => {
    const chips = [{ value: 'in', label: IN, disabled: true }, { value: 'out', label: OUT }];
    render(<FilterChips leading={chips} value={['in']} onChange={() => {}} label={GROUP} disabled />);
    for (const chip of screen.getAllByRole('button') as HTMLButtonElement[]) {
      expect(chip.disabled).toBe(true);
    }
    expect(FilterChipsStates).toContain('disabled');
  });

  it('ignores presses on a disabled chip (23.24(15))', () => {
    const onChange = vi.fn();
    const chips = [{ value: 'in', label: IN, disabled: true }, { value: 'out', label: OUT }];
    render(<FilterChips leading={chips} value={[]} onChange={onChange} label={GROUP} />);
    fireEvent.pointerDown(screen.getByRole('button', { name: IN }));
    fireEvent.pointerUp(screen.getByRole('button', { name: IN }));
    expect(onChange).not.toHaveBeenCalled();
  });

  it('renders many chips for the horizontal scroll row (23.16)', () => {
    const chips = [
      { value: 'in', label: IN },
      { value: 'out', label: OUT },
      { value: 'transfer', label: TRANSFER },
      { value: 'all', label: ALL },
    ];
    render(<FilterChips leading={chips} value={['all']} onChange={() => {}} label={GROUP} />);
    expect(screen.getAllByRole('button')).toHaveLength(4);
    expect(FilterChipsStates).toContain('manyChips');
  });

  it('starts the row with the FIRST chip flush at the container edge, nothing before it (rule 33: first chip fully visible at scroll 0)', () => {
    const chips = [
      { value: 'in', label: IN },
      { value: 'out', label: OUT },
    ];
    const { container } = render(<FilterChips leading={chips} value={[]} onChange={() => {}} label={GROUP} />);
    const row = container.querySelector('.mds-filter-chips') as HTMLElement;
    const first = row.firstElementChild as HTMLElement;
    // no leading spacer: the first chip IS the row's first element child
    expect(first.classList.contains('mds-filter-chip')).toBe(true);
    expect(first.textContent).toBe(IN);
    // the flush start is the CSS contract: padding-inline 0 on the row
    // (FilterChips.css) — the consumer's screen margin is the only offset.
  });

  it('passes data attributes through to the scroll container (lab hooks)', () => {
    const { container } = render(
      <FilterChips
        leading={threeChips()}
        value={[]}
        onChange={() => {}}
        label={GROUP}
        data-ds-check="filter-chips"
      />,
    );
    expect(container.querySelector('[data-ds-check="filter-chips"]')).not.toBeNull();
  });
});

describe('FilterChips touch region (DIAGNOSIS-PHONE #24 — أ17)', () => {
  it('the chip box rides size.touch-min while the DRAWN pill stays size.chip on the ::after', () => {
    const css = readFileSync(join(__dirname, 'FilterChips.css'), 'utf8');
    // the box is the touch region (#24, the AskButton precedent)
    expect(css).toContain('min-height: var(--mds-size-touch-min)');
    expect(css).toContain('padding-block: calc((var(--mds-size-touch-min) - var(--mds-size-chip)) / 2)');
    // the drawn 40 pill moves to the ::after — the visual never grows
    expect(css).toContain('.mds-filter-chip::after');
    // the closure round's repair: the inset is INSIDE the touch box (the
    // negative sign had pushed the pill out to 56 — clipped to the row's
    // full 48, so the pills rendered 48-high instead of the drawn 40)
    expect(css).toContain('inset-block: calc((var(--mds-size-touch-min) - var(--mds-size-chip)) / 2)');
    expect(css).toContain('border: var(--mds-border-hairline) solid var(--mds-color-surface-edge)');
    // the chip's own box stays transparent AT REST — the fill lives on the
    // drawn pill; the closure round's press rules paint the box ONLY while
    // held (see the press-visibility describe below)
    const restRule = css.match(/\.mds-filter-chip--selected \{[^}]*\}/s)?.[0] ?? '';
    expect(restRule).not.toMatch(/background-color/);
    // the row drops its own block padding so the 48 row stays 48
    expect(css).toContain('padding-block: 0');
  });
});

describe('FilterChips drawn-pill repairs (the closure round — measured after #24)', () => {
  it('the box keeps its full radius — the focus ring follows the chip\'s full radius (23.2)', () => {
    const css = readFileSync(join(__dirname, 'FilterChips.css'), 'utf8');
    const chipRule = css.match(/\.mds-filter-chip \{[^}]*\}/s)?.[0] ?? '';
    expect(chipRule).toContain('border-radius: var(--mds-radius-full)');
  });

  it('the selected label keeps its strong typography and anchor color on the box it inherits from', () => {
    const css = readFileSync(join(__dirname, 'FilterChips.css'), 'utf8');
    const boxRule = css.match(/\.mds-filter-chip--selected \{[^}]*\}/s)?.[0] ?? '';
    expect(boxRule).toContain('font-weight: var(--mds-type-label-strong-weight)');
    // A14 (Decision 49): نص المختار باسمه المستقل (جولة الأساس، البند 2).
    expect(boxRule).toContain('color: var(--mds-role-chosen-ink)');
    // the typography never sat on the empty ::after — it painted nothing
    const afterRule = css.match(/\.mds-filter-chip--selected::after \{[^}]*\}/s)?.[0] ?? '';
    expect(afterRule).not.toMatch(/^\s*(font-weight|font-family|color)\s*:/m);
  });
});

describe('FilterChips press visibility (the closure round — ds-states measured)', () => {
  it('the chip\'s OWN box paints the press — never a silent element under 23.2', () => {
    const css = readFileSync(join(__dirname, 'FilterChips.css'), 'utf8');
    // the box-level press rules exist beside the ::after ones (the
    // owner-ratified AskButton pattern: the 48 touch zone itself fills)
    expect(css).toContain('.mds-filter-chip:active,\n.mds-filter-chip[data-pressed],\n.mds-filter-chip--pressed {');
    expect(css).toContain('.mds-filter-chip--selected:active,\n.mds-filter-chip--selected[data-pressed],\n.mds-filter-chip--pressed.mds-filter-chip--selected {');
    // the box paints the state's own pressed tokens
    const boxRule = css.match(/\.mds-filter-chip:active,([^}]*)\}/s)?.[0] ?? '';
    expect(boxRule).toContain('background-color: var(--mds-color-surface-pressed)');
    const selRule = css.match(/\.mds-filter-chip--selected:active,([^}]*)\}/s)?.[0] ?? '';
    expect(selRule).toContain('background-color: var(--mds-role-chosen-pressed)');
  });

  it('the rest-selected box rule stays fill-free — the fill lives on the drawn pill', () => {
    const css = readFileSync(join(__dirname, 'FilterChips.css'), 'utf8');
    const restRule = css.match(/\.mds-filter-chip--selected \{[^}]*\}/s)?.[0] ?? '';
    expect(restRule).not.toMatch(/background-color/);
  });
});

describe('FilterChips paint order (the repair round — the label above the pill)', () => {
  it('the label and the ✓ paint above the ::after pill — never an empty chip', () => {
    const css = readFileSync(join(__dirname, 'FilterChips.css'), 'utf8');
    // the ::after pill is a positioned layer painted after the in-flow
    // content (tree order), so the static label sat UNDER it — every chip
    // rendered an empty pill. The repair: an explicit z-index above the
    // z-auto pill (IconButton's later-sibling pattern cannot apply — the
    // ::after is later than every real child).
    const raised = css.match(
      /\.mds-filter-chip-check,\n\.mds-filter-chip-label \{[^}]*\}/s,
    )?.[0] ?? '';
    expect(raised).toContain('position: relative');
    // 28/F12 (after 427a3c84's ContextBar precedent): the raw 1 became the
    // sticky rung by name — the ::after pill is a LATER paint sibling, so
    // the content needs a positive rung to stay on top (content's 0 loses).
    expect(raised).toContain('z-index: var(--mds-layer-sticky)');
    // the drawn pill itself stays z-auto — the press states repaint the
    // same box (the closure round), never the label's raised layer
    const afterRule = css.match(/\.mds-filter-chip::after \{[^}]*\}/s)?.[0] ?? '';
    expect(afterRule).not.toMatch(/z-index/);
  });
});

describe('FilterChips 79(…) / القسم 3 + ف12 + ف20 (MICRO-POLISH-R2-1.0)', () => {
  it('ف20 — the default strip is ONE line that scrolls: no wrapping at any width', () => {
    const css = readFileSync(join(__dirname, 'FilterChips.css'), 'utf8');
    const base = css.match(/\n\.mds-filter-chips \{[^}]*\}/s)?.[0] ?? '';
    expect(base).toContain('flex-wrap: nowrap');
    expect(base).toContain('overflow-x: auto');
  });

  it('ف20 — the hidden scrollbar and the peek guarantee ride the base strip (ف1)', () => {
    const css = readFileSync(join(__dirname, 'FilterChips.css'), 'utf8');
    const base = css.match(/\n\.mds-filter-chips \{[^}]*\}/s)?.[0] ?? '';
    expect(base).toContain('scrollbar-width: none');
    expect(css).toContain('.mds-filter-chips::-webkit-scrollbar');
  });

  it('القسم 3 — the chip\'s own inline padding is space.12 (not the old 16)', () => {
    const css = readFileSync(join(__dirname, 'FilterChips.css'), 'utf8');
    const chip = css.match(/\n\.mds-filter-chip \{[^}]*\}/s)?.[0] ?? '';
    expect(chip).toContain('padding-inline: var(--mds-space-12)');
  });

  it('ف12 — a select chip carries the caret at the END and opens a list, never toggles', () => {
    const onChange = vi.fn();
    const onChipOpen = vi.fn();
    const chips = [
      { value: 'city', label: 'المدينة', variant: 'select' as const, selectedLabel: 'عمّان', open: false },
      { value: 'verified', label: 'موثّق' },
    ];
    const { container } = render(
      <FilterChips leading={chips} value={[]} onChange={onChange} label={GROUP} onChipOpen={onChipOpen} />,
    );
    const [city, verified] = [...container.querySelectorAll('.mds-filter-chip')];
    // select: the caret at the END, no Check glyph, the VALUE rides after choosing
    expect(city.querySelectorAll('.mds-filter-chip-caret')).toHaveLength(1);
    expect(city.querySelector('.mds-filter-chip-check')).toBeNull();
    expect(city.textContent).toContain('عمّان');
    expect(city.classList.contains('mds-filter-chip--selected')).toBe(true);
    // toggle: NO caret (the arrow means «opens a list» alone — ف12)
    expect(verified.querySelectorAll('.mds-filter-chip-caret')).toHaveLength(0);
    // the press OPENS (onChipOpen), never toggles
    fireEvent.pointerDown(city);
    fireEvent.pointerUp(city);
    expect(onChipOpen).toHaveBeenCalledTimes(1);
    expect(onChange).not.toHaveBeenCalled();
  });

  it('ف12 — an unchosen select chip shows the FILTER NAME and stays unselected', () => {
    const onChipOpen = vi.fn();
    const chips = [{ value: 'city', label: 'المدينة', variant: 'select' as const }];
    const { container } = render(
      <FilterChips leading={chips} value={[]} onChange={() => {}} label={GROUP} onChipOpen={onChipOpen} />,
    );
    const [city] = [...container.querySelectorAll('.mds-filter-chip')];
    expect(city.textContent).toContain('المدينة');
    expect(city.classList.contains('mds-filter-chip--selected')).toBe(false);
    expect(city.querySelectorAll('.mds-filter-chip-caret')).toHaveLength(1);
  });

  it('القسم 3 — the caret rotates 180° while the list is open (motion.duration.xs)', () => {
    const css = readFileSync(join(__dirname, 'FilterChips.css'), 'utf8');
    const rotated = css.match(/--open \.mds-filter-chip-caret[^{]*\{[^}]*\}/s)?.[0] ?? '';
    expect(rotated).toContain('rotate(180deg)');
    // the transition rides the caret's base rule (the open state turns it)
    const base = css.match(/\n\.mds-filter-chip-caret \{[^}]*\}/s)?.[0] ?? '';
    expect(base).toContain('transform var(--mds-motion-duration-xs)');
  });

  it('القسم 3 — the counter chip: «الفلاتر» with the filters icon, selected + «· N» when applied, opens the full screen', () => {
    const onAllFilters = vi.fn();
    const chips = [{ value: 'verified', label: 'موثّق' }];
    const { container } = render(
      <FilterChips
        leading={chips}
        value={[]}
        onChange={() => {}}
        label={GROUP}
        counter={{ label: 'الفلاتر' }}
        appliedCount={2}
        onAllFilters={onAllFilters}
      />,
    );
    const all = [...container.querySelectorAll('.mds-filter-chip')];
    const last = all[all.length - 1]!;
    expect(all.length).toBe(2);
    expect(last.querySelector('.mds-filter-chip-counter-icon')).not.toBeNull();
    expect(last.textContent).toContain('الفلاتر · 2');
    expect(last.classList.contains('mds-filter-chip--selected')).toBe(true);
    fireEvent.pointerDown(last);
    fireEvent.pointerUp(last);
    expect(onAllFilters).toHaveBeenCalledTimes(1);
  });

  it('القسم 3 — the counter chip with no applied filters stays unselected with no «· N»', () => {
    const { container } = render(
      <FilterChips
        leading={[{ value: 'v', label: 'موثّق' }]}
        value={[]}
        onChange={() => {}}
        label={GROUP}
        counter={{ label: 'الفلاتر' }}
      />,
    );
    const all = [...container.querySelectorAll('.mds-filter-chip')];
    expect(all[all.length - 1]!.textContent).toContain('الفلاتر');
    expect(all[all.length - 1]!.textContent).not.toContain('·');
    expect(all[all.length - 1]!.classList.contains('mds-filter-chip--selected')).toBe(false);
  });

  it('أمر المالك 26/12 (cells) — the caret rides EVERY cell that opens a list or a sheet', () => {
    const cells: FilterCell[] = [
      {
        value: 'city',
        label: 'المدينة',
        menu: { options: [{ value: 'amman', label: 'عمّان' }], clearLabel: 'أي محافظة' },
      },
      { value: 'since', label: 'منذ' },
    ];
    const { container } = render(
      <FilterChips
        layout="cells"
        cells={cells}
        leading={[]}
        value={[]}
        onChange={() => {}}
        label={GROUP}
        allLabel="الكل"
      />,
    );
    // 13-market S05/S07–S10: every cell carries the arrow — each cell
    // opens a list (its own menu) or a sheet (onCellOpen); ف12's
    // menu-only rule was superseded by the owner order of 26/12.
    for (const cell of container.querySelectorAll('.mds-filter-cell')) {
      expect(cell.querySelectorAll('.mds-filter-cell-caret')).toHaveLength(1);
    }
  });

  it('القسم 3 (cells) — the caret rotates 180° while the menu is open', () => {
    const css = readFileSync(join(__dirname, 'FilterChips.css'), 'utf8');
    const rotated = css.match(/--open \.mds-filter-cell-caret[^{]*\{[^}]*\}/s)?.[0] ?? '';
    expect(rotated).toContain('rotate(180deg)');
  });
});

describe('FilterChips layout="applied" (M-08 §2.2.3 — سطر الفلاتر المطبقة)', () => {
  it('renders one «label ✕» chip per applied value inside a wrapping row', () => {
    const { container } = render(
      <FilterChips layout="applied" leading={threeChips()} value={['in', 'out', 'transfer']} onChange={() => {}} label={GROUP} />,
    );
    const row = container.querySelector('.mds-filter-chips--applied') as HTMLElement;
    expect(row).not.toBeNull();
    expect(row.getAttribute('role')).toBe('group');
    const chips = [...row.querySelectorAll('button.mds-filter-chip--applied-chip')];
    expect(chips).toHaveLength(3);
    // The ✕ rides INSIDE the label's own text — one string, one node.
    expect(chips[0].querySelector('.mds-filter-chip-label')?.textContent).toBe(`${IN} ✕`);
    // Wraps, never scrolls: decision 65 stays in force for applied values.
    const css = readFileSync(join(__dirname, 'FilterChips.css'), 'utf8');
    expect(css).toMatch(/\.mds-filter-chips--applied \{[^}]*flex-wrap: wrap/s);
    expect(css).toMatch(/\.mds-filter-chips--applied \{[^}]*overflow-x: visible/s);
  });

  it('a press REMOVES that value alone — the row never toggles', () => {
    const onChange = vi.fn();
    const { container } = render(
      <FilterChips layout="applied" leading={threeChips()} value={['in', 'out']} onChange={onChange} label={GROUP} />,
    );
    const chips = [...container.querySelectorAll('button.mds-filter-chip--applied-chip')];
    fireEvent.pointerDown(chips[0], { pointerId: 1, clientX: 5, clientY: 5 });
    fireEvent.pointerUp(chips[0], { pointerId: 1 });
    expect(onChange).toHaveBeenCalledWith(['out']);
  });

  it('the accessible name is the REMOVE verb plus the value (23.17)', () => {
    const { container } = render(
      <FilterChips layout="applied" leading={threeChips()} value={['in']} onChange={() => {}} label={GROUP} />,
    );
    const chip = container.querySelector('button.mds-filter-chip--applied-chip') as HTMLElement;
    expect(chip.getAttribute('aria-label')).toBe(`${ar['filter.remove'].text} ${IN}`);
  });

  it('the pill is the chip\'s FULL touch box — the shipped M-08 shape, body weight', () => {
    const css = readFileSync(join(__dirname, 'FilterChips.css'), 'utf8');
    expect(css).toMatch(/--applied-chip::after \{[^}]*inset-block: 0/s);
    expect(css).toMatch(/--applied-chip \{[^}]*font-weight: var\(--mds-type-body-weight\)/s);
  });

  it('the host\'s trailing node rides inside the row after the chips (امسح الكل)', () => {
    const { container } = render(
      <FilterChips
        layout="applied"
        leading={threeChips()}
        value={['in']}
        onChange={() => {}}
        label={GROUP}
        trailing={<span data-testid="clear-all" />}
      />,
    );
    const row = container.querySelector('.mds-filter-chips--applied') as HTMLElement;
    expect(row.querySelector('[data-testid="clear-all"]')).not.toBeNull();
    expect(row.lastElementChild?.getAttribute('data-testid')).toBe('clear-all');
  });
});

describe('FIX-LIBRARY 49 — «مختار» is the fill alone (decision 49/Y7)', () => {
  it('the chip face has no colour transition: the selected colour paints at once as the reference', () => {
    const css = readFileSync(join(__dirname, 'FilterChips.css'), 'utf8');
    const face = css.match(/\.mds-filter-chip::after\s*\{([^}]*)\}/);
    expect(face).not.toBeNull();
    expect(face![1]).not.toContain('transition');
    // no transition left on the face means no reduced-motion exception for it either
    expect(css).not.toMatch(/prefers-reduced-motion[^}]*\}[^}]*\.mds-filter-chip::after/);
  });
});
