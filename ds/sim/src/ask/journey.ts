/**
 * journey.ts — طبقة رحلة الأفعال في «اسأل مايكرو» (MICRO-ASK-CHAT-1.0
 * §4.2/§4.1/§5/§6، القرار 84): نوايا س6/س7 نفسها («سجّل مصروف…» و«سجّل
 * بيع…») تدخل رحلة أسئلة متتابعة حين ينقصها مبلغ أو صندوق أو طرف، ثم
 * بطاقة AskDraftCard، ثم تأكيد واحد، ثم الإيصال والهبوط إلى الرقم.
 *
 * الملكية والحدود:
 * - المحرك (answers.ts QUESTIONS) لم يُمسّ: لا سؤال جديد ولا فعل جديد
 *   (أمر المالك). هذه الطبقة تعترض نوايا س6/س7 وحدها قبل المحرك — نفس
 *   مفاتيحه («سجل» + «مصروف/بيع») — فتسأل عن الناقص بدل إرجاع مسودة
 *   ثابتة، وكل نص جواب المحرك يبقى ملكه.
 * - المكتبة ترسم: AskReplies لأزرار الجواب (§4.1) وAskDraftCard للبطاقة
 *   (§5) ووضع المبلغ في AskPanel (§4.2). لا نسخة يدوية هنا ولا قاعدة sim
 *   تغيّر شكل مكوّن.
 * - التأكيد فعل واحد (§5.3/ك7/ك8): لا يُحفظ شيء قبل الزر، والزر وحده
 *   يؤكد، وعملية واحدة في الموزّع، و«تراجع» (ك11) يعكس العملية نفسها.
 * - أسئلة الأشخاص فيها «بدون اسم» (أمر المالك، DECISIONS.md «الأسماء»).
 * - «نعم» مكتوبة أو منطوقة لا تؤكد (§5.3): محفوظة في المكوّن وهنا
 *   كذلك — كلمة «نعم» ليست قيمة أي خطوة.
 *
 * النمط المعتمد: مخزن وحدة خارجي كما في جلسة AskScreen نفسها
 * (useSyncExternalStore) — الكائن يُستبدل كاملاً بكل كتابة، فتعيش الحالة
 * إغلاق الشاشة وفتحها: الهبوط والإيصال و«تراجع» كلها بعده.
 */
import { useSyncExternalStore } from 'react';
import type { FundId } from '../data/types';
import type { MovementInput } from '../state/types';
import { normalizeArabic } from './normalize';

/* ── الأنواع (الرحلة: الأنواع والمنطق والمحرك) ─────────────────────────── */

/** نية الفعل: خارج (مصروف/شراء) أو داخل (بيع/تحصيل) — س6/س7 وحدهما. */
export type AskJourneyKind = 'out' | 'in';

/** المسودة قيد التجميع: القيم الناقصة null والأسئلة تملؤها. */
export interface AskJourneyDraft {
  kind: AskJourneyKind;
  /** بند المصروف أو وصف البيع من كلام المستخدم نفسه (fallback: نوع الفعل). */
  note: string;
  /** المبلغ بالقروش (fils) — null حتى يُسأل عنه. */
  amount: number | null;
  /** الصندوق — null حتى يُسأل عنه. */
  fund: FundId | null;
  /** طرف الداخل (بيّع لمين/حُصِّل من مين): undefined لم يُسأل بعد، وnull
   *  «بدون اسم» (أمر المالك: أسئلة الأشخاص فيها الخيار دائماً) — والفرق
   *  بينهما يمنع إعادة سؤال من أجاب «بدون اسم». للخارج null دائماً. */
  party?: string | null;
}

/** خطوات الرحلة: سؤال المبلغ، ثم الطرف (للداخل)، ثم الصندوق، ثم البطاقة. */
export type AskJourneyStep = 'idle' | 'amount' | 'party' | 'fund' | 'card';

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

/** عقدة الرحلة في دورة محادثة: سؤال مايكرو (وأزرار جوابه) أو البطاقة.
 *  البطاقة تحمل لقطة مسودتها (العرض مستقل عن المخزن الحي — إيصالات
 *  «أُلغي/تراجعت/تُركت» تعيش بعده) ومعرّف حركتها بعد الحفظ («تراجع»). */
