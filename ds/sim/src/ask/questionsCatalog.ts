/**
 * MICRO-R8 (البند 3 — بداية «اسأل» وكل الأسئلة): فهرس الأسئلة الـ84 في
 * 11 موضوعاً، وأسئلة البداية الثلاثة من حال المشروع اليوم مع سبب أولها،
 * والبحث أثناء الكتابة (من حرفين، بلا فرق بين أ إ ا ولا ة ه ولا ى ي)،
 * وأسئلة [اسم]/[منتج] التي تفتح قائمة أولاً ثم تُرسل كاملة.
 * أسئلة السائق تبقى كما هي (availableQuestions القديمة).
 */
import { PRODUCTS, SIM_TODAY } from '../data';
import { normalizeArabic } from './normalize';
import { QUESTIONS_84 } from './questions84';
import type { Question84 } from './q84/shared';
import { daysSince, duePayments, openFor, statusOf, viewOf } from './q84/shared';
import type { SimStateLike } from './types';

export interface Topic84 {
  topic: string;
  from: number;
  to: number;
  icon: string;
  /** رقم السؤال المكتوب تحت الموضوع كمثال — undefined: أول سؤال فيه. */
  example?: number;
}

/** الموضوعات الأحد عشر بالترتيب — أرقام أسئلتها من QUESTIONS.md. */
export const TOPICS_84: readonly Topic84[] = [
  { topic: 'الفلوس الموجودة', from: 1, to: 10, icon: 'FundWalletIcon' },
  { topic: 'الربح', from: 11, to: 20, icon: 'InsightsIcon', example: 13 },
  { topic: 'المبيعات', from: 21, to: 28, icon: 'OpSaleIcon' },
  { topic: 'المصاريف', from: 29, to: 37, icon: 'OpExpenseIcon' },
  { topic: 'لي عند الناس', from: 38, to: 44, icon: 'ArrowDownLeftIcon' },
  { topic: 'عليّ', from: 45, to: 51, icon: 'ArrowUpRightIcon' },
  { topic: 'الطلبات', from: 52, to: 60, icon: 'NavOrdersIcon' },
  { topic: 'المنتجات والأسعار', from: 61, to: 69, icon: 'OrderIcon' },
  { topic: 'الزبائن والموردون', from: 70, to: 74, icon: 'UserSwitchIcon' },
  { topic: 'فلوسي والمشروع', from: 75, to: 79, icon: 'FundCashIcon' },
  { topic: 'صورة كاملة', from: 80, to: 84, icon: 'ChartIcon' },
];

export const topicOf = (n: number): Topic84 | undefined =>
  TOPICS_84.find((t) => n >= t.from && n <= t.to);
export const questionsOfTopic = (t: Topic84): Question84[] =>
  QUESTIONS_84.filter((q) => q.n >= t.from && q.n <= t.to);
/** السؤال المكتوب تحت الموضوع كمثال (Q13): المحدد له، وإلا أول سؤال فيه. */
export const exampleOf = (t: Topic84): Question84 =>
  QUESTIONS_84.find((q) => q.n === t.example) ?? questionsOfTopic(t)[0]!;

/** نص السؤال كما يُعرض في القائمة — بلا [اسم] وبلا القوس الشارح. */
export function displayTextOf(q: Question84): string {
  return q.question.replace(/\s\(أو[^)]*\)/, '').replace(/\s*\[[^\]]*\]/, '').trim();
}

/** الأسئلة التي فيها [اسم] أو [منتج] أو نوع مصروف — تفتح قائمة أولاً. */
export const PICK_QUESTIONS: ReadonlySet<number> = new Set([33, 42, 56, 64, 66, 67]);

/** اسم كما كُتب، ومعه مبلغ الدين المفتوح وعمره إن كان صاحبه مديناً لك. */
export interface NameRow {
  name: string;
  amount: number | null;
  since: string | null;
}

/** الأسماء من الديون والطلبات كما كُتبت — بلا تكرار: المدينون لك الأقدم
 *  أولاً بمبلغ كل واحد وعمره، ثم زبائن الطلبات المفتوحة بلا مبلغ. */
export function namesOf(s: SimStateLike): NameRow[] {
  const v = viewOf(s);
  const out: NameRow[] = [];
  const has = (name: string): boolean => out.some((r) => r.name === name);
  for (const d of [...openFor(v)].sort((a, b) => a.since.localeCompare(b.since))) {
    if (d.party !== '' && !has(d.party)) out.push({ name: d.party, amount: d.remaining, since: d.since });
  }
  for (const o of v.orders) {
    if (o.status === 'cancelled' || o.status === 'completed' || o.customer === '' || has(o.customer)) continue;
    out.push({ name: o.customer, amount: null, since: null });
  }
  return out;
}
export const productNames = (): string[] => PRODUCTS.filter((p) => !p.archived).map((p) => p.name);

