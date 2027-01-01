import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ar } from '../../i18n/ar';
import { formatPeriod, normalizePeriod, stepPeriod, weekStartOf } from '../../lib/format-period';
import { PeriodSwitcher } from './PeriodSwitcher';
import { PeriodSwitcherStates } from './PeriodSwitcher.states';
import type { PeriodValue } from './PeriodSwitcher.types';

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

function press(button: HTMLElement): void {
  fireEvent.pointerDown(button);
  fireEvent.pointerUp(button);
}


/** The spec's fixed clock: الجمعة 27/11/2026 (§1.27-10's data sits in it). */
function pinToday(): void {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2026, 10, 27, 12, 0, 0));
}

function labelButtonName(spoken: string): string {
  return ar['period.srName'].text.replace('{spoken}', spoken);
}

describe('PeriodSwitcher (BATCH2-SPECS §1.27)', () => {
  it('the month label shows MM/YYYY and speaks the Levantine name (criterion 3)', () => {
    pinToday();
    const { container } = render(
      <PeriodSwitcher value={{ size: 'month', start: '01/11/2026' }} />,
    );
    expect((container.querySelector('.mds-period-label-text') as HTMLElement).textContent).toBe('11/2026');
    expect(screen.getByRole('button', { name: labelButtonName('تشرين الثاني 2026') })).not.toBeNull();
  });

  it('the spec\'s data: 11/2026, then 10/2026 after «السابق» (§1.27-10)', () => {
    pinToday();
    const onChange = vi.fn();
    const { rerender, container } = render(
      <PeriodSwitcher value={{ size: 'month', start: '01/11/2026' }} onChange={onChange} />,
    );
    press(screen.getByRole('button', { name: ar['period.srMonthPrev'].text }));
    expect(onChange).toHaveBeenCalledWith({ size: 'month', start: '01/10/2026' });
    rerender(<PeriodSwitcher value={{ size: 'month', start: '01/10/2026' }} />);
    expect((container.querySelector('.mds-period-label-text') as HTMLElement).textContent).toBe('10/2026');
  });

  it('the week label «22/11/2026 – 28/11/2026» (السنة كاملة) and the week starts at weekStart (criterion 4)', () => {
    pinToday();
    // 27/11/2026 is a FRIDAY; weekStart 0 (Sunday, the owner's decision
    // 1.1) → the week 22/11–28/11. The spec's «23/11 – 29/11» is the
    // FORM example (DD/MM – DD/MM), not the alignment — ق4 and the
    // DatePicker's criterion 3 pin the week to weekStart.
    const { container } = render(
      <PeriodSwitcher value={{ size: 'week', start: '27/11/2026' }} weekStart={0} />,
    );
    expect((container.querySelector('.mds-period-label-text') as HTMLElement).textContent).toBe('22/11/2026 – 28/11/2026');
    const { container: c2 } = render(
      <PeriodSwitcher value={{ size: 'week', start: '27/11/2026' }} weekStart={6} />,
    );
    // weekStart 6 (Saturday): the week containing Friday 27/11 starts Saturday 21/11
    expect((c2.querySelector('.mds-period-label-text') as HTMLElement).textContent).toBe('21/11/2026 – 27/11/2026');
    expect(weekStartOf({ year: 2026, month: 11, day: 27 }, 0)).toEqual({ year: 2026, month: 11, day: 22 });
  });

  it('the day label «27/11/2026» and «اليوم» when it IS today', () => {
    pinToday();
    const { container, rerender } = render(
      <PeriodSwitcher value={{ size: 'day', start: '26/11/2026' }} />,
    );
    expect((container.querySelector('.mds-period-label-text') as HTMLElement).textContent).toBe('26/11/2026');
    rerender(<PeriodSwitcher value={{ size: 'day', start: '27/11/2026' }} />);
    expect((container.querySelector('.mds-period-label-text') as HTMLElement).textContent).toBe('اليوم');
  });

  it('the custom range label «01/11/2026 – 15/11/2026» (single-size items ride the bar)', () => {
    pinToday();
    const { container } = render(
      <PeriodSwitcher value={{ size: 'custom', start: '01/11/2026', end: '15/11/2026' }} items={['custom']} />,
    );
    expect((container.querySelector('.mds-period-bar-now') as HTMLElement).textContent).toBe('01/11/2026 – 15/11/2026');
  });

  it('criterion 1: ONE row — the root carries only the row\'s own controls', () => {
    pinToday();
    const { container } = render(
      <PeriodSwitcher value={{ size: 'month', start: '01/10/2026' }} />,
    );
    const row = container.querySelector('.mds-period-switcher') as HTMLElement;
    // prev + label + next + the jump button + the polite region — nothing else
    expect(row.children.length).toBe(5);
    expect(row.querySelectorAll('.mds-icon-button')).toHaveLength(2);
    expect(row.querySelectorAll('.mds-button')).toHaveLength(1);
  });

  it('criterion 2: «الحالية» absent in the current period, present outside — and it jumps', () => {
    pinToday();
    const onChange = vi.fn();
    const { rerender } = render(
      <PeriodSwitcher value={{ size: 'month', start: '01/11/2026' }} onChange={onChange} />,
    );
    expect(screen.queryByRole('button', { name: ar['period.thisMonth'].text })).toBeNull();
    rerender(<PeriodSwitcher value={{ size: 'month', start: '01/10/2026' }} onChange={onChange} />);
    press(screen.getByRole('button', { name: ar['period.thisMonth'].text }));
    expect(onChange).toHaveBeenCalledWith({ size: 'month', start: '01/11/2026' });
  });

  it('the day and week jump words: «اليوم» and «هذا الأسبوع»', () => {
    pinToday();
    const { rerender } = render(
      <PeriodSwitcher value={{ size: 'day', start: '26/11/2026' }} />,
    );
    expect(screen.getByRole('button', { name: ar['period.today'].text })).not.toBeNull();
    rerender(<PeriodSwitcher value={{ size: 'week', start: '16/11/2026' }} />);
    expect(screen.getByRole('button', { name: ar['period.thisWeek'].text })).not.toBeNull();
  });

  it('«التالي» disables at max (§1.27-4) — next is FIRST now (the right, MICRO-R7)', () => {
    pinToday();
    const { container } = render(
      <PeriodSwitcher value={{ size: 'month', start: '01/11/2026' }} max="30/11/2026" />,
    );
    const next = container.querySelectorAll('.mds-icon-button')[0] as HTMLButtonElement;
    expect(next.getAttribute('aria-label')).toBe(ar['period.srMonthNext'].text);
    expect(next.disabled).toBe(true);
    const { container: c2 } = render(
      <PeriodSwitcher value={{ size: 'month', start: '01/11/2026' }} />,
    );
    expect((c2.querySelectorAll('.mds-icon-button')[0] as HTMLButtonElement).disabled).toBe(false);
  });

  it('the label button opens the size sheet; a segment resizes on the same start and closes (§1.27-2)', () => {
    pinToday();
    const onChange = vi.fn();
    render(
      <PeriodSwitcher value={{ size: 'month', start: '01/11/2026' }} onChange={onChange} />,
    );
    press(screen.getByRole('button', { name: labelButtonName('تشرين الثاني 2026') }));
    expect(screen.getByRole('group', { name: ar['period.sizeGroup'].text })).not.toBeNull();
    press(screen.getByRole('button', { name: ar['period.week'].text }));
    // month start 01/11/2026 is a Sunday → the week 01/11–07/11
    expect(onChange).toHaveBeenCalledWith({ size: 'week', start: '01/11/2026' });
    // the sheet closed after the pick
    expect(screen.queryByRole('group', { name: ar['period.sizeGroup'].text })).toBeNull();
  });

  it('single-size items: the BAR (mds-period-bar) — the middle is a static label when onToday is absent (the DatePicker month anatomy), and the arrows still step months', () => {
    pinToday();
    const { container } = render(
      <PeriodSwitcher value={{ size: 'month', start: '01/11/2026' }} items={['month']} />,
    );
    // the bar card with its three columns
    const bar = container.querySelector('.mds-period-bar') as HTMLElement;
    expect(bar).not.toBeNull();
    expect(bar.getAttribute('role')).toBe('group');
    // النموذج: الصيغة المعرفة «الشهر» — مشتقة من كلمة الخطوة نفسها
    expect(bar.getAttribute('aria-label')).toBe('الشهر');
    // the middle is NOT a button (no dead buttons) and carries no hint
    const middle = container.querySelector('.mds-period-bar-now') as HTMLElement;
    expect(middle.tagName).toBe('SPAN');
    expect(middle.textContent).toBe('11/2026');
    expect(container.querySelector('.mds-period-bar-hint')).toBeNull();
    expect(container.querySelector('.mds-period-label--button')).toBeNull();
    // «التالي» first (the right in RTL), «السابق» last — MICRO-R7
    const steps = Array.from(bar.querySelectorAll('.mds-period-bar-step'));
    expect(steps[0]!.getAttribute('aria-label')).toBe(ar['period.srMonthNext'].text);
    expect(steps[1]!.getAttribute('aria-label')).toBe(ar['period.srMonthPrev'].text);
    // the arrows still work (the DatePicker sheet's month navigation)
    cleanup();
    const onChange = vi.fn();
    render(
      <PeriodSwitcher value={{ size: 'month', start: '01/11/2026' }} items={['month']} onChange={onChange} />,
    );
    press(screen.getByRole('button', { name: ar['period.srMonthPrev'].text }));
    expect(onChange).toHaveBeenCalledWith({ size: 'month', start: '01/10/2026' });
  });

  it('the custom row arms the range mode and shows «اعرض الفترة» only then (§1.27-2)', () => {
    pinToday();
    render(
      <PeriodSwitcher value={{ size: 'month', start: '01/11/2026' }} items={['day', 'week', 'month', 'custom']} />,
    );
    expect(screen.queryByRole('button', { name: ar['period.apply'].text })).toBeNull();
    press(screen.getByRole('button', { name: labelButtonName('تشرين الثاني 2026') }));
    press(screen.getByRole('button', { name: ar['period.custom'].text }));
    const apply = screen.getByRole('button', { name: ar['period.apply'].text }) as HTMLButtonElement;
    expect(apply).not.toBeNull();
    // no range can complete before the MonthGrid wiring (4.15) — the bar stays disabled
    expect(apply.disabled).toBe(true);
  });

  it('the custom row does not render when items omits custom (the lab\'s interim)', () => {
    pinToday();
    render(
      <PeriodSwitcher value={{ size: 'month', start: '01/11/2026' }} />,
    );
    press(screen.getByRole('button', { name: labelButtonName('تشرين الثاني 2026') }));
    expect(screen.queryByRole('button', { name: ar['period.custom'].text })).toBeNull();
  });

  it('every change announces the spoken period politely (§1.27-7)', () => {
    pinToday();
    const { container, rerender } = render(
      <PeriodSwitcher value={{ size: 'month', start: '01/11/2026' }} />,
    );
    const live = container.querySelector('[aria-live="polite"]') as HTMLElement;
    expect(live.textContent).toBe('تشرين الثاني 2026');
    rerender(<PeriodSwitcher value={{ size: 'month', start: '01/10/2026' }} />);
    expect(live.textContent).toBe('تشرين الأول 2026');
  });

  it('formatPeriod: the spoken week and range forms', () => {
    pinToday();
    const week = formatPeriod({ size: 'week', start: '23/11/2026' }, 0);
    // 23/11 is a Monday — the grid snaps the week to its Sunday 22/11
    expect(week.text).toBe('22/11/2026 – 28/11/2026');
    expect(week.spoken).toBe('22 تشرين الثاني إلى 28 تشرين الثاني 2026');
    const custom = formatPeriod({ size: 'custom', start: '01/11/2026', end: '15/11/2026' }, 0);
    expect(custom.spoken).toBe('1 تشرين الثاني إلى 15 تشرين الثاني 2026');
    const crossing = formatPeriod({ size: 'custom', start: '29/11/2026', end: '05/12/2026' }, 0);
    expect(crossing.spoken).toBe('29 تشرين الثاني إلى 5 كانون الأول 2026');
  });

  it('R2/5 (جولة الإصلاح 31/12/2026): a range across years keeps each year beside its own date — never two years in a row', () => {
    pinToday();
    const week = formatPeriod({ size: 'week', start: '27/12/2026' }, 0);
    expect(week.text).toBe('27/12/2026 – 02/01/2027');
    expect(week.spoken).toBe('27 كانون الأول 2026 إلى 2 كانون الثاني 2027');
    const custom = formatPeriod({ size: 'custom', start: '30/12/2026', end: '03/01/2027' }, 0);
    expect(custom.spoken).toBe('30 كانون الأول 2026 إلى 3 كانون الثاني 2027');
  });

  it('R2/5: the visible range reads from the right (start first) and wraps at the dash instead of clipping', () => {
    const css = readFileSync(join(__dirname, 'PeriodSwitcher.css'), 'utf8');
    const block = css.split('\n.mds-period-label-text {')[1]?.split('}')[0] ?? '';
    expect(block).toContain('direction: rtl');
    expect(block).toContain('white-space: normal');
    expect(block).not.toContain('text-overflow: ellipsis');
  });

  it('stepPeriod: the custom range steps by its own length (the documented reading)', () => {
    const value: PeriodValue = { size: 'custom', start: '01/11/2026', end: '15/11/2026' };
    expect(stepPeriod(value, 0, 1)).toEqual({
      size: 'custom',
      start: '16/11/2026',
      end: '30/11/2026',
    });
  });

  it('normalizePeriod: the week snaps to its weekStart boundary (criterion 4)', () => {
    expect(normalizePeriod({ size: 'week', start: '27/11/2026' }, 0)).toEqual({
      size: 'week',
      start: '22/11/2026',
    });
    expect(normalizePeriod({ size: 'month', start: '27/11/2026' }, 0)).toEqual({
      size: 'month',
      start: '01/11/2026',
    });
  });
});


