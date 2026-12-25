/**
 * voice.ts — محاكاة صوت «اسأل مايكرو» (MICRO-ASK-VOICE-1.0 — القرار 86،
 * أمر المالك 25/12/2026). الميكروفون في المحاكاة تمثيل: لا جهاز ولا شبكة
 * (VOICE §7: «المكتبة شكل فقط» — والمحاكاة هنا مضيفها)، فالصوت نص جاهز
 * (القسم 4: «بصوت محاكى ونص جاهز») تختاره لوحة المحاكاة مع حالة «الهاتف»
 * (VOICE-DECISIONS 2: السماح والرفض وعدم الدعم والصمت وعدم البدء من
 * اللوحة، لا من شاشات المستخدم).
 *
 * المكتبة ترسم كل شيء: VoiceInput مسلّح/حي (القرار 74هـ) وAskPanel يمرر
 * recording/capture/transcript — كلها على main. هذا الملف محرك المحاكاة
 * وحده:
 *
 * - `askVoiceLongPress(dispatch)`: المكان المشترك الواحد لتوصيل
 *   onLongPress في مواضع AskButton السبعة (§2: لا أحد يمررها اليوم) —
 *   سطر واحد في كل ملف: `onLongPress={() => askVoiceLongPress(dispatch)}`.
 * - `useAskVoiceSession({...})`: آلة الحالة التي تدير الجلسة من الدخولين:
 *   الضغطة الطويلة (entry=shortcut — §3 خطوات 1-7) وضغطة mic داخل
 *   المحادثة (entry=mic — الالتقاط فوري، سلوك اليوم). تلف AskScreen
 *   بخواص AskPanel الصوتية وبطلب الإذن الأول (§4 حالة 8) وبالتلميح
 *   (§5: مرة واحدة في العمر، وحاله في المخزن لا في المكتبة).
 *
 * قواعد القرار 86 المحرَّرة هنا:
 * 1. رفع الإصبع لا ينهي التسجيل (§3 خطوة 5) — الآلة لا تعرف الرفع أصلاً:
 *    «ألغِ» و✓ والدقيقة وحارس الصمت وحدها توقف.
 * 2. «ألغِ» بعد الضغطة الطويلة يرجع للشاشة السابقة كما تركها (§3:
 *    «من دخل بالضغطة الطويلة يرجع إلى شاشته، ومكانه فيها كما كان» —
 *    الورقة فوق الشاشة، فإغلاقها يكشفها بموضع تمريرها ونموذجها كما
 *    كانا)، وبعد mic يبقى في المحادثة.
 * 3. لا موجة قبل الالتقاط (القاعدة 4/ص3): «لحظة…» مدة قصيرة ثم الموجة
 *    (VOICE-DECISIONS 2) — recording قبل capture والفرق بينهما هو «لحظة…».
 * 4. «نعم» منطوقة لا تؤكد بطاقة (§4 حالة 7/ك4): النص الجاهز يهبط في
 *    الحقل للمراجعة، ومسار الإرسال الموجود (رحلة/محرك) لا يؤكد زر البطاقة.
 * 5. التلميح بعد أول رسالة صوتية تُرسل من mic وحدها (§5): من استعمل
 *    الاختصار قبلها لا يراه — علامة shortcut في المخزن، والتلميح يسجل
 *    لحظة ظهوره (hintDone) فلا يعود، ويختفي مع أول لمسة.
 * 6. انقطع الاتصال أثناء التسجيل (§4 حالة 17): يتوقف وما سُمع يبقى في
 *    الحقل وسطر «لا يوجد اتصال» — ولا إغلاق: المحادثة تبقى للكتابة.
 *
 * حدود المحاكاة (موثقة، لا تكتم):
 * - طلب الإذن الأول (حالة 8) يظهر في مسار الضغطة الطويلة وحده («المحادثة
 *   تفتح، ثم يظهر طلب الهاتف»)؛ مسار mic يلتقط فوراً بعقد المكتبة نفسه
 *   («سلوك اليوم، لا خيار جديد ولا تغيير») فسجل asked يُختم عنده بصمت
 *   («المحاكاة لا تفتح ميكروفوناً حقيقياً» — VOICE-DECISIONS 1).
 * - حالة 17 (ما سُمع يبقى) تؤلّف في وضع النص وحده؛ في وضع المبلغ قيمة
 *   الصندوق داخل AskPanel والمحاكاة لا تصلها من خارج، فيسقط المسموع
 *   المتبقي عند الانقطاع (قيمة المبلغ المحررة تبقى كما عُبّئت).
 * - الحالات 16 (مكالمة/قفل شاشة) خروج من التطبيق: الجلسة تموت مع
 *   الشاشة (المؤقتات في التنظيف) — «لا يكمل وحده عند الرجوع».
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import type { AskVoiceScenario, AskVoiceScriptId } from '../state/types';

/* ── الأنواع ──────────────────────────────────────────────────────────── */

