import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ar } from '../../i18n/ar';
import { MonthGrid } from './MonthGrid';
import { MonthGridStates } from './MonthGrid.states';

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

function press(button: HTMLElement): void {
  fireEvent.pointerDown(button);
  fireEvent.pointerUp(button);
}

/** The spec's fixed clock: الجمعة 27/11/2026 (§3.5-10's data sits in it). */
function pinToday(): void {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2026, 10, 27, 12, 0, 0));
}

/** November 2026: the 1st is a Sunday, 30 days, today the 27th. */
const NOVEMBER = '11/2026';

describe('MonthGrid (BATCH2-SPECS §3.5)', () => {
  it('the grid is named by the month, Levantine (§3.5-7)', () => {
    pinToday();
    render(<MonthGrid month={NOVEMBER} mode="view" />);
    expect(screen.getByRole('grid', { name: 'تشرين الثاني 2026' })).not.toBeNull();
  });

  it('criterion 3: no leading zero — the 1st reads «1»', () => {
    pinToday();
    const { container } = render(<MonthGrid month={NOVEMBER} mode="view" />);
    const numbers = Array.from(container.querySelectorAll('.mds-month-mark-number'));
    expect(numbers.map((el) => el.textContent)).toContain('1');
    expect(numbers.map((el) => el.textContent)).not.toContain('01');
  });

  it('the spec\'s data: 30 days in 11/2026, today 27, selected 30 (§3.5-10)', () => {
    pinToday();
    const { container } = render(
      <MonthGrid month={NOVEMBER} mode="single" value="30/11/2026" />,
    );
    const numbers = Array.from(container.querySelectorAll('.mds-month-mark-number'));
    expect(numbers).toHaveLength(30);
    // today ring on 27, selected on 30
    const todayCell = container.querySelector('[data-day="27/11/2026"]');
    const selectedCell = container.querySelector('[data-day="30/11/2026"]');
    expect(todayCell?.className).toContain('mds-month-cell-button--today');
    expect(selectedCell?.className).toContain('mds-month-cell-button--selected');
  });

  it('out-of-month days render EMPTY cells (the grid structure kept)', () => {
    pinToday();
    const { container } = render(<MonthGrid month="12/2026" mode="view" />);
    // December 2026 starts Tuesday → 2 leading empty cells in the first row
    const firstRow = container.querySelector('.mds-month-week') as HTMLElement;
    expect(firstRow.children.length).toBe(7);
    expect((firstRow.children[0] as HTMLElement).className).toContain('mds-month-cell--empty');
    expect((firstRow.children[1] as HTMLElement).className).toContain('mds-month-cell--empty');
    expect((firstRow.children[2] as HTMLElement).className).not.toContain('mds-month-cell--empty');
  });

  it('up to three dots under the day, and the dot row keeps its height', () => {
    pinToday();
    const { container } = render(
      <MonthGrid month={NOVEMBER} mode="view" items={{ '20/11/2026': 3, '21/11/2026': 0 }} />,
    );
    const dots = container.querySelector('[data-day="20/11/2026"]')
      ?.querySelector('.mds-month-dots') as HTMLElement;
    expect(dots.querySelectorAll('.mds-month-dot')).toHaveLength(3);
    const empty = container.querySelector('[data-day="21/11/2026"]')
      ?.querySelector('.mds-month-dots') as HTMLElement;
    expect(empty.querySelectorAll('.mds-month-dot')).toHaveLength(0);
    // the height stays (the circle never shifts)
    expect(empty.className).toContain('mds-month-dots--empty');
  });

  it('a cell press reports its date (single mode)', () => {
    pinToday();
    const onChange = vi.fn();
    render(<MonthGrid month={NOVEMBER} mode="single" onChange={onChange} />);
    press(screen.getByRole('button', { name: /30 تشرين الثاني، اثنين/ }));
    expect(onChange).toHaveBeenCalledWith('30/11/2026');
  });

  it('days outside min/max disable with disabled-fg (§3.5-4)', () => {
    pinToday();
    const { container } = render(
      <MonthGrid month={NOVEMBER} mode="single" min="20/11/2026" max="28/11/2026" />,
    );
    const before = container.querySelector('[data-day="19/11/2026"]') as HTMLButtonElement;
    const after = container.querySelector('[data-day="29/11/2026"]') as HTMLButtonElement;
    const inside = container.querySelector('[data-day="27/11/2026"]') as HTMLButtonElement;
    expect(before.disabled).toBe(true);
    expect(after.disabled).toBe(true);
    expect(inside.disabled).toBe(false);
  });

  it('range mode: a press starts, the second completes, a third restarts (§3.5-2)', () => {
    pinToday();
    const onChange = vi.fn();
    const { rerender } = render(
      <MonthGrid month={NOVEMBER} mode="range" onChange={onChange} />,
    );
    press(screen.getByRole('button', { name: /2 تشرين الثاني، اثنين/ }));
    expect(onChange).toHaveBeenLastCalledWith({ start: '02/11/2026' });
    // the app writes the draft back — the second press completes it
    rerender(
      <MonthGrid month={NOVEMBER} mode="range" value={{ start: '02/11/2026' }} onChange={onChange} />,
    );
    press(screen.getByRole('button', { name: /5 تشرين الثاني، خميس/ }));
    expect(onChange).toHaveBeenLastCalledWith({ start: '02/11/2026', end: '05/11/2026' });
    // a complete range restarts on the next press
    rerender(
      <MonthGrid
        month={NOVEMBER}
        mode="range"
        value={{ start: '02/11/2026', end: '05/11/2026' }}
        onChange={onChange}
      />,
    );
    press(screen.getByRole('button', { name: /20 تشرين الثاني، جمعة/ }));
    expect(onChange).toHaveBeenLastCalledWith({ start: '20/11/2026' });
  });

  it('range mode: a day before the start restarts the draft there', () => {
    pinToday();
    const onChange = vi.fn();
    render(
      <MonthGrid month={NOVEMBER} mode="range" value={{ start: '10/11/2026' }} onChange={onChange} />,
    );
    press(screen.getByRole('button', { name: /5 تشرين الثاني، خميس/ }));
    expect(onChange).toHaveBeenLastCalledWith({ start: '05/11/2026' });
  });

  it('range visuals: the start and end circles fill, the band joins the in-range cells', () => {
    pinToday();
    const { container } = render(
      <MonthGrid month={NOVEMBER} mode="range" value={{ start: '02/11/2026', end: '04/11/2026' }} />,
    );
    const start = container.querySelector('[data-day="02/11/2026"]') as HTMLElement;
    const middle = container.querySelector('[data-day="03/11/2026"]') as HTMLElement;
    const end = container.querySelector('[data-day="04/11/2026"]') as HTMLElement;
    expect(start.className).toContain('mds-month-cell-button--range-start');
    expect(start.className).toContain('mds-month-cell-button--selected');
    expect(middle.className).toContain('mds-month-cell-button--in-range');
    expect(middle.className).not.toContain('mds-month-cell-button--selected');
    expect(end.className).toContain('mds-month-cell-button--range-end');
  });

  it('view mode: NO buttons at all — nothing selectable', () => {
    pinToday();
    const { container } = render(<MonthGrid month={NOVEMBER} mode="view" />);
    expect(container.querySelectorAll('button')).toHaveLength(0);
    expect(container.querySelectorAll('.mds-month-cell-static')).toHaveLength(30);
  });

  it('the arrow keys walk the cells (§3.5-7) — right = the earlier day in RTL', () => {
    pinToday();
    const { container } = render(<MonthGrid month={NOVEMBER} mode="single" />);
    const day27 = container.querySelector('[data-day="27/11/2026"]') as HTMLElement;
    const day28 = container.querySelector('[data-day="28/11/2026"]') as HTMLElement;
    day28.focus();
    expect(document.activeElement).toBe(day28);
    fireEvent.keyDown(container.querySelector('.mds-month-grid') as HTMLElement, { key: 'ArrowRight' });
    expect(document.activeElement).toBe(day27);
    fireEvent.keyDown(container.querySelector('.mds-month-grid') as HTMLElement, { key: 'ArrowLeft' });
    expect(document.activeElement).toBe(day28);
    fireEvent.keyDown(container.querySelector('.mds-month-grid') as HTMLElement, { key: 'ArrowUp' });
    expect(document.activeElement).toBe(container.querySelector('[data-day="21/11/2026"]'));
  });

  it('the first day cell owns the tab stop, the rest are roving', () => {
    pinToday();
    const { container } = render(<MonthGrid month={NOVEMBER} mode="single" />);
    const day1 = container.querySelector('[data-day="01/11/2026"]') as HTMLElement;
    const day2 = container.querySelector('[data-day="02/11/2026"]') as HTMLElement;
    expect((day1 as HTMLButtonElement).tabIndex).toBe(0);
    expect((day2 as HTMLButtonElement).tabIndex).toBe(-1);
  });

  it('weekStart aligns the first column (criterion 4 through the grid)', () => {
    pinToday();
    const { container } = render(<MonthGrid month={NOVEMBER} mode="view" weekStart={6} />);
    // November 2026 starts SUNDAY; weekStart 6 (Saturday) puts the 1st in
    // the week's SECOND column → one leading empty cell
    const firstRow = container.querySelector('.mds-month-week') as HTMLElement;
    let empties = 0;
    for (const child of Array.from(firstRow.children)) {
      if ((child as HTMLElement).className.includes('mds-month-cell--empty')) empties += 1;
    }
    expect(empties).toBe(1);
  });

  it('an invalid month falls back to the current month', () => {
    pinToday();
    const { container } = render(<MonthGrid month="garbage" mode="view" />);
    expect((container.querySelector('.mds-month-grid') as HTMLElement).dataset.month).toBe('11/2026');
  });

  it('the cell name counts its items through the plural rules (§3.5-7)', () => {
    pinToday();
    render(<MonthGrid month={NOVEMBER} mode="single" items={{ '27/11/2026': 3 }} />);
    // 27/11/2026 is a Friday: «27 تشرين الثاني، الجمعة، اليوم، 3 عناصر»
    expect(
      screen.getByRole('button', {
        name: '27 تشرين الثاني، جمعة، اليوم، 3 عناصر',
      }),
    ).not.toBeNull();
    expect(ar['month.srCellCount'].text).toBe('{name}، {counted}');
  });
});

