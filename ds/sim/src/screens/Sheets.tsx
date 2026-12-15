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
  KeyValueList,
  ConfirmSheet,
  FilterChips,
  AskAnswer,
  AskComputedResult,
  AskLimit,
  AskNavResult,
  AskPanel,
  AskThinking,
  AskUserMessage,
  AmountKeypad,
  Button,
  ContactBar,
  DateQuickChips,
  DatePicker,
  DebtCard,
  DraftIcon,
  EmptyState,
  ChoiceGrid,
  DateLine,
  EntityMark,
  FundCard,
  FundPicker,
  Gallery,
  LineItemRow,
  ListingEditor,
  Money,
  MovementTypeControl,
  OrderCard,
  PartyPicker,
  NotificationCenter,
  NextActionCard,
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
  ReportSheet,
  ReviewCard,
  StatusBadge,
  SaveState,
  SegmentedControl,
  Sheet,
  SupplierHeader,
  Surface,
  TextArea,
  TextField,
  TimePicker,
  VoiceInput,
} from '@micro/ds';
import type { SegmentOption } from '@micro/ds';
import type { PhotoItem, PriceTier as BuilderTier, ListingEditorDraft } from '@micro/ds';
import { useEffect, useRef, useState } from 'react';
import { useSim, useSimDispatch } from '../state/store';
import { DEBT_KIND_WORDS, FUNDS, MOVEMENT_OP_WORDS, OTHER_PARTIES, PROJECTS, SIM_TODAY, fundBalance, orderStatusOf } from '../data';
import { bookingNumber } from '../data/bookings';
import { SIM_DRIVER_ID } from '../delivery/reducer';
import { WEEK_DAYS } from '../delivery/types';
import type { Movement } from '../data/types';
import { EXPENSE_CATEGORIES, QUICK_ACTIONS, SCREEN_NAMES } from '../texts';
import type { FundId, Listing } from '../data/types';
import type { MovementInput, OrderInput, DeliveryInput, SimState } from '../state/types';
import { LaterMark, moneyText, simPhotoDataUrl, todayNeedsYouList, whenLine } from './parts';
import { PanelLaterSheet, PanelPhotoSheet } from './AccountPanel';
import { SaveButton } from '../motion/saveButton';
import { useExpandInPlace } from '../motion/expandInPlace';
import { MicroSymbol } from '../motion/MicroSymbol';
import { minutesSinceOpen } from '../clock';
import { todayISO } from '../state/clock';
import { askRoleOf, availableQuestions } from '../ask/ask';
import { AskScreen } from '../ask/AskScreen';
import { DecisionSheet, DriverDecisionSheet } from './reviewer/ReviewerSheets';
import { ObjectionDecisionSheet } from './reviewer/AdminScreens';
import { AdminAlertSheet, DriverInvitesSheet } from './reviewer/AdminTasks';
import { liveDriver } from '../delivery/parts';
import { dateDisplay, minutesToClock, displayToIso, isoToDisplay, time12 } from '../format';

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
      {/* عيب جولة التصليح 9: جملة «محاكاة مستوى الميكروفون…» انتقلت إلى
          لوحة المحاكاة (SimPanel) عند مختبر الحركة — لا خطاب أداة في
          وجه المستخدم. */}
      <div className="sim-ask-voice" data-sim-voice={recording ? 'recording' : 'idle'} data-sim-voice-level={recording ? level : undefined}>
        <MicroSymbol size={28} motion={recording ? 'listen' : 'none'} level={level} />
        {/* إصلاح جولة المراجعة 0.10.4 (سجل #9): الزر مع الرمز في السطر الأول،
            والحقل سطر كامل بعده — الترتيب السابق كان يلقي الزر لسطر ثالث. */}
        <Button
          size="sm"
          variant={recording ? 'secondary' : 'primary'}
          onPress={() => (recording ? stop() : setRecording(true))}
        >
          {recording ? 'أوقف الاستماع' : 'ابدأ الاستماع'}
        </Button>
        <VoiceInput value={transcript || undefined} state={recording ? 'loading' : 'idle'} supported={false} className="sim-ask-voice__input" />
      </div>
    </Surface>
  );
}

/** The sheet's own body rhythm. م2-أ: كان هذا الغلاف يقيس ارتفاع آخر
 * .mds-action-bar بـResizeObserver ويحجز بنفسه لأن عقد المكتبة القديم
 * «الابن المباشر فقط» أسقط الحجز خلف الغلاف — عمّمته المكتبة إلى أي سلف
 * (bfb3b71a: `.mds-sheet-body:has(.mds-action-bar)`) فصار الحجز من
 * المكتبة نفسها وحُذف القياس والقاعدة الصفية من المحاكاة (DIAGNOSIS
 * #1 مغلقة)؛ بقي الغلاف لإيقاع النموذج (field-to-field) فقط.
 */