/** دخول الجلسة: الضغطة الطويلة على الشعار (تفتح المحادثة وتسجل) أو
 * ضغطة mic داخل المحادثة (سلوك اليوم: الالتقاط فوري). */
export type AskVoiceEntry = 'shortcut' | 'mic';

export interface AskVoiceSessionOpts {
  /** toggles.voice — لوحة المحاكاة تختار حالة «الهاتف». */
  scenario: AskVoiceScenario;
  /** toggles.voiceScript — النص الجاهز الذي «يسمعه» الميكروفون. */
  script: AskVoiceScriptId;
  /** §4-8: هل طلب الإذن الأول ظهر قبل الآن (الجهاز يتذكر). */
  asked: boolean;
  /** §5: التلميح ظهر من قبل (مرة واحدة في العمر). */
  hintDone: boolean;
  /** §5: استُعمل الاختصار قبل التلميح فلا يراه أبداً. */
  shortcut: boolean;
  /** حالة offline في اللوحة — حالة 17: انقطاع أثناء التسجيل. */
  offline: boolean;
  /** §4-8: طلبت الإذن (السماح أو الرفض في طلب الهاتف). */
  onAskMark: () => void;
  /** §5: التلميح ظهر الآن — يسجل فلا يعود. */
  onHintShown: () => void;
  /** §5: الاختصار استُعمل — قبل التلميح يمنعه للأبد. */
  onShortcutUsed: () => void;
  /** طلب الإذن الأول رُفض: الهاتف يرفض بعدها (اللوحة تعكس الحالة). */
  onDeny: () => void;
  /** «ألغِ» بعد الضغطة الطويلة: الشاشة السابقة نفسها (إغلاق المحادثة). */
  close: () => void;
  /** حالة 17: ما سُمع يبقى في الحقل — النص المؤلف يهبط على حقل الشاشة. */
  keepHeardOnInterrupt: (composed: string) => void;
  /** قيمة حقل الكتابة الآن (لتأليف حالة 3 و17: «حقل + مسافة + كلام»). */
  fieldValue: () => string;
  /** وضع المبلغ مفتوح في المربع (§4.2) — تأليف الانقطاع لوضع النص وحده. */
  amountMode: boolean;
}

/* ── النصوص الجاهزة (ملك المحاكاة كنصوص journey.ts نفسها) ───────────── */

export const VOICE_SCRIPTS: Record<AskVoiceScriptId, string> = {
  /** نية س6/س7 بحروفها (رحلة كاملة إلى بطاقة تأكيد تنتظر). */
  expense: 'سجّل مصروف 3 دنانير مواصلات من درج الكاش',
  /** §4 حالة 7: «نعم» منطوقة لا تؤكد — تترك البطاقة وتدير للسؤال. */
  yes: 'نعم',
  /** سؤال يرده محرك answers.ts (بلا نية فعل). */
  question: 'كم صرفت هذا الأسبوع؟',
};

/** طلب الهاتف المحاكى (§4 حالة 8: «المحادثة تفتح، ثم يظهر طلب الهاتف») —
 * نصوصه ملك المحاكاة (ليست قاموس المكتبة: المكتبة لا تعرف الإذن). */
export const VOICE_ASK_TEXTS = {
  dialogLabel: 'السماح بالميكروفون؟',
  dialogCaption: 'ليتمكن مايكرو من تسجيل ما تقوله.',
  allow: 'السماح',
  deny: 'رفض',
} as const;

/* ── المدد (VOICE-DECISIONS 2: «لحظة…» مدة قصيرة ثم الموجة) ─────────── */

/** الخطوة 3→4: «لحظة…» قبل الالتقاط — قصيرة كي لا يضيع أول الكلام. */
export const VOICE_ARMING_MS = 900;
/** أول كلمة بعد الالتقاط (محاكاة «بدأ يتكلم»). */
export const VOICE_FIRST_WORD_MS = 1000;
/** ما بين الكلمات (النص يصل كلمة كلمة في خانة الكلمة الحية). */
export const VOICE_WORD_GAP_MS = 500;

/* ── سلاح الضغطة الطويلة (المكان المشترك الواحد) ─────────────────────── */