describe('MonthGrid month title (MANAGE §3.10)', () => {
  /** The twelve Levantine month names — the screen reader's words only. */
  const MONTH_NAMES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
    .map((m) => ar[`month.${m}` as keyof typeof ar].text as string);

  it('ق1: NO month name in the visible text — numbers and day names only', () => {
    pinToday();
    const { container } = render(
      <MonthGrid month={NOVEMBER} mode="single" items={{ '27/11/2026': 3 }} />,
    );
    const grid = container.querySelector('.mds-month-grid') as HTMLElement;
    const visible = grid.textContent ?? '';
    for (const name of MONTH_NAMES) {
      expect(visible.includes(name)).toBe(false);
    }
  });

  it('the NAME is the grid\'s OWN aria-label — the screen reader\'s word (§3.10)', () => {
    pinToday();
    const { container } = render(<MonthGrid month={NOVEMBER} mode="view" />);
    const grid = container.querySelector('.mds-month-grid') as HTMLElement;
    // the visible text carries no name (ق1) while the accessible name does
    expect(grid.textContent ?? '').not.toContain('تشرين الثاني');
    expect(grid.getAttribute('aria-label')).toBe('تشرين الثاني 2026');
  });

  it('the month title form where it shows is MM/YYYY (data-month)', () => {
    pinToday();
    const { container } = render(<MonthGrid month={NOVEMBER} mode="view" />);
    const grid = container.querySelector('.mds-month-grid') as HTMLElement;
    expect(grid.dataset.month).toBe('11/2026');
  });
});

