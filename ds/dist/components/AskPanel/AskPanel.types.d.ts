/**
 * AskPanel.types.ts — props of the Ask Micro panel (BATCH2-SPECS §7.1,
 * and the 0.20.0 ask rework's default-off options: MICRO-ASK-CHAT-1.0
 * §3.3/§4.2 + MICRO-ASK-VOICE-1.0 — decisions 84/86).
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
import type { MicroLogoPlace } from '../../lib/micro-logo';
export interface AskPanelProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'value' | 'inputMode'> {
    /** The context words the header chip carries («المالية · ورشة الياسمين · مالك»). */
    label: string;
    /** MICRO-ASK-CHAT-1.0 §2.1/§7 (decision 84's option): the header's
     *  SECOND line — «من: مشروعي الآن» — forwarded to AskContextChip;
     *  a non-empty value switches the header to its TWO-LINE shape (the
     *  project in label-strong with caret 16 above, this line in micro's
     *  size at weight 400 below). Absent: today's one-line header. */
    caption?: string;
    /** The prepared question (from AskAboutThis) — lands in the field
     *  EDITABLE, never sent (ق1 of §7.10). */
    value?: string;
    /** idle | offline — offline shows the connection banner and disables
     *  the send (§7.1 item 4). */
    state?: 'idle' | 'offline';
    /** The conversation: AskUserMessage / AskThinking / AskAnswer /
     *  AskLimit nodes — the app composes them. */
    children?: ReactNode;
    /** R4-9 (العين الجديدة): the conversation holds NO messages yet —
     *  the first open's welcome + suggestions DISTRIBUTE (auto margins
     *  center them, and the cluster starts from the top when it
     *  overflows) instead of gluing to the bottom above the writing
     *  box. The first message flips it off and the bottom glue (K2.3's
     *  own chat behaviour) returns. The app owns the truth of the flag
     *  (its turns list) — the welcome content stays its own. */
    empty?: boolean;
    /** القرار 75(ز1): the EMPTY conversation's greeting — rendered at the
     *  conversation's CENTER (auto margins) as the Micro symbol 48
     *  (size.empty-mark, aria-hidden) then the text in title-section.
     *  Only painted while `empty` holds; the first message returns the
     *  bottom glue. The app owns the words («كيف أساعدك في {المشروع}
     *  اليوم؟»). */
    welcome?: ReactNode;
    /** MICRO-R6 §4: the landing's origin — the place the empty
     *  conversation's MicroLogo travels FROM (the bar mark's ref or a
     *  captured snapshot). `from` is consumed by the first motion alone;
     *  every later motion change continues in place. */
    landingFrom?: MicroLogoPlace;
    /** The ref on the landing MicroLogo's root — the app captures its
     *  snapshot (captureMicroLogo) before the first message unmounts it,
     *  so the conversation's think mark continues from where it stood. */
    landingRef?: Ref<HTMLSpanElement>;
    /** MICRO-R6 §3 «يستمع»: the mic level 0..1 — a number, or a function
     *  read every frame (the better shape: no React re-render). Under
     *  motion.brand.logo.listen.floor (0.06) reads as silence. */
    voiceLevel?: number | ((elapsedMs: number) => number);
    /** القرار 79د (MICRO-POLISH-R2 §6): the suggestions — ONE
     *  horizontal scrolling row of chips above the writing capsule, up
     *  to 6, each a NEUTRAL chip (surface-well, no border, radius.full)
     *  with a small 16 icon in text-secondary then the label in
     *  type.label — NEVER terracotta. A plain string paints no icon
     *  (the host's own quick asks); an object names its icon from the
     *  23.23 vocabulary by semantic name (calendar/chart/debt/fund-cash/
     *  note). The suggestions stay per-time (79د) the host's own logic.
     *  Post-answer suggestions stay with their AskAnswer (74هـ) — this
     *  slot serves the empty greeting and the answer-follow-ups alike.
     *  DECISIONS.md treatment 2: they HIDE while a recording runs. */
    suggestions?: (string | {
        text: string;
        line?: string;
        icon?: 'calendar' | 'chart' | 'debt' | 'fund-cash' | 'note' | 'advice' | 'product' | 'tasks';
    })[];
    /** ASK-2 (البند 9): أهم شيء اليوم، سطر واحد فوق الأمثلة في البداية. ضغطه
     *  يفتح أمره. لا شيء مهم: لا يُمرَّر. يغيب أثناء الكتابة والتسجيل.
     *  `waiting` لما فات موعده، والباقي `neutral`. */
    notice?: {
        label: string;
        tone?: 'waiting' | 'neutral';
        onPress: () => void;
    };
    /** MICRO-R8: ما كتبه المستخدم. يظهر بلون مختلف داخل القائمة العمودية. */
    match?: string;
    /** MICRO-R8: `list` = كل اقتراح في سطر كامل، تحت بعض، بلا قص. للبداية ولأثناء الكتابة. الافتراضي `row`. */
    suggestionsLayout?: 'row' | 'list';
    /** MICRO-R8: آخر سطر في القائمة، «كل الأسئلة». يظهر حين يُعطى الفعل. */
    onAllSuggestions?: () => void;
    /** The empty-state suggestion press — the ONLY send path (the chip
     *  sends directly, K2.4's own behaviour in its new home). */
    onSuggestion?: (text: string) => void;
    /** §3.3 (decision 9): the field's hint text. The app owns WHICH of
     *  the three situations holds — the normal «اسأل أو اطلب…» (only
     *  when the actions truly work), a Micro question waiting («أو اكتب
     *  جوابك…») or a card waiting («أو اكتب ما تريد تغييره…»). Absent:
     *  today's default («اكتب سؤالك…») — no option, no change. */
    placeholder?: string;
    /** §4.2 (decision 84): the AMOUNT mode — the amount is written in
     *  the composer's own box: the number in type.number-lg with the
     *  unit at the end in text-secondary, the ds AmountKeypad under the
     *  box (opened by the field's press alone — never by itself,
     *  DECISIONS treatment 4), Arabic digits and the comma accepted and
     *  displayed western (normalizeAmount), and zero NEVER sent. While
     *  the box is empty the mic STAYS with keyboard beside it
     *  (DECISIONS treatment 1) — the voice fills the amount FOR REVIEW
     *  and never sends; the keyboard press returns to normal writing
     *  through onModeChange. Default 'text': today's box, unchanged. */
    inputMode?: 'text' | 'amount';
    /** §4.2: the keyboard button's press in the empty-amount mode — the
     *  user wants normal writing back («مش متذكر»). The mode is the
     *  APP's, so the exit reports and the app flips inputMode. */
    onModeChange?: (mode: 'text' | 'amount') => void;
    /** Decision 86: forwarded to the box's VoiceInput — the host asks
     *  the recording to start WITHOUT A PRESS (the logo's long press
     *  opens the panel recording); while the capture is unreported the
     *  box shows the arming state («ألغِ» + «لحظة…»). */
    recording?: boolean;
    /** Decision 86 step 4: forwarded — the host reports the microphone
     *  actually captures; the wave, the clock and ✓ begin. */
    capture?: boolean;
    /** Decision 86: forwarded — the host-fed live speech text (the
     *  library is shape only). On ✓ the composed text joins the field
     *  (a space between) in the text mode, or fills the amount for
     *  review in the amount mode — never sent. */
    transcript?: string;
    /** Decision 86 §7: forwarded from the box's VoiceInput — the visual
     *  flag plus the three reports (started at the capture, ended at ✓
     *  and the minute, cancelled at «ألغِ» and a host stop). On `ended`
     *  the panel moves the focus to its SEND button — never the field
     *  (VOICE §6: the field's focus would open the keyboard). */
    onRecordingChange?: (recording: boolean, reason?: 'started' | 'ended' | 'cancelled', note?: 'silence' | 'minute' | 'saved') => void;
    /** ASK-2-3: النص يصل بعد ✓. التطبيق يبلّغ أين وصل التسجيل:
     *  `silent` و`heard` و`working` كما في `VoiceInput.stage`.
     *  `failed` تعذّر التحويل · `offline` انقطع الإنترنت · `saved` تسجيل بقي
     *  من قبل، والآن يمكن تحويله. الثلاثة شريط فوق مربع الكتابة، والمربع يبقى
     *  للكتابة، والميكروفون ينتظر حتى يُحوَّل التسجيل أو يُحذف.
     *  `time` مدة التسجيل («0:12»). `onRetry` يحوّله، و`onRemove` يحذفه. */
    voice?: {
        state: 'silent' | 'heard' | 'working' | 'failed' | 'offline' | 'saved';
        time?: string;
        onRetry?: () => void;
        onRemove?: () => void;
    };
    /** Decision 86 §4 case 11: the browser has no speech recognition — the
     *  host reports it and the mic never renders in the box (VoiceInput's
     *  own `supported=false`: no button). Its «التسجيل غير متاح في هذا
     *  المتصفح…» line shows ABOVE the box, in the panel's one semantic
     *  line (R5/2) — the box stays whole for writing. Default true. */
    supported?: boolean;
    /** Decision 86 §4 case 10: the permission was denied now or before —
     *  forwarded to the box's VoiceInput: the mic dims (it cannot record)
     *  and the voice.permission line shows ABOVE the box, in the panel's
     *  one semantic line (R5/2). The conversation stays for writing. */
    permissionDenied?: boolean;
    /** Decision 86 §4-9/§5: ONE line ABOVE the writing box, semantic (the
     *  library owns its words from the dictionary): the permission and
     *  unsupported lines first (cases 10–11), then the silence and minute
     *  notes of the box's VoiceInput (cases 13–15), then the host's choice:
     *  `hint` — the once-in-a-lifetime hint «المرة القادمة: اضغط
     *  مطولاً…» (§5: the host owns the shown-once flag — the library never
     *  stores; it paints while true and the host's first-touch hide flips
     *  it off); `press` — case 9's standing line «اضغط الميكروفون
     *  للتسجيل.» (granted, but the browser never auto-starts). Absent: no
     *  host line. Nothing of these renders inside the box (R5/2). */
    voiceNotice?: 'hint' | 'press';
    /** Reports the field's text as it changes. */
    onChange?: (value: string) => void;
    /** The send press («أرسل») — the ONLY send path (no auto-send). In
     *  the amount mode the payload is the formatted money display
     *  («7.000 د», §4.2's three-part message). */
    onSend?: (value: string) => void;
    /** K2.1 (0.20.0): Micro is working right now — the header carries
     *  NO symbol; the busy box shows the STOP button alone, and the app
     *  composes the conversation's own think mark. The app owns the
     *  truth of this flag. */
    busy?: boolean;
    /** K2.1/K2.6: the history IconButton press — the host opens its own
     *  «المحادثات السابقة» Sheet (variant detail). Absent: no button. */
    onHistory?: () => void;
    /** K2.5: the busy box's STOP button press — the app stops the answer
     *  (the button keeps what was written; the app adds «أوقفت الإجابة.»
     *  and «أعد السؤال»). Absent: the box shows no stop button while
     *  busy (the app owns the answer's lifecycle). */
    onStop?: () => void;
    /** Fires when the panel closes (drag, scrim, X — the honest close). */
    onDismiss: () => void;
    /** Fires when the sheet's exit motion has completed — Sheet's own
     *  contract (bfb3b71a on design-system, arrives with the big merge).
     *  Declared here with the SAME signature `onClosed?: () => void` so the
     *  type reaches the consumer through AskPanel today; at runtime it
     *  already flowed to Sheet through {...rest}. Consumed in AskPanel.tsx
     *  (kept out of the rest-spread) and wired `onClosed={onClosed}` at
     *  the merge. Diagnosis item 15. */
    onClosed?: () => void;
    /** React 19 ref-as-prop on the sheet's root. */
    ref?: Ref<HTMLDivElement>;
}
