import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ar } from '../../i18n/ar';
import { AskUserMessage } from './AskUserMessage';

/** A press = pointerdown+up (use-press) and click (onClick buttons). */
const press = (el: Element) => {
  fireEvent.pointerDown(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.pointerUp(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.click(el, { button: 0 });
};

describe('AskUserMessage (BATCH2-SPECS §7.3)', () => {
  it('the well carries the text with dir=auto (§7.3 item 2)', () => {
    render(<AskUserMessage label="كم بعت هذا الأسبوع؟" />);
    const text = screen.getByText('كم بعت هذا الأسبوع؟');
    expect(text.getAttribute('dir')).toBe('auto');
    expect(text.closest('.mds-well')).not.toBeNull();
  });

  it('a spoken question rides the mic icon before the text', () => {
    const { container } = render(<AskUserMessage label="كم بعت؟" voice />);
    expect(container.querySelector('.mds-ask-user-message-voice svg')).not.toBeNull();
  });

  it('not sent: «لم يُرسل» + «أعد الإرسال» fires the retry (§7.3 item 4)', () => {
    const onRetry = vi.fn();
    render(<AskUserMessage label="كم بعت؟" state="error" onRetry={onRetry} />);
    expect(screen.getByText(ar['ask.notSent'].text)).not.toBeNull();
    press(screen.getByRole('button', { name: ar['ask.resend'].text }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it('the sr name reads «أنت: <النص>» (§7.3 item 7)', () => {
    render(<AskUserMessage label="كم بعت هذا الأسبوع؟" />);
    expect(screen.getByText('كم بعت هذا الأسبوع؟').closest('.mds-ask-user-message')?.getAttribute('aria-label'))
      .toBe(`${ar['ask.you'].text} كم بعت هذا الأسبوع؟`);
  });
});
