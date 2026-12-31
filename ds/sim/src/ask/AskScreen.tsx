/**
 * AskScreen — «اسأل مايكرو» شاشة كاملة (S4، K2) + طبقة الرحلة (0.20.0).
 *
 * K2 كاملة (DESIGN-STANDARD-4.0 K2) بالتراكوتا (القرار 17) — زر الإرسال
 * والإيقاف والميكروفون brand-signal-text والاقتراحات على brand-signal-tint
 * كلها من مكوّنات المكتبة (AskPanel A6 وAskAnswer):
 * - K2.1: AskPanel شاشةً كاملة — الرأس سطران (§2.1: المشروع ثم «من:
 *   {الشاشة}») بلا شعار، والاسم «اسأل مايكرو» للقارئ (K2.7).
 * - K2.3/K2.4: المحادثة دورات — رسالة المستخدم بجهة النهاية (القرار 1)،
 *   والتفكير (ت17 من ui.askPending)، والجواب بمكوّناته، والاقتراحات فوق
 *   مربع الكتابة في الفراغ (75ز1) وتحت آخر جواب (74هـ).
 * - K2.5: الإيقاف يبقي ما كُتب ويضيف «أوقفت الإجابة.» و«أعد السؤال».
 * - K2.6: ورقة «المحادثات السابقة» (variant detail) تستعيد محادثات الجلسة.
 *
 * الرحلة (MICRO-ASK-CHAT-1.0 §4/§5/§6 — القرار 84، أمر المالك):
 * - نوايا س6/س7 وحدها («سجّل مصروف…» و«سجّل بيع…»، المالك) تدخل طبقة
 *   الرحلة (journey.ts) قبل المحرك: الناقص يُسأل (المبلغ §4.2 في مربع
 *   الكتابة، ثم الطرف بـ«بدون اسم»، ثم الصندوق بأزرار AskReplies §4.1)،
 *   ثم بطاقة AskDraftCard (§5) — ولا نسخة يدوية: sim-ask-draft حُذف
 *   كله (ك15)، والمحرك (answers.ts) لم يُمسّ: لا سؤال جديد ولا فعل
 *   جديد، وسؤال الرحلة الموقوف يبقى نصاً (§4.1).
 * - ك7/ك8: لا يُحفظ شيء قبل «تأكيد»، والزر وحده يؤكد (ضغطتان = فعل
 *   واحد)، والتأكيد فعل واحد في الموزّع: عملية واحدة والرصيم يتغير مرة.
 * - §6 (بلا الصف 5 — القرار 8: لا مبلغ يطير): الإيصال أولاً، ثم نزول
 *   المحادثة معتمة (خروج الورقة نفسه — exit.lg)، والرقم القديم ظاهر
 *   حتى تكتمل (ك10: الحركة تُسجَّل في onClosed لا قبله)، ثم يتغيّر
 *   المبلغ بوميض Money نفسه، ثم إضاءة الصف والصندوق (LandedWatcher)،
 *   ثم Toast «سُجّل المصروف» وفيه «تراجع» (ك11: من Toast ومن الإيصال
 *   النتيجة نفسها — movement/undo يعكس العملية الواحدة).
 * - ك12: مفتاح saveError في لوحة المحاكاة يفشل الحفظ — المحادثة لا
 *   تُغلق والبيانات كما هي والبطاقة «لم يكتمل الحفظ».
 * - §3.3: النص الإرشادي بحسب الموقف — «اسأل أو اطلب…» (قرار 9: الأفعال
 *   تعمل فعلاً)، و«أو اكتب جوابك…» لسؤال ينتظر (ومنه بعد زر keyboard)،
 *   و«أو اكتب ما تريد تغييره…» لبطاقة تنتظر. والاقتراحات تختفي ما دام
 *   سؤال أو بطاقة ينتظر (ك3) وأثناء التسجيل (DECISIONS 2 — داخل اللوحة).
 *
 * MICRO-R8 البند 4 (حين لا يفهم مايكرو — حل محل بند 7): الجاهز من
 * الأسئلة بلا إذن؛ وأول سؤال غير مفهوم يظهر بطاقة AskConsent (نص
 * السؤال وحده يُرسل، و«عدّل» يغيّر ما يُرسل). الإذن مرة واحدة للحساب
 * (settingsEdits.assistant): بعده يُرسل نص السؤال فوراً بلا بطاقة،
 * و«لا ترسل» لا يُسأل بعده ثانية، وإيقافه من «الخصوصية» يسري فوراً.
 * لا شبكة في المحاكاة: ما بعد الإرسال أمثلة ثابتة (assistant.ts) —
 * واحد من الـ84 فيُحسب من بيانات المشروع، أو نصيحة عامة بإطار بلا
 * رقم كبير، أو أقرب سؤالين — وحد اليوم 20، والفشل من مفتاح المحاكاة.
 *
 * MICRO-R8 البند 5 (القسم 4: المشروع الجديد): في المشروع الفارغ أسئلة
 * البداية «سجّل بيع 25 دينار / سجّل مصروف 7 دنانير / كيف أضيف طلباً؟»
 * (K01)، وسؤال جوابه بيانات لا توجد بعد يعود بجملة بلا رقم وزر يصنعها
 * (stage.ts: K02)، وبلا مشروع الرأس «اسأل مايكرو / بلا مشروع» والزر
 * «أنشئ مشروعك» (N05).
 */
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode, type Ref } from 'react';
import {
  ObjectCard,
  TextField,
  AskAnswer,
  AskComputedResult,
  AskConsent,
  AskDraftCard,
  AskLimit,
  AskNavResult,
  AskPanel,
  AskReplies,
  AskThinking,
  AskUserMessage,
  Button,
  CopyIcon,
  ForwardIcon,
  MicroLogo,
  MicroLogoWrite,
  Money,
  ObjectRow,
  OpExpenseIcon,
  OpSaleIcon,
  ArrowDownLeftIcon,
  ArrowUpRightIcon,
  ChartIcon,
  FundCashIcon,
  FundWalletIcon,
  InsightsIcon,
  NavOrdersIcon,
  OrderIcon,
  UserSwitchIcon,
  PlusIcon,
  Sheet,
  Surface,
  Toast,
  captureMicroLogo,
  getToken,
} from '@micro/ds';
import type { AskDraftRow, MicroLogoSnapshot, MicroLogoSymbolMotion, SheetHandle } from '@micro/ds';
import { useSim, useSimDispatch } from '../state/store';
import { todayISO } from '../state/clock';
import { PROJECTS, FUNDS, SIM_TODAY, fundBalance } from '../data';
import { SCREEN_NAMES, EXPENSE_CATEGORIES } from '../texts';
import { moneyText } from '../screens/parts';
import type { ExpenseCategory, FundId } from '../data/types';
import type { MovementInput, SimAction, SimState } from '../state/types';
import { askRoleOf, availableQuestions, nearestQuestions } from './ask';
import { Answer84View, type ListOrder84 } from './Answer84View';
import { QUESTIONS_84 } from './questions84';
import {
  ASSISTANT_SEND_MS,
  ASSISTANT_TEXTS,
  assistantReply,
  countSent,
  resetAssistantDay,
  sentToday,
  nearestTwo,
  understoodOf,
  type AssistantConsent,
  type AssistantReply,
} from './assistant';
import { EMPTY_START, stageOf } from './stage';
import type { StageAction } from './stage';
import {
  CATEGORY_WORDS,
  PICK_QUESTIONS,
  TOPICS_84,
  discoveryQuestion,
  displayTextOf,
  exampleOf,
  fullQuestion,
  namesOf,
  productNames,
  questionsOfTopic,
  searchQuestions,
  startQuestions84,
} from './questionsCatalog';
import { agoWord } from './q84/shared';
import type { Question84 } from './q84/shared';
import { LEGACY_TOPICS, relatedQuestionsOf, startQuestionsFor } from './answers';
import type { AskResult, AskPart } from './types';
import { useAskVoiceSession, VOICE_ASK_TEXTS } from './voice';
import { dateDisplay, time12 } from '../format';
import { useToastExit } from '../motion/toastMotion';
import { askMarkRef } from '../motion/logoRefs';
import {
  JOURNEY_RECEIPT_HOLD_MS,
  JOURNEY_SAVE_MS,
  JOURNEY_TEXTS,
  JOURNEY_THINK_MS,
  JOURNEY_TOAST_MS,
  __resetAskJourney,
  askJourneyLive,
  fundIdFromText,
  journeyAbort,
  journeyAnswer,
  journeyArmLanding,
  journeyCardReopen,
  journeyClarify,
  journeyClarifyDone,
  journeyDraftPatch,
  journeyEditByWriting,
  journeyDraftFromReg,
  journeyStart,
  journeyTakeLanding,
  journeyToastSet,
  journeyThinkingDone,
  journeyDirectionOf,
  looksLikeNewQuestion,
  nextJourneyMovementId,
  nextJourneyStep,
  parseAmountFils,
  parseJourneyIntent,
  useAskJourney,
  journeyQuestionText,
  type AskJourneyCardState,
  type AskJourneyDraft,
  type AskJourneyKind,
  type AskJourneyNode,
  type AskJourneyToast,
} from './journey';
import type { RegDebts, RegOp } from './parse';
import { normalizeArabic as normalize } from './normalize';

/** دورة واحدة في المحادثة المفتوحة: سؤال المستخدم وجوابه وحالة إيقافه،
 *  وعقدة الرحلة إن كانت دورة فعل (سؤال مايكرو أو البطاقة). */
export interface AskTurn {
  question: string;
  result: AskResult | null;
  stopped: boolean;
  journey?: AskJourneyNode;
  /** MICRO-R8 (البند 4): عرض سؤال غير مفهوم — بطاقة الإذن (consent)،
   *  ثم الإرسال (sending) فجواب المساعد الثابت (AssistantReply)، أو بعد
   *  «لا ترسل» أقرب الأسئلة (refused)، أو والمساعد متوقف (stopped). */
  assistant?: 'consent' | 'sending' | AssistantReply | 'refused' | 'stopped';
  /** جاء من بطاقة الإذن: تبقى ظاهرة أثناء «يُرسل الآن» (C06). */
  consentCard?: boolean;
}

/** إذن الحساب للمساعد الذكي — في الحالة (مرة واحدة للحساب)، ولا شيء منه: بطاقة الإذن. */
const consentOf = (s: SimState): AssistantConsent | undefined => s.ui.settingsEdits.assistant;

/** عقدة البطاقة (الفرع الثاني من AskJourneyNode) — لقطة مسودتها معها. */
type CardNode = Extract<AskJourneyNode, { kind: 'card' }>;

/** عقدة البطاقة الحيّة (بطاقتها موجودة) — الوصف المجرّد (card: null)
 *  لا يمرّ هنا: لا شارة ولا أزرار ولا إيصال عليه. */
type LiveCardNode = Extract<AskJourneyNode, { kind: 'card' }> & { card: AskJourneyCardState };

/** محادثة من محادثات الجلسة (K2.6): أول سؤالها ووقتها ودوراتها. */
export interface AskConversationRecord {
  first: string;
  at: string;
  turns: AskTurn[];
}

/**
 * جلسة «اسأل» (K2.3): المحادثة المفتوحة وسجل المحادثات يعيشان إغلاق
 * الشاشة وفتحها والنقلة والعودة («المحادثة محفوظة») — بالنمط الرسمي
 * للمخزن الخارجي (useSyncExternalStore): كائن الجلسة على مستوى الوحدة
 * يُستبدل كاملاً بكل تغيير (لا تعديل من داخل المكوّن — react-hooks
 * immutability)، وكل استبدال يُبث للمشتركين فتُعاد قراءته في الرسم.
 */
interface AskSession {
  open: AskTurn[];
  history: AskConversationRecord[];
  active: AskConversationRecord | null;
}

let session: AskSession = { open: [], history: [], active: null };
const listeners = new Set<() => void>();

/** استبدال كائن الجلسة كاملاً — من خارج المكوّنات (النمط الرسمي للقيمة الخارجية).
 */
function writeSession(next: AskSession) {
  session = { ...session, ...next };
  for (const l of listeners) l();
}

