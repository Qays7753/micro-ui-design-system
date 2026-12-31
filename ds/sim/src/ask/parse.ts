/**
 * parse.ts — فهم التسجيل في «اسأل مايكرو» (جولة «اسأل مايكرو» البند 1،
 * أمر المالك 30/12/2026): المحاكاة تفهم بالصيغ المعروفة — لا شبكة ولا
 * ذكاء اصطناعي — فكل فهم هنا صيغ نصية على النص الموحّد (normalizeArabic:
 * حذف التشكيل والهمزات، ة→ه، ى→ي) والناقص يسأل عنه (لا قيمة مخترعة).
 *
 * القواعد (بند الأمر 1):
 * - أ: فعل ورقم بلا صيغة سؤال = تسجيل. «كم دفعت؟» سؤال. «مبيعات 5»
 *   وحدها (اسم نوع بلا فعل) = استيضاح: «هل تقصد تسجيل بيع بـ5.000 د؟».
 * - ب: النوع من الأفعال والأسماء — بعت/مبيعات/بيع/دخل مبيعات = بيع،
 *   دفعت/صرفت/اشتريت/مصروف/مصاريف = مصروف، حصّلت/قبضت من/سدّدلي/
 *   رجّعلي = تحصيل، سدّدت/دفعت دين/رجّعت لـ = سداد. «قبضت من» أو
 *   «دفعت لـ» مع اسم له دين مفتوح → استيضاح: الدين أم عملية جديدة؟
 * - ج: المبلغ: الرقم بعد «بـ» أو قبل «دينار» هو المبلغ، والرقم قبل اسم
 *   الصنف كمية. والكلمات تُفهم: «خمس دنانير»، «نص دينار»،
 *   «دينارين وربع». إن بقي الشك يسأل (البند 1ح).
 * - د: «مبارح» و«أمس» و«يوم الأحد» تملأ التاريخ. لا مستقبل.
 * - هـ: «على الحساب» يسأل دائماً: الحساب البنكي أم دين؟
 * - و: بالدين أو عدة أصناف أو طلب بموعد → النموذج الكامل (يفتحه
 *   التطبيق بما كُتب). سحب أو إيداع شخصي أو تحويل → شاشته ومعه المبلغ.
 * - ز: عمليتان في رسالة: بطاقة بعد بطاقة (queue في RegOp).
 *
 * الناتج صافٍ (لا IO): parseRegistration(text, debts, today) وكل حقل
 * بلا قيمة مخترعة — الناقص null والسؤال يملؤه (البند 1ح)، وهو ما
 * تفحصه الاختبارات الدائمة: النوع والمبلغ والاسم والصندوق والتاريخ.
 */
import type { ExpenseCategory } from '../data/types';
import { normalizeArabic } from './normalize';

/* ── أنواع النية ─────────────────────────────────────────────────────────── */

/** العمليات الأربع + الثلاث الشخصية (البند 1ب/و). */
export type RegKind = 'sale' | 'expense' | 'collect' | 'settle' | 'withdraw' | 'deposit' | 'transfer';

/** نية عملية واحدة: كل حقل بلا قيمة مخترعة — الناقص null والسؤال يملؤه. */
export interface RegOp {
  kind: RegKind;
  /** المبلغ بالفلس، أو null (يُسأل — البند 1ج). */
  amount: number | null;
  /** الكمية (الرقم قبل اسم الصنف — 1ج): 3 في «بعت 3 كيكات بـ15». */
  quantity: number | null;
  /** بند المصروف أو وصف البيع من كلام المستخدم نفسه. */
  note: string;
  /** الطرف (لرنا/من أبو محمد) — null حين لم يُذكر. */
  party: string | null;
  /** الصندوق (cash/account)، أو 'personal' (من مالي الشخصي للمصروف)، أو null. */
  fund: string | null;
  /** ISO — اليوم افتراضياً، و«مبارح»/«أمس»/«يوم …» تملؤه (1د). */
  date: string;
  /** تصنيف المصروف إن دلّ الوصف عليه (1ح) — guessed=true يعرض «تأكّد منه». */
  category: ExpenseCategory | null;
  categoryGuessed: boolean;
  /** «على الحساب» → accountUnknown: يسأل دائماً (1هـ). debt → النموذج الكامل (1و). */
  credit: 'none' | 'accountUnknown' | 'debt';
  /** الفعل المحكي (قبضت من/دفعت لـ) — مع دين مفتوح يستوضح (1ب). */
  colloquial: boolean;
  /** قبضت من/دفعت لـ والاسم له دين مفتوح → يسأل: الدين أم عملية جديدة؟ */
  debtAmbiguous: boolean;
  /** عمليات أخرى تنتظر (1ز): بطاقة بعد بطاقة. */
  queue: RegOp[];
  /** نص الجزء كما قاله المستخدم (لعمليات الثانية: رسالتها في المحادثة). */
  raw?: string;
}

