import { render, fireEvent, cleanup, act } from '@testing-library/react';
import { describe, expect, it, vi, afterEach } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ar } from '../../i18n/ar';
import { MOTION_INVITE } from '../../motion/tokens';
import { AskButton } from './AskButton';
import { AskButtonStates } from './AskButton.states';

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe('AskButton — the bar tile (MAIN-SCREENS-1.1 §1.2 + ملحق الحركة 1.1 §2)', () => {
  it('the tile is a 40 face riding a real 48 touch zone, the symbol at 24', () => {
    const { container } = render(<AskButton onPress={() => {}} />);
    const btn = container.querySelector('.mds-ask-button') as HTMLElement;
    expect(btn).not.toBeNull();
    expect(btn.querySelector('.mds-ask-face svg')).not.toBeNull();
    const css = readFileSync(join(__dirname, 'AskButton.css'), 'utf8');
    expect(css).toContain('height: var(--mds-size-touch-min)');
    expect(css).toContain('height: var(--mds-size-bar-button)');
    // the tile's own anatomy: surface fill + hairline edge + radius-md
    expect(css).toContain('border: var(--mds-border-hairline) solid var(--mds-color-surface-edge)');
    expect(css).toContain('border-radius: var(--mds-radius-md)');
    expect(css).toContain('width: var(--mds-size-icon-24)');
    expect(AskButtonStates).toContain('default');
  });

  it('ds-states (the repair round): the pressed ROOT itself answers — the 48 zone flashes surface-pressed like IconButton\'s zone', () => {
    // The gate reads the TOUCHED CONTROL's own computed style (23.2). The
    // press used to paint ONLY the inner face (`.mds-ask-face`), so the
    // pressed button measured silent. The library's own 48-zone pattern
    // (IconButton: the root carries the zone's pressed fill, the visible
    // tile carries the design's scale+fill) closes it — both live, the
    // face keeps its design press, and the disabled zone stays clean.
    const css = readFileSync(join(__dirname, 'AskButton.css'), 'utf8');
    const rootBlock = css.split('.mds-ask-button:active,')[1]?.split('}')[0] ?? '';
    expect(rootBlock).toContain('background-color: var(--mds-color-surface-pressed)');
    // the face keeps its own design press (scale + fill)
    expect(css).toContain('.mds-ask-button:active .mds-ask-face');
    expect(css).toContain('transform: scale(var(--mds-motion-press-in-scale-button))');
    // the disabled zone never flashes
    const disabledBlock = css.split('.mds-ask-button:disabled:active,')[1]?.split('}')[0] ?? '';
    expect(disabledBlock).toContain('background-color: transparent');
  });

  it('shows the center dot only when unread (4.2) — on the symbol itself, so the capsule keeps it', () => {
    const first = render(<AskButton onPress={() => {}} />);
    expect(first.container.querySelector('.mds-ask-dot')).toBeNull();
    first.unmount();
    const second = render(<AskButton onPress={() => {}} selected />);
    const dot = second.container.querySelector('.mds-ask-symbol > .mds-ask-dot');
    expect(dot).not.toBeNull();
    expect(AskButtonStates).toContain('unreadDot');
  });

  it('carries the screen-reader names (§2-6): «اسأل Micro» and with the dot «اسأل Micro، فيه جواب جديد»', () => {
    const first = render(<AskButton onPress={() => {}} />);
    expect(first.container.querySelector('.mds-ask-button')?.getAttribute('aria-label')).toBe(
      ar['sr.ask'].text,
    );
    first.unmount();
    const second = render(<AskButton onPress={() => {}} selected />);
    expect(second.container.querySelector('.mds-ask-button')?.getAttribute('aria-label')).toBe(
      ar['sr.askUnread'].text,
    );
    expect(ar['sr.ask'].text).toBe('اسأل Micro');
    expect(ar['sr.askUnread'].text).toBe('اسأل Micro، فيه جواب جديد');
  });

  it('showLabel rides the capsule: «اسأل» in label-strong with the tile’s own paddings (§2-2)', () => {
    const { container } = render(<AskButton onPress={() => {}} showLabel />);
    const btn = container.querySelector('.mds-ask-button') as HTMLElement;
    expect(btn.getAttribute('data-ds-ask-labeled')).not.toBeNull();
    expect(btn.querySelector('.mds-ask-label')?.textContent).toBe(ar['ask.label'].text);
    const css = readFileSync(join(__dirname, 'AskButton.css'), 'utf8');
    expect(css).toContain('padding-inline: var(--mds-space-8) var(--mds-space-12)');
    expect(AskButtonStates).toContain('labeled');
  });

  it('the label FOLDS after the app drops showLabel (§2-3): one exit.sm ghost, then gone', () => {
    vi.useFakeTimers();
    const { container, rerender } = render(<AskButton onPress={() => {}} showLabel />);
    rerender(<AskButton onPress={() => {}} showLabel={false} />);
    const btn = container.querySelector('.mds-ask-button') as HTMLElement;
    expect(btn.getAttribute('data-ds-ask-label-fold')).toBe('true');
    expect(btn.querySelector('.mds-ask-label')).not.toBeNull();
    act(() => {
      vi.advanceTimersByTime(200);
    });
    expect(btn.querySelector('.mds-ask-label')).toBeNull();
    expect(AskButtonStates).toContain('labelFold');
  });

  it('a mount without a label never folds (the fold is a transition, not a state)', () => {
    const { container } = render(<AskButton onPress={() => {}} />);
    const btn = container.querySelector('.mds-ask-button') as HTMLElement;
    expect(btn.getAttribute('data-ds-ask-label-fold')).toBeNull();
    expect(btn.querySelector('.mds-ask-label')).toBeNull();
  });

  it('fires onLongPress after the hold (9.1) and the press rides the whole tile (ح02)', () => {
    vi.useFakeTimers();
    const onLongPress = vi.fn();
    const { container } = render(<AskButton onPress={() => {}} onLongPress={onLongPress} />);
    const btn = container.querySelector('.mds-ask-button') as HTMLElement;
    fireEvent.pointerDown(btn, { pointerId: 1, clientX: 10, clientY: 10 });
    vi.advanceTimersByTime(600);
    fireEvent.pointerUp(btn, { pointerId: 1 });
    expect(onLongPress).toHaveBeenCalledTimes(1);
    expect(AskButtonStates).toContain('longPressRecording');
  });

  it('Enter and Space fire the press (23.2)', () => {
    const onPress = vi.fn();
    const { container } = render(<AskButton onPress={onPress} />);
    const btn = container.querySelector('.mds-ask-button') as HTMLElement;
    fireEvent.keyDown(btn, { key: 'Enter' });
    fireEvent.keyDown(btn, { key: ' ' });
    expect(onPress).toHaveBeenCalledTimes(2);
  });
});

