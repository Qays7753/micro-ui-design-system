import { render, screen, fireEvent } from '@testing-library/react';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ar } from '../../i18n/ar';
import { FilterChips } from './FilterChips';
import type { FilterCell, FilterCellMenu } from './FilterChips.types';

// Labels come from the dictionary (no Arabic literals here — ds-copy).
const ALL = ar['button.all'].text;
const GROUP = ar['title.filterChips'].text;
const ALL_FILTERS = ar['filter.allFilters'].text;
const FROM = ar['filter.from'].text;
const CLEAR_FROM = ar['filter.clearFrom'].text;
const CAR = ar['filter.car'].text;

function governorates(): FilterCellMenu {
  return {
    clearLabel: CLEAR_FROM,
    options: [
      { value: 'amman', label: 'عمّان', caption: ar['filter.projectGovernorate'].text },
      { value: 'irbid', label: 'إربد' },
      { value: 'zarqa', label: 'الزرقاء' },
    ],
  };
}

/** The usePress protocol (AskButton.test.tsx's convention). */
function press(el: HTMLElement): void {
  fireEvent.pointerDown(el, { pointerId: 1, clientX: 10, clientY: 10 });
  fireEvent.pointerUp(el, { pointerId: 1 });
}

function threeCells(): FilterCell[] {
  return [
    { value: 'amman', label: FROM, menu: governorates() },
    { value: 'to', label: ar['filter.to'].text, menu: { clearLabel: CLEAR_FROM, options: [{ value: 'irbid', label: 'إربد' }] } },
    { value: 'day', label: ar['filter.day'].text, menu: { clearLabel: ar['filter.clearDay'].text, options: [{ value: 'sat', label: 'السبت' }] } },
  ];
}

