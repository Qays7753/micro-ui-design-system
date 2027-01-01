import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ar } from '../../i18n/ar';
import { WeekStrip } from './WeekStrip';

const WEEK = [
  { date: '2026-11-22', items: 1 },
  { date: '2026-11-23', items: 2 },
  { date: '2026-11-24' },
  { date: '2026-11-25', items: 3 },
  { date: '2026-11-26', items: 5 },
  { date: '2026-11-27', items: 3 },
  { date: '2026-11-28' },
];

describe('WeekStrip (BATCH2-SPECS §3.2)', () => {
  it('renders the seven days ordered from weekStart (الأحد أولًا)', () => {
    render(<WeekStrip items={WEEK} />);
    // 22/11/2026 is a Sunday (owner-corrected data: the week runs 22..28)
    const first = screen.getAllByRole('radio')[0];
    expect(first.getAttribute('aria-label')).toContain(ar['day.0'].text);
  });

  it('no leading zero in the date number (ق2)', () => {
    render(<WeekStrip items={WEEK} />);
    const marks = document.querySelectorAll('.mds-week-strip-mark');
    expect([...marks].map((m) => m.textContent)).toEqual(['22', '23', '24', '25', '26', '27', '28']);
  });

  it('today ring class only on the today cell (ق3)', () => {
    render(<WeekStrip items={WEEK} today="2026-11-27" />);
    const todayCells = document.querySelectorAll('.mds-week-strip-day--today');
    expect(todayCells.length).toBe(1);
    expect(todayCells[0].querySelector('.mds-week-strip-mark')?.textContent).toBe('27');
  });

  it('selected fills the circle; today ring stays when selected', () => {
    render(<WeekStrip items={WEEK} value="2026-11-27" today="2026-11-27" />);
    const cell = document.querySelector('.mds-week-strip-day--selected');
    expect(cell).not.toBeNull();
    expect(cell?.className).toContain('mds-week-strip-day--today');
  });

  it('up to 3 dots; 4+ renders the count', () => {
    render(<WeekStrip items={WEEK} />);
    const dotsPerCell = [...document.querySelectorAll('.mds-week-strip-day')].map(
      (c) => c.querySelectorAll('.mds-week-strip-dot').length,
    );
    expect(dotsPerCell).toEqual([1, 2, 0, 3, 0, 3, 0]);
    const counts = [...document.querySelectorAll('.mds-week-strip-count')].map((c) => c.textContent);
    expect(counts).toEqual(['5']);
  });

  it('loading keeps the days, drops the dots (§3.2 item 4)', () => {
    render(<WeekStrip items={WEEK} state="loading" />);
    expect(document.querySelectorAll('.mds-week-strip-day').length).toBe(7);
    expect(document.querySelectorAll('.mds-week-strip-dot').length).toBe(0);
  });

  it('pressing a day fires onChange with its date', () => {
    let picked = '';
    render(<WeekStrip items={WEEK} onChange={(d) => { picked = d; }} />);
    fireEvent.click(screen.getAllByRole('radio')[4]);
    expect(picked).toBe('2026-11-26');
  });

  it('the radiogroup cells read day, date, today and items', () => {
    render(<WeekStrip items={WEEK} today="2026-11-27" />);
    const cell = screen.getAllByRole('radio')[4];
    const label = cell.getAttribute('aria-label') ?? '';
    expect(label).toContain(ar['day.4'].text); // الخميس 26
    expect(label).toContain('26');
  });
});

