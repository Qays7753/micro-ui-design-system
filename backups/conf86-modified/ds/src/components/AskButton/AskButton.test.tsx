import { render, fireEvent, cleanup, act } from '@testing-library/react';
import { describe, expect, it, vi, afterEach } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ar } from '../../i18n/ar';
import { MOTION_INVITE } from '../../motion/tokens';
import { getToken } from '../../tokens/tokens';
import { AskButton } from './AskButton';
import { AskButtonStates } from './AskButton.states';

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe('AskButton — the bar mark (MAIN-SCREENS-1.1 §1.2 + ملحق الحركة 1.1 §2 + القرار 78أ)', () => {
  it('the bare logo rides a real 48 touch zone — the mark fills the bell tile’s own 40 box (78أ)', () => {
    const { container } = render(<AskButton onPress={() => {}} />);
    const btn = container.querySelector('.mds-ask-button') as HTMLElement;
    expect(btn).not.toBeNull();
    expect(btn.querySelector('.mds-ask-face svg')).not.toBeNull();
    const css = readFileSync(join(__dirname, 'AskButton.css'), 'utf8');
    expect(css).toContain('height: var(--mds-size-touch-min)');
    expect(css).toContain('height: var(--mds-size-bar-button)');
    // the mark fills the notifications tile's own box (78أ: «الشعار
    // يملأ ذلك الصندوق») — no icon-24 sizing anywhere on the face.
    expect(css).toContain('width: var(--mds-size-bar-button)');
    expect(css).not.toContain('width: var(--mds-size-icon-24)');
    expect(AskButtonStates).toContain('default');
  });

  it('القرار 78أ — the logo is ALONE: no border, no background, no radius on the face (computed-style contract)', () => {
    // The breaking contract of the round: the interim 40-tile (surface
    // fill + hairline edge + radius-md) is GONE. The face paints
    // NOTHING — the logo alone reads — and both engines' probe reads
    // the computed style live; this test pins the stylesheet itself.
    const { container } = render(<AskButton onPress={() => {}} />);
    expect(container.querySelector('.mds-ask-face svg')).not.toBeNull();
    const css = readFileSync(join(__dirname, 'AskButton.css'), 'utf8');
    const face = css.split('.mds-ask-face {')[1]?.split('}')[0] ?? '';
    expect(face).not.toContain('border: var(--mds-border-hairline)');
    expect(face).not.toContain('border-radius');
    expect(face).not.toContain('background-color: var(--mds-color-surface)');
    expect(face).toContain('background-color: transparent');
    // no tile paint anywhere in the file — the old anatomy tokens are
    // gone from the stylesheet entirely (the disabled rules included).
    expect(css).not.toContain('var(--mds-color-surface-edge)');
    expect(css).not.toContain('var(--mds-radius-md)');
    expect(css).not.toContain('var(--mds-size-icon-24)');
  });

  it('ds-states (the repair round): the pressed ROOT itself answers — the 48 zone flashes surface-pressed like IconButton\'s zone, and 78أ keeps the face a silent scaler', () => {
    // The gate reads the TOUCHED CONTROL's own computed style (23.2). The
    // press used to paint ONLY the inner face (`.mds-ask-face`), so the
    // pressed button measured silent. The library's own 48-zone pattern
    // (IconButton: the root carries the zone's pressed fill, the visible
    // mark carries the design's scale) closes it — both live, and the
    // disabled zone stays clean. 78أ: the FACE carries the scale ALONE
    // (the boxless logo), never a fill.
    const css = readFileSync(join(__dirname, 'AskButton.css'), 'utf8');
    const rootBlock = css.split('.mds-ask-button:active,')[1]?.split('}')[0] ?? '';
    expect(rootBlock).toContain('background-color: var(--mds-color-surface-pressed)');
    // the face keeps its own design press (the bare logo's scale)
    expect(css).toContain('.mds-ask-button:active .mds-ask-face');
    expect(css).toContain('transform: scale(var(--mds-motion-press-scale-button))');
    const facePress = css.split('.mds-ask-button:active .mds-ask-face,')[1]?.split('}')[0] ?? '';
    expect(facePress).not.toContain('background-color');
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

  it('carries the screen-reader names (§2-6, Decision 22): «اسأل مايكرو» and with the dot «اسأل مايكرو، فيه جواب جديد»', () => {
    const first = render(<AskButton onPress={() => {}} />);
    expect(first.container.querySelector('.mds-ask-button')?.getAttribute('aria-label')).toBe(
      ar['sr.ask'].text,
    );
    first.unmount();
    const second = render(<AskButton onPress={() => {}} selected />);
    expect(second.container.querySelector('.mds-ask-button')?.getAttribute('aria-label')).toBe(
      ar['sr.askUnread'].text,
    );
    expect(ar['sr.ask'].text).toBe('اسأل مايكرو');
    expect(ar['sr.askUnread'].text).toBe('اسأل مايكرو، فيه جواب جديد');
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


describe('AskButton invite tip (K1.5 — DESIGN-STANDARD-4.0, A4)', () => {
  const TIP_MS: number = getToken('motion.brand.invite.tip-ms');
  /** Drive the armed roll to its completed end (quiet → play → end(true)). */
  const playTheRoll = () => {
    act(() => {
      vi.advanceTimersByTime(MOTION_INVITE.idle);
      vi.advanceTimersByTime(MOTION_INVITE.ms + MOTION_INVITE['signal-extra'] + 20);
    });
  };

  // K1.5.7 ق1 — after onInviteEnd(true), allowed, no blocker: the bubble
  // appears (the roll plays first; M4: one motion at a time).
  it('ق1: rides the completed roll — the bubble shows the host’s text and stays silent until its end', () => {
    vi.useFakeTimers();
    const onInviteEnd = vi.fn();
    const onInviteTipEnd = vi.fn();
    const { container } = render(
      <AskButton
        onPress={() => {}}
        invite
        onInviteEnd={onInviteEnd}
        inviteTip="اسأل مايكرو"
        inviteTipAllowed
        onInviteTipEnd={onInviteTipEnd}
      />,
    );
    expect(container.querySelector('[data-ds-ask-tip]')).toBeNull();
    playTheRoll();
    expect(onInviteEnd).toHaveBeenCalledWith(true);
    const tip = container.querySelector('[data-ds-ask-tip]') as HTMLElement;
    expect(tip).not.toBeNull();
    // K1.5.6: aria-hidden — the screen reader hears the button's name
    expect(tip.getAttribute('aria-hidden')).toBe('true');
    expect(tip.querySelector('.mds-ask-tip-body')?.textContent).toBe('اسأل مايكرو');
    expect(onInviteTipEnd).not.toHaveBeenCalled();
    // its stay is motion.brand.invite.tip-ms — the timeout ends it
    act(() => {
      vi.advanceTimersByTime(TIP_MS);
    });
    expect(onInviteTipEnd).toHaveBeenCalledTimes(1);
    expect(onInviteTipEnd).toHaveBeenCalledWith('timeout');
  });

  // K1.5.7 ق2 — a K1.5.1 blocker: never shows, onInviteTipEnd('blocked')
  it('ق2: a focused field at the roll’s end blocks the show — «blocked», no bubble', () => {
    vi.useFakeTimers();
    const onInviteTipEnd = vi.fn();
    const { container } = render(
      <div>
        <input aria-label="f" />
        <AskButton
          onPress={() => {}}
          invite
          onInviteEnd={() => {}}
          inviteTip="اسأل مايكرو"
          inviteTipAllowed
          onInviteTipEnd={onInviteTipEnd}
        />
      </div>,
    );
    (container.querySelector('input') as HTMLInputElement).focus();
    playTheRoll();
    expect(container.querySelector('[data-ds-ask-tip]')).toBeNull();
    expect(onInviteTipEnd).toHaveBeenCalledTimes(1);
    expect(onInviteTipEnd).toHaveBeenCalledWith('blocked');
  });

  // K1.5.7 ق3 — a press that starts before the tap-guard: a normal
  // touch — dismissed, opens nothing
  it('ق3: a press on the body inside the 500ms guard dismisses and never opens Ask', () => {
    vi.useFakeTimers();
    const onPress = vi.fn();
    const onInviteTipEnd = vi.fn();
    const { container } = render(
      <AskButton
        onPress={onPress}
        invite
        onInviteEnd={() => {}}
        inviteTip="اسأل مايكرو"
        inviteTipAllowed
        onInviteTipEnd={onInviteTipEnd}
      />,
    );
    playTheRoll();
    const body = container.querySelector('.mds-ask-tip-body') as HTMLElement;
    expect(body).not.toBeNull();
    // real performance.now: microseconds after the show — inside the guard
    fireEvent.pointerDown(body, { pointerId: 9, clientX: 10, clientY: 10 });
    expect(onInviteTipEnd).toHaveBeenCalledWith('dismissed');
    expect(onPress).not.toHaveBeenCalled();
  });

  // K1.5.7 ق4 — a touch on a button OUTSIDE: that button's own press
  // fires AND the bubble closes (dismissed) — the bubble swallows nothing
  it('ق4: an outside touch reaches its target and closes the bubble', () => {
    vi.useFakeTimers();
    const otherPress = vi.fn();
    const onInviteTipEnd = vi.fn();
    const { container } = render(
      <div>
        <button type="button" onClick={otherPress}>خارج</button>
        <AskButton
          onPress={() => {}}
          invite
          onInviteEnd={() => {}}
          inviteTip="اسأل مايكرو"
          inviteTipAllowed
          onInviteTipEnd={onInviteTipEnd}
        />
      </div>,
    );
    playTheRoll();
    const outside = container.querySelector('button:not(.mds-ask-button)') as HTMLButtonElement;
    fireEvent.pointerDown(outside, { pointerId: 5 });
    expect(onInviteTipEnd).toHaveBeenCalledWith('dismissed');
    fireEvent.click(outside);
    expect(otherPress).toHaveBeenCalledTimes(1);
  });

  // K1.5.7 ق5 — the rect protection: anything interactive under one of
  // the five points blocks the show
  it('ق5: an interactive element under the body rect blocks it («blocked»)', () => {
    vi.useFakeTimers();
    const onInviteTipEnd = vi.fn();
    const original = document.elementsFromPoint;
    const target = document.createElement('button');
    document.elementsFromPoint = (() => [target]) as unknown as typeof document.elementsFromPoint;
    try {
      const { container } = render(
        <AskButton
          onPress={() => {}}
          invite
          onInviteEnd={() => {}}
          inviteTip="اسأل مايكرو"
          inviteTipAllowed
          onInviteTipEnd={onInviteTipEnd}
        />,
      );
      playTheRoll();
      expect(onInviteTipEnd).toHaveBeenCalledWith('blocked');
      // the measuring frame never painted a bubble
      const tip = container.querySelector('[data-ds-ask-tip]') as HTMLElement | null;
      expect(tip === null || tip.style.visibility === 'hidden' || tip.className.includes('--out')).toBe(true);
    } finally {
      document.elementsFromPoint = original;
    }
  });

  // K1.5.3 — the intentional press: after the guard, a pointerup on the
  // body with < press-cancel-px of movement opens Ask ('opened')
  it('after the guard, a still pointerup on the body opens Ask («opened»)', () => {
    vi.useFakeTimers();
    const onPress = vi.fn();
    const onInviteTipEnd = vi.fn();
    const nowSpy = vi.spyOn(performance, 'now');
    let fakeNow = 1000;
    nowSpy.mockImplementation(() => fakeNow);
    try {
      const { container } = render(
        <AskButton
          onPress={onPress}
          invite
          onInviteEnd={() => {}}
          inviteTip="اسأل مايكرو"
          inviteTipAllowed
          onInviteTipEnd={onInviteTipEnd}
        />,
      );
      playTheRoll();
      fakeNow += getToken('quality.invite-tip-tap-guard-ms') + 10; // past the guard
      const body = container.querySelector('.mds-ask-tip-body') as HTMLElement;
      fireEvent.pointerDown(body, { pointerId: 3, clientX: 10, clientY: 10 });
      fireEvent.pointerUp(body, { pointerId: 3, clientX: 11, clientY: 10 }); // moved 1 < 8
      expect(onInviteTipEnd).toHaveBeenCalledWith('opened');
      expect(onPress).toHaveBeenCalledTimes(1);
    } finally {
      nowSpy.mockRestore();
    }
  });

  // K1.5.3 — a press on AskButton itself while the tip shows → 'opened'
  it('a press on AskButton itself ends the bubble as «opened»', () => {
    vi.useFakeTimers();
    const onPress = vi.fn();
    const onInviteTipEnd = vi.fn();
    const { container } = render(
      <AskButton
        onPress={onPress}
        invite
        onInviteEnd={() => {}}
        inviteTip="اسأل مايكرو"
        inviteTipAllowed
        onInviteTipEnd={onInviteTipEnd}
      />,
    );
    playTheRoll();
    const btn = container.querySelector('.mds-ask-button') as HTMLElement;
    fireEvent.pointerDown(btn, { pointerId: 7 });
    fireEvent.pointerUp(btn, { pointerId: 7 });
    expect(onInviteTipEnd).toHaveBeenCalledWith('opened');
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  // K1.5.5 — the roll cancelled (a press during the play): no bubble
  it('a cancelled roll never bubbles (K1.5.5)', () => {
    vi.useFakeTimers();
    const onInviteTipEnd = vi.fn();
    const { container } = render(
      <AskButton
        onPress={() => {}}
        invite
        onInviteEnd={() => {}}
        inviteTip="اسأل مايكرو"
        inviteTipAllowed
        onInviteTipEnd={onInviteTipEnd}
      />,
    );
    act(() => {
      vi.advanceTimersByTime(MOTION_INVITE.idle); // playing
    });
    const btn = container.querySelector('.mds-ask-button') as HTMLElement;
    fireEvent.pointerDown(btn, { pointerId: 4 });
    fireEvent.pointerUp(btn, { pointerId: 4 });
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(container.querySelector('[data-ds-ask-tip]')).toBeNull();
    expect(onInviteTipEnd).not.toHaveBeenCalled();
  });

  // K1.5.2 — the host's closed gate: no bubble, no callback
  it('inviteTipAllowed={false}: no bubble and no callback (the host owns its own stop)', () => {
    vi.useFakeTimers();
    const onInviteTipEnd = vi.fn();
    const { container } = render(
      <AskButton
        onPress={() => {}}
        invite
        onInviteEnd={() => {}}
        inviteTip="اسأل مايكرو"
        inviteTipAllowed={false}
        onInviteTipEnd={onInviteTipEnd}
      />,
    );
    playTheRoll();
    expect(container.querySelector('[data-ds-ask-tip]')).toBeNull();
    expect(onInviteTipEnd).not.toHaveBeenCalled();
  });

  // K1.5.1 — a blocker APPEARING mid-show interrupts
  it('a blocker appearing mid-show interrupts the bubble («interrupted»)', () => {
    vi.useFakeTimers();
    const onInviteTipEnd = vi.fn();
    const { container } = render(
      <div>
        <input aria-label="later" />
        <AskButton
          onPress={() => {}}
          invite
          onInviteEnd={() => {}}
          inviteTip="اسأل مايكرو"
          inviteTipAllowed
          onInviteTipEnd={onInviteTipEnd}
        />
      </div>,
    );
    playTheRoll();
    expect(container.querySelector('[data-ds-ask-tip]')).not.toBeNull();
    (container.querySelector('input') as HTMLInputElement).focus();
    act(() => {
      vi.advanceTimersByTime(300); // the 250ms heartbeat sees it
    });
    expect(onInviteTipEnd).toHaveBeenCalledWith('interrupted');
  });
});