describe('FilterChips layout="cells" (ADDENDUM-B 1أ, decisions ب1/ب5/ب6)', () => {
  it('renders four content-width cells with the caret and «الكل» (1أ)', () => {
    const { container } = render(
      <FilterChips
        layout="cells"
        leading={[]}
        cells={[
          ...threeCells(),
          { value: 'car', label: ar['filter.car'].text, menu: { clearLabel: ar['filter.clearCar'].text, options: [{ value: 'sedan', label: 'سيدان' }] } },
        ]}
        value={[]}
        onChange={() => {}}
        label={GROUP}
        allLabel={ALL}
      />,
    );
    expect(screen.getByRole('group', { name: GROUP })).not.toBeNull();
    const cells = container.querySelectorAll('.mds-filter-cell');
    expect(cells).toHaveLength(4);
    // every cell carries the caret (ExpandIcon) and the «الكل» value line
    cells.forEach((cell) => {
      expect(cell.querySelector('.mds-filter-cell-caret')).not.toBeNull();
      expect(cell.querySelector('.mds-filter-cell-value')?.textContent).toBe(ALL);
    });
  });

  it('the chosen cell is brand-anchor with «name, value» as its accessible name (1أ, 1ج)', () => {
    const { container } = render(
      <FilterChips
        layout="cells"
        leading={[]}
        cells={threeCells().map((c) => (c.value === 'amman' ? { ...c, selectedLabel: 'عمّان' } : c))}
        value={['amman']}
        onChange={() => {}}
        label={GROUP}
        allLabel={ALL}
      />,
    );
    const chosen = container.querySelector('.mds-filter-cell--selected');
    expect(chosen).not.toBeNull();
    expect(chosen?.getAttribute('aria-label')).toBe(`${FROM}، عمّان`);
    // NO «✕» in the cell (1أ) — clearing rides the menu's first option
    expect(container.querySelector('.mds-filter-cell-clear')).toBeNull();
  });

  it('more than 4 filters render 3 cells + «كل الفلاتر · N» (1أ)', () => {
    const onAllFilters = vi.fn();
    const five: FilterCell[] = [
      ...threeCells(),
      { value: 'car', label: ar['filter.car'].text },
      { value: 'fav', label: 'المفضلون' },
    ];
    const { container } = render(
      <FilterChips
        layout="cells"
        leading={[]}
        cells={five}
        value={['amman', 'sat']}
        onChange={() => {}}
        label={GROUP}
        allLabel={ALL}
        allFiltersLabel={ALL_FILTERS}
        appliedCount={2}
        onAllFilters={onAllFilters}
      />,
    );
    const all = container.querySelector('.mds-filter-cell--all');
    expect(all).not.toBeNull();
    expect(all?.querySelector('.mds-filter-cell-name-text')?.textContent).toBe(ALL_FILTERS);
    expect(all?.querySelector('.mds-filter-cell-value')?.textContent).toBe('· 2');
    // 3 filter cells + the all-filters cell — a filter never hides
    expect(container.querySelectorAll('.mds-filter-cell')).toHaveLength(4);
    press(all as HTMLElement);
    expect(onAllFilters).toHaveBeenCalledTimes(1);
  });

  it('pressing a cell opens its listbox; focus lands on the chosen option (1ج)', () => {
    render(
      <FilterChips
        layout="cells"
        leading={[]}
        cells={threeCells().map((c) => (c.value === 'amman' ? { ...c, selectedLabel: 'عمّان' } : c))}
        value={['amman']}
        onChange={() => {}}
        label={GROUP}
        allLabel={ALL}
      />,
    );
    press(screen.getByRole('button', { name: `${FROM}، عمّان` }));
    const listbox = screen.getByRole('listbox');
    expect(listbox).not.toBeNull();
    // first option is always «أي…» — the clear (1ج)
    const options = screen.getAllByRole('option');
    expect(options[0].textContent).toContain(CLEAR_FROM);
    // the chosen option carries aria-selected (1ج)
    const selected = options.find((o) => o.getAttribute('aria-selected') === 'true');
    expect(selected?.textContent).toContain('عمّان');
  });

  it('choosing an option closes at once and reports the single-select value (1ج, ب6)', () => {
    const onChange = vi.fn();
    render(
      <FilterChips
        layout="cells"
        leading={[]}
        cells={threeCells()}
        value={[]}
        onChange={onChange}
        label={GROUP}
        allLabel={ALL}
      />,
    );
    press(screen.getByRole('button', { name: `${FROM}، ${ALL}` }));
    press(screen.getByRole('option', { name: /إربد/ }));
    expect(onChange).toHaveBeenCalledWith(['irbid']);
    // closed immediately — no «طبّق» (O-02)
    expect(screen.queryByRole('listbox')).toBeNull();
  });

  it('the clear option «أي…» removes the cell from the applied set (1ج)', () => {
    const onChange = vi.fn();
    const onClear = vi.fn();
    render(
      <FilterChips
        layout="cells"
        leading={[]}
        cells={threeCells().map((c) => (c.value === 'amman' ? { ...c, selectedLabel: 'عمّان', menu: { ...governorates(), onClear } } : c))}
        value={['amman', 'sat']}
        onChange={onChange}
        label={GROUP}
        allLabel={ALL}
      />,
    );
    press(screen.getByRole('button', { name: `${FROM}، عمّان` }));
    press(screen.getAllByRole('option')[0]);
    expect(onChange).toHaveBeenCalledWith(['sat']);
    expect(onClear).toHaveBeenCalledTimes(1);
  });

  it('Escape closes the menu and the focus returns to the cell (1ج)', () => {
    render(
      <FilterChips
        layout="cells"
        leading={[]}
        cells={threeCells()}
        value={[]}
        onChange={() => {}}
        label={GROUP}
        allLabel={ALL}
      />,
    );
    const cell = screen.getByRole('button', { name: `${FROM}، ${ALL}` });
    press(cell);
    expect(screen.getByRole('listbox')).not.toBeNull();
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('listbox')).toBeNull();
    expect(cell.getAttribute('aria-expanded')).toBe('false');
  });

  it('choosing rebuilds the cell with a NEW value yet the focus returns to the SAME cell node (adminDocs/فحص 46: the key is the identity, never the value)', () => {
    // The sim's adminDocs host pattern: choosing writes the selection INTO
    // the cell's own value (`status:المنتهية`), so the array arrives with a
    // different value — a value key would remount the cell and the close
    // focus return would land on a dead node. The cell's identity is its
    // position; the chosen value rides selectedValue/selectedLabel.
    let values: string[] = [];
    const Wrapper = () => {
      const [chosen, setChosen] = useState<string | null>(null);
      return (
        <FilterChips
          layout="cells"
          leading={[]}
          cells={[
            {
              // the adminDocs host pattern EXACTLY: the option VALUES carry
              // the cell's own prefix, and choosing swaps the cell's own
              // value — the key must survive that swap.
              value: chosen !== null ? `status:${chosen}` : 'status',
              label: 'الحالة',
              selectedLabel: chosen ?? undefined,
              menu: {
                clearLabel: ALL,
                options: [
                  { value: 'status:المنتهية', label: 'المنتهية' },
                  { value: 'status:قريباً', label: 'تنتهي قريباً' },
                ],
              },
            },
          ]}
          value={values}
          onChange={(next) => {
            values = next;
            const hit = next.find((x) => x.startsWith('status:'));
            setChosen(hit ? hit.slice('status:'.length) : null);
          }}
          label={GROUP}
          allLabel={ALL}
        />
      );
    };
    render(<Wrapper />);
    const firstCell = screen.getByRole('button', { name: `الحالة، ${ALL}` });
    press(firstCell);
    const option = screen.getByRole('option', { name: 'المنتهية' });
    press(option);
    // the menu closed and the SAME DOM node kept the focus: its value line
    // now reads the choice, and document.activeElement is still the cell.
    expect(screen.queryByRole('listbox')).toBeNull();
    expect(firstCell.getAttribute('aria-expanded')).toBe('false');
    expect(firstCell.querySelector('.mds-filter-cell-value')?.textContent).toBe('المنتهية');
    expect(document.activeElement).toBe(firstCell);
  });

  it('a cell with aria-haspopup="listbox" and aria-expanded (1ج, فحص 46)', () => {
    render(
      <FilterChips
        layout="cells"
        leading={[]}
        cells={threeCells()}
        value={[]}
        onChange={() => {}}
        label={GROUP}
        allLabel={ALL}
      />,
    );
    const cell = screen.getByRole('button', { name: `${FROM}، ${ALL}` });
    expect(cell.getAttribute('aria-haspopup')).toBe('listbox');
    expect(cell.getAttribute('aria-expanded')).toBe('false');
    press(cell);
    expect(cell.getAttribute('aria-expanded')).toBe('true');
  });

  it('more than 15 options renders NO menu — the sheet path is the app\'s (P4.1)', () => {
    render(
      <FilterChips
        layout="cells"
        leading={[]}
        cells={[
          {
            value: 'region',
            label: 'المنطقة',
            menu: {
              clearLabel: 'أي منطقة',
              options: Array.from({ length: 16 }, (_, i) => ({ value: `r${i}`, label: `منطقة ${i}` })),
            },
          },
        ]}
        value={[]}
        onChange={() => {}}
        label={GROUP}
        allLabel={ALL}
      />,
    );
    const cell = screen.getByRole('button', { name: `المنطقة، ${ALL}` });
    press(cell);
    // still openable? NO — P4.1: no dropdown above the max
    expect(cell.getAttribute('aria-expanded')).toBe('false');
    expect(screen.queryByRole('listbox')).toBeNull();
  });

  it('the disabled cell carries the native :disabled channel (23.2)', () => {
    render(
      <FilterChips
        layout="cells"
        leading={[]}
        cells={[
          { value: 'day', label: ar['filter.day'].text, disabled: true, menu: { clearLabel: ar['filter.clearDay'].text, options: [] } },
        ]}
        value={[]}
        onChange={() => {}}
        label={GROUP}
        allLabel={ALL}
      />,
    );
    expect((screen.getByRole('button', { name: `${ar['filter.day'].text}، ${ALL}` }) as HTMLButtonElement).disabled).toBe(true);
  });

  it('layout="cells" without allLabel throws the honest contract error', () => {
    expect(() =>
      render(
        <FilterChips layout="cells" leading={[]} cells={threeCells()} value={[]} onChange={() => {}} label={GROUP} />,
      ),
    ).toThrow();
  });
});

