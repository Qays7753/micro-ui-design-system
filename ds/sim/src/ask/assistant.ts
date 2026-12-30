/**
 * MICRO-R8 (البند 4) — حين لا يفهم مايكرو: المساعد الذكي.
 *
 * لا شبكة في المحاكاة: لا يُرسل شيء، ولا يُسجَّل ما أُرسل (المحادثات
 * تبقى كما هي). ما هنا: تصنيف السؤال بعد «أرسل السؤال» بأمثلة ثابتة —
 * واحد من الـ84 فيُحسب جوابه من بيانات المشروع نفسها (فلا يُعرض رقم من
 * المساعد رقماً كبيراً أبداً)، أو سؤال عام فنصيحة عامة بإطار، أو عن
 * المشروع فلا نعرف جوابه بعد، أو غير مفهوم — وحالات الإرسال الثلاث
 * (بلا إنترنت، وحد اليوم، وفشل الإرسال) من مفاتيح المحاكاة نفسها.
 * الإذن نفسه في الحالة (settingsEdits.assistant): مرة واحدة للحساب،
 * و«الخصوصية» توقفه فوراً.
 */
import { PRODUCTS } from '../data';
import { todayISO } from '../state/clock';
import { nearestQuestions, type AskRole } from './ask';
import { startQuestionsFor } from './answers';
import { normalizeArabic } from './normalize';
import { TOPICS_84, questionsOfTopic } from './questionsCatalog';
import { QUESTIONS_84 } from './questions84';
import { monthLabel, MONTH_START, viewOf } from './q84/shared';
import type { SimStateLike } from './types';

/** إذن الحساب: موافق (granted)، أو رفض سابقاً فلا يُسأل ثانية (refused)، أو أوقف من «الخصوصية» (stopped). ولا شيء منه: بطاقة الإذن. */
export type AssistantConsent = 'granted' | 'refused' | 'stopped';

export type AssistantReply =
  /** C07: فهمه — السؤال واحد من الـ84، والجواب من بياناتك. */
  | { kind: 'answer84'; n: number }
  /** C08: سؤال عام — نصيحة عامة بإطار، بلا شعار ولا رقم كبير. */
  | { kind: 'advice'; text: string }
  /** C09: عن المشروع، ولا نعرف جوابه بعد — أقرب سؤالين. */
  | { kind: 'project'; nearest: string[] }
  /** C10: المساعد الذكي لم يفهم أيضاً — بكلمات أخرى أو من هنا. */
  | { kind: 'unclear'; nearest: string[] }
  /** C11: فشل الإرسال — الإذن باقٍ. */
  | { kind: 'failed' }
  /** C14: انتهى حد اليوم. */
  | { kind: 'limit' }
  /** C15: بلا إنترنت. */
  | { kind: 'offline' };

/* ── كلمات السؤال ── */

/** أدوات وسؤال لا تفرّق بين سؤال وآخر. */
const STOP = new Set([
  'في', 'على', 'عن', 'من', 'الي', 'الى', 'مع', 'هذا', 'هذه', 'او', 'و', 'هل', 'شو', 'كم', 'مين', 'وين', 'ليش', 'ايش', 'كيف',
  'لي', 'لا', 'ما', 'اوكي', 'عشان', 'هاد', 'هاي', 'يلي',
]);

/** كلمات النص المهمة: «هال» تصير «ال»، وحرف الجر (ب، ل، وال) يُحذف من أول الكلمة.
 *  كل كلمة مجموعة صيغها (الأصل وما بعد حذف حرف الجر) فلا تُحسب مرتين. */
function parseWords(text: string): string[][] {
  const out: string[][] = [];
  for (const raw of normalizeArabic(text).replace(/(^|[^\u0621-\u064A])هال/g, '$1ال').split(/[^\u0621-\u064A]+/)) {
    if (raw.length < 2 || STOP.has(raw)) continue;
    const stripped = raw.replace(/^(?:وال|ب|ل)/, '');
    out.push(stripped.length >= 3 && !STOP.has(stripped) ? [raw, stripped] : [raw]);
  }
  return out;
}