/** استيضاح بلا تسجيل: «مبيعات 5» (1أ) أو «قبضت من فلان» وله دين (1ب). */
export interface RegClarify {
  op: RegOp;
  question: 'bare-type' | 'debt-or-new';
}

export type RegParse =
  | null // ليس تسجيلاً — يذهب للمحرك ك سؤال
  | { clarify: RegClarify }
  | { ops: RegOp[] };

export interface RegDebts {
  /** الأسماء التي لها دين مفتوحاً «لك» (تحصيل). */
  forYou: readonly { party: string; remaining: number }[];
  /** الأسماء التي لها دين مفتوحاً «عليك» (سداد). */
  againstYou: readonly { party: string; remaining: number }[];
}

/* ── الأرقام بالكلمات (1ج) ───────────────────────────────────────────────── */

/** أرقام الكلام بعد التوحيد — بالهجاء الموحّد (بلا همزات ولا ة). */
const NUMBER_WORDS: Readonly<Record<string, number>> = {
  واحد: 1, وحده: 1, اثنين: 2, ثنين: 2, تلات: 3, ثلاث: 3, ثلاثه: 3,
  اربع: 4, خمس: 5, ست: 6, سته: 6, سبع: 7, سبعه: 7, ثمان: 8, ثمانيه: 8,
  تسع: 9, تسعه: 9, عشر: 10, عشره: 10, عشرين: 20, تلاتين: 30, ثلاثين: 30,
  اربعين: 40, خمسين: 50, ميه: 100, مئه: 100, مائه: 100, الف: 1000, الفين: 2000,
};

/** كسور الكلام: نص/نصف 0.5، ربع 0.25، تلات ارباع 0.75. */
const FRACTION_WORDS: Readonly<Record<string, number>> = {
  نص: 0.5, نصف: 0.5, ربع: 0.25, 'تلات ارباع': 0.75,
};

const CURRENCY = '(?:دينارات|دنانير|دينارين|دينار)';

/** موضع مبلغ في النص الموحّد: «بـ5» صريح، أو كلامي، أو رقم عادي. */
interface AmountHit {
  fils: number;
  at: number;
  flavor: 'ba' | 'plain' | 'word';
}

/** الأرقام الشرقية → غربية (يعمل على النص الموحّد). */
function easternDigits(text: string): string {
  const map = '٠١٢٣٤٥٦٧٨٩';
  return text.replace(/[٠-٩]/g, (d) => String(map.indexOf(d)));
}

