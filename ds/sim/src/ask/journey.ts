/**
 * journey.ts — طبقة رحلة الأفعال في «اسأل مايكرو» (MICRO-ASK-CHAT-1.0
 * §4/§5/§6، القرار 84) — جولة «اسأل مايكرو» (أمر المالك 30/12/2026):
 * الفهم صار في parse.ts (البند 1: الأنواع السبعة، والمبلغ والكمية
 * والتاريخ والتصنيف)، وهذه الطبقة تسأل عن الناقص وحده (1ح: سؤال واحد
 * كل مرة) ثم بطاقة AskDraftCard ثم تأكيد واحد.
 *
 * الملكية والحدود:
 * - المحرك (answers.ts QUESTIONS) لم يُمسّ: لا سؤال جديد ولا فعل جديد.
 *   هذه الطبقة تعترض نيات التسجيل قبل المحرك.
 * - المكتبة ترسم: AskReplies (§4.1) وAskDraftCard (§5) ووضع المبلغ في
 *   AskPanel (§4.2). لا نسخة يدوية هنا.
 * - التأكيد فعل واحد (§5.3/ك7/ك8): لا يُحفظ شيء قبل الزر، والزر وحده
 *   يؤكد، و«تراجع» (ك11) يعكس العملية نفسها — التحصيل والسداد بأفعال
 *   reducer الموجودة (form/collectPay) لا حساب ثانياً (بند 2).
 * - أسئلة الأشخاص: للتحصيل والسداد من أصحاب الديون المفتوحة (بند 2)،
 *   وللبيع لا سؤال للزبون أصلاً — صف اختياري «أضف اسماً» في البطاقة
 *   (بند 1ح: لا تكتب «بدون اسم»).
 *
 * النمط المعتمد: مخزن وحدة خارجي كما في جلسة AskScreen نفسها
 * (useSyncExternalStore) — الكائن يُستبدل كاملاً بكل كتابة.
 */
import { useSyncExternalStore } from 'react';
import type { ExpenseCategory, FundId } from '../data/types';
import { parseRegistration } from './parse';
import type { RegDebts, RegKind, RegOp } from './parse';
import { normalizeArabic } from './normalize';

/* ── الأنواع (الرحلة: الأنواع والمنطق والمحرك) ─────────────────────────── */

/** العمليات السبع (البند 1ب/و) — out/in محفوظة للاتجاه في البطاقة. */
export type AskJourneyKind = RegKind;

/** اتجاه البطاقة (AskDraftCard.direction): الداخل والخارج والتحويل. */
export function journeyDirectionOf(kind: AskJourneyKind): 'in' | 'out' | 'transfer' {
  if (kind === 'sale' || kind === 'collect' || kind === 'deposit') return 'in';
  if (kind === 'transfer') return 'transfer';
  return 'out';
}

/** المسودة قيد التجميع: القيم الناقصة null والأسئلة تملؤها (1ح). */
export interface AskJourneyDraft {
  kind: AskJourneyKind;
  /** بند المصروف أو وصف البيع من كلام المستخدم نفسه. */
  note: string;
  /** المبلغ بالفلس — null حتى يُسأل عنه. */
  amount: number | null;
  /** الصندوق — null حتى يُسأل عنه؛ 'personal' = من مالي الشخصي (مصروف). */
  fund: FundId | 'personal' | null;
  /** طرف التحصيل/السداد (بند 2) — undefined لم يُسأل بعد. */
  party?: string | null;
  /** الكمية (1ج: الرقم قبل اسم الصنف) — صف في بطاقة البيع. */
  quantity?: number | null;
  /** ISO — اليوم افتراضياً؛ «مبارح» و«يوم …» تملؤه (1د). */
  date?: string;
  /** تصنيف المصروف (1ح) — guessed=true يعرض «تأكّد منه». */
  category?: ExpenseCategory | null;
  categoryGuessed?: boolean;
  /** «على الحساب» (1هـ): يسأل الحساب البنكي أم دين. */
  credit?: 'none' | 'accountUnknown' | 'debt';
  /** العمليات التانية في الرسالة (1ز): بطاقة بعد بطاقة. */
  queue: RegOp[];
}