/** مواضع AskButton السبعة تفتح المحادثة من ضغطتها العادية بـ
 *  dispatch({type:'ui/openSheet', id:'ask'}) نفسه — الضغطة الطويلة هي
 *  نفسها زائد سلاح الصوت هنا. سلاح وحدة Module (نمط journey.ts):
 *  إشارة عابرة بين ملفات الشاشات وAskScreen، تُستهلك مرة عند التركيب. */
let armPending = false;

/** المكان المشترك: سلّم الضغطة الطويلة وافتح المحادثة (§1: الضغطة
 *  الطويلة تفتحها والتسجيل يبدأ وحده). */
export function askVoiceLongPress(
  dispatch: (action: { type: 'ui/openSheet'; id: string | null }) => void,
): void {
  armPending = true;
  dispatch({ type: 'ui/openSheet', id: 'ask' });
}

/** للاختبارات: قراءة السلاح بلا استهلاك. */
export function __askVoiceArmed(): boolean {
  return armPending;
}

/** للاختبارات: تصفير السلاح بين الاختبارات. */
export function __resetAskVoiceArm(): void {
  armPending = false;
}

/* ── آلة الجلسة ───────────────────────────────────────────────────────── */

export function useAskVoiceSession(opts: AskVoiceSessionOpts) {
  const { scenario, offline } = opts;

  /** الدخول الحالي (null: لا جلسة). */
  const [entry, setEntry] = useState<AskVoiceEntry | null>(null);
  /** خاصية AskPanel.recording — الطلب بلا ضغطة (الضغطة الطويلة وحدها). */
  const [recording, setRecording] = useState(false);
  /** خاصية AskPanel.capture — الخطوة 4: الموجة والوقت و✓. */
  const [capture, setCapture] = useState(false);
  /** خاصية AskPanel.transcript — النص المسموع (كلمة كلمة). */
  const [transcript, setTranscript] = useState('');
  /** §4 حالة 8: طلب الإذن الأول معروض فوق المحادثة. */
  const [askOpen, setAskOpen] = useState(false);
  /** §5: التلميح ظاهر الآن (سُجل في المخزن لحظة ظهوره فلا يعود). */
  const [hintVisible, setHintVisible] = useState(false);

  /** خيارات اللحظة — التقارير تصل من مؤقتات وأحداث بعد عروض كثيرة.
   *  الإسناد في أثر بلا قائمة (react-hooks/refs): بعد كل عرض، وكل
   *  مستهلكيه مؤقتات وأحداث وأثر متأخر عنه في الترتيب فلا يقرأ قديماً. */
  const optsRef = useRef(opts);
  useEffect(() => {
    optsRef.current = opts;
  });
  /** دخول الجلسة الحي ونصها المسموع — مراجع لحظية كي يبقى إنشاء رد ندوب
   *  التقارير ثابتاً مع كل كلمة (التقرير يصل من مؤقتات بعيدة عن جيل
   *  الاستدعاء، والاعتماد على المراجع يمنع سرقة الكلمة الأخيرة).
   *  تعريفاتها هنا قبل أول من يلتقطها (onRecordingChange) — الإسناد في أثر
   *  بلا قائمة (react-hooks/refs)، وكل الأثر التي تقرأها أدنى منه في
   *  الترتيب فترى القيم بعد تحديثها على العرض نفسه. */
  const entryRef = useRef<AskVoiceEntry | null>(null);
  const transcriptRef = useRef('');
  useEffect(() => {
    entryRef.current = entry;
    transcriptRef.current = transcript;
  });
  /** آلة الكلمات بدأت (حارس الازدواج: الضغطة الطويلة تبدؤها، وتقرير
   *  started من المكتبة عن الالتقاط نفسه لا يعيد تشغيلها). */
  const wordsStartedRef = useRef(false);
  /** §5: رسالة صوتية من mic انتهت بـ✓ ولم تُرسل بعد — أول إرسال بعدها
   *  يعرض التلميح. */
  const pendingVoiceMessageRef = useRef(false);
  /** حالة 17: انقطاع قيد التنفيذ — لا يعامل إلغاءً يغلق الشاشة. */
  const interruptingRef = useRef(false);
  /** سلاح الضغطة الطويلة استُهلك في هذا التركيب. */
  const armConsumedRef = useRef(false);
  const timers = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    for (const id of timers.current) window.clearTimeout(id);
    timers.current = [];
  }, []);

  const after = useCallback((ms: number, fn: () => void) => {
    timers.current.push(window.setTimeout(fn, ms));
  }, []);

  const endSession = useCallback(() => {
    clearTimers();
    wordsStartedRef.current = false;
    setRecording(false);
    setCapture(false);
    setTranscript('');
    setEntry(null);
    // لا يُصفّر interruptingRef هنا: تقرير المكتبة عن سقوط العنقود بعد
    // الانقطاع يصل cancelled وهو ليس إلغاء المستخدم — التصفير عند بدء
    // الجلسة التالية (beginArming/صعود mic) لا عند نهايتها.
  }, [clearTimers]);

  /** الكلمات تصل كلمة كلمة بعد الالتقاط — «الصمت» لا يسمع شيئاً أبداً
   *  (حارس العشر ثوانٍ في المكتبة يوقف وحده، حالة 14). كل المؤقتات
   *  تُجدول من لحظة الالتقاط نفسها (لا من داخل ندوب بعضها) فلا تتراكم
   *  المدد ولا تتزحزح الكلمة الأخيرة. */
  const startWords = useCallback(() => {
    if (wordsStartedRef.current) return;
    wordsStartedRef.current = true;
    const o = optsRef.current;
    if (o.scenario === 'silence') return;
    const words = VOICE_SCRIPTS[o.script].split(' ');
    words.forEach((word, i) => {
      after(VOICE_FIRST_WORD_MS + i * VOICE_WORD_GAP_MS, () => {
        setTranscript((prev) => (prev === '' ? word : `${prev} ${word}`));
      });
    });
  }, [after]);

  /** الخطوة 3→4: «لحظة…» ثم الالتقاط (لا موجة قبله — القاعدة 4/ص3).
   *  بدء الجلسة يصفّر مرجع الانقطاع: كل جلسة تبدأ نظيفة الحافة. */
  const beginArming = useCallback(() => {
    interruptingRef.current = false;
    setEntry('shortcut');
    setRecording(true);
    setCapture(false);
    setTranscript('');
    after(VOICE_ARMING_MS, () => {
      setCapture(true);
      startWords();
    });
  }, [after, startWords]);

  /* تقارير صندوق المكتبة (onRecordingChange عبر AskPanel):
   * - (true) صعود العنقود: دخول mic لو لا جلسة ضغطة طويلة تعمل — وطلب
   *   الإذن الأول يُختم عنده بصمت (مسار mic يلتقط فوراً — سلوك اليوم).
   * - (true, 'started') الالتقاط: مسار mic تبدأ عنده الكلمات (مسار
   *   الضغطة الطويلة بدأتها الآلة نفسها وحارس الازدواج يمنع التكرار).
   * - (false, 'ended') ✓ أو الدقيقة: رسالة صوتية من mic بانتظار الإرسال
   *   — أول إرسال بعدها يعرض التلميح (§5).
   * - (false, 'cancelled') «ألغِ» أو توقف مضيف: بعد الضغطة الطويلة يغلق
   *   المحادثة ويرجع للشاشة السابقة كما كانت (§3) إلا في الانقطاع (17). */
  const onRecordingChange = useCallback(
    (on: boolean, reason?: 'started' | 'ended' | 'cancelled') => {
      if (on) {
        const o = optsRef.current;
        if (!o.asked) o.onAskMark();
        interruptingRef.current = false;
        setEntry((prev) => prev ?? 'mic');
        if (reason === 'started') startWords();
        return;
      }
      const wasEntry = entryRef.current;
      if (reason === 'ended' && transcriptRef.current !== '' && wasEntry === 'mic') {
        pendingVoiceMessageRef.current = true;
      }
      endSession();
      if (reason === 'cancelled' && wasEntry === 'shortcut' && !interruptingRef.current) {
        optsRef.current.close();
      }
    },
    [startWords, endSession],
  );

  /** §5: الرسالة الصوتية من mic تُرسل الآن — أول مرة تعرض التلميح، إن لم
   *  يظهر من قبل ولم يسبقه الاختصار. AskScreen يناديتها من send(). */
  const markVoiceMessageSent = useCallback(() => {
    if (!pendingVoiceMessageRef.current) return;
    pendingVoiceMessageRef.current = false;
    const o = optsRef.current;
    if (o.hintDone || o.shortcut) return;
    setHintVisible(true);
    o.onHintShown();
  }, []);

  /* §4 حالة 17: انقطع الاتصال أثناء تسجيل حي — يتوقف، وما سُمع يبقى في
   * الحقل (وضع النص وحده — الحد الموثق أعلاه)، وسطر «لا يوجد اتصال» من
   * المكتبة، والمحادثة تبقى للكتابة (لا إغلاق). إسقاط recording في
   * رد الندوب تقاريره المكتبة cancelled، والمرجع يمنع إغلاق الشاشة. */
  useEffect(() => {
    if (!offline || entryRef.current === null || interruptingRef.current) return;
    interruptingRef.current = true;
    const o = optsRef.current;
    const heard = transcriptRef.current;
    if (heard !== '' && !o.amountMode) {
      const value = o.fieldValue();
      o.keepHeardOnInterrupt(value === '' ? heard : `${value} ${heard}`);
    }
    endSession();
  }, [offline, endSession]);

  /* §3 خطوة 2 (فتحها هو الإشارة) + §4 حالة 8: سلاح الضغطة الطويلة
   *  يُستهلك عند التركيب مرة واحدة، وكل تغيير حالة داخل رد ندوب مؤقت
   *  (نمط البيت: لا setState في جسم effect — «مستهلك عند صعود العنقود»
   *  نفسه في VoiceInput). السيناريو يقرر: السماح (الطلب الأول إن لم
   *  يظهر، ثم التسجيل)، الصمت (تسجيل بلا كلام)، والرفض وعدم الدعم
   *  وعدم البدء (المحادثة للكتابة وسطرها — لا تسجيل). */
  useEffect(() => {
    if (armConsumedRef.current) return;
    armConsumedRef.current = true;
    if (!armPending) return;
    armPending = false;
    after(0, () => {
      const o = optsRef.current;
      o.onShortcutUsed();
      if (o.scenario === 'allow' && !o.asked) {
        setAskOpen(true);
        return;
      }
      if (o.scenario === 'allow' || o.scenario === 'silence') beginArming();
    });
    return undefined;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* طلب الإذن الأول (§4 حالة 8): «إن سمح يبدأ التسجيل» — والرفض يترك
   *  المحادثة للكتابة بسطر voice.permission (اللوحة تعكس قرار الهاتف). */
  const onAskAllow = useCallback(() => {
    setAskOpen(false);
    optsRef.current.onAskMark();
    beginArming();
  }, [beginArming]);

  const onAskDeny = useCallback(() => {
    setAskOpen(false);
    const o = optsRef.current;
    o.onAskMark();
    o.onDeny();
    setEntry(null);
  }, []);

  /* §5: التلميح «يختفي مع أول لمسة» — أول لمسة في أي مكان تخفيه (ظهوره
   *  سُجل في المخزن لحظة ظهوره فلا يعود أصلاً). */
  useEffect(() => {
    if (!hintVisible) return undefined;
    const hide = () => setHintVisible(false);
    window.addEventListener('pointerdown', hide, { once: true });
    return () => window.removeEventListener('pointerdown', hide);
  }, [hintVisible]);

  /* الفك عند فك الشاشة: كل المؤقتات تموت معها (حالة 16: «لا يكمل وحده
   *  عند الرجوع»). */
  useEffect(() => () => clearTimers(), [clearTimers]);

  /** خاصية AskPanel.voiceNotice — سطر فوق مربع الكتابة: التلميح مرة
   *  (§5)، أو «اضغط الميكروفون للتسجيل.» في عدم البدء (حالة 9). سطرا
   *  الرفض وعدم الدعم يرسمهما VoiceInput داخل الصندوق نفسه (نفس موضع
   *  سطر voice.permission القائم) فلا يدبلان هنا — والتلميح أولى لأنه
   *  لحظة عابرة تختفي بلمسة. */
  const voiceNotice: 'hint' | 'press' | undefined =
    hintVisible
      ? 'hint'
      : scenario === 'nostart' && entry === null && !recording
        ? 'press'
        : undefined;

  return {
    /** توصيلها كما هي إلى AskPanel. */
    panel: {
      recording,
      capture,
      transcript,
      onRecordingChange,
      supported: scenario !== 'unsupported',
      permissionDenied: scenario === 'deny',
      voiceNotice,
    },
    /** طلب الإذن الأول (§4 حالة 8) — ترسمه AskScreen فوق المحادثة. */
    askDialog: { open: askOpen, onAllow: onAskAllow, onDeny: onAskDeny },
    /** ينادى من send() — أول رسالة صوتية من mic تعرض التلميح (§5). */
    markVoiceMessageSent,
    /** هل جلسة تسجيل تعمل الآن (لإخفاء اقتراحات المكتبة عنها لا يلزم —
     *  المكتبة تخفيها بنفسها عند voiceLive — لكن للشاشة حاجاتها). */
    live: recording,
  };
}