/** كل صيغ كلمات النص. */
const wordsOf = (text: string): string[] => parseWords(text).flat();

/** كلمتان تتشابهان: نفس الكلمة، أو إحداهما بادئة للأخرى (4 أحرف فأكثر: ربح/ربحت، فلوس/فلوسي). */
const alike = (a: string, b: string): boolean =>
  a === b || (a.length >= 4 && b.startsWith(a)) || (b.length >= 4 && a.startsWith(b));

/** كلمة من السؤال والنص فيه إحدى صيغها. */
const wordIn = (questionWord: string[], text: string[][]): boolean => text.some((forms) => forms.some((f) => questionWord.some((q) => alike(q, f))));

/** كلمة واحدة تدل على سؤال من الـ84 حين لا يشترك السؤال في كلمتين. */
const KEYWORD_84: Readonly<Record<string, number>> = {
  ارباح: 11, ارباحي: 11, ربح: 11, ربحي: 11, ربحت: 11, الخساره: 16, خسرت: 16,
  بعت: 21, مبيعات: 21, مبيعاتي: 21, مبيعا: 21, زبائن: 70, زبون: 70, موردي: 70,
  مصاريف: 29, صرفت: 29, دفعت: 29, مشتريات: 19,
  صندوق: 8, صندوقي: 10, مطابقه: 8, طابقت: 8,
  سلف: 45, ديوني: 38, تحصيل: 43,
  طلبات: 52, تسليم: 55, مخزون: 62, تكلفه: 61, اسعاري: 61,
};

/** كلمة تدل على أن السؤال عن المشروع. */
const PROJECT_WORDS = new Set([
  'مشروع', 'مشروعي', 'حسابي', 'صندوق', 'صناديق', 'صناديقي', 'فلوس', 'مصاري', 'فلوسي', 'دين', 'ديون', 'طلب', 'طلبات', 'زبون',
  'زبائن', 'مورد', 'موردين', 'مبيعات', 'مبيع', 'شراء', 'مصاريف', 'مصروف', 'صرفت', 'ربح', 'ارباح', 'ربحي', 'سعر', 'اسعار',
  'اسعاري', 'تسعير', 'تكلفه', 'توصيل', 'توصيلات', 'تصوير', 'مخزون', 'بضاعه', 'فاتوره', 'فواتير', 'سحب', 'سلف', 'كاش', 'حساب',
  'الشغل',
]);

/** سؤال من الـ84 يشترك مع النص في كلمتين، أو كلمة واحدة دالة. */
function question84In(text: string): number | undefined {
  const textWords = parseWords(text);
  const words = textWords.flat();
  let best: { n: number; score: number; length: number } | undefined;
  for (const q of QUESTIONS_84) {
    const parsed = parseWords(q.question);
    const shared = parsed.filter((forms) => wordIn(forms, textWords));
    const length = shared.reduce((t, forms) => t + forms[0]!.length, 0);
    if (best === undefined || shared.length > best.score || (shared.length === best.score && length > best.length)) {
      best = { n: q.n, score: shared.length, length };
    }
  }
  if (best !== undefined && best.score >= 2) return best.n;
  return words.map((w) => KEYWORD_84[w]).find((n) => n !== undefined);
}