/** خطوات الرحلة: المبلغ، فالتصنيف (مصروف)، فالطرف (تحصيل/سداد)، فالحساب
 *  أم دين (على الحساب — 1هـ)، فالصندوق، ثم البطاقة. */
export type AskJourneyStep = 'idle' | 'amount' | 'category' | 'party' | 'account' | 'fund' | 'card';

/** حالة البطاقة كما يقررها التطبيق (§5.3) — تسكن عقدة الدورة نفسها. */
export type AskJourneyCardState =
  | 'pending'
  | 'editing'
  | 'sending'
  | 'saved'
  | 'failed'
  | 'offline'
  | 'cancelled'
  | 'undone'
  | 'held';

/** عقدة الرحلة في دورة محادثة: سؤال مايكرو (وأزرار جوابه) أو البطاقة. */
export type AskJourneyNode =
  | {
      kind: 'question';
      step: Exclude<AskJourneyStep, 'idle' | 'card'>;
      text: string;
      options?: readonly string[];
    }
  | {
      kind: 'card';
      text: string;
      /** null = البطاقة رحلت وبقي وصفها نصاً وحده (§5.3 التعديل). */
      card: AskJourneyCardState | null;
      draft: AskJourneyDraft;
      savedId?: string;
    };

/* ── نصوص الرحلة (ملك المحاكاة) ─────────────────────────────────────────── */

export const JOURNEY_TEXTS = {
  /** §4.2: سؤال المبلغ بحسب الفعل — يُجاب في مربع الكتابة (وضع المبلغ). */
  askAmountSale: 'كم قبضت؟',
  askAmountExpense: 'كم دفعت؟',
  askAmountCollect: 'كم حصّلت؟',
  askAmountSettle: 'كم سدّدت؟',
  /** §4.1: سؤال الصندوق بأزرار جواب. */
  askFundIn: 'أين أضعها؟',
  askFundOut: 'من أين دفعتها؟',
  /** 1ح: سؤال النوع (مصروف) — أزرار التصنيفات. */
  askCategory: 'أي نوع؟',
  /** 1هـ: «على الحساب» يسأل دائماً. */
  askAccount: 'الحساب البنكي أم دين؟',
  accountBank: 'الحساب البنكي',
  accountDebt: 'دين',
  /** أسئلة الأشخاص (بند 2): التحصيل ممن والسداد لمن. */
  askPartyCollect: 'ممن؟',
  askPartySettle: 'لمين؟',
  noName: 'بدون اسم',
  anotherType: 'نوع آخر',
  personal: 'من مالي الشخصي',
  /** §5: ما يقوله مايكرو قبل البطاقة. */
  reviewOut: 'راجعها قبل أن أحفظها:',
  reviewIn: 'راجعها قبل أن أحفظها:',
  /** §5.3: التعديل بالكتابة. */
  edited: 'عدّلتها:',
  /** 1ز: عمليتان في رسالة. */
  twoOps: 'هاتان عمليتان.',
  secondOp: 'والثانية:',
  /** 1أ: «مبيعات 5» — هل تقصد تسجيل بيع؟ */
  clarifyYes: 'نعم',
  clarifyNo: 'لا',
  /** §5.1: عنوان البطاقة بحسب الفعل. */
  titleSale: 'تسجيل بيع',
  titleExpense: 'تسجيل مصروف',
  titleCollect: 'تحصيل',
  titleSettle: 'سداد',
  /** §6 خطوة 9: Toast الهبوط. */
  toastSale: 'سُجّل البيع',
  toastExpense: 'سُجّل المصروف',
  toastCollect: 'تم التحصيل',
  toastSettle: 'تم السداد',
  /** ك11: ما بعد «تراجع». */
  toastUndoneSale: 'تراجعت عن البيع',
  toastUndoneExpense: 'تراجعت عن المصروف',
  toastUndoneCollect: 'تراجعت عن التحصيل',
  toastUndoneSettle: 'تراجعت عن السداد',
  /** §3.3: النص الإرشادي بحسب الموقف. */
  hintNormal: 'اسأل أو اطلب…',
  hintQuestion: 'أو اكتب جوابك…',
  hintCard: 'أو اكتب ما تريد تغييره…',
  /** صفوف البطاقة (§5.1). */
  rowNote: 'البند',
  rowParty: 'الزبون',
  rowPartyCollect: 'الطرف',
  rowQuantity: 'الكمية',
  rowCategory: 'النوع',
  rowFund: 'الصندوق',
  rowDate: 'التاريخ',
  /** 1ح: صف الزبون الاختياري في بطاقة البيع. */
  addName: 'أضف اسماً',
} as const;

