/**
 * AskScreen — S4 (خطة التطبيق 1.8): «اسأل مايكرو» شاشة كاملة.
 *
 * K2 كاملة (DESIGN-STANDARD-4.0 K2) بالتراكوتا (القرار 17) — زر الإرسال
 * والإيقاف والميكروفون brand-signal-text والاقتراحات على brand-signal-tint
 * كلها من مكوّنات المكتبة (AskPanel A6 وAskAnswer suggestions†):
 * - K2.1: AskPanel شاشةً كاملة (العرض الوحيد بعد A13) — عمق يغطي النافذة كلها ويخفي
 *   TabBar؛ الاسم «اسأل مايكرو» (القرار 22) يبقى للقارئ (K2.7) والرأس
 *   رقاقة السياق «{الشاشة} · {المشروع} · {الدور}» (21.1) بلا عنوان مكتوب.
 * - K2.3: المحادثة ملتصقة بأسفل منطقتها — رسالة المستخدم، ثم التفكير
 *   (busy من ui.askPending — AskWatcher يحسم)، ثم الجواب بمكوّناته
 *   (AskAnswer وAskComputedResult وAskNavResult وAskLimit والمسودة).
 *   النقلة (AskNavResult) تغادر والمحادثة محفوظة — الجلسة في الوحدة
 *   تعيش إغلاق الشاشة وفتحها.
 * - K2.4: الاقتراحات داخل المحادثة وحدها (أزرار brand-signal-tint) —
 *   4 في المحادثة الفارغة فوق ترحيب «كيف أساعدك في {المشروع} اليوم؟»،
 *   و3 تحت آخر جواب، والضغط يُرسل مباشرة، ولا قائمة أسئلة منفصلة
 *   (الموجز §1.8: «داخل اسأل مايكرو فقط»).
 * - K2.5: مربع الكتابة من المكتبة — زر واحد يتبدل mic/send/stop؛
 *   الصوت له مكان واحد (لا زر «ابدأ الاستماع» في المحتوى — صف الصوت
 *   القديم حُذف)، والإيقاف يبقي ما كُتب ويضيف «أوقفت الإجابة.» و«أعد
 *   السؤال».
 * - K2.6: onHistory يفتح ورقة «المحادثات السابقة» (variant="detail"):
 *   أول صف «محادثة جديدة» بأيقونة plus، ثم محادثات الجلسة (أول سؤال
 *   والوقت)، والضغط يستعيدها.
 *
 * المسار الموجود (S3/الثالث): زر «اسأل» في الشريط يفتح ui/openSheet
 * 'ask' — هذه الشاشة هي ما يُركّب في مكانه (mount في Sheets.tsx، سطر
 * واحد)، والدخول من AskAboutThis يصل الحقل معدّلاً بلا إرسال (§7.10 ق1).
 * «اسأل» لكل دور في سياقه (21.1)؛ الزائر بلا «اسأل» أصلاً (P15/35) فلا
 * طريق إليها.
 */
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';
import {
  AskAnswer,
  AskComputedResult,
  AskLimit,
  AskNavResult,
  AskPanel,
  AskThinking,
  AskUserMessage,
  Button,
  CopyIcon,
  Money,
  ObjectRow,
  PlusIcon,
  SegmentedControl,
  Sheet,
} from '@micro/ds';
import { useSim, useSimDispatch } from '../state/store';
import { todayISO } from '../state/clock';
import { PROJECTS, FUNDS } from '../data';
import { SCREEN_NAMES } from '../texts';
import { moneyText } from '../screens/parts';
import type { FundId } from '../data/types';
import { askRoleOf, availableQuestions } from './ask';
import type { AskResult } from './types';
import { time12 } from '../format';

/** دورة واحدة في المحادثة المفتوحة: سؤال المستخدم وجوابه وحالة إيقافه. */
export interface AskTurn {
  question: string;
  result: AskResult | null;
  stopped: boolean;
}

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
 * المحرك نفسه بلا حالات (ui.askResult متجر واحد) وكل دورة تحمل جوابها.
 */
interface AskSession {
  open: AskTurn[];
  history: AskConversationRecord[];
  active: AskConversationRecord | null;
}

let session: AskSession = { open: [], history: [], active: null };
const listeners = new Set<() => void>();