/** النصيحة الثابتة بحسب موضوع السؤال العام — أمثلة في المحاكاة وحدها. */
export function adviceFor(text: string): string {
  const n = normalizeArabic(text);
  if (/طقس|مطر|برد|صيف|شتا/.test(n)) {
    return 'تحقق من توقع الطقس قبل أن تثبت مواعيد التوصيل، وأخّرها في يوم ممطر.';
  }
  if (/تصوير|صوره|صور|النبار|البار|خلفيه/.test(n)) {
    return 'صوّر المنتج قرب ضوء النهار على خلفية فاتحة، ومن زاويتين على الأقل.';
  }
  if (/اعلان|اعلانات|تسويق|جذب|سوشال|انستغرام/.test(n)) {
    return 'ابدأ بإعلان صغير لجمهور قريب منك، واحسب كم سأل عنه قبل أن تزيد الإنفاق.';
  }
  if (/سعر|اسعار|تسعير|هامش/.test(n)) {
    return 'احسب سعر البيع من التكلفة زائد هامش ثابت، ولا تنزل عن التكلفة إلا بقرار واعٍ.';
  }
  return 'اكتب كل مصروف يوم حدوثه، وراجع مبيعاتك ومصاريفك آخر كل أسبوع؛ الصورة المنتظمة أنفع من كبيرة متأخرة.';
}

/** أقرب سؤالين من أسئلة الدور — كما في محرك «اسأل» نفسه، وما نقص من أسئلة البداية. */
export function nearestTwo(s: SimStateLike, role: AskRole, text: string): string[] {
  const near = nearestQuestions(role, text, 2);
  const fill = startQuestionsFor(s, role).filter((q) => !near.includes(q));
  return [...near, ...fill].slice(0, 2);
}

/** بعد الإرسال: المساعد الذكي يصنّف السؤال أولاً — أمثلة ثابتة. */
export function classifyQuestion(text: string, s: SimStateLike, role: AskRole = 'owner'): AssistantReply {
  const n = normalizeArabic(text);
  const nearest = nearestTwo(s, role, text);
  const words = wordsOf(text);
  if (n.replace(/[^\u0621-\u064A]/gu, '').length < 2 || (words.length === 0 && nearest.length === 0)) {
    return { kind: 'unclear', nearest };
  }
  const n84 = question84In(text);
  if (n84 !== undefined) return { kind: 'answer84', n: n84 };
  const v = viewOf(s);
  const names = [...v.debts.map((d) => d.party), ...v.orders.map((o) => o.customer), ...PRODUCTS.map((p) => p.name)]
    .filter((x) => x !== '')
    .map((x: string) => normalizeArabic(x));
  if (words.some((w) => PROJECT_WORDS.has(w)) || names.some((x) => n.includes(x))) {
    return { kind: 'project', nearest };
  }
  return { kind: 'advice', text: adviceFor(text) };
}

/* ── حالة الإرسال ── */

/** ما يستغرقه «يُرسل الآن» قبل أن يصنف المساعد السؤال — حركة التفكير الموجودة. */
export const ASSISTANT_SEND_MS = 900;

/** أسئلة المساعد الذكي لليوم — أسئلة مشروعك بلا حد. */
export const ASSISTANT_DAILY_LIMIT = 20;

export interface AssistantEnv {
  /** مفتاح «بلا اتصال» في المحاكاة. */
  offline: boolean;
  /** مفتاح «فشل إرسال المساعد» في المحاكاة. */
  fail: boolean;
  /** ما أُرسل اليوم. */
  sentToday: number;
}

export function sendOutcome(env: AssistantEnv): 'offline' | 'limit' | 'failed' | 'ok' {
  if (env.offline) return 'offline';
  if (env.sentToday >= ASSISTANT_DAILY_LIMIT) return 'limit';
  if (env.fail) return 'failed';
  return 'ok';
}

/** جواب المساعد كاملاً: حالة الإرسال ثم التصنيف (أو حالة الإرسال وحدها). */
export function assistantReply(text: string, s: SimStateLike, env: AssistantEnv, role: AskRole = 'owner'): AssistantReply {
  const outcome = sendOutcome(env);
  if (outcome === 'offline') return { kind: 'offline' };
  if (outcome === 'limit') return { kind: 'limit' };
  if (outcome === 'failed') return { kind: 'failed' };
  return classifyQuestion(text, s, role);
}

/* ── ما يقوله مايكرو عن السؤال الذي فهمه (C07) ── */