export type AskJourneyNode =
  | {
      kind: 'question';
      step: Exclude<AskJourneyStep, 'idle' | 'card'>;
      /** نص سؤال مايكرو (كلام المحاكاة، لا رابط). */
      text: string;
      /** أزرار الجواب (AskReplies §4.1) — تُرسم ما دامت الخطوة تنتظر. */
      options?: readonly string[];
    }
  | {
      kind: 'card';
      text: string;
      /** حالة البطاقة كما يقررها التطبيق (§5.3) — تسكن عقدة الدورة
       *  نفسها. null = البطاقة رحلت وبقي وصفها نصاً وحده: التعديل
       *  بالكتابة يزيل البطاقة القديمة من دورتها (لا نسختان §5.3)
       *  لكن جملتها («راجعها قبل أن أحفظها:») تبقى في المحادثة كما
       *  في النموذج — o.remove() هناك يحذف البطاقة وحدها لا كلام
       *  مايكرو. */
      card: AskJourneyCardState | null;
      /** لقطة المسودة لحظة فتح البطاقة (§5.3 التعديل ينشئ عقدة جديدة). */
      draft: AskJourneyDraft;
      /** معرّف الحركة المحفوظة — فيه «تراجع» الإيصال وفتح الحركة نفسها. */
      savedId?: string;
    };

/* ── نصوص الرحلة (ملك المحاكاة كنصوص answers.ts نفسها) ────────────────── */

export const JOURNEY_TEXTS = {
  /** §4.2: سؤال المبلغ — يُجاب في مربع الكتابة نفسه بوضع المبلغ. */
  askAmountOut: 'كم دفعت؟',
  askAmountIn: 'كم قبضت؟',
  /** §4.1: سؤال الصندوق بأزرار جواب. */
  askFundOut: 'من أين دفعتها؟',
  askFundIn: 'أين أضعها؟',
  /** أسئلة الأشخاص (أمر المالك): خيار «بدون اسم» دائماً معها. */
  askParty: 'ممن؟',
  noName: 'بدون اسم',
  /** §5: ما يقوله مايكرو قبل البطاقة. */
  reviewOut: 'راجعها قبل أن أحفظها:',
  reviewIn: 'راجعها قبل أن أحفظها:',
  /** §5.3: التعديل بالكتابة — البطاقة نفسها تنتقل بقيمتها الجديدة. */
  edited: 'عدّلتها:',
  /** §5.1: عنوان البطاقة. */
  titleOut: 'تسجيل مصروف',
  titleIn: 'تسجيل بيع',
  /** §6 خطوة 9: Toast الهبوط وفيه «تراجع». */
  toastOut: 'سُجّل المصروف',
  toastIn: 'سُجّل البيع',
  /** ك11: ما بعد «تراجع». */
  toastUndoneOut: 'تراجعت عن المصروف',
  toastUndoneIn: 'تراجعت عن البيع',
  /** §3.3: النص الإرشادي بحسب الموقف (قرار 9: الأفعال تعمل فعلاً الآن). */
  hintNormal: 'اسأل أو اطلب…',
  hintQuestion: 'أو اكتب جوابك…',
  hintCard: 'أو اكتب ما تريد تغييره…',
  /** صفوف البطاقة (§5.1). */
  rowNote: 'البند',
  rowParty: 'الزبون',
  rowFund: 'الصندوق',
  rowDate: 'التاريخ',
} as const;

/* ── المنطق: قراءة النية والقيم من كلام المستخدم ─────────────────────── */

/** كلمات الأمر (مفاتيح س6/س7 نفسها بعد التوحيد). */
const CMD_KEYS = ['سجل', 'اكتب', 'دون'];
/** الفعل الخارج: مصروف/شراء (س6). «شرا» لا «شراء»: النص موحّد
 * (normalizeArabic يحذف الء) فالمفتاح يُكتب بشكله الموحّد ليطابق. */
const OUT_KEYS = ['مصروف', 'شرا'];
/** الفعل الداخل: بيع/تحصيل (س7 — التحصيل «قبض» لغة سوق مألوفة). */
const IN_KEYS = ['بيع', 'تحصيل', 'قبض'];
/** أفعال المصروف المحكية (بند ما قبل النشر 4 — أمر المالك):
 * «دفعت كهرباء» و«اشتريت قماش» لا تُفهمان مع أن سؤالنا نفسه يقول
 * «كم دفعت؟» — الفعل المحكي نفسه أمرٌ فلا يحتاج «سجّل» أمامه.
 * المفاتيح موحّدة (ى→ي) لتطابق النص الموحّد. */
const OUT_VERB_KEYS = ['دفع', 'اشتري'];