describe('PeriodSwitcher trailing (MAIN-SCREENS-1.1 §4.1, unit ج6)', () => {
  it("renders the trailing node at the row's END, right after the bar (MICRO-R7: no jump node in one-size — the middle IS the return)", () => {
    const { container } = render(
      <PeriodSwitcher
        value={{ size: 'month', start: '01/10/2026' }}
        items={['month']}
        onChange={() => undefined}
        trailing={<button type="button" className="lab-toggle">T</button>}
      />,
    );
    const row = container.querySelector('.mds-period-switcher') as HTMLElement;
    // the live region is the row's own last node — the trailing rides
    // right before it, flush after the bar (no jump button in one-size)
    const kids = Array.from(row.children).filter((k) => !k.classList.contains('mds-visually-hidden'));
    expect(kids[kids.length - 1].className).toContain('lab-toggle');
    expect(kids[kids.length - 2].className).toContain('mds-period-bar');
    expect(container.querySelector('.mds-period-jump')).toBeNull();
    expect(PeriodSwitcherStates).toContain('trailing-tile');
  });

  it('an absent trailing keeps the row exactly as it is (no extra node)', () => {
    const { container } = render(
      <PeriodSwitcher value={{ size: 'month', start: '01/11/2026' }} items={['month']} onChange={() => undefined} />,
    );
    const row = container.querySelector('.mds-period-switcher') as HTMLElement;
    const kids = Array.from(row.children);
    expect(kids[kids.length - 1].classList.contains('mds-visually-hidden')).toBe(true);
  });
});