function SheetBody({ children }: { children: React.ReactNode }) {
  return <div className="sim-sheet__body">{children}</div>;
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
    /* إصلاح جولة المراجعة 0.10.4 (سجل #5): المبالغ عبر Money — المخفي «••••»
       لا «—» (قاعدة الصدق §8: ناقص يُعرض —)، والمخفي يقرأه Money نفسه. */
    <Money value={moneyText(fils)} />;

  return (
    <AskPanel
      key={panelKey}
      label={contextLabel}
      value={question}
      state={state.toggles.offline ? 'offline' : 'idle'}
      onChange={setQuestion}
      onSend={ask}
      onDismiss={onDismiss}
      // ح26 — مسودة Ask تُحفظ داخل هذه الورقة فتمرر onClosed (يصل Sheet عبر
      // ما تنقله AskPanel في rest — الخاصية غير معلنة على المضيف بعد؛
      // مسجلة للوكيل الأول في DIAGNOSIS) لتفعيل الوصل المعلّق عند الخروج.
      {...landedOnClosed(dispatch)}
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
                    closeSheetOnShown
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
    // عيب جولة التصليح 7هـ: عناوين إنسانية بلا بادئات الرموز الداخلية
    // (ت1/ت3/ع6) — مثال BRIEF §12: «وصل عرض سعر من عمر الزعبي»؛ الكائن
    // النصي الإنساني (لا الرمز) يتبع العبارة بنصلٍ معكوس.
    const isCode = /^[تعر]\d/.test(n.object);
    if (n.key === 'quote_submitted' && n.object.startsWith('ت')) {
      // إصلاح جولة المراجعة 0.10.4 (سجل #6): العبارة كما في مثال BRIEF §12
      // «وصل عرض سعر من عمر الزعبي» بلا مبلغ — كان المبلغ يُركّب من الحالة
      // الحية فيعرض «0 د» بعد قبول العرض (رقم كاذب)، وكان يسقط بالقصّ على
      // 360. المبلغ يراه المالك حين يفتح الكائن.
      const d = state.deliveries.find((x) => x.id === n.object);
      return `وصل عرض سعر من ${d?.driver ?? 'السائق'}`;
    }
    if (!isCode && n.object) return `${phrase} — ${n.object}`;
    return phrase;
  };
  // تركيبة صحيحة: مركز الإشعارات من المكتبة **هو بنفسه** مضيف ورقة
  // (variant="full" ورقةه الخاصة) — كان ملفّ المحاكاة القديم يغلفه بورقة
  // أخرى من يوم ما كان علامة «يُركَّب لاحقًا»، فأصبحت نقرة الجرس تفتح
  // ورقتين متراكبتين بعد التركيب. لا مضيف داخل مضيف.
  return (
    <NotificationCenter
      items={items.map((n, i) => ({
        value: `${n.key}-${n.object}-${i}`,
        label: objectLine(n),
        // عيب جولة التصليح 11: علامة أول الصف من عبارة الإشعار نفسها
        // (NOTIF_PHRASES) — الصف غير المقروء يمرر label عقدة لا نصًا
        // فلا يستطيع ObjectRow استنتاج العلامة من العنوان فيرسم مربعًا
        // رماديًا فارغًا؛ القراءة والمرورّ كلاهما بنفس الحرف الآن.
        leading: NOTIF_PHRASES[n.key],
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
              value={<Money value={moneyText(fundBalance(state.movements, f.id))} />}
              
            />
          ))}
        </Surface>
      </SheetBody>
    </Sheet>
  );
}

/** «كل ما يحتاجك» (§5.1: «الكل» ← ورقة بكل عناصر «يحتاجك») — كل عنصر
 *  ببطاقته الحقيقية (نفس خريطة needsCard): العرض والمقترح
 *  NextActionCard (S-نقل: QuoteCard وIssueProposalCard هُجرا — القرار
 *  42)، والدين المتأخر DebtCard، والصندوق السالب FundCard، والطلبات
 *  OrderCard بشاراتها، والمسودة ObjectRow. */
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
    // S-نقل (القرار 42، الجزء 20): QuoteCard هُجر — «الخطوة التالية»
    // NextActionCard بفعل واحد أساسي (فتح ورقة الكائن حيث المال
    // والتفاصيل والقبول §4.2). المبلغ في السطر لا خانة قيمة.
    return (
      <NextActionCard
        status={{ label: 'عرض سعر ساري', tone: 'info' }}
        label="الخطوة التالية"
        sentence={`${quoteDelivery?.driver ?? 'سائق'} ${item.ref}`}
        explanation={valid ? `عرضه ${moneyText(valid.amount)} د` : 'بلا عرض ساري بعد'}
        primary={{ label: 'افتح التوصيلة', variant: 'primary', onPress: open }}
      />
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
    // S-نقل (القرار 42، الجزء 20): IssueProposalCard هُجر — قرار
    // «بانتظار قرارك» في NextActionCard: الفعل الأساسي وافق، والبديل
    // ارفض (2.2.6: القرار داخل البطاقة لا بجانبها).
    return (
      <NextActionCard
        status={{ label: 'بانتظار قرارك', tone: 'waiting' }}
        label="الخطوة التالية"
        sentence={`${item.ref} · مقترح تعذّر ينتظر موافقتك`}
        primary={{ label: 'وافق', variant: 'primary', onPress: () => dispatch({ type: 'issue/resolve', deliveryId: item.ref, approve: true }) }}
        secondary={{ label: 'ارفض', variant: 'text', onPress: () => dispatch({ type: 'issue/resolve', deliveryId: item.ref, approve: false }) }}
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
/** ح26 — خصائص onClosed لأوراق الحفظ عبر المضيفين: ObjectSheet و
 *  AskPanel ينقلان ما لا يعلنانه من الخصائص إلى Sheet نفسها
 *  (rest-forwarding — نمط تركيبهما الموثق)، فتصل خاصية المكوّن الجديدة
 *  (bfb3b71a) بلا وسيط آخر. إعلان onClosed على المضيفين مسجّل للوكيل
 *  الأول (DIAGNOSIS جولة الدمج الأخير) — حتى يُعلن يمرّ من هنا.
 */
function landedOnClosed(dispatch: (a: { type: 'ui/land/activate' }) => void) {
  return { onClosed: () => dispatch({ type: 'ui/land/activate' }) };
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
    // C2.4/البند 104 (الفحص 9): فاصلا سطر النوع ملحومان بما حولهما nbsp
    // (فشل movements f200: «مصروف أو شراء ·» ينهي سطراً و«·» يبدأ آخر).
    const kindLine = movement.type === 'transfer' ? `${MOVEMENT_OP_WORDS[movement.op]}\u00A0·\u00A0${FUNDS.find((f) => f.id === movement.from)?.name} ← ${FUNDS.find((f) => f.id === movement.to)?.name}` : `${MOVEMENT_OP_WORDS[movement.op]}\u00A0·\u00A0${movement.type === 'in' ? 'داخل' : 'خارج'}\u00A0·\u00A0${FUNDS.find((f) => f.id === movement.fund)?.name}`;
    return (
      <ObjectSheet
        label={title}
        leading={<EntityMark size="lg"><DraftIcon size={28} /></EntityMark>}
        value={<Money size="lg" value={moneyText(movement.amount)} flow={movement.type} />}
        trailing={isDraft ? <StatusBadge tone="waiting" label="مسودة" /> : undefined}
        onDismiss={onDismiss}
        {...landedOnClosed(dispatch)}
      >
        <SheetBody>
          <Surface>
            <ObjectRow label={kindLine} caption={`التاريخ ${whenLine(movement.date, movement.time)}`} value={<Money value={moneyText(movement.amount)} />} />
            <ObjectRow label={movement.party ?? '—'} caption={movement.party ? 'الطرف' : 'الطرف: —'} />
            <ObjectRow label={movement.note || '—'} caption={movement.note ? 'الوصف' : 'الوصف: —'} />
            {movement.linkedOrderId ? <ObjectRow label={`طلب ${movement.linkedOrderId}`} caption="مرتبط بـ" /> : null}
            {movement.linkedDeliveryId ? <ObjectRow label={movement.linkedDeliveryId} caption="مرتبط بتوصيل" /> : null}
            {movement.linkedDebtId ? <ObjectRow label={movement.linkedDebtId} caption="مرتبط بمستحق" /> : null}
          </Surface>
          {isDraft ? (
            <>
              <p className="sim-form-help">مسودة لم تُحفظ — لا تدخل في أي رصيد.</p>
              {/* الالتزام في لحظة الظهور لا في الضغط — تصميم §6.2-1
                  (القائمة لا تُدرج شيئًا قبل رؤية المالك ✓): مؤقّت الظهور
                  في المكتبة الجديدة يبقى حيًا حتى لو فُكّ الزر (bfb3b71a —
                  الالتزام هنا بقي خيارًا صادقًا لا التحايل القديم على
                  الإلغاء بالفك). الإضاءة ت11 تُفعَّل عند onClosed من
                  المكوّن (objectSheetOnClosed أدناه → landedOnClosed). */}
              <SaveButton
                label="احفظ المسودة"
                save={() => Promise.resolve()}
                // الالتزام عند الظهور (§6.2-1: لا إدراج قبل رؤية ✓) —
                // والإغلاق بمرساة SaveButton نفسها (closeSheetOnShown على
                // الورقة الحاضنة، لا النقر الصناعي القديم على الستار).
                onSaveShown={() => { dispatch({ type: 'draft/save' }); }}
                closeSheetOnShown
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
            <ObjectRow label={debt.party} caption={debt.side === 'forYou' ? 'مستحق لك' : 'التزام عليك'} />
            <ObjectRow label={DEBT_KIND_WORDS[debt.kind]} caption="النوع" />
            <ObjectRow label="الإجمالي" value={<Money value={moneyText(debt.total)} />} />
            <ObjectRow label="المدفوع" value={<Money value={moneyText(debt.paid)} />} />
            <ObjectRow label="المتبقي" value={<Money value={moneyText(debt.remaining)} />} />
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
    // S-توصيل (ر-ص10): «احجز توصيلاً» على طلب مانج — مجدول وله موقع
    // عميل وبلا نقص ولم يُحجز توصيله بعد؛ يفتح O-14 (الاسم والعنوان
    // فقط — لا مبلغ، §0.6).
    const canBookDelivery =
      viewStatus === 'scheduled' && Boolean(order.location) && !order.missing?.length && !order.linkedDeliveryId;
    const openPick = () => {
      // القسمان فارغان في O-14 (لا مفضلين ولا مستعملين حديثاً): لا
      // ورقة — الدليل بوضع الاختيار مباشرة (مواصفة O-14).
      const sections = pickSectionsFor(state, order);
      if (sections.favorites.length === 0 && sections.recent.length === 0) {
        openOrderSelection(dispatch, order, state.delivery.projectLocations[state.project]?.governorate ?? '');
        dispatch({ type: 'ui/openSheet', id: null });
      } else {
        dispatch({ type: 'ui/openSheet', id: `driverPick:${order.id}` });
      }
    };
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
            <ObjectRow label={order.customer} caption="العميل" />
            <ObjectRow label={order.content || '—'} caption={order.content ? 'المحتوى' : 'المحتوى: —'} />
            <ObjectRow label="السعر" value={order.price !== null ? <Money value={moneyText(order.price)} /> : <span>—</span>} />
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
              {/* شريط الفعل الواحد: فعل الطلب نفسه أساسي، وحجز التوصيل
                  فعل النص الثانوي (9.2) — لا مكان فعلين ثابتين. */}
              <ActionBar
                label="تم التسليم"
                caption={canBookDelivery ? 'احجز توصيلاً' : undefined}
                onRetry={canBookDelivery ? openPick : undefined}
                onPress={() => {
                  dispatch({ type: 'order/deliver', id: order.id });
                  dispatch({ type: 'ui/openSheet', id: null });
                }}
              />
            </>
          ) : canBookDelivery ? (
            <>
              <ActionBar label="احجز توصيلاً" onPress={openPick} />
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
            <ObjectRow label={delivery.owner} caption="المالك" />
            <ObjectRow label={`${delivery.from} ← ${delivery.to}`} caption="من ← إلى" />
            <ObjectRow label="الموعد" value={<span>{`${dateDisplay(delivery.date)}${delivery.time ? ` · ${time12(delivery.time)}` : ''}`}</span>} />
            <ObjectRow label={delivery.driver ?? '—'} caption={delivery.driver ? 'السائق' : 'السائق: —'} />
            <ObjectRow label="المرحلة" value={<span>{STAGE_WORDS[delivery.status] ?? delivery.status}</span>} />
            {delivery.description ? <ObjectRow label={delivery.description} caption="الوصف" /> : null}
            {delivery.quotes.map((q, i) => (
              <ObjectRow
                key={i}
                label={<><Money value={moneyText(q.amount)} /> · {time12(q.time)}</>}
                caption={q.state === 'accepted' ? 'عرض مقبول' : q.state === 'superseded' ? 'مستبدل' : expired ? 'انتهى' : 'ساري'}
                value={<Money value={moneyText(q.amount)} />}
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
            <ObjectRow label="الرصيد الآن" value={<Money value={moneyText(fundBalance(state.movements, fund.id))} />} />
            {draft ? <ObjectRow label={<><Money value={moneyText(draft.amount)} /> مسودة</>} caption="حركة لم تُحفظ على هذا الصندوق" leading={<DraftIcon size={24} />} onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${draft.id}` })} /> : null}
            {fundMovements.map((m) => (
              <ObjectRow
                key={m.id}
                label={`${m.type === 'in' ? 'داخل' : m.type === 'out' ? 'خارج' : 'تحويل'} · ${m.party ?? m.note ?? '—'}`}
                caption={`${m.id} · ${whenLine(m.date, m.time)}`}
                value={<Money value={moneyText(m.amount)} />}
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
    <Sheet
      label={`تحصيل · ${debt.party}`}
      variant="form"
      onDismiss={onDismiss}
      // ح26 — مثل ورقة الحركة: onClosed من المكوّن يفعّل الوصل المعلّق.
      onClosed={() => dispatch({ type: 'ui/land/activate' })}
    >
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
          closeSheetOnShown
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
          // عيب جولة التصليح 7و: caption كانت «more» الإنجليزية المتروكة —
          // سطر ثانٍ عربي صادق يشرح أثر البلاغ.
          caption="يصل البلاغ إلى المنصة لمراجعته"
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
export function ReportSheetShell({ listing, onDismiss, onSent }: { listing: Listing; onDismiss: () => void; onSent?: () => void }) {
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
        // §5.5-5: «بعد النجاح تُغلق، وToast «أُرسل البلاغ»» — الـToast من
        // التطبيق (عقد المكتبة في docstring ReportSheet) لا من الورقة.
        onSent?.();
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
    <Sheet
      label="سجّل حركة"
      variant="form"
      onDismiss={onDismiss}
      // ح26 — إشارة اكتمال الخروج من المكوّن نفسه (bfb3b71a): ورقة الحفظ
      // تفعّل الوصل المعلّق لحظة خروجها (ت11) — الموزّع يتجاهله بلا معلّق.
      onClosed={() => dispatch({ type: 'ui/land/activate' })}
    >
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
          closeSheetOnShown
        />
      </SheetBody>
    </Sheet>
  );
}

/** The order form (مانج P-60's ورقة الطلب — أعادتها MC3) — جولة المستخدم:
 *  the form WORKS with the REAL pickers: العميل بـPartyPicker (وضع العميل:
 *  العملاء المعروفون من بيانات المحاكاة + صف الإضافة)، والموعد بـDatePicker
 *  (يوم من شبكة الشهر — أقرب يوم قابل للاختيار اليوم نفسه)، والوقت
 *  بـTimePicker (ساعة ودقائق وص/م في ورقته). بلا سعر تُحفظ بيانات غير
 *  مكتملة (أ2: بداية الطلب «مجدول»). */
export function NewOrderSheet({ onDismiss }: { onDismiss: () => void }) {
  // ح39 — «إظهار المزيد»: الملاحظة الاختيارية تُطوى وتتوسع في
  // المكان بالقصّ (الاستعمال الحقيقي للأداة في المحاكاة).
  const expandRef = useRef<HTMLDivElement | null>(null);
  const expand = useExpandInPlace(expandRef);
  const dispatch = useSimDispatch();
  const state = useSim();
  // K3.3 «الضغط يفتح نموذج الطلب بتاريخ اليوم المحدد»: صف الأفعال فوق
  // الشبكة يفتح الورقة بتاريخ اليوم المحدد في التقويم (وباليوم في
  // القائمة — لا يوم محدد فيها). القيمة بصيغة حقل التاريخ DD/MM/YYYY.
  // (رابط «طلب جديد لهذا اليوم» القديم حُذف — L3 بند 2 — وهذا مكانه.)
  const prefillDate = dateDisplay(
    state.ui.ordersView === 'calendar' ? (state.ui.selectedDate ?? SIM_TODAY) : SIM_TODAY,
  ) ?? undefined;
  const [form, setForm] = useState<{
    customer: string;
    content: string;
    price: string;
    /** DD/MM/YYYY — صيغة حقل التاريخ (الشبكة تعيده هكذا). */
    dueDate: string | undefined;
    /** دقائق من منتصف الليل — صيغة حقل الوقت. */
    minutes: number | undefined;
    note: string;
    /** أ9: بنود الطلب — من LineItemRow (المنتج والكمية والسعر). */
    lines: readonly { product: string; qty: number; unit: string; price: number }[];
  }>({ customer: '', content: '', price: '', dueDate: prefillDate, minutes: undefined, note: '', lines: [] });
  const customerOptions = [...new Set(state.orders.map((o) => o.customer))].map((c) => ({ value: c, label: c }));
  const timeIso = form.minutes !== undefined ? minutesToClock(form.minutes) : null;
  const missingCustomer = !form.customer.trim();
  const missingDate = form.dueDate === undefined;
  const priceValue = form.price.trim() === '' ? null : Math.round(Number.parseFloat(form.price) * 1000);
  const priceInvalid = priceValue !== null && (!Number.isFinite(priceValue) || priceValue <= 0);
  // ر3.1's expected error: بلا سعر تُحفظ بيانات غير مكتملة — النقص لا يمنع الحفظ.
  const blocked = missingCustomer || missingDate || priceInvalid;
  const blockedReason = missingCustomer
    ? 'اكتب اسم العميل.'
    : missingDate
      ? 'اختر موعد التسليم.'
      : priceInvalid
        ? 'اكتب سعرًا صحيحًا — أو اتركه فارغًا ليُحفظ ببيانات غير مكتملة.'
        : null;
  return (
    <Sheet label="طلب جديد" variant="form" onDismiss={onDismiss}>
      <SheetBody>
        <PartyPicker
          label="العميل"
          mode="client"
          items={customerOptions}
          value={form.customer ? { value: form.customer, label: form.customer } : undefined}
          onChange={(p) => setForm((f) => ({ ...f, customer: p?.label ?? '' }))}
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
        <DatePicker
          label="موعد التسليم"
          value={form.dueDate}
          min={isoToDisplay(SIM_TODAY)}
          onChange={(v) => setForm((f) => ({ ...f, dueDate: v }))}
        />
        <TimePicker
          label="وقت التسليم"
          value={form.minutes}
          onChange={(v) => setForm((f) => ({ ...f, minutes: v }))}
        />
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
          disabled={blocked}
          save={() => {
            if (blocked || !form.dueDate) return;
            const input: OrderInput = {
              customer: form.customer.trim(),
              content: form.content,
              price: priceValue,
              dueDate: displayToIso(form.dueDate),
              time: timeIso,
              durationMinutes: null,
              ...(form.lines.length ? { lines: form.lines } : {}),
            };
            dispatch({ type: 'order/save', input });
          }}
          closeSheetOnShown
        />
      </SheetBody>
    </Sheet>
  );
}

/** The delivery form (م1 §4.10's ورقة «اطلب توصيلاً») — جولة المستخدم: the
 *  form WORKS with its real parts: من/إلى حقلا نص (مواصفة §4.10 نفسها —
 *  «LocationSlot «من» و«إلى» (حقلا نص)»)، واليوم بـDateQuickChips الحقيقية
 *  (اليوم/غدًا + «تاريخ آخر» من شبكة الشهر)، والوقت بـTimePicker الحقيقي،
 *  والسائق بـPartyPicker (السائقون المعتمدون — مواصفة §4.10 «بوضع
 *  السائقين المعتمدين»). */
export function NewDeliverySheet({ onDismiss }: { onDismiss: () => void }) {
  const dispatch = useSimDispatch();
  const state = useSim();
  const [form, setForm] = useState<{
    from: string;
    to: string;
    /** DD/MM/YYYY — صيغة رقائق التاريخ. */
    day: string;
    /** دقائق من منتصف الليل — صيغة حقل الوقت. */
    minutes: number | undefined;
    description: string;
    driver: string | null;
  }>({ from: '', to: '', day: isoToDisplay(SIM_TODAY), minutes: undefined, description: '', driver: null });
  const approvedDrivers = state.drivers.filter((d) => d.status === 'approved');
  const driverOptions = approvedDrivers.map((d) => ({ value: d.id, label: d.name, caption: d.phone }));
  // غد اليوم المثبت — رقاقة «غدًا» (DD/MM/YYYY).
  const tomorrowIso = (() => {
    const d = new Date(`${SIM_TODAY}T00:00:00Z`);
    d.setUTCDate(d.getUTCDate() + 1);
    return d.toISOString().slice(0, 10);
  })();
  const complete =
    form.from.trim() !== '' && form.to.trim() !== '' && form.driver !== null;
  return (
    <Sheet label="اطلب توصيلاً" variant="form" onDismiss={onDismiss}>
      <SheetBody>
        <TextField label="من" placeholder="مثال: طبربور" value={form.from} onChange={(from) => setForm((f) => ({ ...f, from }))} />
        <TextField label="إلى" placeholder="مثال: الزرقاء، حي معصوم" value={form.to} onChange={(to) => setForm((f) => ({ ...f, to }))} />
        <DateQuickChips
          label="اليوم"
          items={[
            { value: isoToDisplay(SIM_TODAY), label: 'اليوم' },
            { value: isoToDisplay(tomorrowIso), label: 'غدًا' },
          ]}
          min={isoToDisplay(SIM_TODAY)}
          value={form.day}
          onChange={(v) => setForm((f) => ({ ...f, day: v }))}
        />
        <TimePicker
          label="وقت التوصيل"
          value={form.minutes}
          onChange={(v) => setForm((f) => ({ ...f, minutes: v }))}
        />
        <TextArea
          label="الوصف"
          value={form.description}
          onChange={(description) => setForm((f) => ({ ...f, description }))}
          caption="اختياري"
        />
        <PartyPicker
          label="السائق"
          items={driverOptions}
          value={form.driver ? { value: form.driver, label: form.driver } : undefined}
          onChange={(p) => setForm((f) => ({ ...f, driver: p?.label ?? null }))}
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
            const input: DeliveryInput = {
              from: form.from.trim(),
              to: form.to.trim(),
              date: displayToIso(form.day),
              time: form.minutes !== undefined ? minutesToClock(form.minutes) : null,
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

/** جولة المستخدم: the driver's quote form inside ت4's sheet — البطاقة
 *  الحقيقية على شاشة السائق تحمل النموذج نفسه (الوحدة 1)، وهذه نسخة
 *  الورقة بحقوله الحقيقية (المكون من الوحدة 1 أيضًا يفتح الورقة من
 *  البطاقة فتظل طريقًا ثانيًا للنموذج ذاته). */
function DriverQuoteForm({ deliveryId }: { deliveryId: string }) {
  const dispatch = useSimDispatch();
  const [amount, setAmount] = useState('');
  const fils = Math.round(Number.parseFloat(amount) * 1000);
  const ok = Number.isFinite(fils) && fils > 0;
  return (
    <>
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

/** جولة المستخدم: the driver's completion on ت3 — الإثبات ببطاقة
 *  الالتقاط الحقيقية (EvidenceSlot §4.6 — التعذير/السحب الحقيقيان على
 *  البطاقة نفسها في شاشة السائق؛ هنا زر الإتمام معطّل حتى الصورة
 *  كبطاقة البطاقة نفسها). */
function DriverCompleteForm({ deliveryId }: { deliveryId: string }) {
  const dispatch = useSimDispatch();
  // الصورة في المحاكاة (SVG بيانات) — الكاميرا الحقيقية خارج المحاكاة.
  const [photo, setPhoto] = useState<string | undefined>(undefined);
  return (
    <>
      {/* S-نقل (القرار 42): EvidenceSlot هُجر — الإثبات PhotoUploader
          single (صورة واحدة). في المحاكاة الكاميرا SVG بيانات: الإضافة
          تضع صورة المحاكاة والإزالة تمسحها. */}
      <PhotoUploader
        label="صورة الإثبات"
        single
        items={photo ? [{ value: 'evidence', url: photo }] : []}
        onChange={(items) => setPhoto(items.length ? items[0]!.url ?? items[0]!.value : undefined)}
      />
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
// المجموعة 4 — أوراق التوصيل (O-02/O-03/O-05/O-07/O-11/O-12/G-06/G-09)
// وورقة «مبالغ لدى السائقين» المؤقتة حتى تُبنى O-15 في خطوة لاحقة.
import { SameDriverSheet } from './owner/BookingFormScreen';
import { DriverPickSheet, openOrderSelection, pickSectionsFor } from './owner/DriverPickSheet';
import { GuestLoginSheet } from './market/GuestDelivery';
import { ReturnFeeSheet, SuggestSheet } from './owner/SuggestSheet';
import { ReceivedMultiSheet } from './owner/BalancesScreen';
import {
  DriverAcceptAllSheet,
  DriverAcceptSheet,
  DriverCancelSheet,
  DriverDeclineSheet,
  DriverDeliverSheet,
  DriverFailSheet,
  DriverHandedMoneySheet,
  DriverObjectionSheet,
  DriverPickupSheet,
  DriverReturnSheet,
} from './driver/DriverSheets';
import {
  ApprovePriceSheet,
  ArrivedSheet,
  CancelBookingSheet,
  NoShowSheet,
  NotArrivedSheet,
  ProblemSheet,
  RateSheet,
  RejectPriceSheet,
  ReportBookingSheet,
  RoadRequestSheet,
} from './owner/OwnerDecisionSheets';

/** جسر توافق: أي مسار ما زال يفتح «bookingForm» ورقةً يُحوَّل إلى
 *  الشاشة (خطة 1.2 — L1.1 قاعدة 2: الورقة تُغلق ثم تُفتح الوجهة). */
function BookingFormRedirect() {
  const dispatch = useSimDispatch();
  // بعد التركيب: أغلق الورقة ثم افتح الشاشة (لا تحديث أثناء العرض).
  useEffect(() => {
    dispatch({ type: 'ui/openSheet', id: null });
    dispatch({ type: 'ui/navigate', screen: 'bookingForm', kind: 'forward' });
  }, [dispatch]);
  return null;
}

export function SharedSheets({ onNotice }: { onNotice?: (label: string) => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const close = () => dispatch({ type: 'ui/openSheet', id: null });
  const sheet = state.ui.sheet;
  const listing = state.listings.find((l) => l.id === state.ui.openListing) ?? null;

  // O-02 (خطة 1.2): ورقة الفلاتر الموحدة — ChoiceGrid وCheckbox و«اعرض
  //  {N} سائقاً»؛ الرقاقة التي فتحتها تحدد القسم المقصود فقط (الورقة
  //  واحدة تتناولها كلها).
  if (listing) {
    return (
      <ListingSheet listing={listing} onDismiss={() => dispatch({ type: 'ui/openListing', id: null })} />
    );
  }
  if (!sheet) return null;
  /* S4 (خطة 1.8): «اسأل مايكرو» شاشة كاملة — الشاشة في ds/sim/src/ask
     (AskScreen) تركّب هنا على المسار الموجود نفسه (زر «اسأل» في الشريط
     يفتح ui/openSheet 'ask')، والورقة القديمة (AskSheet) بعدها بلا
     مستهلك — للوكيل الثالث حذفها. */
  if (sheet === 'ask') return <AskScreen onDismiss={close} />;
  if (sheet === 'notifications') return <NotificationsSheet onDismiss={close} />;
  // المجموعة 3 (§5.4): ورقات اللوحة — صورة الحساب وصفحة المساعدة.
  // (D-01 تقديم كسائق صار شاشة يفتحها زرها في اللوحة مباشرة، وD-16
  //  شاشة «عدّل معلوماتي» من ملفي — S-سائق، خطة 1.3.)
  if (sheet === 'panelPhoto') return <PanelPhotoSheet onDismiss={close} />;
  if (sheet === 'help') {
    return (
      <PanelLaterSheet
        name="المساعدة"
        note="صفحة المساعدة ليست في المحاكاة"
        onDismiss={close}
      />
    );
  }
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
  if (sheet === 'products') {
    // MAIN-SCREENS 3.4/3.5: زوج «الطلبات» — الثانوي «المنتجات» (P-21).
    // صفحة المنتجات ليست شاشة في المحاكاة، فالوجهة علامة «يُركَّب لاحقًا»
    // الصادقة داخل ورقة (علامات الأوراق باقية — AskDraftCard وrecon-flow
    // قبله) لا وجهة مبتدعة.
    return (
      <Sheet label="المنتجات" size="auto" onDismiss={close}>
        <LaterMark name="P-21 المنتجات" note="صفحة منتجات المشروع من مانج — ليست في المحاكاة بعد" />
      </Sheet>
    );
  }
  if (sheet.startsWith('report:')) {
    const target = state.listings.find((l) => l.id === sheet.slice('report:'.length)) ?? state.listings[0]!;
    // §5.5-5: توست النجاح «أُرسل البلاغ» يعرضه التطبيق (Shell) لا الورقة.
    return <ReportSheetShell listing={target} onDismiss={close} onSent={() => onNotice?.('أُرسل البلاغ')} />;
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
  // ── المجموعة 4: أوراق التوصيل ──
  // O-05 شاشة عمق الآن (L1.1/خطة 1.2) — لا ورقة: إن وصل معرّفها من
  // مسار قديم يُحوَّل إليها ويُغلق ما دونها.
  if (sheet === 'bookingForm') {
    return (
      <BookingFormRedirect />
    );
  }
  if (sheet === 'deliveryRoadRequest') return <RoadRequestSheet onDismiss={close} />;
  if (sheet === 'deliveryBalances') {
    // O-15 صفحة كاملة — الزر يحوّل إليها (لا ورقة بعد الآن).
    close();
    return null;
  }
  if (sheet.startsWith('receivedMulti:')) {
    return <ReceivedMultiSheet driverId={sheet.slice('receivedMulti:'.length)} onDismiss={close} />;
  }
  if (sheet.startsWith('suggest:')) {
    return <SuggestSheet bookingId={sheet.slice('suggest:'.length)} onDismiss={close} />;
  }
  if (sheet.startsWith('returnFee:')) {
    return <ReturnFeeSheet bookingId={sheet.slice('returnFee:'.length)} onDismiss={close} />;
  }
  if (sheet.startsWith('rejectPrice:')) {
    return <RejectPriceSheet bookingId={sheet.slice('rejectPrice:'.length)} onDismiss={close} />;
  }
  // قرار 34: «وافق» على سعر جديد — ورقة تأكيد تسمي المبلغ.
  if (sheet.startsWith('approvePrice:')) {
    return <ApprovePriceSheet bookingId={sheet.slice('approvePrice:'.length)} onDismiss={close} />;
  }
  if (sheet.startsWith('noShow:')) {
    return <NoShowSheet bookingId={sheet.slice('noShow:'.length)} onDismiss={close} />;
  }
  if (sheet.startsWith('arrived:')) {
    return <ArrivedSheet bookingId={sheet.slice('arrived:'.length)} onDismiss={close} />;
  }
  if (sheet.startsWith('notArrived:')) {
    return <NotArrivedSheet bookingId={sheet.slice('notArrived:'.length)} onDismiss={close} />;
  }
  if (sheet.startsWith('problem:')) {
    return <ProblemSheet bookingId={sheet.slice('problem:'.length)} onDismiss={close} />;
  }
  if (sheet.startsWith('rate:')) {
    return <RateSheet bookingId={sheet.slice('rate:'.length)} onDismiss={close} />;
  }
  // S-سائق (خطة 1.3): D-12 الاعتراض على تقييم — من صفوف «تقييماتي» (D-11).
  if (sheet.startsWith('ratingObjection:')) {
    return <DriverRatingObjectionSheet bookingId={sheet.slice('ratingObjection:'.length)} onDismiss={close} />;
  }
  // S-مراجع (خطة 1.5): A-10 قرار اعتراض (لم يحضر/تقييم) من A-08 —
  // مفتاحه adminObjection المستقل كي لا يبتلع ورقة اعتراض السائق
  // (objection: — D-10.6) التي سبقته في السلسلة.
  if (sheet.startsWith('adminObjection:')) {
    return <ObjectionDecisionSheet bookingId={sheet.slice('adminObjection:'.length)} onDismiss={close} />;
  }
  // A-16 نبّه — إلى سائق (من سجله A-06) أو مشروع (من A-15).
  if (sheet.startsWith('adminAlert:')) {
    const driver = liveDriver(state.bookingDrivers, sheet.slice('adminAlert:'.length));
    return driver ? (
      <AdminAlertSheet to="driver" name={driver.name} onDismiss={close} />
    ) : null;
  }
  if (sheet.startsWith('adminAlertProject:')) {
    const project = PROJECTS.find((p) => p.id === sheet.slice('adminAlertProject:'.length));
    return project ? <AdminAlertSheet to="owner" name={project.name} onDismiss={close} /> : null;
  }
  // A-17 دعوات السائقين — كما هي (موجودة من 3.3): ورقة الدعوات الحقيقية.
  if (sheet === 'adminInvites') {
    return <DriverInvitesSheet onDismiss={close} />;
  }
  if (sheet.startsWith('cancelBooking:')) {
    return <CancelBookingSheet bookingId={sheet.slice('cancelBooking:'.length)} onDismiss={close} />;
  }
  if (sheet.startsWith('reportBooking:')) {
    return <ReportBookingSheet bookingId={sheet.slice('reportBooking:'.length)} onDismiss={close} />;
  }
  if (sheet.startsWith('sameDriver:')) {
    return <SameDriverSheet bookingId={sheet.slice('sameDriver:'.length)} onDismiss={close} />;
  }
  // O-14: اختيار سائق من طلب في مانج (ر-ص10) — من زر «احجز توصيلاً».
  if (sheet.startsWith('driverPick:')) {
    return <DriverPickSheet orderId={sheet.slice('driverPick:'.length)} onDismiss={close} />;
  }
  // ── المجموعة 4: أوراق السائق (D-06ب/D-07/D-10/إلغاء 11.3) ──
  if (sheet.startsWith('accept:')) {
    return <DriverAcceptSheet bookingId={sheet.slice('accept:'.length)} onDismiss={close} />;
  }
  if (sheet.startsWith('decline:')) {
    return <DriverDeclineSheet bookingId={sheet.slice('decline:'.length)} onDismiss={close} />;
  }
  if (sheet.startsWith('acceptAll:')) {
    const rest = sheet.slice('acceptAll:'.length);
    const [day, project] = rest.split(':');
    return <DriverAcceptAllSheet day={day!} project={project!} onDismiss={close} />;
  }
  if (sheet.startsWith('pickup:')) {
    return <DriverPickupSheet bookingId={sheet.slice('pickup:'.length)} onDismiss={close} />;
  }
  if (sheet.startsWith('deliver:')) {
    return <DriverDeliverSheet bookingId={sheet.slice('deliver:'.length)} onDismiss={close} />;
  }
  if (sheet.startsWith('fail:')) {
    return <DriverFailSheet bookingId={sheet.slice('fail:'.length)} onDismiss={close} />;
  }
  if (sheet.startsWith('returnGoods:')) {
    return <DriverReturnSheet bookingId={sheet.slice('returnGoods:'.length)} onDismiss={close} />;
  }
  if (sheet.startsWith('handedMoney:')) {
    return <DriverHandedMoneySheet bookingId={sheet.slice('handedMoney:'.length)} onDismiss={close} />;
  }
  if (sheet.startsWith('objection:')) {
    return <DriverObjectionSheet bookingId={sheet.slice('objection:'.length)} onDismiss={close} />;
  }
  if (sheet.startsWith('cancelDriver:')) {
    return <DriverCancelSheet bookingId={sheet.slice('cancelDriver:'.length)} onDismiss={close} />;
  }
  // V-03: بوابة دخول الزائر — النية من ملف السائق (حجز أو رؤية الرقم).
  if (sheet === 'guestLogin') {
    return <GuestLoginSheet intent="book" onDismiss={close} />;
  }
  // D-13: شارك ملفي (13.3) — مشاركة الهاتف إن وُجدت وإلا نسخ الرابط.
  if (sheet === 'driverShare') {
    void (async () => {
      const text = 'هاد ملفي كسائق على Micro. بتقدر تشوف أسعاري وخطوطي وتحجز معي من هون: /d/1042';
      try {
        if (navigator.share) await navigator.share({ text });
        else await navigator.clipboard.writeText(text);
      } catch {
        // المشاركة اختيارية — الإلغاء ليس خطأ.
      }
    })();
    return null;
  }
  // S-سائق (خطة 1.3) — D-15 خط ثابت (جديد وتعديل): ورقة كاملة بأيام
  // الأسبوع والوجهات ووقت الجلب وأسعار الوجهات بلا سعر. فتحها من
  // D-13 (أضف خطاً / ضغط الخط) ومن D-02.6 وD-04.
  if (sheet === 'driverRoute' || sheet.startsWith('driverRoute:')) {
    return <DriverRouteSheet editIndex={sheet.startsWith('driverRoute:') ? Number(sheet.slice('driverRoute:'.length)) : null} onDismiss={close} />;
  }
  if (sheet === 'driverNotifyTest') {
    return (
      <Sheet label="جرّب الإشعار" onDismiss={close}>
        <div className="sim-sheet__body">
          <LaterMark name="G-05 فعّل الإشعارات وجرّبها" note="يُركَّب لاحقًا في شاشات السائق" />
        </div>
      </Sheet>
    );
  }
  return null;
}

/* ── S-سائق (خطة 1.3) ────────────────────────────────────────────────── */

/** D-15 خط ثابت — ورقة كاملة: الأيام، ومن، وإلى (متعدد)، ووقت الجلب،
 *  وصف سعر لكل وجهة بلا سعر (إلزامي — الكونسبت §4.1)، وفي وضع التعديل
 *  حذف الخط بورقة تأكيد. النجاح ح40. */
function DriverRouteSheet({ editIndex, onDismiss }: { editIndex: number | null; onDismiss: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const driver = state.bookingDrivers.find((d) => d.id === SIM_DRIVER_ID);
  const existing = editIndex != null ? driver?.routes[editIndex] : undefined;
  const [days, setDays] = useState<string[]>(existing ? existing.days.split(' و') : []);
  const [from, setFrom] = useState(existing?.fromGovernorate ?? driver?.home.governorate ?? 'عمّان');
  const [to, setTo] = useState<string[]>(existing ? existing.toGovernorates.split('، ') : []);
  const [pickup, setPickup] = useState<number | undefined>(
    existing ? toMinutes(existing.pickupTime) : undefined,
  );
  const [prices, setPrices] = useState<Record<string, number>>({});
  const [error, setError] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  /* «من محافظاته»: محافظته ومن يوصّل إليها (كتاب أسعاره وخطوطه). */
  const mine = [
    ...new Set([driver?.home.governorate ?? 'عمّان', ...state.driverPrices.rows.flatMap((r) => [r.from, r.to])]),
  ];

  const toNoPrice = to.filter((t) => !priceOf(state.driverPrices, from, t));

  const save = () => {
    if (!days.length) return setError('اختر يوماً واحداً على الأقل.');
    if (!from) return setError('اختر محافظة الانطلاق.');
    if (!to.length) return setError('اختر وجهة واحدة على الأقل.');
    if (pickup == null) return setError('اختر وقت الجلب.');
    for (const t of toNoPrice) {
      if (!prices[t]) return setError(`حدد سعر ${from} ← ${t}.`);
    }
    const route = {
      days: days.join(' و'),
      fromGovernorate: from,
      toGovernorates: to.join('، '),
      pickupTime: toClock(pickup),
      price: null as number | null,
    };
    if (editIndex != null) {
      dispatch({ type: 'driver/routeEdit', index: editIndex, route });
    } else {
      dispatch({ type: 'driver/routeAdd', route });
    }
    onDismiss();
  };

  return (
    <Sheet label={existing ? 'عدّل الخط' : 'خط جديد'} variant="full" onDismiss={onDismiss}>
      <div className="sim-sheet__body">
        <FilterChips
          label="أيام الأسبوع"
          leading={WEEK_DAYS.map((d) => ({ value: d, label: d }))}
          value={days}
          onChange={setDays}
        />
        <ChoiceGrid label="من" items={mine.map((m) => ({ value: m, label: m }))} value={from} onChange={setFrom} />
        <FilterChips
          label="إلى"
          leading={[...new Set([...mine, ...to])].map((m) => ({ value: m, label: m }))}
          value={to}
          onChange={setTo}
        />
        <TimePicker label="وقت الجلب" value={pickup} onChange={setPickup} />
        {toNoPrice.map((t) => (
          <div key={t} className="sim-apply-doc">
            <span>{`${from} ← ${t}: لا سعر لها`}</span>
            <input
              className="sim-apply-price"
              inputMode="numeric"
              aria-label={`سعر ${from} ← ${t}`}
              placeholder="0.000"
              value={prices[t] ? moneyText(prices[t]!) : ''}
              onChange={(e) => setPrices((p) => ({ ...p, [t]: Number(e.target.value.replace(/[^\d]/g, '')) || 0 }))}
            />
            <span>د</span>
          </div>
        ))}
        <p className="sim-form-section__caption">يمكن أن يكون لديك أكثر من خط في اليوم نفسه.</p>
        {error ? <p className="sim-form-section__caption">{error}</p> : null}
        {existing ? (
          <Button variant="secondary" onPress={() => setConfirmDelete(true)}>
            احذف الخط
          </Button>
        ) : null}
      </div>
      <ActionBar label="احفظ الخط" onPress={save} />
      {confirmDelete ? (
        <ConfirmSheet
          label="هل تحذف هذا الخط؟"
          caption="لن يظهر في البحث على هذا الطريق في أيامه."
          value="احذف"
          onPress={() => {
            if (editIndex != null) dispatch({ type: 'driver/routeRemove', index: editIndex });
            setConfirmDelete(false);
            onDismiss();
          }}
          onDismiss={() => setConfirmDelete(false)}
        />
      ) : null}
    </Sheet>
  );
}

/** D-12 الاعتراض على تقييم — ورقة تأكيد بلا كتابة (مواصفة D-12). */
export function DriverRatingObjectionSheet({ bookingId, onDismiss }: { bookingId: string; onDismiss: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const b = state.bookings.find((x) => x.id === bookingId);
  if (!b?.events.rating) return null;
  return (
    <Sheet label="هل تعترض على هذا التقييم؟" onDismiss={onDismiss}>
      <div className="sim-sheet__body">
        <Surface>
          <KeyValueList
            items={[
              { label: 'التقييم', value: `${b.events.rating.stars} نجوم` },
              { label: 'رقم الحجز', value: `الحجز ${bookingNumber(b.id)}` },
              { label: 'السبب', value: b.events.rating.note ?? '—' },
            ]}
          />
        </Surface>
        <p className="sim-apply-line">تراجع الإدارة الحجز. إن قررت، يُزال التقييم من معدّلك ويبقى في سجلّك.</p>
      </div>
      <div className="sim-sheet__actions">
        <Button
          variant="primary"
          onPress={() => {
            dispatch({ type: 'booking/ratingObjection', bookingId: b.id });
            onDismiss();
          }}
        >
          اعترض
        </Button>
        <Button variant="text" onPress={onDismiss}>
          رجوع
        </Button>
      </div>
    </Sheet>
  );
}

/* تحويلات وقت السائق (دقائق منذ منتصف الليل ↔ صيغة الساعة). */
function toMinutes(clock: string): number | undefined {
  const m = clock.match(/(\d{1,2}):(\d{2})/);
  return m ? Number(m[1]) * 60 + Number(m[2]) : undefined;
}
function toClock(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const mm = String(minutes % 60).padStart(2, '0');
  return `${h}:${mm} ${h < 12 ? 'ص' : 'م'}`;
}
/** سعر الطريق من كتاب الأسعار إن وُجد (الاتجاهان واحد). */
function priceOf(book: { inside: number | null; rows: { from: string; to: string; amount: number }[] }, from: string, to: string): number | null {
  const row = book.rows.find((r) => (r.from === from && r.to === to) || (r.from === to && r.to === from));
  return row?.amount ?? null;
}
