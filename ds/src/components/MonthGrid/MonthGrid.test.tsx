import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ar } from '../../i18n/ar';
import { MonthGrid } from './MonthGrid';
import { MonthGridStates } from './MonthGrid.states';
import type { MonthGridFoldHandle } from './MonthGrid.types';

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
    expect(css).toMatch(/--square \.mds-month-cell-button--selected \.mds-month-square \{[^}]*var\(--mds-role-chosen-bg\)/s);
    expect(css).toMatch(/--square \.mds-month-dots--attention \.mds-month-dot \{[^}]*var\(--mds-role-dot-attention\)/s);
  });

  it('today rides body-strong inside the square (§4.2)', () => {
    // #89-ب: the four body-strong declarations live in the shared class
    // (ds/src/strong-line.css — صنف مشترك، لا نسخ); this file must NOT
    // repeat them. The node carries the shared class when today.
    const css = readFileSync(join(__dirname, 'MonthGrid.css'), 'utf8');
    expect(css).not.toMatch(/--mds-type-body-strong-weight/s);
    const shared = readFileSync(join(__dirname, '../../strong-line.css'), 'utf8');
    expect(shared).toMatch(/var\(--mds-type-body-strong-weight\)/s);
    const { container } = render(
      <MonthGrid month={NOVEMBER} mode="single" cellShape="square" today="2026-11-27" />,
    );
    const btn = container.querySelector('.mds-month-cell-button--today .mds-month-mark-number');
    expect(btn).not.toBeNull();
    expect(btn?.className).toContain('mds-strong-line');
    expect(btn?.className).not.toContain('mds-type-body');
    const other = Array.from(
      container.querySelectorAll('.mds-month-cell-button:not(.mds-month-cell-button--today) .mds-month-mark-number'),
    )[0];
    expect(other?.className).toContain('mds-type-body');
    expect(other?.className).not.toContain('mds-strong-line');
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

describe('MonthGrid cellShape="plain" (DESIGN-STANDARD-4.0 K3.1)', () => {
  it('no fill and no border for any day: the number sits in its day-mark SPACE', () => {
    const { container } = render(
      <MonthGrid month={NOVEMBER} mode="view" cellShape="plain" items={{ '27/11/2026': 2 }} />,
    );
    const mark = container.querySelector('.mds-month-mark--plain') as HTMLElement;
    expect(mark).not.toBeNull();
    expect(mark.className).not.toContain('mds-month-square');
    // the SPACE is the day-mark box, drawn empty (the css holds the
    // anatomy: day-mark box, no background, transparent border lane)
    const css = readFileSync(join(__dirname, 'MonthGrid.css'), 'utf8');
    expect(css).toMatch(/--plain \.mds-month-mark--plain \{[^}]*inline-size: var\(--mds-size-day-mark\)/s);
    // K3.1: «بلا تعبئة ولا حد لأي يوم» — no fill at rest
    expect(css).toMatch(/--plain \.mds-month-mark--plain \{[^}]*background: none/s);
    // no border COLOR: the only border lane is the transparent slot
    // that keeps the today ring's width slot — never a visible one
    expect(css).toMatch(/--plain \.mds-month-mark--plain \{[^}]*border: var\(--mds-border-hairline\) solid transparent/s);
  });

  it('today rides the today-ring role, exactly as the circle\'s', () => {
    const { container } = render(
      <MonthGrid month={NOVEMBER} mode="single" cellShape="plain" value="30/11/2026" today="2026-11-27" />,
    );
    const todayMark = container.querySelector('.mds-month-cell-button--today .mds-month-mark--plain') as HTMLElement;
    expect(todayMark).not.toBeNull();
    const css = readFileSync(join(__dirname, 'MonthGrid.css'), 'utf8');
    expect(css).toMatch(/--plain \.mds-month-cell-button--today \.mds-month-mark--plain[^{]*\{[^}]*var\(--mds-role-today-ring\)/s);
    expect(css).toMatch(/--plain \.mds-month-cell-button--today \.mds-month-mark--plain[^{]*\{[^}]*var\(--mds-border-signal-line\)/s);
  });

  it('selected fills brand-anchor with the number on-anchor', () => {
    const { container } = render(
      <MonthGrid month={NOVEMBER} mode="single" cellShape="plain" value="30/11/2026" today="2026-11-27" />,
    );
    const selectedMark = container.querySelector('.mds-month-cell-button--selected .mds-month-mark--plain') as HTMLElement;
    expect(selectedMark).not.toBeNull();
    const css = readFileSync(join(__dirname, 'MonthGrid.css'), 'utf8');
    expect(css).toMatch(/--plain \.mds-month-cell-button--selected \.mds-month-mark--plain \{[^}]*var\(--mds-role-chosen-bg\)/s);
    expect(css).toMatch(/--plain \.mds-month-cell-button--selected \.mds-month-mark--plain \{[^}]*var\(--mds-role-chosen-ink\)/s);
  });

  it('the dots ONLY on days with items — a day with no items carries no dot row at all', () => {
    const { container } = render(
      <MonthGrid month={NOVEMBER} mode="view" cellShape="plain" items={{ '27/11/2026': 3 }} />,
    );
    const day27 = container.querySelector('.mds-month-cell-static[data-day="27/11/2026"]') as HTMLElement;
    const day28 = container.querySelector('.mds-month-cell-static[data-day="28/11/2026"]') as HTMLElement;
    expect(day27.querySelector('.mds-month-dots')).not.toBeNull();
    expect(day27.querySelectorAll('.mds-month-dot')).toHaveLength(3);
    // K3.1: «يوم بلا عناصر بلا نقطة» — no dot NODE at all, not an empty track
    expect(day28.querySelector('.mds-month-dots')).toBeNull();
  });
});

describe('MonthGrid collapsible + collapsed (DESIGN-STANDARD-4.0 K3.2)', () => {
  it('the handle: a real button under the grid, aria-expanded, named by the standard\'s words', () => {
    const { container } = render(<MonthGrid month={NOVEMBER} mode="single" collapsible />);
    const handle = container.querySelector('.mds-month-collapse') as HTMLButtonElement;
    expect(handle).not.toBeNull();
    expect(handle.tagName).toBe('BUTTON');
    expect(handle.getAttribute('aria-expanded')).toBe('true');
    expect(handle.getAttribute('aria-label')).toBe('اطوِ إلى أسبوع');
    // the bar: handle-width × handle-height in color.handle
    expect(handle.querySelector('.mds-month-collapse-bar')).not.toBeNull();
    const css = readFileSync(join(__dirname, 'MonthGrid.css'), 'utf8');
    expect(css).toMatch(/\.mds-month-collapse \{[^}]*min-height: var\(--mds-size-touch-min\)/s);
    expect(css).toMatch(/\.mds-month-collapse-bar \{[^}]*var\(--mds-size-handle-width\)/s);
    expect(css).toMatch(/\.mds-month-collapse-bar \{[^}]*var\(--mds-color-handle\)/s);
  });

  it('pressing the handle collapses: the name flips, aria-expanded flips, onCollapsedChange fires', () => {
    const onCollapsedChange = vi.fn();
    const { container } = render(
      <MonthGrid month={NOVEMBER} mode="single" collapsible onCollapsedChange={onCollapsedChange} />,
    );
    const handle = container.querySelector('.mds-month-collapse') as HTMLButtonElement;
    press(handle);
    expect(onCollapsedChange).toHaveBeenCalledWith(true);
    expect(handle.getAttribute('aria-label')).toBe('اعرض الشهر كاملاً');
    expect(handle.getAttribute('aria-expanded')).toBe('false');
    press(handle);
    expect(onCollapsedChange).toHaveBeenLastCalledWith(false);
    expect(handle.getAttribute('aria-label')).toBe('اطوِ إلى أسبوع');
  });

  it('the collapsed strip: the SELECTED day\'s week alone, in WeekStrip\'s own cell height', () => {
    const { container } = render(
      <MonthGrid month={NOVEMBER} mode="single" cellShape="plain" collapsible collapsed value="16/11/2026" today="2026-11-27" />,
    );
    // the grid carries the collapsed class
    const grid = container.querySelector('.mds-month-grid') as HTMLElement;
    expect(grid.className).toContain('mds-month-grid--collapsed');
    // ONE week row — the selected day's (16/11/2026 sits in week 3)
    const weeks = container.querySelectorAll('.mds-month-week');
    expect(weeks).toHaveLength(1);
    expect(weeks[0].className).toContain('mds-month-week--collapsed');
    expect(weeks[0].querySelector('[data-day="16/11/2026"]')).not.toBeNull();
    // WeekStrip's own anatomy: size.weekstrip-cell height rides the row
    const css = readFileSync(join(__dirname, 'MonthGrid.css'), 'utf8');
    expect(css).toMatch(/\.mds-month-week--collapsed \{[^}]*var\(--mds-size-weekstrip-cell-56\)/s);
    // today (27) is NOT in the selected week — the strip keeps only week 3
    expect(weeks[0].querySelector('[data-day="27/11/2026"]')).toBeNull();
  });

  it('collapsed with no selection rides TODAY\'s week', () => {
    const { container } = render(
      <MonthGrid month={NOVEMBER} mode="single" cellShape="plain" collapsible collapsed today="2026-11-27" />,
    );
    const weeks = container.querySelectorAll('.mds-month-week');
    expect(weeks).toHaveLength(1);
    expect(weeks[0].querySelector('[data-day="27/11/2026"]')).not.toBeNull();
  });

  it('the host OWNS the state: controlled collapsed stays until the host flips it', () => {
    const onCollapsedChange = vi.fn();
    const { container, rerender } = render(
      <MonthGrid month={NOVEMBER} mode="single" collapsible collapsed={false} onCollapsedChange={onCollapsedChange} />,
    );
    const handle = container.querySelector('.mds-month-collapse') as HTMLButtonElement;
    press(handle);
    expect(onCollapsedChange).toHaveBeenCalledWith(true);
    // the host has not stored it yet — the grid itself stays open
    expect(container.querySelectorAll('.mds-month-week').length).toBeGreaterThan(1);
    // the host stores and passes it — the grid follows
    rerender(<MonthGrid month={NOVEMBER} mode="single" collapsible collapsed onCollapsedChange={onCollapsedChange} />);
    expect(container.querySelectorAll('.mds-month-week')).toHaveLength(1);
  });

  it('the transition rides clip-path + transform only — no width/height/top in any frame (M4)', () => {
    const css = readFileSync(join(__dirname, 'MonthGrid.css'), 'utf8');
    const bodyStart = css.indexOf('.mds-month-body {');
    const bodyEnd = css.indexOf('.mds-month-grid--collapsed .mds-month-body');
    const body = css.slice(bodyStart, bodyEnd);
    expect(body).toContain('transition: clip-path');
    expect(body).not.toContain('height');
    expect(body).not.toContain('width');
    // reduced motion: the standard's own rule — the swap is instant
    // (the LAST reduced-motion block in the file is the collapse's own)
    const lastReduced = css.lastIndexOf('@media (prefers-reduced-motion: reduce)');
    const reducedBlock = css.slice(lastReduced, lastReduced + 400);
    expect(reducedBlock).toContain('transition: none');
  });
});

describe('القرار 73أ (العين الجديدة): الشهر المضغوط — صفوف plain على درجة weekstrip-cell-44 فوق 360، و48 تحت (حراسة البعدين)', () => {
  it('the plain strip compacts to 44 per row from 360 up — the same rung the collapsed week strip reads', () => {
    // Measured before (390×844, the orders screen): the month block 314
    // (names 24 + 5×48 + the 48 handle) and the selected day's first
    // order ended at 760 of a 779 fold — 19px of luck, 7px on 384. The
    // decision's compact month rides WeekStrip's own compact rung
    // (size.weekstrip-cell-44) so the month and the collapsed week read
    // one calendar system.
    const css = readFileSync(join(__dirname, 'MonthGrid.css'), 'utf8');
    expect(css).toMatch(
      /@media \(min-width: 22\.5rem\) \{\s*\.mds-month-grid--plain \.mds-month-cell,[^}]*\.mds-month-grid--plain \.mds-month-cell-button,[^}]*\.mds-month-grid--plain \.mds-month-cell-static \{[^}]*min-height:\s*var\(--mds-size-weekstrip-cell-44\)/s,
    );
  });

  it('the 320 guard: the plain strip keeps the touch-min 48 row below the media gate (a 41px-wide cell may not shrink on BOTH axes)', () => {
    const css = readFileSync(join(__dirname, 'MonthGrid.css'), 'utf8');
    // the compact rule lives ONLY inside the ≥22.5rem media block
    const gate = css.indexOf('@media (min-width: 22.5rem)');
    const before = css.slice(0, gate);
    expect(before).not.toMatch(/\.mds-month-grid--plain \.mds-month-cell[^{]*\{[^}]*weekstrip-cell-44/s);
    // the base cell rule (outside any media) still floors at touch-min
    expect(before).toMatch(/\.mds-month-cell \{[^}]*min-height:\s*var\(--mds-size-touch-min\)/s);
  });

  it('the collapsed week strip keeps its OWN 56 rung — the compact month never touches it', () => {
    const css = readFileSync(join(__dirname, 'MonthGrid.css'), 'utf8');
    expect(css).toMatch(/\.mds-month-week--collapsed \{[^}]*var\(--mds-size-weekstrip-cell-56\)/s);
  });
});

describe('MonthGrid collapseProgress — الطي المتتبع بالإصبع (البند 157، القرار 73أ)', () => {
  /* November 2026 (rows: 1-7, 8-14, 15-21, 22-28, 29-30), the selected
     day 16/11/2026 rides week 2 (15-21) — the anchor. The fold ladder
     depth D=2: rank 0 = the two EDGE rows (0 and 4) fold first (the
     reference's own mid frame: the rows clip and fade from BOTH edges
     together), rank 1 = rows 1 and 3, and the anchor week never folds. */
  const SELECTED = '16/11/2026';

  it('0 and 1 are TODAY\'S anatomy exactly: no collapsing class, no fold plumbing on the rows', () => {
    pinToday();
    const { container: openTree } = render(
      <MonthGrid month={NOVEMBER} mode="single" cellShape="plain" collapsible value={SELECTED} today="2026-11-27" collapseProgress={0} />,
    );
    const openGrid = openTree.querySelector('.mds-month-grid') as HTMLElement;
    expect(openGrid.className).not.toContain('mds-month-grid--collapsing');
    expect(openGrid.className).not.toContain('mds-month-grid--collapsed');
    expect(openGrid.getAttribute('data-collapse-progress')).toBe('0');
    expect(openTree.querySelectorAll('.mds-month-week')).toHaveLength(5);
    expect(openTree.querySelector('.mds-month-week--anchor, .mds-month-week--folding, .mds-month-week--folded')).toBeNull();

    const { container: shutTree } = render(
      <MonthGrid month={NOVEMBER} mode="single" cellShape="plain" collapsible value={SELECTED} today="2026-11-27" collapseProgress={1} />,
    );
    const shutGrid = shutTree.querySelector('.mds-month-grid') as HTMLElement;
    expect(shutGrid.className).toContain('mds-month-grid--collapsed');
    expect(shutGrid.className).not.toContain('mds-month-grid--collapsing');
    expect(shutGrid.getAttribute('data-collapse-progress')).toBe('1');
    expect(shutTree.querySelectorAll('.mds-month-week')).toHaveLength(1);
    expect(shutTree.querySelector('.mds-month-week--collapsed')).not.toBeNull();
    expect(shutTree.querySelector('[data-day="16/11/2026"]')).not.toBeNull();
  });

  it('the mid ladder at 0.5: the far edge rows fully folded, the near rows open, the anchor week growing — all rows still mounted', () => {
    pinToday();
    const { container } = render(
      <MonthGrid month={NOVEMBER} mode="single" cellShape="plain" collapsible value={SELECTED} today="2026-11-27" collapseProgress={0.5} />,
    );
    const grid = container.querySelector('.mds-month-grid') as HTMLElement;
    expect(grid.className).toContain('mds-month-grid--collapsing');
    expect(grid.className).not.toContain('mds-month-grid--collapsed');
    expect(grid.style.getPropertyValue('--mds-month-progress')).toBe('0.5');
    const rows = Array.from(container.querySelectorAll('.mds-month-week'));
    expect(rows).toHaveLength(5);
    expect(rows[0].className).toContain('mds-month-week--folded');
    expect(rows[4].className).toContain('mds-month-week--folded');
    expect(rows[1].className).not.toContain('mds-month-week--folding');
    expect(rows[1].className).not.toContain('mds-month-week--folded');
    expect(rows[3].className).not.toContain('mds-month-week--folding');
    expect(rows[2].className).toContain('mds-month-week--anchor');
    // the folded rows leave the tab order (visibility hidden), not unmounted ghosts
    expect((rows[0] as HTMLElement).style.getPropertyValue('--mds-month-fold')).toBe('');
  });

  it('the partial rung at 0.25: the edge rows ride the fold fraction 0.5, the anchor keeps its seat', () => {
    pinToday();
    const { container } = render(
      <MonthGrid month={NOVEMBER} mode="single" cellShape="plain" collapsible value={SELECTED} today="2026-11-27" collapseProgress={0.25} />,
    );
    const rows = Array.from(container.querySelectorAll('.mds-month-week'));
    expect(rows[0].className).toContain('mds-month-week--folding');
    expect((rows[0] as HTMLElement).style.getPropertyValue('--mds-month-fold')).toBe('0.5');
    expect(rows[4].className).toContain('mds-month-week--folding');
    expect((rows[4] as HTMLElement).style.getPropertyValue('--mds-month-fold')).toBe('0.5');
    expect(rows[2].className).toContain('mds-month-week--anchor');
    expect(rows[1].className).not.toContain('mds-month-week--folding');
  });

  it('the ladder obeys the clamp: 1.5 draws the strip, -0.5 draws the month', () => {
    pinToday();
    const { container: overTree } = render(
      <MonthGrid month={NOVEMBER} mode="single" value={SELECTED} today="2026-11-27" collapsible collapseProgress={1.5} />,
    );
    expect(overTree.querySelectorAll('.mds-month-week')).toHaveLength(1);
    expect(overTree.querySelector('.mds-month-grid')?.getAttribute('data-collapse-progress')).toBe('1');
    const { container: underTree } = render(
      <MonthGrid month={NOVEMBER} mode="single" value={SELECTED} today="2026-11-27" collapsible collapseProgress={-0.5} />,
    );
    expect(underTree.querySelectorAll('.mds-month-week')).toHaveLength(5);
    expect(underTree.querySelector('.mds-month-grid')?.getAttribute('data-collapse-progress')).toBe('0');
  });

  it('the component does not own the gesture: the handle keeps the K3.2 host contract mid-fold', () => {
    pinToday();
    const onCollapsedChange = vi.fn();
    const { container } = render(
      <MonthGrid month={NOVEMBER} mode="single" cellShape="plain" collapsible collapsed={false} onCollapsedChange={onCollapsedChange}
        value={SELECTED} today="2026-11-27" collapseProgress={0.5} />,
    );
    const handle = container.querySelector('.mds-month-collapse') as HTMLButtonElement;
    // the SEMANTIC state stays the host's (false mid-drag) — the drawing is the progress's
    expect(handle.getAttribute('aria-expanded')).toBe('true');
    press(handle);
    expect(onCollapsedChange).toHaveBeenCalledWith(true);
  });

  it('the CSS contract: the ladder rides tokens BY NAME — clip + fade on the folding rows, the anchor grows toward the strip, no raw px', () => {
    const css = readFileSync(join(__dirname, 'MonthGrid.css'), 'utf8');
    const start = css.indexOf('البند 157');
    expect(start).toBeGreaterThan(0);
    const section = css.slice(start);
    // the folding row: height from the row rung, clip + fade — every value a token name
    expect(section).toMatch(/--folding[^{]*\{[^}]*block-size:\s*calc\(var\(--mds-month-row-h[^)]*\)\s*\*\s*\(1 - var\(--mds-month-fold/s);
    expect(section).toMatch(/--folding[^{]*\{[^}]*overflow: hidden/s);
    expect(section).toMatch(/--folding[^{]*\{[^}]*opacity:\s*calc\(1 - var\(--mds-month-fold/s);
    // the anchor grows toward WeekStrip's own rung — by name, never beyond it
    expect(section).toMatch(/--anchor[^{]*\{[\s\S]*?min-block-size:\s*calc\([\s\S]*?var\(--mds-month-row-h\)[\s\S]*?var\(--mds-size-weekstrip-cell-56\)[\s\S]*?var\(--mds-month-progress\)[\s\S]*?\}/s);
    // the folded row leaves the tab order and the layout
    expect(section).toMatch(/--folded[^{]*\{[^}]*visibility:\s*hidden/s);
    // the row rung itself: touch-min at large, WeekStrip's 44 for the plain strip from 360 up
    expect(section).toMatch(/--mds-month-row-h:\s*var\(--mds-size-touch-min\)/);
    expect(section).toMatch(/min-width: 22\.5rem[^}]*--collapsing[^{]*--plain[^{]*\{[^}]*--mds-month-row-h:\s*var\(--mds-size-weekstrip-cell-44\)/s);
    // no internal motion anywhere in the tracked fold — the host's finger is the animation
    expect(section).not.toContain('transition');
    expect(section).not.toContain('animation');
    expect(section).not.toMatch(/\b\d+px\b/);
  });
});

/** MICRO-ORDERS-CALENDAR-1.0 — cellShape="tile" + the fold by clipping
 *  (أ2/أ3/ب2/ب3/ج5). The fixed fold geometry: jsdom reports every
 *  offsetHeight as 0, so the fold block pins the row rung (44 — the
 *  tile cell's own) on the prototype for the measurements, exactly as
 *  the browser would measure the live row. */
describe('MonthGrid tile — MICRO-ORDERS-CALENDAR-1.0 (أ2/أ3)', () => {
  it('the tile: the number at the top and the dot track ALWAYS reserved — every number on one line (أ2)', () => {
    pinToday();
    const { container } = render(
      <MonthGrid month={NOVEMBER} mode="view" cellShape="tile" items={{ '20/11/2026': 2 }} />,
    );
    const day20 = container.querySelector('[data-day="20/11/2026"]') as HTMLElement;
    const day21 = container.querySelector('[data-day="21/11/2026"]') as HTMLElement;
    const tile20 = day20.querySelector('.mds-month-tile') as HTMLElement;
    expect(tile20).not.toBeNull();
    expect(tile20.querySelector('.mds-month-mark-number')?.textContent).toBe('20');
    expect(tile20.querySelector('.mds-month-dots')).not.toBeNull();
    // أ2: the track stays even without a dot — the number never shifts
    expect(day21.querySelector('.mds-month-tile .mds-month-dots')).not.toBeNull();
    expect(day21.querySelector('.mds-month-dot')).toBeNull();
  });

  it('ONE dot whatever the count — 9 orders draw one dot, in role.dot-attention for the late day (أ2/أ3)', () => {
    pinToday();
    const { container } = render(
      <MonthGrid
        month={NOVEMBER}
        mode="view"
        cellShape="tile"
        items={{ '20/11/2026': { count: 9 }, '27/11/2026': { attention: true } }}
      />,
    );
    const day20 = container.querySelector('[data-day="20/11/2026"]') as HTMLElement;
    expect(day20.querySelectorAll('.mds-month-dot')).toHaveLength(1);
    expect(day20.querySelector('.mds-month-dots')?.className).not.toContain('mds-month-dots--attention');
    const day27 = container.querySelector('[data-day="27/11/2026"]') as HTMLElement;
    expect(day27.querySelectorAll('.mds-month-dot')).toHaveLength(1);
    expect(day27.querySelector('.mds-month-dots')?.className).toContain('mds-month-dots--attention');
  });

  it('selected fills its tile brand-anchor, the number and dot on-anchor (أ3 state 4) — CSS contract', () => {
    const css = readFileSync(join(__dirname, 'MonthGrid.css'), 'utf8');
    expect(css).toMatch(/--tile \.mds-month-cell-button--selected \.mds-month-tile \{[^}]*var\(--mds-role-chosen-bg\)/s);
    expect(css).toMatch(/--tile \.mds-month-cell-button--selected \.mds-month-tile \{[^}]*var\(--mds-role-chosen-ink\)/s);
    expect(css).toMatch(/--tile \.mds-month-cell-button--selected \.mds-month-dot \{[^}]*var\(--mds-role-chosen-ink\)/s);
  });

  it('today rides the terracotta ring OUTSIDE the tile (state 5), staying when today is selected (state 6)', () => {
    const css = readFileSync(join(__dirname, 'MonthGrid.css'), 'utf8');
    expect(css).toMatch(
      /--tile \.mds-month-cell-button--today \.mds-month-tile \{[^}]*box-shadow: 0 0 0 var\(--mds-border-signal-line\) var\(--mds-role-today-ring\)/s,
    );
    // state 6 needs no separate rule: the box-shadow and the fill ride
    // different properties — both draw at once
    pinToday();
    const { container } = render(
      <MonthGrid month={NOVEMBER} mode="single" cellShape="tile" value="27/11/2026" today="2026-11-27" />,
    );
    const both = container.querySelector('[data-day="27/11/2026"]') as HTMLElement;
    expect(both.className).toContain('mds-month-cell-button--today');
    expect(both.className).toContain('mds-month-cell-button--selected');
  });

  it('the press states ride surface-pressed / brand-anchor-pressed (state 9) and the focus ring INSIDE the tile (state 10)', () => {
    const css = readFileSync(join(__dirname, 'MonthGrid.css'), 'utf8');
    expect(css).toMatch(/--tile \.mds-month-cell-button--pressed \.mds-month-tile,[^{]*\{[^}]*var\(--mds-role-pressed-on-surface\)/s);
    expect(css).toMatch(/--selected\.mds-month-cell-button--pressed \.mds-month-tile,[^{]*\{[^}]*var\(--mds-role-chosen-pressed\)/s);
    expect(css).toMatch(
      /--tile \.mds-month-cell-button:focus-visible \.mds-month-tile \{[^}]*outline-offset: calc\(-1 \* var\(--mds-border-focus-ring-offset\)\)/s,
    );
  });

  it('the adjacent-month days of the selected week render their own numbers gray at the fold\'s opacity; every other out-of-month cell is NOTHING (أ3 states 7/8)', () => {
    pinToday();
    const { container } = render(
      <MonthGrid month="12/2026" mode="single" cellShape="tile" value="31/12/2026" today="2026-12-22" />,
    );
    // the selected week (the last): 27–31/12 + 1–2/1/2027 — seven tiles
    const jan1 = container.querySelector('[data-day="01/01/2027"]') as HTMLElement;
    const jan2 = container.querySelector('[data-day="02/01/2027"]') as HTMLElement;
    expect(jan1).not.toBeNull();
    expect(jan1.textContent).toContain('1');
    expect(jan1.className).toContain('mds-month-cell-button--adjacent');
    expect(jan2.className).toContain('mds-month-cell-button--adjacent');
    // the first week's 29–30/11 are NOT the anchor: no tile, no number, no touch (state 8)
    const nov30 = container.querySelector('[data-day="30/11/2026"]');
    expect(nov30).toBeNull();
    const firstRow = container.querySelector('.mds-month-week') as HTMLElement;
    expect((firstRow.children[0] as HTMLElement).className).toContain('mds-month-cell--empty');
    // the CSS contract: gray at the fold's own opacity, not touchable
    // except at the full fold (ب2)
    const css = readFileSync(join(__dirname, 'MonthGrid.css'), 'utf8');
    expect(css).toMatch(/--tile \.mds-month-cell-button--adjacent \{[^}]*var\(--mds-color-text-secondary\)/s);
    expect(css).toMatch(/--tile \.mds-month-cell-button--adjacent \{[^}]*opacity: var\(--mds-month-p, 0\)/s);
    expect(css).toMatch(/--tile\[data-fold-week\] \.mds-month-cell-button--adjacent \{[^}]*pointer-events: auto/s);
  });

  it('the tile\'s cell name: the date, the weekday, today, «مختار», the orders count, and the late word (ج5)', () => {
    pinToday();
    const { container } = render(
      <MonthGrid
        month={NOVEMBER}
        mode="single"
        cellShape="tile"
        value="27/11/2026"
        today="2026-11-27"
        items={{ '27/11/2026': { attention: true, count: 9 } }}
      />,
    );
    const day27 = container.querySelector('[data-day="27/11/2026"]') as HTMLButtonElement;
    expect(day27.getAttribute('aria-label'))
      .toBe('27 تشرين الثاني، جمعة، اليوم، مختار، 9 طلبات، فيه طلبات متأخرة');
  });

  it('the fold handle: a real button named by the standard, the 24 zone — and NOTHING below the fold edge (أ1-5/ب3-2)', () => {
    pinToday();
    const onToggle = vi.fn();
    const { container } = render(
      <MonthGrid month={NOVEMBER} mode="single" cellShape="tile" onToggle={onToggle} today="2026-11-27" />,
    );
    const handle = container.querySelector('.mds-month-collapse') as HTMLButtonElement;
    expect(handle.tagName).toBe('BUTTON');
    expect(handle.getAttribute('aria-label')).toBe('اطوِ إلى أسبوع');
    expect(handle.getAttribute('aria-expanded')).toBe('true');
    press(handle);
    expect(onToggle).toHaveBeenCalledTimes(1);
    const css = readFileSync(join(__dirname, 'MonthGrid.css'), 'utf8');
    expect(css).toMatch(/--tile \.mds-month-collapse \{[^}]*block-size: var\(--mds-space-24\)/s);
    // ب3-2 — the ROOT clips at the fold edge (the handle's translated
    // hairline = root height − c): what sits below paints nothing and
    // catches no touch at every fold degree — the week mode's void fix.
    expect(css).toMatch(/--tile \{[^}]*clip-path: inset\(0 0 var\(--mds-month-clip, 0\) 0\)/s);
    // NO continuation below the fold edge: the owner's elementFromPoint
    // ruling — the day title's middle stays the title's own hits, so the
    // old invisible 24 extension under the handle is GONE by design.
    expect(css).not.toMatch(/collapse--fold::after/s);
    // the root reserves the handle zone's height (ب3-2: the full month stays)
    expect(css).toMatch(/\.mds-month-grid--tile \{[^}]*padding-block-end: var\(--mds-space-24\)/s);
  });

  it('the fold API: setFold writes the clip, the ratio, the shared shift and the handle\'s shift; data-fold-week and the handle\'s aria flip at the full fold (ب2/ج5)', () => {
    pinToday();
    const heightSpy = vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(44);
    try {
      const foldRef: { current: MonthGridFoldHandle | null } = { current: null };
      const view = render(
        <MonthGrid
          month={NOVEMBER}
          mode="single"
          cellShape="tile"
          value="27/11/2026"
          today="2026-11-27"
          foldRef={foldRef}
        />,
      );
      const container = view.container;
      const root = container.querySelector('.mds-month-grid') as HTMLElement;
      const handle = foldRef.current!;
      // November 2026: 5 weeks → D = 4 × 44 = 176; the selected 27/11 sits in row 3
      expect(handle.foldDistance()).toBe(176);
      handle.setFold(88);
      expect(root.style.getPropertyValue('--mds-month-clip')).toBe('88px');
      expect(root.style.getPropertyValue('--mds-month-p')).toBe('0.5');
      expect(root.style.getPropertyValue('--mds-month-shift')).toBe('-66px');
      expect(root.style.getPropertyValue('--mds-month-handle-shift')).toBe('-88px');
      expect(root.hasAttribute('data-fold-week')).toBe(false);
      const handleEl = container.querySelector('.mds-month-collapse') as HTMLElement;
      expect(handleEl.getAttribute('aria-label')).toBe('اطوِ إلى أسبوع');
      expect(handleEl.getAttribute('aria-expanded')).toBe('true');
      handle.setFold(176);
      expect(root.hasAttribute('data-fold-week')).toBe(true);
      expect(handle.isFolded()).toBe(true);
      expect(handleEl.getAttribute('aria-label')).toBe('اعرض الشهر كاملاً');
      expect(handleEl.getAttribute('aria-expanded')).toBe('false');
      // the clamp: beyond D draws D, and below 0 draws 0
      handle.setFold(999);
      expect(root.style.getPropertyValue('--mds-month-clip')).toBe('176px');
      handle.setFold(-10);
      expect(root.style.getPropertyValue('--mds-month-clip')).toBe('0px');
      expect(handle.root()).toBe(root);

      /* Coordinator point 3: the month changes while the fold holds —
       * 12/2026 (5 weeks, D 176) folded to the week, then 2/2026 (4
       * weeks, D 132). The grid re-renders with the new geometry and the
       * LAST drawn fold re-draws CLAMPED to the new D in the same
       * commit (م3: no half fold) — not the stale clip of the month
       * that just left. */
      handle.setFold(176);
      expect(root.style.getPropertyValue('--mds-month-clip')).toBe('176px');
      view.rerender(
        <MonthGrid
          month="02/2026"
          mode="single"
          cellShape="tile"
          value="01/02/2026"
          today="2026-11-27"
          foldRef={foldRef}
        />,
      );
      const rootAfter = foldRef.current!.root() as HTMLElement;
      expect(foldRef.current!.foldDistance()).toBe(132);
      expect(rootAfter.style.getPropertyValue('--mds-month-clip')).toBe('132px');
      // still the week fold — data-fold-week holds (no half fold)
      expect(foldRef.current!.isFolded()).toBe(true);
      // and the growth the other way: 1/2027 (6 weeks, D 220) — the
      // drawn clip re-clamps to the last drawn px (132 → mid fold of
      // the taller month), the drawn state consistent with what was
      // last on screen
      view.rerender(
        <MonthGrid
          month="01/2027"
          mode="single"
          cellShape="tile"
          value="15/01/2027"
          today="2026-11-27"
          foldRef={foldRef}
        />,
      );
      expect(foldRef.current!.foldDistance()).toBe(220);
      const rootJan = foldRef.current!.root() as HTMLElement;
      expect(rootJan.style.getPropertyValue('--mds-month-clip')).toBe('132px');
      expect(foldRef.current!.isFolded()).toBe(false);
      // the anchor row change (the selection moved to 15/1's row 2)
      // re-draws the shared shift with the new anchor:
      // 132/220 = 0.6 → −0.6 × 2 × 44 = −52.8
      expect(rootJan.style.getPropertyValue('--mds-month-shift')).toBe('-52.8px');
    } finally {
      heightSpy.mockRestore();
    }
  });

  it('the arrow walk skips the adjacent days outside the week fold and reaches them at the full fold (ج5/م4)', () => {
    pinToday();
    const heightSpy = vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(44);
    try {
      const foldRef: { current: MonthGridFoldHandle | null } = { current: null };
      const { container } = render(
        <MonthGrid month="12/2026" mode="single" cellShape="tile" value="31/12/2026" today="2026-12-22" foldRef={foldRef} />,
      );
      const root = container.querySelector('.mds-month-grid') as HTMLElement;
      const dec31 = container.querySelector('[data-day="31/12/2026"]') as HTMLElement;
      const jan1 = container.querySelector('[data-day="01/01/2027"]') as HTMLElement;
      dec31.focus();
      // at the open month the adjacent 1/1 is outside the walk — the focus stays
      fireEvent.keyDown(root, { key: 'ArrowLeft' });
      expect(document.activeElement).toBe(dec31);
      // at the full fold the same key lands on it — «و1 و2 من يناير رماديان ويُضغطان» (م4)
      // (the fold flip mirrors into React state, so it is wrapped in act)
      act(() => {
        foldRef.current!.setFold(176);
      });
      dec31.focus();
      fireEvent.keyDown(root, { key: 'ArrowLeft' });
      expect(document.activeElement).toBe(jan1);
    } finally {
      heightSpy.mockRestore();
    }
  });

  it('the adjacent days are disabled off the full fold and enabled at it — the untouchable day is never an enabled button (DIAGNOSIS 204)', () => {
    pinToday();
    const heightSpy = vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(44);
    try {
      const foldRef: { current: MonthGridFoldHandle | null } = { current: null };
      const { container } = render(
        <MonthGrid month="12/2026" mode="single" cellShape="tile" value="31/12/2026" today="2026-12-22" foldRef={foldRef} />,
      );
      const jan1 = container.querySelector('[data-day="01/01/2027"]') as HTMLButtonElement;
      const jan2 = container.querySelector('[data-day="02/01/2027"]') as HTMLButtonElement;
      const dec31 = container.querySelector('[data-day="31/12/2026"]') as HTMLButtonElement;
      // the open month: invisible and untouchable (pointer-events: none, opacity 0)
      // — so disabled in the DOM too; the in-month day beside them is not
      expect(jan1.disabled).toBe(true);
      expect(jan2.disabled).toBe(true);
      expect(dec31.disabled).toBe(false);
      act(() => {
        foldRef.current!.setFold(176);
      });
      // the full fold: «و1 و2 من يناير رماديان ويُضغطان» (م4) — enabled again
      expect(jan1.disabled).toBe(false);
      expect(jan2.disabled).toBe(false);
      act(() => {
        foldRef.current!.setFold(0);
      });
      expect(jan1.disabled).toBe(true);
      // the disabled colour is the one disabled colour, not the state's own
      // text-secondary (the rule outranks the cell's :disabled otherwise)
      const css = readFileSync(join(__dirname, 'MonthGrid.css'), 'utf8');
      expect(css).toMatch(/--tile \.mds-month-cell-button--adjacent:disabled \{[^}]*var\(--mds-color-disabled-fg\)/s);
    } finally {
      heightSpy.mockRestore();
    }
  });

  it('the fold\'s CSS contract: the clip on the static body, the one shared shift on the week rows, no transition on the finger-driven handle (ب3-2/ب3-6)', () => {
    const css = readFileSync(join(__dirname, 'MonthGrid.css'), 'utf8');
    const start = css.indexOf('MICRO-ORDERS-CALENDAR-1.0');
    const end = css.indexOf('K3.2 — the collapse');
    const section = css.slice(start, end);
    expect(section).toMatch(/--tile \.mds-month-body--fold \{[^}]*clip-path: inset\(0 0 var\(--mds-month-clip, 0\) 0\)/s);
    expect(section).toMatch(/--tile \.mds-month-week \{[^}]*transform: translateY\(var\(--mds-month-shift, 0\)\)/s);
    expect(section).toMatch(/--tile \.mds-month-collapse \{[^}]*transition: none/s);
    expect(section).toMatch(/--tile \.mds-month-collapse \{[^}]*transform: translateY\(var\(--mds-month-handle-shift, 0\)\)/s);
    // the tile itself: the cell minus 2 a side, radius.sm on surface — no border, no shadow
    expect(section).toMatch(/--tile \.mds-month-tile \{[^}]*margin: var\(--mds-space-2\)/s);
    expect(section).toMatch(/--tile \.mds-month-tile \{[^}]*border-radius: var\(--mds-radius-sm\)/s);
    expect(section).toMatch(/--tile \.mds-month-tile \{[^}]*background-color: var\(--mds-color-surface\)/s);
    // no raw px in the tile section — every size rides its token
    expect(section).not.toMatch(/\b\d+px\b/);
  });
});

describe('MonthGrid — جولة المكوّنات (أمر المالك، البند 3): خيار الحافة', () => {
  it('bleed: الشبكة تخرج space-2 من كل جانب — صنف على الجذر وقاعدة في CSS المكوّن', () => {
    const { container, rerender } = render(<MonthGrid month="11/2026" mode="view" />);
    expect(container.querySelector('.mds-month-grid--bleed')).toBeNull();
    rerender(<MonthGrid month="11/2026" mode="view" bleed />);
    expect(container.querySelector('.mds-month-grid.mds-month-grid--bleed')).not.toBeNull();
    const css = readFileSync(join(__dirname, 'MonthGrid.css'), 'utf8');
    expect(css).toMatch(/\.mds-month-grid--bleed \{\s*margin-inline: calc\(-1 \* var\(--mds-space-2\)\);\s*\}/);
  });
});

describe('R4/4 (جولة الإصلاح 31/12/2026): أسماء الأيام لا تنكسر على خط 200%', () => {
  it('the day name grows with the phone font until it fills its column, then stops (the approved tab-bar technique)', async () => {
    const { readFileSync } = await import('node:fs');
    const { join } = await import('node:path');
    const css = readFileSync(join(__dirname, 'MonthGrid.css'), 'utf8');
    const block = css.match(/\n\.mds-month-day-name \{[\s\S]*?\n\}/)?.[0] ?? '';
    const row = css.match(/\n\.mds-month-days \{[\s\S]*?\n\}/)?.[0] ?? '';
    expect(row).toContain('container-type: inline-size');
    expect(block).toMatch(/font-size:\s*min\(var\(--mds-type-micro-size\), 5\.1cqi\)/);
    expect(block).toMatch(/line-height:\s*min\(var\(--mds-type-micro-line\), 5\.1cqi\)/);
  });
});