describe('PeriodSwitcher today prop (#36 — the repair round)', () => {
  it('the host may PIN today (ISO) — «هذا الشهر» keeps the PINNED month, not the device\'s', () => {
    // the DEVICE clock walks on (a real December day)
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 11, 9, 12, 0, 0));
    try {
      const onChange = vi.fn();
      const { rerender } = render(
        <PeriodSwitcher
          value={{ size: 'month', start: '01/11/2026' }}
          today="2026-11-27"
          onChange={onChange}
        />,
      );
      // the pinned November IS the current period — no jump button
      expect(screen.queryByRole('button', { name: ar['period.thisMonth'].text })).toBeNull();
      rerender(
        <PeriodSwitcher
          value={{ size: 'month', start: '01/10/2026' }}
          today="2026-11-27"
          onChange={onChange}
        />,
      );
      press(screen.getByRole('button', { name: ar['period.thisMonth'].text }));
      // the jump lands in the PINNED month — 11/2026, not the device's 12/2026
      expect(onChange).toHaveBeenCalledWith({ size: 'month', start: '01/11/2026' });
    } finally {
      vi.useRealTimers();
    }
  });

  it('omitted: the DEVICE CLOCK exactly as before', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 11, 9, 12, 0, 0));
    try {
      const onChange = vi.fn();
      const { rerender } = render(
        <PeriodSwitcher value={{ size: 'month', start: '01/11/2026' }} onChange={onChange} />,
      );
      // the device's December is the current period now — the jump shows
      // for the November period and lands in DECEMBER
      rerender(
        <PeriodSwitcher value={{ size: 'month', start: '01/11/2026' }} onChange={onChange} />,
      );
      const jump = screen.queryByRole('button', { name: ar['period.thisMonth'].text });
      expect(jump).not.toBeNull();
      press(jump as HTMLElement);
      expect(onChange).toHaveBeenCalledWith({ size: 'month', start: '01/12/2026' });
    } finally {
      vi.useRealTimers();
    }
  });
});

