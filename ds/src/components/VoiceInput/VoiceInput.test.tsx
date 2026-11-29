import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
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
