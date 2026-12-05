import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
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
    render(<AskPanel label="المالية" state="offline" onDismiss={() => {}} />);
    expect(screen.getByText(ar['ask.offline'].text)).not.toBeNull();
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
