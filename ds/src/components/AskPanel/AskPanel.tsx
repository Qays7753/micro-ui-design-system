/**
 * AskPanel — the Ask Micro panel (BATCH2-SPECS §7.1).
 *
 * - Sheet 92% (the phone): surface background (ق1). The header: the
 *   handle (Sheet's own) + a row of AskContextChip at the start and
 *   the close IconButton at the end.
 * - presentation="screen" (K2.1/K2.2): the full-screen depth — the
 *   header's FIRST item is the Micro symbol (AskSymbolIcon at
 *   size.ask-symbol, a solid decorative body — aria-hidden, the panel
 *   keeps the reader's name, K2.7) with the K2.2 motion table riding
 *   the wrapper's classes: a ONE-cycle welcome on the open
 *   (motion.brand.welcome, inside the 1000 symbol-moment budget), the
 *   busy quarter-turn steps REUSING AskThinking's own class/logic
 *   (motion.brand.think — one copy in the codebase), and reduced
 *   motion: no rotation at all, the busy opacity pulse
 *   (motion.skeleton.pulse).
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
import { t } from '../../i18n/ar';
import { AskSymbolIcon, CloseIcon, HistoryIcon, SendIcon, StopIcon } from '../../icons';
import { motionReduced } from '../../motion/motion-level';
import { useVisualViewport } from '../../lib/use-visual-viewport';
import { getToken } from '../../tokens/tokens';
import { AskContextChip } from '../AskContextChip/index';
import { IconButton } from '../IconButton/index';
import { InlineBanner } from '../InlineBanner/index';
import { Sheet } from '../Sheet/index';
import { VoiceInput } from '../VoiceInput/index';
// K2.2 (117): the busy rotation REUSES AskThinking's logic — one copy
// in the codebase, never a second. The folder index is the sanctioned
// door (ds-imports): it loads AskThinking's module and with it
// AskThinking.css, where BOTH halves of the think motion live — the
// quarter-turn steps (motion.brand.think) and the reduced-motion dim
// (motion.skeleton.pulse). The header's symbol carries the CLASS below.
import '../AskThinking/index';
import type { AskPanelProps } from './AskPanel.types';
import './AskPanel.css';

export function AskPanel({
  label,
  value,
  state = 'idle',
  busy = false,
  empty = false,
  welcome,
  suggestions,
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
  const [text, setText] = useState(value ?? '');
  const lastProp = useRef(value ?? '');
  const field = useRef<HTMLTextAreaElement>(null);
  /* Decision 74(هـ): the inline voice recording's flag — while the mic
   *  records, the VoiceInput cluster (the wave + «يسجّل» + the clock +
   *  the trailing stop) takes the FIELD's own place in the box and the
   *  textarea (with its placeholder) steps out of the row. */
  const [recording, setRecording] = useState(false);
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
  // The welcome: ONE cycle per OPEN (the element mounts with the panel;
  // a CSS animation never restarts on a re-render that never changes
  // it — «مرة لكل فتح، لا مع كل رسالة»). animationend retires the class;
  // the sheet never mounts one at all.
  const [welcomeDone, setWelcomeDone] = useState(false);
  // Reduced motion honors BOTH channels (§3.6 — degrade on either
  // signal): motionReduced() reads the OS query + the ROOT attribute at
  // render; the FORCED channel can also reach this panel from any
  // ancestor (the sim's MotionProvider plants it on its root, a lab
  // stage on its wrapper) — read once per mount from inside the effect,
  // where refs are legal (never during render).
  const symbolRef = useRef<HTMLSpanElement>(null);
  const [ancestorReduced, setAncestorReduced] = useState(false);
  useEffect(() => {
    setAncestorReduced(!!symbolRef.current?.closest("[data-ds-motion-reduced='true']"));
  }, []);
  const reduced = motionReduced() || ancestorReduced;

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

  // The first open: the focus lands in the field (§7.1 item 4).
  useEffect(() => {
    field.current?.focus();
  }, []);

  const set = (v: string) => {
    lastProp.current = v;
    setText(v);
    onChange?.(v);
  };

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
        <div className={['mds-ask-panel-header', busy ? 'mds-ask-panel-header--busy' : ''].filter(Boolean).join(' ')}>
          {/* K2.1's two zones: the LEAD cluster at the start (the symbol
              BESIDE the chip — never split by the row's spacing) and the
              TRAIL group at the end (history then close in the corner).
              space-between now spaces exactly the two zones, so the
              anatomy holds at every width, not only packed phone rows. */}
          <div className="mds-ask-panel-header-lead">
            <span
              ref={symbolRef}
                /* K2.1 (117): the lead's FIRST item (the rightmost in
                   RTL), beside — never after — the context chip. Solid
                   body at size.ask-symbol, decorative: aria-hidden, no
                   reader name (the panel's own title carries it, K2.7).
                   AskSymbolIcon is already aria-hidden itself; the
                   wrapper joins it so nothing leaks. */
                className={[
                  /* K2.2 — busy: AskThinking's OWN class, no second copy.
                     FIRST in the list — the probe tools read the class
                     string's start (ds-motion's exemption is keyed to
                     this class by name; its steps land only on quarter
                     multiples at every instant, so busy ending never
                     cuts a step mid-flight: the 4-fold symmetric body
                     rests looking exactly like 0 — «لا قفز»). The class
                     waits for the welcome to land: swapping mid-cycle
                     would jump the rotation. */
                  busy && (welcomeDone || reduced) ? 'mds-ask-thinking-symbol' : '',
                  'mds-ask-panel-symbol',
                  /* K2.2 — the open's ONE welcome cycle (off the class on
                     animationend; never applied under reduce). */
                  !welcomeDone && !reduced ? 'mds-ask-panel-symbol--welcome' : '',
                ].filter(Boolean).join(' ')}
                aria-hidden="true"
                onAnimationEnd={(e) => {
                  if (e.animationName === 'mds-ask-symbol-welcome') setWelcomeDone(true);
                }}
              >
                <AskSymbolIcon size={28} />
            </span>
            <AskContextChip label={label} />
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
          className={[
            'mds-ask-panel-conversation',
            /* R4-9 (العين الجديدة): the empty conversation distributes its
             * welcome — never a bottom-glued first impression. */
            empty ? 'mds-ask-panel-conversation--empty' : '',
          ]
            .filter(Boolean)
            .join(' ')}
        >
          {state === 'offline' ? (
            <InlineBanner tone="offline" label={t('ask.offline')} />
          ) : null}
          {/* القرار 75(ز1) — the empty conversation's greeting at its CENTER:
           * the Micro symbol 48 (size.empty-mark, decorative) then the
           * app's words in title-section. The --empty auto margins hold
           * the cluster in the middle; the first message returns the
           * K2.3 bottom glue. */}
          {empty && welcome !== undefined ? (
            <div className="mds-ask-panel-welcome" data-ds-exempt="">
              <span className="mds-ask-panel-welcome-mark" aria-hidden="true">
                <AskSymbolIcon size={getToken('size.empty-mark')} />
              </span>
              <div className="mds-ask-panel-welcome-text mds-type-title-section">{welcome}</div>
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
          {/* القرار 75(ز1) — the empty state's suggestions sit ABOVE the
              box, inside the floating zone (the fade's top edge rides
              the zone's own top): they arrive with the sm opacity, send
              on press, and leave with the first message. */}
          {suggestions && suggestions.length ? (
            <div className="mds-ask-panel-suggestions" role="group" aria-label={t('ask.suggestions')}>
              {suggestions.slice(0, 4).map((s) => (
                <button
                  key={s}
                  type="button"
                  className="mds-ask-suggestion mds-button mds-button--secondary mds-button--sm"
                  onClick={() => onSuggestion?.(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          ) : null}
          <div className="mds-ask-panel-box" data-ask-recording={recording || undefined}>
            <textarea
              ref={field}
              className="mds-ask-panel-field mds-text-field-input mds-type-body"
              aria-label={t('ask.askMicro')}
              placeholder={t('ask.fieldPlaceholder')}
              value={text}
              enterKeyHint="send"
              rows={1}
              onChange={(e) => set(e.target.value)}
            />
            <div className="mds-ask-panel-actions">
              {busy && onStop ? (
                <IconButton
                  label={t('ask.stopAnswer')}
                  onPress={onStop}
                  className="mds-ask-panel-stop"
                >
                  <StopIcon size={24} />
                </IconButton>
              ) : text.trim() === '' ? (
                /* Decision 74(هـ): the mic rides the INLINE presentation —
                   its recording visual takes the field's own place (the
                   wave sits where the placeholder sat), the cluster's
                   own trailing stop at the row's end. */
                <VoiceInput
                  value={undefined}
                  onChange={set}
                  disabled={state === 'offline'}
                  presentation="inline"
                  onRecordingChange={setRecording}
                />
              ) : (
                <IconButton
                  label={t('ask.send')}
                  onPress={send}
                  disabled={state === 'offline'}
                  className="mds-ask-panel-send"
                >
                  <SendIcon size={24} />
                </IconButton>
              )}
            </div>
          </div>
        </div>
        {/* القرار 75(ز5) — the SHORT fade: the conversation's passing
            content fades out under the floating zone — surface color
            going transparent over space-16, riding the zone's own top
            edge (the measured --mds-ask-writing-size below it). Inert. */}
        <div className="mds-ask-panel-fade" aria-hidden="true" />
      </div>
    </Sheet>
  );
}