/** كلمة النوع كما تُكتب في السؤال 33: «كم دفعت على المواد؟». */
export const CATEGORY_WORDS: Readonly<Record<string, string>> = {
  materials_packaging: 'المواد', utilities: 'الكهرباء', gas: 'الغاز', rent: 'الإيجار', salaries: 'الرواتب',
  subscriptions: 'الاشتراكات', transport: 'التنقل', ads: 'الإعلانات', tools: 'الأدوات', equipment: 'المعدات', other: 'أخرى',
};

/** السؤال كاملاً بعد اختيار الاسم/المنتج/النوع. */
export function fullQuestion(q: Question84, pick: string): string {
  switch (q.n) {
    case 33: return `كم دفعت على ${pick}؟`;
    case 42: return `كم ضل على ${pick}؟`;
    case 56: return `وين صار طلب ${pick}؟`;
    case 64: return `كم بربح بالحبة من ${pick}؟`;
    case 66: return `شو أغلى مكوّن في ${pick}؟`;
    case 67: return `لو غلي مكوّن في ${pick}، كم بصير ربحي؟`;
    default: return displayTextOf(q);
  }
}

export interface CatalogHit {
  q: Question84;
  topic: Topic84;
}

/** البحث: السؤال بلا [اسم]، من حرفين، بلا فرق بين أ إ ا ولا ة ه ولا ى ي. */
export function searchQuestions(text: string, limit = 3): CatalogHit[] {
  const needle = normalizeArabic(text.trim());
  if (needle.length < 2) return [];
  const out: CatalogHit[] = [];
  for (const q of QUESTIONS_84) {
    const topic = topicOf(q.n);
    if (topic !== undefined && normalizeArabic(displayTextOf(q)).includes(needle)) {
      out.push({ q, topic });
      if (out.length >= limit) break;
    }
  }
  return out;
}

export interface StartQuestion {
  text: string;
  line?: string;
  topic: Topic84;
}

/** أسئلة البداية الثلاثة: الأول من حال المشروع اليوم ومعه سببه (دفعة فات
 *  موعدها، ثم طلب متأخر، ثم دين عمره 14 يوماً أو أكثر — ولا شيء منها: بلا
 *  سبب)، والثاني والثالث من موضوعين مختلفين. */
export function startQuestions84(s: SimStateLike, asked: ReadonlySet<string>): StartQuestion[] {
  const v = viewOf(s);
  const latePayments = duePayments(s, v).filter((o) => o.dueOn < SIM_TODAY).length;
  const overdueOrders = v.orders.filter((o) => statusOf(o) === 'overdue').length;
  const oldDebts = openFor(v).filter((d) => d.overdue || daysSince(d.since) >= 14).length;
  const byNumber = (n: number): Question84 | undefined => QUESTIONS_84.find((q) => q.n === n);
  const first: { n: number; line?: string } =
    latePayments > 0 ? { n: 81, line: 'دفعة فات موعدها' }
      : overdueOrders > 0 ? { n: 54, line: 'طلب متأخر' }
        : oldDebts > 0 ? { n: 41, line: 'دين عمره 14 يوماً أو أكثر' }
          : { n: 80 };
  const out: StartQuestion[] = [];
  const push = (q: Question84 | undefined, line?: string) => {
    const topic = q === undefined ? undefined : topicOf(q.n);
    if (q === undefined || topic === undefined || asked.has(displayTextOf(q)) || out.some((o) => o.topic.topic === topic.topic)) return;
    out.push({ text: displayTextOf(q), ...(line === undefined ? {} : { line }), topic });
  };
  push(byNumber(first.n), first.line);
  // الثاني والثالث من موضوعين مختلفين — الأكثر استخداماً أولاً
  for (const n of [11, 1, 80, 52, 38, 21, 29, 45, 61, 70, 75]) push(byNumber(n));
  return out.slice(0, 3);
}

/** سؤال الاكتشاف: واحد لم يسأله المستخدم من قبل، يتغير كل يوم. سأل كل شيء: undefined. */
export function discoveryQuestion(asked: ReadonlySet<string>, today = SIM_TODAY): Question84 | undefined {
  const rest = QUESTIONS_84.filter((q) => !asked.has(displayTextOf(q)));
  if (rest.length === 0) return undefined;
  const day = Number(today.slice(8, 10)) + Number(today.slice(5, 7)) * 31;
  return rest[(day * 7) % rest.length];
}
