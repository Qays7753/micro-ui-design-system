/**
 * AskPanel — the Ask Micro panel (BATCH2-SPECS §7.1).
 *
 * - Sheet 92% (the phone): surface background (ق1). The header: the
 *   handle (Sheet's own) + a row of AskContextChip at the start and
 *   the close IconButton at the end.
 * - presentation="screen" (K2.1/K2.2, 0.20.0 + MICRO-R6): the full-screen
 *   depth — the header carries NO logo (the thinking symbol lives in
 *   the conversation itself, §2.4). The landing at the empty
 *   conversation's center is the MicroLogo itself (MICRO-R6 §4): it
 *   travels from the bar mark (`start`) on a short-press open, arms and
 *   listens on the long-press entry, and rests in place afterwards.
 * - The conversation scrolls (overscroll contained): the app's message
 *   nodes as children, section-spaced between question and answer.
 * - The writing area at the panel's bottom: the hairline top border in
 *   surface-edge, the composed field (no visible label, named «اسأل
 *   Micro», 1–4 lines, enterkeyhint=send — ق2; composed directly like
 *   TimePicker's field because TextArea's enterkeyhint is FIXED
 *   «enter» per §1.2-8) with the mic (VoiceInput) at the end while the
 *   field is EMPTY, the send IconButton when it has text. The send is
 *   the ONLY send (no auto-send, no suggestions on the first open —
 *   ق4).
 * - Offline: the InlineBanner atop the conversation and the send
 *   disabled.
 * - Screen reader: the dialog «Ask Micro»; the focus lands in the
 *   field on the first open.
 */
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { getMoneyTexts, t } from '../../i18n/ar';
import { formatMoney } from '../../lib/format-money';
import { IsolatedText } from '../../lib/isolate';
import { ignoreOwnClick, releaseOwnClickGuards } from '../../lib/ignore-own-click';
import { normalizeAmount } from '../../lib/normalize-amount';
import { AdviceIcon, CalendarIcon, ChartIcon, ClockIcon, CloseIcon, DebtIcon, ExpandIcon, ForwardIcon, FundCashIcon, HistoryIcon, InfoIcon, KeyboardIcon, MicIcon, NoteIcon, OrderIcon, SendIcon, StopIcon, TasksIcon } from '../../icons';
import { motionReduced } from '../../motion/motion-level';
import { useVisualViewport } from '../../lib/use-visual-viewport';
import { getToken, tokens } from '../../tokens/tokens';
import { AmountKeypad } from '../AmountKeypad/index';
import type { KeypadKey } from '../AmountKeypad/index';
import { AskContextChip } from '../AskContextChip/index';
import { IconButton } from '../IconButton/index';
import { InlineBanner } from '../InlineBanner/index';
import { Sheet } from '../Sheet/index';
import { VoiceInput } from '../VoiceInput/index';
import type { VoiceInputNote, VoiceInputReportReason } from '../VoiceInput/index';
import { MicroLogo } from '../MicroLogo/index';
import type { MicroLogoSymbolMotion } from '../../lib/micro-logo';
// MICRO-R6/القرار 93: the landing logo is the MicroLogo itself (the
// AskThinking rotation retired with it); the panel stays shape-only —
// the app owns the conversation's think/answer/wait/saved marks.
import type { AskPanelProps } from './AskPanel.types';
import './AskPanel.css';

/** MICRO-R8: الكلمة التي كتبها المستخدم، داخل السؤال المقترح. */
function marked(text: string, match?: string) {
  const at = match ? text.indexOf(match) : -1;
  if (!match || at < 0) return text;
  return (
    <>
      {text.slice(0, at)}
      <mark className="mds-ask-suggestion-match">{match}</mark>
      {text.slice(at + match.length)}
    </>
  );
}

