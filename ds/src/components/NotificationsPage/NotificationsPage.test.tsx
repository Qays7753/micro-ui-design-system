import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import type { NotificationData } from '../NotificationRow/index';
import { NotificationsPage } from './NotificationsPage';
import type { NotificationsPageProps } from './NotificationsPage.types';

const row = (id: string, unread = true): NotificationData => ({
  id, unread, media: { kind: 'icon', icon: 'flag' }, text: [`خبر ${id}`], time: 'الآن',
});
const words = {
  title: 'الإشعارات', backLabel: 'رجوع', loadingTitle: 'اليوم', emptyTitle: 'لا إشعارات بعد', emptyText: 'هنا تصلك البلاغات.',
  markAllText: 'اجعل الكل مقروءاً', newItemText: 'إشعار جديد', footer: 'تبقى الإشعارات 30 يوماً',
};
const draw = (props: Partial<NotificationsPageProps>) =>
  render(<NotificationsPage {...words} groups={[]} onBack={vi.fn()} onOpen={vi.fn()} {...props} />);

describe('NotificationsPage', () => {
  it('المجموعة الفارغة لا تظهر، و«اجعل الكل مقروءاً» لاثنين فأكثر', () => {
    const mark = vi.fn();
    const groups = (n: number) => [
      { id: 't', title: 'اليوم', items: Array.from({ length: n }, (_, i) => row(`${i}`)) },
      { id: 'y', title: 'أمس', items: [] },
    ];
    const { unmount } = draw({ groups: groups(2), onMarkAllRead: mark });
    expect(screen.queryByText('أمس')).toBeNull();
    fireEvent.click(screen.getByText('اجعل الكل مقروءاً'));
    expect(mark).toHaveBeenCalledOnce();
    unmount();
    draw({ groups: groups(1) });
    expect(screen.queryByText('اجعل الكل مقروءاً')).toBeNull();
  });
  it('تحميل وفارغة', () => {
    const { container, unmount } = draw({ state: 'loading' });
    expect(container.querySelectorAll('.mds-notifications-page-skeleton')).toHaveLength(5);
    unmount();
    draw({ state: 'empty' });
    expect(screen.getByText('لا إشعارات بعد')).toBeTruthy();
  });
  it('إشعار يصل وأنت نازل: التمرير ينزل بقدره، ويظهر الزر', () => {
    const { container, rerender } = draw({ groups: [{ id: 't', title: 'اليوم', items: [row('a')] }] });
    const list = container.querySelector('.mds-notifications-page-list') as HTMLDivElement;
    let height = 1000;
    Object.defineProperty(list, 'scrollHeight', { get: () => height });
    const again = (items: NotificationData[]) =>
      rerender(<NotificationsPage {...words} groups={[{ id: 't', title: 'اليوم', items }]} onBack={vi.fn()} onOpen={vi.fn()} />);
    again([row('a', false)]);
    list.scrollTop = 300;
    height = 1090;
    again([row('n'), row('a', false)]);
    expect(list.scrollTop).toBe(390);
    expect(screen.getByText('إشعار جديد')).toBeTruthy();
  });
});
