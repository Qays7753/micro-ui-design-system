import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ar } from '../../i18n/ar';
import { Money } from '../Money/index';
import { AskAnswer } from './AskAnswer';

/** A press = pointerdown+up (use-press) and click (onClick buttons). */
const press = (el: Element) => {
  fireEvent.pointerDown(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.pointerUp(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.click(el, { button: 0 });
};

describe('AskAnswer (BATCH2-SPECS §7.4)', () => {
  it('ق1: no background and no border on the answer', () => {
    const { container } = render(<AskAnswer><p>بعت هذا الأسبوع كثيرًا.</p></AskAnswer>);
    const el = container.querySelector('.mds-ask-answer') as HTMLElement;
    expect(el.className).not.toContain('well');
    expect(el.className).not.toContain('surface');
  });

  it('the first line starts with the 16 symbol then the text', () => {
    const { container } = render(<AskAnswer><p>بعت هذا الأسبوع كثيرًا.</p></AskAnswer>);
    expect(container.querySelector('.mds-ask-answer-symbol svg')).not.toBeNull();
    expect(screen.getByText('بعت هذا الأسبوع كثيرًا.')).not.toBeNull();
  });

  it('loading: AskThinking replaces the answer (§7.4 item 4)', () => {
    const { container } = render(<AskAnswer state="loading"><p>نص</p></AskAnswer>);
    expect(container.querySelector('.mds-ask-thinking')).not.toBeNull();
    expect(container.querySelector('.mds-ask-answer-body')).toBeNull();
  });

  it('error: «لم يكتمل الجواب.» + «أعد المحاولة» fires the retry', () => {
    const onRetry = vi.fn();
    render(<AskAnswer state="error" onRetry={onRetry}><p>نص</p></AskAnswer>);
    expect(screen.getByText(ar['ask.incomplete'].text)).not.toBeNull();
    press(screen.getByRole('button', { name: ar['ask.retry'].text }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it('ق2: Money nodes ride inside the answer (the amounts rule)', () => {
    render(
      <AskAnswer>
        <p>بعت <Money value={1280} /> من 32 حركة.</p>
      </AskAnswer>,
    );
    expect(document.querySelector('.mds-money')).not.toBeNull();
  });

  it('the completion announces politely (23.17)', () => {
    const { container } = render(<AskAnswer><p>نص</p></AskAnswer>);
    const el = container.querySelector('.mds-ask-answer') as HTMLElement;
    expect(el.getAttribute('aria-live')).toBe('polite');
  });
});

describe('AskAnswer A6 (K2.4)', () => {
  it('suggestions render as buttons; the press sends the text', () => {
    const onSuggestion = vi.fn();
    const { container } = render(
      <AskAnswer suggestions={['كم الداخل هذا الأسبوع؟', 'هذا الشهر']} onSuggestion={onSuggestion}>
        جواب
      </AskAnswer>,
    );
    const chips = container.querySelectorAll('.mds-ask-suggestion');
    expect(chips.length).toBe(2);
    fireEvent.click(chips[0]);
    expect(onSuggestion).toHaveBeenCalledWith('كم الداخل هذا الأسبوع؟');
  });

  it('no suggestions prop: no chips row', () => {
    const { container } = render(<AskAnswer>جواب</AskAnswer>);
    expect(container.querySelector('.mds-ask-suggestions')).toBeNull();
  });
});
