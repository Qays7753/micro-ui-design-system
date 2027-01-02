import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ar } from '../../i18n/ar';
import { VoiceInput } from './VoiceInput';
import type { VoiceInputReportReason } from './VoiceInput.types';

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

function press(button: HTMLElement): void {
  fireEvent.pointerDown(button);
  fireEvent.pointerUp(button);
}

describe('VoiceInput (§1.12 + ADDENDUM §2.13 + decisions 84/86)', () => {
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
    const css = readFileSync(join(__dirname, 'VoiceInput.css'), 'utf8');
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

  it('§3.2: the recording row is «ألغِ» + the wave + «يسجّل» + the clock + ✓ — the LOGO is the wave (52, micro-r6 listen)', () => {
    const { container } = render(<VoiceInput />);
    press(screen.getByRole('button', { name: ar['voice.start'].text }));
    const bar = container.querySelector('.mds-voice-bar') as HTMLElement;
    expect(bar).not.toBeNull();
    // 52: the logo itself is the wave — motion="listen" follows `level`;
    // the 5-bar column wave is gone.
    const logo = bar.querySelector('.mds-voice-logo .mds-micro-logo') as HTMLElement;
    expect(logo).not.toBeNull();
    expect(logo.getAttribute('data-motion')).toBe('listen');
    expect(bar.querySelector('.mds-voice-wave-bar')).toBeNull();
    // «ألغِ» at the start (bare) and ✓ at the end (the label rides
    // voice.stop «أنهِ التسجيل»); the old stop icon is gone.
    expect(screen.getByRole('button', { name: ar['voice.cancel'].text })).not.toBeNull();
    const finish = screen.getByRole('button', { name: ar['voice.stop'].text }) as HTMLElement;
    expect(finish.className).toContain('mds-voice-finish');
  });

  it('✓ places the COMPOSED text for review through onChange and never sends (criterion 1 + VOICE case 3)', () => {
    const onChange = vi.fn();
    const { container } = render(<VoiceInput value="سجّل مصروف" transcript="طباعة ملصقات" onChange={onChange} />);
    press(screen.getByRole('button', { name: ar['voice.start'].text }));
    press(screen.getByRole('button', { name: ar['voice.stop'].text }));
    // the speech joins the field's text with a space
    expect(onChange).toHaveBeenCalledWith('سجّل مصروف طباعة ملصقات');
    expect(container.querySelector('.mds-voice-bar')).toBeNull();
    expect(container.querySelector('textarea')).not.toBeNull();
    const send = screen.getByRole('button', { name: ar['voice.send'].text }) as HTMLButtonElement;
    expect(send).not.toBeNull();
  });

  it('✓ with an empty field carries the transcript alone (the amount mode rides the same channel)', () => {
    const onChange = vi.fn();
    render(<VoiceInput transcript="7" onChange={onChange} />);
    press(screen.getByRole('button', { name: ar['voice.start'].text }));
    press(screen.getByRole('button', { name: ar['voice.stop'].text }));
    expect(onChange).toHaveBeenCalledWith('7');
  });

  it('nothing heard: the line under the field and the mic back (§1.12-4 + VOICE case 13)', () => {
    const { container } = render(<VoiceInput />);
    press(screen.getByRole('button', { name: ar['voice.start'].text }));
    press(screen.getByRole('button', { name: ar['voice.stop'].text }));
    expect(screen.getByText(ar['voice.heardNothing'].text)).not.toBeNull();
    expect(screen.getByRole('button', { name: ar['voice.start'].text })).not.toBeNull();
    expect(container.querySelector('.mds-voice-bar')).toBeNull();
  });

  it('«ألغِ» deletes the recording ALONE: no onChange, the cancelled report (§3 + VOICE)', () => {
    const onChange = vi.fn();
    const seen: [boolean, VoiceInputReportReason | undefined][] = [];
    render(
      <VoiceInput
        value="نص مكتوب"
        transcript="كلام"
        onChange={onChange}
        onRecordingChange={(r, reason) => seen.push([r, reason])}
      />,
    );
    press(screen.getByRole('button', { name: ar['voice.start'].text }));
    press(screen.getByRole('button', { name: ar['voice.cancel'].text }));
    expect(onChange).not.toHaveBeenCalled();
    expect(seen[seen.length - 1]).toEqual([false, 'cancelled']);
  });

  it('the permission-denied line (§1.12-4)', () => {
    render(<VoiceInput permissionDenied />);
    expect(screen.getByText(ar['voice.permission'].text)).not.toBeNull();
  });

  it('criterion 4 (§2.13): the recording self-stops at 60 seconds like ✓ — the text for review + the minute note', async () => {
    vi.useFakeTimers();
    const onChange = vi.fn();
    const { container } = render(
      <VoiceInput value="كم بعت اليوم؟" transcript="بعت ثلاث قطع" onChange={onChange} />,
    );
    press(screen.getByRole('button', { name: ar['voice.start'].text }));
    await act(async () => { vi.advanceTimersByTime(60_000); });
    // the scheduled stop rides a 0ms callback — flush it inside the act
    await act(async () => { vi.advanceTimersByTime(10); });
    expect(container.querySelector('.mds-voice-bar')).toBeNull();
    expect(screen.getAllByText(ar['voice.endedAtMinute'].text).length).toBeGreaterThan(0);
    expect(onChange).toHaveBeenCalledWith('كم بعت اليوم؟ بعت ثلاث قطع');
  });

  it('VOICE case 14 (the reference\'s † value): 10 silent seconds stop by themselves — the mic never stays open', async () => {
    vi.useFakeTimers();
    const onChange = vi.fn();
    const seen: [boolean, VoiceInputReportReason | undefined][] = [];
    const { container } = render(
      <VoiceInput onChange={onChange} onRecordingChange={(r, reason) => seen.push([r, reason])} />,
    );
    press(screen.getByRole('button', { name: ar['voice.start'].text }));
    await act(async () => { vi.advanceTimersByTime(10_000); });
    // the scheduled stop rides a 0ms callback — flush it inside the act
    await act(async () => { vi.advanceTimersByTime(10); });
    expect(container.querySelector('.mds-voice-bar')).toBeNull();
    expect(screen.getByText(ar['voice.heardNothing'].text)).not.toBeNull();
    expect(onChange).not.toHaveBeenCalled();
    expect(seen[seen.length - 1]).toEqual([false, 'ended']);
  });

  it('a transcript cancels the silence guard (case 14 is about NO speech)', async () => {
    vi.useFakeTimers();
    const { container } = render(<VoiceInput transcript="كلام وصل" />);
    press(screen.getByRole('button', { name: ar['voice.start'].text }));
    await act(async () => { vi.advanceTimersByTime(20_000); });
    expect(container.querySelector('.mds-voice-bar')).not.toBeNull();
  });

  it('§2.13: the 50-second warning rides the clock', async () => {
    vi.useFakeTimers();
    const { container } = render(<VoiceInput transcript="كلام" />);
    press(screen.getByRole('button', { name: ar['voice.start'].text }));
    await act(async () => { vi.advanceTimersByTime(50_000); });
    await act(async () => { vi.advanceTimersByTime(10); });
    const clock = container.querySelector('.mds-voice-clock') as HTMLElement;
    expect(clock.textContent).toContain(ar['voice.tenLeft'].text);
    expect(clock.className).toContain('mds-voice-clock--warning');
  });

  it('the announcements: «بدأ التسجيل» at the capture, then the text + «راجع النص قبل الإرسال.» on ✓ (§1.12-7 amended)', () => {
    const { container } = render(<VoiceInput transcript="كلام" />);
    press(screen.getByRole('button', { name: ar['voice.start'].text }));
    const live = container.querySelector('[aria-live="polite"]') as HTMLElement;
    expect(live.textContent).toBe(ar['voice.started'].text);
    press(screen.getByRole('button', { name: ar['voice.stop'].text }));
    expect(live.textContent).toBe(ar['voice.reviewAnnouncement'].text.replace('{text}', 'كلام'));
  });

  it('Decision 86: the no-press request ARMS — «ألغِ» + «لحظة…», NO wave, NO clock, NO ✓ (rule 4 / ص3)', () => {
    const seen: [boolean, VoiceInputReportReason | undefined][] = [];
    const { container, rerender } = render(
      <VoiceInput
        presentation="inline"
        onRecordingChange={(r, reason) => seen.push([r, reason])}
      />,
    );
    rerender(
      <VoiceInput
        presentation="inline"
        recording
        onRecordingChange={(r, reason) => seen.push([r, reason])}
      />,
    );
    // the visual state began (the host hides its field + suggestions),
    // but the STARTED report waits for the capture — step 4, never before
    expect(seen[seen.length - 1]).toEqual([true, undefined]);
    const cluster = container.querySelector('.mds-voice-inline') as HTMLElement;
    expect(cluster).not.toBeNull();
    // 52: while arming the logo stands OPEN (arm) — but no wave yet: the
    // listen motion begins only at the capture (rule 4).
    const logo = cluster.querySelector('.mds-voice-logo .mds-micro-logo') as HTMLElement;
    expect(logo).not.toBeNull();
    expect(logo.getAttribute('data-motion')).toBe('arm');
    expect(container.querySelector('.mds-voice-clock')).toBeNull();
    expect(container.querySelector('.mds-voice-finish')).toBeNull();
    expect(cluster.textContent).toContain(ar['voice.moment'].text);
    expect(screen.getByRole('button', { name: ar['voice.cancel'].text })).not.toBeNull();
  });

  it('Decision 86 step 4: the capture report starts the wave, the clock and ✓ with the started report', () => {
    const seen: [boolean, VoiceInputReportReason | undefined][] = [];
    const { container } = render(
      <VoiceInput presentation="inline" recording capture transcript="كلام"
        onRecordingChange={(r, reason) => seen.push([r, reason])} />,
    );
    // arming (report true, no reason) … then live (started)
    expect(seen.some((s) => s[0] === true && s[1] === undefined)).toBe(true);
    expect(seen[seen.length - 1]).toEqual([true, 'started']);
    const cluster = container.querySelector('.mds-voice-inline') as HTMLElement;
    // 52: the logo switched to listen — the wave is the logo itself
    const logo = cluster.querySelector('.mds-voice-logo .mds-micro-logo') as HTMLElement;
    expect(logo).not.toBeNull();
    expect(logo.getAttribute('data-motion')).toBe('listen');
    expect(container.querySelector('.mds-voice-clock')).not.toBeNull();
    expect(container.querySelector('.mds-voice-finish')).not.toBeNull();
  });

  it('Decision 86: a HOST STOP (recording falls while a session runs) ends with the cancelled report (cases 16/17)', () => {
    const seen: [boolean, VoiceInputReportReason | undefined][] = [];
    const { rerender } = render(
      <VoiceInput presentation="inline" recording capture
        onRecordingChange={(r, reason) => seen.push([r, reason])} />,
    );
    rerender(
      <VoiceInput presentation="inline" onRecordingChange={(r, reason) => seen.push([r, reason])} />,
    );
    expect(seen[seen.length - 1]).toEqual([false, 'cancelled']);
  });

  it('VOICE case 17: the host disabling the input mid-session ends an INTERNAL recording with the cancelled report (a dead cluster never lingers)', async () => {
    vi.useFakeTimers();
    try {
      const seen: [boolean, VoiceInputReportReason | undefined][] = [];
      const { rerender } = render(
        <VoiceInput presentation="inline" onRecordingChange={(r, reason) => seen.push([r, reason])} />,
      );
      // the mic press starts the internal session (the capture immediate)
      fireEvent.click(screen.getByRole('button', { name: 'ابدأ التسجيل' }));
      expect(seen[seen.length - 1]).toEqual([true, 'started']);
      // the connection drops (case 17): the host disables the input — the
      // session cannot finish through its own dead buttons, so it stops
      // (a scheduled stop — the timer flushes below)
      rerender(
        <VoiceInput presentation="inline" disabled
          onRecordingChange={(r, reason) => seen.push([r, reason])} />,
      );
      await act(async () => { vi.advanceTimersByTime(10); });
      expect(seen[seen.length - 1]).toEqual([false, 'cancelled']);
      expect(screen.queryByRole('button', { name: 'أنهِ التسجيل' })).toBeNull();
    } finally {
      vi.useRealTimers();
    }
  });

  it('Decision 86: a still-true prop never re-arms a cluster the user closed', () => {
    const seen: [boolean, VoiceInputReportReason | undefined][] = [];
    const { rerender } = render(
      <VoiceInput presentation="inline" recording capture
        onRecordingChange={(r, reason) => seen.push([r, reason])} />,
    );
    // the user presses «ألغِ» while the prop stays true
    press(screen.getByRole('button', { name: ar['voice.cancel'].text }));
    expect(seen[seen.length - 1]).toEqual([false, 'cancelled']);
    rerender(
      <VoiceInput presentation="inline" recording capture
        onRecordingChange={(r, reason) => seen.push([r, reason])} />,
    );
    // no second arming: the request was consumed until the prop falls
    expect(seen[seen.length - 1]).toEqual([false, 'cancelled']);
  });

  it('Decision 74(هـ) inline: idle renders the mic ALONE (the host\'s field is the review seat — no bar review row)', () => {
    const { container } = render(<VoiceInput presentation="inline" value={undefined} />);
    expect(container.querySelector('.mds-voice-input--inline')).not.toBeNull();
    expect(container.querySelector('.mds-icon-button')).not.toBeNull();
    // the review TextArea + send belong to the BAR presentation alone
    expect(container.querySelector('.mds-voice-review')).toBeNull();
    const css = readFileSync(join(__dirname, 'VoiceInput.css'), 'utf8');
    // the inline recording row: ONE flat row on the host's box floor —
    // «ألغِ», the cluster, then ✓ — never a bar floor of its own
    expect(css).toMatch(/\.mds-voice-input--inline\.mds-voice-input--recording\s*\{[^}]*flex-direction:\s*row/s);
    expect(css).toMatch(/\.mds-voice-inline\s*\{[^}]*flex:\s*1 1 auto/s);
    expect(css).not.toMatch(/\.mds-voice-input--inline[^{]*\.mds-voice-bar/s);
  });

  it('Decision 74(هـ) inline: the recording is the flat §3.2 row — NO bar', () => {
    const { container } = render(<VoiceInput presentation="inline" value={undefined} />);
    press(screen.getByRole('button', { name: ar['voice.start'].text }));
    expect(container.querySelector('.mds-voice-bar')).toBeNull();
    const cluster = container.querySelector('.mds-voice-inline') as HTMLElement;
    expect(cluster).not.toBeNull();
    expect(cluster.getAttribute('role')).toBe('status');
    expect(cluster.querySelectorAll('.mds-voice-wave-bar').length).toBe(0);
    const logo = cluster.querySelector('.mds-voice-logo .mds-micro-logo') as HTMLElement;
    expect(logo).not.toBeNull();
    expect(logo.getAttribute('data-motion')).toBe('listen');
    expect(cluster.querySelector('.mds-voice-live')?.textContent).toBe(ar['voice.recordingWord'].text);
    expect(cluster.querySelector('.mds-voice-clock')).not.toBeNull();
    // «ألغِ» rides at the row's start and ✓ at its end (§3.2)
    expect(screen.getByRole('button', { name: ar['voice.cancel'].text })).not.toBeNull();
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

  it('R5/2: the INLINE presentation paints no note inside the host box — permission, unsupported, silence and minute are the host line (the bar keeps its own)', () => {
    const { container, rerender } = render(<VoiceInput presentation="inline" permissionDenied />);
    expect(container.querySelector('.mds-voice-note')).toBeNull();
    rerender(<VoiceInput presentation="inline" supported={false} />);
    expect(container.querySelector('.mds-voice-note')).toBeNull();
    rerender(<VoiceInput presentation="bar" permissionDenied />);
    expect(container.querySelector('.mds-voice-note')?.textContent).toBe(ar['voice.permission'].text);
    // ASK-2 (§4 البند 12): المتصفح بلا تعرف صوتي — إخفاء صامت: لا زر ولا سطر.
    rerender(<VoiceInput presentation="bar" supported={false} />);
    expect(container.querySelector('.mds-voice-note')).toBeNull();
    expect(container.querySelector('button')).toBeNull();
  });

  it('R5/2: inline ✓ with nothing heard reports the silence note to the host (the bar shows its own line)', () => {
    const seen: Array<[boolean, string | undefined, string | undefined]> = [];
    const { container } = render(
      <VoiceInput presentation="inline" value={undefined} onRecordingChange={(r, reason, note) => seen.push([r, reason, note])} />,
    );
    press(screen.getByRole('button', { name: ar['voice.start'].text }));
    press(screen.getByRole('button', { name: ar['voice.stop'].text }));
    expect(seen[seen.length - 1]).toEqual([false, 'ended', 'silence']);
    expect(container.querySelector('.mds-voice-note')).toBeNull();
  });
});
