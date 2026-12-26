import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { NotificationRow } from './NotificationRow';
import type { NotificationData } from './NotificationRow.types';

const item: NotificationData = {
  id: 'o1',
  media: { kind: 'photo', src: 'x.webp' },
  stamp: 'tag',
  text: ['وافق ', { name: 'عمر الزعبي' }, ' بسعر ', { amount: '4 د' }],
  context: 'فستان سهرة',
  time: 'قبل 10 دقائق',
  unread: true,
  due: 'ينتهي بعد 50 دقيقة',
  actions: [
    { id: 'yes', text: ['وافق بـ ', { amount: '4 د' }], tone: 'main' },
    { id: 'no', text: ['ارفض'], tone: 'quiet' },
  ],
  actionsWhenHidden: [{ id: 'view', text: ['افتح العرض'], tone: 'main' }],
};

describe('NotificationRow', () => {
  it('الصف يفتح، والزر يرسل حدثه وحده', () => {
    const open = vi.fn();
    const act = vi.fn();
    render(<NotificationRow item={item} onOpen={open} onAction={act} />);
    fireEvent.click(screen.getByRole('button', { name: /^وافق بـ/ }));
    expect(act).toHaveBeenCalledWith('o1', 'yes');
    expect(open).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: /^جديد\. وافق عمر الزعبي/ }));
    expect(open).toHaveBeenCalledWith('o1');
  });
  it('مبالغ مخفية: لا رقم، وزر العرض مكان الموافقة', () => {
    const { container } = render(<NotificationRow item={{ ...item, due: undefined, time: 'الآن' }} hidden onOpen={vi.fn()} />);
    expect(container.innerHTML).not.toContain('4 د');
    expect(screen.getByRole('button', { name: 'افتح العرض' })).toBeTruthy();
    expect(screen.queryByText('ارفض')).toBeNull();
  });
  it('النتيجة تحل محل الأزرار والمهلة، وبلا إنترنت الأزرار معطلة', () => {
    const { rerender } = render(<NotificationRow item={item} offline onOpen={vi.fn()} />);
    expect((screen.getByRole('button', { name: 'ارفض' }) as HTMLButtonElement).disabled).toBe(true);
    rerender(<NotificationRow item={{ ...item, result: 'وافقت. تأكد الحجز.' }} onOpen={vi.fn()} />);
    expect(screen.queryByText('ارفض')).toBeNull();
    expect(screen.queryByText(/ينتهي/)).toBeNull();
    expect(screen.getByText('وافقت. تأكد الحجز.')).toBeTruthy();
  });
});