describe('FilterChips onCellOpen (P4.1 جدول 1ب, DIAGNOSIS #107)', () => {
  const SHEET_CELL: FilterCell = { value: 'areas', label: 'الموقع' };

  it('a cell WITHOUT a menu fires onCellOpen with the cell — the app opens its sheet', () => {
    const onCellOpen = vi.fn();
    render(
      <FilterChips
        layout="cells"
        leading={[]}
        cells={[SHEET_CELL]}
        value={[]}
        onChange={() => {}}
        label={GROUP}
        allLabel={ALL}
        onCellOpen={onCellOpen}
      />,
    );
    press(screen.getByRole('button', { name: `الموقع، ${ALL}` }));
    expect(onCellOpen).toHaveBeenCalledTimes(1);
    expect(onCellOpen).toHaveBeenCalledWith(SHEET_CELL);
    // never a dropdown from the sheet-path cell
    expect(screen.queryByRole('listbox')).toBeNull();
    // أمر المالك 26/12: the arrow rides EVERY cell that opens a list or
    // a sheet — the sheet cell carries its caret too (13-market S05/S07–S10).
    expect(screen.getByRole('button', { name: `الموقع، ${ALL}` }).querySelector('.mds-filter-cell-caret')).not.toBeNull();
  });

  it('a cell with MORE THAN 15 options fires onCellOpen too (M-08 many/search)', () => {
    const onCellOpen = vi.fn();
    const many: FilterCellMenu = {
      clearLabel: CLEAR_FROM,
      options: Array.from({ length: 16 }, (_, i) => ({ value: `a${i}`, label: `منطقة ${i}` })),
    };
    render(
      <FilterChips
        layout="cells"
        leading={[]}
        cells={[{ value: 'areas', label: 'الموقع', menu: many }]}
        value={[]}
        onChange={() => {}}
        label={GROUP}
        allLabel={ALL}
        onCellOpen={onCellOpen}
      />,
    );
    press(screen.getByRole('button', { name: `الموقع، ${ALL}` }));
    expect(onCellOpen).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('listbox')).toBeNull();
  });

  it('a cell WITH a within-15 menu NEVER fires onCellOpen — its own menu alone (owner decision)', () => {
    const onCellOpen = vi.fn();
    render(
      <FilterChips
        layout="cells"
        leading={[]}
        cells={threeCells()}
        value={[]}
        onChange={() => {}}
        label={GROUP}
        allLabel={ALL}
        onCellOpen={onCellOpen}
      />,
    );
    press(screen.getByRole('button', { name: `${FROM}، ${ALL}` }));
    expect(onCellOpen).not.toHaveBeenCalled();
    expect(screen.getByRole('listbox')).toBeTruthy();
  });

  it('the disabled sheet-path cell fires nothing (23.2: no press at all)', () => {
    const onCellOpen = vi.fn();
    render(
      <FilterChips
        layout="cells"
        leading={[]}
        cells={[{ ...SHEET_CELL, disabled: true }]}
        value={[]}
        onChange={() => {}}
        label={GROUP}
        allLabel={ALL}
        onCellOpen={onCellOpen}
      />,
    );
    const cell = screen.getByRole('button', { name: `الموقع، ${ALL}` }) as HTMLButtonElement;
    expect(cell.disabled).toBe(true);
    press(cell);
    expect(onCellOpen).not.toHaveBeenCalled();
  });

  it('without onCellOpen the no-menu press stays inert (no throw, no dropdown)', () => {
    render(
      <FilterChips
        layout="cells"
        leading={[]}
        cells={[SHEET_CELL]}
        value={[]}
        onChange={() => {}}
        label={GROUP}
        allLabel={ALL}
      />,
    );
    press(screen.getByRole('button', { name: `الموقع، ${ALL}` }));
    expect(screen.queryByRole('listbox')).toBeNull();
  });

  it('RTL: the cell menu opens under its button from its own edge — never mirrored (1ج + أمر المنسق الجزء 1 بند 3)', () => {
    // The live probe (the drivers directory on chromium 360) caught the
    // mirror: the placement math read cr.left (physical) but wrote it to
    // insetInlineStart (a LOGICAL offset — flips in RTL), so «من»'s menu
    // opened at the far LEFT while its button sat at the far RIGHT, and
    // «السيارة» the other way round. The placement now computes in the
    // document's own direction and writes a physical `left`: in RTL the
    // menu's right edge rides the button's own right edge and it grows
    // leftward, clamped inside the screen margin.
    const wasDir = document.documentElement.dir;
    const wasInnerWidth = window.innerWidth;
    document.documentElement.dir = 'rtl';
    window.innerWidth = 1024;
    try {
      render(
        <FilterChips
          layout="cells"
          leading={[]}
          cells={[{ value: 'amman', label: FROM, menu: governorates() }]}
          value={[]}
          onChange={() => {}}
          label={GROUP}
          allLabel={ALL}
        />,
      );
      const cell = screen.getByRole('button', { name: `${FROM}، ${ALL}` });
      // A cell at the far RIGHT of a 1024 screen: 800..876.
      cell.getBoundingClientRect = () => ({
        x: 800, y: 72, left: 800, right: 876, top: 72, bottom: 120,
        width: 76, height: 48, toJSON: () => ({}),
      }) as DOMRect;
      press(cell);
      const menu = document.querySelector('.mds-filter-menu') as HTMLElement | null;
      expect(menu).not.toBeNull();
      // width = max(76, 200) = 200 → the menu's right edge rides the cell's
      // own 876 → left = 676: under the button, from its edge. (The old
      // code wrote 808 into insetInlineStart — in RTL that lands the menu
      // at the far left, off its button entirely.)
      expect(menu!.style.left).toBe('676px');

      // A cell at the far LEFT edge (4..80): the 200-wide menu cannot ride
      // that edge inside the margin, so it clamps to the margin — still
      // under the button, never mirrored off it.
      fireEvent.keyDown(window, { key: 'Escape' });
      cell.getBoundingClientRect = () => ({
        x: 4, y: 72, left: 4, right: 80, top: 72, bottom: 120,
        width: 76, height: 48, toJSON: () => ({}),
      }) as DOMRect;
      press(cell);
      const clamped = document.querySelector('.mds-filter-menu') as HTMLElement | null;
      expect(clamped).not.toBeNull();
      expect(clamped!.style.left).toBe('16px');

      // LTR keeps its own edge: the menu's LEFT rides the cell's left.
      fireEvent.keyDown(window, { key: 'Escape' });
      document.documentElement.dir = 'ltr';
      press(cell);
      const ltr = document.querySelector('.mds-filter-menu') as HTMLElement | null;
      expect(ltr).not.toBeNull();
      expect(ltr!.style.left).toBe('4px');
    } finally {
      fireEvent.keyDown(window, { key: 'Escape' });
      document.documentElement.dir = wasDir;
      window.innerWidth = wasInnerWidth;
    }
  });

  it('§2.2 fixed width 216: the offset rides each cell — 0 for cells 1–2, and only as much as needed for 3 (56) and 4 (140) until margin 16', () => {
    // MICRO-MARKET-2.0 §2.2's own table on 360: a 216-wide menu rides
    // cell 1 (right edge 344) and cell 2 (260) with offset 0; cell 3
    // (right edge 176) would leave the screen's left edge, so it shifts
    // RIGHT by exactly 56; cell 4 (right edge 92) by 140 — the shift is
    // never more than what the margin (16) needs. Never computed from
    // the screen's left edge.
    const wasDir = document.documentElement.dir;
    const wasInnerWidth = window.innerWidth;
    document.documentElement.dir = 'rtl';
    window.innerWidth = 360;
    const cars = {
      options: [{ value: 'sedan', label: 'سيارة صالون', caption: 'كراتين قليلة في صندوق السيارة' }],
      clearLabel: CLEAR_FROM,
      size: 'standard' as const,
    };
    try {
      render(
        <FilterChips
          layout="cells"
          leading={[]}
          cells={[{ value: 'amman', label: FROM, menu: cars }]}
          value={[]}
          onChange={() => {}}
          label={GROUP}
          allLabel={ALL}
        />,
      );
      const cell = screen.getByRole('button', { name: `${FROM}، ${ALL}` });
      const at = (right: number) => {
        cell.getBoundingClientRect = () => ({
          x: right - 76, y: 72, left: right - 76, right, top: 72, bottom: 120,
          width: 76, height: 48, toJSON: () => ({}),
        }) as DOMRect;
      };
      // cell 2 (right 260): 260 − 216 = 44 ≥ 16 → offset 0, left = 44.
      at(260);
      press(cell);
      let menu = document.querySelector('.mds-filter-menu') as HTMLElement;
      expect(menu.className).toContain('mds-filter-menu--width-standard');
      expect(menu.style.left).toBe('44px');
      // cell 3 (right 176): needs a 56 shift → right edge lands on 232, left = 16.
      fireEvent.keyDown(window, { key: 'Escape' });
      at(176);
      press(cell);
      menu = document.querySelector('.mds-filter-menu') as HTMLElement;
      expect(menu.style.left).toBe('16px');
      // cell 4 (right 92): the same margin clamp — shift 140, left = 16.
      fireEvent.keyDown(window, { key: 'Escape' });
      at(92);
      press(cell);
      menu = document.querySelector('.mds-filter-menu') as HTMLElement;
      expect(menu.style.left).toBe('16px');
    } finally {
      fireEvent.keyDown(window, { key: 'Escape' });
      document.documentElement.dir = wasDir;
      window.innerWidth = wasInnerWidth;
    }
  });

  it('the fixed-width menu stacks its options: the name\'s own line over the explanation, never truncated (§2.2 + MICRO-CARS)', () => {
    const wasDir = document.documentElement.dir;
    document.documentElement.dir = 'rtl';
    try {
      render(
        <FilterChips
          layout="cells"
          leading={[]}
          cells={[{
            value: 'car',
            label: CAR,
            menu: {
              clearLabel: ar['filter.clearCar'].text,
              size: 'wide',
              options: [
                { value: 'small-truck', label: 'شاحنة صغيرة', caption: 'مثل بنقو وديانا. حمولات كبيرة ومواد بناء' },
              ],
            },
          }]}
          value={[]}
          onChange={() => {}}
          label={GROUP}
          allLabel={ALL}
        />,
      );
      press(screen.getByRole('button', { name: `${CAR}، ${ALL}` }));
      const menu = document.querySelector('.mds-filter-menu') as HTMLElement;
      expect(menu.className).toContain('mds-filter-menu--width-wide');
      const option = menu.querySelector('[role="option"]:not(:first-of-type)') as HTMLElement;
      expect(option.className).toContain('mds-filter-menu-option--stacked');
      // the name's own line, then the explanation under it — and the CSS
      // keeps both un-truncated (white-space normal, no ellipsis)
      expect(option.querySelector('.mds-filter-menu-option-line .mds-filter-menu-option-value')?.textContent).toBe('شاحنة صغيرة');
      expect(option.querySelector('.mds-filter-menu-option-caption')?.textContent).toContain('بنقو وديانا');
      const css = readFileSync(join(__dirname, 'FilterChips.css'), 'utf8');
      // the STACKED rules alone (the base single-row rules above keep
      // their own ellipsis — the current form stays until used)
      const block = (sel: string) => {
        const start = css.indexOf(sel);
        const end = start >= 0 ? css.indexOf('}', start) + 1 : -1;
        return start >= 0 ? css.slice(start, end) : '';
      };
      const stackedValue = block('.mds-filter-menu-option--stacked .mds-filter-menu-option-value');
      const stackedCaption = block('.mds-filter-menu-option--stacked .mds-filter-menu-option-caption');
      expect(stackedValue).toContain('white-space: normal');
      expect(stackedValue).toContain('text-overflow: clip');
      expect(stackedCaption).toContain('white-space: normal');
      expect(stackedCaption).toContain('text-overflow: clip');
    } finally {
      fireEvent.keyDown(window, { key: 'Escape' });
      document.documentElement.dir = wasDir;
    }
  });

  it('shortLabel: the cell shows the short name while the reader hears the FULL name (MICRO-CARS-1.0)', () => {
    const { container } = render(
      <FilterChips
        layout="cells"
        leading={[]}
        cells={[{
          value: 'car',
          label: CAR,
          selectedLabel: 'دراجة نارية',
          shortLabel: 'دراجة',
        }]}
        value={['car']}
        onChange={() => {}}
        label={GROUP}
        allLabel={ALL}
      />,
    );
    const chosen = container.querySelector('.mds-filter-cell--selected') as HTMLElement;
    // the VISIBLE line is the short name (the cell is 76 wide on 360)…
    expect(chosen.querySelector('.mds-filter-cell-value')?.textContent).toBe('دراجة');
    // …and the accessible name carries the FULL name
    expect(chosen.getAttribute('aria-label')).toBe(`${CAR}، دراجة نارية`);
  });

  it('shortLabel without its full name throws — the reader must hear the full word', () => {
    expect(() => render(
      <FilterChips
        layout="cells"
        leading={[]}
        cells={[{ value: 'car', label: CAR, shortLabel: 'دراجة' }]}
        value={['car']}
        onChange={() => {}}
        label={GROUP}
        allLabel={ALL}
      />,
    )).toThrow();
  });
});
