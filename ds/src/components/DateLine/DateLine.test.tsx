/**
 * DateLine tests — MANAGE-COMPONENTS-SPECS §2.4 item 9.
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { DateLine } from './DateLine';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

function Harness(props: { value?: string; today?: string; onChange?: (v: string) => void; hidden?: boolean }) {
  const [value, setValue] = useState(props.value ?? '2026-11-27');
  return (
    <DateLine
      value={value}
      today={props.today ?? '2026-11-27'}
      onChange={(v) => { setValue(v); props.onChange?.(v); }}
      hidden={props.hidden}
    />
  );
}

afterEach(cleanup);

describe('DateLine', () => {
  it('ق2: value = today shows «التاريخ: اليوم» verbatim', () => {
    render(<Harness value="2026-11-27" today="2026-11-27" />);
    expect(screen.getByRole('button', { name: /التاريخ: اليوم/ }).textContent).toContain('التاريخ: اليوم');
  });

  it('a picked past date shows «التاريخ: 25/11/2026»', () => {
    render(<Harness value="2026-11-25" today="2026-11-27" />);
    const row = screen.getByRole('button', { expanded: false });
    expect(row.textContent).toContain('التاريخ: 25/11/2026');
    expect(row.getAttribute('aria-label')).toContain('تشرين الثاني'); // the words for SR
  });

  it('ق1: pressing a day after today never changes the value', () => {
    const onChange = vi.fn();
    render(<Harness value="2026-11-20" today="2026-11-27" onChange={onChange} />);
    fireEvent.click(screen.getByRole('button', { expanded: false }));
    const grid = document.querySelector('.mds-date-line-grid');
    expect(grid).toBeTruthy();
    const future = [...grid!.querySelectorAll('button')].find((b) => b.dataset.day === '28/11/2026');
    if (future) {
      fireEvent.pointerDown(future);
      fireEvent.pointerUp(future);
      expect(onChange).not.toHaveBeenCalled();
    }
  });

  it('picking a day folds the grid and updates the text (ح39: fade, then the fold)', () => {
    // The fold's timers (the fade hold, the drop) are the hook's own —
    // fake timers advance the round to its landing.
    vi.useFakeTimers();
    try {
      render(<Harness value="2026-11-20" today="2026-11-27" />);
      const row = document.querySelector('.mds-date-line-row') as HTMLButtonElement;
      fireEvent.click(row);
      const grid = document.querySelector('.mds-date-line-grid')!;
      const day = [...grid.querySelectorAll('button')].find((b) => b.dataset.day === '25/11/2026') as HTMLButtonElement;
      // The grid's selection rides usePress (pointer events, BRIEF 23.2).
      fireEvent.pointerDown(day);
      fireEvent.pointerUp(day);
      expect((document.querySelector('.mds-date-line-row') as HTMLButtonElement).textContent).toContain('25/11/2026');
      // ح39 (A10): the fold holds the grid while it fades (exit.sm),
      // then drops it — the root carries the shrinking phase meanwhile.
      const root = document.querySelector('.mds-date-line') as HTMLElement;
      expect(root.getAttribute('data-ds-expand')).toBe('shrinking');
      expect(document.querySelector('.mds-date-line-grid')).not.toBeNull();
      act(() => {
        vi.advanceTimersByTime(200);
      });
      expect(document.querySelector('.mds-date-line-grid')).toBeNull();
      expect(root.getAttribute('data-ds-expand')).toBe('collapsed');
    } finally {
      vi.useRealTimers();
    }
  });

  it('ق3: hidden leaves nothing in the DOM', () => {
    const { container } = render(<Harness hidden />);
    expect(container.firstElementChild).toBeNull();
  });

  it('the disabled row carries no press', () => {
    render(<DateLine value="2026-11-20" today="2026-11-27" disabled />);
    const row = screen.getByRole('button', { expanded: false });
    expect(row.hasAttribute('disabled')).toBe(true);
    fireEvent.click(row);
    expect(document.querySelector('.mds-date-line-grid')).toBeNull();
  });
});

describe('R2/18 (جولة الإصلاح 31/12/2026): المعطّل بالشكل الرمادي الواحد لكل الحقول', () => {
  it('الصف المعطّل صندوق disabled-bg بتاستدارة md كـTextField — لا كتلة بلا زوايا', () => {
    const css = readFileSync(join(__dirname, 'DateLine.css'), 'utf8');
    for (const sel of ['.mds-date-line-row--disabled {', '.mds-date-line-row:disabled {']) {
      const block = css.split('\n' + sel)[1]?.split('\n}')[0] ?? '';
      expect(block).toContain('background-color: var(--mds-color-disabled-bg)');
      expect(block).toContain('border-radius: var(--mds-radius-md)');
      expect(block).toContain('color: var(--mds-color-disabled-fg)');
    }
  });
});