/* ── المنطق: قراءة النية من كلام المستخدم (parse.ts) ──────────────────── */

/** هل الرسالة تبدو سؤالاً جديداً لا جزءاً من الرحلة؟ (نمط النموذج: «؟»
 *  أو استفهامات المحرك) — تُغادر الرحلة ويبقى سؤالها نصاً. */
export function looksLikeNewQuestion(text: string): boolean {
  return /[؟?]/.test(text) || /^(كم|شو|وين|مين|من |هل|كيف|ليش|متى)\b/.test(normalizeArabic(text).trim());
}

/** الأرقام العربية الشرقية → غربية. */
function easternDigits(text: string): string {
  const map = '٠١٢٣٤٥٦٧٨٩';
  return text.replace(/[٠-٩]/g, (d) => String(map.indexOf(d)));
}

/** أول مبلغ في النص بالفلس، أو null: «7.000 د» و«7 دنانير» و«7.5» —
 *  الأرقام الشرقية والفاصلة الغربية معاً. */
export function parseAmountFils(text: string): number | null {
  const t = easternDigits(text).replace(/,/g, '');
  const m = t.match(/(\d+(?:[.\u066B]\d+)?)/);
  if (!m) return null;
  const fils = Math.round(Number.parseFloat(m[1]!.replace('\u066B', '.')) * 1000);
  return Number.isFinite(fils) && fils > 0 ? fils : null;
}

/** صندوق الرسالة من كلماته (درج/كاش → cash، حساب → account)، أو null.
 *  قرار المالك 24/12/2026: صندوقان فقط. */
export function fundIdFromText(text: string): FundId | null {
  const t = normalizeArabic(text);
  // «نقد» هو اسم الصندوق المعتمد (MICRO-UI-TEXTS-2026-12-31: f.cash) — زرّ الجواب يحمله.
  if (t.includes('درج') || t.includes('كاش') || t.includes('نقد')) return 'cash';
  if (t.includes('حساب')) return 'account';
  return null;
}

/** نية من RegOp (parse.ts) — بالحقول الناقصة null كما جاءت (لا مخترعة). */
export function journeyDraftFromReg(op: RegOp): AskJourneyDraft {
  return {
    kind: op.kind,
    note: op.note,
    amount: op.amount,
    fund: (op.fund === 'cash' || op.fund === 'account' || op.fund === 'personal') ? op.fund : null,
    ...(op.party !== null ? { party: op.party } : {}),
    ...(op.quantity !== null && op.quantity !== undefined ? { quantity: op.quantity } : {}),
    ...(op.date !== undefined ? { date: op.date } : {}),
    ...(op.category !== null && op.category !== undefined ? { category: op.category } : {}),
    ...(op.categoryGuessed ? { categoryGuessed: true } : {}),
    ...(op.credit !== 'none' ? { credit: op.credit } : {}),
    queue: op.queue,
  };
}

/** نية الرحلة من الرسالة: null إن لم تكن تسجيلاً؛ clarify = استيضاح
 *  («مبيعات 5» أو الدين أم عملية جديدة — البندان 1أ/1ب)؛ ops = عمليات. */
export function parseJourneyIntent(
  text: string,
  debts: RegDebts,
  today: string,
): { draft: AskJourneyDraft } | { clarify: { question: 'bare-type' | 'debt-or-new'; op: RegOp } } | null {
  const r = parseRegistration(text, debts, today);
  if (r === null) return null;
  if ('clarify' in r) return { clarify: r.clarify };
  return { draft: journeyDraftFromReg(r.ops[0]!) };
}

/** الخطوة الناقصة التالية (1ح: سؤال واحد كل مرة بترتيب الفعل):
 *  البيع والتحصيل والسداد والسحب والإيداع والتحويل: المبلغ ثم الصندوق؛
 *  المصروف: المبلغ ثم النوع ثم الصندوق (مع مالي الشخصي)؛
 *  التحصيل والسداد: المبلغ ثم الطرف (من أصحاب الديون) ثم الصندوق؛
 *  «على الحساب» (1هـ): سؤال الحساب أم دين قبل الصندوق. */