describe('MonthGrid cellShape="square" + items[].attention (MAIN-SCREENS-1.1 §4.2, unit ج6)', () => {
  it('renders the square anatomy: the number and ONE dot INSIDE the square (§4.2)', () => {
    const { container } = render(
      <MonthGrid
        month="11/2026"
        mode="single"
        cellShape="square"
        value="30/11/2026"
        items={{ '30/11/2026': 2 }}
        onChange={() => undefined}
      />,
    );
    const root = container.querySelector('.mds-month-grid');
    expect(root?.className).toContain('mds-month-grid--square');
    const day30 = container.querySelector('button[data-day="30/11/2026"]') as HTMLElement;
    const square = day30.querySelector('.mds-month-square');
    expect(square).not.toBeNull();
    // the dot rides INSIDE the square, never as a sibling (§4.2's own stack)
    expect(square?.querySelector('.mds-month-dot')).not.toBeNull();
    expect(square?.querySelectorAll('.mds-month-dot').length).toBe(1);
    // the number at the square's top
    expect(square?.querySelector('.mds-month-mark-number')?.textContent).toBe('30');
    expect(day30.querySelector(':scope > .mds-month-dots')).toBeNull();
    expect(MonthGridStates).toContain('square-shape');
  });

  it('ONE presence dot never a count — even a count of three draws one (§4.2)', () => {
    const { container } = render(
      <MonthGrid month="11/2026" cellShape="square" items={{ '27/11/2026': 3 }} onChange={() => undefined} />,
    );
    const day27 = container.querySelector('button[data-day="27/11/2026"]') as HTMLElement;
    expect(day27.querySelectorAll('.mds-month-dot').length).toBe(1);
  });

  it('items[].attention: the dot rides --attention and the name says «فيه طلبات متأخرة» (§4.2)', () => {
    const { container } = render(
      <MonthGrid month="11/2026" cellShape="square" items={{ '27/11/2026': { attention: true } }} onChange={() => undefined} />,
    );
    const day27 = container.querySelector('button[data-day="27/11/2026"]') as HTMLElement;
    expect(day27.querySelector('.mds-month-dots--attention')).not.toBeNull();
    expect(day27.getAttribute('aria-label')).toContain('فيه طلبات متأخرة');
    expect(MonthGridStates).toContain('square-attention');
  });

  it('a plain number keeps the attention axis off (the default behavior is untouched)', () => {
    const { container } = render(
      <MonthGrid month="11/2026" cellShape="square" items={{ '27/11/2026': 2 }} onChange={() => undefined} />,
    );
    const day27 = container.querySelector('button[data-day="27/11/2026"]') as HTMLElement;
    expect(day27.querySelector('.mds-month-dots--attention')).toBeNull();
    expect(day27.getAttribute('aria-label')).not.toContain('متأخرة');
  });

  it('the circle default keeps its count dots beside the circle (nothing changes)', () => {
    const { container } = render(
      <MonthGrid month="11/2026" mode="single" value="30/11/2026" items={{ '30/11/2026': 3 }} onChange={() => undefined} />,
    );
    const root = container.querySelector('.mds-month-grid');
    expect(root?.className).toContain('mds-month-grid--circle');
    const day30 = container.querySelector('button[data-day="30/11/2026"]') as HTMLElement;
    expect(day30.querySelector('.mds-month-mark')).not.toBeNull();
    expect(day30.querySelector('.mds-month-square')).toBeNull();
    expect(day30.querySelectorAll(':scope .mds-month-dot').length).toBe(3);
  });

  it('the square geometry by tokens: side 44 (or cell − 4), radius.md, surface-well, the ring, the fill (§4.2)', () => {
    const css = readFileSync(join(__dirname, 'MonthGrid.css'), 'utf8');
    expect(css).toContain('inline-size: min(var(--mds-size-day-square), calc(100% - var(--mds-space-4)))');
    expect(css).toContain('aspect-ratio: 1');
    expect(css).toContain('border-radius: var(--mds-radius-md)');
    expect(css).toContain('background-color: var(--mds-color-surface-well)');
    expect(css).toMatch(/--square \.mds-month-cell-button--today \.mds-month-square[^{]*\{[^}]*var\(--mds-role-today-ring\)/s);
    expect(css).toMatch(/--square \.mds-month-cell-button--selected \.mds-month-square \{[^}]*var\(--mds-color-brand-anchor\)/s);
    expect(css).toMatch(/--square \.mds-month-dots--attention \.mds-month-dot \{[^}]*var\(--mds-role-dot-attention\)/s);
  });

  it('today rides body-strong inside the square (§4.2)', () => {
    const css = readFileSync(join(__dirname, 'MonthGrid.css'), 'utf8');
    expect(css).toMatch(
      /--square \.mds-month-cell-button--today \.mds-month-mark-number \{[^}]*var\(--mds-type-body-strong-weight\)/s,
    );
  });

  it('view mode + squares renders the static square with the dot inside (§4.1–4.2)', () => {
    const { container } = render(
      <MonthGrid month="11/2026" mode="view" cellShape="square" items={{ '27/11/2026': { attention: true } }} />,
    );
    const static27 = container.querySelector('.mds-month-cell-static[data-day="27/11/2026"]') as HTMLElement;
    expect(static27.querySelector('.mds-month-square')).not.toBeNull();
    expect(static27.querySelector('.mds-month-dots--attention')).not.toBeNull();
    expect(static27.querySelector('button')).toBeNull();
  });
});

describe('MonthGrid today prop (#36 — the repair round)', () => {
  it('the host may PIN today (ISO) — the ring shows in the pinned month, not the device\'s', () => {
    // the DEVICE clock walks on (a real December day) — the frozen
    // calendar's host pins its own «today»
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 11, 9, 12, 0, 0));
    try {
      const { container } = render(
        <MonthGrid month={NOVEMBER} mode="single" today="2026-11-27" />,
      );
      const todayCell = container.querySelector('[data-day="27/11/2026"]');
      expect(todayCell?.className).toContain('mds-month-cell-button--today');
      // and the DEVICE\'s own December day never rings in November
      expect(container.querySelector('.mds-month-cell-button--today')).toBe(todayCell);
    } finally {
      vi.useRealTimers();
    }
  });

  it('omitted (or unparseable): the DEVICE CLOCK exactly as before', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 11, 9, 12, 0, 0));
    try {
      // no prop: the device's December day is not in November — no ring
      const { container } = render(<MonthGrid month={NOVEMBER} mode="single" />);
      expect(container.querySelector('.mds-month-cell-button--today')).toBeNull();
      // an unparseable key falls back to the device clock too
      const { container: c2 } = render(
        <MonthGrid month="12/2026" mode="single" today="not-a-date" />,
      );
      const decToday = c2.querySelector('[data-day="09/12/2026"]');
      expect(decToday?.className).toContain('mds-month-cell-button--today');
    } finally {
      vi.useRealTimers();
    }
  });

  it('the invalid-month fallback anchors to the PINNED today\'s month', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 11, 9, 12, 0, 0));
    try {
      const { container } = render(
        <MonthGrid month="garbage" mode="view" today="2026-11-27" />,
      );
      // 30 November day-cells — the pinned month, not the device's December
      expect(container.querySelectorAll('.mds-month-mark-number')).toHaveLength(30);
    } finally {
      vi.useRealTimers();
    }
  });
});