export function AskPanel({
  label,
  caption,
  value,
  state = 'idle',
  busy = false,
  empty = false,
  welcome,
  suggestions,
  suggestionsLayout = 'row',
  onAllSuggestions,
  notice,
  match,
  placeholder,
  inputMode = 'text',
  onModeChange,
  recording,
  capture,
  transcript,
  landingFrom,
  landingRef,
  voiceLevel,
  onRecordingChange,
  supported = true,
  permissionDenied = false,
  voiceNotice,
  voice,
  onSuggestion,
  onHistory,
  onStop,
  children,
  onChange,
  onSend,
  onDismiss,
  onClosed,
  className,
  id,
  style,
  ref,
  ...rest
}: AskPanelProps) {
  /* البند 312: حماية النقرة الذاتية تُمسح عند التفكيك فلا يعيش مؤقّتها
   * أطول من المكوّن (خطأ غير معالَج بعد تفكيك jsdom في الاختبارات). */
  useEffect(() => () => releaseOwnClickGuards(), []);
  const [text, setText] = useState(value ?? '');
  /* §4.2 (decision 84): the amount mode's OWN raw entry (western digits
   * + '.', normalizeAmount's discipline) — the amount is written in the
   * composer's own box, the ds AmountKeypad under it applies the keys,
   * and the display is the one money shape (formatMoney: three decimals
   * and grouping ALWAYS — 79ز). Zero is never sent. */
  const [amount, setAmount] = useState('');
  /* Pre-0.20.0 item 2 (the owner's order): the pad is OURS, not the
   * phone's — it opens BY ITSELF the moment the amount question puts the
   * composer in the amount mode, in the SAME render (no closed frame),
   * and leaving the mode resets it. The field's touch still re-opens it
   * when closed (the toggle below) and the keyboard's focus opens it too
   * (the pointer flag tells the two apart so a tap never re-opens what
   * its own toggle just closed). */
  const amountMode = inputMode === 'amount';
  const [keypadOpen, setKeypadOpen] = useState(amountMode);
  const [wasAmountMode, setWasAmountMode] = useState(amountMode);
  if (amountMode !== wasAmountMode) {
    setWasAmountMode(amountMode);
    setKeypadOpen(amountMode);
  }
  const keypadPointer = useRef(false);
  /* MICRO-R6 §3/§4 — the landing logo's motion: `start` on a
   * short-press open (it travels from the bar mark via `from`), `arm`
   * on the long-press entry, `listen` only once the capture truly
   * begins (never before — §3), and after any recording the baseline
   * rests (`none`): `start` never replays. The flag is STATE latched
   * through the compare-and-adjust pattern (wasAmountMode's own, two
   * blocks above): a rising `recording` latches it in the same render
   * pass, so the very render that lowers `recording` already reads it
   * — no render-time ref traffic (react-hooks v7 forbids the old
   * read-a-ref-in-render), and no setState-in-effect (its v7 rule
   * forbids that too). The first recording render still answers
   * `arm`/`listen` from the `recording` arm itself. */
  const [everRecorded, setEverRecorded] = useState(recording);
  const [wasRecording, setWasRecording] = useState(recording);
  if (wasRecording !== recording) {
    setWasRecording(recording);
    if (recording) setEverRecorded(true);
  }
  const landingMotion: MicroLogoSymbolMotion = recording
    ? capture
      ? 'listen'
      : 'arm'
    : everRecorded
      ? 'none'
      : 'start';
  /* 162 (ف38 — الحافة الظاهرة): الإطلالة مضمونة بالقياس لا بالاسم
   * — نفس آلة FilterChips (79/القسم 3): لو الرقاقة العابرة عند حافة
   * الفيض تُظهر أقل من scroll-peek-min تُزحزح scrollLeft بقدرها
   * (دلتا لا مطلق) — خط 200% يجعل الرقاقة الثانية 23 من 24 (كشفه
   * فحص 13.38 محركًا). يُعاد الضمان عند كل تغيير اقتراحات ومقاس. */
  const suggestionsRow = useRef<HTMLDivElement>(null);
  const guaranteePeek = () => {
    const row = suggestionsRow.current;
    if (row?.classList.contains('mds-ask-panel-suggestions--list')) return;
    if (!row || row.scrollWidth <= row.clientWidth + 1) return;
    const peek = tokens.layout['scroll-peek-min'];
    const gap = tokens.layout['chip-gap'];
    const r = row.getBoundingClientRect();
    const rtl = getComputedStyle(row).direction === 'rtl';
    const rects = [...row.querySelectorAll<HTMLElement>(':scope > .mds-ask-suggestion')]
      .map((c) => c.getBoundingClientRect());
    const cross = rects.filter((ri) => (rtl ? ri.left < r.left - 1 && ri.right > r.left
                                           : ri.right > r.right + 1 && ri.left < r.right))[0];
    /* نفس دلتا FilterChips (79/القسم 3): الحافة المحققة تُترك
     * (visible ≥ peek) — وإلا يُزحزح الموضع الحالي بفارق صغير،
     * وبلا رقاقة عابرة تُزحزح آخر الداخل بالقدر نفسه. */
    if (cross) {
      const visible = rtl ? cross.right - r.left : r.right - cross.left;
      if (visible >= peek - 0.5) return;
      const nudge = Math.ceil(peek - visible);
      const apply = () => { row.scrollLeft = row.scrollLeft + (rtl ? -nudge : nudge); };
      apply();
      /* snap proximity قد يلتقط الكتابة الأولى إلى نقطة قائمة
       * (0) — إعادة كتابة داخل إطارين تنجو من الالتقاط على
       * المحركين (قيس على كروميوم: كتابة -1 رُفضت عند نقطة 0
       * ونُفذت بعد إطار). */
      requestAnimationFrame(() => requestAnimationFrame(apply));
    } else {
      const inside = rects.filter((ri) => (rtl ? ri.left >= r.left && ri.right <= r.right
                                               : ri.left >= r.left && ri.right <= r.right));
      const last = inside[inside.length - 1];
      const s = last ? (rtl ? last.left - r.left : r.right - last.right) : 0;
      const nudge = Math.ceil(Math.min(peek + s, peek + gap));
      row.scrollLeft = row.scrollLeft + (rtl ? -nudge : nudge);
    }
  };

  useLayoutEffect(guaranteePeek, [suggestions, suggestionsLayout]);
  useEffect(() => {
    /* 162: نفس مراقبة FilterChips — الصندوق وحده لا يتغير حين يكبر
     * الخط (رقاقاته تتغير)، فالرقاقات نفسها تُراقَب، وخط 200% عبر
     * مرآة المحاكاة يعيد الضمان بعد كل تغيير مقاس. */
    const row = suggestionsRow.current;
    if (!row || typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(() => requestAnimationFrame(guaranteePeek));
    ro.observe(row);
    for (const chip of row.querySelectorAll(':scope > .mds-ask-suggestion')) {
      ro.observe(chip);
    }
    const fonts = (document as Document & { fonts?: { ready: Promise<unknown> } }).fonts;
    if (fonts) void fonts.ready.then(() => guaranteePeek());
    return () => ro.disconnect();
  }, []);

  const lastProp = useRef(value ?? '');
  const field = useRef<HTMLTextAreaElement>(null);
  /* Decision 74(هـ): the inline voice recording's flag — while the mic
   *  records, the VoiceInput cluster (the §3.2 row: «ألغِ», the wave +
   *  «يسجّل» + the clock, then ✓) takes the FIELD's own place in the box
   *  and the textarea (with its placeholder) steps out of the row. The
   *  HOST's `recording` prop stays the no-press REQUEST alone — the two
   *  never feed each other (a session the mic button started must not
   *  look like a second request). */
  const [voiceLive, setVoiceLive] = useState(false);
  /* Decision 74(ب): the send moment's ONE pass. The conversation
   * container's ref + the last question the pass already carried — a
   * pass fires when a NEW question node arrives (the host's send or a
   * resumed conversation) and NEVER on anything else: the stream's
   * growth, the suggestions' arrival, the actions row — none of them
   * scrolls, so the answer grows DOWNWARD in the place reserved under
   * the seated question (no scroll at all during the stream). */
  const conversationRef = useRef<HTMLDivElement>(null);
  const seatedQuestion = useRef<HTMLElement | null>(null);
  /* Decision 74(ب) — the reserved place: while the panel is busy (the
   * answer is pending/streaming) the conversation carries a spacer
   * under the turns the size of its own reading area, so the last
   * question can truly SIT at the top of the conversation area with
   * the whole area below as the answer's reserved place. When busy
   * ends the spacer leaves: the browser closes the scroll range by
   * the spacer's size (the honest clamp — the reader's answer text
   * stays on screen; only the seat above it may slide toward the
   * K2.3 bottom glue the completed conversation returns to). */
  /* Decision 74(ج) — the keyboard: the writing box follows the
   * keyboard's edge through the visual viewport (the layout viewport
   * extends beneath the board; ActionBar's own 27.4 channel), and a
   * reader who was at the bottom keeps the last message visible above
   * the box when the board opens. Tapping the conversation's inert
   * text never closes the board (the press's focus shift is
   * prevented); a deliberate DOWNWARD swipe (the gesture token's own
   * overdrag bar) closes it — the field blurs. The real-board timing
   * on a physical device stays the owner's eye check. */
  const viewport = useVisualViewport();
  const keyboardInset = viewport.keyboardHeight > 0 ? viewport.keyboardHeight : 0;
  const atBottom = useRef(true);
  const swipeDown = useRef<{ y: number; active: boolean }>({ y: 0, active: false });
  /* القرار 75(ز5) — the floating writing zone's measured size: the
   * conversation's resting bottom rides it (padding-block-end), and the
   * short fade's own bottom edge tracks the writing AREA's top — so a
   * resting last message sits fully visible above the zone and only
   * PASSING content scrolls under it and fades. The keyboard inset
   * joins the measure: when the box rides the board's edge (74ج), the
   * resting bottom rises with it. jsdom carries no ResizeObserver —
   * the layout-effect apply() alone keeps the unit bench honest
   * (offsetHeight 0 there, a padding the assertions never read). */
  const writingRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const w = writingRef.current;
    const panel = (conversationRef.current?.closest('.mds-ask-panel') as HTMLElement | null) ?? null;
    if (!w || !panel) return undefined;
    const apply = () => {
      /* The PANEL root carries the measure so BOTH readers inherit it:
       * the conversation's resting bottom (padding-block-end) AND the
       * fade's own bottom edge (a sibling of the conversation). */
      panel.style.setProperty('--mds-ask-writing-size', `${w.offsetHeight + keyboardInset}px`);
    };
    apply();
    if (typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(apply);
    ro.observe(w);
    return () => ro.disconnect();
  }, [keyboardInset]);

  // K2.1 (A13): the screen depth is the panel's ONLY presentation.
  /* 79د (ف22) + §2.1 (0.20.0): the header's symbol is GONE — the ONE
   * remaining symbol is the landing's centered 64 (§2.2). The reduced
   * channels still gate the panel's own passes (the seat scroll, the
   * jump) — read from the conversation's own node once per mount. */
  // Reduced motion honors BOTH channels (§3.6 — degrade on either
  // signal): motionReduced() reads the OS query + the ROOT attribute at
  // render; the FORCED channel can also reach this panel from any
  // ancestor (the sim's MotionProvider plants it on its root, a lab
  // stage on its wrapper) — read once per mount from inside the effect,
  // where refs are legal (never during render).
  const [ancestorReduced, setAncestorReduced] = useState(false);
  useEffect(() => {
    setAncestorReduced(!!conversationRef.current?.closest("[data-ds-motion-reduced='true']"));
  }, []);
  const reduced = motionReduced() || ancestorReduced;

  /* §2.3 (التمرير): the jump-to-latest arrow — «المستخدم بعيد عن الآخر
   * بأكثر من 160: زر سهم 40 فوق المربع. لا نعيده بالقوة»: the flag
   * flips ONLY on the threshold crossing (React bails on the same
   * value, so the scroll never re-renders per pixel), and it refreshes
   * with the layout too (content growth moves the distance without a
   * scroll event — the same layout pass that refreshes atBottom). */
  const [farFromEnd, setFarFromEnd] = useState(false);
  const measureFarFromEnd = () => {
    const conv = conversationRef.current;
    if (!conv) return;
    const dist = conv.scrollHeight - conv.scrollTop - conv.clientHeight;
    setFarFromEnd(dist > getToken('layout.ask-scroll-jump-after'));
  };
  const updateFarFromEnd = () => measureFarFromEnd();
  const jumpLatest = () => {
    const conv = conversationRef.current;
    if (!conv) return;
    const target = Math.max(0, conv.scrollHeight - conv.clientHeight);
    if (typeof conv.scrollTo === 'function') {
      conv.scrollTo({ top: target, behavior: reduced ? 'auto' : 'smooth' });
    } else {
      conv.scrollTop = target;
    }
  };

  // Semi-controlled (§5.3 «الأسئلة الجاهزة تُكتب في الحقل»): the app writes
  // a ready question by changing `value` — the field follows. Manual
  // typing never fights it: the prop only wins when the app actually
  // CHANGES it (an echoed onChange comes back as the last-seen prop).
  useEffect(() => {
    const v = value ?? '';
    if (v !== lastProp.current) {
      lastProp.current = v;
      setText(v);
    }
  }, [value]);

  /* §3.1 «النمو»: the box GROWS with the text — one line at a time to
   * quality.ask-input-max-lines (4), then the field scrolls internally
   * and the button stays at the bottom (the model's own gr(): height
   * reset then scrollHeight). The CSS max-block-size (3 extra lines over
   * the 48 touch floor = 126) is the cap that turns the growth into the
   * internal scroll; jsdom's scrollHeight 0 only writes '0px' (the
   * touch floor still owns the box there — TextArea's own pattern). */
  useLayoutEffect(() => {
    const el = field.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight}px`;
    /* amountMode/voiceLive remount or hide the field — the growth
     * re-runs when it returns (a kept multi-line draft must not fall
     * back to one line). */
  }, [text, amountMode, voiceLive]);

  // The first open: the focus lands in the field (§7.1 item 4) — EXCEPT
  // when the panel opens RECORDING (Decision 86: the field is hidden and
  // its focus would open the keyboard by itself, VOICE §6; the cluster's
  // own «ألغِ» takes the focus through VoiceInput).
  useEffect(() => {
    if (recording) return;
    field.current?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const set = (v: string) => {
    lastProp.current = v;
    setText(v);
    onChange?.(v);
  };

  /* Decision 86 §6/§7: the box's VoiceInput reports ride the panel up —
   * the visual flag keeps the box's own data-ask-recording, and on
   * `ended` (✓ or the minute) the focus moves to the SEND button, never
   * the field (the field's focus opens the keyboard by itself). */
  const sendRef = useRef<HTMLButtonElement | null>(null);
  /* R5/2 (MICRO-ASK-VOICE-1.0 §4 cases 10–14): the box's VoiceInput is
     inline and paints NO note of its own — the permission, unsupported,
     silence and minute lines live in the ONE semantic line above the box
     (the same seat as the hint and «اضغط الميكروفون للتسجيل»), and the
     box stays whole for writing. The note rides the `ended` report; a
     new session (`true`) clears it. */
  const [voiceNote, setVoiceNote] = useState<VoiceInputNote | undefined>(undefined);
  const handleRecordingChange = (on: boolean, reason?: VoiceInputReportReason, note?: VoiceInputNote) => {
    setVoiceLive(on);
    if (on) setVoiceNote(undefined);
    else if (reason === 'ended' || reason === 'cancelled') setVoiceNote(note);
    onRecordingChange?.(on, reason, note);
    if (!on && reason === 'ended') {
      requestAnimationFrame(() => (note === 'saved' ? writingRef.current?.querySelector<HTMLElement>('.mds-ask-panel-saved button') : sendRef.current)?.focus());
    }
  };
  /* ASK-2-3: تسجيل لم يصبح نصاً. يبقى فوق المربع حتى يُحوَّل أو يُحذف. */
  const kept = voice && (voice.state === 'failed' || voice.state === 'offline' || voice.state === 'saved') ? voice : undefined;
  const voiceStage = kept ? 'saved' : (voice?.state as 'silent' | 'heard' | 'working' | undefined);
  const keptBanner = kept ? (
    <InlineBanner
      placement="inline"
      className="mds-ask-panel-saved"
      tone={kept.state === 'failed' ? 'problem' : 'neutral'}
      leading={kept.state === 'failed' ? undefined : <MicIcon size={20} />}
      label={
        kept.state === 'failed' ? t('voice.convertFailed')
        : t(kept.state === 'offline' ? 'voice.savedOffline' : 'voice.savedLine', { time: kept.time ?? '' })
      }
      actions={
        kept.state === 'offline'
          ? undefined
          : [
              { label: t(kept.state === 'failed' ? 'ask.retry' : 'voice.convert'), onPress: () => { ignoreOwnClick(); kept.onRetry?.(); } },
              { label: t('voice.remove'), onPress: () => { ignoreOwnClick(); kept.onRemove?.(); } },
            ]
      }
    />
  ) : null;
  /* ASK-2 (§4 البند 12): إخفاء صامت حين لا يكون الصوت جاهزاً — المتصفح
     بلا تعرف صوتي: لا ميكروفون (VoiceInput بلا زر)، ولا سطر يشرح ذلك،
     ولا تلميح للضغط المطول من المضيف؛ السطر الدلالي نفسه يغيب. */
  const voiceLine: { kind: 'permission' | 'silence' | 'minute' | 'hint' | 'press'; text: string } | null =
    !supported
      ? null
      : permissionDenied
        ? { kind: 'permission', text: t('voice.permission') }
        : voiceNote === 'silence'
          ? { kind: 'silence', text: t('voice.heardNothing') }
          : voiceNote === 'minute'
            ? { kind: 'minute', text: t('voice.endedAtMinute') }
            : voiceNotice === 'hint'
              ? { kind: 'hint', text: t('ask.voiceHint') }
              : voiceNotice === 'press'
                ? { kind: 'press', text: t('voice.pressToRecord') }
                : null;

  /* §4.2: the keypad's key lands in the RAW amount (normalizeAmount's
   * discipline — the fourth fraction digit refused, leading zeros
   * collapsed, Arabic digits and the comma normalized). */
  const applyKey = (key: KeypadKey) => {
    setAmount((prev) => {
      if (key === 'backspace') return prev.slice(0, -1);
      if (key === '.') return prev.includes('.') ? prev : prev === '' ? '0.' : `${prev}.`;
      return normalizeAmount(prev + key);
    });
  };

  /* §4.2: zero is NEVER sent («لا يُقبل صفر») — the send button itself
   * stays absent while the parsed amount is not > 0, and the handler
   * guards the same condition. The payload is the formatted money
   * display («7.000 د» — the three-part message). */
  const amountReady = amountMode && Number(amount) > 0;
  const sendAmount = () => {
    if (!amountReady || state === 'offline') return;
    const money = formatMoney(amount, { texts: getMoneyTexts() });
    onSend?.(money.display);
    setAmount('');
    setKeypadOpen(false);
  };

  /* §4.2: the amount display — the one money shape (79ز), the number
   * alone in the input (the unit rides its own text-secondary span at
   * the end). Empty shows the 0.000 placeholder. */
  const money = formatMoney(amount === '' ? null : amount, { texts: getMoneyTexts() });
  const amountShown = amount === '' ? '' : `${money.int}${money.frac}`;

  /* Decision 74(ب) — the send moment's single pass: when a NEW question
   * node enters the conversation, ONE scroll seats it at the TOP of the
   * conversation area (its border-box top flush with the container's
   * content top; the 24 turn margin rides above, out of view), so the
   * whole viewport below is the answer's reserved place. The measured
   * top subtracts the ح37 entrance's `translate` (the layout position,
   * not the animated one) so the seat survives the entrance; reduce
   * motion lands the pass at once. The pass runs for the question's
   * arrival ALONE — nothing scrolls while the answer streams (the
   * last-question ref stays put), which is the frozen-scroll contract. */
  useLayoutEffect(() => {
    const conv = conversationRef.current;
    if (!conv) return;
    const questions = conv.querySelectorAll<HTMLElement>('.mds-ask-user-message');
    const q = questions.length > 0 ? questions[questions.length - 1] : null;
    if (!q || q === seatedQuestion.current) return;
    seatedQuestion.current = q;
    const seat =
      q.getBoundingClientRect().top - conv.getBoundingClientRect().top + conv.scrollTop - conv.clientTop;
    const animT = getComputedStyle(q).translate;
    const ty = animT && animT !== 'none' ? parseFloat(animT.split(/\s+/)[1] ?? animT.split(/\s+/)[0]) || 0 : 0;
    const target = Math.max(0, Math.min(seat - ty, conv.scrollHeight - conv.clientHeight));
    // jsdom (the unit bench) carries no Element.scrollTo — scrollTop's own
    // assignment is the same single pass there; every real engine rides
    // the smooth scrollTo.
    if (typeof conv.scrollTo === 'function') {
      conv.scrollTo({ top: target, behavior: reduced ? 'auto' : 'smooth' });
    } else {
      conv.scrollTop = target;
    }
  });

  /* (ج) — the board opening over the reading area: if the user was at
   * the bottom, pin the conversation's new bottom so the last message
   * stays visible above the following box. A LAYOUT effect placed
   * BEFORE the flag's own refresh: it must read the PRE-shrink flag
   * (the flag's updater below re-measures after this pin lands).
   * Engines that clamp the shrunken range at once find the pin a
   * no-op; engines that clamp lazily get it from us. */
  useLayoutEffect(() => {
    const conv = conversationRef.current;
    if (!conv || keyboardInset <= 0 || !atBottom.current) return;
    const target = Math.max(0, conv.scrollHeight - conv.clientHeight);
    if (conv.scrollTop >= target - 1) return;
    if (typeof conv.scrollTo === 'function') {
      conv.scrollTo({ top: target, behavior: 'auto' });
    } else {
      conv.scrollTop = target;
    }
  }, [keyboardInset]);

  /* (ج) — the bottom-reader flag, refreshed on every layout pass AFTER
   * the pin above: at the board's open it still carries the PRE-shrink
   * reading while the pin consumes it. */
  useLayoutEffect(() => {
    const conv = conversationRef.current;
    if (!conv) return;
    atBottom.current = conv.scrollTop + conv.clientHeight >= conv.scrollHeight - 1;
    /* §2.3: content growth moves the distance without a scroll event —
     * the same layout pass refreshes the jump arrow's flag. */
    measureFarFromEnd();
  });

  /* (ج) — a tap on the conversation's INERT text never blurs the field
   * (the board stays); interactive children — suggestions, nav cards,
   * the copy row — keep their own focus path. tabindex="-1" containers
   * (the sheet panel's own programmatic-focus node) are NOT user
   * controls and never swallow the guard. The same press arms the
   * swipe tracker (touch alone). */
  const guardConversationPress = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') swipeDown.current = { y: e.clientY, active: true };
    const el = e.target as HTMLElement;
    if (
      el.closest(
        'button, a, input, textarea, select, [role="button"], [tabindex]:not([tabindex="-1"])',
      )
    ) {
      return;
    }
    e.preventDefault();
  };

  /* (ج) — a deliberate downward TOUCH swipe on the conversation closes
   * the board: the field blurs once the gesture crosses the overdrag
   * bar (the Sheet's own gesture token — one intent bar for the app);
   * pointer events carry it so every engine synthesizes it honestly. */
  const onConversationPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!swipeDown.current.active || e.pointerType !== 'touch') return;
    const dy = e.clientY - swipeDown.current.y;
    if (dy >= getToken('motion.gesture.overdrag-max')) {
      swipeDown.current.active = false;
      if (document.activeElement === field.current) field.current?.blur();
    }
  };
  const onConversationPointerUp = () => {
    swipeDown.current.active = false;
  };

  const send = () => {
    if (!text.trim() || state === 'offline') return;
    onSend?.(text);
    setText('');
    lastProp.current = '';
    onChange?.('');
  };

  return (
    <Sheet
      label={t('ask.title')}
      /* K2.1 presentation="screen": the full-screen depth (Decision
         47's target) — 100% of the window, flat crown, the TabBar
         hidden under it, no handle/drag (the honest close: X, system
         back). Sheet's size=full owns a «رجوع» header — not the ask
         anatomy — so the ask panel grows the SHEET by its own root
         modifier instead (mds-ask-panel--screen on .mds-sheet). */
      className={['mds-ask-panel-sheet--screen', className].filter(Boolean).join(' ')}
      /* #42 (DIAGNOSIS-PHONE, the repair round): the ask sheet's close is
         THIS panel's own chip-row IconButton — its spec's §7.1 letter
         («a row of AskContextChip at the start and the close IconButton at
         the end») — so the Sheet's corner close is silenced here: ONE
         closer, the drag/scrim/Escape paths untouched. */
      hideClose
      onDismiss={onDismiss}
      onClosed={onClosed}
      id={id}
      style={style}
      ref={ref}
      data-ds-check="ask-panel"
      {...rest}
    >
      <div className="mds-ask-panel">
        {/* §2.1 (0.20.0): the header's height is size.context-bar — the chip
            (its two-line caption mode included) at the start, history then
            close at the end, NO logo, NO title, NO line under it (the
            thinking symbol lives in the conversation itself, §2.4). */}
        <div className="mds-ask-panel-header">
          <div className="mds-ask-panel-header-lead">
            {/* §2.1 (decision 84's option): a non-empty caption rides the
                chip's TWO-LINE header — the app owns whether the header
                carries the second line at all. */}
            <AskContextChip label={label} caption={caption} />
          </div>
          <div className="mds-ask-panel-header-trail">
            {onHistory ? (
              <IconButton label={t('ask.historyTitle')} onPress={onHistory} className="mds-ask-panel-history">
                <HistoryIcon size={20} />
              </IconButton>
            ) : null}
            <IconButton label={t('ask.close')} onPress={onDismiss} className="mds-ask-panel-close">
              <CloseIcon size={20} />
            </IconButton>
          </div>
        </div>
        <div
          ref={conversationRef}
          onPointerDown={guardConversationPress}
          onPointerMove={onConversationPointerMove}
          onPointerUp={onConversationPointerUp}
          onPointerCancel={onConversationPointerUp}
          onScroll={updateFarFromEnd}
          className={[
            'mds-ask-panel-conversation',
            /* R4-9 (العين الجديدة): the empty conversation distributes its
             * welcome — never a bottom-glued first impression. */
            empty ? 'mds-ask-panel-conversation--empty' : '',
            empty && notice ? 'mds-ask-panel-conversation--noticed' : '',
          ]
            .filter(Boolean)
            .join(' ')}
        >
          {state === 'offline' ? (
            <InlineBanner tone="offline" label={t('ask.offline')} />
          ) : null}
          {/* §2.2 (0.20.0) + MICRO-R6 §4 — البداية: the landing at the
           * conversation's center, slightly raised — the MicroLogo 64
           * (size.ask-landing-symbol, decorative; it travels from the
           * bar mark at the open, then rests forever) then
           * the app's words in title-screen (one line on 360). The --empty
           * auto margins hold the cluster in the middle; the first message
           * returns the K2.3 bottom glue. */}
          {empty && welcome !== undefined ? (
            <div className="mds-ask-panel-welcome" data-ds-exempt="">
              {/* MICRO-R6 §4 — the landing, a single copy at the empty
               * conversation's center: it travels from the bar mark
               * (`start`) on a short-press open, and on the long-press
               * entry arms (`arm`) and listens (`listen`) once the
               * capture truly begins — never listen before it (§3).
               * `from` is consumed by the first motion alone; every
               * later change continues in place. After any recording
               * the baseline rests (`none`) — `start` never replays.
               * The mark never holds a touch (r6 §5). */}
              <span className="mds-ask-panel-welcome-mark" aria-hidden="true">
                <MicroLogo
                  ref={landingRef}
                  size={getToken('size.ask-landing-symbol')}
                  from={landingFrom}
                  motion={landingMotion}
                  level={voiceLevel}
                />
              </span>
              <div className="mds-ask-panel-welcome-text mds-type-title-screen">{welcome}</div>
            </div>
          ) : null}
          {children}
          {/* Decision 74(ب) — the reserved place under the turns while
              the answer is pending/streaming: a spacer the size of the
              reading area itself, so the seated question owns the top
              and the answer streams into a WHOLE area below it. */}
          {busy ? <div className="mds-ask-panel-reserve" aria-hidden="true" /> : null}
        </div>
        {/* K2.5 (A6, Decision 17) + 75(ز5): the FLOATING writing zone —
            surface floor, surface-edge hairline, radius.xl,
            elevation.float over the conversation (it passes under with a
            short fade), ONE row: the field grows to
            quality.ask-input-max-lines inside, and the trailing button
            flips empty→mic (VoiceInput), text→send (terracotta fill),
            busy→stop. Send by press alone; Enter a newline. */}
        <div
          ref={writingRef}
          className="mds-ask-panel-writing"
          style={keyboardInset > 0 ? { marginBlockEnd: `${keyboardInset}px` } : undefined}
        >
          {/* DECISIONS.md treatment 2: the suggestions HIDE while a
              recording runs. */}
          {/* ASK-2 (البند 9): أهم شيء اليوم، فوق الأمثلة. */}
          {notice && !voiceLive && !kept && text === '' ? (
            <button
              type="button"
              className={`mds-ask-panel-notice mds-ask-panel-notice--${notice.tone ?? 'neutral'}`}
              onClick={notice.onPress}
            >
              {notice.tone === 'waiting' ? <ClockIcon size={20} /> : <InfoIcon size={20} />}
              <span className="mds-ask-panel-notice-label mds-type-body-strong"><IsolatedText text={notice.label} /></span>
              <ForwardIcon size={16} />
            </button>
          ) : null}
          {suggestions && suggestions.length && !voiceLive ? (
            /* 79د (MICRO-POLISH-R2 §6): صف واحد يتحرك أفقياً فوق كبسولة
               الكتابة بـ space.12، بلا شريط تمرير (ف1)، مع قطعة ظاهرة
               ≥ layout.scroll-peek-min من آخر رقاقة. كل اقتراح رقاقة
               40 (size.chip): خلفية surface-well، بلا إطار، وradius.full،
               وأيقونة 16 بلون text-secondary، ونص type.label بلون
               text-primary — لا تراكوتا (ف11). حتى 6 (§6). */
            <div
              className={['mds-ask-panel-suggestions', suggestionsLayout === 'list' ? 'mds-ask-panel-suggestions--list' : ''].filter(Boolean).join(' ')}
              role="group"
              aria-label={t('ask.suggestions')}
              ref={suggestionsRow}
            >
              {suggestions.slice(0, 6).map((s) => {
                const text = typeof s === 'string' ? s : s.text;
                const icon =
                  typeof s === 'object' && s.icon === 'calendar' ? (
                    <CalendarIcon size={16} />
                  ) : typeof s === 'object' && s.icon === 'chart' ? (
                    <ChartIcon size={16} />
                  ) : typeof s === 'object' && s.icon === 'debt' ? (
                    <DebtIcon size={16} />
                  ) : typeof s === 'object' && s.icon === 'fund-cash' ? (
                    <FundCashIcon size={16} />
                  ) : typeof s === 'object' && s.icon === 'note' ? (
                    <NoteIcon size={16} />
                  ) : typeof s === 'object' && s.icon === 'advice' ? (
                    <AdviceIcon size={16} />
                  ) : typeof s === 'object' && s.icon === 'product' ? (
                    <OrderIcon size={16} />
                  ) : typeof s === 'object' && s.icon === 'tasks' ? (
                    <TasksIcon size={16} />
                  ) : null;
                return (
                  <button
                    key={text}
                    type="button"
                    className="mds-ask-suggestion"
                    onClick={() => onSuggestion?.(text)}
                  >
                    {icon ? <span className="mds-ask-suggestion-icon" aria-hidden="true">{icon}</span> : null}
                    <span className="mds-ask-suggestion-label">
                      {suggestionsLayout === 'list' ? marked(text, match) : text}
                      {typeof s === 'object' && s.line && suggestionsLayout === 'list' ? (
                        <span className="mds-ask-suggestion-line mds-type-caption">{s.line}</span>
                      ) : null}
                    </span>
                  </button>
                );
              })}
              {suggestionsLayout === 'list' && onAllSuggestions ? (
                <button type="button" className="mds-ask-suggestion mds-ask-suggestion--all" onClick={onAllSuggestions}>
                  <span className="mds-ask-suggestion-label">{t('ask.allQuestions')}</span>
                </button>
              ) : null}
            </div>
          ) : null}
          {/* Decision 86 §4-9/§5 + R5/2: ONE semantic line ABOVE the box —
              the permission (case 10) and unsupported (case 11) lines
              first, then the silence (13/14) and minute (15) notes, then
              the once-in-a-lifetime hint (the host owns the flag; the
              library paints while true) or case 9's «اضغط الميكروفون…».
              Nothing of these renders inside the box. */}
          {keptBanner}
          {voiceLine && !kept ? (
            <p className="mds-ask-panel-voice-notice mds-type-caption" data-voice-notice={voiceLine.kind}>
              {voiceLine.text}
            </p>
          ) : null}
          <div className="mds-ask-panel-box" data-ask-recording={voiceLive || undefined}>
            {amountMode ? (
              /* §4.2 (decision 84): the amount is written in the composer's
               * own box — the number in type.number-lg, the unit at the end
               * in text-secondary, the ds AmountKeypad under the box
               * (pre-0.20.0 item 2: OUR pad, not the phone's — it opens
               * WITH the amount question itself; the field's touch re-opens
               * it when closed, and the keyboard focus opens it too). While
               * the amount is empty the mic STAYS with the keyboard beside
               * it (treatment 1): the voice fills the amount FOR REVIEW and
               * never sends; the keyboard press returns to normal writing
               * through onModeChange. Zero is never sent — the send button
               * appears only when the parsed amount is > 0. */
              <>
                <div className="mds-ask-panel-amount">
                  <input
                    className="mds-ask-panel-amount-input mds-number-lg"
                    inputMode="none"
                    readOnly
                    aria-label={t('ask.amountEntry')}
                    placeholder={t('ask.amountPlaceholder')}
                    value={amountShown}
                    /* Pre-0.20.0 item 2: the touch toggles the pad (opens it
                     * when closed); the pointer flag keeps the focus that
                     * follows the tap from re-opening what the tap closed —
                     * the keyboard's focus (no pointer) still opens it. */
                    onPointerDown={() => {
                      keypadPointer.current = true;
                      setKeypadOpen((open) => !open);
                    }}
                    onFocus={() => {
                      if (!keypadPointer.current) setKeypadOpen(true);
                    }}
                    onClick={() => {
                      keypadPointer.current = false;
                    }}
                    onBlur={() => {
                      keypadPointer.current = false;
                    }}
                  />
                  <span className="mds-ask-panel-amount-unit">{getMoneyTexts().unit}</span>
                </div>
                <div className="mds-ask-panel-actions">
                  {/* ONE VoiceInput across the mic-idle/arming/live states —
                     the branch conditions never swap it out from under a
                     live session (the same slot, the same type, the same
                     props: React keeps the instance). */}
                  {voiceLive || recording || voiceStage === 'working' ? (
                    <VoiceInput
                      presentation="inline"
                      value=""
                      recording={recording}
                      capture={capture}
                      transcript={transcript}
                      stage={voiceStage}
                      supported={supported}
                      permissionDenied={permissionDenied}
                      onChange={(v) => setAmount(normalizeAmount(v))}
                      onRecordingChange={handleRecordingChange}
                      disabled={state === 'offline' || kept !== undefined}
                    />
                  ) : amountReady ? (
                    <IconButton
                      ref={sendRef}
                      label={t('ask.send')}
                      onPress={sendAmount}
                      disabled={state === 'offline'}
                      className="mds-ask-panel-send"
                    >
                      <SendIcon size={24} />
                    </IconButton>
                  ) : (
                    <>
                      <VoiceInput
                        presentation="inline"
                        value=""
                        transcript={transcript}
                      stage={voiceStage}
                        supported={supported}
                        permissionDenied={permissionDenied}
                        onChange={(v) => setAmount(normalizeAmount(v))}
                        onRecordingChange={handleRecordingChange}
                        disabled={state === 'offline' || kept !== undefined}
                      />
                      <IconButton
                        label={t('ask.backToWriting')}
                        onPress={() => onModeChange?.('text')}
                        disabled={state === 'offline'}
                        className="mds-ask-panel-keyboard"
                      >
                        <KeyboardIcon size={24} />
                      </IconButton>
                    </>
                  )}
                </div>
              </>
            ) : (
              <>
                <textarea
                  ref={field}
                  /* §3.1 (0.20.0): ONE border — the BOX's own. The field no
                   * longer borrows the forms' text-field class (the «frame
                   * in a frame» root: the forms class painted its own
                   * border and 56 floor INSIDE the composer) — the field
                   * carries its OWN anatomy in AskPanel.css, nothing
                   * counter-ruled. */
                  className="mds-ask-panel-field mds-type-body"
                  aria-label={t('ask.askMicro')}
                  placeholder={placeholder ?? t('ask.fieldPlaceholder')}
                  value={text}
                  enterKeyHint="send"
                  rows={1}
                  onChange={(e) => set(e.target.value)}
                />
                <div className="mds-ask-panel-actions">
                  {/* The session's owner is ONE VoiceInput in ONE slot: the
                   * cluster shows while a session runs (its own press or
                   * the host's no-press request — VOICE case 4 keeps the
                   * recording alive while Micro answers, and ✓ returns the
                   * stop button after), the mic while the field is empty,
                   * and the send alone once it has words. */}
                  {voiceLive || recording || voiceStage === 'working' ? (
                    <VoiceInput
                      presentation="inline"
                      value={text}
                      onChange={set}
                      disabled={state === 'offline' || kept !== undefined}
                      recording={recording}
                      capture={capture}
                      transcript={transcript}
                      stage={voiceStage}
                      supported={supported}
                      permissionDenied={permissionDenied}
                      onRecordingChange={handleRecordingChange}
                    />
                  ) : busy && onStop ? (
                    <IconButton
                      label={t('ask.stopAnswer')}
                      onPress={onStop}
                      className="mds-ask-panel-stop"
                    >
                      <StopIcon size={24} />
                    </IconButton>
                  ) : text.trim() === '' ? (
                    <VoiceInput
                      presentation="inline"
                      value={text}
                      onChange={set}
                      disabled={state === 'offline' || kept !== undefined}
                      recording={recording}
                      capture={capture}
                      transcript={transcript}
                      stage={voiceStage}
                      supported={supported}
                      permissionDenied={permissionDenied}
                      onRecordingChange={handleRecordingChange}
                    />
                  ) : (
                    <IconButton
                      ref={sendRef}
                      label={t('ask.send')}
                      onPress={send}
                      disabled={state === 'offline'}
                      className="mds-ask-panel-send"
                    >
                      <SendIcon size={24} />
                    </IconButton>
                  )}
                </div>
              </>
            )}
          </div>
          {amountMode && keypadOpen ? (
            /* §4.2: the decimal keypad under the box — the field's own
             * press opens it (never by itself); the keys land in the raw
             * amount and the pad reads it back for its impossible keys. */
            <AmountKeypad
              value={amount}
              onChange={applyKey}
              disabled={state === 'offline'}
              className="mds-ask-panel-keypad"
            />
          ) : null}
        </div>
        {/* القرار 75(ز5) — the SHORT fade: the conversation's passing
            content fades out under the floating zone — surface color
            going transparent over space-16, riding the zone's own top
            edge (the measured --mds-ask-writing-size below it). Inert. */}
        <div className="mds-ask-panel-fade" aria-hidden="true" />
        {/* §2.3 (التمرير): the jump-to-latest arrow — only while the
            reader sits farther than ask-scroll-jump-after from the
            latest; ONE press scrolls back, nothing else ever forces
            the scroll. 40 circle in the 48 touch pattern (ك13). */}
        {farFromEnd ? (
          <IconButton label={t('ask.jumpLatest')} onPress={jumpLatest} className="mds-ask-panel-jump">
            <ExpandIcon size={20} />
          </IconButton>
        ) : null}
      </div>
    </Sheet>
  );
}