describe('AskButton invite (ح41 — ملحق الحركة 1.1 §3)', () => {
  it('armed: waits for the page\'s quiet, then plays ONCE and reports onInviteEnd(true)', () => {
    vi.useFakeTimers();
    const onInviteEnd = vi.fn();
    const { container } = render(<AskButton onPress={() => {}} invite onInviteEnd={onInviteEnd} />);
    const btn = container.querySelector('.mds-ask-button') as HTMLElement;
    expect(btn.getAttribute('data-ds-invite')).toBe('waiting');
    expect(AskButtonStates).toContain('inviteWaiting');
    act(() => {
      vi.advanceTimersByTime(MOTION_INVITE.idle);
    });
    expect(btn.getAttribute('data-ds-invite')).toBe('playing');
    expect(AskButtonStates).toContain('invitePlaying');
    act(() => {
      vi.advanceTimersByTime(MOTION_INVITE.ms + MOTION_INVITE['signal-extra'] + 20);
    });
    expect(onInviteEnd).toHaveBeenCalledTimes(1);
    expect(onInviteEnd).toHaveBeenCalledWith(true);
    expect(btn.getAttribute('data-ds-invite')).toBeNull();
  });

  it('any pointerdown in the page restarts the quiet count', () => {
    vi.useFakeTimers();
    const onInviteEnd = vi.fn();
    const { container } = render(<AskButton onPress={() => {}} invite onInviteEnd={onInviteEnd} />);
    act(() => {
      vi.advanceTimersByTime(MOTION_INVITE.idle - 100);
      fireEvent.pointerDown(window);
      vi.advanceTimersByTime(MOTION_INVITE.idle - 100);
    });
    const btn = container.querySelector('.mds-ask-button') as HTMLElement;
    // the quiet never completed: still waiting, nothing played
    expect(btn.getAttribute('data-ds-invite')).toBe('waiting');
    expect(onInviteEnd).not.toHaveBeenCalled();
    act(() => {
      vi.advanceTimersByTime(100);
    });
    expect(btn.getAttribute('data-ds-invite')).toBe('playing');
  });

  it('no quiet within max-wait → cancelled (ق1): onInviteEnd(false), nothing played', () => {
    vi.useFakeTimers();
    const onInviteEnd = vi.fn();
    render(<AskButton onPress={() => {}} invite onInviteEnd={onInviteEnd} />);
    // keep the page busy: an interaction right before every quiet completes
    act(() => {
      // an interaction just before every quiet completes keeps resetting
      // it until the cap decides (ق1)
      for (let t = 0; t < MOTION_INVITE['max-wait']; t += MOTION_INVITE.idle - 200) {
        vi.advanceTimersByTime(MOTION_INVITE.idle - 200);
        fireEvent.pointerDown(window);
      }
    });
    expect(onInviteEnd).toHaveBeenCalledTimes(1);
    expect(onInviteEnd).toHaveBeenCalledWith(false);
  });

  it('a press DURING the play cuts it (§3.5-2): Ask opens at once, onInviteEnd(false)', () => {
    vi.useFakeTimers();
    const onInviteEnd = vi.fn();
    const onPress = vi.fn();
    const { container } = render(
      <AskButton onPress={onPress} invite onInviteEnd={onInviteEnd} />,
    );
    act(() => {
      vi.advanceTimersByTime(MOTION_INVITE.idle);
    });
    const btn = container.querySelector('.mds-ask-button') as HTMLElement;
    expect(btn.getAttribute('data-ds-invite')).toBe('playing');
    fireEvent.pointerDown(btn, { pointerId: 1, clientX: 5, clientY: 5 });
    fireEvent.pointerUp(btn, { pointerId: 1 });
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(onInviteEnd).toHaveBeenCalledWith(false);
    expect(btn.getAttribute('data-ds-invite')).toBeNull();
  });

  it('inviteAllowed false at the play moment goes back to waiting (§3)', () => {
    vi.useFakeTimers();
    const onInviteEnd = vi.fn();
    let allowed = false;
    const { container, rerender } = render(
      <AskButton onPress={() => {}} invite onInviteEnd={onInviteEnd} inviteAllowed={() => allowed} />,
    );
    act(() => {
      vi.advanceTimersByTime(MOTION_INVITE.idle);
    });
    const btn = container.querySelector('.mds-ask-button') as HTMLElement;
    expect(btn.getAttribute('data-ds-invite')).toBe('waiting');
    allowed = true;
    rerender(
      <AskButton onPress={() => {}} invite onInviteEnd={onInviteEnd} inviteAllowed={() => allowed} />,
    );
    act(() => {
      vi.advanceTimersByTime(MOTION_INVITE.idle);
    });
    expect(btn.getAttribute('data-ds-invite')).toBe('playing');
  });

  it('lowering the arm re-arms a fresh invite (once per arm, §3)', () => {
    vi.useFakeTimers();
    const onInviteEnd = vi.fn();
    const { container, rerender } = render(
      <AskButton onPress={() => {}} invite onInviteEnd={onInviteEnd} />,
    );
    act(() => {
      vi.advanceTimersByTime(MOTION_INVITE.idle + MOTION_INVITE.ms + MOTION_INVITE['signal-extra'] + 20);
    });
    expect(onInviteEnd).toHaveBeenCalledWith(true);
    // the arm drops and rises again: a fresh wait
    rerender(<AskButton onPress={() => {}} onInviteEnd={onInviteEnd} />);
    rerender(<AskButton onPress={() => {}} invite onInviteEnd={onInviteEnd} />);
    const btn = container.querySelector('.mds-ask-button') as HTMLElement;
    expect(btn.getAttribute('data-ds-invite')).toBe('waiting');
  });

  it('the invite rides motion.css keyframes through planted vars — no raw value in any rule', () => {
    const css = readFileSync(join(__dirname, '../../motion/motion.css'), 'utf8');
    expect(css).toContain('var(--ds-motion-invite-ms)');
    expect(css).toContain('calc(var(--ds-motion-invite-ms) + var(--ds-motion-invite-signal-extra))');
    expect(css).toContain('translateY(calc(var(--ds-motion-invite-offset) * -1))');
    // the units are the generated icon's own module paths (no wrapper was added)
    expect(css).toContain('#module-right path');
  });
});