export function nextJourneyStep(draft: AskJourneyDraft): Exclude<AskJourneyStep, 'idle' | 'card'> | null {
  if (draft.amount === null) return 'amount';
  if (draft.kind === 'expense' && draft.category == null) return 'category';
  if ((draft.kind === 'collect' || draft.kind === 'settle') && draft.party === undefined) return 'party';
  if (draft.credit === 'accountUnknown') return 'account';
  if (draft.fund === null) return 'fund';
  return null;
}

/** نص سؤال الخطوة بحسب الفعل. */
export function journeyQuestionText(
  step: Exclude<AskJourneyStep, 'idle' | 'card'>,
  kind: AskJourneyKind,
): string {
  if (step === 'amount') {
    if (kind === 'expense' || kind === 'withdraw') return JOURNEY_TEXTS.askAmountExpense;
    if (kind === 'collect') return JOURNEY_TEXTS.askAmountCollect;
    if (kind === 'settle') return JOURNEY_TEXTS.askAmountSettle;
    return JOURNEY_TEXTS.askAmountSale;
  }
  if (step === 'category') return JOURNEY_TEXTS.askCategory;
  if (step === 'account') return JOURNEY_TEXTS.askAccount;
  if (step === 'party') return kind === 'collect' ? JOURNEY_TEXTS.askPartyCollect : JOURNEY_TEXTS.askPartySettle;
  return kind === 'sale' || kind === 'collect' || kind === 'deposit' ? JOURNEY_TEXTS.askFundIn : JOURNEY_TEXTS.askFundOut;
}

/* ── المحرك: المخزن الحي للرحلة (نمط الجلسة نفسه) ────────────────────── */

/** ما يحمله الهبوط من معلومات الفعل — يُسلَّح عند «saved» ويُستهلك في
 *  onClosed (§6: لا انتقال قبل أن تختفي المحادثة كاملة — ك10). */
export interface AskJourneyLanding {
  /** حمولة الفعل الواحد (ك7/ك8) — شكل actionOf في الشاشة (movement أو
   *  form/collectPay أو form/expense) — تصرّفه الشاشة عند الهبوط. */
  action: unknown;
  /** معرّف الحركة القادم (ح{n+1}) — يقرأه «تراجع» (ك11). */
  movementId: string;
  title: string;
  label: string;
  undoneLabel: string;
}

/** Toast الهبوط (§6 خطوة 9): «سُجّل المصروف» و«تراجع» 5000. */
export interface AskJourneyToast {
  label: string;
  movementId: string;
  action: boolean;
  undoneLabel: string;
}

interface AskJourneyLive {
  step: AskJourneyStep;
  draft: AskJourneyDraft | null;
  /** استيضاح معلق: «مبيعات 5» أو الدين أم عملية جديدة (1أ/1ب). */
  clarify: { question: 'bare-type' | 'debt-or-new'; op: RegOp } | null;
  /** مايكرو يفكر في سؤال الرحلة (مثل ui.askPending لكن بلا محرك). */
  thinking: boolean;
  landing: AskJourneyLanding | null;
  toast: AskJourneyToast | null;
}

let live: AskJourneyLive = { step: 'idle', draft: null, clarify: null, thinking: false, landing: null, toast: null };
const listeners = new Set<() => void>();