describe('MonthGrid day names at 200% (the repair round, item 7)', () => {
  // The live defect (probe-month-names-200, both engines): the names
  // row had a FIXED 24 height while the names grew to 36px at 200% —
  // the glyphs painted 6px into the week rows below — and a wide name
  // («خميس» 64px at 200%) reshuffled the row's own 1fr columns off
  // their days. The browser proof rides probe-month-names-200.py; this
  // locks the CSS contract itself.
  it('the names row grows with the text: 24 is a minimum, never a cap', () => {
    const css = readFileSync(join(__dirname, 'MonthGrid.css'), 'utf8');
    const row = css.slice(css.indexOf('.mds-month-days {'));
    expect(row.slice(0, 160)).toContain('grid-template-columns: repeat(7, minmax(0, 1fr))');
    expect(row.slice(0, 160)).toContain('min-height: var(--mds-space-24)');
    expect(row.slice(0, 160)).not.toContain('\n  height:');
  });

  it('a name wider than its column wraps inside it — never a column reshuffle nor a painted neighbor', () => {
    const css = readFileSync(join(__dirname, 'MonthGrid.css'), 'utf8');
    const name = css.slice(css.indexOf('.mds-month-day-name {'));
    expect(name.slice(0, 800)).toContain('overflow-wrap: anywhere');
  });
});
