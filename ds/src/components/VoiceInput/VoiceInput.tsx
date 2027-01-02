/**
 * VoiceInput.tsx — the voice input (BATCH2-SPECS §1.12 + ADDENDUM §2.13,
 * and the 0.20.0 ask rework: MICRO-ASK-CHAT-1.0 §3.2 + MICRO-ASK-VOICE-1.0
 * — the owner decisions 84/86).
 *
 * - The MIC: an IconButton with the mic icon 24. The press STARTS the
 *   recording with the capture immediate (today's path, unchanged).
 * - Decision 86: the host may ask the recording to start WITHOUT A PRESS
 *   (`recording`). Until it reports the capture (`capture`, step 4) the
 *   cluster shows the ARMING state — «ألغِ» and «لحظة…», NO wave, NO
 *   clock, NO ✓ (rule 4: no wave before the microphone truly picks up).
 * - The recording row (§3.2): «ألغِ» (X, bare) at the start, the wave +
 *   the live word + the clock in the middle, and ✓ (RecordingDoneIcon in
 *   the terracotta fill — decision 2: the fill belongs to the send, the
 *   stop and FINISHING the recording alone) at the end. Raising the
 *   finger never ends anything here — the buttons do (VOICE §3 step 5).
 *   52 (2027-01-02, the owner's eye): THE LOGO ITSELF IS THE WAVE — the
 *   row's middle seats `<MicroLogo motion="listen" level>` (micro-r6's
 *   listen: the pieces pulse with the level, the ring opens around
 *   them); the 5-bar column wave is gone. While ARMING the same seat
 *   plays `arm` (open and standing — r6's bar for the same place). The
 *   `level` prop is accepted (number or per-frame function — the host
 *   owns the microphone; under motion.brand.logo.listen.floor it reads
 *   as silence).
 *   - «ألغِ» deletes the recording alone and reports `cancelled`; the
 *     field's own text is never touched.
 *   - ✓ places the text for REVIEW and never sends: the composed text
 *     (the field's text + a space + the transcript; the transcript alone
 *     when the field is empty) rides onChange, the polite line reads the
 *     text then «راجع النص قبل الإرسال.», and the focus moves to the
 *     send button — never into the field (BATCH2-SPECS 1.12-7 as amended
 *     by decision 86: the field's focus opens the keyboard).
 * - SHAPE ONLY (VOICE §7): no microphone, no network, no storage. The
 *   transcript arrives through the prop; the reports leave through
 *   onRecordingChange (the boolean = the visual state, the reason = the
 *   three reports: started at the capture, ended at ✓ and the minute,
 *   cancelled at «ألغِ» and a host stop).
 * - The clock: from 0:00 at the CAPTURE, one second at a time; the 50s
 *   warning («بقي 10 ثوانٍ»); the 60s stop BY ITSELF like ✓ (the text
 *   for review, §2.13); and the 10-second silence guard (VOICE case 14,
 *   the reference's † value to be tuned on a real device): a live
 *   recording whose transcript stays empty stops by itself with the
 *   heard-nothing line — a stray press never leaves the mic open.
 * - AFTER (bar presentation): the composed text in a TextArea (editable)
 *   with the send button — NO auto-send (criterion 1). Nothing heard:
 *   the empty text and «لم يُسمع كلام. حاول مرة أخرى.» under the field.
 * - Permission denied: the notice line (§1.12-4). No speech recognition
 *   in the browser: no mic button at all.
 * - Screen reader: «بدأ التسجيل» politely AT THE CAPTURE (step 4, never
 *   before), then on ✓ the text itself and «راجع النص قبل الإرسال.»;
 *   the focus lands on «ألغِ» in the arming state (the cluster's only
 *   control — the keyboard must not open by itself) and on ✓ the moment
 *   the live state enters.
 *
 * Lint discipline (react-hooks/set-state-in-effect, plugin 7.1.1 — the
 * use-pending-delay house pattern): the visual state is DERIVED (the
 * press session × the host's request × the capture report) and every
 * setState runs inside a callback — the end handlers, the clock's timer,
 * a scheduled stop — never synchronously in an effect body.
 */
import { useEffect, useRef, useState } from 'react';
import { t } from '../../i18n/ar';
import { getToken } from '../../tokens/tokens';
import { CloseIcon, MicIcon, RecordingDoneIcon } from '../../icons';
import { ignoreOwnClick, releaseOwnClickGuards } from '../../lib/ignore-own-click';
import { Button } from '../Button/index';
import { IconButton } from '../IconButton/index';
import { MicroLogo } from '../MicroLogo/index';
import { TextArea } from '../TextArea/index';
import type { VoiceInputNote, VoiceInputProps } from './VoiceInput.types';
import './VoiceInput.css';

