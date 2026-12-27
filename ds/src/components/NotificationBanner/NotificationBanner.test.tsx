import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { NotificationBanner } from './NotificationBanner';

const item = { id: 'n1', media: { kind: 'icon', icon: 'flag' } as const, text: ['بلاغ جديد'], context: 'حجز 20944' };

describe('NotificationBanner', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());
  it('تختفي بعد 5 ثوانٍ، ولا تأخذ التركيز', () => {
    const dismiss = vi.fn();
    render(<NotificationBanner item={item} onOpen={vi.fn()} onDismiss={dismiss} />);
    act(() => vi.advanceTimersByTime(4900));
    expect(dismiss).not.toHaveBeenCalled();
    act(() => vi.advanceTimersByTime(200));
    expect(dismiss).toHaveBeenCalledWith('n1');
    expect(document.activeElement).toBe(document.body);
  });
  it('الضغط يفتح، والسحب لأعلى يخفي ولا يفتح', () => {
    const open = vi.fn();
    const dismiss = vi.fn();
    render(<NotificationBanner item={item} onOpen={open} onDismiss={dismiss} />);
    const card = screen.getByRole('button', { hidden: true });
    fireEvent.pointerDown(card, { clientY: 60 });
    fireEvent.pointerMove(card, { clientY: 30 });
    fireEvent.click(card);
    expect(dismiss).toHaveBeenCalledOnce();
    expect(open).not.toHaveBeenCalled();
    fireEvent.pointerDown(card, { clientY: 60 });
    fireEvent.click(card);
    expect(open).toHaveBeenCalledWith('n1');
  });
});