function subscribeSession(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** الجلسة الحالية كقيمة معلنة للمكوّن — تتحدث مع كل writeSession. */
export function useAskSession(): AskSession {
  return useSyncExternalStore(subscribeSession, () => session);
}

/** للاختبارات وحدها: جلسة الوحدة والرحلة تُعادان بين حالات الاختبار. */
export function __resetAskSession() {
  writeSession({ open: [], history: [], active: null });
  resetAssistantDay();
  __resetAskJourney();
}

/** آخر سؤال جاء جوابه في المحادثة المفتوحة (البند 4: سؤال المتابعة بالفترة
 *  «وبالشهر الماضي؟» يُفهم عليه) — الدورة المعلّقة (بلا جواب) تُتخطى. */
export function lastAnsweredQuestion(): string | undefined {
  for (let i = session.open.length - 1; i >= 0; i--) {
    const t = session.open[i]!;
    if (t.result !== null && !t.stopped && t.result.status === 'answer') return t.question;
  }
  return undefined;
}

/** الجلسة الحالية من خارج المكوّنات — مؤقتات الرحلة تقرأ الأحدث دائماً
 *  لا لقطة الرسم الذي وُلدت فيه (المتغير المحلي في المكوّن يظلله اسم
 *  الجلسة في الوحدة). */
function currentSession(): AskSession {
  return session;
}

/** تعديل دورة واحدة في الجلسة (نسخ كاملة عبر writeSession) — يقرأ جلسة
 *  الوحدة نفسها فتصحّ من المؤقتات بعد الفك أيضاً. */
function patchTurn(index: number, patch: (turn: AskTurn) => AskTurn) {
  const base = session;
  const open = base.open.map((t, i) => (i === index ? patch(t) : t));
  const active = base.active ? { ...base.active, turns: open } : null;
  writeSession({
    open,
    active,
    history: active ? base.history.map((r) => (r === base.active ? active : r)) : base.history,
  });
}

/** حالة بطاقة الرحلة في دورتها — والمحفوظ يعلّق معرّف حركته معه (ك11). */
function setCardStateAt(index: number, card: AskJourneyCardState, savedId?: string) {
  patchTurn(index, (t) => {
    const node = t.journey;
    if (node?.kind !== 'card') return t;
    return { ...t, journey: { ...node, card, ...(savedId !== undefined ? { savedId } : {}) } };
  });
}

/** تعديل مسودة بطاقة في دورتها (أدوات التعديل §5.3 «تم»/الصندوق). */
function patchTurnCard(index: number, patch: (node: CardNode) => CardNode) {
  patchTurn(index, (t) => {
    const node = t.journey;
    if (node?.kind !== 'card') return t;
    return { ...t, journey: patch(node) };
  });
}

/** إلحاق جواب المخزن بدورته (من آخرها تنازلياً) — بنسخة جديدة بلا تعديل. */
function attachResult(
  prev: AskSession,
  q: string,
  result: AskResult,
  assistantMark?: AskTurn['assistant'],
): AskSession {
  const open = [...prev.open];
  for (let i = open.length - 1; i >= 0; i -= 1) {
    if (open[i]!.question === q && open[i]!.result === null) {
      open[i] = { ...open[i]!, result, ...(assistantMark ? { assistant: assistantMark } : {}) };
      break;
    }
  }
  const active = prev.active ? { ...prev.active, turns: open } : null;
  return {
    open,
    active,
    history: active ? prev.history.map((r) => (r === prev.active ? active : r)) : prev.history,
  };
}

function clockTime(): string {
  // R4-35: صيغة ص/م ككل أوقات التطبيق (كانت 24 ساعة خاماً «14:35»).
  const d = new Date();
  return (
    time12(`${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`) ?? ''
  );
}

/** ك11: «تراجع» — من Toast ومن الإيصال النتيجة نفسها: العملية الواحدة
 *  تعكس بالفعل نفسه في الموزّع (movement/undo)، والإيصال يصير «تراجعت
 *  عنه»، وToast بلا زر يؤكد التراجع. */
function undoJourneySave(dispatch: (action: SimAction) => void, movementId: string, undoneLabel: string) {
  dispatch({ type: 'movement/undo', id: movementId });
  for (let i = session.open.length - 1; i >= 0; i -= 1) {
    const node = session.open[i]!.journey;
    if (node?.kind === 'card' && node.savedId === movementId) {
      setCardStateAt(i, 'undone');
      break;
    }
  }
  journeyToastSet({ label: undoneLabel, movementId, action: false, undoneLabel });
}

/** القرار 74(هـ): نص «انسخ» — الجواب كله نصاً واحداً كما تعرضه
 *  الشاشة: جُمله، ونتيجته المحسوبة، وجدوله، وبطاقة نقله (بلا عناصر
 *  الواجهة — لا «اضغط لفتح الكائن» ولا أزرار المسودة)، والمبالغ تخفى
 *  مع «إخفاء المبالغ» كما تخفى في العرض نفسه (23.22). */
function answerTextOf(
  result: Extract<AskResult, { status: 'answer' }>,
  hidden: boolean,
): string {
  const lines: string[] = [];
  for (const part of result.parts) {
    if (part.kind === 'answer') {
      lines.push(
        part.inline
          .map((piece) =>
            piece.t === 'word'
              ? piece.text
              : piece.t === 'amount'
                ? `${hidden ? '—' : moneyText(piece.fils)} د`
                : piece.t === 'count'
                  ? `${piece.n}`
                  : piece.t === 'decimal'
                    ? (hidden ? '—' : String(piece.value))
                    : `${Math.abs(piece.signed)}`,
          )
          .join(''),
      );
    } else if (part.kind === 'computed') {
      lines.push(`النتيجة: ${hidden ? '—' : moneyText(part.fils)} د`);
      lines.push(part.source);
    } else if (part.kind === 'table') {
      lines.push(part.headers.join(' · '));
      for (const row of part.rows) {
        lines.push(
          row
            .map((cell) => ('amount' in cell ? `${hidden ? '—' : moneyText(cell.amount)} د` : cell.text))
            .join(' · '),
        );
      }
    } else if (part.kind === 'nav') {
      lines.push(part.label);
    }
    /* draft لم يعد له طريق هنا (ك15): نوايا س6/س7 تعترضها طبقة الرحلة
       قبل المحرك، فلا جزء مسودة خام يصل الجواب أبداً. */
  }
  return lines.join('\n');
}

/** أسئلة الاقتراح (K2.4): دور المستخدم من محرك SA4، بلا ما سُئل.
 *  والزائر بلا اقتراحات على الشاشة أصلاً: P15/35 — دوره بلا «اسأل». */
/* 79د (MICRO-POLISH-R2 §6): الاقتراحات حسب الوقت — منطق في المحاكاة
   وحده والواجهة لا تتغير. */
type AskSuggestion = { text: string; icon?: 'calendar' | 'chart' | 'debt' | 'fund-cash' | 'note' };

/** خيارات سؤال [اسم]/[منتج]/النوع: الاسم كما كُتب، ونص السؤال الكامل،
 *  ومبلغ الدين المفتوح وعمره إن كان صاحبه مديناً لك (Q10؛ المبلغ يخفى مع
 *  «إخفاء المبالغ» — Q12، لأنه يمرّ في Money). */
interface PickOption {
  key: string;
  label: string;
  text: string;
  amount: number | null;
  since: string | null;
}

function pickOptionsFor(q: Question84, s: SimState): PickOption[] {
  if (q.n === 33) {
    return Object.entries(CATEGORY_WORDS).map(([, word]) => ({ key: word, label: word, text: fullQuestion(q, word), amount: null, since: null }));
  }
  if (q.n >= 64) {
    return productNames().map((name) => ({ key: name, label: name, text: fullQuestion(q, name), amount: null, since: null }));
  }
  return namesOf(s).map((row) => ({ key: row.name, label: row.name, text: fullQuestion(q, row.name), amount: row.amount, since: row.since }));
}

/** ورقة الاختيار قبل إرسال سؤال [اسم] (Q10–Q12): بحث بالاسم، وكل صف فيه
 *  الاسم كما كُتب ومبلغ الدين وعمره؛ ثم يُرسل السؤال كاملاً. */
function AskPickSheet({ title, searchLabel, options, onDismiss, onPick }: {
  title: string;
  searchLabel?: string;
  options: readonly PickOption[];
  onDismiss: () => void;
  onPick: (text: string) => void;
}) {
  const [query, setQuery] = useState('');
  const needle = normalize(query.trim());
  const shown = options.filter((opt) => needle === '' || normalize(opt.label).includes(needle));
  // «رنا» و«رنا العبادي» اسمان — يُذكَّر حين يضم اسمٌ اسماً آخر
  const short = options.find((o) => options.some((p) => p.key !== o.key && p.label.includes(o.label)));
  const long = short === undefined ? undefined : options.find((p) => p.key !== short.key && p.label.includes(short.label));
  return (
    <Sheet variant="detail" label={title} onDismiss={onDismiss} data-ds-check="ask-pick-sheet">
      {searchLabel === undefined ? null : <TextField label={searchLabel} value={query} onChange={setQuery} dir="rtl" />}
      {shown.length === 0 ? (
        <p className="sim-a84-note">{options.length === 0 ? 'لا أسماء مسجّلة بعد.' : `لا اسم فيه «${query.trim()}».`}</p>
      ) : (
        <Surface>
          {shown.map((opt) => (
            <ObjectRow
              key={opt.key}
              label={opt.label}
              caption={opt.since === null ? undefined : agoWord(opt.since)}
              value={opt.amount === null ? undefined : <Money value={moneyText(opt.amount)} />}
              onPress={() => onPick(opt.text)}
            />
          ))}
        </Surface>
      )}
      {short === undefined || long === undefined ? null : (
        <p className="sim-a84-note">الأسماء كما كتبتها. «{short.label}» و«{long.label}» اسمان.</p>
      )}
    </Sheet>
  );
}

/* ── ورقة «كل الأسئلة» (Q06–Q09، Q13–Q16): نص السؤال ومكان [اسم]/[منتج]
   فيه شرطة بارزة (Q07)، وصف السؤال بسهم، وبلاطات المواضيع وبطاقة
   الاكتشاف — تركيب في الشاشة (2-questions.css) على رموز المكتبة. */
const LIST_STRIP_RE = /\s\(أو[^)]*\)/;
const SLOT_RE = /\[([^\]]*)\]/;
/** نص السؤال في القائمة: بلا القوس الشارح — فيبقى نص 33 «كم دفعت على المواد؟». */
const listTextOf = (q: Question84): string => q.question.replace(LIST_STRIP_RE, '').trim();

function AskSlotText({ text }: { text: string }) {
  const slot = SLOT_RE.exec(text);
  if (slot === null) return <>{text}</>;
  return (
    <>
      {text.slice(0, slot.index)}
      <span className="sim-a84-q-slot">{slot[1]}</span>
      {text.slice(slot.index + slot[0].length)}
    </>
  );
}

/** صف سؤال: نصه ومكان الاسم فيه، وتحته موضوعه في نتائج البحث، وسهم في نهايته. */
function AskQuestionRow({ q, caption, onPress }: { q: Question84; caption?: string; onPress: () => void }) {
  return (
    <button type="button" className="sim-a84-q-row" data-sim-ask-question={q.n} onClick={onPress}>
      <span className="sim-a84-q-text">
        <span><AskSlotText text={listTextOf(q)} /></span>
        {caption === undefined ? null : <span className="mds-type-caption sim-a84-q-caption">{caption}</span>}
      </span>
      <ForwardIcon size={16} />
    </button>
  );
}

/** بطاقة تُفتح: الاكتشاف (سؤال لم يُسأل بعد، يتغير كل يوم) أو موضوع من الأحد عشر. */
function AskTile({ kind, icon, label, caption, onPress }: {
  kind: 'new' | 'topic';
  icon?: ReactNode;
  label: string;
  caption: string;
  onPress: () => void;
}) {
  return (
    <button
      type="button"
      className={kind === 'new' ? 'sim-a84-new' : 'sim-a84-tile'}
      data-sim-ask-topic={kind === 'topic' ? label : undefined}
      onClick={onPress}
    >
      {icon}
      <span className="mds-type-body-strong">{label}</span>
      <span className="mds-type-caption">{caption}</span>
    </button>
  );
}

/** أسئلة السائق تبقى كما هي اليوم: مجموعاتها القديمة ببحثها. */
function AskLegacyGroups({ role, search, onSend }: { role: string; search: string; onSend: (text: string) => void }) {
  const needle = normalize(search.trim());
  const roleSet = new Set(availableQuestions(role).map((q) => q.question));
  return (
    <>
      {LEGACY_TOPICS
        .map((g) => ({ topic: g.topic, questions: g.questions.filter((q) => roleSet.has(q) && (needle === '' || normalize(q).includes(needle))) }))
        .filter((g) => g.questions.length > 0)
        .map((g) => (
          <div key={g.topic} data-sim-ask-topic={g.topic}>
            <p className="sim-ask-topic">{g.topic}</p>
            {g.questions.map((q) => <ObjectRow key={q} label={q} onPress={() => onSend(q)} />)}
          </div>
        ))}
    </>
  );
}

const TOPIC_ICONS: Record<string, ReactNode> = {
  FundWalletIcon: <FundWalletIcon />,
  InsightsIcon: <InsightsIcon />,
  OpSaleIcon: <OpSaleIcon />,
  OpExpenseIcon: <OpExpenseIcon />,
  ArrowDownLeftIcon: <ArrowDownLeftIcon />,
  ArrowUpRightIcon: <ArrowUpRightIcon />,
  NavOrdersIcon: <NavOrdersIcon />,
  OrderIcon: <OrderIcon />,
  UserSwitchIcon: <UserSwitchIcon />,
  FundCashIcon: <FundCashIcon />,
  ChartIcon: <ChartIcon />,
};

const SUGGESTION_ICONS: Record<string, NonNullable<AskSuggestion['icon']>> = {
  'شو عندي اليوم؟': 'calendar',
  'شو مهامي اليوم؟': 'calendar',
  'كم دخل هذا الأسبوع؟': 'chart',
  'كم خرج هذا الأسبوع؟': 'chart',
  'كم ربحت هالشهر؟': 'chart',
  'كم مبيعات اليوم؟': 'chart',
  'مين عليه دين لي؟': 'debt',
  'كم ديوني؟': 'debt',
  'شو المتأخر؟': 'debt',
  'كم في الصناديق الآن؟': 'fund-cash',
  'كم رصيدي الآن؟': 'fund-cash',
  'سجّل مصروف 7 دنانير طباعة من الدرج': 'note',
  'سجّل بيع 25 دينار لرنا العبادي': 'note',
};

/** القرار 85 §2.6 (اسأل): معنى النتيجة المحسوبة من سطر الطريق نفسه —
 *  «حركات «داخل»» دخل، و«خارج» خرج، و«تحويل» تحويل؛ وما سوى ذلك
 *  فعادي («إن لم يُعرف المعنى فعادي») — الجملة المكتوبة تبقى بلون
 *  النص دائماً. */
function computedDirectionOf(source: string): 'in' | 'out' | 'transfer' | undefined {
  if (source.includes('داخل')) return 'in';
  if (source.includes('خارج')) return 'out';
  if (source.includes('تحويل')) return 'transfer';
  return undefined;
}

/** القرار 85 §2.6: معنى أعمدة الجدول من رأسه — «الداخل» و«المدفوع»
 *  دخل (و«المتبقي» مستحق لك)، و«الخارج» خرج؛ وأرصدة الصناديق وكل ما
 *  سواها عادي. */
function tableDirectionOf(headers: readonly string[]): 'in' | 'out' | undefined {
  const head = headers.join('·');
  if (head.includes('الداخل') || head.includes('المدفوع') || head.includes('المتبقي')) return 'in';
  if (head.includes('الخارج')) return 'out';
  return undefined;
}

/** كلمة الفعل كما يقولها المستخدم (جمل الاستيضاح 1أ/1ب). */
const KIND_WORDS: Record<AskJourneyKind, string> = {
  sale: 'بيع', expense: 'مصروف', collect: 'تحصيل', settle: 'سداد',
  withdraw: 'سحباً', deposit: 'إيداعاً', transfer: 'تحويلاً',
};
const kindWordOf = (kind: AskJourneyKind): string => KIND_WORDS[kind] ?? '';

/** عنوان البطاقة وسطر Toast بحسب الفعل (§5.1/§6) — الأنواع السبعة (1ب). */
const titleOf = (kind: AskJourneyKind) =>
  kind === 'expense' ? JOURNEY_TEXTS.titleExpense
  : kind === 'collect' ? JOURNEY_TEXTS.titleCollect
  : kind === 'settle' ? JOURNEY_TEXTS.titleSettle
  : JOURNEY_TEXTS.titleSale;
const reviewTextOf = (kind: AskJourneyKind) =>
  journeyDirectionOf(kind) === 'out' ? JOURNEY_TEXTS.reviewOut : JOURNEY_TEXTS.reviewIn;
const toastLabelOf = (kind: AskJourneyKind) =>
  kind === 'expense' ? JOURNEY_TEXTS.toastExpense
  : kind === 'collect' ? JOURNEY_TEXTS.toastCollect
  : kind === 'settle' ? JOURNEY_TEXTS.toastSettle
  : JOURNEY_TEXTS.toastSale;
const undoneLabelOf = (kind: AskJourneyKind) =>
  kind === 'expense' ? JOURNEY_TEXTS.toastUndoneExpense
  : kind === 'collect' ? JOURNEY_TEXTS.toastUndoneCollect
  : kind === 'settle' ? JOURNEY_TEXTS.toastUndoneSettle
  : JOURNEY_TEXTS.toastUndoneSale;