/** «ربح مشروعك»، «مبيعاتك»… — موضوع السؤال الـ84 كعبارة. */
const TOPIC_PHRASE: Readonly<Record<string, string>> = {
  'الفلوس الموجودة': 'الفلوس الموجودة عندك',
  'الربح': 'ربح مشروعك',
  'المبيعات': 'مبيعاتك',
  'المصاريف': 'مصاريفك',
  'لي عند الناس': 'من عليه لك فلوس',
  'عليّ': 'ما عليك من فلوس',
  'الطلبات': 'طلباتك',
  'المنتجات والأسعار': 'منتجاتك وأسعارها',
  'الزبائن والموردون': 'زبائنك ومورديك',
  'فلوسي والمشروع': 'ما سحبته لنفسك من فلوس المشروع',
  'صورة كاملة': 'وضعك المالي',
};

/** الفترة من نص السؤال: للمصدر «تشرين الثاني حتى اليوم»، وللجملة «هذا الشهر». */
export function periodOf(question: string): { label: string; phrase: string } {
  const n = normalizeArabic(question);
  if (n.includes('السنه') || n.includes('من يوم')) return { label: 'منذ أول حركة', phrase: '' };
  if (n.includes('شهر')) return { label: `${monthLabel(MONTH_START)} حتى اليوم`, phrase: 'هذا الشهر' };
  if (n.includes('اسبوع')) return { label: 'هذا الأسبوع', phrase: 'هذا الأسبوع' };
  if (n.includes('اليوم') || n.includes('يوم')) return { label: 'اليوم', phrase: 'اليوم' };
  return { label: 'حتى اليوم', phrase: '' };
}

/** أول جملة تقول ما فهمه: «تسأل عن ربح مشروعك هذا الشهر.»، ومصدر الرقم: «من بياناتك، تشرين الثاني حتى اليوم». */
export function understoodOf(n: number): { sentence: string; source: string } | undefined {
  const topic = TOPICS_84.find((t) => questionsOfTopic(t).some((q) => q.n === n));
  const q = QUESTIONS_84.find((x) => x.n === n);
  if (topic === undefined || q === undefined) return undefined;
  const period = periodOf(q.question);
  const subject = TOPIC_PHRASE[topic.topic] ?? topic.topic;
  return {
    sentence: `تسأل عن ${subject}${period.phrase === '' ? '' : ` ${period.phrase}`}.`,
    source: `من بياناتك، ${period.label}`,
  };
}

/* ── كلمات الحالات ── */

export const ASSISTANT_TEXTS = {
  consentSentence: 'لم أفهم سؤالك. يقدر المساعد الذكي أن يساعد، وهو خدمة خارج مايكرو.',
  refused: 'حسناً، لم أرسل شيئاً. أقدر أن أجيبك عن هذه:',
  stopped: 'لم أفهم سؤالك، والمساعد الذكي متوقف.',
  turnOn: 'شغّل المساعد الذكي',
  project: 'هذا عن مشروعك، ولا أعرف جوابه بعد. أقرب ما أعرفه:',
  unclear: 'لم أفهم سؤالك. اكتبه بكلمات أخرى، أو اختر من هنا:',
  failed: 'لم يكتمل الجواب.',
  retry: 'أعد المحاولة',
  limit: 'انتهت أسئلة المساعد الذكي لليوم، وتعود غداً. أسئلة مشروعك بلا حد.',
  offline: 'لم أفهم سؤالك، والمساعد الذكي يحتاج إلى الإنترنت. أسئلة مشروعك تعمل الآن.',
} as const;

/* ── عدّاد اليوم في الجلسة (لا يُحفظ: لا سجل لما أُرسل) ── */
let sent = { day: todayISO(), count: 0 };

export function sentToday(): number {
  return sent.day === todayISO() ? sent.count : 0;
}
export function countSent(): void {
  sent = { day: todayISO(), count: sentToday() + 1 };
}
export function resetAssistantDay(): void {
  sent = { day: todayISO(), count: 0 };
}