describe('PeriodSwitcher 200% starvation guard (the repair round, item 7)', () => {
  // The live defect (probe-period-200, both engines): with the ج6 trailing
  // tile and «هذا الشهر» both present at font 200%, the one-line row could
  // not hold arrows + jump + tile + label — the label was the ONLY
  // shrinkable item and starved to a single glyph («.1»: 23px, 1 visible
  // character of «10/2026»; 0px/0 chars on 320). The browser proof rides
  // probe-period-200.py; this locks the CSS contract itself.
  it('the row WRAPS at tight space — the jump button and the trailing tile yield a second line, never the label', () => {
    const css = readFileSync(join(__dirname, 'PeriodSwitcher.css'), 'utf8');
    const row = css.slice(css.indexOf('.mds-period-switcher {'));
    expect(row.slice(0, 200)).toContain('flex-wrap: wrap');
  });

  it('the label never ITEM-wraps: its hypothetical width is capped at «row − the two arrows − their gaps» so it always fits between them and ellipsizes inside', () => {
    const css = readFileSync(join(__dirname, 'PeriodSwitcher.css'), 'utf8');
    const label = css.slice(css.indexOf('.mds-period-label {'));
    expect(label.slice(0, 400)).toContain(
      'max-width: calc(100% - 2 * var(--mds-size-touch-min) - 2 * var(--mds-space-4))',
    );
  });
});

