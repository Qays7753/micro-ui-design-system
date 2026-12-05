/**
 * The shared sheets (§5.1 عام لكل الأدوار + the screens' own actions): the
 * ask panel's place (AskPanel — batch-2 marker; SA4's engine mounts inside
 * it in part B), the notification center's place (marker; the reviewer's
 * empty state is real), the REAL project switcher sheet (Sheet + ObjectRows
 * + إخفاء المبالغ — all built), the hero's source sheet (the three live
 * fund rows), the «كل ما يحتاجك» sheet, the object sheets' places
 * (ObjectSheet markers), and the three creation forms (movement / order /
 * delivery) whose built fields really type and whose unbuilt fields are
 * markers — ActionBar + SaveState are real, and the save dispatches only
 * when the required fields exist (in part A the type/date/party controls
 * are markers, so the form honestly stays a draft «مسودة · لم تُحفظ»).
 */
import {
  ActionBar,
  AmountField,
  AskAnswer,
  AskComputedResult,
  AskLimit,
  AskNavResult,
  AskPanel,
  AskThinking,
  AskUserMessage,
  AmountKeypad,
  AmountsHiddenIcon,
  AmountsShownIcon,
  Button,
  ContactBar,
  DebtCard,
  DraftIcon,
  EmptyState,
  ChoiceGrid,
  DateLine,
  EntityMark,
  FundCard,
  FundPicker,
  Gallery,
  IssueProposalCard,
  LineItemRow,
  ListingEditor,
  Money,
  MovementTypeControl,
  OrderCard,
  PartyPicker,
  NotificationCenter,
  ObjectRow,
  ObjectSheet,
  OpCollectPayIcon,
  OpExpenseIcon,
  OpOwnerIcon,
  OpSaleIcon,
  PhotoUploader,
  PriceTierBuilder,
  PriceTierTable,
  QuickActions,
  QuoteCard,
  ReportSheet,
  ReviewCard,
  StatusBadge,
  SaveState,
  SelectedIcon,
  SegmentedControl,
  Sheet,
  SupplierHeader,
  Surface,
  TextArea,
  TextField,
  Toggle,
  VoiceInput,
} from '@micro/ds';
import type { SegmentOption } from '@micro/ds';
import type { PhotoItem, PriceTier as BuilderTier, ListingEditorDraft } from '@micro/ds';
import { useEffect, useRef, useState } from 'react';
import { useSim, useSimDispatch } from '../state/store';
import { DEBT_KIND_WORDS, FUNDS, MOVEMENT_OP_WORDS, OTHER_PARTIES, PROJECTS, SIM_TODAY, fundBalance, orderStatusOf } from '../data';
import type { Movement } from '../data/types';
import { EXPENSE_CATEGORIES, QUICK_ACTIONS, SCREEN_NAMES } from '../texts';
import type { FundId, Listing } from '../data/types';
import type { MovementInput, OrderInput, DeliveryInput, SimState } from '../state/types';
import { LaterMark, LaterComp, moneyText, simPhotoDataUrl, todayNeedsYouList, whenLine } from './parts';
import { SaveButton } from '../motion/saveButton';
import { useExpandInPlace } from '../motion/expandInPlace';
import { MicroSymbol } from '../motion/MicroSymbol';
import { minutesSinceOpen } from '../clock';
import { todayISO } from '../state/clock';
import { askRoleOf, availableQuestions } from '../ask/ask';
import { DecisionSheet, DriverDecisionSheet } from './reviewer/ReviewerSheets';
import { dateDisplay, parseTimeInput, time12 } from '../format';

/** ت16 — الصوت (الملحق قسم 9): مستوى الميكروفون يُغذى كل 50ms أو أقل
 *  (ح36: التنعيم τ=50/200 على الرمز) — مولّد مستوى مصطنع (محاكاة لا
 *  ميكروفون حقيقي) يُقرأ في رد المؤقت لا في الرسم، والنص المصطلح يتجمع
 *  كلمةً كلمة في VoiceInput. */
const VOICE_TICK_MS = 50;

export function AskVoiceRow() {
  const [recording, setRecording] = useState(false);
  const [level, setLevel] = useState(0);
  const [transcript, setTranscript] = useState('');
  const tick = useRef(0);
  useEffect(() => {
    if (!recording) return undefined;
    const t = window.setInterval(() => {
      tick.current += 1;
      // مستوى متناوب محدد 0.9/0.2 — قابل للقياس (ت16: كل 50ms).
      setLevel(tick.current % 2 === 0 ? 0.9 : 0.2);
      if (tick.current % 6 === 0) {
        setTranscript((prev) => {
          const words = ['دخل', 'الأسبوع', 'أعلى', 'من', 'الأسبوع الماضي', 'بنسبة اثنين بالمئة'];
          const next = words[prev.split(' ').filter(Boolean).length % words.length];
          return prev ? `${prev} ${next}` : next;
        });
      }
    }, VOICE_TICK_MS);
    return () => window.clearInterval(t);
  }, [recording]);
  const stop = () => {
    setRecording(false);
    setLevel(0);
  };
  return (
    <Surface>
      <div className="sim-ask-voice" data-sim-voice={recording ? 'recording' : 'idle'} data-sim-voice-level={recording ? level : undefined}>
        <MicroSymbol size={28} motion={recording ? 'listen' : 'none'} level={level} />
        <VoiceInput value={transcript || undefined} state={recording ? 'loading' : 'idle'} supported={false} className="sim-ask-voice__input" />
        <Button
          size="sm"
          variant={recording ? 'secondary' : 'primary'}
          onPress={() => (recording ? stop() : setRecording(true))}
        >
          {recording ? 'أوقف الاستماع' : 'ابدأ الاستماع'}
        </Button>
        <span className="sim-form-help">محاكاة مستوى الميكروفون — الرمز يستمع بتنعيم ح36 (كل 50ms)</span>
      </div>
    </Surface>
  );
}

/** The sheet's own body rhythm. م2-أ (تشخيص الهاتف 0.3.13): الغلاف يلف كل
 *  محتوى الأوراق فلا يطابق عقد حجز المكتبة «الابن المdirect»
 *  (`.mds-sheet-body:has(> .mds-action-bar)`) — آخر نص في الورقة ظل تحت
 *  زر الشريط (سجّل حركة 37px، طلب جديد 22px، Ask 16px). الحجز هنا داخل
 *  الغلاف بارتفاع الشريط **الفعلي** (قياس حي بـResizeObserver يتبع كل
 *  خط) — هذا تركيب التطبيق الصحيح، لا التفاف: عقد الابن المباشر الضيق
 *  في المكتبة يبقى مسجلًا للوكيل الأول (DIAGNOSIS-PHONE الالتفاف 23). */
function SheetBody({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    // آخر شريط في الورقة (غلاف SaveButton يركّب ActionBar داخل
    // .sim-save-bar — فليس ابنًا مباشرًا دائمًا).
    const bars = el.querySelectorAll<HTMLElement>('.mds-action-bar');
    const bar = bars[bars.length - 1];
    if (!bar) {
      el.removeAttribute('data-sim-actionbar');
      return undefined;
    }
    // أداء (0.3.14): صفة على الغلاف نفسه بدل `:has(.mds-action-bar)` في
    // sim.css — غلاف الورقة يُركَّب ويُفكّ كثيرًا و`:has()` يجعل WebKit
    // يمسح شجرة الورقة عند كل تغيّر فيها؛ الصفة كتابة واحدة يعرفها
    // القياس الحي نفسه.
    el.setAttribute('data-sim-actionbar', '');
    const set = () => el.style.setProperty('--sim-actionbar-h', `${bar.offsetHeight}px`);
    set();
    if (typeof ResizeObserver !== 'function') {
      window.addEventListener('resize', set);
      return () => {
        window.removeEventListener('resize', set);
        el.style.removeProperty('--sim-actionbar-h');
        el.removeAttribute('data-sim-actionbar');
      };
    }
    const ro = new ResizeObserver(set);
    ro.observe(bar);
    return () => {
      ro.disconnect();
      el.style.removeProperty('--sim-actionbar-h');
      el.removeAttribute('data-sim-actionbar');
    };
  }, []);
  return <div ref={ref} className="sim-sheet__body">{children}</div>;
}

/** جولة المستخدم: Ask works — SA4's engine answers from the LIVE data with
 *  the built components standing in for the Ask vocabulary (AskAnswer،
 *  AskComputedResult، AskInlineTable، AskNavResult، AskLimit، AskDraftCard —
 *  each part's real component rides as a marker) and the hidden-amounts rule
 *  applies to every amount. The ready questions list per §5.3's
 *  unknown-question flow; pressing one fills the field. */