/** هل الرسالة تبدو سؤالاً جديداً لا جزءاً من الرحلة؟ (نمط النموذج: «؟»
 *  أو استفهامات المحرك) — تُغادر الرحلة ويبقى سؤالها نصاً (§4.1 «غيّر
 *  الموضوع»، §5.3 «تُركت»). */
export function looksLikeNewQuestion(text: string): boolean {
  return /[؟?]/.test(text) || /^(كم|شو|وين|مين|من |هل|كيف|ليش|متى)\b/.test(text.trim());
}

/** الأرقام العربية الشرقية → غربية (normalizeAmount للوحة؛ هذا للنص الحر). */
function easternDigits(text: string): string {
  const map = '٠١٢٣٤٥٦٧٨٩';
  return text.replace(/[٠-٩]/g, (d) => String(map.indexOf(d)));
}

/** أول مبلغ في النص بالقروش (fils)، أو null: «7.000 د» و«7 دنانير»
 *  و«7.5» و«خليها 8» — الأرقام الشرقية والفاصلة الغربية معاً. */
export function parseAmountFils(text: string): number | null {
  const t = easternDigits(text).replace(/,/g, '');
  const m = t.match(/(\d+(?:\.\d+)?)/);
  if (!m) return null;
  const fils = Math.round(Number.parseFloat(m[1]!) * 1000);
  return Number.isFinite(fils) && fils > 0 ? fils : null;
}

/** صندوق الرسالة من كلماته (درج/كاش → cash، حساب → account)، أو null.
 *  أسماء الصناديق نفسها تُقبل («درج الكاش»). قرار المالك 24/12/2026:
 *  صندوقان فقط — حُذفت «المحفظة» فكلمتها لم تعد تدل على صندوق (ترجع
 *  null فتسأل الرحلة عن الصندوق — سطر الصندوق وحده عُدل في ملف
 *  الخامس لأن النوع لم يعد يحمل المحفظة). */
export function fundIdFromText(text: string): FundId | null {
  const t = normalizeArabic(text);
  if (t.includes('درج') || t.includes('كاش')) return 'cash';
  if (t.includes('حساب')) return 'account';
  return null;
}

/** طرف البيع من «لـ…»: «لرنا العبادي» → «رنا العبادي». null حين لا ذكر.
 * حدود الكلمات لا تعمل مع الحروف العربية في JS (\b لا يعرفها — عيب
 * رُصد بسيناريو س7 نفسه: «سجّل بيع 25 دينار لرنا العبادي» ما كان يقرأ
 * الطرف فيسأل «ممن؟» بلا داعٍ) — فالحد الحقيقي: لا حرف عربي ولا رقم
 * قبل اللام. والاسم يقف عند أول رقم أو « من » (الصندوق) أو اسم صندوق. */
function partyFromText(text: string): string | null {
  const t = normalizeArabic(text);
  const m = t.match(/(?:^|[^\u0600-\u06FF\d])لـ?([\u0600-\u06FF][\u0600-\u06FF\s]*)/);
  if (!m) return null;
  const name = m[1]!
    .split(/[\d\u0660-\u0669]/)[0]!
    .split(' من ')[0]!
    .replace(/\s+(?:من\s+)?(?:درج|الكاش|الحساب|المحفظه).*$/, '')
    .trim();
  return name.length >= 2 ? name : null;
}

/** نية الرحلة من الرسالة: null إن لم تكن نية س6/س7. القيم المذكورة
 *  تُقرأ من الكلام نفسه والناقص يبقى null فتسأل عنه الرحلة. */