/** ADDENDUM §2.13: 60s max, 50s warning (م-ر18). */
const MAX_SECONDS = 60;
const WARNING_SECONDS = 50;
/** VOICE §4 case 14 (the reference's † value, tuned on a real device):
 * a live recording with no speech stops by itself after 10 seconds. */
const SILENCE_SECONDS = 10;
/** 52: مقاس شعار التسجيل داخل الصف — نفس مقاس شعار الرسالة في المحادثة
 *  (size.logo-message: أقرب شعار يرافقه المستخدم في «اسأل»). */
const LOGO_SIZE: number = getToken('size.logo-message');

/** ASK-2-3: انتظار النص بعد ✓. علامة مايكرو التي تفكر، وسطر يتبدّل حين
 *  يطول الانتظار (المدة نفسها في AskThinking). */
function Converting() {
  const [late, setLate] = useState(false);
  useEffect(() => {
    const id = window.setTimeout(() => setLate(true), getToken('motion.brand.think.caption-after'));
    return () => window.clearTimeout(id);
  }, []);
  return (
    <>
      <span className="mds-voice-converting-mark" aria-hidden="true"><MicroLogo size={24} motion="think" /></span>
      <span className="mds-voice-converting mds-type-body">{t(late ? 'voice.convertingLate' : 'voice.converting')}</span>
    </>
  );
}