/** كل مبالغ النص: أرقاماً وكلاماً — الكلمة الواحدة لا تُعد مرتين. */
function amountHits(norm: string): AmountHit[] {
  const hits: AmountHit[] = [];
  const occupied: [number, number][] = [];
  const overlaps = (a: number, b: number) => occupied.some(([s, e]) => a < e && b > s);
  // 1) المبالغ الكلامية أولاً: «خمس دنانير» و«دينارين وربع» و«نص دينار»
  //    و«5 دنانير» (رقم + عملة = كلامي موقعه قبل الصريح «بـ5»).
  const wordRe = new RegExp(
    String.raw`(?:(?<![\d.,])(\d+(?:[.,]\d+)?)\s*(?:` + CURRENCY + String.raw`)|(واحد|وحده|اثنين|ثنين|تلات|ثلاث|ثلاثه|اربع|خمس|ست|سته|سبع|سبعه|ثمان|ثمانيه|تسع|تسعه|عشر|عشره|عشرين|تلاتين|ثلاثين|اربعين|خمسين|ميه|مئه|مائه|الف|الفين)\s*(?:` + CURRENCY + String.raw`)?|(نص|نصف|ربع)\s*(?:` + CURRENCY + String.raw`)|دينارين(?:\s*و\s*(نص|نصف|ربع))?|دينار(?:\s*و\s*(نص|نصف|ربع))?)`,
    'g',
  );
  for (const m of norm.matchAll(wordRe)) {
    const at = m.index ?? 0;
    if (overlaps(at, at + m[0].length)) continue;
    let value: number | null = null;
    if (m[1] !== undefined) value = Number(m[1]);
    else if (m[2] !== undefined) value = NUMBER_WORDS[m[2]] ?? null;
    else if (m[3] !== undefined) value = FRACTION_WORDS[m[3]] ?? null;
    else if (m[0].startsWith('دينارين')) value = 2 + (m[4] ? (FRACTION_WORDS[m[4]] ?? 0) : 0);
    else if (m[0].startsWith('دينار')) value = 1 + (m[5] ? (FRACTION_WORDS[m[5]] ?? 0) : 0);
    if (value !== null && value > 0) {
      hits.push({ fils: Math.round(value * 1000), at, flavor: 'word' });
      occupied.push([at, at + m[0].length]);
    }
  }
  // 2) الأرقام: «بـ5»/«ب 5» صريح المبلغ، والبقية عادية.
  const digitRe = /(?:بـ|ب)\s*(\d+(?:[.,]\d+)?)|(\d+(?:[.,]\d+)?)/g;
  for (const m of norm.matchAll(digitRe)) {
    const at = m.index ?? 0;
    if (overlaps(at, at + m[0].length)) continue;
    const raw = m[1] ?? m[2] ?? '';
    const value = Number(raw.replace(',', '.'));
    if (!Number.isFinite(value) || value <= 0) continue;
    hits.push({ fils: Math.round(value * 1000), at, flavor: m[1] !== undefined ? 'ba' : 'plain' });
    occupied.push([at, at + m[0].length]);
  }
  return hits.sort((a, b) => a.at - b.at);
}

/* ── التواريخ (1د) ───────────────────────────────────────────────────────── */

/** أيام الأسبوع بالهجاء الموحّد (بلا همزات). */
const WEEKDAYS: Readonly<Record<string, number>> = {
  الاحد: 0, الاثنين: 1, الثلاتا: 2, الاربعا: 3, الخميس: 4, الجمعه: 5, السبت: 6,
};