describe('PeriodSwitcher MICRO-ORDERS-CALENDAR options (أ4/ج5)', () => {
  it('hideJump stops the jump-to-current-period button in MULTI-size — in one-size the jump is gone entirely: the middle IS the return (MICRO-R7 §ب)', () => {
    pinToday();
    // multi-size: the jump shows away from the current period, hideJump stops it
    const away: PeriodValue = { size: 'month', start: '01/12/2026' };
    const { container, rerender } = render(
      <PeriodSwitcher value={away} today="2026-11-27" />,
    );
    expect(container.querySelector('.mds-period-jump')).not.toBeNull();
    rerender(<PeriodSwitcher value={away} today="2026-11-27" hideJump />);
    expect(container.querySelector('.mds-period-jump')).toBeNull();
    // one-size (the bar): no jump node at all — with or without hideJump
    rerender(<PeriodSwitcher value={away} items={['month']} today="2026-11-27" />);
    expect(container.querySelector('.mds-period-jump')).toBeNull();
    rerender(<PeriodSwitcher value={away} items={['month']} today="2026-11-27" hideJump />);
    expect(container.querySelector('.mds-period-jump')).toBeNull();
  });

  it('weekArrows on the BAR: the arrows carry the WEEK words and report ±1 steps — the label keeps the month form (ج5)', () => {
    pinToday();
    const onStep = vi.fn();
    const { container } = render(
      <PeriodSwitcher
        value={{ size: 'month', start: '01/12/2026' }}
        items={['month']}
        today="2026-12-22"
        hideJump
        weekArrows={{ from: '2026-12-29', onStep }}
      />,
    );
    const buttons = container.querySelectorAll<HTMLButtonElement>('.mds-period-bar-step');
    // «التالي» first (the right), «السابق» last — MICRO-R7
    expect(buttons[0]!.getAttribute('aria-label')).toBe('الأسبوع التالي');
    expect(buttons[1]!.getAttribute('aria-label')).toBe('الأسبوع السابق');
    // the middle keeps the month's own form
    expect(container.querySelector('.mds-period-bar-now')?.textContent).toContain('12/2026');
    press(buttons[0]!);
    expect(onStep).toHaveBeenCalledWith(1);
    press(buttons[1]!);
    expect(onStep).toHaveBeenCalledWith(-1);
  });

  it('weekArrows: «التالي» disables when from + 7 days would pass max (ج3)', () => {
    pinToday();
    const onStep = vi.fn();
    const { container } = render(
      <PeriodSwitcher
        value={{ size: 'month', start: '01/12/2027' }}
        items={['month']}
        max="31/12/2027"
        today="2026-12-22"
        weekArrows={{ from: '2027-12-29', onStep }}
      />,
    );
    const next = container.querySelector<HTMLButtonElement>('.mds-period-bar-step');
    expect(next!.getAttribute('aria-label')).toBe('الأسبوع التالي');
    expect(next!.hasAttribute('disabled')).toBe(true);
  });
});

