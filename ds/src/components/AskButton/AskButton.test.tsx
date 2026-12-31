import { render, fireEvent, cleanup, act } from '@testing-library/react';
import { describe, expect, it, vi, afterEach, beforeEach } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createRef } from 'react';
import { ar } from '../../i18n/ar';
import { getToken } from '../../tokens/tokens';
import { AskButton } from './AskButton';
import { AskButtonStates } from './AskButton.states';

/* ── ساعة MicroLogo: إطار كل 16 (نمط اختبار المكوّن نفسه) ────────────── */
let now = 0;
let frames: Map<number, FrameRequestCallback>;
let frameId = 0;

function run(ms: number): void {
  const end = now + ms;
  while (now < end) {
    now += 16;
    const due = [...frames.values()];
    frames.clear();
    act(() => due.forEach((f) => f(now)));
  }
}

beforeEach(() => {
  frames = new Map();
  now = 0;
  frameId = 0;
  vi.stubGlobal('requestAnimationFrame', (f: FrameRequestCallback) => {
    frames.set(++frameId, f);
    return frameId;
  });
  vi.stubGlobal('cancelAnimationFrame', (n: number) => frames.delete(n));
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

/** السطر الجاهز (r6 §4): الحركة على جذر MicroLogo داخل الزر. */
const logoMotion = (container: HTMLElement): string | null =>
  container.querySelector('.mds-ask-face .mds-micro-logo')?.getAttribute('data-motion') ?? null;

describe('AskButton — the bar mark (MAIN-SCREENS-1.1 §1.2 + MICRO-R6/القرار 93 + القرار 78أ)', () => {
  it('the MicroLogo mark rides a real 48 touch zone — it fills the bell tile’s own 40 box (78أ + r6 §4)', () => {
    const { container } = render(<AskButton onPress={() => {}} />);
    const btn = container.querySelector('.mds-ask-button') as HTMLElement;
    expect(btn).not.toBeNull();
    // the mark is the MicroLogo itself (r6 §4's ready line) at 40
    const logo = container.querySelector('.mds-ask-face .mds-micro-logo') as HTMLElement;
    expect(logo).not.toBeNull();
    expect(logo.style.width).toBe(`${getToken('size.ask-button')}px`);
    expect(logo.querySelector('svg')).not.toBeNull();
    const css = readFileSync(join(__dirname, 'AskButton.css'), 'utf8');
    expect(css).toContain('height: var(--mds-size-touch-min)');
    expect(css).toContain('height: var(--mds-size-bar-button)');
    expect(css).toContain('width: var(--mds-size-bar-button)');
    expect(AskButtonStates).toContain('default');
  });

  it('القرار 78أ — the logo is ALONE: no border, no background, no radius on the face (computed-style contract)', () => {
    const { container } = render(<AskButton onPress={() => {}} />);
    expect(container.querySelector('.mds-ask-face svg')).not.toBeNull();
    const css = readFileSync(join(__dirname, 'AskButton.css'), 'utf8');
    const face = css.split('.mds-ask-face {')[1]?.split('}')[0] ?? '';
    expect(face).not.toContain('border: var(--mds-border-hairline)');
    expect(face).not.toContain('border-radius');
    expect(face).not.toContain('background-color: var(--mds-color-surface)');
    expect(face).toContain('background-color: transparent');
    expect(css).not.toContain('var(--mds-color-surface-edge)');
    expect(css).not.toContain('var(--mds-radius-md)');
    expect(css).not.toContain('var(--mds-size-icon-24)');
  });

  it('r6 §5 — the press shrink is gone from this button ALONE: the root zone still answers, the face never scales', () => {
    // «أزيلوا تصغير الضغط (0.96) عن هذا الزر وحده، حتى لا يجتمعا» — the
    // touched control still answers (23.2, ds-states): the ROOT 48-zone
    // flashes surface-pressed; the `press` motion is the logo's reply.
    const css = readFileSync(join(__dirname, 'AskButton.css'), 'utf8');
    const rootBlock = css.split('.mds-ask-button:active,')[1]?.split('}')[0] ?? '';
    expect(rootBlock).toContain('background-color: var(--mds-color-surface-pressed)');
    // the shrink is gone: no scale on the face anywhere, and the press
    // scale token left with it
    expect(css).not.toContain('transform: scale(');
    expect(css).not.toContain('var(--mds-motion-press-scale-button)');
    // the disabled zone never flashes
    const disabledBlock = css.split('.mds-ask-button:disabled:active,')[1]?.split('}')[0] ?? '';
    expect(disabledBlock).toContain('background-color: transparent');
    expect(AskButtonStates).toContain('pressed');
  });

  it('r6 §3 «الإصبع على الزر» — the press motion is the finger’s reply while it holds', () => {
    const { container } = render(<AskButton onPress={() => {}} />);
    const btn = container.querySelector('.mds-ask-button') as HTMLElement;
    expect(logoMotion(container)).toBe('none');
    fireEvent.pointerDown(btn, { pointerId: 1, clientX: 10, clientY: 10 });
    expect(logoMotion(container)).toBe('press');
    expect(btn.getAttribute('data-pressed')).not.toBeNull();
    fireEvent.pointerUp(btn, { pointerId: 1, clientX: 10, clientY: 10 });
    expect(logoMotion(container)).toBe('none');
    expect(btn.getAttribute('data-pressed')).toBeNull();
  });

  it('r6 §8 — the unread dot is MicroLogo’s own: no .mds-ask-dot ever, the circle rides the symbol', () => {
    const first = render(<AskButton onPress={() => {}} />);
    expect(first.container.querySelector('.mds-ask-dot')).toBeNull();
    expect(first.container.querySelector('.mds-micro-logo-unread')).toBeNull();
    first.unmount();
    const second = render(<AskButton onPress={() => {}} selected />);
    expect(second.container.querySelector('.mds-ask-dot')).toBeNull();
    expect(second.container.querySelector('.mds-micro-logo-unread')).not.toBeNull();
    expect(AskButtonStates).toContain('unreadDot');
  });

  it('carries the screen-reader names (§2-6, Decision 22): «اسأل مايكرو» and with the dot «اسأل مايكرو، فيه جواب جديد»', () => {
    const first = render(<AskButton onPress={() => {}} />);
    expect(first.container.querySelector('.mds-ask-button')?.getAttribute('aria-label')).toBe(
      ar['sr.ask'].text,
    );
    // the mark itself is decoration (the name lives on the button)
    expect(first.container.querySelector('.mds-micro-logo')?.getAttribute('aria-hidden')).toBe('true');
    first.unmount();
    const second = render(<AskButton onPress={() => {}} selected />);
    expect(second.container.querySelector('.mds-ask-button')?.getAttribute('aria-label')).toBe(
      ar['sr.askUnread'].text,
    );
    expect(ar['sr.ask'].text).toBe('اسأل مايكرو');
    expect(ar['sr.askUnread'].text).toBe('اسأل مايكرو، يوجد جواب جديد');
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

  it('r6 §5/القرار 93 — the long-press fires at 420 for this button ALONE, and not a frame before', () => {
    vi.useFakeTimers();
    const onLongPress = vi.fn();
    const onPress = vi.fn();
    const { container } = render(<AskButton onPress={onPress} onLongPress={onLongPress} />);
    const btn = container.querySelector('.mds-ask-button') as HTMLElement;
    expect(getToken('motion.brand.logo.hold-press.long-ms')).toBe(420);
    fireEvent.pointerDown(btn, { pointerId: 1, clientX: 10, clientY: 10 });
    vi.advanceTimersByTime(419);
    expect(onLongPress).not.toHaveBeenCalled();
    vi.advanceTimersByTime(2);
    expect(onLongPress).toHaveBeenCalledTimes(1);
    fireEvent.pointerUp(btn, { pointerId: 1, clientX: 10, clientY: 10 });
    // the release after the long-press is not a second action (9.1)
    expect(onPress).not.toHaveBeenCalled();
    expect(AskButtonStates).toContain('longPressRecording');
  });

  it('lifting the finger before 420 is the short press (9.1): onPress alone', () => {
    vi.useFakeTimers();
    const onLongPress = vi.fn();
    const onPress = vi.fn();
    const { container } = render(<AskButton onPress={onPress} onLongPress={onLongPress} />);
    const btn = container.querySelector('.mds-ask-button') as HTMLElement;
    fireEvent.pointerDown(btn, { pointerId: 1, clientX: 10, clientY: 10 });
    vi.advanceTimersByTime(419);
    fireEvent.pointerUp(btn, { pointerId: 1, clientX: 10, clientY: 10 });
    expect(onLongPress).not.toHaveBeenCalled();
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('Enter and Space fire the press (23.2)', () => {
    const onPress = vi.fn();
    const { container } = render(<AskButton onPress={onPress} />);
    const btn = container.querySelector('.mds-ask-button') as HTMLElement;
    fireEvent.keyDown(btn, { key: 'Enter' });
    fireEvent.keyDown(btn, { key: ' ' });
    expect(onPress).toHaveBeenCalledTimes(2);
  });

  it('markRef lands on the MicroLogo root — the app’s single aim (r6 §4)', () => {
    const ref = createRef<HTMLSpanElement>();
    const { container } = render(<AskButton onPress={() => {}} markRef={ref} />);
    const logo = container.querySelector('.mds-ask-face .mds-micro-logo') as HTMLElement;
    expect(ref.current).toBe(logo);
    void logo;
  });

  it('the return rides this same copy: returnFrom/returnRun pass through to the mark (r6 §4 «إغلاق المحادثة»)', () => {
    // black-box contract: the same MicroLogo instance answers run/from —
    // the snapshot comes from captureMicroLogo (the engine's own pair);
    // here a plain element ref proves the pass-through shape.
    const ref = createRef<HTMLSpanElement>();
    const { container, rerender } = render(
      <AskButton onPress={() => {}} returnFrom={ref} returnRun={1} />,
    );
    expect(logoMotion(container)).toBe('none');
    // a run bump re-keys the same motion (the engine replays from the
    // given place); the attribute itself never leaves 'none'
    rerender(<AskButton onPress={() => {}} returnFrom={ref} returnRun={2} />);
    expect(logoMotion(container)).toBe('none');
  });
});

describe('AskButton invite (MICRO-R6 §3/§4 — the motion plays NOW; the schedule is the app’s)', () => {
  it('invite=true → the mark’s motion is «invite» at once (no quiet wait lives here anymore)', () => {
    const { container } = render(<AskButton onPress={() => {}} invite />);
    expect(logoMotion(container)).toBe('invite');
    expect(AskButtonStates).toContain('invite');
  });

  it('the invite ends by itself: onInviteEnd(true) fires exactly once (the app records its day)', () => {
    const onInviteEnd = vi.fn();
    const { container } = render(<AskButton onPress={() => {}} invite onInviteEnd={onInviteEnd} />);
    void container;
    run(120);
    expect(onInviteEnd).not.toHaveBeenCalled();
    // invite = 180 + 340 + look 480..660 + back 880..1080 (r6 §3: 1080)
    run(1200);
    expect(onInviteEnd).toHaveBeenCalledTimes(1);
    expect(onInviteEnd).toHaveBeenCalledWith(true);
  });

  it('lowering the arm cuts the motion back to «none» (the app cancelled) — no callback for a cut', () => {
    const onInviteEnd = vi.fn();
    const { container, rerender } = render(
      <AskButton onPress={() => {}} invite onInviteEnd={onInviteEnd} />,
    );
    run(400);
    expect(logoMotion(container)).toBe('invite');
    rerender(<AskButton onPress={() => {}} onInviteEnd={onInviteEnd} />);
    expect(logoMotion(container)).toBe('none');
    run(2000);
    expect(onInviteEnd).not.toHaveBeenCalled();
  });

  it('the arm may rise again the same day for the second invite: a fresh motion from rest (r6 §3)', () => {
    const onInviteEnd = vi.fn();
    const { container, rerender } = render(
      <AskButton onPress={() => {}} invite onInviteEnd={onInviteEnd} />,
    );
    run(1300);
    expect(onInviteEnd).toHaveBeenCalledWith(true);
    rerender(<AskButton onPress={() => {}} onInviteEnd={onInviteEnd} />);
    run(240); // the join back to rest
    rerender(<AskButton onPress={() => {}} invite onInviteEnd={onInviteEnd} />);
    expect(logoMotion(container)).toBe('invite');
  });

  it('a press during the invite opens Ask at once (r6 §3): the press motion owns the finger’s reply', () => {
    const onPress = vi.fn();
    const { container } = render(
      <AskButton onPress={onPress} invite onInviteEnd={() => {}} />,
    );
    run(300);
    const btn = container.querySelector('.mds-ask-button') as HTMLElement;
    fireEvent.pointerDown(btn, { pointerId: 2, clientX: 5, clientY: 5 });
    // while the finger holds: the press motion owns it (the invite keeps
    // its arm — «يفتح «اسأل» فوراً، والشكل يكمل من مكانه»)
    expect(logoMotion(container)).toBe('press');
    fireEvent.pointerUp(btn, { pointerId: 2, clientX: 5, clientY: 5 });
    expect(onPress).toHaveBeenCalledTimes(1);
    // the shape continues from where the invite stood — the arm itself is
    // the app's to lower (it sees the open)
    expect(logoMotion(container)).toBe('invite');
  });

  it('the retired roll’s keyframes left the stylesheet with the motion (ds-raw/ds-motion stay honest)', () => {
    const css = readFileSync(join(__dirname, '../../motion/motion.css'), 'utf8');
    expect(css).not.toContain('ds-invite-module');
    expect(css).not.toContain('data-ds-invite');
    expect(css).not.toContain('var(--ds-motion-invite-ms)');
  });
});
