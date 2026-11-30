/**
 * AskButton المعدَّل (ملحق الحركة 1.1 §2/§3) — البلاطة 40 والتسمية و
 * ح41 الدعوة: انتظار الهدوء 3000، و 20000 بلا هدوء → onInviteEnd(false)،
 * واللعب 1280 → onInviteEnd(true) عند 4280 من آخر تفاعل، والضغط أثناء
 * اللعب يفتح Ask ويلغي، والشكل وقارئ الشاشة.
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AskButton } from './askButton';

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});
beforeEach(() => vi.useFakeTimers());

describe('AskButton 1.1 — البلاطة والتسمية (§2)', () => {
  it('ق1: بلاطة البنية — زر برمز 24 وتسمية «اسأل» مع showLabel', () => {
    const a = render(<AskButton showLabel />);
    const btn = a.container.querySelector('.sim-ask-tile-btn')!;
    expect(btn).toBeTruthy();
    expect(btn.querySelector('svg')).toBeTruthy();
    expect(screen.getByText('اسأل')).toBeTruthy();
  });

  it('ق3: showLabel=false — لا نص مرئي في الزر', () => {
    const a = render(<AskButton showLabel={false} />);
    expect(a.container.querySelector('.sim-ask-label')).toBeNull();
  });

  it('ق6: قارئ الشاشة — «اسأل Micro» ومع النقطة «اسأل Micro، فيه جواب جديد»', () => {
    const a = render(<AskButton />);
    expect(a.getByRole('button').getAttribute('aria-label')).toBe('اسأل Micro');
    a.unmount();
    const b = render(<AskButton selected />);
    expect(b.getByRole('button').getAttribute('aria-label')).toBe('اسأل Micro، فيه جواب جديد');
    // النقطة داخل فراغ مركز الرمز (MicroSymbol unread).
    expect(b.container.querySelector('.ds-unread')).toBeTruthy();
  });

  it('الضغط يفتح Ask (onPress على pointerup)', () => {
    const onPress = vi.fn();
    const a = render(<AskButton onPress={onPress} />);
    const btn = a.getByRole('button');
    fireEvent.pointerDown(btn, { pointerId: 1 });
    fireEvent.pointerUp(btn, { pointerId: 1 });
    expect(onPress).toHaveBeenCalledTimes(1);
    // الإلغاء بتحريك 8px (ح02): لا ضغط.
    fireEvent.pointerDown(btn, { pointerId: 1, clientX: 0, clientY: 0 });
    fireEvent.pointerMove(btn, { pointerId: 1, clientX: 20, clientY: 0 });
    fireEvent.pointerUp(btn, { pointerId: 1 });
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});

describe('ح41 — الدعوة (§3)', () => {
  function renderArmed(props: { onInviteEnd?: (p: boolean) => void; inviteAllowed?: () => boolean } = {}) {
    const a = render(<AskButton showLabel invite onInviteEnd={props.onInviteEnd} inviteAllowed={props.inviteAllowed} />);
    return a.getByRole('button');
  }

  it('ق2: بعد 3000 هدوء تبدأ، وonInviteEnd(true) عند 4280 من آخر تفاعل', () => {
    const onEnd = vi.fn();
    const btn = renderArmed({ onInviteEnd: onEnd });
    // مسلّحة: waiting.
    expect(btn.closest('[data-sim-invite]')?.getAttribute('data-sim-invite')).toBe('waiting');
    act(() => {
      vi.advanceTimersByTime(3000);
    });
    // لُعبت: playing.
    expect(btn.closest('[data-sim-invite]')?.getAttribute('data-sim-invite')).toBe('playing');
    act(() => {
      vi.advanceTimersByTime(1300);
    });
    expect(onEnd).toHaveBeenCalledWith(true);
    expect(btn.closest('[data-sim-invite]')).toBeNull();
  });

  it('ق1: تفاعل كل 2000 يعيد العدّ فلا تبدأ — وبعد 20000 بلا هدوء onInviteEnd(false)', () => {
    const onEnd = vi.fn();
    const btn = renderArmed({ onInviteEnd: onEnd });
    // تفاعل كل 2000 — لا هدوء 3000 أبدًا (عشر تفاعلات = 20000).
    for (let i = 0; i < 10; i++) {
      act(() => {
        vi.advanceTimersByTime(2000);
      });
      act(() => {
        window.dispatchEvent(new Event('pointerdown'));
      });
    }
    act(() => {
      vi.advanceTimersByTime(100);
    });
    expect(onEnd).toHaveBeenCalledWith(false);
    expect(btn.closest('[data-sim-invite]')).toBeNull();
  });

  it('ضغط الزر أثناء الحركة يفتح Ask فورًا (onPress) ويلغي: onInviteEnd(false)', () => {
    const onEnd = vi.fn();
    const onPress = vi.fn();
    const a = render(<AskButton showLabel invite onPress={onPress} onInviteEnd={onEnd} />);
    const btn = a.getByRole('button');
    act(() => {
      vi.advanceTimersByTime(3000);
    });
    expect(btn.closest('[data-sim-invite]')?.getAttribute('data-sim-invite')).toBe('playing');
    fireEvent.pointerDown(btn, { pointerId: 1 });
    fireEvent.pointerUp(btn, { pointerId: 1 });
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(onEnd).toHaveBeenCalledWith(false);
    expect(btn.closest('[data-sim-invite]')).toBeNull();
  });

  it('شروط التطبيق اللحظية عند لحظة اللعب: ورقة مفتوحة تعيد انتظار الهدوء', () => {
    const onEnd = vi.fn();
    let allowed = false;
    const btn = renderArmed({ onInviteEnd: onEnd, inviteAllowed: () => allowed });
    act(() => {
      vi.advanceTimersByTime(3000);
    });
    // الشرط false: لم تلعب — ما تزال waiting بلا نهاية.
    expect(btn.closest('[data-sim-invite]')?.getAttribute('data-sim-invite')).toBe('waiting');
    expect(onEnd).not.toHaveBeenCalled();
    allowed = true;
    act(() => {
      vi.advanceTimersByTime(3000);
    });
    expect(btn.closest('[data-sim-invite]')?.getAttribute('data-sim-invite')).toBe('playing');
  });

  it('تقليل الحركة: الصفة نفسها وتنفيذه بلا دوران (CSS يتكفل بالخلفية)', () => {
    document.documentElement.setAttribute('data-ds-motion-reduced', 'true');
    const btn = renderArmed();
    act(() => {
      vi.advanceTimersByTime(3000);
    });
    expect(btn.closest('[data-sim-invite]')?.getAttribute('data-sim-invite')).toBe('playing');
    act(() => {
      vi.advanceTimersByTime(1300);
    });
    expect(btn.closest('[data-sim-invite]')).toBeNull();
    document.documentElement.removeAttribute('data-ds-motion-reduced');
  });
});
