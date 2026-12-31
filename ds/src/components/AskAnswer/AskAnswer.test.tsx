import { fireEvent, render, screen } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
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

  it('Decision 74(هـ): «انسخ» renders in the COMPLETE state alone — never beside the thinking placeholder nor the error pair', () => {
    const actions = [{ label: ar['ask.copyAnswer'].text, onPress: () => {} }];
    const idle = render(<AskAnswer actions={actions}><p>جواب كامل.</p></AskAnswer>);
    const row = idle.container.querySelector('.mds-ask-actions') as HTMLElement;
    expect(row).not.toBeNull();
    expect(row.getAttribute('role')).toBe('group');
    expect(row.getAttribute('aria-label')).toBe(ar['ask.actions'].text);
    const copy = idle.container.querySelector('.mds-ask-action') as HTMLElement;
    expect(copy).not.toBeNull();
    expect(copy.getAttribute('aria-label')).toBe(ar['ask.copyAnswer'].text);
    const loading = render(<AskAnswer state="loading" actions={actions}><p>…</p></AskAnswer>);
    expect(loading.container.querySelector('.mds-ask-actions')).toBeNull();
    const errored = render(<AskAnswer state="error" actions={actions} onRetry={() => {}}><p>لم يكتمل.</p></AskAnswer>);
    expect(errored.container.querySelector('.mds-ask-actions')).toBeNull();
    // the press fires the action's own callback
    const onCopy = vi.fn();
    const withCopy = render(
      <AskAnswer actions={[{ label: ar['ask.copyAnswer'].text, onPress: onCopy }]}>
        <p>جواب كامل.</p>
      </AskAnswer>,
    );
    press(withCopy.container.querySelector('.mds-ask-action') as HTMLElement);
    expect(onCopy).toHaveBeenCalledTimes(1);
  });

  it('Decision 74(هـ) CSS: the actions row is a plain chip-gap row, and the suggestions\' FIRST appearance is a pure motion.duration.sm opacity that both reduce channels stop', () => {
    const css = readFileSync(join(__dirname, 'AskAnswer.css'), 'utf8');
    expect(css).toMatch(/\.mds-ask-actions\s*\{[^}]*gap:\s*var\(--mds-space-8\)/s);
    expect(css).toMatch(
      /\.mds-ask-suggestions\s*\{[^}]*animation:\s*mds-ask-suggestions-in var\(--mds-motion-duration-sm\) var\(--mds-motion-ease-micro\) 1 both/s,
    );
    expect(css).toMatch(/@keyframes mds-ask-suggestions-in\s*\{\s*from\s*\{\s*opacity:\s*0;\s*\}\s*to\s*\{\s*opacity:\s*1;\s*\}/s);
    expect(css).toMatch(/@media \(prefers-reduced-motion: reduce\)\s*\{\s*\.mds-ask-suggestions\s*\{[^}]*animation:\s*none/s);
    expect(css).toMatch(/\[data-ds-motion-reduced='true'\] \.mds-ask-suggestions\s*\{[^}]*animation:\s*none/s);
  });
});

describe('AskAnswer advice (MICRO-R8-3)', () => {
  it('سطر المصدر يُقرأ قبل النصيحة، وبلا شعار مايكرو', () => {
    const { container } = render(<AskAnswer variant="advice">قارن بين الجديد والمستعمل.</AskAnswer>);
    const text = container.textContent ?? '';
    const source = ar['ask.adviceSource'].text;
    expect(text.indexOf(source)).toBeGreaterThan(-1);
    expect(text.indexOf(source)).toBeLessThan(text.indexOf('قارن'));
    expect(container.querySelector('.mds-ask-answer-symbol')).toBeNull();
  });
});
