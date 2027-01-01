import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { NotificationRow } from './NotificationRow';
import type { NotificationData } from './NotificationRow.types';

const item: NotificationData = {
  id: 'o1',
  media: { kind: 'photo', src: 'x.webp' },
  stamp: 'tag',
  text: ['وافق ', { name: 'عمر الزعبي' }, ' بسعر ', { amount: '4' }],
  context: 'فستان سهرة',
  time: 'قبل 10 دقائق',
  unread: true,
  due: 'ينتهي بعد 50 دقيقة',
  actions: [
    { id: 'yes', text: ['وافق بـ ', { amount: '4' }], tone: 'main' },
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

describe('ROUND-FIX §9b task 4 (NotificationRow)', () => {
  it('the bold part of an unread sentence rides the title weight token (600) — no hand-written 700', () => {
    const css = readFileSync(join(__dirname, 'NotificationRow.css'), 'utf8');
    expect(css).not.toMatch(/font-weight:\s*700/);
    expect(css).toMatch(/\.mds-notification-row--unread \.mds-notification-row-text b \{[\s\S]*?var\(--mds-type-notification-name-weight\)/);
    const tokens = readFileSync(join(__dirname, '../../tokens/tokens.css'), 'utf8');
    expect(tokens).toContain('--mds-type-notification-name-weight: 600');
  });
});

describe('جولة الإصلاح 31/12/2026 (NotificationRow)', () => {
  it('R1/6: نص الوقت كله في عنصر واحد — «أمس 9:30 ص» لا ينكسر ثلاثة أسطر', () => {
    const { container } = render(
      <NotificationRow item={{ ...item, time: 'أمس 9:30 ص' }} onOpen={vi.fn()} />,
    );
    const timeText = container.querySelector('.mds-notification-row-time-text');
    expect(timeText?.textContent).toBe('أمس 9:30 ص');
    // the time column has exactly two children: the one text element and the dot
    expect(container.querySelector('.mds-notification-row-time')?.children.length).toBe(2);
  });

  it('R3/9 وD8: زرا القرار من Button، والهادئ (الرفض) أولاً على اليمين والأساسي (الموافقة) بعده على اليسار', () => {
    const { container } = render(<NotificationRow item={item} onOpen={vi.fn()} />);
    const actions = Array.from(container.querySelectorAll('.mds-notification-row-actions .mds-notification-row-action'));
    expect(actions.length).toBe(2);
    expect(actions.every((a) => a.classList.contains('mds-button'))).toBe(true);
    expect(actions[0]?.textContent).toBe('ارفض');
    expect(actions[0]?.className).toContain('mds-button--secondary');
    expect(actions[1]?.textContent).toContain('وافق بـ');
    expect(actions[1]?.className).toContain('mds-button--primary');
    expect(actions[1]?.className).not.toContain('mds-button--secondary');
    // the hand-drawn tones are gone
    expect(container.querySelector('.mds-notification-row-action--main, .mds-notification-row-action--quiet')).toBeNull();
  });
});