describe('WeekStrip manage header (MANAGE-SPECS 3.9)', () => {
  const WEEK = [
    { date: '2026-11-23', items: 2 },
    { date: '2026-11-24', dots: true },
    { date: '2026-11-25' },
    { date: '2026-11-26' },
    { date: '2026-11-27', items: 5 },
    { date: '2026-11-28' },
    { date: '2026-11-29' },
  ];

  it('the header row renders: back, the month, «اليوم», forward', () => {
    render(
      <WeekStrip
        items={WEEK}
        header={{ monthLabel: '11/2026', onPrev: () => {}, onNext: () => {} }}
      />,
    );
    expect(screen.getByText('11/2026')).not.toBeNull();
    expect(screen.getByText('اليوم')).not.toBeNull();
  });

  it('q2: «اليوم» disables when the current week is displayed', () => {
    render(
      <WeekStrip
        items={WEEK}
        header={{ monthLabel: '11/2026', isCurrentWeek: true }}
      />,
    );
    const today = screen.getByText('اليوم');
    expect((today as HTMLButtonElement).disabled).toBe(true);
  });

  it('q1: no count in any cell — ONE dot per ordered day', () => {
    const { container } = render(
      <WeekStrip items={WEEK} header={{ monthLabel: '11/2026' }} />,
    );
    expect(container.querySelectorAll('.mds-week-strip-count').length).toBe(0);
    // the 5-item day draws ONE dot, not five
    const dots = container.querySelectorAll('.mds-week-strip-dots');
    expect(dots[4].querySelectorAll('.mds-week-strip-dot').length).toBe(1);
  });

  it('the prev/next presses fire their handlers', () => {
    const onPrev = vi.fn();
    const onNext = vi.fn();
    render(
      <WeekStrip
        items={WEEK}
        header={{ monthLabel: '11/2026', onPrev, onNext }}
      />,
    );
    const prev = screen.getByLabelText('الأسبوع السابق');
    fireEvent.pointerDown(prev, { button: 0, pointerType: 'touch', pointerId: 9, clientX: 0, clientY: 0 });
    fireEvent.pointerUp(prev, { button: 0, pointerType: 'touch', pointerId: 9, clientX: 0, clientY: 0 });
    expect(onPrev).toHaveBeenCalledTimes(1);
    const next = screen.getByLabelText('الأسبوع التالي');
    fireEvent.pointerDown(next, { button: 0, pointerType: 'touch', pointerId: 10, clientX: 0, clientY: 0 });
    fireEvent.pointerUp(next, { button: 0, pointerType: 'touch', pointerId: 10, clientX: 0, clientY: 0 });
    expect(onNext).toHaveBeenCalledTimes(1);
  });
});

describe('جولة الإصلاح 31/12/2026 (WeekStrip)', () => {
  const WEEK = [
    { date: '2026-11-23', items: 2 },
    { date: '2026-11-24' },
    { date: '2026-11-25' },
    { date: '2026-11-26' },
    { date: '2026-11-27', items: 5 },
    { date: '2026-11-28' },
    { date: '2026-11-29' },
  ];

  it('R1/5 + MICRO-R7 2/09: the right-hand arrow (first in RTL) is NEXT with the tailed arrow-next; the left one is PREV — never flipped', () => {
    const { container } = render(
      <WeekStrip items={WEEK} header={{ monthLabel: '11/2026', onPrev: () => {}, onNext: () => {} }} />,
    );
    const buttons = Array.from(container.querySelectorAll('.mds-week-strip-header button'));
    expect(buttons[0]?.getAttribute('aria-label')).toBe('الأسبوع التالي');
    expect(buttons[0]?.querySelector('svg path')?.getAttribute('d')?.startsWith('M221.66,133.66')).toBe(true);
    expect(buttons[0]?.querySelector('svg')?.classList.contains('mds-icon-flip')).toBe(false);
    const last = buttons[buttons.length - 1];
    expect(last?.getAttribute('aria-label')).toBe('الأسبوع السابق');
    expect(last?.querySelector('svg path')?.getAttribute('d')?.startsWith('M224,128')).toBe(true);
  });

  it('R4/6: the indicator slot keeps one height for dots, a count and empty — the count day never rises above its neighbours', () => {
    const css = readFileSync(join(__dirname, 'WeekStrip.css'), 'utf8');
    const dots = css.split('.mds-week-strip-dots {')[1]?.split('}')[0] ?? '';
    expect(dots).toContain('block-size: var(--mds-size-dot-event)');
    const count = css.split('.mds-week-strip-count {')[1]?.split('}')[0] ?? '';
    expect(count).toContain('line-height: var(--mds-size-dot-event)');
  });

  it('البند 387: at 200% the day name stops at its cell width — the MonthGrid names-row measure (min(micro, 5.1cqi) of the container strip); never clipped, a wider name wraps inside its cell', () => {
    const css = readFileSync(join(__dirname, 'WeekStrip.css'), 'utf8');
    const strip = css.split('.mds-week-strip {')[1]?.split('\n}')[0] ?? '';
    expect(strip).toContain('container-type: inline-size');
    const name = css.split('.mds-week-strip-name {')[1]?.split('\n}')[0] ?? '';
    expect(name).toContain('font-size: min(var(--mds-type-micro-size), 5.1cqi)');
    expect(name).toContain('overflow-wrap: anywhere');
    // The old treatment cut the word inside the cell («خميس» 64px in 48).
    expect(name).not.toContain('overflow: hidden');
    // The line box stays on the type scale: the strip keeps its height at every font scale.
    expect(name).not.toContain('line-height:');
  });
});
