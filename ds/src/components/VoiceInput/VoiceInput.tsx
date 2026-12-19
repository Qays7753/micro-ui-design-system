/**
 * VoiceInput.tsx — the voice input (BATCH2-SPECS §1.12 + ADDENDUM §2.13).
 *
 * - The MIC: an IconButton with the mic icon 24. The press STARTS the
 *   recording.
 * - RECORDING: a size.field bar on surface in the field's place — the
 *   5-bar wave (size.voice-bar-*) in voice-wave whose lengths follow the
 *   level and animate with transform: scaleY (reduced-motion: the bars
 *   rest at a mid length and the text says «يسجّل»); then the live text
 *   `body` in text-secondary truncated from the start; then the elapsed
 *   time `caption` in tabular digits («0:42») — at the warning seconds
 *   it turns status-waiting-fg with «بقي 10 ثوانٍ» (§2.13); at the end
 *   (60s) the recording stops BY ITSELF like stop was pressed; and the
 *   STOP IconButton at the row's end.
 * - AFTER: the transcript in a TextArea (editable, focused) with the
 *   send button — NO auto-send (criterion 1). Nothing heard: the empty
 *   text and «لم يُسمع كلام. حاول مرة أخرى.» under the field.
 * - Permission denied: the notice line (§1.12-4). No speech recognition
 *   in the browser: no mic button at all.
 * - Screen reader (§1.12-7): «بدأ التسجيل» politely on start, «انتهى
 *   التسجيل. راجع النص قبل الإرسال.» politely on end, focus in the
 *   field.
 */
import { useEffect, useRef, useState } from 'react';
import { t } from '../../i18n/ar';
import { MicIcon, StopIcon } from '../../icons';
import { Button } from '../Button/index';
import { IconButton } from '../IconButton/index';
import { TextArea } from '../TextArea/index';
import type { VoiceInputProps } from './VoiceInput.types';
import './VoiceInput.css';

/** ADDENDUM §2.13: 60s max, 50s warning (م-ر18). */
const MAX_SECONDS = 60;
const WARNING_SECONDS = 50;
const BAR_LEVELS: readonly number[] = [0.4, 0.7, 1, 0.6, 0.35];