describe('PeriodSwitcher MICRO-R7 one-size bar (2/09-week-and-month §ب)', () => {
  it('onToday: the middle is a BUTTON — «11/2026، ارجع لليوم» — with the «اليوم 27» hint inside the current month (M01)', () => {
    pinToday();
    const onToday = vi.fn();
    const { container } = render(
      <PeriodSwitcher value={{ size: 'month', start: '01/11/2026' }} items={['month']} today="2026-11-27" onToday={onToday} />,
    );
    const middle = container.querySelector('.mds-period-bar-now') as HTMLButtonElement;
    expect(middle.tagName).toBe('BUTTON');
    expect(middle.getAttribute('aria-label')).toBe(
      ar['period.srNow'].text.replace('{label}', '11/2026'),
    );
    expect(middle.textContent).toContain('11/2026');
    expect(middle.textContent).toContain('اليوم 27');
    // no --away inside the current month
    expect(container.querySelector('.mds-period-bar')!.className).not.toContain('--away');
    press(middle);
    expect(onToday).toHaveBeenCalledTimes(1);
  });

  it('away from the current month: the middle says what it does — «ارجع لليوم» and the --away treatment (M02)', () => {
    pinToday();
    const onToday = vi.fn();
    const { container } = render(
      <PeriodSwitcher value={{ size: 'month', start: '01/12/2026' }} items={['month']} today="2026-11-27" onToday={onToday} />,
    );
    const bar = container.querySelector('.mds-period-bar') as HTMLElement;
    expect(bar.className).toContain('mds-period-bar--away');
    const middle = container.querySelector('.mds-period-bar-now') as HTMLButtonElement;
    expect(middle.textContent).toContain('12/2026');
    expect(middle.textContent).toContain(ar['period.backToToday'].text);
    expect(middle.getAttribute('aria-label')).toBe(
      ar['period.srNow'].text.replace('{label}', '12/2026'),
    );
  });

  it('todayHint overrides the computed hint word (the host\'s own line)', () => {
    pinToday();
    const { container } = render(
      <PeriodSwitcher
        value={{ size: 'month', start: '01/11/2026' }}
        items={['month']}
        today="2026-11-27"
        onToday={() => undefined}
        todayHint="ارجع لليوم"
      />,
    );
    expect(container.querySelector('.mds-period-bar-hint')!.textContent).toBe('ارجع لليوم');
  });

  it('the arrows never flip with RTL: arrow-next (right) and arrow-prev (left) carry no mds-icon-flip (قرار المالك)', () => {
    pinToday();
    const { container } = render(
      <PeriodSwitcher value={{ size: 'month', start: '01/11/2026' }} items={['month']} today="2026-11-27" />,
    );
    const svgs = Array.from(container.querySelectorAll('.mds-period-bar-step svg'));
    expect(svgs).toHaveLength(2);
    for (const svg of svgs) {
      expect(svg.classList.contains('mds-icon-flip')).toBe(false);
    }
  });

  it('«التالي» disables on the bar at max and keeps its place (M03: the last month — the next fades, never hides)', () => {
    pinToday();
    const { container } = render(
      <PeriodSwitcher value={{ size: 'month', start: '01/11/2026' }} items={['month']} today="2026-11-27" max="30/11/2026" />,
    );
    const steps = Array.from(container.querySelectorAll<HTMLButtonElement>('.mds-period-bar-step'));
    expect(steps[0]!.getAttribute('aria-label')).toBe(ar['period.srMonthNext'].text);
    expect(steps[0]!.hasAttribute('disabled')).toBe(true);
    expect(steps[1]!.hasAttribute('disabled')).toBe(false);
  });

  it('the bar states are registered (the lab garden rides them)', () => {
    for (const state of ['bar-current', 'bar-away', 'bar-static', 'bar-week-fold'] as const) {
      expect(PeriodSwitcherStates).toContain(state);
    }
  });
});

describe('مهمة الثالث 7 (ROUND-FIX §9): التاريخ لا يُقصّ على 320 بخط 200%', () => {
  it('مقاس تاريخي التسمية يقف عند عرض الصف — min(label-strong, 9cqi) من الصف الحاوي', () => {
    const css = readFileSync(join(__dirname, 'PeriodSwitcher.css'), 'utf8');
    const root = css.split('\n.mds-period-switcher {')[1]?.split('\n}')[0] ?? '';
    expect(root).toContain('container-type: inline-size');
    const cap = css.split('\n.mds-period-label .mds-period-label-text {')[1]?.split('\n}')[0] ?? '';
    expect(cap).toContain('font-size: min(var(--mds-type-label-strong-size), 9cqi)');
    // R2/5 stays: the range wraps at «–» and each date keeps its isolation.
    const text = css.split('\n.mds-period-label-text {')[1]?.split('\n}')[0] ?? '';
    expect(text).toContain('white-space: normal');
  });
});