export function VoiceInput({
  value,
  state = 'idle',
  onChange,
  disabled = false,
  permissionDenied = false,
  supported = true,
  presentation = 'bar',
  recording,
  capture,
  transcript,
  stage,
  level = 0,
  onRecordingChange,
  className,
  id,
  style,
  ref,
  ...rest
}: VoiceInputProps) {
  /* البند 312: حماية النقرة الذاتية تُمسح عند التفكيك فلا يعيش مؤقّتها
   * أطول من المكوّن (خطأ غير معالَج بعد تفكيك jsdom في الاختبارات). */
  useEffect(() => () => releaseOwnClickGuards(), []);
  /* The PRESS session (the internal path's own truth — its transitions
   * live in the button handlers): 'off' or 'live' (the press captures
   * immediately, today's behaviour). */
  const [pressed, setPressed] = useState<'off' | 'live'>('off');
  /* The host's no-press request is consumed by the session's own end
   * (✓ / «ألغِ» / the timed stops) so a still-true prop never re-arms a
   * cluster the user just closed; the prop's fall re-opens it (the
   * effect's cleanup — a callback). */
  const [consumed, setConsumed] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [heard, setHeard] = useState(true);
  const [endedNote, setEndedNote] = useState<string | undefined>(undefined);
  /** The AFTER-✓ polite line (the text itself then «راجع النص قبل
   *  الإرسال.») — set by the ✓ handler, read while idle. */
  const [endedAnnouncement, setEndedAnnouncement] = useState('');
  const field = useRef<HTMLTextAreaElement | null>(null);
  const cancelRef = useRef<HTMLButtonElement | null>(null);
  const finishRef = useRef<HTMLButtonElement | null>(null);
  const sendRef = useRef<HTMLButtonElement | null>(null);
  /* The end handlers own their reports; a fall the handlers did NOT
   * report (the prop dropped — the interrupted-call cases 16/17) is a
   * host stop and says `cancelled` from the fall effect. */
  const endReported = useRef(false);

  /* The DERIVED visual state (the house pattern — no setState in the
   * effect bodies below): the cluster is on while a press session runs
   * or the host's request is live; the wave runs the moment the press
   * captured or the host reported the capture (step 4). */
  const requestActive = recording === true && !consumed;
  /* ASK-2-3: بعد ✓ والنص لم يصل. `waiting` من ✓ نفسها، و`settled` يمنع
   * أن يعود الانتظار بعد أن انتهى والتطبيق لم يزل `stage`. */
  const [waiting, setWaiting] = useState<'off' | 'done' | 'minute'>('off');
  const [settled, setSettled] = useState(false);
  const converting = !settled && (stage === 'working' || (waiting !== 'off' && stage !== 'saved'));
  const clusterOn = pressed !== 'off' || (requestActive && !converting) || converting;
  const live = !converting && (pressed === 'live' || (requestActive && capture === true));
  const speech = (transcript ?? '').trim();
  /* التسجيل على الهاتف لا يحتاج اتصالاً: انقطاعه لا يعطّل ✓ ولا «ألغِ». */
  const dead = disabled && !(stage !== undefined && clusterOn);

  const classes = [
    'mds-voice-input',
    dead ? 'mds-voice-input--disabled' : '',
    presentation === 'inline' ? 'mds-voice-input--inline' : '',
    clusterOn ? 'mds-voice-input--recording' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  /* The request's lifecycle: the prop's fall re-opens the semaphore (the
   * cleanup — a callback), so the NEXT rising edge arms a fresh session. */
  useEffect(() => {
    if (recording !== true) return undefined;
    return () => {
      setConsumed(false);
    };
  }, [recording]);

  /* A fresh session starts its clock from 0:00 (a callback, never the
   * effect body). */
  useEffect(() => {
    if (!clusterOn) return undefined;
    const reset = window.setTimeout(() => setSeconds(0), 0);
    return () => window.clearTimeout(reset);
  }, [clusterOn]);

  useEffect(() => {
    if (stage !== 'working') return undefined;
    return () => {
      setSettled(false);
    };
  }, [stage]);

  /** The composed review text (VOICE §4 case 3: the speech joins the
   *  field's text with a space; the speech alone when it is empty — the
   *  amount mode's fill rides the same channel). */
  const compose = (): string => {
    const original = value ?? '';
    return original === '' ? speech : `${original} ${speech}`;
  };

  /* ASK-2-3: كيف ينتهي الانتظار، أو التسجيل الذي أوقفه التطبيق. نص: إلى
   * الحقل. `saved`: يبقى عند التطبيق. زالت `stage` بلا نص: لم يُسمع كلام. */
  const lastStage = useRef(stage);
  const open = useRef(false);
  useEffect(() => {
    const left = stage === undefined && (lastStage.current === 'working' || waiting !== 'off');
    lastStage.current = stage;
    if (clusterOn) open.current = true;
    if (!open.current) return;
    const result =
      stage === 'saved' ? 'saved'
      : (converting || left) && speech !== '' ? 'text'
      : left && !settled ? 'silence'
      : undefined;
    if (result === undefined) {
      if (!clusterOn) open.current = false;
      return;
    }
    open.current = false;
    endReported.current = true;
    const minute = waiting === 'minute';
    queueMicrotask(() => {
      setPressed('off');
      setConsumed(true);
      setWaiting('off');
      setSettled(stage === 'working');
      setSeconds(0);
      setHeard(result !== 'silence');
      if (result === 'text') {
        const composed = compose();
        onChange?.(composed);
        setEndedAnnouncement(t('voice.reviewAnnouncement').replace('{text}', composed));
        if (presentation === 'bar') requestAnimationFrame(() => sendRef.current?.focus());
      }
      onRecordingChange?.(false, 'ended', result === 'text' ? (minute ? 'minute' : undefined) : result);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, speech, converting, clusterOn]);

  /* The cluster's rise and fall: the rise reports the visual state (no
   * reason — the `started` report waits for the capture, step 4) and the
   * ARMING cluster's only control («ألغِ») takes the focus (the field is
   * hidden and its focus would open the keyboard by itself, VOICE §6);
   * a fall the handlers did NOT report (the prop dropped mid-session —
   * the interrupted-call cases 16/17) is a host stop and says
   * `cancelled`. ONE effect owns both edges — the shared `wasOn` ref is
   * read before either branch updates it. */
  const wasOn = useRef(false);
  useEffect(() => {
    const rose = clusterOn && !wasOn.current;
    const fell = !clusterOn && wasOn.current;
    wasOn.current = clusterOn;
    if (rose) {
      endReported.current = false;
      onRecordingChange?.(true);
      if (!live) {
        requestAnimationFrame(() => cancelRef.current?.focus());
      }
    } else if (fell && !endReported.current) {
      onRecordingChange?.(false, 'cancelled');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clusterOn]);

  /* The capture (step 4): the `started` report fires HERE — never before
   * (VOICE §6) — and the focus lands on ✓. No setState: the polite line
   * is derived (live → «بدأ التسجيل»). */
  const wasLive = useRef(false);
  useEffect(() => {
    const rose = live && !wasLive.current;
    wasLive.current = live;
    if (!rose) return;
    onRecordingChange?.(true, 'started');
    requestAnimationFrame(() => finishRef.current?.focus());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [live]);

  /** Decision 74(هـ): an IDLE mount reports false harmlessly (one copy —
   *  a mount that is already recording keeps its own honest report). */
  const reportIdleOnce = useRef(false);
  useEffect(() => {
    if (!reportIdleOnce.current) {
      reportIdleOnce.current = true;
      if (!clusterOn) onRecordingChange?.(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* The clock: one second at a time, only while the wave runs (the
   * timer's callback owns its setState). */
  useEffect(() => {
    if (!live) return undefined;
    const timer = window.setInterval(() => {
      setSeconds((prev) => Math.min(prev + 1, MAX_SECONDS));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [live]);

  /** ✓ — the recording ends with the text placed for REVIEW (never sent):
   * the composed text rides onChange, the polite line reads it then
   * «راجع النص قبل الإرسال.», and the focus moves to the send button
   * (the bar's own; the inline host listens to the `ended` report).
   * Nothing heard: the state-13 line and the mic back (case 13). */
  const finish = (atMinute = false): void => {
    if (stage === 'heard' && speech === '') {
      setPressed('off');
      setConsumed(true);
      setSettled(false);
      setWaiting(atMinute ? 'minute' : 'done');
      onRecordingChange?.(true, 'ended');
      requestAnimationFrame(() => cancelRef.current?.focus());
      return;
    }
    setPressed('off');
    setConsumed(true);
    setSeconds(0);
    if (atMinute) setEndedNote(t('voice.endedAtMinute'));
    const note: VoiceInputNote | undefined = speech === '' ? 'silence' : atMinute ? 'minute' : undefined;
    if (speech === '') {
      setHeard(false);
    } else {
      const composed = compose();
      onChange?.(composed);
      setHeard(true);
      setEndedAnnouncement(t('voice.reviewAnnouncement').replace('{text}', composed));
      if (presentation === 'bar') {
        requestAnimationFrame(() => sendRef.current?.focus());
      }
    }
    endReported.current = true;
    onRecordingChange?.(false, 'ended', note);
  };

  /* The thresholds: the minute's own stop (case 15 — like ✓, the text
   * for review) and the silence guard (case 14) — scheduled stops, never
   * a synchronous setState in the effect body. The handlers are
   * declared above the effect that closes over them (the declaration
   * order the immutability rule reads). */
  useEffect(() => {
    if (!live) return undefined;
    if (seconds >= MAX_SECONDS) {
      const stop = window.setTimeout(() => finish(true), 0);
      return () => window.clearTimeout(stop);
    }
    if (seconds >= SILENCE_SECONDS && speech === '' && stage !== 'heard') {
      const stop = window.setTimeout(() => {
        setPressed('off');
        setConsumed(true);
        setSeconds(0);
        setHeard(false);
        endReported.current = true;
        onRecordingChange?.(false, 'ended', 'silence');
      }, 0);
      return () => window.clearTimeout(stop);
    }
    return undefined;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seconds, live, speech, stage]);

  /* VOICE §4 case 17 (and 16's spirit — the mic DIED): the host disabled
   * the input mid-session — a live cluster with dead buttons can never
   * finish, so the session ends as a scheduled stop with the `cancelled`
   * report. INTERNAL sessions alone (the host's own request sessions end
   * through their prop's fall — a double path would double-report);
   * never a synchronous setState in the effect body. */
  const wasDisabled = useRef(false);
  useEffect(() => {
    const rose = disabled && !wasDisabled.current;
    wasDisabled.current = disabled;
    if (!rose || !live || requestActive || stage !== undefined) return undefined;
    const stop = window.setTimeout(() => {
      setPressed('off');
      setConsumed(true);
      setSeconds(0);
      endReported.current = true;
      onRecordingChange?.(false, 'cancelled');
    }, 0);
    return () => window.clearTimeout(stop);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [disabled, live]);

  /** «ألغِ» — the recording dies alone: nothing is composed, the field's
   *  text is untouched, the report says `cancelled`. */
  const cancel = (): void => {
    ignoreOwnClick();
    setWaiting('off');
    setSettled(stage === 'working');
    open.current = false;
    setPressed('off');
    setConsumed(true);
    setSeconds(0);
    endReported.current = true;
    onRecordingChange?.(false, 'cancelled');
  };

  /** The mic press (the internal path): the capture is immediate — the
   *  wave, «يسجّل», the clock from 0:00, ✓, «بدأ التسجيل» politely, and
   *  the focus on ✓ (the rise effects above carry the reports). */
  const start = (): void => {
    setHeard(true);
    setEndedNote(undefined);
    setEndedAnnouncement('');
    setPressed('live');
  };

  const clock = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
  const pastWarning = seconds >= WARNING_SECONDS;
  const liveWord = speech !== '' ? transcript : t('voice.recordingWord');
  const statusLabel = converting ? t('voice.converting') : live ? t('voice.recording') : t('voice.moment');
  const announcement = live ? t('voice.started') : clusterOn ? '' : endedAnnouncement;

  /** The shared recording cluster (§3.2): «ألغِ» at the start, the wave +
   *  the live word + the clock while live («لحظة…» while arming), and ✓
   *  at the end — live only (step 4). 52 (2027-01-02, the owner's eye):
   *  the LOGO is the wave — `listen` follows `level` while the capture
   *  runs, and `arm` stands open before it (micro-r6's own bars). */
  const recordingCluster = (flat: boolean) => (
    <>
      <IconButton
        ref={cancelRef}
        label={t('voice.cancel')}
        onPress={cancel}
        disabled={dead}
        className="mds-voice-cancel"
      >
        <CloseIcon size={24} />
      </IconButton>
      <div className={flat ? 'mds-voice-inline' : 'mds-voice-bar-body'} role="status" aria-label={statusLabel}>
        {live ? (
          <>
            <span className="mds-voice-logo" aria-hidden="true">
              <MicroLogo size={LOGO_SIZE} motion="listen" level={level} />
            </span>
            <span className="mds-voice-live mds-type-body" aria-hidden="true">{liveWord}</span>
            <span
              className={pastWarning ? 'mds-voice-clock mds-type-caption mds-voice-clock--warning' : 'mds-voice-clock mds-type-caption'}
              aria-hidden="true"
            >
              {clock}
              {pastWarning ? ` ${t('voice.tenLeft')}` : ''}
            </span>
          </>
        ) : converting ? (
          <Converting />
        ) : (
          <>
            <span className="mds-voice-logo" aria-hidden="true">
              <MicroLogo size={LOGO_SIZE} motion="arm" />
            </span>
            <span className="mds-voice-live mds-type-body" aria-hidden="true">{t('voice.moment')}</span>
          </>
        )}
      </div>
      {live ? (
        <IconButton
          ref={finishRef}
          label={t('voice.stop')}
          onPress={() => finish(false)}
          disabled={dead}
          className="mds-voice-finish"
        >
          <RecordingDoneIcon size={24} />
        </IconButton>
      ) : null}
    </>
  );

  return (
    <div ref={ref} id={id} style={style} className={classes} data-ds-check="voice-input" {...rest}>
      {clusterOn ? (
        presentation === 'inline' ? (
          /* Decision 74(هـ) + §3.2: the FLAT cluster in the HOST's field
           * place — the host's box is the surface (no bar floor). */
          recordingCluster(true)
        ) : (
          <div className="mds-voice-bar" role="status" aria-label={statusLabel}>
            {recordingCluster(false)}
          </div>
        )
      ) : (
        <div className="mds-voice-row">
          {supported ? (
            <IconButton label={t('voice.start')} onPress={start} disabled={disabled || permissionDenied || state === 'loading'}>
              <MicIcon size={24} />
            </IconButton>
          ) : null}
          {/* The review row is the BAR presentation's own (§1.12) — the
              inline host seats the transcript in ITS field (AskPanel's
              field reviews before send), so nothing renders here. */}
          {presentation === 'bar' && (value !== undefined || !heard || seconds > 0) ? (
            <span className="mds-voice-review">
              <TextArea
                label={t('voice.review')}
                value={value ?? ''}
                onChange={onChange}
                disabled={disabled}
                ref={field}
              />
              <Button variant="primary" ref={sendRef} onPress={() => undefined} disabled={value === undefined || value === ''}>
                {t('voice.send')}
              </Button>
            </span>
          ) : null}
        </div>
      )}
      {/* The notes are the BAR's own. The INLINE cluster sits inside the
          host's writing box — a note under the mic would eat the box
          (R5/2), so inline renders none: permission and unsupported are
          the host's own props, and silence/minute ride the `ended`
          report's `note` to the host's line above the box. */}
      {presentation === 'bar' ? (
        <>
          {!heard ? <span className="mds-voice-note mds-type-caption">{t('voice.heardNothing')}</span> : null}
          {endedNote ? <span className="mds-voice-note mds-type-caption">{endedNote}</span> : null}
          {permissionDenied ? <span className="mds-voice-note mds-type-caption">{t('voice.permission')}</span> : null}
          {/* VOICE §4 حالة 11 ثم ASK-2 (§4 البند 12): المتصفح لا يدعم — إخفاء
              صامت: لا زر أصلاً (supported=false) ولا سطر. */}
        </>
      ) : null}
      <span className="mds-visually-hidden" aria-live="polite">{announcement}</span>
    </div>
  );
}