export function AskSheet({ onDismiss }: { onDismiss: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  // §7.10: السؤال المعدّ من AskAboutThis يصل الحقل قابلًا للتحرير بلا
  //  إرسال — يُقرأ مرة واحدة ثم يُمسح من الحالة.
  const [question, setQuestion] = useState(() => {
    const prefill = state.ui.askPrefill;
    if (prefill) dispatch({ type: 'ui/askPrefill', question: null });
    return prefill ?? '';
  });
  // سؤال المستخدم المعروض (AskUserMessage) — من آخر إرسال حي.
  const [lastQuestion, setLastQuestion] = useState('');
  // مفتاح اللوحة: ضغط سؤال جاهز يعيد تركيب AskPanel بقيمته (حقولها
  //  غير متحكم بها من الخارج — التعارض مسجّل للوكيل الأول).
  const [panelKey, setPanelKey] = useState(0);
  const [draftFund, setDraftFund] = useState<FundId | undefined>(undefined);
  // ح41 (ملحق 1.1 §3): فتح Ask يسجّل يومه لأهلية الدعوة (7 أيام و3 أيام)
  // — وأول فتح ينطوي تسمية «اسأل» (§2-3: «يحفظ أنه حدث»).
  useEffect(() => {
    dispatch({ type: 'ask/openedDay', day: todayISO() });
  }, [dispatch]);
  // ت17 — حالة الطلب في المخزن (لا محليًا): إغلاق اللوحة أثناء التفكير
  // لا يلغي الطلب — AskWatcher يحسمه فتظهر نقطة غير المقروء على زر Ask.
  const thinking = state.ui.askPending !== null;
  const result = state.ui.askResult;
  const askQs = availableQuestions(askRoleOf(state));
  const hidden = state.amountsHidden;
  // رقاقة السياق (§7.2): الشاشة · المشروع · الدور — من الحالة الحية.
    // كلمات الأدوار (كلمات مبدّل المشروع نفسها في ContextBarShell).
  const roleWord: Record<string, string> = { owner: 'مالك', driver: 'سائق', supplier: 'مورد', reviewer: 'مراجعة المنصة', guest: 'زائر' };
  const contextLabel = `${SCREEN_NAMES[state.ui.screen as keyof typeof SCREEN_NAMES] ?? 'المشروع'} · ${PROJECTS.find((pr) => pr.id === state.project)?.name ?? ''} · ${roleWord[state.role ?? 'owner'] ?? 'مالك'}`;

  const ask = (text: string) => {
    const q = text.trim();
    if (!q || thinking) return;
    // §5.3/ت17: AskThinking طوال الطلب (ASK_DELAY_MS) ثم الجواب.
    setLastQuestion(q);
    dispatch({ type: 'ui/askSubmit', question: q });
  };

  const amountNode = (fils: number): React.ReactNode =>
    hidden ? <span className="sim-money">—</span> : <span className="sim-money">{`${moneyText(fils)} د`}</span>;

  return (
    <AskPanel
      key={panelKey}
      label={contextLabel}
      value={question}
      state={state.toggles.offline ? 'offline' : 'idle'}
      onChange={setQuestion}
      onSend={ask}
      onDismiss={onDismiss}
    >
      {/* المحادثة الحية: سؤال المستخدم، ثم التفكير، ثم الجواب بمكوّناته. */}
      {lastQuestion ? <AskUserMessage label={lastQuestion} /> : null}
      {thinking ? <AskThinking /> : null}
      {result?.status === 'limit' ? <AskLimit label={result.text} /> : null}
      {result?.status === 'unknown' ? (
        <AskAnswer>
          <p className="sim-form-help">{result.text}</p>
          <p className="sim-form-help">الأسئلة المتاحة لدورك — الضغط يكتبها في الحقل:</p>
          {result.available.map((q) => (
            <ObjectRow
              key={q.question}
              label={q.question}
              onPress={() => {
                setQuestion(q.question);
                setPanelKey((k) => k + 1);
              }}
            />
          ))}
        </AskAnswer>
      ) : null}
      {result?.status === 'answer' ? (
        <AskAnswer>
          {result.parts.map((part, i) => {
            if (part.kind === 'answer') {
              return (
                <p key={i} className="sim-ask-sentence">
                  {part.inline.map((piece, j) =>
                    piece.t === 'word' ? (
                      <span key={j}>{piece.text}</span>
                    ) : piece.t === 'amount' ? (
                      <bdi key={j} dir="ltr">{hidden ? '—' : moneyText(piece.fils)} د</bdi>
                    ) : (
                      <bdi key={j} dir="ltr">{piece.signed > 0 ? `+${piece.signed}` : piece.signed}%</bdi>
                    ),
                  )}
                </p>
              );
            }
            if (part.kind === 'computed') {
              return (
                <AskComputedResult
                  key={i}
                  label="النتيجة"
                  value={hidden ? '—' : moneyText(part.fils)}
                  trailing="د"
                  items={{ caption: part.source, rows: [] }}
                />
              );
            }
            if (part.kind === 'table') {
              return (
                <div key={i} className="sim-ask-table">
                  {/* ترويسة الجدول المضمّن (AskInlineTable غير مبني — الجدول
                      يركب صفوف المكتبة الحقيقية داخل AskAnswer). */}
                  <ObjectRow label={part.headers.join(' · ')} />
                  {part.rows.map((row, r) => (
                    <ObjectRow
                      key={r}
                      label={'text' in row[0]! ? row[0].text : ''}
                      value={row[1] ? ('amount' in row[1] ? amountNode(row[1].amount) : <span>{row[1].text}</span>) : undefined}
                    />
                  ))}
                </div>
              );
            }
            if (part.kind === 'nav') {
              return (
                <AskNavResult
                  key={i}
                  label={part.label}
                  onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${part.target}` })}
                >
                  <span className="sim-form-help">اضغط لفتح الكائن</span>
                </AskNavResult>
              );
            }
            if (part.kind === 'draft') {
              return (
                <div key={i}>
                  {/* AskDraftCard غير مبني في المكتبة — علامته تبقى فوق التحكم
                      الحقيقي بالمسودة (قاعدة لا بدل مبتدع). */}
                  <LaterMark name="AskDraftCard" />
                  <ObjectRow label={`${part.type === 'in' ? 'داخل' : 'خارج'} · ${part.note || '—'}`} caption={part.party ?? '—'} value={amountNode(part.amount)} />
                  {part.fund === null ? (
                    <>
                      <p className="sim-form-help">الصندوق فارغ — اختر الصندوق ثم احفظ.</p>
                      <SegmentedControl
                        leading={FUNDS.map((f) => ({ value: f.id, label: f.name }))}
                        value={draftFund ?? ''}
                        onChange={(v) => setDraftFund(v as FundId)}
                        label="الصندوق"
                      />
                    </>
                  ) : null}
                  <SaveButton
                    label="احفظ المسودة"
                    disabled={part.fund === null && draftFund === undefined}
                    save={() => {
                      const fund = part.fund === null ? draftFund : (FUNDS.find((f) => f.name === part.fund)?.id ?? undefined);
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
                    }}
                    onSaveShown={() => requestSheetClose(dispatch)}
                  />
                </div>
              );
            }
            return null;
          })}
        </AskAnswer>
      ) : null}
      {/* ت16 — صف الصوت (أداة قياس المحاكاة ح36) عاد إلى مكانه داخل
          اللوحة الحقيقية: تركيبة AskPanel الحقيقية (د-2) أسقطته ففقد
          فحص الاستماع موضوعه — الأداة نفسها بلا بناء جديد. */}
      <AskVoiceRow />
      <p className="sim-form-help">أسئلة جاهزة لدورك — الضغط يكتبها في الحقل:</p>
      <Surface>
        {askQs.map((q) => (
          <ObjectRow
            key={q.question}
            label={q.question}
            onPress={() => {
              setQuestion(q.question);
              setPanelKey((k) => k + 1);
            }}
          />
        ))}
      </Surface>
    </AskPanel>
  );
}

/** The notification center's place (the reviewer's empty state is real). */
/** §5.2.9: each notification's text = the object + its new state. */
const NOTIF_PHRASES: Record<string, string> = {
  quote_submitted: 'وصل عرض سعر',
  quote_expiring: 'عرض السعر ينتهي قريبًا',
  status_changed: 'تغيّرت حالة التوصيل',
  booking_outcome: 'نتيجة حجز التوصيل',
  report_replied: 'ردّ المنصة على بلاغك',
  booking_request_received: 'طلب حجز توصيل جديد',
  evidence_expiry_reminder: 'أرفق إثبات التسليم قبل انتهاء المهلة',
  driver_review_decision: 'قرار مراجعة الاعتماد',
  moderation_decision: 'قرار المراجعة في عرضك',
  listing_freshness_reminder: 'حدّث نشاط عرضك',
};

/** جولة المستخدم: the notifications READ their §5.2.9 texts now — real rows
 *  with the unread dot and the time, tapping one marks it read and opens its
 *  object. The NotificationCenter's place rides the sheet as a marker. */
export function NotificationsSheet({ onDismiss }: { onDismiss: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const role = state.role === 'guest' ? 'owner' : state.role ?? 'owner';
  const items = state.notifications.filter((n) => n.role === role);
  const objectLine = (n: (typeof items)[number]): string => {
    const phrase = NOTIF_PHRASES[n.key] ?? '';
    if (n.key === 'quote_submitted' && n.object.startsWith('ت')) {
      const d = state.deliveries.find((x) => x.id === n.object);
      const valid = d?.quotes.find((q) => q.state === 'valid');
      return `${n.object}: ${phrase} ${moneyText(valid?.amount ?? 0)} د`;
    }
    return n.object ? `${n.object}: ${phrase}` : phrase;
  };
  return (
    <Sheet label="الإشعارات" onDismiss={onDismiss}>
      <SheetBody>
        {/* NotificationCenter الحقيقية: العناصر بمجموعاتها وعلامة غير المقروء،
            والضغط يقرأ ويفتح الكائن (§1.23). */}
        <NotificationCenter
          items={items.map((n, i) => ({
            value: `${n.key}-${n.object}-${i}`,
            label: objectLine(n),
            time: n.time,
            group: 'اليوم',
            unread: !n.read,
          }))}
          state={items.length ? 'idle' : 'empty'}
          onDismiss={onDismiss}
          onPress={(item) => {
            const n = items[Number(item.value.split('-').at(-1))] ?? items[0];
            if (!n) return;
            dispatch({ type: 'notification/read', key: n.key, object: n.object });
            const target = n.object.startsWith('ت')
              ? `object:${n.object}`
              : n.object.startsWith('ع')
                ? 'open-listing'
                : null;
            if (target === 'open-listing') {
              dispatch({ type: 'ui/openSheet', id: null });
              dispatch({ type: 'ui/openListing', id: n.object });
            } else if (target) {
              dispatch({ type: 'ui/openSheet', id: target });
            }
          }}
        />
      </SheetBody>
    </Sheet>
  );
}

/** The REAL project switcher sheet (BRIEF 9.1): rows + إخفاء المبالغ row. */
export function ProjectSheet({ onDismiss }: { onDismiss: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  return (
    <Sheet label="تبديل المشروع" onDismiss={onDismiss}>
      <SheetBody>
        <Surface>
          {PROJECTS.map((p) => (
            <ObjectRow
              key={p.id}
              label={p.name}
              caption={p.role}
              leading={<EntityMark value={p.name} />}
              trailing={state.project === p.id ? <SelectedIcon size={20} /> : undefined}
              onPress={() => {
                dispatch({ type: 'project/switch', project: p.id });
                dispatch({ type: 'ui/openSheet', id: null });
              }}
            />
          ))}
          <ObjectRow
            label="إخفاء المبالغ"
            leading={state.amountsHidden ? <AmountsHiddenIcon size={24} /> : <AmountsShownIcon size={24} />}
            trailing={state.amountsHidden ? <SelectedIcon size={20} /> : undefined}
            onPress={() => dispatch({ type: 'amountsHidden/set', hidden: !state.amountsHidden })}
          />
        </Surface>
      </SheetBody>
    </Sheet>
  );
}

/** The hero's source (23.8): the three live fund balances. */
export function SourceSheet({ onDismiss }: { onDismiss: () => void }) {
  const state = useSim();
  return (
    <Sheet label="مصدر الرقم" onDismiss={onDismiss}>
      <SheetBody>
        <Surface>
          {FUNDS.map((f) => (
            <ObjectRow
              key={f.id}
              label={f.name}
              caption="رصيد الصندوق"
              value={<span className="sim-money">{moneyText(fundBalance(state.movements, f.id))} د</span>}
              leading={<EntityMark value={f.name} />}
            />
          ))}
        </Surface>
      </SheetBody>
    </Sheet>
  );
}

/** «كل ما يحتاجك» (§5.1: «الكل» ← ورقة بكل عناصر «يحتاجك») — كل عنصر
 *  ببطاقته الحقيقية (نفس خريطة needsCard): العرض QuoteCard، والدين
 *  المتأخر DebtCard، والصندوق السالب FundCard، ومقترح التعذّر
 *  IssueProposalCard، والطلبات OrderCard بشاراتها، والمسودة ObjectRow. */
export function NeedsYouAllSheet({ onDismiss }: { onDismiss: () => void }) {
  const state = useSim();
  const needs = todayNeedsYouList(state);
  return (
    <Sheet label="كل ما يحتاجك" onDismiss={onDismiss}>
      <SheetBody>
        <div className="sim-cards">
          {needs.map((item: ReturnType<typeof todayNeedsYouList>[number]) => (
            <NeedsYouCard key={item.ref + item.kind} item={item} />
          ))}
        </div>
      </SheetBody>
    </Sheet>
  );
}

/** بطاقة عنصر «يحتاجك» الحقيقية حسب نوعه (نفس بطاقات «مشروعي الآن»). */
function NeedsYouCard({ item }: { item: ReturnType<typeof todayNeedsYouList>[number] }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const open = () => dispatch({ type: 'ui/openSheet', id: `object:${item.ref}` });
  if (item.kind === 'quote') {
    const quoteDelivery = state.deliveries.find((d) => d.id === item.ref);
    const valid = quoteDelivery?.quotes.find((q) => q.state === 'valid');
    return (
      <button type="button" className="sim-card-tap" onClick={open} aria-label={`${quoteDelivery?.driver ?? 'سائق'}، ${item.ref}، عرض سعر ساري`}>
        <QuoteCard
          label={quoteDelivery?.driver ?? 'سائق'}
          caption={`${item.ref} · عرض سعر ساري`}
          value={valid ? moneyText(valid.amount) : '—'}
        />
      </button>
    );
  }
  if (item.kind === 'overdueReceivable') {
    const d = state.debts.find((x) => x.id === item.ref);
    if (!d) return null;
    return (
      <DebtCard
        label={d.party}
        value={moneyText(d.remaining)}
        debt={d.side === 'forYou' ? 'owed-to-you' : 'you-owe'}
        caption={d.dueDate ? `يستحق ${dateDisplay(d.dueDate)}` : undefined}
        paid={moneyText(d.paid)}
        total={moneyText(d.total)}
        tone="overdue"
        onPress={open}
      />
    );
  }
  if (item.kind === 'negativeFund') {
    const fund = FUNDS.find((f) => f.id === item.ref);
    if (!fund) return null;
    return (
      <FundCard
        label={fund.name}
        value={moneyText(fundBalance(state.movements, fund.id))}
        onPress={open}
      />
    );
  }
  if (item.kind === 'proposal') {
    return (
      <IssueProposalCard
        items={[{ key: 'الحالة', value: `${item.ref} · مقترح تعذّر ينتظر موافقتك` }]}
        audience="owner"
        accept={
          <Button size="sm" variant="secondary" onPress={() => dispatch({ type: 'issue/resolve', deliveryId: item.ref, approve: true })}>
            وافق
          </Button>
        }
        reject={
          <Button size="sm" variant="text" onPress={() => dispatch({ type: 'issue/resolve', deliveryId: item.ref, approve: false })}>
            ارفض
          </Button>
        }
      />
    );
  }
  if (item.kind === 'draft') {
    return <ObjectRow label={item.line} onPress={open} />;
  }
  // needsReview / incomplete / deliveredUnpaid — OrderCard بشارة حالتها.
  const o = state.orders.find((x) => x.id === item.ref);
  return (
    <OrderCard
      label={o?.customer ?? item.line}
      caption={`${o?.content ?? ''} · طلب ${item.ref}`}
      value={o?.price !== null && o?.price !== undefined ? moneyText(o.price) : undefined}
      badge={
        item.kind === 'needsReview' ? (
          <StatusBadge tone="waiting" label="يحتاج مراجعة" />
        ) : item.kind === 'incomplete' ? (
          <StatusBadge tone="waiting" label="بيانات غير مكتملة" />
        ) : (
          <StatusBadge tone="waiting" label="مُسلّم – بانتظار الدفع" />
        )
      }
      onPress={open}
    />
  );
}

/** An object's display title for its sheet («طلب 1175»، «درج الكاش»…). */
export function objectTitle(ref: string, state: SimState): string {
  const order = state.orders.find((o) => o.id === ref);
  if (order) return `طلب ${order.id}`;
  const debt = state.debts.find((d) => d.id === ref);
  if (debt) return `${debt.id} · ${debt.party}`;
  const delivery = state.deliveries.find((d) => d.id === ref);
  if (delivery) return `${delivery.id} · إلى ${delivery.to}`;
  const fund = FUNDS.find((f) => f.id === ref);
  if (fund) return fund.name;
  const movement = state.movements.find((m) => m.id === ref);
  if (movement) return `حركة ${movement.id}`;
  return ref;
}

/** جولة المستخدم: the object sheets carry the object's REAL data now —
 *  movement (with the draft's save/discard), debt (with «سجّل دفعة»), fund
 *  (balance + its movements), order and delivery (SU2/SU3 fill those kinds).
 *  The ObjectSheet component itself stays a marker — its place rides the
 *  sheet as a marker chip so part B mounts the real component here. */
/**
 * ح40/ح06 — الإغلاق المتحرك عند onSaveShown: مدخل الطلب الوحيد لإغلاق
 * متحرك في المكتبة هو زر الإغلاق نفسه (requestDismiss داخلي — تعارض 15:
 * Sheet بلا API برمجي). الضغط عليه يشغّل ح06 (exit 250) ثم onDismiss
 * الذي يفك الورقة، فيصل حدث onClosed (الجسر) وتبدأ الإضاءة بعده (ت11).
 * عند النقل: Sheet تقدّم close() برمجيًا ويُحذف هذا الجسر.
 */
function requestSheetClose(dispatch: (a: { type: 'ui/openSheet'; id: null }) => void) {
  // الستار مدخله onClick={requestDismiss} — نقرة صناعية عليه تشغّل الإغلاق
  // المتحرك نفسه (ح06: exit 250 ثم onDismiss)، والحارس الشبحي يمرر النقرات
  // الصناعية أصلاً (بلا لمس سابق — «keyboard/synthetic click»).
  const scrim = document.querySelector('.mds-sheet .mds-sheet-scrim');
  if (scrim) {
    scrim.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    // احتياط «لا ورقة يتيمة» (روح ضمان المكتبة): محرك بلا أحداث تحويل
    // (jsdom) يبقى في طور الإغلاق إلى الأبد — بعد 400 (خروج 250 + هامش)
    // إن بقيت الورقة فالإزالة المباشرة. على المحركين الحقيقيين الخروج
    // ينهي الورقة قبل ذلك فالاحتياط أثره لا شيء.
    window.setTimeout(() => {
      if (document.querySelector('.mds-sheet')) dispatch({ type: 'ui/openSheet', id: null });
    }, 400);
    return;
  }
  dispatch({ type: 'ui/openSheet', id: null });
}

export function ObjectSheetShell({ title, refId, onDismiss }: { title: string; refId: string; onDismiss: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  // ح40 — حالة الفتح تُثبّت عند أول رسم للورقة (تنغلق عند onSaveShown بعد
  // ~750 فلا يظهر تقلّب): المسودة تبقى بقسم حفظها كي يُرى ✓ داخل الزر.
  const [sticky] = useState(() => ({
    draft: state.movements.find((m) => m.id === refId)?.saved === false,
    payable: state.debts.find((d) => d.id === refId)?.settled === false,
  }));
  const movement = state.movements.find((m) => m.id === refId);
  const debt = state.debts.find((d) => d.id === refId);
  const fund = FUNDS.find((f) => f.id === refId);

  if (movement) {
    const isDraft = sticky.draft;
    const kindLine = movement.type === 'transfer' ? `${MOVEMENT_OP_WORDS[movement.op]} · ${FUNDS.find((f) => f.id === movement.from)?.name} ← ${FUNDS.find((f) => f.id === movement.to)?.name}` : `${MOVEMENT_OP_WORDS[movement.op]} · ${movement.type === 'in' ? 'داخل' : 'خارج'} · ${FUNDS.find((f) => f.id === movement.fund)?.name}`;
    return (
      <ObjectSheet
        label={title}
        leading={<EntityMark size="lg"><DraftIcon size={28} /></EntityMark>}
        value={<Money size="lg" value={moneyText(movement.amount)} flow={movement.type} />}
        trailing={isDraft ? <StatusBadge tone="waiting" label="مسودة" /> : undefined}
        onDismiss={onDismiss}
      >
        <SheetBody>
          <Surface>
            <ObjectRow label={kindLine} caption={`التاريخ · ${whenLine(movement.date, movement.time)}`} value={<span className="sim-money">{moneyText(movement.amount)} د</span>} />
            <ObjectRow label={movement.party ?? '—'} caption={movement.party ? 'الطرف' : 'الطرف: —'} />
            <ObjectRow label={movement.note || '—'} caption={movement.note ? 'الوصف' : 'الوصف: —'} />
            {movement.linkedOrderId ? <ObjectRow label={`طلب ${movement.linkedOrderId}`} caption="مرتبط بـ" /> : null}
            {movement.linkedDeliveryId ? <ObjectRow label={movement.linkedDeliveryId} caption="مرتبط بتوصيل" /> : null}
            {movement.linkedDebtId ? <ObjectRow label={movement.linkedDebtId} caption="مرتبط بمستحق" /> : null}
          </Surface>
          {isDraft ? (
            <>
              <p className="sim-form-help">مسودة لم تُحفظ — لا تدخل في أي رصيد.</p>
              {/* الالتزام في لحظة الظهور لا في الضغط: draft/save هنا يعيد
                  رسم الورقة (isDraft=false) فيفكّ SaveButton قبل استكمال
                  ثبات ✓ — مؤقّت onSaveShown في Button يُلغى بالفكّ فلا
                  إغلاق أصلًا. الالتزام عند onSaveShown (قبل طلب الإغلاق
                  نفسه) يبقي الزر مركّبًا طوال الحفظ المرئي، والإضاءة ت11
                  ما زالت بعد onClosed (الالتزام سبق الإغلاق بـ~250ms). */}
              <SaveButton
                label="احفظ المسودة"
                save={() => Promise.resolve()}
                onSaveShown={() => { dispatch({ type: 'draft/save' }); requestSheetClose(dispatch); }}
              />
              <div className="sim-sheet__gap" />
              <Button variant="text" onPress={() => { dispatch({ type: 'draft/discard' }); dispatch({ type: 'ui/openSheet', id: null }); }}>
                تجاهل المسودة
              </Button>
            </>
          ) : null}
        </SheetBody>
      </ObjectSheet>
    );
  }

  if (debt) {
    const settled = !sticky.payable && debt.settled;
    return (
      <ObjectSheet
        label={title}
        leading={<EntityMark size="lg" value={debt.party} />}
        value={<Money size="lg" value={moneyText(debt.remaining)} debt={debt.side} />}
        trailing={settled ? <StatusBadge tone="done" label="سُدّد" /> : debt.overdue ? <StatusBadge tone="problem" label="متأخر" /> : undefined}
        onDismiss={onDismiss}
      >
        <SheetBody>
          <Surface>
            <ObjectRow label={debt.party} caption={debt.side === 'forYou' ? 'مستحق لك' : 'التزام عليك'} leading={<EntityMark value={debt.party} />} />
            <ObjectRow label={DEBT_KIND_WORDS[debt.kind]} caption="النوع" />
            <ObjectRow label="الإجمالي" value={<span className="sim-money">{moneyText(debt.total)} د</span>} />
            <ObjectRow label="المدفوع" value={<span className="sim-money">{moneyText(debt.paid)} د</span>} />
            <ObjectRow label="المتبقي" value={<span className="sim-money">{moneyText(debt.remaining)} د</span>} />
            <ObjectRow label="الاستحقاق" value={<span>{debt.dueDate ? dateDisplay(debt.dueDate) : '—'}</span>} />
            <ObjectRow
              label={settled ? 'سُدّد' : debt.overdue ? 'متأخر' : '—'}
              caption={settled ? 'الحالة' : debt.overdue ? 'الحالة: متأخر' : 'الحالة: —'}
            />
            {debt.linkedOrderId ? <ObjectRow label={`طلب ${debt.linkedOrderId}`} caption="مرتبط بـ" /> : null}
            {debt.note ? <ObjectRow label={debt.note} caption="القصة" /> : null}
          </Surface>
          {settled ? (
            <p className="sim-form-help">سُدّد بالكامل — لا تحصيل عليه.</p>
          ) : debt.side === 'forYou' ? (
            <>
              <ActionBar
                label="تحصيل"
                onPress={() => dispatch({ type: 'ui/openSheet', id: `pay:${debt.id}` })}
              />
            </>
          ) : (
            <p className="sim-form-help">التزامك للمورد — سجّل سدادك من الأزرار السريعة ← خارج.</p>
          )}
        </SheetBody>
      </ObjectSheet>
    );
  }

  const order = state.orders.find((o) => o.id === refId);
  if (order) {
    const viewStatus = orderStatusOf(order);
    const STATUS_WORDS: Record<string, string> = {
      scheduled: 'مجدول', overdue: 'متأخر', deliveredUnpaid: 'مُسلّم – بانتظار الدفع',
      completed: 'مكتمل', cancelled: 'ملغى',
    };
    // مانج §4.1: التسليم من «مجدول» فقط وبسعر معروف (E-PRICE-REQUIRED)،
    // و«تحصيل» في المُسلّم بانتظار الدفع فقط.
    const deliverable = viewStatus === 'scheduled' && order.price !== null;
    return (
      <ObjectSheet
        label={title}
        leading={<EntityMark size="lg" value={order.customer} />}
        value={order.price !== null ? <Money size="lg" value={moneyText(order.price)} /> : undefined}
        trailing={<StatusBadge tone={viewStatus === 'overdue' ? 'problem' : viewStatus === 'deliveredUnpaid' ? 'waiting' : viewStatus === 'completed' ? 'done' : viewStatus === 'cancelled' ? 'neutral' : 'info'} label={STATUS_WORDS[viewStatus] ?? viewStatus} />}
        onDismiss={onDismiss}
      >
        <SheetBody>
          <Surface>
            <ObjectRow label={order.customer} caption="العميل" leading={<EntityMark value={order.customer} />} />
            <ObjectRow label={order.content || '—'} caption={order.content ? 'المحتوى' : 'المحتوى: —'} />
            <ObjectRow label="السعر" value={<span className="sim-money">{order.price !== null ? `${moneyText(order.price)} د` : '—'}</span>} />
            <ObjectRow
              label="الموعد"
              value={<span>{order.dueDate ? `${dateDisplay(order.dueDate)}${order.time ? ` · ${time12(order.time)}` : ''}` : '—'}</span>}
            />
            {order.durationMinutes ? <ObjectRow label="المدة" value={<span>{`${order.durationMinutes} دقيقة`}</span>} /> : null}
            <ObjectRow label="الحالة" value={<span>{STATUS_WORDS[viewStatus] ?? viewStatus}</span>} />
            {order.reason ? <ObjectRow label={order.reason} caption="سبب التأجيل" /> : null}
            {order.linkedDebtId ? <ObjectRow label={order.linkedDebtId} caption="مرتبط بمستحق" /> : null}
            {order.linkedMovementId ? <ObjectRow label={`حركة ${order.linkedMovementId}`} caption="مرتبط بحركة" /> : null}
            {order.linkedDeliveryId ? <ObjectRow label={order.linkedDeliveryId} caption="مرتبط بتوصيل" /> : null}
          </Surface>
          {order.needsReview ? (
            <>
              <ActionBar
                label="اعتمد الطلب"
                onPress={() => {
                  dispatch({ type: 'order/status', id: order.id });
                  dispatch({ type: 'ui/openSheet', id: null });
                }}
              />
            </>
          ) : deliverable ? (
            <>
              <ActionBar
                label="تم التسليم"
                onPress={() => {
                  dispatch({ type: 'order/deliver', id: order.id });
                  dispatch({ type: 'ui/openSheet', id: null });
                }}
              />
            </>
          ) : order.missing?.length ? (
            <p className="sim-form-help">{`بيانات غير مكتملة — الناقص: ${order.missing.join(' و')}.`}</p>
          ) : viewStatus === 'deliveredUnpaid' ? (
            <p className="sim-form-help">بانتظار التحصيل — حصّل المتبقي من المستحقات.</p>
          ) : null}
        </SheetBody>
      </ObjectSheet>
    );
  }

  const delivery = state.deliveries.find((d) => d.id === refId);
  if (delivery) {
    const driverView = state.role === 'driver';
    const valid = delivery.quotes.find((q) => q.state === 'valid');
    const expired = valid?.expiresInMinutes !== undefined && minutesSinceOpen() > valid.expiresInMinutes;
    const STAGE_WORDS: Record<string, string> = {
      created: 'أُنشئ', awaitingQuote: 'بانتظار عرض سعر', quoteArrived: 'عرض سعر وصل',
      accepted: 'مقبول', inProgress: 'قيد التنفيذ', done: 'تمّ', failed: 'تعذّر',
    };
    return (
      <ObjectSheet
        label={title}
        leading={<EntityMark size="lg" value={delivery.owner} />}
        value={valid ? <Money size="lg" value={moneyText(valid.amount)} /> : undefined}
        trailing={<StatusBadge tone={delivery.status === 'failed' ? 'problem' : delivery.status === 'done' ? 'done' : 'info'} label={STAGE_WORDS[delivery.status] ?? delivery.status} />}
        onDismiss={onDismiss}
      >
        <SheetBody>
          <Surface>
            <ObjectRow label={delivery.owner} caption="المالك" leading={<EntityMark value={delivery.owner} />} />
            <ObjectRow label={`${delivery.from} ← ${delivery.to}`} caption="من ← إلى" />
            <ObjectRow label="الموعد" value={<span>{`${dateDisplay(delivery.date)}${delivery.time ? ` · ${time12(delivery.time)}` : ''}`}</span>} />
            <ObjectRow label={delivery.driver ?? '—'} caption={delivery.driver ? 'السائق' : 'السائق: —'} />
            <ObjectRow label="المرحلة" value={<span>{STAGE_WORDS[delivery.status] ?? delivery.status}</span>} />
            {delivery.description ? <ObjectRow label={delivery.description} caption="الوصف" /> : null}
            {delivery.quotes.map((q, i) => (
              <ObjectRow
                key={i}
                label={`${moneyText(q.amount)} د · ${time12(q.time)}`}
                caption={q.state === 'accepted' ? 'عرض مقبول' : q.state === 'superseded' ? 'مستبدل' : expired ? 'انتهى' : 'ساري'}
                value={<span className="sim-money">{moneyText(q.amount)} د</span>}
              />
            ))}
          </Surface>
          {delivery.status === 'quoteArrived' && !driverView && !expired ? (
            <ActionBar
              label="اقبل العرض"
              onPress={() => {
                dispatch({ type: 'quote/accept', deliveryId: delivery.id });
                dispatch({ type: 'ui/openSheet', id: null });
              }}
            />
          ) : null}
          {delivery.status === 'quoteArrived' && !driverView && expired ? (
            <p className="sim-form-help">انتهى عرض السعر — اطلب عرضًا جديدًا.</p>
          ) : null}
          {delivery.status === 'awaitingQuote' && driverView ? (
            <DriverQuoteForm deliveryId={delivery.id} />
          ) : null}
          {delivery.status === 'quoteArrived' && driverView ? (
            <p className="sim-form-help">عرضك بانتظار قرار المالك.</p>
          ) : null}
          {delivery.status === 'inProgress' && driverView ? (
            <DriverCompleteForm deliveryId={delivery.id} />
          ) : null}
          {delivery.status === 'failed' && !driverView && !delivery.issueClosed ? (
            <>
              <p className="sim-form-help">سائقك اعتذر عن التسليم — القرار لك دون إعادة البيانات:</p>
              <ActionBar
                label="وافق على المقترح"
                onPress={() => {
                  dispatch({ type: 'issue/resolve', deliveryId: delivery.id, approve: true });
                  dispatch({ type: 'ui/openSheet', id: null });
                }}
              />
              <div className="sim-sheet__gap" />
              <Button variant="text" onPress={() => { dispatch({ type: 'issue/resolve', deliveryId: delivery.id, approve: false }); dispatch({ type: 'ui/openSheet', id: null }); }}>
                ارفض وأعد المهمة للسائق
              </Button>
            </>
          ) : null}
        </SheetBody>
      </ObjectSheet>
    );
  }

  if (fund) {
    const draft = state.movements.find((m) => !m.saved && (m.fund === fund.id || m.from === fund.id));
    const fundMovements = state.movements.filter((m) => m.saved && (m.fund === fund.id || m.from === fund.id || m.to === fund.id)).slice(-6).reverse();
    return (
      <ObjectSheet
        label={title}
        leading={<EntityMark size="lg" value={fund.name} />}
        value={<Money size="lg" value={moneyText(fundBalance(state.movements, fund.id))} />}
        trailing={draft ? <StatusBadge tone="waiting" label="مسودة" /> : undefined}
        onDismiss={onDismiss}
      >
        <SheetBody>
          <Surface>
            <ObjectRow label="الرصيد الآن" value={<span className="sim-money">{moneyText(fundBalance(state.movements, fund.id))} د</span>} />
            {draft ? <ObjectRow label={`مسودة ${moneyText(draft.amount)} د`} caption="حركة لم تُحفظ على هذا الصندوق" leading={<DraftIcon size={24} />} onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${draft.id}` })} /> : null}
            {fundMovements.map((m) => (
              <ObjectRow
                key={m.id}
                label={`${m.type === 'in' ? 'داخل' : m.type === 'out' ? 'خارج' : 'تحويل'} · ${m.party ?? m.note ?? '—'}`}
                caption={`${m.id} · ${whenLine(m.date, m.time)}`}
                value={<span className="sim-money">{moneyText(m.amount)} د</span>}
                onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${m.id}` })}
              />
            ))}
          </Surface>
        </SheetBody>
      </ObjectSheet>
    );
  }

  return (
    <ObjectSheet label={title} onDismiss={onDismiss}>
      <SheetBody>
        <EmptyState label="لا تفاصيل لهذا الكائن في هذه النسخة." />
      </SheetBody>
    </ObjectSheet>
  );
}

/** جولة المستخدم: «عدّل العرض» — المحرر الحقيقي (م1 §5.6) بوضع التعديل:
 *  الصور بمكوّنها الحقيقي (صور العرض الحالية بلا عناوين في المحاكاة —
 *  تعديلها يبقى محليًا؛ مخفّض المحاكاة يحفظ السعر فقط كما في الجولة
 *  السابقة)، والسعر المعدَّل يذهب للمراجعة كع4 تمامًا (listing/edit). */
export function EditListingSheet({ listingId, onDismiss }: { listingId: string; onDismiss: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const listing = state.listings.find((l) => l.id === listingId);
  // الصور الحالية بعددها (بلا عناوين — المحاكاة بلا صور حقيقية)، وحالتها
  // محلية في الورقة.
  const [photos, setPhotos] = useState<readonly PhotoItem[]>(() =>
    listing
      ? Array.from({ length: listing.imageCount }, (_, i): PhotoItem => ({ value: `photo-${listing.id}-${i}` }))
      : [],
  );
  if (!listing) return null;
  return (
    <ListingEditor
      editing
      draft={{
        label: listing.title,
        unit: listing.minOrder,
        price: moneyText(listing.price ?? 0),
        mode: 'single',
        items: [],
      }}
      onDismiss={onDismiss}
      onChange={(draft: ListingEditorDraft) => {
        // ق2 — بلا صورة أصلًا: خطأ الرافع نفسه ولا إرسال.
        if (photos.length === 0) return;
        const price = Math.round(Number(draft.price ?? 0) * 1000);
        if (!Number.isFinite(price) || price <= 0) return;
        dispatch({ type: 'listing/edit', listingId: listing.id, price });
        dispatch({ type: 'ui/openSheet', id: null });
      }}
      photos={
        <PhotoUploader
          label={`صور ${listing.title}`}
          items={photos}
          onChange={(items) => setPhotos(items.map((p) => ({ ...p, state: 'idle' })))}
        />
      }
      save={<SaveState saveState="draft" />}
    />
  );
}

/** ورقة الدفعة (ر2.3): amount + fund + the «اكتب مبلغاً حتى … د» error —
 *  الصندوق بـFundPicker الحقيقي (كورقة الحركة نفسها: خيارات بأرصدتها
 *  الحية). */
export function PaymentSheet({ debtId, onDismiss }: { debtId: string; onDismiss: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const debt = state.debts.find((d) => d.id === debtId);
  const [form, setForm] = useState<{ amount: string; fund: FundId | undefined }>({ amount: '', fund: undefined });
  const amount = Math.round(Number.parseFloat(form.amount) * 1000);
  const tooMuch = debt !== undefined && Number.isFinite(amount) && amount > debt.remaining;
  const complete = debt !== undefined && amount > 0 && !tooMuch && form.fund !== undefined;
  if (!debt) return null;
  return (
    <Sheet label={`تحصيل · ${debt.party}`} variant="form" onDismiss={onDismiss}>
      <SheetBody>
        <AmountField
          label="المبلغ"
          value={form.amount}
          onChange={(v) => setForm((f) => ({ ...f, amount: v }))}
          caption={`المتبقي ${moneyText(debt.remaining)} د`}
        />
        {tooMuch ? <p className="sim-form-help sim-form-help--error">{`اكتب مبلغاً حتى ${moneyText(debt.remaining)} د.`}</p> : null}
        <FundPicker
          label="الصندوق"
          direction="in"
          items={FUNDS.map((f) => ({
            value: f.id,
            label: f.name,
            balance: moneyText(fundBalance(state.movements, f.id)),
          }))}
          value={form.fund}
          onChange={(v) => setForm((f) => ({ ...f, fund: v as FundId }))}
        />
        <SaveState saveState="draft" />
        <SaveButton
          label="تحصيل"
          disabled={!complete}
          save={() => {
            if (!complete || !form.fund) return;
            dispatch({ type: 'debt/pay', debtId: debt.id, amount, fund: form.fund });
          }}
          onSaveShown={() => requestSheetClose(dispatch)}
        />
      </SheetBody>
    </Sheet>
  );
}

/** A listing's details sheet (§5.8): Gallery الحقيقية (صور المحاكاة
 *  بعددها — بلا ملفات)، وPriceTierTable الحقيقية (مقفلة للزائر)،
 *  وSupplierHeader وContactBar الحقيقيتان (رقم المورد ليس في بيانات
 *  المحاكاة فالشريط بأزراره بلا رقم؛ للزائر مقفول ق2). */
export function ListingSheet({ listing, onDismiss }: { listing: Listing; onDismiss: () => void }) {
  const dispatch = useSimDispatch();
  const state = useSim();
  const locked = state.role === 'guest' && !state.buyer;
  const ownApproved = state.role === 'supplier' && listing.supplier === 'مخبز الأصيل للجملة' && listing.status === 'approved';
  const supplierListings = state.listings.filter((l) => l.supplier === listing.supplier);
  return (
    <Sheet label={listing.title} onDismiss={onDismiss}>
      <SheetBody>
        <Gallery
          items={Array.from({ length: listing.imageCount }, (_, i) => ({
            value: simPhotoDataUrl(i),
            caption: listing.title,
          }))}
        />
        <PriceTierTable
          items={
            listing.tiers
              ? listing.tiers.map((t) => ({ from: t.min, to: t.max ?? undefined, price: moneyText(t.price) }))
              : [{ from: 1, price: moneyText(listing.price ?? 0) }]
          }
          locked={locked}
        />
        <SupplierHeader
          label={listing.supplier}
          caption={listing.governorate}
          items={supplierListings.length}
        />
        <ContactBar value="" label={listing.supplier} market locked={locked} />
        {ownApproved ? (
          <ObjectRow
            label="عدّل العرض"
            caption="السعر الجديد يذهب للمراجعة كما في ع4"
            onPress={() => {
              dispatch({ type: 'ui/openListing', id: null });
              dispatch({ type: 'ui/openSheet', id: `editListing:${listing.id}` });
            }}
          />
        ) : null}
        <ObjectRow
          label="أبلغ عن العرض"
          caption="more"
          onPress={() => {
            // The listing slot shadows the sheet slot, so the report sheet
            // only appears after the listing sheet leaves (جولة الناقد: the
            // row was dead — the report sheet never showed).
            dispatch({ type: 'ui/openListing', id: null });
            dispatch({ type: 'ui/openSheet', id: `report:${listing.id}` });
          }}
        />
      </SheetBody>
    </Sheet>
  );
}

/** The report sheet (ر5.3) — جولة المستخدم: the reason rows are TEMPORARY
 *  built rows under the ReportSheet marker (its §5.2.7 reasons), and the
 *  report really lands on the listing for the reviewer's queue. */
export function ReportSheetShell({ listing, onDismiss }: { listing: Listing; onDismiss: () => void }) {
  const dispatch = useSimDispatch();
  // ReportSheet الحقيقية: أسباب §5.2.7 من التطبيق، والإرسال يبلّغ عرضًا
  //  حقيقيًا فيطابق طابور المراجعة (ر5.3).
  return (
    <ReportSheet
      items={['معلومات مضللة', 'إعلان مزعج', 'مخالف لقواعد السوق']}
      onDismiss={onDismiss}
      onChange={(index) => {
        const reasons = ['معلومات مضللة', 'إعلان مزعج', 'مخالف لقواعد السوق'];
        dispatch({ type: 'listing/report', listingId: listing.id, reason: reasons[index] ?? 'معلومات مضللة' });
        // الورقة الحقيقية لا تُغلق نفسها — الإغلاق من التطبيق بعد الإرسال.
        dispatch({ type: 'ui/openSheet', id: null });
      }}
    />
  );
}

/** ورقة «عرض جديد» — المحرر الحقيقي نفسه (م1 §5.6): الصور برافعها الحقيقي
 *  (مدخل الملف يعمل على الجهاز — على الهاتف تُضاف صور حقيقية)، والشرائح
 *  بمنشئها الحقيقي (يضيف صفوفه بأسعارها المصادَقة داخله)، والتطبيق
 *  يبني الإرسال: بلا صورة خطأ الرافع نفسه (ق2) ولا إرسال. */
export function NewListingSheet({ onDismiss }: { onDismiss: () => void }) {
  const dispatch = useSimDispatch();
  // الصور بيد التطبيق — الرافع الحقيقي يبلّغ الإضافات والحذف والترتيب.
  const [photos, setPhotos] = useState<readonly PhotoItem[]>([]);
  const [photoError, setPhotoError] = useState<'idle' | 'error'>('idle');
  // الشرائح بيد التطبيق — المنشئ الحقيقي يطبّع الحدود ويصادق سعر كل صف.
  const [tiers, setTiers] = useState<readonly BuilderTier[]>([]);
  const tiersReady = tiers.length > 0 && tiers.every((t) => Number(t.price) > 0);
  return (
    <ListingEditor
      editing={false}
      draft={{ items: tiers }}
      onDismiss={onDismiss}
      onChange={(draft: ListingEditorDraft) => {
        // ق2 — بلا صورة: خطأ الرافع نفسه ولا إرسال.
        if (photos.length === 0) {
          setPhotoError('error');
          return;
        }
        // شرائح بلا صف كامل: سطر التطبيق تحت المنشئ ظاهر — لا إرسال.
        if (draft.mode === 'tiers' && !tiersReady) return;
        const single = Math.round(Number(draft.price ?? 0) * 1000);
        if (draft.mode === 'single' && (!Number.isFinite(single) || single <= 0)) return;
        dispatch({
          type: 'listing/create',
          input: {
            title: draft.label ?? '',
            unit: draft.unit ?? '',
            imageCount: photos.length,
            tiers:
              draft.mode === 'single'
                ? [{ min: 1, max: null, price: single }]
                : tiers.map((t) => ({ min: t.from, max: t.to ?? null, price: Math.round(Number(t.price) * 1000) })),
          },
        });
        dispatch({ type: 'ui/openSheet', id: null });
      }}
      photos={
        <PhotoUploader
          label="صور العرض"
          items={photos}
          state={photoError}
          onChange={(items) => {
            setPhotoError('idle');
            setPhotos(items.map((p) => ({ ...p, state: 'idle' })));
          }}
        />
      }
      tiers={
        <>
          <PriceTierBuilder label="شرائح السعر" unit="عبوة" items={tiers} onChange={(items) => setTiers(items)} />
          {!tiersReady ? <p className="sim-form-help">أضف شريحة واحدة على الأقل بسعرها.</p> : null}
        </>
      }
      save={<SaveState saveState="draft" />}
    />
  );
}

/** MC3 — ورقة «عملية جديدة» (4.2): قائمة مفاتيح العمليات الأربعة نفسها
 *  وترتيبها في الصف (C-07)؛ الضغط على عنصر يفتح ورقة الحركة بالمفتاح
 *  المعروض — بلا ورقة ثانية في DOM (ق1)، وإغلاق النموذج يعود إلى القسم. */
export function NewOperationSheet({ onDismiss }: { onDismiss: () => void }) {
  const dispatch = useSimDispatch();
  const state = useSim();
  // المرتجع بعد المقاطعة (P-12): مسودة حركة لم تُحفظ — ReviewCard
  //  المطوية بنتيجتها، وفتحها يعيد ورقة المسودة (حفظها أو تجاهلها).
  const draft = state.movements.find((m) => !m.saved);
  return (
    <Sheet label="عملية جديدة" onDismiss={onDismiss}>
      <SheetBody>
        {draft ? (
          <ReviewCard
            label={`مسودة ${draft.type === 'in' ? 'داخل' : draft.type === 'out' ? 'خارج' : 'تحويل'} · ${draft.note || 'بلا وصف'}`}
            caption="حركة لم تُحفظ — لا تدخل في أي رصيد"
            amount={{ value: draft.amount / 1000 }}
            choices={[
              { value: 'open', label: 'أكمل المسودة' },
              { value: 'discard', label: 'تجاهل المسودة' },
            ]}
            onChoose={(v) => {
              if (v === 'open') dispatch({ type: 'ui/openSheet', id: `object:${draft.id}` });
              else dispatch({ type: 'draft/discard' });
            }}
          />
        ) : null}
        {/* QuickActions الحقيقية بlayout=list: العناصر نفسها وترتيب C-07
            (ورقة واحدة في DOM — الاختيار يفتح ورقة النموذج). */}
        <QuickActions
          layout="list"
          label="عملية جديدة"
          items={QUICK_ACTIONS.map((a) => ({
            value: a.value,
            label: a.label,
            fullLabel: a.fullLabel,
            icon:
              a.value === 'sale' ? (
                <OpSaleIcon />
              ) : a.value === 'collect_pay' ? (
                <OpCollectPayIcon />
              ) : a.value === 'expense' ? (
                <OpExpenseIcon />
              ) : (
                <OpOwnerIcon />
              ),
          }))}
          onPress={(value) => dispatch({ type: 'ui/openSheet', id: `movement:${value}` })}
        />
      </SheetBody>
    </Sheet>
  );
}

/** The movement form (2.7's ورقة «سجّل حركة») — جولة المستخدم: the form now
 *  WORKS end to end. The batch-2 controls that own type/fund/date are still
 *  markers, so until they mount the sim offers TEMPORARY real controls
 *  (built SegmentedControl rows) under each marker — documented in
 *  REPORT-SIM as a temporary accommodation; the save stays disabled with its
 *  reason until the form is complete. MC3: الأزرار السريعة و«عملية جديدة»
 *  تفتحها بمفتاح العملية (preset) فيصير النوع وورد مانج جاهزين. */
export function MovementSheet({ onDismiss, preset }: { onDismiss: () => void; preset?: { op: Movement['op']; type: 'in' | 'out' } }) {
  const dispatch = useSimDispatch();
  const state = useSim();
  const [form, setForm] = useState<{
    type: MovementInput['type'] | undefined;
    /** مانج §10.2: تصنيف المصروف من ChoiceGrid. */
    category: string | null;
    fund: FundId | undefined;
    from: FundId | undefined;
    to: FundId | undefined;
    amount: string;
    party: string;
    note: string;
    /** التاريخ ISO (DateLine تعيده). */
    day: string;
  }>({ type: preset?.type, category: null, fund: undefined, from: undefined, to: undefined, amount: '', party: '', note: '', day: SIM_TODAY });
  // خطأ «اختر النوع» عند المحاولة والحفظ بلا نوع (§1.5-4).
  const [touchedType, setTouchedType] = useState(false);
  const amountOk = Number.parseFloat(form.amount) > 0;
  const transferReady = form.type !== 'transfer' || (form.from !== undefined && form.to !== undefined && form.from !== form.to);
  const sameFund = form.type === 'transfer' && form.from !== undefined && form.to !== undefined && form.from === form.to;
  const complete = form.type !== undefined && amountOk && transferReady && (form.type === 'transfer' || form.fund !== undefined);
  // خيارات FundPicker: الصندوقان بأرصدتهما الحية (Money يخفيها بالمخفي).
  const fundOptions = FUNDS.map((f) => ({
    value: f.id,
    label: f.name,
    balance: moneyText(fundBalance(state.movements, f.id)),
  }));
  // خيارات PartyPicker: الأطراف المعروفون من بيانات المحاكاة.
  const partyOptions = [
    ...Object.values(OTHER_PARTIES),
    ...new Set(state.movements.filter((m) => m.party).map((m) => m.party!)),
    ...new Set(state.debts.map((d) => d.party)),
  ].map((p) => ({ value: p, label: p }));
  return (
    <Sheet label="سجّل حركة" variant="form" onDismiss={onDismiss}>
      <SheetBody>
        {/* MovementTypeControl الحقيقي (§1.5): ثلاثة أجزاء بحالتها. */}
        <MovementTypeControl
          value={form.type}
          onChange={(v) => { setTouchedType(true); setForm((f) => ({ ...f, type: v as MovementInput['type'] })); }}
          state={touchedType && !form.type ? 'error' : 'idle'}
        />
        <AmountField
          label="المبلغ"
          value={form.amount}
          onChange={(amount) => setForm((f) => ({ ...f, amount }))}
        />
        {/* AmountKeypad الحقيقي (§1.4): المفاتيح تُطبَّق من التطبيق على
            قيمة الحقل — النقطة مرة، وثلاث كسور، والمسح الطويل يمسح الكل. */}
        <AmountKeypad
          value={form.amount}
          onChange={(key) =>
            setForm((f) => {
              if (key === 'backspace') return { ...f, amount: f.amount.slice(0, -1) };
              if (key === '.') return f.amount.includes('.') ? f : { ...f, amount: f.amount === '' ? '0.' : f.amount + '.' };
              if (key === '000') {
                const frac = f.amount.split('.')[1] ?? '';
                if (f.amount.includes('.') && frac.length + 3 > 3) return f;
                return { ...f, amount: f.amount + '000' };
              }
              const frac = f.amount.split('.')[1] ?? '';
              if (f.amount.includes('.') && frac.length + 1 > 3) return f;
              return { ...f, amount: f.amount + key };
            })
          }
          onLongPress={() => setForm((f) => ({ ...f, amount: '' }))}
        />
        {form.type === 'transfer' ? (
          <>
            {/* FundPicker الحقيقيان (§3.5): من/إلى بأرصدتهما، والخطأ
                المباشر عند تشابه الصندوقين. */}
            <FundPicker
              label="من"
              direction="transfer"
              items={fundOptions}
              value={form.from}
              state={sameFund ? 'error' : 'idle'}
              onChange={(v) => setForm((f) => ({ ...f, from: v as FundId }))}
            />
            <FundPicker
              label="إلى"
              direction="transfer"
              items={fundOptions}
              value={form.to}
              state={sameFund ? 'error' : 'idle'}
              onChange={(v) => setForm((f) => ({ ...f, to: v as FundId }))}
            />
            {sameFund ? <p className="sim-form-help sim-form-help--error">من وإلى لا يكونان الصندوق نفسه.</p> : null}
          </>
        ) : (
          <FundPicker
            label="الصندوق"
            direction={form.type === 'out' ? 'out' : 'in'}
            items={fundOptions}
            value={form.fund}
            onChange={(v) => setForm((f) => ({ ...f, fund: v as FundId }))}
          />
        )}
        {/* PartyPicker الحقيقي (§1.10): الأطراف المعروفون من بيانات
            المشروع، وصف الإضافة يقبل طرفًا جديدًا، والمسح يفرّغ الحقل. */}
        <PartyPicker
          label="الطرف"
          mode="party"
          items={partyOptions}
          value={form.party ? { value: form.party, label: form.party } : undefined}
          onChange={(p) => setForm((f) => ({ ...f, party: p?.label ?? '' }))}
        />
        {/* التصنيف مانج (§10.2): ChoiceGrid الحقيقية في رحلة المصروف
            فقط — صندوق مغلق بلا «توصيل طلب» (داخلي من الطلب). */}
        {form.type === 'out' ? (
          <ChoiceGrid
            label="تصنيف المصروف"
            items={EXPENSE_CATEGORIES}
            value={form.category}
            onChange={(v) => setForm((f) => ({ ...f, category: v }))}
          />
        ) : null}
        {/* DateLine الحقيقية (مانج 2.4): «التاريخ: اليوم» وفتح شبكة
            الشهر المقفولة عند اليوم المثبت للمحاكاة. */}
        <DateLine
          value={form.day}
          today={SIM_TODAY}
          onChange={(v) => setForm((f) => ({ ...f, day: v }))}
        />
        <TextArea
          label="ملاحظة"
          value={form.note}
          onChange={(note) => setForm((f) => ({ ...f, note }))}
          caption="اختياري"
        />
        <SaveState saveState="draft" />
        {!complete ? (
          <p className="sim-form-help">
            {sameFund
              ? 'اختر صندوقين مختلفين للتحويل.'
              : !form.type
                ? 'اختر النوع.'
                : !amountOk
                  ? 'اكتب المبلغ.'
                  : form.type === 'transfer'
                    ? 'اختر من وإلى.'
                    : 'اختر الصندوق.'}
          </p>
        ) : null}
        <SaveButton
          label="احفظ الحركة"
          disabled={!complete}
          save={() => {
            if (!complete || !form.type) return;
            const input: MovementInput = {
              type: form.type,
              ...(form.type === 'out' && form.category ? { category: form.category as MovementInput['category'] } : {}),
              ...(preset ? { op: preset.op } : {}),
              fund: form.type === 'transfer' ? undefined : form.fund,
              from: form.type === 'transfer' ? form.from : undefined,
              to: form.type === 'transfer' ? form.to : undefined,
              amount: Math.round(Number.parseFloat(form.amount) * 1000),
              party: form.party.trim() || null,
              note: form.note,
              date: form.day !== SIM_TODAY ? form.day : undefined,
            };
            dispatch({ type: 'movement/save', input });
          }}
          onSaveShown={() => requestSheetClose(dispatch)}
        />
      </SheetBody>
    </Sheet>
  );
}

/** The order form (مانج P-60's ورقة الطلب — أعادتها MC3) — جولة المستخدم: the form WORKS.
 *  The customer/date/time pickers are still markers; until they mount the
 *  sim offers TEMPORARY real inputs (a TextField for the customer, اليوم /
 *  غدًا / بعد غد chips for the date, a TextField parsing «4:00 م» for the
 *  time) — documented in REPORT-SIM as a temporary accommodation. Without a
 *  price the order saves ببيانات غير مكتملة (أ2: بداية الطلب «مجدول» ولا
 *  «مسودة» ولا «اتفاق مبدئي» في مانج). */
export function NewOrderSheet({ onDismiss }: { onDismiss: () => void }) {
  // ح39 — «إظهار المزيد»: الملاحظة الاختيارية تُطوى وتتوسع في
  // المكان بالقصّ (الاستعمال الحقيقي للأداة في المحاكاة).
  const expandRef = useRef<HTMLDivElement | null>(null);
  const expand = useExpandInPlace(expandRef);
  const dispatch = useSimDispatch();
  const [form, setForm] = useState<{
    customer: string;
    content: string;
    price: string;
    dueDay: 'today' | 'tomorrow' | 'afterTomorrow' | null;
    time: string;
    note: string;
    /** أ9: بنود الطلب — من LineItemRow (المنتج والكمية والسعر). */
    lines: readonly { product: string; qty: number; unit: string; price: number }[];
  }>({ customer: '', content: '', price: '', dueDay: null, time: '', note: '', lines: [] });
  const DUE_DAYS: readonly { value: 'today' | 'tomorrow' | 'afterTomorrow'; label: string; iso: string }[] = [
    { value: 'today', label: 'اليوم', iso: '2026-11-27' },
    { value: 'tomorrow', label: 'غدًا', iso: '2026-11-28' },
    { value: 'afterTomorrow', label: 'بعد غد', iso: '2026-11-29' },
  ];
  const timeIso = form.time.trim() ? parseTimeInput(form.time) : null;
  const timeInvalid = form.time.trim() !== '' && timeIso === null;
  const missingCustomer = !form.customer.trim();
  const missingDate = form.dueDay === null;
  const priceValue = form.price.trim() === '' ? null : Math.round(Number.parseFloat(form.price) * 1000);
  const priceInvalid = priceValue !== null && (!Number.isFinite(priceValue) || priceValue <= 0);
  // ر3.1's expected error: بلا سعر تُحفظ بيانات غير مكتملة — النقص لا يمنع الحفظ.
  const blocked = missingCustomer || missingDate || timeInvalid || priceInvalid;
  const blockedReason = missingCustomer
    ? 'اكتب اسم العميل.'
    : missingDate
      ? 'اختر موعد التسليم.'
      : priceInvalid
        ? 'اكتب سعرًا صحيحًا — أو اتركه فارغًا ليُحفظ ببيانات غير مكتملة.'
        : null; // خطأ الوقت يظهر تحت حقل الوقت نفسه — لا تكرار
  return (
    <Sheet label="طلب جديد" variant="form" onDismiss={onDismiss}>
      <SheetBody>
        <div className="sim-later-inline" data-sim-later="PartyPicker">
          <span className="sim-later__name">يُركَّب لاحقًا: <LaterComp name="PartyPicker" /></span>
          <span className="sim-later__note">بديل مؤقت: كتابة الاسم مباشرة</span>
        </div>
        <TextField
          label="العميل"
          placeholder="مثال: سلمى الحوراني"
          value={form.customer}
          onChange={(customer) => setForm((f) => ({ ...f, customer }))}
        />
        <TextArea
          label="المحتوى"
          value={form.content}
          onChange={(content) => setForm((f) => ({ ...f, content }))}
        />
        <AmountField
          label="السعر"
          value={form.price}
          onChange={(price) => setForm((f) => ({ ...f, price }))}
        />
        <div className="sim-later-inline" data-sim-later="DatePicker">
          <span className="sim-later__name">يُركَّب لاحقًا: <LaterComp name="DatePicker" /></span>
          <span className="sim-later__note">بديل مؤقت: اليوم / غدًا / بعد غد</span>
        </div>
        <SegmentedControl
          leading={DUE_DAYS.map((d) => ({ value: d.value, label: d.label }))}
          value={form.dueDay ?? ''}
          onChange={(v) => setForm((f) => ({ ...f, dueDay: v as 'today' | 'tomorrow' | 'afterTomorrow' }))}
          label="موعد التسليم"
        />
        <div className="sim-later-inline" data-sim-later="TimePicker">
          <span className="sim-later__name">يُركَّب لاحقًا: <LaterComp name="TimePicker" /></span>
          <span className="sim-later__note">بديل مؤقت: كتابة الوقت</span>
        </div>
        <TextField
          label="الوقت"
          placeholder="مثال: 4:00 م أو 16:00"
          value={form.time}
          onChange={(time) => setForm((f) => ({ ...f, time }))}
          caption="اختياري"
        />
        {timeInvalid ? <p className="sim-form-help sim-form-help--error">اكتب الوقت مثل 4:00 م أو 16:00.</p> : null}
        <div className="sim-expand" ref={expandRef} style={expand.clipStyle} data-sim-expand={expand.expanded ? 'open' : 'closed'}>
          <TextArea
            label="ملاحظة"
            value={form.note}
            onChange={(note) => setForm((f) => ({ ...f, note }))}
            caption="اختياري"
            style={expand.contentStyle}
          />
        </div>
        <button
          type="button"
          className="sim-expand__toggle"
          data-sim-expand-toggle={expand.expanded ? 'open' : 'closed'}
          onClick={expand.toggle}
        >
          <span className="sim-expand__arrow" style={expand.arrowStyle} aria-hidden="true">▾</span>
          {expand.expanded ? 'أطوِ' : 'إظهار المزيد'}
        </button>
        {blocked && blockedReason ? <p className="sim-form-help">{blockedReason}</p> : null}
        {!blocked && priceValue === null ? (
          <p className="sim-form-help">بلا سعر تُحفظ بيانات الطلب غير مكتملة، ويظهر في «يحتاجك» بخطوة أكمل السعر.</p>
        ) : null}
        {/* أ9 — بنود الطلب: LineItemRow الحقيقية (السحب والتعديل من
            ورقة P-62 لاحقًا؛ هنا الكمية بالعدّاد والسعر في نهايتها). */}
        {form.lines.length ? (
          <Surface label="البنود">
            {form.lines.map((line, i) => (
              <LineItemRow
                key={i}
                label={line.product || 'بند'}
                quantity={line.qty}
                onQuantityChange={(qty) =>
                  setForm((f) => ({ ...f, lines: f.lines.map((l, j) => (j === i ? { ...l, qty } : l)) }))
                }
                unit={line.unit || 'قطعة'}
                caption={line.price ? `${moneyText(line.price)} د` : undefined}
                onEdit={() => setForm((f) => ({ ...f, lines: f.lines.filter((_, j) => j !== i) }))}
              />
            ))}
          </Surface>
        ) : null}
        <Button
          variant="text"
          onPress={() =>
            setForm((f) => ({
              ...f,
              lines: [...f.lines, { product: f.content || 'بند', qty: 1, unit: 'قطعة', price: f.price ? Math.round(Number.parseFloat(f.price) * 1000) : 0 }],
            }))
          }
        >
          أضف بندًا
        </Button>
        <SaveState saveState="draft" />
        <SaveButton
          label="احفظ الطلب"
          disabled={blocked || timeInvalid}
          save={() => {
            if (blocked || timeInvalid) return;
            const iso = DUE_DAYS.find((d) => d.value === form.dueDay)?.iso;
            if (!iso) return;
            const input: OrderInput = {
              customer: form.customer.trim(),
              content: form.content,
              price: priceValue,
              dueDate: iso,
              time: timeIso,
              durationMinutes: null,
              ...(form.lines.length ? { lines: form.lines } : {}),
            };
            dispatch({ type: 'order/save', input });
          }}
          onSaveShown={() => requestSheetClose(dispatch)}
        />
      </SheetBody>
    </Sheet>
  );
}

/** The delivery form (م1 §4.10's ورقة «اطلب توصيلاً») — جولة المستخدم: the
 *  form WORKS. The location/date/time/driver pickers are still markers; the
 *  sim offers TEMPORARY real inputs (from/to TextFields with the known
 *  areas' placeholders, اليوم/غدًا chips, a time TextField parsing «4:00 م»،
 *  and a driver SegmentedControl over the APPROVED drivers only) — the
 *  temporary accommodation is documented in REPORT-SIM. */
export function NewDeliverySheet({ onDismiss }: { onDismiss: () => void }) {
  const dispatch = useSimDispatch();
  const state = useSim();
  const [form, setForm] = useState<{
    from: string;
    to: string;
    day: 'today' | 'tomorrow';
    time: string;
    description: string;
    driver: string | null;
  }>({ from: '', to: '', day: 'today', time: '', description: '', driver: null });
  const approvedDrivers = state.drivers.filter((d) => d.status === 'approved');
  const timeIso = form.time.trim() ? parseTimeInput(form.time) : null;
  const timeInvalid = form.time.trim() !== '' && timeIso === null;
  const complete =
    form.from.trim() !== '' && form.to.trim() !== '' && form.driver !== null && !timeInvalid;
  return (
    <Sheet label="اطلب توصيلاً" variant="form" onDismiss={onDismiss}>
      <SheetBody>
        <div className="sim-later-inline" data-sim-later="LocationSlot">
          <span className="sim-later__name">يُركَّب لاحقًا: <LaterComp name="LocationSlot" /></span>
          <span className="sim-later__note">بديل مؤقت: كتابة المنطتين مباشرة</span>
        </div>
        <TextField label="من" placeholder="مثال: طبربور" value={form.from} onChange={(from) => setForm((f) => ({ ...f, from }))} />
        <TextField label="إلى" placeholder="مثال: الزرقاء، حي معصوم" value={form.to} onChange={(to) => setForm((f) => ({ ...f, to }))} />
        <div className="sim-later-inline" data-sim-later="DateQuickChips">
          <span className="sim-later__name">يُركَّب لاحقًا: <LaterComp name="DateQuickChips" /></span>
          <span className="sim-later__note">بديل مؤقت: اليوم / غدًا</span>
        </div>
        <SegmentedControl
          leading={[
            { value: 'today', label: 'اليوم' },
            { value: 'tomorrow', label: 'غدًا' },
          ]}
          value={form.day}
          onChange={(v) => setForm((f) => ({ ...f, day: v as 'today' | 'tomorrow' }))}
          label="اليوم"
        />
        <div className="sim-later-inline" data-sim-later="TimePicker">
          <span className="sim-later__name">يُركَّب لاحقًا: <LaterComp name="TimePicker" /></span>
          <span className="sim-later__note">بديل مؤقت: كتابة الوقت</span>
        </div>
        <TextField label="الوقت" placeholder="مثال: 4:00 م أو 16:00" value={form.time} onChange={(time) => setForm((f) => ({ ...f, time }))} caption="اختياري" />
        {timeInvalid ? <p className="sim-form-help sim-form-help--error">اكتب الوقت مثل 4:00 م أو 16:00.</p> : null}
        <TextArea
          label="الوصف"
          value={form.description}
          onChange={(description) => setForm((f) => ({ ...f, description }))}
          caption="اختياري"
        />
        <div className="sim-later-inline" data-sim-later="PartyPicker">
          <span className="sim-later__name">يُركَّب لاحقًا: <LaterComp name="PartyPicker" /></span>
          <span className="sim-later__note">بديل مؤقت: السائقون المعتمدون</span>
        </div>
        <SegmentedControl
          leading={approvedDrivers.map((d) => ({ value: d.id, label: d.name }))}
          value={form.driver ?? ''}
          onChange={(v) => setForm((f) => ({ ...f, driver: approvedDrivers.find((d) => d.id === v)?.name ?? null }))}
          label="السائق"
        />
        <SaveState saveState="draft" />
        {!complete ? (
          <p className="sim-form-help">
            {form.from.trim() === '' ? 'اكتب من أين يبدأ التوصيل.' : form.to.trim() === '' ? 'اكتب إلى أين.' : form.driver === null ? 'اختر السائق.' : ''}
          </p>
        ) : null}
        <ActionBar
          label="أرسل الطلب"
          disabled={!complete}
          onPress={() => {
            if (!complete || !form.driver) return;
            const iso = form.day === 'tomorrow' ? '2026-11-28' : '2026-11-27';
            const input: DeliveryInput = {
              from: form.from.trim(),
              to: form.to.trim(),
              date: iso,
              time: timeIso,
              content: form.description,
              driver: form.driver,
            };
            dispatch({ type: 'delivery/create', input });
            dispatch({ type: 'ui/openSheet', id: null });
          }}
        />
      </SheetBody>
    </Sheet>
  );
}

/** جولة المستخدم: the driver's quote form inside ت4's sheet (ر4.1's engine —
 *  the real DriverJobCard mounts its own in part B; this is the sim's
 *  temporary form with the marker riding it). */
function DriverQuoteForm({ deliveryId }: { deliveryId: string }) {
  const dispatch = useSimDispatch();
  const [amount, setAmount] = useState('');
  const fils = Math.round(Number.parseFloat(amount) * 1000);
  const ok = Number.isFinite(fils) && fils > 0;
  return (
    <>
      <div className="sim-later-inline" data-sim-later="QuoteForm">
        <span className="sim-later__name">يُركَّب لاحقًا: نموذج العرض داخل <LaterComp name="DriverJobCard" /></span>
        <span className="sim-later__note">بديل مؤقت — السعر حقيقي ويُستبدل العرض السابق</span>
      </div>
      <AmountField label="سعرك" value={amount} onChange={setAmount} caption="بالدينار" />
      <ActionBar
        label="أرسل العرض"
        disabled={!ok}
        onPress={() => {
          if (!ok) return;
          dispatch({ type: 'quote/submit', deliveryId, amount: fils });
          dispatch({ type: 'ui/openSheet', id: null });
        }}
      />
    </>
  );
}

/** جولة المستخدم: the driver's completion on ت3 — the photo is a temporary
 *  toggle until PhotoUploader mounts (ر4.3: without it the button is
 *  disabled with its reason; SlideToConfirm rides the real card in part B). */
function DriverCompleteForm({ deliveryId }: { deliveryId: string }) {
  const dispatch = useSimDispatch();
  const [photo, setPhoto] = useState(false);
  return (
    <>
      <div className="sim-later-inline" data-sim-later="PhotoUploader">
        <span className="sim-later__name">يُركَّب لاحقًا: <LaterComp name="PhotoUploader" /></span>
        <span className="sim-later__note">بديل مؤقت: تأكيد رفع صورة الإثبات</span>
      </div>
      <Toggle label="صورة الإثبات أُرفقت (مؤقت حتى يُركَّب رافع الصور)" selected={photo} onChange={setPhoto} />
      <ActionBar
        label="تمّ التسليم"
        disabled={!photo}
        onPress={() => {
          if (!photo) return;
          dispatch({ type: 'delivery/complete', deliveryId, evidence: 'photo' });
          dispatch({ type: 'ui/openSheet', id: null });
        }}
      />
      {!photo ? <p className="sim-form-help">أضف صورة الإثبات أولاً.</p> : null}
      <Button variant="text" onPress={() => dispatch({ type: 'ui/openSheet', id: `issue:${deliveryId}` })}>
        لم أستطع التسليم
      </Button>
    </>
  );
}

/** ورقة التعذّر (ر4.4): the reason + the proposed action (the owner's
 *  recorded proposal texts) — «أرسل للمالك» closes the sheet; the SimBar
 *  then carries «بدّل إلى المالك». */
function IssueSheet({ deliveryId, onDismiss }: { deliveryId: string; onDismiss: () => void }) {
  const dispatch = useSimDispatch();
  const [reason, setReason] = useState('');
  const [action, setAction] = useState<string | null>(null);
  const ACTIONS: readonly SegmentOption[] = [
    { value: 'أعد المحاولة لاحقًا', label: 'أعد المحاولة لاحقًا' },
    { value: 'أرجع الطلب للورشة', label: 'أرجع الطلب للورشة' },
  ];
  const ok = reason.trim() !== '' && action !== null;
  return (
    <Sheet label="لم أستطع التسليم" variant="form" onDismiss={onDismiss}>
      <SheetBody>
        <TextArea label="السبب" value={reason} onChange={setReason} placeholder="مثال: المستلم لا يرد" />
        <p className="sim-form-help">الإجراء المقترح (صفوف اختيار):</p>
        <SegmentedControl leading={ACTIONS} value={action ?? ''} onChange={(v) => setAction(v)} label="الإجراء المقترح" />
        <ActionBar
          label="أرسل للمالك"
          disabled={!ok}
          onPress={() => {
            if (!ok || !action) return;
            dispatch({ type: 'issue/propose', deliveryId, reason: reason.trim(), action });
            dispatch({ type: 'ui/openSheet', id: null });
          }}
        />
      </SheetBody>
    </Sheet>
  );
}

/**
 * The router of the sheets driven by `ui.sheet` (+ `ui.openListing`) — the
 * single place every sheet opens from, so each screen only dispatches.
 */
export function SharedSheets() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const close = () => dispatch({ type: 'ui/openSheet', id: null });
  const sheet = state.ui.sheet;
  const listing = state.listings.find((l) => l.id === state.ui.openListing) ?? null;

  if (listing) {
    return (
      <ListingSheet listing={listing} onDismiss={() => dispatch({ type: 'ui/openListing', id: null })} />
    );
  }
  if (!sheet) return null;
  if (sheet === 'ask') return <AskSheet onDismiss={close} />;
  if (sheet === 'notifications') return <NotificationsSheet onDismiss={close} />;
  if (sheet === 'project-switcher') return <ProjectSheet onDismiss={close} />;
  if (sheet === 'source') return <SourceSheet onDismiss={close} />;
  if (sheet === 'needsYouAll') return <NeedsYouAllSheet onDismiss={close} />;
  if (sheet === 'newOperation') return <NewOperationSheet onDismiss={close} />;
  if (sheet === 'recon') {
    // MC3 — زر «ابدأ المطابقة» من بطاقة الرصيد السالب: مسار المطابقة (P-50
    // –P-53) كله يُركّب لاحقًا فمكانه ورقة موسومة، لا بدل مبتدع.
    return (
      <Sheet label="المطابقة" onDismiss={close}>
        <SheetBody>
          <LaterMark name="recon-flow" note="مسار المطابقة P-50–P-53 يُركّب لاحقًا" />
        </SheetBody>
      </Sheet>
    );
  }
  if (sheet === 'movement') return <MovementSheet onDismiss={close} />;
  if (sheet.startsWith('movement:')) {
    // MC3 — الأزرار السريعة و«عملية جديدة» تفتح ورقة الحركة بمفتاح العملية:
    // النوع وورد مانج جاهزان، والمستخدم يكمل الصندوق والمبلغ والطرف.
    const action = QUICK_ACTIONS.find((a) => a.value === sheet.slice('movement:'.length));
    if (action) return <MovementSheet onDismiss={close} preset={{ op: action.op, type: action.type }} />;
  }
  if (sheet === 'newOrder') return <NewOrderSheet onDismiss={close} />;
  if (sheet === 'newListing') return <NewListingSheet onDismiss={close} />;
  if (sheet === 'newDelivery') return <NewDeliverySheet onDismiss={close} />;
  if (sheet.startsWith('report:')) {
    const target = state.listings.find((l) => l.id === sheet.slice('report:'.length)) ?? state.listings[0]!;
    return <ReportSheetShell listing={target} onDismiss={close} />;
  }
  if (sheet.startsWith('pay:')) {
    return <PaymentSheet debtId={sheet.slice('pay:'.length)} onDismiss={close} />;
  }
  if (sheet.startsWith('editListing:')) {
    return <EditListingSheet listingId={sheet.slice('editListing:'.length)} onDismiss={close} />;
  }
  if (sheet.startsWith('issue:')) {
    return <IssueSheet deliveryId={sheet.slice('issue:'.length)} onDismiss={close} />;
  }
  if (sheet.startsWith('decision:')) {
    const id = sheet.slice('decision:'.length);
    const listing = state.listings.find((l) => l.id === id);
    if (listing) return <DecisionSheet listing={listing} mode="queue" onDismiss={close} />;
  }
  if (sheet.startsWith('reports:')) {
    const id = sheet.slice('reports:'.length);
    const listing = state.listings.find((l) => l.id === id);
    if (listing) return <DecisionSheet listing={listing} mode="reports" onDismiss={close} />;
  }
  if (sheet.startsWith('driverDecision:')) {
    return <DriverDecisionSheet driverId={sheet.slice('driverDecision:'.length)} onDismiss={close} />;
  }
  if (sheet.startsWith('object:')) {
    const refId = sheet.slice('object:'.length);
    // المفتاح يعيد التركيب عند تبديل الكائن — تثبيت ح40 (حالة الفتح) يُحسب
    // من الكائن المفتوح فعلًا لا من الورقة السابقة.
    return <ObjectSheetShell key={refId} title={objectTitle(refId, state)} refId={refId} onDismiss={close} />;
  }
  return null;
}
