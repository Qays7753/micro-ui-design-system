import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ar } from '../../i18n/ar';
import { ReviewQueueItem } from './ReviewQueueItem';

/** A press = pointerdown+up (use-press) and click (onClick buttons). */
const press = (el: Element) => {
  fireEvent.pointerDown(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.pointerUp(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.click(el, { button: 0 });
};

describe('ReviewQueueItem (BATCH2-SPECS §6.1)', () => {
  it('renders the row anatomy: mark, title, caption, age, dot', () => {
    const { container } = render(
      <ReviewQueueItem label="طحين أبيض 50 كغ" caption="إعلان جديد · مخبز الأصيل للجملة" age="3 ساعات" unread />,
    );
    expect(screen.getByText('طحين أبيض 50 كغ')).not.toBeNull();
    expect(screen.getByText('إعلان جديد · مخبز الأصيل للجملة')).not.toBeNull();
    expect(screen.getByText(ar['review.sinceAgo'].text.replace('{duration}', '3 ساعات'))).not.toBeNull();
    expect(container.querySelector('.mds-review-queue-item-dot')).not.toBeNull();
    // C5 (#62): no mark by default — the queue row starts with its text;
    // the host opts in with an explicit `leading`
    expect(container.querySelector('.mds-entity-mark')).toBeNull();
  });

  it('an opened item carries no dot (§6.1 item 2)', () => {
    const { container } = render(
      <ReviewQueueItem label="سائق" caption="سائق جديد · يزن القضاة" age="ساعة" />,
    );
    expect(container.querySelector('.mds-review-queue-item-dot')).toBeNull();
  });

  it('the sr name reads the unread word first, «،» between the pieces (§6.1 item 7)', () => {
    render(
      <ReviewQueueItem label="طحين أبيض 50 كغ" caption="إعلان جديد · مخبز الأصيل للجملة" age="3 ساعات" unread onPress={() => {}} />,
    );
    const row = screen.getByRole('button');
    expect(row.getAttribute('aria-label')).toBe(
      [
        ar['sr.unread'].text,
        'طحين أبيض 50 كغ',
        'إعلان جديد · مخبز الأصيل للجملة',
        ar['review.sinceAgo'].text.replace('{duration}', '3 ساعات'),
      ].join(ar['sr.listSeparator'].text),
    );
  });

  it('the press fires onPress (the queue opens the decision)', () => {
    const onPress = vi.fn();
    render(<ReviewQueueItem label="طحين" caption="بلاغ · زائر" onPress={onPress} />);
    press(screen.getByRole('button'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});

describe('MICRO-ADMIN: late, and open beside the list', () => {
  it('the late age carries an icon with its colour', () => {
    const { container } = render(<ReviewQueueItem label="الحجز" caption="حجز" age="يوم" ageTone="problem" selected onPress={() => {}} />);
    expect(container.querySelector('.mds-review-queue-item-age--problem svg')).not.toBeNull();
    expect(container.querySelector('.mds-object-row--current')!.getAttribute('aria-current')).toBe('true');
  });
  it('is plain by default', () => {
    const { container } = render(<ReviewQueueItem label="الحجز" caption="حجز" age="يوم" />);
    expect(container.querySelector('.mds-review-queue-item-age')!.className).toBe('mds-review-queue-item-age mds-type-caption');
    expect(container.querySelector('svg')).toBeNull();
  });
});