export function VoiceInput({
  value,
  state = 'idle',
  onChange,
  disabled = false,
  permissionDenied = false,
  supported = true,
  presentation = 'bar',
  onRecordingChange,
  className,
  id,
  style,
  ref,
  ...rest
}: VoiceInputProps) {
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [heard, setHeard] = useState(true);
  const [endedNote, setEndedNote] = useState<string | undefined>(undefined);
  const field = useRef<HTMLTextAreaElement | null>(null);
  const classes = [
    'mds-voice-input',
    disabled ? 'mds-voice-input--disabled' : '',
    presentation === 'inline' ? 'mds-voice-input--inline' : '',
    recording ? 'mds-voice-input--recording' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');
  /** The polite announcements (§1.12-7). */
  const [announcement, setAnnouncement] = useState('');

  /** Decision 74(هـ): every transition reports to the host — the ask
   *  panel hides its field's placeholder while the inline cluster
   *  takes the field's place. An idle mount reports false (harmless).
   *  The effect keeps the report immune to stale closures. */
  useEffect(() => {
    onRecordingChange?.(recording);
  }, [recording, onRecordingChange]);

  /** The clock: one second at a time; 60 stops by itself (§2.13, q4). */
  useEffect(() => {
    if (!recording) return undefined;
    const timer = window.setInterval(() => {
      setSeconds((prev) => {
        if (prev + 1 >= MAX_SECONDS) {
          setRecording(false);
          setEndedNote(t('voice.endedAtMinute'));
          setAnnouncement(t('voice.endedAtMinute'));
          return MAX_SECONDS;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [recording]);

  /** The focus lands in the review field when the recording ends. */
  useEffect(() => {
    if (!recording && seconds > 0) {
      field.current?.focus();
    }
  }, [recording, seconds]);

  const start = (): void => {
    setSeconds(0);
    setHeard(true);
    setEndedNote(undefined);
    setRecording(true);
    setAnnouncement(t('voice.started'));
  };

  const stop = (): void => {
    setRecording(false);
    if (value === undefined || value === '') {
      setHeard(false);
    }
    setAnnouncement(t('voice.ended'));
  };

  const clock = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
  const pastWarning = seconds >= WARNING_SECONDS;

  return (
    <div ref={ref} id={id} style={style} className={classes} data-ds-check="voice-input" {...rest}>
      {recording ? (
        presentation === 'inline' ? (
          /* Decision 74(هـ): the ask panel's inline presentation — the
           * recording visual is a FLAT cluster in the HOST's field
           * place (the panel swaps its placeholder away): the wave,
           * then «يسجّل», then the clock, with the trailing stop glued
           * to the row's end. No bar floor — the host's box is the
           * surface. */
          <>
            <div className="mds-voice-inline" role="status" aria-label={t('voice.recording')}>
              <span className="mds-voice-wave" aria-hidden="true">
                {BAR_LEVELS.map((level, index) => (
                  <span key={index} className="mds-voice-wave-bar" style={{ height: 'var(--mds-size-voice-bar-max)' }} data-level={level} />
                ))}
              </span>
              <span className="mds-voice-live mds-type-body">{t('voice.recordingWord')}</span>
              <span className={pastWarning ? 'mds-voice-clock mds-type-caption mds-voice-clock--warning' : 'mds-voice-clock mds-type-caption'}>
                {clock}
                {pastWarning ? ` ${t('voice.tenLeft')}` : ''}
              </span>
            </div>
            <IconButton label={t('voice.stop')} onPress={stop}>
              <StopIcon size={24} />
            </IconButton>
          </>
        ) : (
          <div className="mds-voice-bar" role="status" aria-label={t('voice.recording')}>
            <span className="mds-voice-wave" aria-hidden="true">
              {BAR_LEVELS.map((level, index) => (
                <span key={index} className="mds-voice-wave-bar" style={{ height: 'var(--mds-size-voice-bar-max)' }} data-level={level} />
              ))}
            </span>
            <span className="mds-voice-live mds-type-body">{t('voice.recordingWord')}</span>
            <span className={pastWarning ? 'mds-voice-clock mds-type-caption mds-voice-clock--warning' : 'mds-voice-clock mds-type-caption'}>
              {clock}
              {pastWarning ? ` ${t('voice.tenLeft')}` : ''}
            </span>
            <IconButton label={t('voice.stop')} onPress={stop}>
              <StopIcon size={24} />
            </IconButton>
          </div>
        )
      ) : (
        <div className="mds-voice-row">
          {supported ? (
            <IconButton label={t('voice.start')} onPress={start} disabled={disabled || state === 'loading'}>
              <MicIcon size={24} />
            </IconButton>
          ) : null}
          {/* The review row is the BAR presentation's own (§1.12) — the
              inline host seats the transcript in ITS field (AskPanel's
              K2.5 field reviews before send), so nothing renders here. */}
          {presentation === 'bar' && (value !== undefined || !heard || seconds > 0) ? (
            <span className="mds-voice-review">
              <TextArea
                label={t('voice.review')}
                value={value ?? ''}
                onChange={onChange}
                disabled={disabled}
                ref={field}
              />
              <Button variant="primary" onPress={() => undefined} disabled={value === undefined || value === ''}>
                {t('voice.send')}
              </Button>
            </span>
          ) : null}
        </div>
      )}
      {!heard ? <span className="mds-voice-note mds-type-caption">{t('voice.heardNothing')}</span> : null}
      {endedNote ? <span className="mds-voice-note mds-type-caption">{endedNote}</span> : null}
      {permissionDenied ? <span className="mds-voice-note mds-type-caption">{t('voice.permission')}</span> : null}
      <span className="mds-visually-hidden" aria-live="polite">{announcement}</span>
    </div>
  );
}
