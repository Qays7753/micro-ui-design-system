import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ar } from '../../i18n/ar';
import { VoiceInput } from './VoiceInput';

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

function press(button: HTMLElement): void {
  fireEvent.pointerDown(button);
  fireEvent.pointerUp(button);
}

describe('VoiceInput (§1.12 + ADDENDUM §2.13)', () => {
  it('disabled carries its OWN styling channel beyond the buttons (23.2, #77)', () => {
    // the recording bar while disabled: the component's own anatomy (bar,
    // live word, clock) dims through the --disabled class — the native
    // :disabled pseudo rides the buttons themselves (IconButton's rule);
    // this test pins the component-side channel the diagnosis found missing.
    const { container } = render(<VoiceInput disabled />);
    expect(container.querySelector('.mds-voice-input--disabled')).not.toBeNull();
    // the mic button itself is natively disabled (the gate's channel)
    const mic = screen.getByRole('button', { name: ar['voice.start'].text }) as HTMLButtonElement;
    expect(mic.disabled).toBe(true);
    // and the component's own rules answer: the stylesheet carries
    // .mds-voice-input--disabled .mds-voice-bar / live / clock / note
    const css = readFileSync(join(__dirname, 'VoiceInput.css'), 'utf-8');
    expect(css).toContain('.mds-voice-input--disabled .mds-voice-bar');
    expect(css).toContain('.mds-voice-input--disabled .mds-voice-live');
    expect(css).toContain('.mds-voice-input--disabled .mds-voice-clock');
    expect(css).toContain('.mds-voice-input--disabled .mds-voice-note');
  });

  it('the mic IconButton starts; unsupported browsers render no mic (§1.12-4)', () => {
    const { container, rerender } = render(<VoiceInput />);
    expect(container.querySelector('.mds-icon-button')).not.toBeNull();
    rerender(<VoiceInput supported={false} />);
    expect(container.querySelector('.mds-icon-button')).toBeNull();
  });

  it('the recording bar: 5 wave bars on surface (criterion 2) with the clock and the stop', () => {
    const { container } = render(<VoiceInput />);
    press(screen.getByRole('button', { name: ar['voice.start'].text }));
    const bar = container.querySelector('.mds-voice-bar') as HTMLElement;
    expect(bar).not.toBeNull();
    expect(bar.querySelectorAll('.mds-voice-wave-bar')).toHaveLength(5);
    expect(screen.getByRole('button', { name: ar['voice.stop'].text })).not.toBeNull();
  });

  it('the stop ends and the review TextArea appears with the send button — no auto-send (criterion 1)', () => {
    const onChange = vi.fn();
    const { container } = render(<VoiceInput value="كم بعت اليوم؟" onChange={onChange} />);
    press(screen.getByRole('button', { name: ar['voice.start'].text }));
    press(screen.getByRole('button', { name: ar['voice.stop'].text }));
    expect(container.querySelector('.mds-voice-bar')).toBeNull();
    expect(container.querySelector('textarea')).not.toBeNull();
    const send = screen.getByRole('button', { name: ar['voice.send'].text }) as HTMLButtonElement;
    expect(send).not.toBeNull();
  });

  it('nothing heard: the line under the field (§1.12-4)', () => {
    render(<VoiceInput />);
    press(screen.getByRole('button', { name: ar['voice.start'].text }));
    press(screen.getByRole('button', { name: ar['voice.stop'].text }));
    expect(screen.getByText(ar['voice.heardNothing'].text)).not.toBeNull();
  });

  it('the permission-denied line (§1.12-4)', () => {
    render(<VoiceInput permissionDenied />);
    expect(screen.getByText(ar['voice.permission'].text)).not.toBeNull();
  });

  it('criterion 4 (§2.13): the recording self-stops at 60 seconds with the minute note', async () => {
    vi.useFakeTimers();
    const { container } = render(<VoiceInput value="كم بعت اليوم؟" />);
    press(screen.getByRole('button', { name: ar['voice.start'].text }));
    await act(async () => { vi.advanceTimersByTime(60_000); });
    expect(container.querySelector('.mds-voice-bar')).toBeNull();
    expect(screen.getAllByText(ar['voice.endedAtMinute'].text).length).toBeGreaterThan(0);
  });

  it('the announcements: started then ended (§1.12-7)', () => {
    const { container } = render(<VoiceInput value="كم بعت اليوم؟" />);
    press(screen.getByRole('button', { name: ar['voice.start'].text }));
    const live = container.querySelector('[aria-live="polite"]') as HTMLElement;
    expect(live.textContent).toBe(ar['voice.started'].text);
    press(screen.getByRole('button', { name: ar['voice.stop'].text }));
    expect(live.textContent).toBe(ar['voice.ended'].text);
  });
});