function writeLive(next: AskJourneyLive) {
  live = next;
  for (const l of listeners) l();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** الحالة الحية كقيمة معلنة للمكوّن. */
export function useAskJourney(): AskJourneyLive {
  return useSyncExternalStore(subscribe, () => live);
}

/** آخر حالة حية خارج المكوّنات. */
export function askJourneyLive(): AskJourneyLive {
  return live;
}

/** للاختبارات وحدها: إعادة الحالة بين الاختبارات. */
export function __resetAskJourney() {
  writeLive({ step: 'idle', draft: null, clarify: null, thinking: false, landing: null, toast: null });
}

/* ── المحرك: الانتقالات (كلها نقية فوق الكائن الحي) ──────────────────── */

/** بداية الرحلة: المسودة من النية، والخطوة أول ناقص، والتفكير يعمل. */
export function journeyStart(draft: AskJourneyDraft) {
  const step = nextJourneyStep(draft) ?? 'card';
  writeLive({ ...live, draft, step, clarify: null, thinking: true });
}

/** استيضاح معلق (1أ/1ب): «مبيعات 5» أو الدين أم عملية جديدة — أزراره
 *  تعيش مسار سؤال الأشخاص (step: 'party') فتُرسم AskReplies وتُجاب
 *  من الشاشة عبر answerClarify (قبل خطوات الرحلة). */
export function journeyClarify(clarify: { question: 'bare-type' | 'debt-or-new'; op: RegOp }) {
  writeLive({ ...live, clarify, step: 'party', thinking: true });
}

/** جواب الاستيضاح استُهلك (نعم/لا أو على الدين/عملية جديدة). */
export function journeyClarifyDone() {
  writeLive({ ...live, clarify: null });
}

/** وصل عقدة السؤال بعد التفكير — لا شيء لو غادر المستخدم الرحلة. */
export function journeyThinkingDone() {
  if (!live.thinking) return;
  writeLive({ ...live, thinking: false });
}

/** جواب خطوة عمِل (مبلغ/طرف/تصنيف/صندوق): المسودة تُحدَّث وتنتقل. */
export function journeyAnswer(patch: Partial<AskJourneyDraft>) {
  if (live.draft === null) return;
  const draft = { ...live.draft, ...patch };
  const step = nextJourneyStep(draft) ?? 'card';
  writeLive({ ...live, draft, step, thinking: true });
}

/** البطاقة تنتظر (§5.3 pending). */
export function journeyCardOpen() {
  writeLive({ ...live, step: 'card', thinking: true });
}

/** «افتحها» (§5.3 held). */
export function journeyCardReopen() {
  writeLive({ ...live, step: 'card', thinking: false });
}

/** تحديث المسودة الحية بلا انتقال (أدوات التعديل على البطاقة). */
export function journeyDraftPatch(patch: Partial<AskJourneyDraft>) {
  if (live.draft === null) return;
  writeLive({ ...live, draft: { ...live.draft, ...patch } });
}

/** التعديل بالكتابة (§5.3). */
export function journeyEditByWriting(patch: Partial<AskJourneyDraft>) {
  if (live.draft === null) return;
  writeLive({ ...live, draft: { ...live.draft, ...patch }, step: 'card', thinking: true });
}

/** غادر المستخدم الرحلة (تغيّر الموضوع/إيقاف). */
export function journeyAbort() {
  writeLive({ ...live, draft: null, step: 'idle', clarify: null, thinking: false });
}

/** يسلَّح الهبوط عند «saved». */
export function journeyArmLanding(landing: AskJourneyLanding) {
  writeLive({ ...live, landing });
}

/** استهلاك الهبوط في onClosed: مرة واحدة. */
export function journeyTakeLanding(): AskJourneyLanding | null {
  const landing = live.landing;
  if (landing !== null) writeLive({ ...live, landing: null });
  return landing;
}

/** Toast الهبوط (§6 خطوة 9). */
export function journeyToastSet(toast: AskJourneyToast | null) {
  writeLive({ ...live, toast });
}

/** معرّف الحركة القادم — قاعدة الموزّع نفسها (ح{أقصى+1}). */
export function nextJourneyMovementId(movements: ReadonlyArray<{ id: string }>): string {
  const max = movements.reduce((m, x) => {
    if (!x.id.startsWith('ح')) return m;
    const n = Number.parseInt(x.id.slice(1), 10);
    return Number.isFinite(n) && n > m ? n : m;
  }, 0);
  return `ح${max + 1}`;
}

/* ── التوقيتات (النموذج + رموز الحركة، ملك المحاكاة) ──────────────────── */

/** تفكير سؤال الرحلة — نفس مهلة المحرك م-ر20. */
export const JOURNEY_THINK_MS = 1200;
/** «يحفظ…» حتى جواب الخادم (النموذج 900). */
export const JOURNEY_SAVE_MS = 900;
/** ثبات الإيصال قبل الهبوط — motion.ask.receipt-hold (§6 خطوة 2). */
export const JOURNEY_RECEIPT_HOLD_MS = 420;
/** Toast «سُجّل المصروف» — with-action-ms (§6 خطوة 9). */
export const JOURNEY_TOAST_MS = 5000;
