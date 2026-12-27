import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { usePress } from './use-press';

function PressProbe({
  onPress,
  onLongPress,
  disabled,
}: {
  onPress?: () => void;
  onLongPress?: () => void;
  disabled?: boolean;
}) {
  const { isPressed, pressProps } = usePress({ onPress, onLongPress, disabled });
  return (
    <button type="button" data-pressed={isPressed ? 'yes' : 'no'} {...pressProps}>
      press me
    </button>
  );
}

function press(element: HTMLElement, clientX: number, clientY: number) {
  fireEvent.pointerDown(element, { clientX, clientY, pointerId: 1, button: 0, pointerType: 'touch' });
}

describe('usePress', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it('fires onPress on release and tracks the pressed state', () => {
    const onPress = vi.fn();
    render(<PressProbe onPress={onPress} />);
    const button = screen.getByRole('button');

    press(button, 100, 100);
    expect(button.dataset.pressed).toBe('yes');

    fireEvent.pointerUp(button, { pointerId: 1 });
    expect(button.dataset.pressed).toBe('no');
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('cancels when the pointer moves more than 8px (motion.press-cancel-px)', () => {
    const onPress = vi.fn();
    render(<PressProbe onPress={onPress} />);
    const button = screen.getByRole('button');

    press(button, 100, 100);
    fireEvent.pointerMove(button, { clientX: 120, clientY: 104, pointerId: 1 }); // > 8px
    expect(button.dataset.pressed).toBe('no');

    fireEvent.pointerUp(button, { pointerId: 1 });
    expect(onPress).not.toHaveBeenCalled();
  });

  it('keeps the press when the pointer moves within 8px', () => {
    const onPress = vi.fn();
    render(<PressProbe onPress={onPress} />);
    const button = screen.getByRole('button');

    press(button, 100, 100);
    fireEvent.pointerMove(button, { clientX: 105, clientY: 104, pointerId: 1 }); // ~6.4px
    expect(button.dataset.pressed).toBe('yes');

    fireEvent.pointerUp(button, { pointerId: 1 });
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('cancels on pointercancel (scrolling takes over)', () => {
    const onPress = vi.fn();
    render(<PressProbe onPress={onPress} />);
    const button = screen.getByRole('button');

    press(button, 100, 100);
    fireEvent.pointerCancel(button, { pointerId: 1 });
    expect(button.dataset.pressed).toBe('no');
    expect(onPress).not.toHaveBeenCalled();
  });

  it('fires onLongPress after 500ms and suppresses onPress', () => {
    const onPress = vi.fn();
    const onLongPress = vi.fn();
    render(<PressProbe onPress={onPress} onLongPress={onLongPress} />);
    const button = screen.getByRole('button');

    press(button, 100, 100);
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(onLongPress).toHaveBeenCalledTimes(1);

    fireEvent.pointerUp(button, { pointerId: 1 });
    expect(onPress).not.toHaveBeenCalled(); // the long-press already acted
  });

  it('ignores presses entirely when disabled (BRIEF 23.24(15))', () => {
    const onPress = vi.fn();
    render(<PressProbe onPress={onPress} disabled />);
    const button = screen.getByRole('button');

    press(button, 100, 100);
    expect(button.dataset.pressed).toBe('no');
    fireEvent.pointerUp(button, { pointerId: 1 });
    expect(onPress).not.toHaveBeenCalled();
  });

  it('ignores non-primary mouse buttons', () => {
    const onPress = vi.fn();
    render(<PressProbe onPress={onPress} />);
    const button = screen.getByRole('button');

    fireEvent.pointerDown(button, { clientX: 10, clientY: 10, button: 2, pointerType: 'mouse' });
    expect(button.dataset.pressed).toBe('no');
  });

  it('K5: a touch pointerdown never calls setPointerCapture (the browser owns the scroll)', () => {
    const onPress = vi.fn();
    render(<PressProbe onPress={onPress} />);
    const button = screen.getByRole('button');
    const capture = vi.fn();
    button.setPointerCapture = capture;

    press(button, 100, 100); // pointerType: 'touch'
    expect(button.dataset.pressed).toBe('yes');
    expect(capture).not.toHaveBeenCalled();

    fireEvent.pointerUp(button, { pointerId: 1 });
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('K5: a mouse pointerdown still captures (drag away keeps tracking)', () => {
    const onPress = vi.fn();
    render(<PressProbe onPress={onPress} />);
    const button = screen.getByRole('button');
    const capture = vi.fn();
    button.setPointerCapture = capture;

    fireEvent.pointerDown(button, { clientX: 100, clientY: 100, button: 0, pointerId: 1, pointerType: 'mouse' });
    expect(button.dataset.pressed).toBe('yes');
    expect(capture).toHaveBeenCalledTimes(1);

    fireEvent.pointerUp(button, { pointerId: 1 });
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('ف1: fires onPress for the keyboard click (Enter/Space — detail 0, no pointer)', () => {
    const onPress = vi.fn();
    render(<PressProbe onPress={onPress} />);
    const button = screen.getByRole('button');

    // jsdom does not synthesize the platform click on Enter — the browser's
    // keyboard click is the click itself (detail 0, no pointer behind it).
    button.focus();
    fireEvent.keyDown(button, { key: 'Enter' });
    fireEvent.click(button); // what a real browser dispatches for Enter
    expect(onPress).toHaveBeenCalledTimes(1);

    fireEvent.keyDown(button, { key: ' ' });
    fireEvent.keyUp(button, { key: ' ' });
    fireEvent.click(button); // what a real browser dispatches for Space
    expect(onPress).toHaveBeenCalledTimes(2);
  });

  it('ف1: one tap = one call — the click echo right after pointerup never double-fires', () => {
    const onPress = vi.fn();
    render(<PressProbe onPress={onPress} />);
    const button = screen.getByRole('button');

    press(button, 100, 100);
    fireEvent.pointerUp(button, { pointerId: 1 });
    fireEvent.click(button, { detail: 1 }); // the pointer's own click
    expect(onPress).toHaveBeenCalledTimes(1);

    // jsdom's bare click helper (detail defaults to 0) is the same echo:
    fireEvent.pointerDown(button, { clientX: 100, clientY: 100, pointerId: 2, button: 0, pointerType: 'touch' });
    fireEvent.pointerUp(button, { pointerId: 2 });
    fireEvent.click(button);
    expect(onPress).toHaveBeenCalledTimes(2);
  });

  it('ف1: a cancelled drag keeps its click silent (down, move > 8px, up, click)', () => {
    const onPress = vi.fn();
    render(<PressProbe onPress={onPress} />);
    const button = screen.getByRole('button');

    press(button, 100, 100);
    fireEvent.pointerMove(button, { clientX: 130, clientY: 100, pointerId: 1 });
    fireEvent.pointerUp(button, { pointerId: 1 });
    fireEvent.click(button, { detail: 1 }); // down+up on the element still click
    expect(onPress).not.toHaveBeenCalled();
  });

  it('ف1: a click after the pointer window passes fires again (a real keyboard press)', () => {
    const onPress = vi.fn();
    render(<PressProbe onPress={onPress} />);
    const button = screen.getByRole('button');

    press(button, 100, 100);
    fireEvent.pointerUp(button, { pointerId: 1 });
    expect(onPress).toHaveBeenCalledTimes(1);

    act(() => {
      vi.advanceTimersByTime(150); // past CLICK_AFTER_POINTER_MS (100)
    });
    fireEvent.click(button); // keyboard press — a NEW press, not the echo
    expect(onPress).toHaveBeenCalledTimes(2);
  });

  it('ف1: a pointer click with detail >= 1 never rides the keyboard path', () => {
    const onPress = vi.fn();
    render(<PressProbe onPress={onPress} />);
    const button = screen.getByRole('button');

    fireEvent.click(button, { detail: 1 }); // no pointerup served it — still not keyboard
    expect(onPress).not.toHaveBeenCalled();
  });

  it('ف1: keyboard clicks are ignored when disabled (BRIEF 23.24(15))', () => {
    const onPress = vi.fn();
    render(<PressProbe onPress={onPress} disabled />);
    const button = screen.getByRole('button');

    fireEvent.click(button);
    expect(onPress).not.toHaveBeenCalled();
  });

  it('K5: a pen pointerdown still captures (mouse and pen only)', () => {
    render(<PressProbe onPress={() => {}} />);
    const button = screen.getByRole('button');
    const capture = vi.fn();
    button.setPointerCapture = capture;

    fireEvent.pointerDown(button, { clientX: 100, clientY: 100, pointerId: 1, pointerType: 'pen' });
    expect(capture).toHaveBeenCalledTimes(1);
    fireEvent.pointerUp(button, { pointerId: 1 });
  });
});