function isoShift(iso: string, days: number): string {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

/** تاريخ الرسالة: اليوم افتراضياً؛ «مبارح/أمس» أمس؛ «يوم …» آخر ماضٍ —
 *  لا مستقبل (1د): المستقبلي يرجع أسبوعاً إلى الماضي. */
function dateOf(norm: string, today: string): { date: string; relative: 'today' | 'yesterday' | 'weekday' } {
  if (/مبارح|امس|البارح|البارحه/.test(norm)) return { date: isoShift(today, -1), relative: 'yesterday' };
  if (/اليوم|هلا|هلق|هسا/.test(norm)) return { date: today, relative: 'today' };
  const wd = /يوم\s+(الاحد|الاثنين|الثلاتا|الاربعا|الخميس|الجمعه|السبت)/.exec(norm);
  if (wd) {
    const target = WEEKDAYS[wd[1]!]!;
    const todayDow = new Date(`${today}T00:00:00Z`).getUTCDay();
    let back = (todayDow - target + 7) % 7;
    if (back === 0) back = 7;
    return { date: isoShift(today, -back), relative: 'weekday' };
  }
  return { date: today, relative: 'today' };
}

/* ── التصنيفات من الوصف (1ح: يُملأ وبجانبه «تأكّد منه») ─────────────────── */

/** كلمات الوصف التي تدل على نوع من EXPENSE_CATEGORIES (texts.ts) —
 *  بالهجاء الموحّد. */
const CATEGORY_HINTS: ReadonlyArray<readonly [RegExp, ExpenseCategory]> = [
  [/كهربا|ميه|ما\b|فاتوره/, 'utilities'],
  [/غاز/, 'gas'],
  [/ايجار|اجار/, 'rent'],
  [/رواتب|راتب|اجور|اجر|معاش/, 'salaries'],
  [/اشتراك|انترنت|نت\b|خدمه الانترنت/, 'subscriptions'],
  [/بنزين|سولار|مازوت|تنقل|توصيل|باص|مسافات|مواصلات/, 'transport'],
  [/اعلان|دعايه|سوشيال|حمله/, 'ads'],
  [/ادوات|عده|مهمات/, 'tools'],
  [/معدات|الات|ماكينه|مكينه/, 'equipment'],
  [/مواد|تغليف|اكياس|اغلفه|علب|كرتون/, 'materials_packaging'],
];

function categoryOf(text: string): { category: ExpenseCategory | null; guessed: boolean } {
  for (const [re, cat] of CATEGORY_HINTS) {
    if (re.test(text)) return { category: cat, guessed: true };
  }
  return { category: null, guessed: false };
}

/* ── الأفعال والأنواع (1أ/1ب) ─────────────────────────────────────────────── */

/** أفعال التسجيل (الهجاء الموحّد): أمر أو ماضٍ — بها يبدأ التسجيل مباشرة. */
const REGISTER_VERB =
  /(سجل|اكتب|دون|ندخل|دخل|بعت|شلت|دفعت|صرفت|اشتريت|حصلت|قبضت|سددت|رجعت|سددلي|رجعلي|اودعت|حولت|سحبت)/;

/** أسماء الأنواع وحدها (بلا فعل): «مبيعات 5» — تستوضح لا تسجل (1أ). */
const BARE_TYPE = /(مبيعات|مصاريف|مصروف|بيع|تحصيل|سداد|سحب|ايداع|تحويل|شرا)/;

/** صيغة سؤال (1أ): علامة استفهام أو كلمة استفهام في البداية.
 *  (لا \b — حدود الكلمات لا تعمل مع العربية في JS.) */
function isQuestionText(text: string): boolean {
  const t = normalizeArabic(text).trim();
  if (/[؟?]/.test(t)) return true;
  return /^(كم|شو|وشو|شوها|وين|مين|هل|كيف|ليش|متى|ايش|قديش|اديش|بكم|شكد|منيح|بدي|فيه|عند)(\s|$)/.test(t);
}

/** كلمات الأموال: كاش/درج/نقد → cash؛ حساب → account — إلا «على الحساب» (1هـ). */
function fundOf(norm: string): string | null {
  if (/علي\s+(?:الحساب|حساب)/.test(norm)) return null; // يسأل دائماً (1هـ).
  if (/من\s+مالي\s+الشخصي|مالي\s+الشخصي/.test(norm)) return 'personal';
  if (/كاش|درج|نقد/.test(norm)) return 'cash';
  if (/حساب/.test(norm)) return 'account';
  return null;
}

/** الطرف من «لـ X» (بيع/سداد/مصروف مدفوع لـ) أو «من X» (تحصيل)، أو
 *  بعد «سدّدلي/رجّعلي» مباشرة — يقف عند أول حد (رقم/صندوق/تاريخ). */
function partyOf(norm: string, kind: RegKind): string | null {
  const STOP = String.raw`\s*(?:من|بـ|ب\s|علي|كاش|درج|نقد|الحساب|في|مبارح|امس|اليوم|دينار|دنانير|\d|$)`;
  const read = (re: RegExp): string | null => {
    const m = re.exec(norm);
    const name = m?.[1]?.trim();
    return name && name.length >= 2 ? name : null;
  };
  if (kind === 'sale' || kind === 'settle' || kind === 'expense') {
    // «لرنا» و«لمعمل النور» — اللام ملتصقة أو لـ.
    return read(new RegExp(String.raw`(?:^|[^\u0600-\u06FF\d])لـ?\s?([\u0600-\u06FF][\u0600-\u06FF\s]*?)` + STOP));
  }
  if (kind === 'collect') {
    // «رجّعلي أبو محمد 5» (الاسم بعد الفعل مباشرة) ثم «من X».
    return (
      read(new RegExp(String.raw`(?:سددلي|رجعلي)\s+([\u0600-\u06FF][\u0600-\u06FF\s]*?)` + STOP)) ??
      read(new RegExp(String.raw`(?:^|[^\u0600-\u06FF])(?:من|لـ?)\s*([\u0600-\u06FF][\u0600-\u06FF\s]*?)` + STOP))
    );
  }
  return null;
}

/** نزع كلمات التسجيل من الوصف — على النص الخام (أرقاماً شرقية فقط)
 *  فيبقى ما قاله المستخدم بهجائه: «سجّل مصروف 3 كهرباء» → «كهرباء». */
function noteOf(text: string): string {
  return easternDigits(text)
    .replace(/[\u064B-\u065F\u0670]/gu, '')
    .replace(/\d+(?:[.,]\d+)?/g, ' ')
    .replace(/دينارات|دنانير|دينارين|دينار|نص|نصف|ربع|واحد|اثنين|ثنين|تلات|ثلاث|ثلاثه|اربع|خمس|ست|سته|سبع|سبعه|ثمان|ثمانيه|تسع|تسعه|عشر|عشره|عشرين|تلاتين|ثلاثين|اربعين|خمسين|ميه|الف/g, ' ')
    .replace(/سجّل لي|سجل لي|سجّل|سجل|اكتب لي|اكتب|دوّن|دون|ندخل|دخل|لي/g, ' ')
    .replace(/بعت|شلت|دفعت|صرفت|اشتريت|حصّلت|حصلت|قبضت|سدّدت|سددت|رجّعت|رجعت|سدّدلي|سددلي|رجّعلي|رجعلي|أودعت|اودعت|حوّلت|حولت|سحبت/g, ' ')
    .replace(/مبيعات|مصاريف|مصروف|بيع|تحصيل|سداد|سحب|إيداع|ايداع|تحويل|شراء/g, ' ')
    .replace(/من الدرج|من الحساب|من النقد|الكاش|الدرج|النقد|كاش|درج|نقد|الحساب|على الحساب|على حساب|بالدين|من الدين|من مالي الشخصي|مالي الشخصي/g, ' ')
    .replace(/مبارح|امس|أمس|البارحة|البارح|اليوم|هلا/g, ' ')
    .replace(/يوم الأحد|يوم الاثنين|يوم الثلاثاء|يوم الأربعاء|يوم الخميس|يوم الجمعة|يوم السبت/g, ' ')
    .replace(/[،,؟?]/g, ' ')
    .replace(/بـ/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** تجزئة رسالة عمليتين (1ز): تُقسم على «و» فقط حين يليها رقمٌ يبدأ
 *  عملية ثانية كاملة — «3 كهرباء و5 غاز» تنقسم؛ «كهرباء ومياه» و
 *  «3 كيكات و5 دنانير» (الواو بلا رقم أو بلا نوع ثانٍ) لا تنقسم.
 *  التقسيم على النص الخام (الأرقام لا تتغير بالتوحيد) فيبقى هجاء كل
 *  جزء كما قاله المستخدم. */
function splitOps(text: string): string[] {
  const parts = easternDigits(text).split(/\s+و(?=\s*\d)/);
  if (parts.length < 2) return [text];
  const second = normalizeArabic(parts[1] ?? '');
  const hasSecondType = BARE_TYPE.test(second) || REGISTER_VERB.test(second) || categoryOf(second).category !== null;
  return hasSecondType ? parts.map((p) => p.replace(/\s+/g, ' ').trim()) : [text];
}

/** نوع العملية من النص الموحّد (1ب) — الترتيب بالخصوصية:
 *  «من الدين» قبل «دفعت» (سداد)، والتحصيل قبل المصروف. */
function kindOf(norm: string): RegKind | null {
  if (/من\s+الدين|من\s+دين\b|دفعت\s+دين/.test(norm)) return 'settle';
  if (/سددت|رجعت ل|سداد/.test(norm)) return 'settle';
  if (/حصلت|قبضت|قبض|سددلي|سدد ل|رجعلي|رجع ل|تحصيل/.test(norm)) return 'collect';
  if (/سحبت|سحب/.test(norm)) return 'withdraw';
  if (/اودعت|ايداع|وديعه/.test(norm)) return 'deposit';
  if (/حولت|تحويل/.test(norm)) return 'transfer';
  if (/بعت|مبيعات|بيع/.test(norm)) return 'sale';
  if (/مصاريف|مصروف|صرفت|اشتريت|شرا|ندخل|دفعت/.test(norm)) return 'expense';
  return null;
}

/** الفعل المحكي (قبضت من/دفعت لـ) — لاستيضاح الدين (1ب). */
function colloquialVerbOf(norm: string, kind: RegKind): boolean {
  if (kind === 'collect') return /قبضت|حصلت/.test(norm);
  if (kind === 'settle' || kind === 'expense') return /دفعت ل|رجعت ل/.test(norm) && !/من\s+الدين/.test(norm);
  return false;
}

/** مطابقة اسم: «أبو محمد» يطابق «أبو محمد (محل النور للهدايا)». */
function nameMatches(debtParty: string, said: string): boolean {
  const bare = (s: string) => normalizeArabic(s).replace(/[()]/g, ' ').replace(/\s+/g, ' ').trim();
  const full = bare(debtParty);
  const saidN = bare(said);
  if (full === saidN || full.startsWith(`${saidN} `)) return true;
  const head = full.split('(')[0]!.trim();
  return head === saidN || head.startsWith(`${saidN} `);
}

/** مطابقة اسم: «أبو محمد» يطابق «أبو محمد (محل النور للهدايا)». */

/* ── المحلّل ─────────────────────────────────────────────────────────────── */

/** فهم جزء واحد: النوع والمبلغ والكمية والطرف والصندوق والتاريخ. */
function parseOne(chunk: string, debts: RegDebts, today: string, inherit?: RegKind): RegOp | null {
  const norm = easternDigits(normalizeArabic(chunk));
  const kind = kindOf(norm) ?? inherit ?? null;
  if (kind === null) return null;
  const { date } = dateOf(norm, today);
  const hits = amountHits(norm);
  // المبلغ (1ج): «بـ5» أو الكلامي (خمس دنانير) أولاً، ثم الرقم الواحد
  // بحسب ما يليه (دينار/تصنيف/حدّ = مبلغ؛ اسم صنف = كمية).
  let amount: number | null = null;
  let quantity: number | null = null;
  const ba = hits.find((h) => h.flavor === 'ba');
  const word = hits.find((h) => h.flavor === 'word');
  const afterDigits = (h: AmountHit): string => {
    const digits = String(Math.round(h.fils / 1000));
    return norm.slice(h.at + digits.length).trim();
  };
  if (ba !== undefined) {
    amount = ba.fils;
    quantity = hits.find((h) => h !== ba && h.flavor === 'plain')?.fils ?? null;
  } else if (word !== undefined) {
    amount = word.fils;
    quantity = hits.find((h) => h !== word && h.flavor === 'plain')?.fils ?? null;
  } else {
    const plains = hits.filter((h) => h.flavor === 'plain');
    for (const p of plains) {
      const after = afterDigits(p);
      const nextWord = /^([\u0600-\u06FF]+)/.exec(after)?.[1] ?? '';
      const isAmountHere =
        nextWord === '' ||
        new RegExp(`^(?:${CURRENCY.slice(3, -1)})$`).test(nextWord) ||
        categoryOf(nextWord).category !== null ||
        /^(من|ل|بـ|علي|كاش|درج|نقد|الحساب|في|مبارح|امس|اليوم)/.test(after);
      if (isAmountHere) {
        if (amount === null) amount = p.fils;
      } else if (quantity === null) {
        quantity = p.fils;
      }
    }
  }
  const party = partyOf(norm, kind);
  const fund = fundOf(norm);
  const cat = kind === 'expense' ? categoryOf(norm) : { category: null, guessed: false };
  const credit: RegOp['credit'] = /علي\s+(?:الحساب|حساب)/.test(norm)
    ? 'accountUnknown'
    : kind !== 'settle' && kind !== 'collect' && /بالدين|علي الدين|من الدين/.test(norm)
      ? 'debt'
      : 'none';
  const colloquial = colloquialVerbOf(norm, kind);
  const debtAmbiguous =
    party !== null && colloquial &&
    ((kind === 'collect' && debts.forYou.some((d) => nameMatches(d.party, party))) ||
      ((kind === 'settle' || kind === 'expense') && debts.againstYou.some((d) => nameMatches(d.party, party))));
  // الوصف: ما تبقى بعد نزع الطرف المذكور (لرنا/من أبو محمد لا يبقيان).
  // النص خام (بهجاء المستخدم) فالنمط يحتمل أشكال الهمزة والتاء المربوطة.
  let note = noteOf(chunk);
  if (party !== null) {
    const loose = normalizeArabic(party).replace(/[ا]/g, '[اأإآ]').replace(/[ه]/g, '[هة]').replace(/\s+/g, '\\s+');
    note = note
      .replace(new RegExp(String.raw`(?:من\s+|ل)?\s*${loose}`), ' ')
      .replace(/(^|\s)ل(\s|$)/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }
  if (kind === 'expense' && note.length < 2) note = 'مصروف';
  if (kind === 'sale' && note.length < 2) note = 'بيع';
  return {
    kind,
    amount,
    quantity,
    note,
    party,
    fund,
    date,
    category: cat.category,
    categoryGuessed: cat.guessed,
    credit,
    colloquial,
    debtAmbiguous,
    queue: [],
    raw: chunk.trim(),
  };
}

/**
 * فهم رسالة كاملة (1أ-ز): null = ليست تسجيلاً (سؤال للمحرك)؛
 * clarify = استيضاح؛ ops = عمليات (واحدة أو اثنتان: الثانية في queue).
 */
export function parseRegistration(text: string, debts: RegDebts, today: string): RegParse {
  const t = text.trim();
  if (t.length < 2) return null;
  if (isQuestionText(t)) return null;
  const norm = easternDigits(normalizeArabic(t));
  const kind = kindOf(norm);
  if (kind === null) return null;
  const hasVerb = REGISTER_VERB.test(norm);
  if (!hasVerb) {
    // «مبيعات 5» — اسم نوع بلا فعل ومعه رقم: استيضاح لا تسجيل (1أ).
    // بلا رقم (مبيعات اليوم) ليس تسجيلاً أصلاً — سؤال للمحرك.
    const op = parseOne(t, debts, today);
    if (op === null) return null;
    if (op.amount === null) return null;
    return { clarify: { op, question: 'bare-type' } };
  }
  if (colloquialVerbOf(norm, kind)) {
    // قبضت من/دفعت لـ مع دين مفتوح → استيضاح الدين (1ب) قبل كل شيء.
    const op = parseOne(t, debts, today);
    if (op?.debtAmbiguous) return { clarify: { op, question: 'debt-or-new' } };
  }
  const chunks = splitOps(t);
  const ops: RegOp[] = [];
  let prevKind: RegKind | null = null;
  for (const c of chunks) {
    const op = parseOne(c, debts, today, prevKind ?? undefined);
    prevKind = op?.kind ?? prevKind;
    if (op === null) continue;
    if (ops.length > 0) ops[ops.length - 1]!.queue.push(op);
    else ops.push(op);
  }
  if (ops.length === 0) return null;
  return { ops };
}
