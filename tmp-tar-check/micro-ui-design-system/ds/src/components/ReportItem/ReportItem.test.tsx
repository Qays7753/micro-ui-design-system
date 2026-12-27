import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ar } from '../../i18n/ar';
import { ReportItem } from './ReportItem';

/** A press = pointerdown+up (use-press) and click (onClick buttons). */
const press = (el: Element) => {
  fireEvent.pointerDown(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.pointerUp(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.click(el, { button: 0 });
};

describe('ReportItem (BATCH2-SPECS §6.4)', () => {
  it('the counted Arabic forms are exact (ق1): بلاغ واحد / بلاغان / 3 بلاغات', () => {
    const { rerender, container } = render(<ReportItem label="قماش ساتان" caption="سعر مضلل" value={1} />);
    expect(container.querySelector('.mds-report-item-count')?.textContent).toBe('بلاغ');
    rerender(<ReportItem label="قماش ساتان" caption="سعر مضلل" value={2} />);
    expect(container.querySelector('.mds-report-item-count')?.textContent).toBe('بلاغان');
    rerender(<ReportItem label="قماش ساتان" caption="سعر مضلل" value={3} />);
    expect(container.querySelector('.mds-report-item-count')?.textContent).toBe('3 بلاغات');
    rerender(<ReportItem label="قماش ساتان" caption="سعر مضلل" value={11} />);
    expect(container.querySelector('.mds-report-item-count')?.textContent).toBe('11 بلاغ');
  });

  it('the waiting badge appears at 3 or more, not below (§6.4 item 2)', () => {
    const { container, rerender } = render(<ReportItem label="قماش ساتان" caption="سعر مضلل" value={2} />);
    expect(container.querySelector('.mds-status-badge')).toBeNull();
    rerender(<ReportItem label="قماش ساتان" caption="سعر مضلل" value={3} />);
    expect(container.querySelector('.mds-status-badge--waiting')).not.toBeNull();
  });

  it('the sr name reads the reason with its prefix and the count (§6.4 item 7)', () => {
    render(<ReportItem label="قماش ساتان، لفّة 25 م" caption="سعر مضلل" value={3} onPress={() => {}} />);
    const row = screen.getByRole('button');
    expect(row.getAttribute('aria-label')).toBe(
      ['قماش ساتان، لفّة 25 م', `${ar['report.reasonPrefix'].text}سعر مضلل`, '3 بلاغات'].join(
        ar['sr.listSeparator'].text,
      ),
    );
  });

  it('the press fires onPress (the app opens the keep/stop decision)', () => {
    const onPress = vi.fn();
    render(<ReportItem label="قماش ساتان" caption="سعر مضلل" value={3} onPress={onPress} />);
    press(screen.getByRole('button'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
