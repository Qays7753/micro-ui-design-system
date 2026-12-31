import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { SplitView } from './SplitView';

const view = (over: Partial<React.ComponentProps<typeof SplitView>> = {}) => (
  <SplitView list={<p>قائمة</p>} listLabel="القائمة" detail={<textarea aria-label="سبب" />} detailLabel="العنصر" open={false} {...over} />
);

describe('SplitView (MICRO-ADMIN)', () => {
  it('names both sides, and `open` is the phone switch', () => {
    const { container, rerender } = render(view());
    expect(screen.getByRole('region', { name: 'القائمة' })).not.toBeNull();
    expect(screen.getByRole('region', { name: 'العنصر' })).not.toBeNull();
    expect(container.querySelector('.mds-split-view--open')).toBeNull();
    rerender(view({ open: true }));
    expect(container.querySelector('.mds-split-view--open')).not.toBeNull();
  });

  it('a new item starts from its top, the list stays where it was', () => {
    const { container, rerender } = render(view({ detailKey: 'a' }));
    const list = container.querySelector('.mds-split-view-list')!;
    const detail = container.querySelector('.mds-split-view-detail')!;
    list.scrollTop = 40;
    detail.scrollTop = 90;
    rerender(view({ detailKey: 'b' }));
    expect(detail.scrollTop).toBe(0);
    expect(list.scrollTop).toBe(40);
  });

  it('J and K move by the key place, and never while typing', () => {
    const onNext = vi.fn();
    const onPrevious = vi.fn();
    render(view({ onNext, onPrevious }));
    fireEvent.keyDown(document.body, { code: 'KeyJ', key: 'ت' });
    fireEvent.keyDown(document.body, { code: 'KeyK', key: 'ن' });
    expect(onNext).toHaveBeenCalledTimes(1);
    expect(onPrevious).toHaveBeenCalledTimes(1);
    fireEvent.keyDown(screen.getByLabelText('سبب'), { code: 'KeyJ', key: 'j' });
    expect(onNext).toHaveBeenCalledTimes(1);
  });
});