/** استبدال كائن الجلسة كاملاً — من خارج المكوّنات (النمط الرسمي للقيمة الخارجية). */
function writeSession(next: AskSession) {
  session = next;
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

/** للاختبارات وحدها: جلسة الوحدة تعاد بين حالات الاختبار. */
export function __resetAskSession() {
  writeSession({ open: [], history: [], active: null });
}

/** إلحاق جواب المخزن بدورته (من آخرها تنازلياً) — بنسخة جديدة بلا تعديل. */
function attachResult(prev: AskSession, q: string, result: AskResult): AskSession {
  const open = [...prev.open];
  for (let i = open.length - 1; i >= 0; i -= 1) {
    if (open[i]!.question === q && open[i]!.result === null) {
      open[i] = { ...open[i]!, result };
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
                : `${piece.signed > 0 ? `+${piece.signed}` : piece.signed}%`,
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
    } else if (part.kind === 'draft') {
      lines.push(
        `${part.type === 'in' ? 'داخل' : 'خارج'} · ${part.note || '—'} · ${part.party ?? '—'} · ${
          hidden ? '—' : moneyText(part.amount)
        } د`,
      );
    }
  }
  return lines.join('\n');
}

/** أسئلة الاقتراح (K2.4): دور المستخدم من محرك SA4، بلا ما سُئل.
 *  والزائر بلا اقتراحات على الشاشة أصلاً: P15/35 — دوره بلا «اسأل»،
 *  فالمحرك يعرف له س9 فقط ولا تُعرض له (لا يصل الشاشة أصلاً). */
/* 79د (MICRO-POLISH-R2 §6): الاقتراحات حسب الوقت — منطق في المحاكاة
   وحده والواجهة لا تتغير: صباحاً (قبل 12) «شو عندي اليوم؟» أولًا
   (أيقونة calendar)، ومساءً أسئلة الدخل أولًا (أيقونة chart). الأيقونة
   الدلالية من مفردات 23.23 (calendar/chart/debt/fund-cash/note). */
type AskSuggestion = { text: string; icon?: 'calendar' | 'chart' | 'debt' | 'fund-cash' | 'note' };

const SUGGESTION_ICONS: Record<string, NonNullable<AskSuggestion['icon']>> = {
  'شو عندي اليوم؟': 'calendar',
  'شو مهامي اليوم؟': 'calendar',
  'كم دخل هذا الأسبوع؟': 'chart',
  'كم ربحت هالشهر؟': 'chart',
  'مين عليه دين لي؟': 'debt',
  'كم في الصناديق الآن؟': 'fund-cash',
  'سجّل مصروف 7 دنانير طباعة من الدرج': 'note',
  'سجّل بيع 25 دينار لرنا العبادي': 'note',
};

function suggestionPool(role: string, asked: Set<string>): AskSuggestion[] {
  if (role === 'guest') return [];
  const hour = new Date().getHours();
  const morning = hour < 12;
  const all = availableQuestions(role as never)
    .map((q) => q.question)
    .filter((q) => !asked.has(q));
  // الترتيب حسب الوقت: النهار يبدأ «بماذا عندي اليوم»، والمساء بالدخل.
  const morningFirst = ['شو عندي اليوم؟', 'شو مهامي اليوم؟'];
  const eveningFirst = ['كم دخل هذا الأسبوع؟', 'كم ربحت هالشهر؟', 'كم في الصناديق الآن؟'];
  const priority = morning ? morningFirst : eveningFirst;
  const ordered = [
    ...priority.filter((q) => all.includes(q)),
    ...all.filter((q) => !priority.includes(q)),
  ];
  return ordered.map((text) => ({ text, icon: SUGGESTION_ICONS[text] }));
}

export function AskScreen({ onDismiss }: { onDismiss: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();

  // §7.10 ق1: السؤال المعدّ من AskAboutThis يصل الحقل قابلاً للتحرير بلا
  // إرسال — يُقرأ مرة واحدة ثم يُمسح من الحالة.
  const [question, setQuestion] = useState(() => {
    const prefill = state.ui.askPrefill;
    if (prefill) dispatch({ type: 'ui/askPrefill', question: null });
    return prefill ?? '';
  });
  const [draftFund, setDraftFund] = useState<FundId | undefined>(undefined);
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
  const session = useAskSession();
  const turns = session.open;

  /** Commit the open conversation once: the module session AND the record
   *  of the conversation it belongs to (K2.6's resume reads the turns) —
   *  بنسخ كاملة عبر writeSession (لا تعديل كائن خارج المكوّن). */
  const commit = (next: AskTurn[]) => {
    const active = session.active ? { ...session.active, turns: next } : null;
    writeSession({
      open: next,
      active,
      history: active ? session.history.map((r) => (r === session.active ? active : r)) : session.history,
    });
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
  // K2.5: بعد الإيقاف لا busy — الزر يعود mic/send والحقل يبقي ما كُتب،
  // وطلب الإيقاف القديم يظل في المخزن حتى يحسمه المراقب (ت17).
  const thinking = pending !== null && !(lastTurn?.stopped && pending === lastTurn.question);

  // الجواب يصل إلى المخزن مرة واحدة لكل طلب — يُلحق بدورته (من آخرها
  // تنازلياً: سؤال الإيقاف القديم يلحق دوره لا دورة سؤال أحدث).
  const answeredRef = useRef<{ q: string; done: boolean } | null>(null);
  useEffect(() => {
    if (storeResult === null) return;
    const entry = answeredRef.current;
    if (!entry || entry.done) return;
    entry.done = true;
    writeSession(attachResult(session, entry.q, storeResult));
  }, [storeResult, session]);

  const role = askRoleOf(state);
  // R4-42: المورد بلا مشروع (القرار 50) — اسم عمله في سطر الرأس الأول
  // لا احتياط لاتيني يقرأ كأنه اسم مشروع. وقرار 73و: الاحتياط «مايكرو»
  // بالعربية حيث يقع.
  const SUPPLIER_BUSINESS_NAME = 'مخبز الأصيل للجملة';
  const projectName =
    role === 'supplier'
      ? SUPPLIER_BUSINESS_NAME
      : PROJECTS.find((pr) => pr.id === state.project)?.name ?? 'مايكرو';
  /* §2.1 (MICRO-ASK-CHAT-1.0): الرأس سطران — المشروع (label-strong) في
   * الأول، وتحته «من: {الشاشة التي فُتحت منها المحادثة}». الدور لم يعد
   * في الرأس (الكلمة واحدة زائدة عن سطرَي القرار). */
  const screenName = SCREEN_NAMES[state.ui.screen as keyof typeof SCREEN_NAMES] ?? projectName;
  const contextLabel = projectName;
  const contextCaption = `من: ${screenName}`;
  const hidden = state.amountsHidden;

  const send = (text: string) => {
    const q = text.trim();
    if (!q || thinking) return;
    const next = [...turns, { question: q, result: null, stopped: false }];
    // K2.6: أول سؤال في محادثة جديدة يسجّلها — محادثة مستأنفة تسجل
    // مستأنفها (تُفتح دورة سؤالها الجديد فوق دوراتها المستعادة).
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
    answeredRef.current = { q, done: false };
    dispatch({ type: 'ui/askSubmit', question: q });
  };

  const amountNode = (fils: number): ReactNode => <Money value={moneyText(fils)} />;

  // K2.4: أسئلة الاقتراح — تحت آخر جواب حتى 3 (بلا ما سُأل). الاقتراح
  // يُرسل مباشرة، وأي إرسال يخفيها من مكانها. اقتراحات المحادثة الفارغة
  // (حتى 4) صارت من منطقة الكتابة العائمة (75ز1) لا من هنا.
  const asked = new Set(turns.map((t) => t.question));
  const suggestions =
    lastTurn && lastTurn.result !== null && lastTurn.result.status === 'unknown'
      ? lastTurn.result.available.map((a) => a.question).slice(0, 3)
      : lastTurn && lastTurn.result !== null && lastTurn.result.status === 'answer' && !thinking
        ? suggestionPool(role, asked).slice(0, 3)
        : [];
  const onSuggestion = (text: string) => send(text);

  // K2.5: الإيقاف يبقي ما كُتب ويضيف «أوقفت الإجابة.» و«أعد السؤال» —
  // الطلب في المخزن يظل (ت17) والدورة تعرض الإيقاف بدل جوابه.
  const stopAnswer = () => {
    if (!lastTurn) return;
    commit([...turns.slice(0, -1), { ...lastTurn, stopped: true }]);
    dispatch({ type: 'ui/askClear' });
  };

  // K2.6: «محادثة جديدة» تبدأ محادثة فارغة، وصف محادثة سابقة يستعيدها.
  const startNewConversation = () => {
    writeSession({ ...session, open: [], active: null });
    setResumed(null);
    setHistoryOpen(false);
    dispatch({ type: 'ui/askClear' });
  };
  const resumeConversation = (record: AskConversationRecord) => {
    writeSession({ ...session, open: [...record.turns], active: record });
    setResumed(record);
    setHistoryOpen(false);
  };

  const renderAnswerParts = (result: Extract<AskResult, { status: 'answer' }>) =>
    result.parts.map((part, j) => {
      if (part.kind === 'answer') {
        return (
          <p key={j} className="sim-ask-sentence">
            {part.inline.map((piece, k) =>
              piece.t === 'word' ? (
                <span key={k}>{piece.text}</span>
              ) : piece.t === 'amount' ? (
                <bdi key={k} dir="ltr">{hidden ? '—' : moneyText(piece.fils)} د</bdi>
              ) : (
                <bdi key={k} dir="ltr">{piece.signed > 0 ? `+${piece.signed}` : piece.signed}%</bdi>
              ),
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
            trailing="د"
            items={{ caption: part.source, rows: [] }}
          />
        );
      }
      if (part.kind === 'table') {
        /* 79 (§6، ف8): الجدول بلا صندوق — سطر رأس type.caption بلون
            text-secondary، ثم صفوف بحشوة space.8 عمودياً (نحو 40، لا
            صف قابل للضغط 56)، والقيمة type.amount-row في النهاية،
            وفاصل line-table بين الصفوف. حتى 7 صفوف (§6). */
        return (
          <div key={j} className="sim-ask-table">
            <p className="sim-ask-table-head">{part.headers.join(' · ')}</p>
            <div className="sim-ask-table-rows">
              {part.rows.slice(0, 7).map((row, r) => (
                <div key={r} className="sim-ask-table-row">
                  <span className="sim-ask-table-label">{'text' in row[0]! ? row[0].text : ''}</span>
                  <span className="sim-ask-table-value">
                    {row[1] ? ('amount' in row[1] ? amountNode(row[1].amount) : row[1].text) : undefined}
                  </span>
                </div>
              ))}
            </div>
          </div>
        );
      }
      if (part.kind === 'nav') {
        /* 79 (§6، ف5): «اضغط لفتح الكائن» حُذفت — الصف نفسه يُفتح،
            ولا كلمة تقنية في نص يراه المستخدم. */
        return (
          <AskNavResult
            key={j}
            label={part.label}
            onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${part.target}` })}
          />
        );
      }
      if (part.kind === 'draft') {
        /* 79 (§6، ف4/ف15): المسودة الشيء الوحيد في المحادثة الذي له
            صندوق — شيء سيُحفظ لا كلام: صفوف مفتاح وقيمة (caption و
            body): النوع، والبند، والمبلغ، والصندوق. أي قيمة مفقودة
            «—» بجانب اسمها (ف4: لا «—» سائبة). أزرار primary sm
            «احفظ» وsecondary sm «عدّل» — لا زر بعرض الشاشة (ف15). */
        return (
          <div key={j} className="sim-ask-draft">
            <div className="sim-ask-draft-row">
              <span className="sim-ask-draft-key">النوع</span>
              <span className="sim-ask-draft-val">{part.type === 'in' ? 'داخل' : 'خارج'}</span>
            </div>
            <div className="sim-ask-draft-row">
              <span className="sim-ask-draft-key">البند</span>
              <span className="sim-ask-draft-val">{part.note ?? '—'}</span>
            </div>
            <div className="sim-ask-draft-row">
              <span className="sim-ask-draft-key">المبلغ</span>
              <span className="sim-ask-draft-val">{amountNode(part.amount)}</span>
            </div>
            <div className="sim-ask-draft-row">
              <span className="sim-ask-draft-key">الصندوق</span>
              <span className="sim-ask-draft-val">{part.fund ?? '—'}</span>
            </div>
            {part.fund === null ? (
              <div className="sim-ask-draft-row">
                <span className="sim-ask-draft-key">اختر الصندوق</span>
                <span className="sim-ask-draft-val">
                  <SegmentedControl
                    leading={FUNDS.map((f) => ({ value: f.id, label: f.name }))}
                    value={draftFund ?? ''}
                    onChange={(v) => setDraftFund(v as FundId)}
                    label="الصندوق"
                  />
                </span>
              </div>
            ) : null}
            <div className="sim-ask-draft-actions">
              <Button
                variant="primary"
                size="sm"
                disabled={part.fund === null && draftFund === undefined}
                onPress={() => {
                  const fund =
                    part.fund === null ? draftFund : (FUNDS.find((f) => f.name === part.fund)?.id ?? undefined);
                  if (part.fund === null && !fund) return;
                  dispatch({
                    type: 'movement/save',
                    input: {
                      type: part.type,
                      fund: fund as FundId | undefined,
                      amount: part.amount,
                      party: part.party,
                      note: part.note,
                    },
                  });
                  /* ح40: الحفظ يغلق الشاشة (سلوك SaveButton السابق
                     closeSheetOnShown) — اللمسة الأخيرة ثم الخروج. */
                  onDismiss();
                }}
              >
                احفظ
              </Button>
              <Button variant="secondary" size="sm" onPress={() => dispatch({ type: 'ui/openSheet', id: 'movementForm' })}>
                عدّل
              </Button>
            </div>
          </div>
        );
      }
      return null;
    });

  return (
    <>
      <AskPanel
        label={contextLabel}
        caption={contextCaption}
        value={question}
        state={state.toggles.offline ? 'offline' : 'idle'}
        onChange={setQuestion}
        onSend={send}
        onDismiss={onDismiss}
        busy={thinking}
        onStop={thinking ? stopAnswer : undefined}
        onHistory={() => setHistoryOpen(true)}
        /* القرار 75(ز1): المحادثة الفارغة — التحية في وسط المحادثة (الرمز
           48 ثم السؤال بنمط title-section داخل المكتبة)، والاقتراحات
           فوق مربع الكتابة في المنطقة العائمة، ومع أول رسالة يعود
           الالتصاق بالأسفل. R4-42: المورد بلا مشروع — ترحيب بصيغة
           سوقه لا «في {مشروع}». */
        /* §2.2 (MICRO-ASK-CHAT-1.0): الترحيب «كيف أساعدك اليوم؟» — اسم
           المشروع صار في سطر الرأس الأول فلم يبق له موضع هنا (§1:
           «الترحيب باسم المشروع في سطرين» ← سطر واحد بلا اسم). */
        empty={turns.length === 0}
        welcome={turns.length === 0 ? 'كيف أساعدك اليوم؟' : undefined}
        suggestions={turns.length === 0 ? suggestionPool(role, asked).slice(0, 6) : undefined}
        onSuggestion={onSuggestion}
        // ح26 — مسودة Ask تُحفظ داخل الشاشة فتمرر onClosed (يصل Sheet عبر
        // ما تنقله AskPanel في rest) لتفعيل الوصل المعلّق عند الخروج.
        onClosed={() => dispatch({ type: 'ui/land/activate' })}
      >
        {/* K2.4 — اقتراحات ما بعد الجواب تبقى في مكانها المقرر: تحت آخر
           جواب مكتمل (74هـ) عبر خيار AskAnswer لا هنا؛ اقتراحات الفراغ
           انتقلت إلى المنطقة العائمة فوق مربع الكتابة (75ز1). */}
        {turns.map((turn, i) => {
          const last = i === turns.length - 1;
          const showSuggestions =
            last && !thinking && turn.result !== null && turn.result.status === 'answer' ? suggestions : undefined;
          // القرار 74(هـ): صف الأفعال (خيار actions الرسمي في المكتبة)
          // يركب آخر جواب مكتمل وحده — بعد اكتمال بثّه لا أثناءه، ولا
          // شيء تحت الأجوبة القديمة ولا تحت الموقوف والرفض والمجهول.
          const answer = !turn.stopped && turn.result?.status === 'answer' ? turn.result : null;
          const showActions =
            last && !thinking && answer
              ? [
                  {
                    label: copiedTurn === i ? 'نُسخ' : 'انسخ',
                    icon: <CopyIcon size={20} />,
                    onPress: () => copyAnswer(i, answerTextOf(answer, hidden)),
                  },
                ]
              : undefined;
          return (
            <div key={`${turn.question}-${i}`} className="sim-ask-turn">
              <AskUserMessage label={turn.question} />
              {last && thinking && turn.result === null && !turn.stopped ? <AskThinking /> : null}
              {turn.stopped ? (
                <AskAnswer suggestions={['أعد السؤال']} onSuggestion={() => send(turn.question)}>
                  أوقفت الإجابة.
                </AskAnswer>
              ) : turn.result?.status === 'limit' ? (
                <AskLimit label={turn.result.text} />
              ) : turn.result?.status === 'unknown' ? (
                <AskAnswer
                  suggestions={turn.result.available
                    .map((a) => SUGGESTION_ICONS[a.question] ? { text: a.question, icon: SUGGESTION_ICONS[a.question] } : a.question)
                    .slice(0, 3)}
                  onSuggestion={onSuggestion}
                >
                  {turn.result.text}
                </AskAnswer>
              ) : turn.result?.status === 'answer' ? (
                <AskAnswer actions={showActions} suggestions={showSuggestions} onSuggestion={onSuggestion}>
                  {renderAnswerParts(turn.result)}
                </AskAnswer>
              ) : null}
            </div>
          );
        })}
      </AskPanel>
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
    </>
  );
}