export function AskScreen({ onDismiss }: { onDismiss: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();

  /* MICRO-R6 §4 (القرار 93) — شعار الوسط وعلامة الرسالة:
   * landingRef يوصل مرجع شعار البداية (في وسط المحادثة الفارغة)
   * من البوابة إلى هنا، وshot لقطته قبل أن يختفي (captureMicroLogo)
   * في السؤال الأول وحده — منها تنتقل علامة الجواب الأولى (from)
   * ومنها يعود الشعار إلى الزر عند الإغلاق. «محادثة جديدة» واستعنادة
   * محادثة تمسحان اللقطة فلا تنقل علامة جديدة من مكان قديم. */
  const landingRef = useRef<HTMLSpanElement | null>(null);
  const [shot, setShot] = useState<MicroLogoSnapshot | null>(null);
  /* عيب المنسق 27/12 (الجزء 2-1): إغلاق محادثة فيها أسئلة لم يحرّك شعار
   * الزر (صفر طفرات) — اللقطة كانت حالة تركيب تُمسح بإعادة تركيب
   * الورقة في كل فتح (الصفحة تعيد تركيب AskScreen فـshot يعود null)
   * فأي إغلاق لمحادثة مفتوحة سابقاً بلا سؤال جديد = لا رحلة. المرساة:
   * علامة السؤال الأول نفسها — مرجعها هنا، وتُلتقط حيّة عند الإغلاق
   * حين لا لقطة (shot ?? live) فتعود الرحلة من مكانها الفعلي. */
  const firstMarkRef = useRef<HTMLSpanElement | null>(null);

  // §7.10 ق1: السؤال المعدّ من AskAboutThis يصل الحقل قابلاً للتحرير بلا
  // إرسال — يُقرأ مرة واحدة ثم يُمسح من الحالة.
  const [question, setQuestion] = useState(() => {
    const prefill = state.ui.askPrefill;
    if (prefill) dispatch({ type: 'ui/askPrefill', question: null });
    return prefill ?? '';
  });
  // K2.6: ورقة المحادثات السابقة فوق الشاشة (sheet-2).
  const [historyOpen, setHistoryOpen] = useState(false);
  const [resumed, setResumed] = useState<AskConversationRecord | null>(null);

  // القرار 74(هـ): «انسخ» تحت آخر جواب مكتمل وحده — والتأكيد «نُسخ»
  // لثانيتين (نمط «نُسخ الرقم» في تفاصيل الحجز) ثم يعود اسمه.
  const [copiedTurn, setCopiedTurn] = useState<number | null>(null);
  const copiedTimer = useRef<number | null>(null);
  useEffect(
    () => () => {
      if (copiedTimer.current !== null) window.clearTimeout(copiedTimer.current);
    },
    [],
  );
  const copyAnswer = (index: number, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedTurn(index);
    if (copiedTimer.current !== null) window.clearTimeout(copiedTimer.current);
    copiedTimer.current = window.setTimeout(() => setCopiedTurn(null), 2000);
  };

  /* ══ الرحلة: الحالة الحية ومحرك الشاشة (§4/§5/§6) ═══════════════════ */

  const journey = useAskJourney();
  /** ك3: سؤال أو بطاقة تنتظر (أو تفكيرها) — لا اقتراحات في الصفحة. */
  const journeyHolds = journey.step !== 'idle';

  /* زر keyboard في وضع المبلغ (§4.2): الوضع ملك الشاشة — خروجه يبقى
   *  حتى يتجاوز السؤال (ومنه يعود النص الإرشادي «أو اكتب جوابك…»). لا
   *  مؤثر إعادة: كل انتقال للخطوة يصفره في مكانه (startJourney وجواب
   *  المبلغ) فلا setState داخل effect. */
  const [amountKeyboard, setAmountKeyboard] = useState(false);

  /* §4.1: نبضة الجواب المختار — الشكل يعزف 200 ثم يصير الاختيار رسالة
   *  المستخدم (المكوّن علّق أزراره بنفسه حتى التبديل). */
  const replyBeat = useRef<number | null>(null);
  useEffect(
    () => () => {
      if (replyBeat.current !== null) window.clearTimeout(replyBeat.current);
    },
    [],
  );

  /* §5.3 التعديل: قيمة المبلغ في المحرر (AmountField يقولها عبر onChange)
   *  ولقطة «تراجع عن التعديل» — على المراجع لا الحالة. */
  const editAmount = useRef<string | null>(null);
  const editSnapshot = useRef<AskJourneyDraft | null>(null);

  /* §5.3 ورقة الصندوق في وضع التعديل (كل صف يفتح أداته)، وورقة
   *  التصنيفات كلها لجواب «نوع آخر» (1ح — قائمة طويلة §4.4). */
  const [fundSheetIndex, setFundSheetIndex] = useState<number | null>(null);
  const [categorySheet, setCategorySheet] = useState(false);
  /* بند 6: ورقة «كل الأسئلة» — مجموعات بحسب الموضوع مع بحث، والأسئلة
   * التي لها أجوبة صحيحة في المحاكاة وحدها. */
  const [questionsSheet, setQuestionsSheet] = useState(false);
  /* MICRO-R8 (البند 3): موضوع مفتوح داخل «كل الأسئلة»، وسؤال [اسم] ينتظر اختيار اسمه. */
  const [openTopic, setOpenTopic] = useState<string | null>(null);
  const [pickFor, setPickFor] = useState<Question84 | null>(null);
  const [questionsSearch, setQuestionsSearch] = useState('');
  /* 1ح: صف «أضف اسماً» في بطاقة البيع يفتح ورقة الأسماء المعروفة. */
  const [addNameIndex, setAddNameIndex] = useState<number | null>(null);
  /* فحص المنسق (قاعدة 2): ترتيب قائمة الجواب (الأقدم/الأكبر) لكل دورة —
   * تملكه الشاشة فتتبدل الجملة معه (302: «ابدأ بسلمى، لأن دينها الأكبر.»). */
  const [listOrder84, setListOrder84] = useState<Record<number, ListOrder84>>({});

  /* §6 (بلا الصف 5): خروج المحادثة في الهبوط يمرّ بمسار الورقة نفسه
   *  (close() الحتمي — الخروج الحقيقي exit.lg: انزلاق الطبقة وتلاشي
   *  الستار = «تنزل معتمة» 81و) لا بقفزة فوقه، فيصل onClosed بعد اكتمال
   *  النزول فيهبط الفعل والرقم القديم ظاهر (ك10). */
  const panelRef = useRef<SheetHandle | null>(null);

  const session = useAskSession();
  const turns = session.open;

  /** Commit the open conversation once: the module session AND the record
   *  of the conversation it belongs to (K2.6's resume reads the turns). */
  const commit = (next: AskTurn[]) => {
    const active = session.active ? { ...session.active, turns: next } : null;
    writeSession({
      open: next,
      active,
      history: active ? session.history.map((r) => (r === session.active ? active : r)) : session.history,
    });
  };

  /** إلحاق رسالة مستخدم دورةً جديدة — وتسجيل المحادثة الأولى (K2.6):
   *  مسار المحرك والرحلة سواء. */
  const appendUserTurn = (q: string): AskTurn[] => {
    const next: AskTurn[] = [...turns, { question: q, result: null, stopped: false }];
    if (turns.length === 0) {
      const record: AskConversationRecord = resumed
        ? { ...resumed, at: clockTime(), turns: next }
        : { first: q, at: clockTime(), turns: next };
      writeSession({
        open: next,
        active: record,
        history: resumed
          ? session.history.map((r) => (r === resumed ? record : r))
          : [...session.history, record],
      });
      setResumed(record);
    } else {
      commit(next);
    }
    return next;
  };

  // ح41 (ملحق 1.1 §3): فتح «اسأل» يسجّل يومه لأهلية الدعوة.
  useEffect(() => {
    dispatch({ type: 'ask/openedDay', day: todayISO() });
  }, [dispatch]);

  // ت17: التفكير من الطلب في المخزن (لا محلياً) — AskWatcher يحسمه بعد
  // ASK_DELAY_MS حتى لو أُغلقت الشاشة، وطلب جديد يستبدل المعلّق.
  const pending = state.ui.askPending;
  const storeResult = state.ui.askResult;
  const lastTurn = turns.length > 0 ? turns[turns.length - 1]! : null;
  // K2.5: بعد الإيقاف لا busy — الزر يعود mic/send والحقل يبقي ما كُتب.
  const thinking = pending !== null && !(lastTurn?.stopped && pending === lastTurn.question);

  // الجواب يصل إلى المخزن مرة واحدة لكل طلب — يُلحق بدورته (من آخرها
  // تنازلياً: سؤال الإيقاف القديم يلحق دوره لا دورة سؤال أحدث).
  // MICRO-R8 (البند 4): السؤال غير المفهوم — معه إذن فيُرسل نصه وحده
  // فوراً (بلا بطاقة)، وإلا فبطاقة الإذن أول مرة، أو أقرب الأسئلة بعد
  // رفض سابق، أو «المساعد الذكي متوقف».
  const answeredRef = useRef<{ q: string; done: boolean } | null>(null);
  /* MICRO-R8 (البند 4): مؤقت المساعد يقرأ أحدث حالة — الإذن للحساب
     (settingsEdits.assistant) يُوقف من «الخصوصية» فيسري الإيقاف فوراً. */
  const latest = useRef({ state, role: askRoleOf(state) });
  useEffect(() => {
    latest.current = { state, role: askRoleOf(state) };
  });
  useEffect(() => {
    if (storeResult === null) return;
    const entry = answeredRef.current;
    if (!entry || entry.done) return;
    entry.done = true;
    const mark: AskTurn['assistant'] =
      storeResult.status === 'unknown'
        ? consentOf(latest.current.state) === 'granted'
          ? 'sending'
          : consentOf(latest.current.state) === 'refused'
            ? 'refused'
            : consentOf(latest.current.state) === 'stopped'
              ? 'stopped'
              : 'consent'
        : undefined;
    writeSession(attachResult(session, entry.q, storeResult, mark));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- الحالة تُقرأ أحدثها عبر latest
  }, [storeResult]);

  const role = askRoleOf(state);
  // MICRO-R8 (البند 5): المشروع الفارغ أو بلا مشروع — لا رقم قبل أول حركة تصنعه
  const stage = stageOf(state);
  const assistantTimer = useRef<number | null>(null);
  useEffect(() => () => {
    if (assistantTimer.current !== null) window.clearTimeout(assistantTimer.current);
  }, []);
  // ما سيجيب به المساعد: أمثلة ثابتة من الحالة والمفاتيح — لا شبكة
  const assistantReplyOf = (text: string): AssistantReply => {
    const now = latest.current;
    const reply = assistantReply(text, now.state, {
      // C15: جهاز بلا إنترنت — والمحاكاة المحلية (أسئلة المشروع) تعمل
      offline: typeof navigator !== 'undefined' && navigator.onLine === false,
      fail: now.state.toggles?.assistantFail ?? false,
      sentToday: sentToday(),
    }, now.role);
    if (reply.kind !== 'offline') countSent();
    return reply;
  };
  const scheduleAssistantReply = (text: string) => {
    if (assistantTimer.current !== null) window.clearTimeout(assistantTimer.current);
    assistantTimer.current = window.setTimeout(() => {
      assistantTimer.current = null;
      const open = currentSession().open;
      const i = open.findIndex((turn) => turn.assistant === 'sending' && turn.question === text);
      if (i < 0) return;
      // الإيقاف من «الخصوصية» يسري فوراً (قاعدة 5)
      if (consentOf(latest.current.state) !== 'granted') {
        patchTurn(i, (turn) => ({ ...turn, assistant: 'stopped' }));
        return;
      }
      patchTurn(i, (turn) => ({ ...turn, assistant: assistantReplyOf(text) }));
    }, ASSISTANT_SEND_MS);
  };
  // دورة تنتظر المساعد (مع إذن سابق، أو بعد «أرسل السؤال» أو «شغّل»): يُرسل نصها وحده
  useEffect(() => {
    const waiting = session.open.find((turn) => turn.assistant === 'sending');
    if (waiting === undefined || assistantTimer.current !== null) return;
    scheduleAssistantReply(waiting.question);
  });
  // R4-42: المورد بلا مشروع (القرار 50) — اسم عمله في سطر الرأس الأول.
  const SUPPLIER_BUSINESS_NAME = 'مخبز الأصيل للجملة';
  const projectName =
    role === 'supplier'
      ? SUPPLIER_BUSINESS_NAME
      : stage === 'none'
        ? 'اسأل مايكرو'
        : PROJECTS.find((pr) => pr.id === state.project)?.name ?? 'مايكرو';
  /* §2.1 (MICRO-ASK-CHAT-1.0): الرأس سطران — المشروع (label-strong) في
   * الأول، وتحته «من: {الشاشة التي فُتحت منها المحادثة}». */
  const screenName = SCREEN_NAMES[state.ui.screen as keyof typeof SCREEN_NAMES] ?? projectName;
  const contextLabel = projectName;
  // N05: بلا مشروع — الرأس «اسأل مايكرو / بلا مشروع»
  const contextCaption = stage === 'none' ? 'بلا مشروع' : `من: ${screenName}`;
  const hidden = state.amountsHidden;

  /** تحويل رسالة إلى المحرك بعد مغادرة الرحلة — سؤال الرحلة يبقى نصاً
   *  (§4.1 «غيّر الموضوع»)، والجواب يجيء كأي إرسال. */
  const divertToEngine = (q: string) => {
    answeredRef.current = { q, done: false };
    dispatch({ type: 'ui/askSubmit', question: q });
  };

  /** وصل عقدة الرحلة إلى دورتها (آخر دورة) بعد مهلة التفكير — لا عقدة
   *  لو أُوقفت الإجابة أو غادر المستخدم الرحلة (المخزن الحي هو الحكم).
   *  المؤقت يقرأ جلسة الوحدة الحالية (currentSession) لا لقطة الرسم. */
  const scheduleJourneyNode = (build: () => AskJourneyNode) => {
    window.setTimeout(() => {
      if (!askJourneyLive().thinking) return;
      const open = currentSession().open;
      const last = open[open.length - 1];
      if (!last || last.stopped) {
        journeyAbort();
        return;
      }
      patchTurn(open.length - 1, (t) => ({ ...t, journey: build() }));
      journeyThinkingDone();
    }, JOURNEY_THINK_MS);
  };

  /** مطابقة اسم مذكور باسم دين كامل (أبو محمد → أبو محمد (محل النور…)). */
  const matchesDebtParty = (said: string, party: string): boolean => {
    const bare = (s: string) => normalize(s).replace(/[()]/g, ' ').replace(/\s+/g, ' ').trim();
    const full = bare(party);
    const saidN = bare(said);
    if (full === saidN || full.startsWith(`${saidN} `)) return true;
    const head = full.split('(')[0]!.trim();
    return head === saidN || head.startsWith(`${saidN} `);
  };

  /** ديون الطرف المفتوحة المطابقة (بند 2) — بالاتجاه، الأقدم أولاً:
   *  «أكثر من دين للاسم: الأقدم أولاً، ويقول ذلك». */
  const openDebtsOf = (draft: Pick<AskJourneyDraft, 'kind' | 'party'>) => {
    if ((draft.kind !== 'collect' && draft.kind !== 'settle') || draft.party == null) return [];
    const side = draft.kind === 'collect' ? 'forYou' : 'againstYou';
    return state.debts
      .filter((d) => !d.settled && d.remaining > 0 && d.side === side && matchesDebtParty(draft.party!, d.party))
      .slice()
      .sort((a, b) => a.since.localeCompare(b.since) || a.id.localeCompare(b.id));
  };

  /** رأس الاسم بلا القوس («أبو محمد» من «أبو محمد (محل النور…)») —
   *  لما يقوله مايكرو عن الطرف. */
  const bareHead = (party: string): string => party.split('(')[0]!.trim();

  /** حل اسم الطرف إلى اسم الدين المفتوح الكامل (بند 2: فعل reducer
   *  يقارن بالاسم الحرفي — «أبو محمد» يصل «أبو محمد (محل النور…)»،
   *  وأكثر من دين للاسم يُحل إلى أقدمها). */
  const resolveDebtParty = (draft: AskJourneyDraft): AskJourneyDraft => {
    const open = openDebtsOf(draft);
    return open.length > 0 ? { ...draft, party: open[0]!.party } : draft;
  };

  /** ديون الحالة بصيغة المحلّل (بند 2): المفتوح «لك» والمفتوح «عليك». */
  const regDebts = (): RegDebts => ({
    forYou: state.debts.filter((d) => !d.settled && d.remaining > 0 && d.side === 'forYou').map((d) => ({ party: d.party, remaining: d.remaining })),
    againstYou: state.debts.filter((d) => !d.settled && d.remaining > 0 && d.side === 'againstYou').map((d) => ({ party: d.party, remaining: d.remaining })),
  });

  /** أزرار جواب الخطوة (§4.1) بحسب الفعل (1ح):
   *  الصناديق للبيع/التحصيل/السداد [الكاش][الحساب]، وللمصروف معها
   *  [من مالي الشخصي]؛ النوع من EXPENSE_CATEGORIES الأكثر استعمالاً ثم
   *  [نوع آخر]؛ الطرف من أصحاب الديون المفتوحة (تحصيل «لك»/سداد «عليك»)؛
   *  «على الحساب» [الحساب البنكي][دين] (1هـ). */
  const replyOptionsFor = (step: 'party' | 'fund' | 'category' | 'account', kind?: AskJourneyKind): string[] => {
    if (step === 'fund') {
      const names = FUNDS.map((f) => f.name);
      return kind === 'expense' ? [...names, JOURNEY_TEXTS.personal] : names;
    }
    if (step === 'category') {
      // الأكثر استعمالاً أولاً (1ح) من تصنيفات حركات المصروف الحية.
      const used = new Map<ExpenseCategory, number>();
      for (const m of state.movements) {
        if (m.saved && m.type === 'out' && m.category) used.set(m.category as ExpenseCategory, (used.get(m.category as ExpenseCategory) ?? 0) + 1);
      }
      const ranked = EXPENSE_CATEGORIES
        .filter((c) => c.value !== 'sale_delivery')
        .slice()
        .sort((a, b) => (used.get(b.value as ExpenseCategory) ?? 0) - (used.get(a.value as ExpenseCategory) ?? 0))
        .slice(0, 4)
        .map((c) => c.label);
      return [...ranked, JOURNEY_TEXTS.anotherType];
    }
    if (step === 'account') return [JOURNEY_TEXTS.accountBank, JOURNEY_TEXTS.accountDebt];
    // الطرف: أصحاب الديون المفتوحة بالاتجاه (بند 2).
    const side = kind === 'settle' ? 'againstYou' : 'forYou';
    const parties = [...new Set(regDebts()[side].map((d) => d.party.split('(')[0]!.trim()))].slice(0, 4);
    return parties;
  };

  /** ما يقوله مايكرو بعد جواب خطوة عمِل: السؤال التالي الناقص أو البطاقة
   *  (لقطة المسودة الحية مع العقدة — العرض مستقل عن المخزن بعدها). */
  const afterStepAnswer = () => {
    const liveJourney = askJourneyLive();
    const draft = liveJourney.draft;
    if (draft === null) return;
    const step = nextJourneyStep(draft);
    if (step === null) {
      scheduleJourneyNode(() => ({ kind: 'card', text: reviewTextOf(draft.kind), card: 'pending', draft }));
    } else {
      scheduleJourneyNode(() => ({
        kind: 'question',
        step,
        text: journeyQuestionText(step, draft.kind),
        ...(step === 'amount' ? {} : { options: replyOptionsFor(step, draft.kind) }),
      }));
    }
  };

  /** بداية الرحلة: نية التسجيل من الرسالة (parse.ts — الأنواع السبعة) —
   *  الناقص يُسأل بعد التفكير، أو البطاقة مباشرة إن اكتملت من كلام
   *  المستخدم نفسه. وعمليتان برسالة (1ز): «هاتان عمليتان» أولاً. */
  const startJourney = (draft: AskJourneyDraft, message: string, twoOps: boolean) => {
    appendUserTurn(message);
    journeyStart(resolveDebtParty(draft));
    setAmountKeyboard(false);
    const announce = twoOps ? JOURNEY_TEXTS.twoOps : null;
    const step = nextJourneyStep(draft);
    if (step === null) {
      scheduleJourneyNode(() => ({
        kind: 'card',
        text: (announce ? `${announce} ${reviewTextOf(draft.kind)}` : reviewTextOf(draft.kind)),
        card: 'pending',
        draft,
      }));
    } else {
      scheduleJourneyNode(() => ({
        kind: 'question',
        step,
        text: announce ? `${announce} ${journeyQuestionText(step, draft.kind)}` : journeyQuestionText(step, draft.kind),
        ...(step === 'amount' ? {} : { options: replyOptionsFor(step, draft.kind) }),
      }));
    }
  };

  /** جواب خطوة منتظرة — من زر أو كتابة (1ح): القيمة تُقرأ من الجواب،
   *  وسؤال جديد يدير الرسالة إلى المحرك، وما لا يحمل قيمة يُعاد سؤاله
   *  (لا بيانات مخترعة ولا قفز فوق ناقص). الخطوات الجديدة: النوع (من
   *  التصنيفات أو كلام المستخدم)، والحساب أم دين (1هـ)، والطرف من
   *  أصحاب الديون (بند 2). */
  const answerJourneyStep = (answer: string) => {
    const draft = journey.draft;
    if (draft === null) return;
    const divertIfQuestion = () => {
      appendUserTurn(answer);
      journeyAbort();
      divertToEngine(answer);
    };
    if (journey.step === 'amount') {
      const fils = parseAmountFils(answer);
      if (fils !== null) {
        appendUserTurn(answer);
        setAmountKeyboard(false); // الخطوة تجاوزت المبلغ
        journeyAnswer({ amount: fils });
        afterStepAnswer();
      } else if (looksLikeNewQuestion(answer)) {
        divertIfQuestion();
      } else {
        appendUserTurn(answer);
        journeyAnswer({});
        scheduleJourneyNode(() => ({
          kind: 'question',
          step: 'amount',
          text: journeyQuestionText('amount', draft.kind),
        }));
      }
      return;
    }
    if (journey.step === 'category') {
      const hit = EXPENSE_CATEGORIES.find((c) => c.label === answer || c.label === answer.trim());
      const personal = answer.includes('شخصي');
      if (answer === JOURNEY_TEXTS.anotherType) {
        // «نوع آخر» يفتح ورقة التصنيفات كلها (قائمة طويلة §4.4).
        appendUserTurn(answer);
        setCategorySheet(true);
        return;
      }
      if (hit && !personal) {
        appendUserTurn(answer);
        // اختيار المستخدم نفسه: ليست تخميناً — بلا «تأكّد منه».
        journeyAnswer({ category: hit.value as ExpenseCategory, categoryGuessed: false });
        afterStepAnswer();
      } else if (looksLikeNewQuestion(answer)) {
        divertIfQuestion();
      } else {
        appendUserTurn(answer);
        journeyAnswer({});
        scheduleJourneyNode(() => ({
          kind: 'question',
          step: 'category',
          text: journeyQuestionText('category', draft.kind),
          options: replyOptionsFor('category'),
        }));
      }
      return;
    }
    if (journey.step === 'account') {
      // 1هـ: الحساب البنكي (صندوق account) أو دين (النموذج الكامل).
      if (answer === JOURNEY_TEXTS.accountBank) {
        appendUserTurn(answer);
        journeyAnswer({ fund: 'account', credit: 'none' });
        afterStepAnswer();
      } else if (answer === JOURNEY_TEXTS.accountDebt) {
        appendUserTurn(answer);
        // دين: النموذج الكامل ومعه ما كُتب (1و) — نموذج الفعل نفسه
        // (بيع بالدين: ورقة الحركة «بيع أو طلب»). جملة مايكرو تلحق
        // دورتها نصاً (لا انتظار عليها — الرحلة انتهت).
        dispatch({ type: 'ui/openSheet', id: draft.kind === 'sale' ? 'movement:sale' : 'movement:expense' });
        const open = currentSession().open;
        patchTurn(open.length - 1, (t) => ({
          ...t,
          journey: { kind: 'question', step: 'account', text: 'هذه تحتاج النموذج الكامل — فتحته لك بما كتبت.' },
        }));
        journeyAbort();
        return;
      } else if (looksLikeNewQuestion(answer)) {
        divertIfQuestion();
      } else {
        appendUserTurn(answer);
        journeyAnswer({});
        scheduleJourneyNode(() => ({
          kind: 'question',
          step: 'account',
          text: journeyQuestionText('account', draft.kind),
          options: replyOptionsFor('account'),
        }));
      }
      return;
    }
    if (journey.step === 'fund') {
      const personal = answer.trim() === JOURNEY_TEXTS.personal;
      const fund = fundIdFromText(answer);
      if (fund !== null || personal) {
        appendUserTurn(answer);
        journeyAnswer({ fund: personal ? 'personal' : fund });
        afterStepAnswer();
      } else if (looksLikeNewQuestion(answer)) {
        divertIfQuestion();
      } else {
        appendUserTurn(answer);
        journeyAnswer({});
        scheduleJourneyNode(() => ({
          kind: 'question',
          step: 'fund',
          text: journeyQuestionText('fund', draft.kind),
          options: replyOptionsFor('fund', draft.kind),
        }));
      }
      return;
    }
    // party (تحصيل/سداد — بند 2): جواب اسم من أصحاب الديون أو كلامه.
    if (looksLikeNewQuestion(answer)) {
      divertIfQuestion();
      return;
    }
    appendUserTurn(answer);
    // بند 2: الجواب من أصحاب الديون يُحل إلى اسم الدين الكامل؛ واسم
    // بلا دين مفتوح — يقولها ويعرض النموذج الكامل، لا ينشئ ديناً.
    if (openDebtsOf({ kind: draft.kind, party: answer }).length === 0) {
      dispatch({ type: 'ui/openSheet', id: draft.kind === 'collect' ? 'movement:collect' : 'movement:pay' });
      const open = currentSession().open;
      patchTurn(open.length - 1, (t) => ({
        ...t,
        journey: {
          kind: 'question',
          step: 'party',
          text: `لا دين مفتوح عند ${bareHead(answer)} — فتحت لك ${draft.kind === 'collect' ? 'نموذج التحصيل' : 'نموذج السداد'} الكامل بما كتبت.`,
        },
      }));
      journeyAbort();
      return;
    }
    journeyAnswer({ party: resolveDebtParty({ ...draft, party: answer }).party });
    afterStepAnswer();
  };

  /** §4.1: الجواب من الأزرار — الشكل المختار يعزف 200 ثم يصير القيمة
   *  رسالة المستخدم (النبضة ملك المكوّن حتى التبديل). أزرار الاستيضاح
   *  (نعم/لا والدين/عملية جديدة) تجيب الاستيضاح نفسه (1أ/1ب). */
  const onReplyPress = (label: string) => {
    if (replyBeat.current !== null) return;
    replyBeat.current = window.setTimeout(() => {
      replyBeat.current = null;
      if (journey.clarify !== null) {
        answerClarify(label);
        return;
      }
      answerJourneyStep(label);
    }, 200);
  };

  /** §5.3 التعديل بالكتابة: «خليها 8» / «من الحساب» — البطاقة نفسها
   *  تنتقل إلى آخر المحادثة بقيمتها الجديدة (لا نسختان: العقدة
   *  القديمة تُجرّد بطاقتها ويبقى وصفها نصاً كما في النموذج —
   *  o.remove() يحذف البطاقة وحدها). سؤال جديد يتركها «تُركت»
   *  (held) ويدير الرسالة للمحرك. */
  const journeyWrittenEdit = (q: string) => {
    const amount = parseAmountFils(q);
    const fund = fundIdFromText(q);
    let cardIndex = -1;
    for (let i = turns.length - 1; i >= 0; i -= 1) {
      const node = turns[i]!.journey;
      if (node?.kind === 'card' && (node.card === 'pending' || node.card === 'failed' || node.card === 'offline')) {
        cardIndex = i;
        break;
      }
    }
    if (amount === null && fund === null) {
      appendUserTurn(q);
      if (cardIndex >= 0) setCardStateAt(cardIndex, 'held');
      journeyAbort();
      divertToEngine(q);
      return;
    }
    appendUserTurn(q);
    journeyEditByWriting({ ...(amount !== null ? { amount } : {}), ...(fund !== null ? { fund } : {}) });
    const draft = askJourneyLive().draft;
    if (draft === null) return;
    if (cardIndex >= 0) {
      // وصف الدورة القديمة يظهر بلا بطاقته (kind: 'card'، card: null)
      // — الكلام باق والبطاقة الراحلة، كما في النموذج.
      patchTurn(cardIndex, (t) => {
        const node = t.journey;
        if (node?.kind !== 'card') return t;
        return { ...t, journey: { ...node, card: null } };
      });
    }
    scheduleJourneyNode(() => ({ kind: 'card', text: JOURNEY_TEXTS.edited, card: 'pending', draft }));
  };

  /** فعل الحفظ بحسب النوع (ك7/ك8: فعل واحد): البيع حركة sale، والمصروف
   *  من صندوق حركة expense بتصنيفه (ومن مالي الشخصي نموذج المصروف —
   *  إيداع+مصروف بمعاملة واحدة)، والتحصيل والسداد بأفعال reducer
   *  الموجودة (form/collectPay — لا حساب ثانياً: بند 2). */
  const actionOf = (draft: AskJourneyDraft):
    | { kind: 'movement'; input: MovementInput }
    | { kind: 'form/collectPay'; direction: 'collect' | 'pay'; input: object }
    | { kind: 'form/expense'; input: object } => {
    const amount = draft.amount!;
    if (draft.kind === 'sale') {
      return {
        kind: 'movement',
        input: {
          type: 'in' as const, op: 'sale' as const, fund: draft.fund as FundId,
          amount, party: draft.party ?? null, note: draft.note, date: draft.date,
        },
      };
    }
    if (draft.kind === 'collect' || draft.kind === 'settle') {
      return {
        kind: 'form/collectPay',
        direction: draft.kind === 'collect' ? 'collect' : 'pay',
        input: {
          direction: draft.kind === 'collect' ? 'collect' : 'pay',
          party: draft.party ?? '',
          prior: false,
          amount,
          fund: draft.fund as FundId,
          date: draft.date ?? SIM_TODAY,
          note: draft.kind === 'collect' ? 'تحصيل' : 'سداد',
        },
      };
    }
    if (draft.fund === 'personal') {
      return {
        kind: 'form/expense',
        input: {
          amount, category: (draft.category ?? 'other') as ExpenseCategory, deliveryCost: 0,
          payKind: 'full' as const, source: 'personal' as const, supplier: draft.party ?? '',
          date: draft.date ?? SIM_TODAY, note: draft.note,
        },
      };
    }
    return {
      kind: 'movement',
      input: {
        type: 'out' as const, op: 'expense' as const, category: draft.category ?? undefined,
        fund: draft.fund as FundId, amount, party: draft.party ?? null,
        note: draft.note, date: draft.date,
      },
    };
  };

  /** تنفيذ فعل واحد في الموزّع (لا هبوط — الهبوط يستهلكه onClosed بعد
   *  اكتمال خروج المحادثة: ك10). التحصيل والسداد عبر form/collectPay. */
  const dispatchAction = (action: ReturnType<typeof actionOf>, movementId: string) => {
    if (action.kind === 'movement') {
      dispatch({ type: 'movement/save', input: action.input });
    } else if (action.kind === 'form/collectPay') {
      dispatch({ type: 'form/collectPay', input: action.input as never });
    } else {
      dispatch({ type: 'form/expense', input: action.input as never });
    }
    void movementId;
  };

  /** §5.3/ك7/ك8: «تأكيد» — لا شيء قبله، والزر وحده يؤكد، وفعل واحد في
   *  الموزّع (عملية واحدة والرصيم يتغير مرة). الفشل من مفتاح saveError
   *  في لوحة المحاكاة (ك12): المحادثة لا تُغلق والبيانات كما هي.
   *  وعمليتان برسالة (1ز): الأولى تنطوي إيصالاً وتُنفَّذ، والثانية
   *  تبدأ رحلتها — والمحادثة مفتوحة حتى تنتهي. */
  const confirmJourney = (turnIndex: number, draft: AskJourneyDraft) => {
    if (draft.amount === null || draft.fund === null) return;
    if (state.toggles.offline) return; // وضع offline يمنع الزر أصلاً (§5.3).
    // بند 2: مبلغ أكبر من المتبقي — لا يُحفظ؛ يقول المتبقي ويسأل
    // المبلغ ثانية (وضع المبلغ في المربع — §4.2).
    const over = overRemainingOf(draft);
    if (over !== null) {
      const ask = draft.kind === 'collect' ? JOURNEY_TEXTS.askAmountCollect : JOURNEY_TEXTS.askAmountSettle;
      patchTurn(turnIndex, (t) => ({
        ...t,
        journey: {
          kind: 'question',
          step: 'amount',
          text: `المتبقي عند ${bareHead(draft.party ?? '')} ${moneyText(over.total)} د. ${ask}`,
        },
      }));
      journeyAnswer({ amount: null });
      journeyThinkingDone();
      return;
    }
    setCardStateAt(turnIndex, 'sending');
    window.setTimeout(() => {
      if (state.toggles.saveError) {
        // ك12: «لم يكتمل الحفظ. لم يتغير شيء في أرقامك.»
        setCardStateAt(turnIndex, 'failed');
        return;
      }
      // §6 خطوة 1: الخادم أجاب — البطاقة تنطوي إلى الإيصال (خطوة 2).
      const action = actionOf(draft);
      const movementId = nextJourneyMovementId(state.movements);
      setCardStateAt(turnIndex, 'saved', movementId);
      const next = draft.queue[0] ?? null;
      if (next) {
        // 1ز: الأولى نُفِّذت (إيصالها يحملها)، والثانية تبدأ فوراً —
        // المحادثة مفتوحة حتى تنتهي (لا هبوط بعد الأولى). الإلحاق من
        // الجلسة الحية (لا لقطة الرسم) كي لا يُكتب فوق حالة «saved»
        // التي وُضعت للتو في دورة الأولى.
        dispatchAction(action, movementId);
        const second = resolveDebtParty(journeyDraftFromReg(next));
        journeyStart(second);
        setAmountKeyboard(false);
        const base = currentSession();
        commit([...base.open, { question: next.raw ?? next.note, result: null, stopped: false }]);
        const step = nextJourneyStep(second);
        scheduleJourneyNode(() =>
          step === null
            ? { kind: 'card', text: `${JOURNEY_TEXTS.secondOp} ${reviewTextOf(second.kind)}`, card: 'pending', draft: second }
            : {
                kind: 'question',
                step,
                text: `${JOURNEY_TEXTS.secondOp} ${journeyQuestionText(step, second.kind)}`,
                ...(step === 'amount' ? {} : { options: replyOptionsFor(step, second.kind) }),
              });
        return;
      }
      journeyArmLanding({
        action: action as never,
        movementId,
        title: titleOf(draft.kind),
        label: toastLabelOf(draft.kind),
        undoneLabel: undoneLabelOf(draft.kind),
      });
      journeyAbort(); // الرحلة انتهت — الإيصال يحمل بياناته بنفسه.
      // §6 خطوة 2: ثبات الإيصال (receipt-hold) ثم الهبوط — المحادثة
      // تنزل معتمة بخروج الورقة نفسه (exit.lg — 81و: لا تلاشٍ متقاطع).
      window.setTimeout(() => panelRef.current?.close?.(), JOURNEY_RECEIPT_HOLD_MS);
    }, JOURNEY_SAVE_MS);
  };

  /** زر البطاقة الأول بحسب حالتها: «تأكيد» (وأعد المحاولة) أو «تم» في
   *  التعديل، و«افتحها» على إيصال «تُركت» (§5.3). */
  const onCardPrimary = (turnIndex: number, node: CardNode) => {
    if (node.card === 'editing') {
      // «تم»: قيمة المحرر تهبط على المسودة (الحية والعقدة معاً).
      const amount = editAmount.current !== null ? parseAmountFils(editAmount.current) : null;
      journeyDraftPatch({ ...(amount !== null ? { amount } : {}) });
      const liveDraft = askJourneyLive().draft;
      if (liveDraft !== null) patchTurnCard(turnIndex, (n) => ({ ...n, card: 'pending', draft: liveDraft }));
      editAmount.current = null;
      editSnapshot.current = null;
      return;
    }
    if (node.card === 'held') {
      journeyCardReopen();
      setCardStateAt(turnIndex, 'pending');
      return;
    }
    confirmJourney(turnIndex, node.draft);
  };

  /** «تعديل» (§5.3): لقطة ما قبله للتراجع، وكل صف يفتح أداته. */
  const onCardEdit = (turnIndex: number, node: CardNode) => {
    editSnapshot.current = node.draft;
    editAmount.current = null;
    setCardStateAt(turnIndex, 'editing');
  };

  /** «إلغاء» — وفي التعديل «تراجع عن التعديل»: المسودة تعود كما كانت. */
  const onCardCancel = (turnIndex: number, node: CardNode) => {
    if (node.card === 'editing') {
      const restore = editSnapshot.current ?? node.draft;
      journeyDraftPatch(restore);
      patchTurnCard(turnIndex, (n) => ({ ...n, card: 'pending', draft: restore }));
      editSnapshot.current = null;
      editAmount.current = null;
      return;
    }
    setCardStateAt(turnIndex, 'cancelled');
    journeyAbort();
  };

  /** «تراجع» الإيصال (§5.4) — ك11: من Toast ومن الإيصال سواء. */
  const onCardUndo = (node: CardNode) => {
    if (node.savedId === undefined) return;
    undoJourneySave(dispatch, node.savedId, undoneLabelOf(node.draft.kind));
  };

  /** جواب الاستيضاح (1أ/1ب): «نعم» تبدأ رحلة النية، و«لا» تنهيه بكلمة،
   *  و«على الدين»/«عملية جديدة» يحسمان نية الدين (على الدين: التحصيل
   *  على دينه والسداد ديناً؛ عملية جديدة: قبضة = بيع جديد بذلك الطرف،
   *  ودفعة = مصروف بمزوّده). */
  const answerClarify = (answer: string) => {
    const clarify = journey.clarify;
    if (clarify === null) return;
    appendUserTurn(answer);
    if (clarify.question === 'bare-type') {
      if (answer === JOURNEY_TEXTS.clarifyYes) {
        const draft = resolveDebtParty(journeyDraftFromReg(clarify.op));
        journeyClarifyDone();
        journeyStart(draft);
        setAmountKeyboard(false);
        const step = nextJourneyStep(draft);
        scheduleJourneyNode(() =>
          step === null
            ? { kind: 'card', text: reviewTextOf(draft.kind), card: 'pending', draft }
            : {
                kind: 'question',
                step,
                text: journeyQuestionText(step, draft.kind),
                ...(step === 'amount' ? {} : { options: replyOptionsFor(step, draft.kind) }),
              });
        return;
      }
      journeyClarifyDone();
      journeyAbort();
      const open = currentSession().open;
      patchTurn(open.length - 1, (t) => ({ ...t, journey: { kind: 'question', step: 'party', text: 'حسناً.' } }));
      return;
    }
    // الدين أم عملية جديدة (1ب).
    const op = clarify.op;
    let resolved: RegOp;
    if (answer === JOURNEY_TEXTS.accountDebt) {
      resolved = { ...op, kind: op.kind === 'collect' ? 'collect' : 'settle', debtAmbiguous: false, queue: [] };
    } else {
      resolved = {
        ...op,
        kind: op.kind === 'collect' ? 'sale' : 'expense',
        debtAmbiguous: false,
        queue: [],
      };
    }
    journeyClarifyDone();
    const draft = resolveDebtParty(journeyDraftFromReg(resolved));
    journeyStart(draft);
    setAmountKeyboard(false);
    const step = nextJourneyStep(draft);
    scheduleJourneyNode(() =>
      step === null
        ? { kind: 'card', text: reviewTextOf(draft.kind), card: 'pending', draft }
        : {
            kind: 'question',
            step,
            text: journeyQuestionText(step, draft.kind),
            ...(step === 'amount' ? {} : { options: replyOptionsFor(step, draft.kind) }),
          });
  };

  /* MICRO-R8 (البند 5): زر الجواب في المشروع الفارغ أو بلا مشروع — يصنع
     البيانات نفسها: رحلة «سجّل…» في المحادثة، أو ورقة طلب جديد، أو شاشة
     (المالية لـ«اكتب كم معك»، وإنشاء المشروع لـ«أنشئ مشروعك»). */
  const runStageAction = (action: StageAction) => {
    switch (action.target) {
      case 'journey:sale':
        send('سجّل بيع');
        return;
      case 'journey:expense':
        send('سجّل مصروف');
        return;
      case 'newOrder':
        dispatch({ type: 'ui/openSheet', id: `newOrder:${state.ui.selectedDate ?? SIM_TODAY}` });
        return;
      case 'screen:finance':
        dispatch({ type: 'ui/navigate', screen: 'finance', kind: 'forward' });
        return;
      case 'screen:quickProject':
        dispatch({ type: 'ui/navigate', screen: 'quickProject', kind: 'forward' });
        return;
    }
  };

  const send = (text: string) => {
    const q = text.trim();
    if (!q || thinking || journey.thinking) return;
    /* MICRO-R6 §4: قبل أن يختفي شعار الوسط — السؤال الأول وحده يأخذه
     * من المحادثة الفارغة — لقطة واحدة لعلامة الجواب الأولى (from)
     * وللعودة إلى الزر عند الإغلاق. الأسئلة التالية بلا from. */
    if (turns.length === 0) {
      const snap = captureMicroLogo(landingRef);
      if (snap) setShot(snap);
    }
    // §5 (القرار 86): أول رسالة صوتية من mic تُرسل تعرض التلميح — الإرسال
    // نفسه هو الشرط (لا ✓: النص يُرسل قبل الظهور).
    voice.markVoiceMessageSent();
    // الرحلة أولاً: بطاقة تنتظر → تعديل بالكتابة؛ استيضاح ينتظر → جوابه
    // (1أ: نعم/لا — 1ب: الدين أم عملية جديدة)؛ سؤال ينتظر → جوابه.
    if (journey.step === 'card') {
      journeyWrittenEdit(q);
      return;
    }
    if (journey.clarify !== null) {
      answerClarify(q);
      return;
    }
    if (journey.step !== 'idle') {
      answerJourneyStep(q);
      return;
    }
    // نية التسجيل (البند 1 — المالك وحده، بقية الأدوار يحفظ المحرك
    // صلاحياتها): parse.ts يفهم الأنواع السبعة، والاستيضاحان أولاً
    // («مبيعات 5» 1أ، والدين أم عملية جديدة 1ب)، ثم فتح الشاشات
    // للثلاث الشخصية والآجل (1و)، ثم الرحلة (بطاقة بعد بطاقة 1ز).
    if (role === 'owner') {
      const intent = parseJourneyIntent(q, regDebts(), SIM_TODAY);
      if (intent) {
        if ('clarify' in intent) {
          appendUserTurn(q);
          journeyClarify(intent.clarify);
          window.setTimeout(() => {
            if (!askJourneyLive().thinking) return;
            const open = currentSession().open;
            const last = open[open.length - 1];
            if (!last || last.stopped) {
              journeyAbort();
              return;
            }
            const text = intent.clarify.question === 'bare-type'
              ? `هل تقصد تسجيل ${kindWordOf(intent.clarify.op.kind)} بـ${moneyText(intent.clarify.op.amount ?? 0)} د؟`
              : `لـ${intent.clarify.op.party ?? ''} دين مفتوح. الدين أم عملية جديدة؟`;
            patchTurn(open.length - 1, (t) => ({
              ...t,
              journey: {
                kind: 'question',
                step: 'party',
                text,
                options: intent.clarify.question === 'bare-type'
                  ? [JOURNEY_TEXTS.clarifyYes, JOURNEY_TEXTS.clarifyNo]
                  : [JOURNEY_TEXTS.accountDebt, 'عملية جديدة'],
              },
            }));
            journeyThinkingDone();
          }, JOURNEY_THINK_MS);
          return;
        }
        const draft = intent.draft;
        // 1و: سحب/إيداع/تحويل يفتح شاشته ومعه المبلغ؛ والآجل («بالدين»)
        // النموذج الكامل ومعه ما كُتب.
        if (draft.kind === 'withdraw' || draft.kind === 'deposit' || draft.kind === 'transfer') {
          appendUserTurn(q);
          const id = draft.kind === 'withdraw' ? 'movement:withdraw' : draft.kind === 'deposit' ? 'movement:deposit' : 'movement:transfer';
          dispatch({ type: 'ui/openSheet', id });
          const open = currentSession().open;
          patchTurn(open.length - 1, (t) => ({
            ...t,
            journey: { kind: 'question', step: 'fund', text: `فتحت لك ${kindWordOf(draft.kind)} بالتاريخ والمبلغ. أكمله هناك.` },
          }));
          return;
        }
        if (draft.credit === 'debt' && draft.kind === 'expense') {
          appendUserTurn(q);
          dispatch({ type: 'ui/openSheet', id: 'movement:expense' });
          const open = currentSession().open;
          patchTurn(open.length - 1, (t) => ({
            ...t,
            journey: { kind: 'question', step: 'fund', text: 'بالدين — هذه تحتاج النموذج الكامل، ففتحته لك بما كتبت.' },
          }));
          return;
        }
        if ((draft.kind === 'collect' || draft.kind === 'settle') && draft.party != null && openDebtsOf(draft).length === 0) {
          // بند 2: اسم بلا دين مفتوح — يقولها ويعرض النموذج الكامل
          // بما كتب، ولا ينشئ ديناً.
          appendUserTurn(q);
          dispatch({ type: 'ui/openSheet', id: draft.kind === 'collect' ? 'movement:collect' : 'movement:pay' });
          const open = currentSession().open;
          patchTurn(open.length - 1, (t) => ({
            ...t,
            journey: {
              kind: 'question',
              step: 'party',
              text: `لا دين مفتوح عند ${bareHead(draft.party!)} — فتحت لك ${draft.kind === 'collect' ? 'نموذج التحصيل' : 'نموذج السداد'} الكامل بما كتبت.`,
            },
          }));
          return;
        }
        startJourney(draft, q, draft.queue.length > 0);
        return;
      }
    }
    appendUserTurn(q);
    answeredRef.current = { q, done: false };
    dispatch({ type: 'ui/askSubmit', question: q });
  };

  const amountNode = (fils: number, direction?: 'in' | 'out'): ReactNode => (
    <Money value={moneyText(fils)} direction={direction} />
  );

  // K2.4/بند 6: أسئلة الاقتراح — بعد كل جواب سؤالان مرتبطان من موضوعه
  // نفسه؛ وتختفي ما دام سؤال أو بطاقة ينتظر (ك3 — وأثناء التسجيل داخل
  // اللوحة). غير المفهوم لا يقترح شيئاً: بند 7 يملك عرضه (استئذان
  // المساعد الذكي أو الصدق أو «يحتاج المساعد الذكي» مع الأقرب).
  const asked = new Set(turns.map((t) => t.question));
  const suggestions =
    !journeyHolds && lastTurn && lastTurn.result !== null && lastTurn.result.status === 'answer' && !thinking
      ? relatedQuestionsOf(lastTurn.question, role)
          .filter((q) => !asked.has(q) || q === lastTurn.question)
          .map((q) => (SUGGESTION_ICONS[q] ? { text: q, icon: SUGGESTION_ICONS[q] } : q))
      : [];

  /* MICRO-R8 (البند 3): بعد اختيار الاسم/المنتج/النوع يُرسل السؤال كاملاً. */
  const pickSent = (text: string) => {
    setPickFor(null);
    setQuestionsSheet(false);
    send(text);
  };

  /* MICRO-R8 (البند 3): سؤال من الـ84 — فيه [اسم]/[منتج]/نوع: قائمة أولاً
     ثم السؤال كامل؛ وبلا أسماء: نصه كما هو. والكلمة التي لا سؤال فيها
     تُرسل إلى مايكرو كما هي (Q11). */
  const askCatalog = (q: Question84) => {
    if (PICK_QUESTIONS.has(q.n) && pickOptionsFor(q, state).length > 0) {
      setPickFor(q);
      return;
    }
    setQuestionsSheet(false);
    send(displayTextOf(q));
  };
  const sendRaw = (text: string) => {
    setQuestionsSheet(false);
    send(text);
  };
  const sheetNeedle = questionsSearch.trim();
  const sheetHits = sheetNeedle === '' ? [] : searchQuestions(sheetNeedle, 84);
  const sheetTopic = openTopic === null ? undefined : TOPICS_84.find((x) => x.topic === openTopic);
  const discovery = role === 'owner' && questionsSheet ? discoveryQuestion(asked) : undefined;

  const onSuggestion = (text: string) => send(text);

  /* MICRO-R8 (البند 4): بطاقة الإذن — «أرسل السؤال» يذكر الإذن للحساب
     (مرة واحدة؛ «الخصوصية» توقفه)، وفقاعة السؤال تأخذ النص المعدَّل بعد
     الإرسال (قاعدة 6)، و«لا ترسل» لا يُسأل بعده ثانية (C12–C13). */
  const [consentDraft, setConsentDraft] = useState<string | null>(null);
  const setConsent = (consent: AssistantConsent) =>
    dispatch({ type: 'settings/apply', patch: { assistant: consent } });
  const sendToAssistant = (i: number, text: string, fromCard: boolean) => {
    patchTurn(i, (turn) => ({ ...turn, question: text, assistant: 'sending', ...(fromCard ? { consentCard: true } : {}) }));
    setConsentDraft(null);
  };
  const onAssistantSend = (i: number, text: string) => {
    setConsent('granted');
    sendToAssistant(i, text, true);
  };
  const onAssistantRefuse = (i: number) => {
    setConsent('refused');
    patchTurn(i, (turn) => ({ ...turn, assistant: 'refused' }));
    setConsentDraft(null);
  };
  const turnOnAssistant = (i: number) => {
    setConsent('granted');
    sendToAssistant(i, currentSession().open[i]!.question, false);
  };

  /* بند 4: أثناء الكتابة — أقرب ثلاثة أسئلة لما كُتب (كلمات الموضوع
   *  بعد تساقط كلمات الصلة — nearestQuestions في المحرك نفسه). */
  const typedNearest = (() => {
    const typed = question.trim();
    if (typed === '' || journeyHolds || thinking || journey.step !== 'idle' || journey.clarify !== null) return [];
    /* MICRO-R8 (البند 3): من حرفين، ثلاثة أسئلة على الأكثر من الـ84 —
       سؤاله وتحته موضوعه — ثم ما بقي من أسئلة الدور القديمة. فحص المنسق
       (31/12): السؤال نفسه قد يأتي من الجدولين فيتكرر (وkey النص نفسه في
       AskPanel يضاعفه ويُبقي القديم فوق الجديد) — كل سؤال مرة واحدة،
       والقائمة للمكتوب الآن وحده، وثلاثة على الأكثر. */
    const from84 = role === 'owner' ? searchQuestions(typed).map((h) => ({ text: displayTextOf(h.q), line: h.topic.topic })) : [];
    const seen = new Set<string>();
    return [...from84, ...nearestQuestions(role, typed).map((q) => (SUGGESTION_ICONS[q] ? { text: q, icon: SUGGESTION_ICONS[q] } : q))]
      .filter((s) => {
        const text = typeof s === 'string' ? s : s.text;
        if (seen.has(text)) return false;
        seen.add(text);
        return true;
      })
      .slice(0, 3);
  })();

  // K2.5: الإيقاف — جواب المحرك أو سؤال رحلة يفكر: ما كُتب يبقي،
  // والدورة تعرض إيقافها («أعد السؤال» يعيد الرسالة نفسها).
  const stopAnswer = () => {
    if (journey.thinking) {
      patchTurn(turns.length - 1, (t) => ({ ...t, stopped: true }));
      journeyAbort();
      return;
    }
    if (!lastTurn) return;
    commit([...turns.slice(0, -1), { ...lastTurn, stopped: true }]);
    dispatch({ type: 'ui/askClear' });
  };

  // K2.6: «محادثة جديدة» تبدأ محادثة فارغة، وصف محادثة سابقة يستعيدها.
  const startNewConversation = () => {
    writeSession({ ...session, open: [], active: null });
    setResumed(null);
    setShot(null);
    setHistoryOpen(false);
    dispatch({ type: 'ui/askClear' });
    journeyAbort();
  };
  const resumeConversation = (record: AskConversationRecord) => {
    writeSession({ ...session, open: [...record.turns], active: record });
    setResumed(record);
    setShot(null);
    setHistoryOpen(false);
    journeyAbort();
  };

  /* ══ القرار 86: محاكاة الصوت (MICRO-ASK-VOICE-1.0) ════════════════════
   *
   * الآلة في voice.ts تملك الجلسة كلها: دخول الضغطة الطويلة (سلاحها
   * من المواضع السبعة عبر askVoiceLongPress) وضغطة mic، والتقارير من
   * صندوق المكتبة، والكلمة تصل كلمة كلمة، وطلب الإذن الأول (حالة 8)،
   * والتلميح مرة واحدة في العمر (حاله في المخزن — المضيف يحفظ).
   * الشاشة توصلها فقط: خواص الصوت إلى AskPanel، والسطر المعلم إلى
   * إرسالها، وطلب الهاتف فوق المحادثة. */
  const voice = useAskVoiceSession({
    scenario: state.toggles.voice,
    script: state.toggles.voiceScript,
    asked: state.askVoice.asked,
    hintDone: state.askVoice.hintDone,
    shortcut: state.askVoice.shortcut,
    offline: state.toggles.offline,
    onAskMark: () => dispatch({ type: 'ask/voiceAsked' }),
    onHintShown: () => dispatch({ type: 'ask/voiceHintShown' }),
    onShortcutUsed: () => dispatch({ type: 'ask/voiceShortcut' }),
    onDeny: () => dispatch({ type: 'toggles/set', patch: { voice: 'deny' } }),
    /* «ألغِ» بعد الضغطة الطويلة يرجع للشاشة السابقة كما تركها (§3):
     * إغلاق الورقة نفسه — الشاشة تحتها لم تُفك فموضع تمريرها ونموذجها
     * غير المحفوظ كما كانا (حالة 18). */
    close: onDismiss,
    keepHeardOnInterrupt: setQuestion,
    fieldValue: () => question,
    amountMode: journey.step === 'amount' && !amountKeyboard,
  });

  /* §3.3: النص الإرشادي بحسب الموقف — قرار 9: الأفعال تعمل فعلاً فالنص
   *  العادي «اسأل أو اطلب…»، وسؤال مايكرو ينتظر «أو اكتب جوابك…» (ومنه
   *  بعد زر keyboard في وضع المبلغ)، والبطاقة «أو اكتب ما تريد تغييره…». */
  const placeholder =
    journey.step === 'card'
      ? JOURNEY_TEXTS.hintCard
      : journey.step !== 'idle'
        ? JOURNEY_TEXTS.hintQuestion
        : JOURNEY_TEXTS.hintNormal;

  /* MICRO-R6 §4: writeFirst=true يكتب الجملة الافتتاحية بخط الجواب
   *  (MicroLogoWrite — play فور وصول الجواب): النص كامل في الصفحة من
   *  أول لحظة (قارئ الشاشة يقرؤه كاملاً والمكان محجوز)، والكشف قصّ
   *  للرسم وحده. ما بعد السطرين يظهر معاً في نهايته فلا ينتظر. */
  /* MICRO-R8 (البند 2): أهداف جواب الـ84 — الشاشات الأربع المعروفة أو فتح
   * كائن (طلب/دين/منتج)؛ والفعل المالي بطاقة مراجعة (قاعدة 2: لا فلوس
   * بضغطة — «دفعتها» و«سجّل تحصيل» و«سدّد» و«رجّع المبلغ» تفتح البطاقة،
   * والحفظ من «تأكيد» فيها وحده). */
  const open84 = (target: string) => {
    if (target.startsWith('screen:')) {
      const screen = target.slice('screen:'.length);
      if (screen === 'finance' || screen === 'indicators' || screen === 'moneyReview' || screen === 'today') {
        dispatch({ type: 'ui/navigate', screen, kind: 'forward' });
      }
      return;
    }
    if (target.startsWith('all:')) return;
    // 703: زر اسم في «أيهما تقصد؟» يسأل سؤاله الكامل
    if (target.startsWith('ask:')) {
      send(target.slice('ask:'.length));
      return;
    }
    // 102: «أضف طلباً» — ورقة طلب جديد كما في زر المشروع الفارغ
    if (target === 'newOrder') {
      dispatch({ type: 'ui/openSheet', id: `newOrder:${state.ui.selectedDate ?? SIM_TODAY}` });
      return;
    }
    dispatch({ type: 'ui/openSheet', id: `object:${target}` });
  };
  const review84 = (label: string, target: string) => {
    const colon = target.indexOf(':');
    const kind = colon < 0 ? '' : target.slice(0, colon);
    const id = colon < 0 ? target : target.slice(colon + 1);
    const debt = kind === 'pay' || kind === 'debt' ? state.debts.find((x) => x.id === id) : undefined;
    const owed = kind === 'collect' ? state.debts.find((x) => x.id === id) : undefined;
    const schedule = state.paymentSchedules.find((x) => target.startsWith(`${x.id}:`));
    if (owed !== undefined) {
      startJourney({ kind: 'collect', note: '', amount: owed.remaining, fund: 'cash', party: owed.party, queue: [] }, `${label} من ${owed.party}`, false);
    } else if (debt !== undefined) {
      startJourney({ kind: 'settle', note: '', amount: debt.remaining, fund: 'cash', party: debt.party, queue: [] }, `${label} لـ${debt.party}`, false);
    } else if (schedule !== undefined) {
      startJourney({ kind: 'settle', note: '', amount: schedule.amount, fund: 'cash', party: schedule.name, queue: [] }, `${label} ${schedule.name}`, false);
    }
  };

  const renderAnswerParts = (result: Extract<AskResult, { status: 'answer' }>, writeFirst = false): ReactNode[] => {
    /* MICRO-R8 (البند 2 — الأشكال التسعة): جواب من الـ84 بجملته المعتمدة
     * (QUESTIONS.md) وتفصيل شكله من Answer84View؛ والجملة التي فيها مبلغ
     * تسقط حين الإخفاء (يبقى الشعار والرقم «—» تحته — X01). */
    const a84 = result.answer84;
    if (a84 !== undefined) {
      const sentences: AskPart[] = [
        { kind: 'answer', inline: a84.sentence },
        ...(a84.nearest === undefined ? [] : [{ kind: 'answer' as const, inline: [{ t: 'word' as const, text: `أقرب ما أعرفه: «${a84.nearest}»` }] }]),
      ];
      const shown = sentences.filter((part) => !(hidden && part.kind === 'answer' && part.inline.some((piece) => piece.t === 'amount' || piece.t === 'decimal')));
      // فحص المنسق 31/12: التفصيل (الرقم والقائمة والرسم) بعرض المحادثة كاملاً
      // تحت سطر الشعار — prop «detail» في AskAnswer من موضع الجواب في الشاشة
      // (renderTurn)، لا في عمود الجملة بجانب الشعار.
      return renderAnswerParts({ status: 'answer', parts: shown }, writeFirst);
    }
    const firstAnswer = writeFirst ? result.parts.findIndex((part) => part.kind === 'answer') : -1;
    return result.parts.map((part, j) => {
      if (part.kind === 'answer') {
        const inline = part.inline.map((piece, k) =>
          piece.t === 'word' ? (
            <span key={k}>{piece.text}</span>
          ) : piece.t === 'amount' ? (
            /* §2.6 (القرار 85): المبلغ داخل الجملة بلون النص — الفعل
               يقول الاتجاه («دفعت 3.000»). ع5 (التصليح 0.20.0):
               العزل LTR للرقم وحده بلا الوحدة — «د» تصل كلمةً من
               المحرك نفسه بعد المبلغ فتضعها اتجاه السطر يسار الرقم
               («د 1,280» لا «1,280 د»)، وكان كتابتها داخل العزل
               يقلبها يمين الرقم ويضاعفها مع كلمة المحرك. */
            <bdi key={k} dir="ltr">{hidden ? '—' : moneyText(piece.fils)}</bdi>
          ) : piece.t === 'pct' ? (
            /* §2.6: النسبة ليست مبلغاً — رقم مجرد بلا «+» ولا إشارة
               («18% أعلى من أمس»): علامة % تأتي من كلمة المحرك
               المجاورة لا من هنا (رُصد حياً: إضافتها هنا تضاعفها). */
            <bdi key={k} dir="ltr">{Math.abs(piece.signed)}</bdi>
          ) : piece.t === 'decimal' ? (
            /* MICRO-R8: الكسر العشري المشتق من المبالغ («6.1 من كل 10») —
               يُخفى مع «إخفاء المبالغ» لأنه يحسب منها. */
            <bdi key={k} dir="ltr">{hidden ? '—' : String(piece.value)}</bdi>
          ) : (
            /* DIAGNOSIS 219 (القناة المستقلة): عدّ المواعيد/الأطراف/
               الحركات/المهام في جزئه المستقل كما المبالغ — لا رقم فوق
               كلمة، والعدد ليس مبلغاً فلا يُخفى مع «إخفاء المبالغ». */
            <bdi key={k} dir="ltr">{piece.n}</bdi>
          ),
        );
        return (
          <p key={j} className="sim-ask-sentence">
            {j === firstAnswer ? (
              /* MICRO-R6 §4: الخط يكتب الجملة الافتتاحية — النص كامل
               * لقارئ الشاشة من أول لحظة والمكان محجوز. */
              <MicroLogoWrite play>{inline}</MicroLogoWrite>
            ) : (
              inline
            )}
          </p>
        );
      }
      if (part.kind === 'computed') {
        return (
          <AskComputedResult
            key={j}
            label="النتيجة"
            value={hidden ? '—' : moneyText(part.fils)}
            /* §2.6: النتيجة وحدها تأخذ لونها — المبلغ ومعناه يُمرّران
               معاً، والمجهول عادي. */
            direction={computedDirectionOf(part.source)}
            trailing="د"
            items={{ caption: part.source, rows: [] }}
          />
        );
      }
      if (part.kind === 'table') {
        /* 79 (§6، ف8): الجدول بلا صندوق — سطر رأس type.caption بلون
            text-secondary، ثم صفوف بحشوة space.8 عمودياً، والقيمة
            type.amount-row في النهاية، وفاصل line-table بين الصفوف.
            §2.6 (القرار 85): صفوف الجدول تأخذ ألوانها من معنى رأسها.
            بند 3 (أمر المالك 30/12/2026): عمود «منذ» (عمر الدين لا
            تاريخ استحقاقه) يُعرض سطراً ثانوياً تحت المبلغ. */
        const tableDirection = tableDirectionOf(part.headers);
        const ageUnder = part.headers[2] === 'منذ';
        return (
          <div key={j} className="sim-ask-table">
            <p className="sim-ask-table-head">{part.headers.join(' · ')}</p>
            <div className="sim-ask-table-rows">
              {part.rows.slice(0, 7).map((row, r) => (
                <div key={r} className="sim-ask-table-row">
                  <span className="sim-ask-table-label">{'text' in row[0]! ? row[0].text : ''}</span>
                  <span className="sim-ask-table-value">
                    {row[1] ? ('amount' in row[1] ? amountNode(row[1].amount, tableDirection) : row[1].text) : undefined}
                    {ageUnder && row[2] && 'text' in row[2] ? (
                      <span className="sim-ask-table-age">{row[2].text}</span>
                    ) : null}
                  </span>
                </div>
              ))}
            </div>
          </div>
        );
      }
      if (part.kind === 'nav') {
        /* 79 (§6، ف5): «اضغط لفتح الكائن» حُذفت — الصف نفسه يُفتح.
         * بند 5 (أمر المالك 30/12/2026): سطر الملخص «يفتح شاشته» —
         * هدف screen: ينقل إليها بلا فعل مالي (دعوة لا صفر). */
        const screen = part.target.startsWith('screen:')
          ? (part.target.slice('screen:'.length) as 'finance' | 'indicators' | 'moneyReview' | 'today')
          : null;
        return (
          <AskNavResult
            key={j}
            label={part.label}
            onPress={() =>
              screen
                ? dispatch({ type: 'ui/navigate', screen, kind: 'forward' })
                : dispatch({ type: 'ui/openSheet', id: `object:${part.target}` })}
          >
            {/* الصف المرئي: بطاقة مكتبة (اسم السطر نفسه) — كانت الرحلة
                ترسم الاسم للقارئ وحده والبطاقة فارغة. */}
            <ObjectCard label={part.label} />
          </AskNavResult>
        );
      }
      /* draft: ك15 — لا مسودة خام في المحاكي؛ نوايا س6/س7 تعترضها طبقة
         الرحلة قبل المحرك فلا يصل هذا الفرع أبداً. */
      return null;
    });
  };

  /** صفوف البطاقة (§5.1/1ح): البند، والكمية، والزبون (اختياري للبيع —
   *  «أضف اسماً» لا «بدون اسم»)، والنوع للمصروف (المخمّن «تأكّد منه»)،
   *  والطرف للتحصيل/السداد (بند 2)، والصندوق (يفتح ورقته في التعديل)،
   *  والتاريخ («مبارح» يظهر بتاريخه لا اليوم). */
  const cardRowsOf = (draft: AskJourneyDraft, turnIndex: number, shown: AskJourneyCardState): AskDraftRow[] => {
    const rows: AskDraftRow[] = [];
    if (draft.kind !== 'collect' && draft.kind !== 'settle') {
      rows.push({ label: JOURNEY_TEXTS.rowNote, value: draft.note || '—' });
      if (draft.quantity != null && draft.quantity > 0) {
        rows.push({ label: JOURNEY_TEXTS.rowQuantity, value: `${draft.quantity / 1000}` });
      }
      if (draft.kind === 'sale') {
        // 1ح: لا سؤال عن الزبون — صف اختياري «أضف اسماً» في البطاقة.
        rows.push(
          draft.party
            ? { label: JOURNEY_TEXTS.rowParty, value: draft.party }
            : { label: JOURNEY_TEXTS.rowParty, value: JOURNEY_TEXTS.addName, onPress: () => setAddNameIndex(turnIndex) },
        );
      }
      if (draft.kind === 'expense' && draft.category) {
        const label = EXPENSE_CATEGORIES.find((c) => c.value === draft.category)?.label ?? '';
        // 1ح: النوع من الوصف — «تأكّد منه» (uncertain) لا يمنع التأكيد.
        rows.push(
          draft.categoryGuessed
            ? { label: JOURNEY_TEXTS.rowCategory, value: label, state: 'uncertain' as const }
            : { label: JOURNEY_TEXTS.rowCategory, value: label },
        );
      }
    } else {
      // التحصيل والسداد (بند 2): الطرف والدين المقصود وباقيه بعده.
      rows.push({ label: JOURNEY_TEXTS.rowPartyCollect, value: draft.party ?? '—' });
      const debtRow = debtRowOf(draft);
      if (debtRow) rows.push(debtRow);
    }
    rows.push({
      label: JOURNEY_TEXTS.rowFund,
      value: draft.fund === 'personal'
        ? JOURNEY_TEXTS.personal
        : FUNDS.find((f) => f.id === draft.fund)?.name,
      ...(shown === 'editing' ? { onPress: () => setFundSheetIndex(turnIndex) } : {}),
    });
    // بند 2: الصندوق تحت الصفر — تحذير في البطاقة، لا مانع.
    if (draft.fund !== null && draft.fund !== 'personal' && fundBalance(state.movements, draft.fund) < 0) {
      rows.push({
        label: 'تنبيه',
        value: `${FUNDS.find((f) => f.id === draft.fund)?.name ?? ''} صار تحت الصفر — راجعه. الحفظ يعمل.`,
      });
    }
    rows.push({ label: JOURNEY_TEXTS.rowDate, value: dateDisplay(draft.date ?? SIM_TODAY) ?? '' });
    return rows;
  };

  /** صف الدين المقصود (بند 2): «الدين: 45.000 د — الباقي 25.000 د بعده»،
   *  وأكثر من دين للاسم يقوله: «90.000 د على دينين — الأقدم أولاً». */
  const debtRowOf = (draft: AskJourneyDraft): AskDraftRow | null => {
    const open = openDebtsOf(draft);
    if (open.length === 0) return null;
    const total = open.reduce((t, d) => t + d.remaining, 0);
    const after = total - (draft.amount ?? 0);
    const count =
      open.length > 1 ? ` على ${open.length === 2 ? 'دينين' : open.length <= 10 ? `${open.length} ديون` : `${open.length} ديناً`} — الأقدم أولاً` : '';
    return {
      label: 'الدين',
      value: `${moneyText(total)} د${count} — الباقي ${after > 0 ? moneyText(after) : '0.000'} د بعده`,
    };
  };

  /** بند 2: المبلغ أكبر من كل المتبقي المفتوح للطرف — لا يُحفظ. */
  const overRemainingOf = (draft: AskJourneyDraft): { total: number } | null => {
    if (draft.amount === null) return null;
    const open = openDebtsOf(draft);
    if (open.length === 0) return null;
    const total = open.reduce((t, d) => t + d.remaining, 0);
    return draft.amount > total ? { total } : null;
  };

  /** الحالة المعروضة: مفتاح offline في اللوحة يجمّد التأكيد (§5.3:
   *  «تأكيد معطّل… وتؤكّدها حين يرجع» — ولا يؤكد وحده أبداً). */
  const cardStateShown = (node: LiveCardNode): AskJourneyCardState =>
    state.toggles.offline && (node.card === 'pending' || node.card === 'editing')
      ? 'offline'
      : node.card;

  /* MICRO-R6 §4: نص عقدة الرحلة يركب AskAnswer في خريطة الدورة (مكان
   *  العلامة الواحدة نفسه)؛ هذان الوكيلان يرسمان ما بعده فقط —
   *  أزرار سؤال مايكرو ما دامت خطوته تنتظر، والبطاقة بحالتها. */
  const renderJourneyReplies = (node: Extract<AskJourneyNode, { kind: 'question' }>, last: boolean) => {
    const waiting = last && journey.step === node.step && !journey.thinking;
    return waiting && node.options ? (
      <AskReplies options={[...node.options]} onPress={onReplyPress} data-sim-ask-replies="" />
    ) : null;
  };
  const renderJourneyCard = (node: LiveCardNode, turnIndex: number) => {
    const draft = node.draft;
    const shown = cardStateShown(node);
    return (
      <>
        <AskDraftCard
          title={titleOf(draft.kind)}
          /* §5.1: «أيقونة 20» في رأس البطاقة — الافتراضي 24 (BRIEF
           * 23.23) يزحزح العنوان 4 بكسل عن نموذج الرحلة. التحصيل
           *  والسداد بأيقونة الفعل نفسه. */
          icon={
            draft.kind === 'expense' || draft.kind === 'settle' ? <OpExpenseIcon size={20} /> : <OpSaleIcon size={20} />
          }
          value={draft.amount === null ? undefined : draft.amount / 1000}
          direction={journeyDirectionOf(draft.kind)}
          rows={cardRowsOf(draft, turnIndex, shown)}
          state={shown}
          /* §5.4: سطر الإيصال «حُفظ · الكاش» — مكان الفعل عندها وحدها. */
          note={shown === 'saved' ? FUNDS.find((f) => f.id === draft.fund)?.name : undefined}
          onChange={(v) => {
            editAmount.current = v;
          }}
          onPress={
            shown === 'saved'
              ? node.savedId !== undefined
                ? /* §5.4: ضغط الإيصال يفتح الحركة نفسها. */
                  () => dispatch({ type: 'ui/openSheet', id: `object:${node.savedId}` })
                : undefined
              : shown === 'pending' || shown === 'failed' || shown === 'editing' || shown === 'held'
                ? () => onCardPrimary(turnIndex, node)
                : undefined
          }
          onEdit={
            shown === 'pending' || shown === 'failed' || shown === 'offline'
              ? () => onCardEdit(turnIndex, node)
              : undefined
          }
          onCancel={() => onCardCancel(turnIndex, node)}
          onUndo={shown === 'saved' ? () => onCardUndo(node) : undefined}
          data-sim-ask-card=""
        />
      </>
    );
  };

  return (
    <>
      <AskPanel
        ref={panelRef as unknown as Ref<HTMLDivElement>}
        label={contextLabel}
        caption={contextCaption}
        /* MICRO-R6 §3/§4 — رحلة الفتح: شعار الوسط يهبط من شعار الزر
           (from=علامة الشريط) فيصل عند 400 ثم تكمل «start» حتى 1060
           (الوصول في النموذج رحلة، لا ظهوراً في مكانه). كانت الرحلة
           غائبة: landingFrom لا يُمرَّر فلا جسم انتقال عند الفتح
           (رصد قياس الطبقة المتحركة: صفر إطار في 12 — أمر المالك
           27/12 الجزء 2). */
        landingFrom={askMarkRef}
        value={question}
        state={state.toggles.offline ? 'offline' : 'idle'}
        onChange={setQuestion}
        onSend={send}
        onDismiss={() => {
          /* MICRO-R6 §4 (إغلاق المحادثة): الشعار يعود إلى الزر — اللقطة
           * الحية لحظة الإغلاق (شعار الوسط إن كانت المحادثة فارغة، وإلا
           * لقطة السؤال الأول) تُسلّم إلى AskButton عبر الحالة فتلعب
           * العودة من مكان المحادثة، والعداد يُرفع مرة لكل إغلاق.
           * سؤال أول في هذا التركيب؟ الحالة. محادثة أعيد فتحها؟ لقطة
           * العلامة الحية (أعلاه — عيب المنسق 27/12). */
          const live = turns.length === 0 ? captureMicroLogo(landingRef) : (shot ?? captureMicroLogo(firstMarkRef));
          if (live) dispatch({ type: 'ask/return', shot: live });
          onDismiss();
        }}
        busy={thinking || journey.thinking}
        onStop={thinking || journey.thinking ? stopAnswer : undefined}
        onHistory={() => setHistoryOpen(true)}
        /* §3.3: النص الإرشادي بحسب الموقف (أعلاه). */
        placeholder={placeholder}
        /* القرار 86: خواص الصوت كاملة من الآلة — recording/capture/
           transcript/التقارير/supported/permissionDenied/voiceNotice. */
        {...voice.panel}
        /* §4.2: وضع المبلغ — سؤال المبلغ يفتح وضع المبلغ في مربع الكتابة
           (زر keyboard وهو فارغ يرجع للكتابة عبر onModeChange). */
        inputMode={journey.step === 'amount' && !journey.thinking && !amountKeyboard ? 'amount' : 'text'}
        onModeChange={(mode) => {
          if (mode === 'text') setAmountKeyboard(true);
        }}
        /* القرار 75(ز1) + §2.2: البداية في وسط المحادثة الفارغة، والترحيب
           «كيف أساعدك اليوم؟» (المشروع صار في الرأس). */
        empty={turns.length === 0}
        welcome={turns.length === 0 ? 'كيف أساعدك اليوم؟' : undefined}
        /* MICRO-R6 §4: مرجع شعار الوسط — لقطة السؤال الأول والعودة
           عند الإغلاق تقرآن مكانه من هنا. */
        landingRef={landingRef}
        /* بند 4 (أمر المالك 30/12/2026): أثناء الكتابة تظهر أقرب ثلاثة
           أسئلة (بتراكب كلمات الموضوع) — والبداية الفارغة تبقى على
           اقتراحاتها الست. */
        /* MICRO-R8 (البند 3): البداية ثلاثة أسئلة كاملة في عمود (الأول
           من حال المشروع اليوم ومعه سببه) ثم «كل الأسئلة»؛ وأثناء الكتابة
           ثلاثة على الأكثر بعمود، والكلمة المكتوبة بلون مختلف. صف
           الاقتراحات بعد الجواب (في AskAnswer) يبقى أفقياً كما كان. */
        suggestionsLayout="list"
        match={question.trim()}
        onAllSuggestions={turns.length === 0 && !journeyHolds && question.trim() === '' ? () => setQuestionsSheet(true) : undefined}
        suggestions={
          turns.length === 0 && !journeyHolds && question.trim() === ''
            ? role === 'owner'
              ? stage === 'empty'
                /* K01: أسئلة البداية في المشروع الفارغ بلا سبب */
                ? EMPTY_START.map((text) => ({ text }))
                : startQuestions84(state, asked)
              : startQuestionsFor(state, role)
                  .filter((q) => !asked.has(q))
                  .map((q) => (SUGGESTION_ICONS[q] ? { text: q, icon: SUGGESTION_ICONS[q] } : q))
            : typedNearest.length > 0
              ? typedNearest
              : undefined
        }
        onSuggestion={onSuggestion}
        /* §6 (بلا الصف 5): الهبوط يستهلك هنا — الحركة تُسجَّل بعد اكتمال
           خروج المحادثة كاملة (ك10: الرقم القديم حتى اختفائها)، بفعل
           واحد، ثم Toast «سُجّل المصروف» فيه «تراجع». ما سواه: سلوك
           الوصل المعلّق كما كان (ح26). */
        onClosed={() => {
          const landing = journeyTakeLanding();
          if (landing) {
            dispatchAction(landing.action as unknown as ReturnType<typeof actionOf>, landing.movementId);
            // §6 خطوة 8: الصف والصندوق يضيئان بعد تغيّر الرقم (المؤقت
            // الاحتياطي في LandedWatcher يفعّل الإضاءة)، والToast بعده.
            window.setTimeout(
              () =>
                journeyToastSet({
                  label: landing.label,
                  movementId: landing.movementId,
                  action: true,
                  undoneLabel: landing.undoneLabel,
                }),
              300,
            );
          } else {
            dispatch({ type: 'ui/land/activate' });
          }
        }}
      >
        {/* K2.4 — اقتراحات ما بعد الجواب تحت آخر جواب مكتمل وحده (74هـ)،
            وتختفي ما دام سؤال أو بطاقة ينتظر (ك3). */}
        {/* MICRO-R8 (القسم 2): صف «كل الأسئلة» القديم محذوف — الكلمة وحدها
            تكفي، وهي آخر صف في اقتراحات البداية (AskPanel). */}
        {turns.map((turn, i) => {
          const last = i === turns.length - 1;
          const node = turn.journey;
          const showSuggestions =
            last && !thinking && !journeyHolds && turn.result !== null && turn.result.status === 'answer'
              ? suggestions
              : undefined;
          // القرار 74(هـ): صف الأفعال يركب آخر جواب مكتمل وحده.
          const answer = !turn.stopped && turn.result?.status === 'answer' ? turn.result : null;
          const showActions =
            last && !thinking && !journeyHolds && answer
              ? [
                  {
                    label: copiedTurn === i ? 'نُسخ' : 'انسخ',
                    icon: <CopyIcon size={20} />,
                    onPress: () => copyAnswer(i, answerTextOf(answer, hidden)),
                  },
                ]
              : undefined;
          /* MICRO-R6 §4 (القرار 93) — علامة الرسالة الواحدة: نفس موقع
           * AskAnswer في الشجعة عبر العمل والجواب كليهما، فالشعار نفسه
           * ينتقل think → answer (أو wait → saved بجانب البطاقة) بلا
           * إعادة تركيب — الحركة تكمل في مكانها. `from` لقطة شعار
           * الوسط في السؤال الأول وحده (الأسئلة التالية بلا from)،
           * والنص كامل لقارئ الشاشة من أول لحظة (MicroLogoWrite). */
          const engineWorking = last && thinking && turn.result === null && !turn.stopped && node === undefined;
          const journeyWorking = last && journey.thinking && node === undefined && !turn.stopped;
          const working = engineWorking || journeyWorking;
          const cardNode =
            !working && node?.kind === 'card' && node.card !== null
              ? (node as LiveCardNode)
              : null;
          /* الوصف المجرّد (card: null) — بطاقته رحلت وبقي كلام مايكرو
           * نصاً وحده (لا بطاقة تحته ولا شارة انتظار على علامته). */
          const bareNode =
            !working && node?.kind === 'card' && node.card === null ? node : null;
          const questionNode = !working && node?.kind === 'question' ? node : null;
          const shown = cardNode ? cardStateShown(cardNode) : null;
          const markMotion: MicroLogoSymbolMotion = working
            ? 'think'
            : cardNode
              ? shown === 'saved'
                ? 'saved'
                : 'wait'
              : 'answer';
          const messageMark = (
            <MicroLogo
              /* عيب المنسق 27/12: مرجع علامة السؤال الأول — لقطة العودة
                 الحية عند إغلاق محادثة أُعيد فتحها (shot ممسوحة بإعادة
                 التركيب) فلا يعود الشعار صامتاً إلى الزر (صفر طفرات). */
              ref={i === 0 ? firstMarkRef : undefined}
              size={getToken('size.logo-message')}
              from={i === 0 ? shot : undefined}
              motion={markMotion}
            />
          );
          const unknownResult = !working && turn.result?.status === 'unknown' ? turn.result : null;
          const plausibleResult = !working && turn.result?.status === 'plausible' ? turn.result : null;
          const answerResult = !working && !turn.stopped && turn.result?.status === 'answer' ? turn.result : null;
          const limitResult = !working && turn.result?.status === 'limit' ? turn.result : null;
          /* MICRO-R8 (البند 5): جوابه من بيانات لا توجد بعد — جملة بلا رقم وزر يصنعها */
          const stageResult = !working && !turn.stopped && turn.result?.status === 'stage' ? turn.result : null;
          /* MICRO-R8 (البند 4): سؤال غير مفهوم — بطاقة الإذن أول مرة
           *  (C03–C06)، ثم جواب المساعد الثابت (C07–C11، C14–C15)، أو
           *  بعد «لا ترسل» أقرب الأسئلة (C12)، أو والمساعد متوقف (C13).
           *  الرقم الكبير من بيانات مايكرو وحده، لا من المساعد. */
          const assistantState = turn.assistant;
          const sending = assistantState === 'sending';
          const workingTurn = working || sending;
          const consentOpen =
            (assistantState === 'consent' || (sending && turn.consentCard === true)) && last && !journeyHolds && !thinking && !turn.stopped;
          const reply: AssistantReply | null = typeof assistantState === 'object' ? assistantState : null;
          const understood = reply?.kind === 'answer84' ? understoodOf(reply.n) : undefined;
          const answer84 = reply?.kind === 'answer84' ? QUESTIONS_84.find((q) => q.n === reply.n)?.build(state) : undefined;
          const nearestRows =
            assistantState === 'refused' ? nearestTwo(state, role, turn.question) : [];
          /* الجواب النصي الأول (الجملة الافتتاحية) هو ما يكتبه الخط
           * (المعتمد سطران — ما بعدهما يظهر معاً)؛ والتفصيل (الرقم الكبير
           * والقائمة والرسم) في prop «detail» بعرض المحادثة كله تحته. */
          const order84: ListOrder84 = listOrder84[i] ?? 'oldest';
          const answer84Ordered =
            answerResult?.answer84 !== undefined && order84 === 'largest' && answerResult.answer84.sentenceByOrder?.largest !== undefined
              ? { ...answerResult, answer84: { ...answerResult.answer84, sentence: answerResult.answer84.sentenceByOrder.largest! } }
              : answerResult;
          const writeChildren = answerResult ? renderAnswerParts(answer84Ordered ?? answerResult, true) : null;
          const detail84 =
            answerResult?.answer84 !== undefined ? (
              <Answer84View
                key="a84"
                answer={answerResult.answer84}
                hidden={hidden}
                onOpen={open84}
                onReview={review84}
                order={order84}
                onOrder={(o) => setListOrder84((prev) => ({ ...prev, [i]: o }))}
              />
            ) : reply?.kind === 'answer84' && answer84 !== undefined && understood !== undefined ? (
              /* C07: جواب واحد من الـ84 من بيانات مايكرو، ومصدره «من بياناتك» */
              <Answer84View key="a84" answer={{ ...answer84, source: understood.source }} hidden={hidden} onOpen={open84} onReview={review84} />
            ) : undefined;
          const assistantSentence =
            consentOpen ? ASSISTANT_TEXTS.consentSentence
            : sending ? ''
            : reply?.kind === 'answer84' ? (understood?.sentence ?? '')
            : reply?.kind === 'advice' ? reply.text
            : reply?.kind === 'project' ? ASSISTANT_TEXTS.project
            : reply?.kind === 'unclear' ? ASSISTANT_TEXTS.unclear
            : reply?.kind === 'limit' ? ASSISTANT_TEXTS.limit
            : reply?.kind === 'offline' ? ASSISTANT_TEXTS.offline
            : reply?.kind === 'failed' ? ''
            : assistantState === 'refused' ? ASSISTANT_TEXTS.refused
            : assistantState === 'stopped' ? ASSISTANT_TEXTS.stopped
            : null;
          return (
            <div key={`${turn.question}-${i}`} className="sim-ask-turn">
              <AskUserMessage label={turn.question} />
              {turn.stopped ? (
                <AskAnswer suggestions={['أعد السؤال']} onSuggestion={() => send(turn.question)}>
                  أوقفت الإجابة.
                </AskAnswer>
              ) : limitResult ? (
                <AskLimit label={limitResult.text} />
              ) : (
                <>
                  <AskAnswer
                    working={workingTurn}
                    variant={reply?.kind === 'advice' ? 'advice' : 'data'}
                    state={reply?.kind === 'failed' ? 'error' : 'idle'}
                    onRetry={() => sendToAssistant(i, turn.question, false)}
                    mark={reply?.kind === 'advice' ? undefined : messageMark}
                    actions={showActions}
                    suggestions={assistantState === undefined || reply !== null ? showSuggestions : undefined}
                    onSuggestion={onSuggestion}
                    detail={detail84}
                    data-sim-ask-assistant={assistantState === undefined ? undefined : reply === null ? assistantState : reply.kind}
                  >
                    {workingTurn ? (
                      /* §2.4: «ما زلت أبحث…» بعد caption-after بجانب
                       * الشعار المفكر، وإعلان القارئ مرة واحدة. */
                      <AskThinking />
                    ) : cardNode || bareNode ? (
                      (cardNode ?? bareNode)!.text
                    ) : questionNode ? (
                      questionNode.text
                    ) : assistantSentence !== null ? (
                      assistantSentence
                    ) : stageResult ? (
                      stageResult.text
                    ) : unknownResult ? (
                      unknownResult.text
                    ) : plausibleResult ? (
                      plausibleResult.text
                    ) : answerResult ? (
                      writeChildren
                    ) : null}
                  </AskAnswer>
                  {cardNode ? renderJourneyCard(cardNode, i) : null}
                  {questionNode ? renderJourneyReplies(questionNode, last) : null}
                  {/* بند 4: محتمل — أزرار «هل تقصد:» تحت الجملة؛ الضغط
                      يرسل السؤال المقصود مباشرة (K2.4 نفسها). */}
                  {plausibleResult ? (
                    <AskReplies options={[...plausibleResult.options]} onPress={onSuggestion} data-sim-ask-plausible="" />
                  ) : null}
                  {/* K02/N05: الزر الذي يصنع البيانات الناقصة — رحلة، أو ورقة طلب جديد، أو شاشة */}
                  {stageResult ? (
                    <Button
                      variant={stageResult.action.primary === true ? 'primary' : 'secondary'}
                      onPress={() => runStageAction(stageResult.action)}
                      data-sim-ask-stage-action=""
                    >
                      {stageResult.action.label}
                    </Button>
                  ) : null}
                  {/* C03–C06: بطاقة الإذن — ما يُرسل (نص السؤال وحده بعد
                      «عدّل») وما لا يُرسل، والزران من المكتبة. لا تُرسل شيئاً. */}
                  {consentOpen ? (
                    <AskConsent
                      value={consentDraft ?? turn.question}
                      onChange={setConsentDraft}
                      onSend={(text) => onAssistantSend(i, text)}
                      onRefuse={() => onAssistantRefuse(i)}
                      busy={sending}
                      data-sim-ask-assistant-consent=""
                    />
                  ) : null}
                  {/* C09–C10: أقرب سؤالين — الضغط يرسل السؤال المقصود */}
                  {reply?.kind === 'project' || reply?.kind === 'unclear' ? (
                    <AskReplies options={reply.nearest} onPress={onSuggestion} data-sim-ask-assistant-nearest="" />
                  ) : null}
                  {/* C12: بعد «لا ترسل» — أقرب سؤالين و«كل الأسئلة» */}
                  {assistantState === 'refused' ? (
                    <Surface data-sim-ask-assistant-refused="">
                      {nearestRows.map((q) => (
                        <ObjectRow key={q} label={q} trailing={<ForwardIcon size={16} />} onPress={() => send(q)} />
                      ))}
                      <ObjectRow label="كل الأسئلة" trailing={<ForwardIcon size={16} />} onPress={() => setQuestionsSheet(true)} />
                    </Surface>
                  ) : null}
                  {/* C13: رفض من قبل، أو أوقفه — لا يسأل مرة ثانية، ورابط للتشغيل */}
                  {assistantState === 'stopped' ? (
                    <>
                      <Surface data-sim-ask-assistant-stopped="">
                        <ObjectRow label="كل الأسئلة" trailing={<ForwardIcon size={16} />} onPress={() => setQuestionsSheet(true)} />
                      </Surface>
                      <Button variant="text" onPress={() => turnOnAssistant(i)}>
                        {ASSISTANT_TEXTS.turnOn}
                      </Button>
                    </>
                  ) : null}
                </>
              )}
            </div>
          );
        })}
      </AskPanel>
      {/* بند 6: ورقة «كل الأسئلة» — مجموعات بحسب الموضوع مع بحث،
          وأسئلة الدور التي لها أجوبة صحيحة في المحاكاة وحدها؛ الضغط
          يرسل السؤال إلى المحادثة نفسها. */}
      {/* MICRO-R8 (البند 3): سؤال [اسم]/[منتج]/نوع يفتح قائمة الأسماء أولاً
          (Q10–Q11) — الأسماء من الديون والطلبات كما كُتبت، ثم يُرسل السؤال
          كاملاً. */}
      {pickFor !== null ? (
        <AskPickSheet
          title={pickFor.n === 33 ? 'أي نوع؟' : pickFor.n >= 64 ? 'أي منتج؟' : listTextOf(pickFor).replace(SLOT_RE, 'من')}
          searchLabel={pickFor.n === 42 || pickFor.n === 56 ? 'ابحث بالاسم' : undefined}
          options={pickOptionsFor(pickFor, state)}
          onDismiss={() => setPickFor(null)}
          onPick={pickSent}
        />
      ) : null}
      {questionsSheet ? (
        <Sheet
          variant="detail"
          label={sheetTopic === undefined || sheetNeedle !== '' ? 'كل الأسئلة' : sheetTopic.topic}
          onDismiss={() => setQuestionsSheet(false)}
          data-ds-check="ask-questions-sheet"
        >
          {role !== 'owner' ? (
            <>
              <TextField label="ابحث في الأسئلة" value={questionsSearch} onChange={setQuestionsSearch} dir="rtl" />
              <AskLegacyGroups role={role} search={questionsSearch} onSend={sendRaw} />
            </>
          ) : (
            <div className="sim-a84-q">
              <TextField
                label="ابحث في الأسئلة"
                placeholder="دين، ربح، طلب..."
                value={questionsSearch}
                onChange={setQuestionsSearch}
                dir="rtl"
              />
              {sheetHits.length > 0 ? (
                /* البحث (Q06): السؤال وتحته موضوعه */
                sheetHits.map(({ q, topic }) => <AskQuestionRow key={q.n} q={q} caption={topic.topic} onPress={() => askCatalog(q)} />)
              ) : sheetNeedle !== '' ? (
                /* لا نتيجة (Q11): الكلمة تُرسل إلى مايكرو */
                <div className="sim-a84-none">
                  <p className="sim-a84-note">لا سؤال فيه «{sheetNeedle}».</p>
                  <Button variant="secondary" onPress={() => sendRaw(sheetNeedle)}>اسأل مايكرو عنه</Button>
                </div>
              ) : sheetTopic !== undefined ? (
                /* داخل الموضوع (Q07–Q08): أسئله كلها، و«كل الأسئلة» تعيد */
                <>
                  <Button variant="text" onPress={() => setOpenTopic(null)}>كل الأسئلة</Button>
                  {questionsOfTopic(sheetTopic).map((q) => <AskQuestionRow key={q.n} q={q} onPress={() => askCatalog(q)} />)}
                </>
              ) : (
                <>
                  {discovery === undefined ? null : (
                    <AskTile kind="new" label={displayTextOf(discovery)} caption="هل تعرف أن مايكرو يجيب عن هذا؟" onPress={() => askCatalog(discovery)} />
                  )}
                  <div className="sim-a84-tiles">
                    {TOPICS_84.map((x) => (
                      <AskTile
                        key={x.topic}
                        kind="topic"
                        icon={TOPIC_ICONS[x.icon]}
                        label={x.topic}
                        caption={displayTextOf(exampleOf(x))}
                        onPress={() => setOpenTopic(x.topic)}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          )}
        </Sheet>
      ) : null}
      {/* §5.3 التعديل — ورقة الصندوق (كل صف يفتح أداته). */}
      {categorySheet ? (
        <Sheet variant="detail" label="أي نوع؟" onDismiss={() => setCategorySheet(false)} data-ds-check="ask-category-sheet">
          {EXPENSE_CATEGORIES.filter((c) => c.value !== 'sale_delivery').map((c) => {
            const draft = askJourneyLive().draft;
            const current = draft?.kind === 'expense' ? draft.category : undefined;
            return (
              <ObjectRow
                key={c.value}
                label={c.label}
                selected={current === c.value}
                onPress={() => {
                  appendUserTurn(c.label);
                  setCategorySheet(false);
                  journeyAnswer({ category: c.value as ExpenseCategory, categoryGuessed: false });
                  afterStepAnswer();
                }}
              />
            );
          })}
        </Sheet>
      ) : null}
      {/* 1ح: ورقة «أضف اسماً» — الأسماء المعروفة من الحركات. */}
      {addNameIndex !== null ? (
        <Sheet variant="detail" label="أضف اسماً" onDismiss={() => setAddNameIndex(null)} data-ds-check="ask-add-name">
          {[...new Set(state.movements.filter((m) => m.party).map((m) => m.party!))].slice(0, 8).map((name) => (
            <ObjectRow
              key={name}
              label={name}
              onPress={() => {
                journeyDraftPatch({ party: name });
                patchTurnCard(addNameIndex, (n) => ({ ...n, draft: { ...n.draft, party: name } }));
                setAddNameIndex(null);
              }}
            />
          ))}
        </Sheet>
      ) : null}
      {fundSheetIndex !== null ? (
        <Sheet variant="detail" label={JOURNEY_TEXTS.rowFund} onDismiss={() => setFundSheetIndex(null)}>
          {FUNDS.map((f) => {
            const node = turns[fundSheetIndex]?.journey;
            const current = node?.kind === 'card' ? node.draft.fund : undefined;
            return (
              <ObjectRow
                key={f.id}
                label={f.name}
                selected={current === f.id}
                onPress={() => {
                  journeyDraftPatch({ fund: f.id as FundId });
                  patchTurnCard(fundSheetIndex, (n) => ({ ...n, draft: { ...n.draft, fund: f.id as FundId } }));
                  setFundSheetIndex(null);
                }}
              />
            );
          })}
        </Sheet>
      ) : null}
      {/* K2.6 — المحادثات السابقة (ورقة detail فوق الشاشة، sheet-2). */}
      {historyOpen ? (
        <Sheet
          variant="detail"
          label="المحادثات السابقة"
          onDismiss={() => setHistoryOpen(false)}
          data-ds-check="ask-history"
        >
          <ObjectRow label="محادثة جديدة" leading={<PlusIcon size={20} />} onPress={startNewConversation} />
          {session.history.length === 0 ? (
            <p className="sim-form-help">لا محادثات في هذه الجلسة بعد.</p>
          ) : null}
          {session.history.map((record, i) => (
            <ObjectRow
              key={`${record.first}-${i}`}
              label={record.first}
              caption={record.at}
              selected={resumed === record}
              onPress={() => resumeConversation(record)}
            />
          ))}
        </Sheet>
      ) : null}
      {/* القرار 86 §4 حالة 8 — طلب الهاتف المحاكى فوق المحادثة المفتوحة
          («المحادثة تفتح، ثم يظهر طلب الهاتف. إن سمح يبدأ التسجيل»):
          أول ضغطة طويلة فقط (الجهاز يتذكر بعدها)، والسماح يسلّم للآلة
          فتبدأ «لحظة…» ثم الموجة، والرفض يترك المحادثة للكتابة بسطر
          voice.permission (اللوحة تعكس قرار الهاتف). */}
      {voice.askDialog.open ? (
        <div className="sim-voice-ask" data-sim-voice-ask="" role="dialog" aria-modal="true" aria-label={VOICE_ASK_TEXTS.dialogLabel}>
          <div className="sim-voice-ask-card">
            <p className="sim-voice-ask-title">{VOICE_ASK_TEXTS.dialogLabel}</p>
            <p className="sim-voice-ask-caption">{VOICE_ASK_TEXTS.dialogCaption}</p>
            <div className="sim-voice-ask-actions">
              <button type="button" className="sim-voice-ask-deny" onClick={voice.askDialog.onDeny}>
                {VOICE_ASK_TEXTS.deny}
              </button>
              <button type="button" className="sim-voice-ask-allow" onClick={voice.askDialog.onAllow}>
                {VOICE_ASK_TEXTS.allow}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

/** §6 خطوة 9: Toast الهبوط — يركب فوق الشاشات (App) لأن المحادثة نزلت:
 *  «سُجّل المصروف» وفيه «تراجع» (with-action-ms)، وما بعد التراجع Toast
 *  بلا زر (3000). مفتاح إعادة التركيب يجدد دخول كل Toast جديد (الخبزة
 *  الواحدة — 23.12). */
export function AskJourneyToast() {
  const toast = useAskJourney().toast;
  const key = toast === null ? 'none' : `${toast.label}·${toast.movementId}·${toast.action ? 'a' : 'n'}`;
  return <AskJourneyToastHost key={key} toast={toast} />;
}

function AskJourneyToastHost({ toast }: { toast: AskJourneyToast | null }) {
  const dispatch = useSimDispatch();
  const exit = useToastExit(toast !== null && toast.action ? JOURNEY_TOAST_MS : 3000);
  if (toast === null || !exit.visible) return null;
  return (
    <Toast
      label={toast.label}
      onDismiss={exit.dismiss}
      className={exit.closing ? 'mds-toast--closing' : undefined}
      trailing={
        toast.action ? (
          <button
            type="button"
            className="sim-toast-undo"
            onClick={() => undoJourneySave(dispatch, toast.movementId, toast.undoneLabel)}
          >
            تراجع
          </button>
        ) : undefined
      }
    />
  );
}