export function parseJourneyIntent(text: string): AskJourneyDraft | null {
  const t = normalizeArabic(text);
  // بند ما قبل النشر 4: فعل المصروف المحكي («دفعت/اشتريت») أمر بذاته —
  // إلا إن كانت الرسالة سؤالاً («كم دفعت؟» سؤالنا نحن) فتذهب للمحرك
  // كما كانت. الكلمات الاسمية («سجّل مصروف») كما هي لا تحتاج هذا الحرز
  // لأن «سجّل» شرطها.
  const verbExpense = OUT_VERB_KEYS.some((k) => t.includes(k));
  const hasCmd = CMD_KEYS.some((k) => t.includes(k)) || (verbExpense && !looksLikeNewQuestion(text));
  if (!hasCmd) return null;
  const isOut = OUT_KEYS.some((k) => t.includes(k)) || verbExpense;
  const isIn = IN_KEYS.some((k) => t.includes(k));
  if (isOut === isIn) return null; // ليست نية فعل معروفة (س6/س7 وحدهما).
  const kind: AskJourneyKind = isOut ? 'out' : 'in';
  const amount = parseAmountFils(text);
  const fund = fundIdFromText(text);
  // الداخل: الطرف undefined حتى يُسأل عنه (null محجوزة لـ«بدون اسم»).
  const party = kind === 'in' ? (partyFromText(text) ?? undefined) : null;
  // البند: كلام المستخدم بعد نزع الأمر والفعل والأرقام وعملاتها
  // والصناديق والطرف — النموذج نفسه («طباعة ملصقات» من «سجّل مصروف
  // طباعة ملصقات»). الفارغ يسقط إلى كلمة الفعل. (بلا \b: حدود الكلمات
  // لا تعمل مع الحروف العربية في JS.)
  const note = easternDigits(text)
    .replace(/[\u064B-\u065F\u0670]/gu, '')
    .replace(/\d+(?:[.,]\d+)?/g, ' ')
    .replace(/دينار|دنانير|فلس|قروش/g, ' ')
    .replace(/من\s+(?:درج|الحساب|المحفظة)|درج الكاش|درج|كاش|الحساب|حساب|المحفظة|محفظة/g, ' ')
    .replace(/سجّل لي|سجل لي|اكتب لي|سجّل|سجل|اكتب|دوّن|دون|لي/g, ' ')
    // بند 4: أفعال المصروف المحكية تُنزع من البند كما تُنزع أسماء الأفعال
    // (الأشكال الخام واليائية معًا — النص هنا غير موحّد).
    .replace(/اشتريت|اشتري|اشترى|دفعت|دفع/g, ' ')
    .replace(/مصروف|شراء?|بيع|تحصيل|قبض/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return { kind, note: note || (kind === 'out' ? 'مصروف' : 'بيع'), amount, fund, party };
}

/** الخطوة التالية الناقصة (ترتيب §4.2 ثم الأشخاص ثم §4.1): المبلغ أولاً،
 *  ثم طرف الداخل، ثم الصندوق — أو null إن اكتملت المسودة. */
export function nextJourneyStep(draft: AskJourneyDraft): Exclude<AskJourneyStep, 'idle' | 'card'> | null {
  if (draft.amount === null) return 'amount';
  if (draft.kind === 'in' && draft.party === undefined) return 'party';
  if (draft.fund === null) return 'fund';
  return null;
}

/** نص سؤال الخطوة بحسب الفعل. */
export function journeyQuestionText(step: Exclude<AskJourneyStep, 'idle' | 'card'>, kind: AskJourneyKind): string {
  if (step === 'amount') return kind === 'out' ? JOURNEY_TEXTS.askAmountOut : JOURNEY_TEXTS.askAmountIn;
  if (step === 'fund') return kind === 'out' ? JOURNEY_TEXTS.askFundOut : JOURNEY_TEXTS.askFundIn;
  return JOURNEY_TEXTS.askParty;
}

/* ── المحرك: المخزن الحي للرحلة (نمط الجلسة نفسه) ────────────────────── */

/** ما يحمله الهبوط من معلومات الفعل — يُسلَّح عند «saved» ويُستهلك في
 *  onClosed (§6: لا انتقال قبل أن تختفي المحادثة كاملة — ك10). */
export interface AskJourneyLanding {
  /** حمولة movement/save الواحدة (ك7/ك8: فعل واحد). */
  input: MovementInput;
  /** معرّف الحركة القادم (ح{n+1}) — يقرأه «تراجع» (ك11). */
  movementId: string;
  /** عنوان البطاقة (سطر الإيصال). */
  title: string;
  /** §6 خطوة 9: نص Toast الهبوط («سُجّل المصروف»). */
  label: string;
  /** ك11: نص Toast ما بعد التراجع («تراجعت عن المصروف»). */
  undoneLabel: string;
}

/** Toast الهبوط (§6 خطوة 9): «سُجّل المصروف» و«تراجع» 5000. */
export interface AskJourneyToast {
  label: string;
  movementId: string;
  /** معه «تراجع» (5000)؛ بدونه 3000 (بعد التراجع نفسه). */
  action: boolean;
  /** ك11: نص Toast ما بعد التراجع («تراجعت عن المصروف»). */
  undoneLabel: string;
}

interface AskJourneyLive {
  step: AskJourneyStep;
  draft: AskJourneyDraft | null;
  /** مايكرو يفكر في سؤال الرحلة (مثل ui.askPending لكن بلا محرك). */
  thinking: boolean;
  landing: AskJourneyLanding | null;
  toast: AskJourneyToast | null;
}

let live: AskJourneyLive = { step: 'idle', draft: null, thinking: false, landing: null, toast: null };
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

/** آخر حالة حية خارج المكوّنات (مؤقتات onClosed خارج التركيب). */
export function askJourneyLive(): AskJourneyLive {
  return live;
}

/** للاختبارات وحدها: إعادة الحالة بين الاختبارات. */
export function __resetAskJourney() {
  writeLive({ step: 'idle', draft: null, thinking: false, landing: null, toast: null });
}

/* ── المحرك: الانتقالات (كلها نقية فوق الكائن الحي) ──────────────────── */

/** بداية الرحلة: المسودة من النية، والخطوة أول ناقص، والتفكير يعمل. */
export function journeyStart(draft: AskJourneyDraft) {
  const step = nextJourneyStep(draft);
  writeLive({ ...live, draft, step: step ?? 'card', thinking: true });
}

/** وصل عقدة السؤال بعد التفكير — لا شيء لو غادر المستخدم الرحلة. */
export function journeyThinkingDone() {
  if (!live.thinking) return;
  writeLive({ ...live, thinking: false });
}

/** جواب خطوة عمِل (مبلغ/طرف/صندوق): المسودة تُحدَّث والخطوة تنتقل. */
export function journeyAnswer(patch: Partial<AskJourneyDraft>) {
  if (live.draft === null) return;
  const draft = { ...live.draft, ...patch };
  const step = nextJourneyStep(draft);
  writeLive({ ...live, draft, step: step ?? 'card', thinking: true });
}

/** البطاقة تنتظر (§5.3 pending) — وصل عقدتها بعد سؤالها/تعديلها. */
export function journeyCardOpen() {
  writeLive({ ...live, step: 'card', thinking: true });
}

/** «افتحها» (§5.3 held): البطاقة تعود تنتظر في مكانها — بلا تفكير. */
export function journeyCardReopen() {
  writeLive({ ...live, step: 'card', thinking: false });
}

/** تحديث المسودة الحية بلا انتقال (أدوات التعديل على البطاقة — تم
 *  والصندوق): المصدر الواحد للمسودة حتى التعديل بالكتابة بعدها. */
export function journeyDraftPatch(patch: Partial<AskJourneyDraft>) {
  if (live.draft === null) return;
  writeLive({ ...live, draft: { ...live.draft, ...patch } });
}

/** التعديل بالكتابة (§5.3): قيمة جديدة في البطاقة نفسها، لا نسختان. */
export function journeyEditByWriting(patch: Partial<AskJourneyDraft>) {
  if (live.draft === null) return;
  writeLive({ ...live, draft: { ...live.draft, ...patch }, step: 'card', thinking: true });
}

/** غادر المستخدم الرحلة (تغيّر الموضوع/إيقاف): لا مسودة ولا خطوة. */
export function journeyAbort() {
  writeLive({ ...live, draft: null, step: 'idle', thinking: false });
}

/** البطاقة صارت حالة (sending/saved/failed/…) — تُحفظ في عقدة الدورة
 *  عند الشاشة؛ هنا يُسلَّح الهبوط عند «saved» فقط. */
export function journeyArmLanding(landing: AskJourneyLanding) {
  writeLive({ ...live, landing });
}

/** استهلاك الهبوط في onClosed: مرة واحدة (القيمة تُصفَّر). */
export function journeyTakeLanding(): AskJourneyLanding | null {
  const landing = live.landing;
  if (landing !== null) writeLive({ ...live, landing: null });
  return landing;
}

/** Toast الهبوط (§6 خطوة 9) — يركبه App فوق الشاشات. */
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

/** تفكير سؤال الرحلة — نفس مهلة المحرك م-ر20 (وحدة واحدة للشاشة كلها). */
export const JOURNEY_THINK_MS = 1200;
/** «يحفظ…» حتى جواب الخادم (النموذج 900). */
export const JOURNEY_SAVE_MS = 900;
/** ثبات الإيصال قبل الهبوط — motion.ask.receipt-hold (§6 خطوة 2). */
export const JOURNEY_RECEIPT_HOLD_MS = 420;
/** Toast «سُجّل المصروف» — with-action-ms (§6 خطوة 9). */
export const JOURNEY_TOAST_MS = 5000;
