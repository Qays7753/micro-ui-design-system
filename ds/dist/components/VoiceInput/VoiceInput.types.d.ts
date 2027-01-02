/**
 * VoiceInput.types.ts — props of the voice input (BATCH2-SPECS §1.12 +
 * ADDENDUM §2.13, and the 0.20.0 ask rework: MICRO-ASK-CHAT-1.0 §3.2 and
 * MICRO-ASK-VOICE-1.0 — the owner decisions 84/86, 22-23/12/2026).
 *
 * INSIDE AskPanel and the logo's long press ONLY — never in forms. The
 * library is SHAPE ONLY (VOICE §7): no microphone, no network, no
 * storage — the speech text arrives from the host and every transition
 * reports back.
 */
import type { HTMLAttributes, Ref } from 'react';
/** The three reports of VOICE §7 («تقارير: بدأ، انتهى، أُلغي») riding the
 *  existing recording flag: `started` at the capture (step 4 — the wave
 *  begins, never before), `ended` at ✓ and the minute's own stop, and
 *  `cancelled` at «ألغِ» and a host stop. The boolean alone stays the
 *  whole contract for the existing hosts (the reason is optional). */
export type VoiceInputReportReason = 'started' | 'ended' | 'cancelled';
/** The two notes the BAR presentation paints under its own bar (the
 *  heard-nothing line of VOICE §4 case 13, and the minute's own stop of
 *  case 15). The INLINE presentation paints neither: the host seats the
 *  cluster inside ITS box, and a note under the mic would eat the box
 *  the conversation keeps for writing (MICRO-ASK-VOICE-1.0 §4 cases
 *  9–12: a line, and the conversation stays for typing; R5/2) — so the
 *  note rides the `ended` report to the host, which paints it in its
 *  own line above the box (AskPanel's `mds-ask-panel-voice-notice`).
 *  `saved` (ASK-2-3): the recording did not become text, and the host
 *  keeps it. */
export type VoiceInputNote = 'silence' | 'minute' | 'saved';
export interface VoiceInputProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'children'> {
    /** The text that sits in the field BEFORE the recording (the review
     *  text in the bar presentation; the host's field text in the inline
     *  one). On ✓ the component EMITS the composed text — the field's
     *  text + a space + the transcript, or the transcript alone when the
     *  field is empty (VOICE §4 case 3: «الكلام يُضاف بعده بمسافة. لا
     *  يمسحه») — through onChange; the host writes it back for review.
     *  «ألغِ» never touches it (§3: «لا يحذف … نصاً كان مكتوباً»). */
    value?: string;
    /** idle · loading — the loading rides the Ask flow's own states. */
    state?: 'idle' | 'loading';
    /** Reports the composed review text: while recording the host lands
     *  the transcript through `transcript`, and on ✓ the composed text
     *  rides this channel (review only — never sent, criterion 1). */
    onChange?: (value: string) => void;
    /** Disables the mic and the field (23.2). */
    disabled?: boolean;
    /** The permission was denied: the notice line shows (§1.12-4). */
    permissionDenied?: boolean;
    /** The browser has no speech recognition: the mic button never
     *  renders (§1.12-4). */
    supported?: boolean;
    /** Decision 74(هـ): the ask panel's inline presentation — the
     *  recording visual renders as a FLAT cluster the host seats in its
     *  field's own place (AskPanel swaps the placeholder for it), with
     *  NO bar floor of its own — the host's box is the surface. The
     *  default bar keeps the standalone size.field bar (§1.12) and its
     *  own review row; inline seats the review in the HOST's field and
     *  leaves the notes (permission, unsupported, silence, minute) to the
     *  host's line above its box (R5/2): inline renders none of them. */
    presentation?: 'bar' | 'inline';
    /** Decision 86 (§3 step 2): the host asks the recording to START
     *  WITHOUT A PRESS — the logo's long press opens the conversation
     *  and the recording begins on its own. The false→true edge arms the
     *  cluster; until the host reports `capture` the cluster shows the
     *  ARMING state: «ألغِ» and «لحظة…», NO wave, NO clock, NO ✓ (rule 4:
     *  the wave must not appear before the microphone truly picks up, or
     *  the user's first words are lost — ص3). A true→false edge while a
     *  session runs is a HOST STOP: the cluster ends and the report says
     *  `cancelled` (the interrupted-call cases 16/17 stop exactly so). */
    recording?: boolean;
    /** Decision 86 (§3 step 4): the host reports the microphone actually
     *  CAPTURES — the wave, «يسجّل», the clock from 0:00 and ✓ begin,
     *  «بدأ التسجيل» is announced politely (VOICE §6: at step 4, never
     *  before) and the focus lands on ✓. The internal mic-press path
     *  captures immediately (today's behaviour — no new option, no
     *  change). */
    capture?: boolean;
    /** The host-fed live speech text (the app owns the microphone and
     *  the speech service — the library is shape only). It rides the
     *  live-word slot while recording; on ✓ the composed text is emitted
     *  through onChange for review and NEVER sent. A non-empty transcript
     *  also cancels the 10-second silence guard (case 14: a stray press
     *  never leaves the microphone open). */
    transcript?: string;
    /** ASK-2-3: النص يصل بعد ✓ لا أثناء الكلام. بلا هذه الخاصية يبقى
     *  السلوك كما كان. التطبيق يبلّغ أين وصل التسجيل:
     *  `silent` يسجّل ولم يُسمع كلام بعد · `heard` سُمع كلام، فلا يتوقف بعد
     *  10 ثوانٍ، و✓ تبدأ الانتظار · `working` يتحوّل إلى نص الآن (بعد ✓، أو
     *  بإعادة المحاولة) · `saved` توقف ولم يصبح نصاً، والتطبيق يحتفظ به.
     *  حين يصل النص يمرره في `transcript`. وإن انتهى التحويل بلا نص يزيل
     *  الخاصية، فيظهر «لم يُلتقط صوت واضح».
     *  عند ✓ يصل البلاغ `(true, 'ended')`: أغلق الميكروفون وابدأ التحويل. */
    stage?: 'silent' | 'heard' | 'working' | 'saved';
    /** 52 (2027-01-02, the owner's eye): the logo's own `listen` level —
     *  the row's wave is `<MicroLogo motion="listen">` itself (micro-r6).
     *  0..1, a number or a per-frame function read by the logo's player
     *  (no React re-render); under motion.brand.logo.listen.floor (0.06)
     *  it reads as silence. The host owns the microphone — the library
     *  opens none (VOICE §7). */
    level?: number | ((elapsedMs: number) => number);
    /** Decision 74(هـ) + VOICE §7: reports the recording's visual state
     *  and the three reports — `true` the moment the cluster takes the
     *  field's place (arming or live; the host hides its placeholder and
     *  the suggestions), then the reason at each transition: `started`
     *  at the capture, `ended` at ✓ and the minute, `cancelled` at
     *  «ألغِ» and a host stop. An idle mount reports false harmlessly.
     *  The `ended` report may carry a `note` (`silence` — nothing was
     *  heard; `minute` — the minute stopped it): the BAR paints it under
     *  itself, the INLINE leaves it to the host's line. A `true` report
     *  clears it. */
    onRecordingChange?: (recording: boolean, reason?: VoiceInputReportReason, note?: VoiceInputNote) => void;
    /** React 19 ref-as-prop on the root. */
    ref?: Ref<HTMLDivElement>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
    /** Arbitrary data attributes ride the root (the gates' data-ds-check). */
    [key: `data-${string}`]: string | number | boolean | undefined;
}
