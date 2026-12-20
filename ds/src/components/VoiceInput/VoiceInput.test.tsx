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

  it('Decision 74(هـ) inline: idle renders the mic ALONE (the host\'s field is the review seat — no bar review row)', () => {
    const { container } = render(<VoiceInput presentation="inline" value={undefined} />);
    expect(container.querySelector('.mds-voice-input--inline')).not.toBeNull();
    expect(container.querySelector('.mds-icon-button')).not.toBeNull();
    // the review TextArea + send belong to the BAR presentation alone
    expect(container.querySelector('.mds-voice-review')).toBeNull();
    const css = readFileSync(join(__dirname, 'VoiceInput.css'), 'utf8');
    // the inline recording row: ONE flat row on the host's box floor —
    // the cluster then the trailing stop, never a bar floor of its own
    expect(css).toMatch(/\.mds-voice-input--inline\.mds-voice-input--recording\s*\{[^}]*flex-direction:\s*row/s);
    expect(css).toMatch(/\.mds-voice-inline\s*\{[^}]*flex:\s*1 1 auto/s);
    expect(css).not.toMatch(/\.mds-voice-input--inline[^{]*\.mds-voice-bar/s);
  });

  it('Decision 74(هـ) inline: the recording is the flat cluster (wave + «يسجّل» + clock) with the trailing stop — NO bar', () => {
    const { container } = render(<VoiceInput presentation="inline" value={undefined} />);
    press(screen.getByRole('button', { name: ar['voice.start'].text }));
    expect(container.querySelector('.mds-voice-bar')).toBeNull();
    const cluster = container.querySelector('.mds-voice-inline') as HTMLElement;
    expect(cluster).not.toBeNull();
    expect(cluster.getAttribute('role')).toBe('status');
    expect(cluster.querySelectorAll('.mds-voice-wave-bar').length).toBe(5);
    expect(cluster.querySelector('.mds-voice-live')?.textContent).toBe(ar['voice.recordingWord'].text);
    expect(cluster.querySelector('.mds-voice-clock')).not.toBeNull();
    // the stop rides at the cluster's side (the trailing flip, K2.5)
    expect(screen.getByRole('button', { name: ar['voice.stop'].text })).not.toBeNull();
    // the bar presentation keeps its own floor (regression)
    const bar = render(<VoiceInput value={undefined} />);
    press(screen.getByRole('button', { name: ar['voice.start'].text }));
    expect(bar.container.querySelector('.mds-voice-bar')).not.toBeNull();
    expect(bar.container.querySelector('.mds-voice-inline')).toBeNull();
  });

  it('Decision 74(هـ) inline: onRecordingChange reports every transition (false at mount, true on start, false on end)', () => {
    const seen: boolean[] = [];
    const spy = vi.fn((r: boolean) => seen.push(r));
    render(<VoiceInput presentation="inline" value={undefined} onRecordingChange={spy} />);
    expect(seen[seen.length - 1]).toBe(false);
    press(screen.getByRole('button', { name: ar['voice.start'].text }));
    expect(seen[seen.length - 1]).toBe(true);
    press(screen.getByRole('button', { name: ar['voice.stop'].text }));
    expect(seen[seen.length - 1]).toBe(false);
  });
});
