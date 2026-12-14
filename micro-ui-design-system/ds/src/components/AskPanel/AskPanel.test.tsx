import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ar } from '../../i18n/ar';
import { AskAnswer } from '../AskAnswer/index';
import { AskUserMessage } from '../AskUserMessage/index';
import { AskPanel } from './AskPanel';

/** A press = pointerdown+up (use-press) and click (onClick buttons). */
const press = (el: Element) => {
  fireEvent.pointerDown(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.pointerUp(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.click(el, { button: 0 });
};

describe('AskPanel (BATCH2-SPECS §7.1)', () => {
  it('the dialog is named «Ask Micro» and carries the context chip', () => {
    render(<AskPanel label="المالية · ورشة الياسمين · مالك" onDismiss={() => {}} />);
    expect(screen.getByRole('dialog').getAttribute('aria-label')).toBe(ar['ask.title'].text);
    expect(
      screen.getByText(ar['ask.contextPrefix'].text.replace('{context}', 'المالية · ورشة الياسمين · مالك')),
    ).not.toBeNull();
  });

  it("DIAGNOSIS-PHONE #42: ONE closer — the chip-row IconButton; the Sheet corner close is silenced", () => {
    // The defect: the ask sheet carried TWO working closers — the inner
    // Sheet's corner button (aria «أغلق», beside the title) AND the
    // panel's own §7.1 chip-row IconButton (aria «أغلق Ask Micro»),
    // 83px apart. The panel's own closer is the spec's letter; the
    // Sheet's corner one is suppressed through hideClose. Browser proof
    // on both engines: probe-ask-close-once.py.
    render(<AskPanel label="المالية · ورشة الياسمين · مالك" onDismiss={() => {}} />);
    // the panel's own closer rides alone...
    expect(document.querySelector('.mds-ask-panel-close')).not.toBeNull();
    // ...and the Sheet's corner close is GONE
    expect(document.querySelector('.mds-sheet-close')).toBeNull();
    // exactly ONE close-labeled control in the whole dialog (the mic in
    // the writing row is a VoiceInput IconButton, not a closer)
    const closers = Array.from(document.querySelectorAll('button'))
      .filter((b) => (b.getAttribute('aria-label') || '').startsWith(ar['sheet.close'].text));
    expect(closers.length).toBe(1);
    expect(closers[0].className).toContain('mds-ask-panel-close');
  });

  it('the first open: EMPTY — no suggestions, no answer nodes (ق4)', () => {
    const { container } = render(<AskPanel label="المالية" onDismiss={() => {}} />);
    expect(container.querySelector('.mds-ask-user-message')).toBeNull();
    expect(container.querySelector('.mds-ask-answer')).toBeNull();
    expect(container.querySelectorAll('.mds-ask-panel-conversation > *').length).toBe(0);
  });

  it('ق2: the field carries enterkeyhint="send"', () => {
    const { container } = render(<AskPanel label="المالية" onDismiss={() => {}} />);
    const field = container.querySelector('.mds-ask-panel-field') as HTMLTextAreaElement;
    expect(field.getAttribute('enterkeyhint')).toBe('send');
  });

  it('typing swaps the mic for the send; the send fires with the text', async () => {
    const onSend = vi.fn();
    const { container } = render(<AskPanel label="المالية" onDismiss={() => {}} onSend={onSend} />);
    const field = container.querySelector('.mds-ask-panel-field') as HTMLTextAreaElement;
    fireEvent.change(field, { target: { value: 'كم بعت هذا الأسبوع؟' } });
    await waitFor(() => expect(screen.getByRole('button', { name: ar['ask.send'].text })).not.toBeNull());
    press(screen.getByRole('button', { name: ar['ask.send'].text }));
    expect(onSend).toHaveBeenCalledWith('كم بعت هذا الأسبوع؟');
  });

  it('the prepared question lands EDITABLE in the field (never sent)', () => {
    const onSend = vi.fn();
    const { container } = render(
      <AskPanel label="المالية" value="ما الذي غيّر مبيعات هذا الأسبوع؟" onDismiss={() => {}} onSend={onSend} />,
    );
    const field = container.querySelector('.mds-ask-panel-field') as HTMLTextAreaElement;
    expect((field as HTMLTextAreaElement).value).toBe('ما الذي غيّر مبيعات هذا الأسبوع؟');
    expect(onSend).not.toHaveBeenCalled();
  });

  it('offline: the banner shows and the send is disabled', () => {
    const { container } = render(<AskPanel label="المالية" state="offline" onDismiss={() => {}} />);
    expect(screen.getByText(ar['ask.offline'].text)).not.toBeNull();
    // the mic rests disabled too — no recording without a connection
    // (the lab's offline specimen stays measurable: pressing it swaps
    // no tree, DIAGNOSIS-PHONE #79's honest-static remedy)
    const mic = container.querySelector('.mds-voice-input button') as HTMLButtonElement;
    expect(mic).not.toBeNull();
    expect(mic.disabled).toBe(true);
    expect(container.querySelector('.mds-voice-input--disabled')).not.toBeNull();
  });

  it('the conversation hosts the messages and answers as children', () => {
    render(
      <AskPanel label="المالية" onDismiss={() => {}}>
        <AskUserMessage label="كم بعت هذا الأسبوع؟" />
        <AskAnswer><p>بعت كثيرًا.</p></AskAnswer>
      </AskPanel>,
    );
    expect(screen.getByText('كم بعت هذا الأسبوع؟')).not.toBeNull();
    expect(screen.getByText('بعت كثيرًا.')).not.toBeNull();
  });

  it('§5.3: an externally changed value writes the ready question into the field; manual typing survives an unchanged prop', () => {
    const onChange = vi.fn();
    const { container, rerender } = render(
      <AskPanel label="المالية" value="ما الذي غيّر مبيعات هذا الأسبوع؟" onDismiss={() => {}} onChange={onChange} />,
    );
    const field = container.querySelector('textarea') as HTMLTextAreaElement;
    expect(field.value).toBe('ما الذي غيّر مبيعات هذا الأسبوع؟');
    // The app writes a ready question by changing the prop — the field follows.
    rerender(<AskPanel label="المالية" value="كم ربحت هالشهر؟" onDismiss={() => {}} onChange={onChange} />);
    expect(field.value).toBe('كم ربحت هالشهر؟');
    // Manual typing works and reports upward.
    fireEvent.change(field, { target: { value: 'وأنا أكتب بيدي' } });
    expect(field.value).toBe('وأنا أكتب بيدي');
    expect(onChange).toHaveBeenLastCalledWith('وأنا أكتب بيدي');
    // An UNCHANGED prop (an echo, or no change at all) never clobbers the typing.
    rerender(<AskPanel label="المالية" value="كم ربحت هالشهر؟" onDismiss={() => {}} onChange={onChange} />);
    expect(field.value).toBe('وأنا أكتب بيدي');
  });

  it('diagnosis 15: onClosed is accepted in the types and never leaks onto the DOM (it stays off {...rest} until the merge wires Sheet)', () => {
    // The prop is a declared AskPanelProps member: TypeScript accepts it on
    // the host (it did NOT before item 15 — the consumer had to spread it
    // through a loose object). Consumed in the component, so it never rides
    // {...rest} down to Sheet/DOM while my Sheet has no onClosed yet.
    const onClosed = vi.fn();
    const { container, rerender } = render(
      <AskPanel label="المالية" onDismiss={() => {}} onClosed={onClosed} />,
    );
    expect(screen.getByRole('dialog')).not.toBeNull();
    expect(onClosed).not.toHaveBeenCalled();
    // Not on the sheet root, not anywhere in the DOM — it is held for the merge.
    expect(container.innerHTML).not.toContain('onclosed');
    // Passing it again re-renders cleanly (a stable optional prop).
    rerender(<AskPanel label="المالية" onDismiss={() => {}} onClosed={onClosed} />);
    expect(screen.getByRole('dialog')).not.toBeNull();
  });
});

describe('AskPanel A6 (K2.1)', () => {
  it('onHistory renders the history IconButton; absent: no button', () => {
    const { container, rerender } = render(
      <AskPanel label="المالية · ورشة الياسمين" onDismiss={() => {}} onHistory={() => {}} />,
    );
    expect(container.querySelector('.mds-ask-panel-history')).not.toBeNull();
    rerender(
      <AskPanel label="المالية · ورشة الياسمين" onDismiss={() => {}} />,
    );
    expect(container.querySelector('.mds-ask-panel-history')).toBeNull();
  });

  it('busy paints the busy header class', () => {
    const { container } = render(
      <AskPanel label="المالية" onDismiss={() => {}} busy />,
    );
    expect(container.querySelector('.mds-ask-panel-header--busy')).not.toBeNull();
  });
});

describe('AskPanel A6 (K2.1 + K2.5)', () => {
  it('the writing box flips: empty=VoiceInput mic, text=terracotta send, busy=stop', () => {
    const { container, rerender } = render(
      <AskPanel label="المالية · ورشة" onDismiss={() => {}} />,
    );
    // empty: the mic path (VoiceInput renders its own mic button)
    expect(container.querySelector('.mds-ask-panel-send')).toBeNull();
    // with text: the send button with the terracotta class pair
    rerender(
      <AskPanel label="المالية · ورشة" value="كم الداخل؟" onDismiss={() => {}} />,
    );
    const send = container.querySelector('.mds-ask-panel-send');
    expect(send).not.toBeNull();
    // busy + onStop: the stop button replaces everything
    rerender(
      <AskPanel
        label="المالية · ورشة"
        value="كم الداخل؟"
        busy
        onStop={() => {}}
        onDismiss={() => {}}
      />,
    );
    expect(container.querySelector('.mds-ask-panel-stop')).not.toBeNull();
    expect(container.querySelector('.mds-ask-panel-send')).toBeNull();
  });

  it('the placeholder is «اكتب سؤالك…» (K2.5)', () => {
    const { container } = render(
      <AskPanel label="المالية · ورشة" onDismiss={() => {}} />,
    );
    const field = container.querySelector('.mds-ask-panel-field') as HTMLTextAreaElement;
    expect(field.placeholder).toBe('اكتب سؤالك…');
  });

  it('presentation="screen" grows the sheet to the full depth', () => {
    const { container } = render(
      <AskPanel label="المالية · ورشة" presentation="screen" onDismiss={() => {}} />,
    );
    expect(container.querySelector('.mds-ask-panel-sheet--screen')).not.toBeNull();
  });

  it('the default presentation keeps the plain sheet (92% until A13)', () => {
    const { container } = render(
      <AskPanel label="المالية · ورشة" onDismiss={() => {}} />,
    );
    expect(container.querySelector('.mds-ask-panel-sheet--screen')).toBeNull();
  });

  it('the box css: surface floor, field hairline, radius.xl, no shadow', () => {
    const css = readFileSync(join(__dirname, 'AskPanel.css'), 'utf8');
    expect(css).toContain('.mds-ask-panel-box {');
    const box = css.match(/\.mds-ask-panel-box \{[^}]*\}/s)?.[0] ?? '';
    expect(box).toContain('background-color: var(--mds-color-surface)');
    expect(box).toContain('border: var(--mds-border-field) solid var(--mds-color-surface-edge)');
    expect(box).toContain('border-radius: var(--mds-radius-xl)');
    expect(box).not.toContain('box-shadow');
    // send/stop: the terracotta fill with an on-anchor icon (Decision 17)
    expect(css).toContain('background-color: var(--mds-color-brand-signal-text)');
    expect(css).toContain('color: var(--mds-color-on-anchor)');
  });
});
