/**
 * The ask engine (§5.3): normalize the question, match it against the rows
 * for the CURRENT role, and build the answer from the live data. The driver
 * asking about finances gets the out-of-scope limit; س9 is known to every
 * role except the driver (whose ربح is finance scope); anything else is
 * «سؤال غير موجود» with the role's available questions.
 */
import { DRIVER_FINANCE_KEYS, QUESTIONS, availableQuestions } from './answers';

export { availableQuestions };
import { findQuestion84, parts84 } from './questions84';
import type { FollowPeriod } from './q84/shared';
import { stageAnswer } from './stage';
import { matchesKeys, normalizeArabic } from './normalize';
import type { AskResult, SimStateLike } from './types';

export type AskRole = 'owner' | 'driver' | 'supplier' | 'reviewer' | 'guest';

/** The role the ask engine serves (the guest stays the guest, buyer or not). */
export function askRoleOf(state: SimStateLike): AskRole {
  return (state.role ?? 'guest') as AskRole;
}

/** The questions a role may ask (the unknown-question Surface lists them). */
/** بند 4 (أمر المالك 30/12/2026): كلمات الصلة لا تقرب سؤالاً وحدها —
 *  الاستفهام والفترات والضمائر (شو/كم/اليوم/الأسبوع…) تسقط من
 *  الترقية فيسأل مايكرو «هل تقصد؟»، وإنما تقرّب كلمة الموضوع نفسها
 *  (مبيعات/دخل/دين/صناديق/مهام/عندي/متأخر…) — فترة مجهولة أو شرط
 *  مجهول يسأل لا يخمّن. */
const STOP_WORDS: ReadonlySet<string> = new Set([
  'شو', 'كم', 'مين', 'هل', 'كيف', 'ليش', 'متي', 'وين', 'ايش', 'ماهو', 'وشو',
  'اليوم', 'الان', 'امس', 'الامس', 'مبارح', 'بكره', 'غدا', 'الجاي',
  'الاسبوع', 'هالاسبوع', 'الشهر', 'هالشهر', 'السنه', 'العام', 'الفتره', 'الماضي',
  'انا', 'انتي', 'هو', 'هي', 'معي', 'معك', 'مع', 'علي', 'عليك', 'لي', 'لك', 'عند', 'عندك',
  'في', 'من', 'الي', 'عن', 'او', 'كل', 'بس',
]);

/** بند 4: أقرب الأسئلة للكلام (كلمات الموضوع بعد تساقط كلمات الصلة) —
 *  ترتيبها بتراكب الكلمات على سؤال كل صف ومفاتيحه، والأقرب أولاً
 *  والتعادل يبقي ترتيب الأسئلة. فارغة إن لم تشترك كلمة موضوع. */
export function nearestQuestions(role: AskRole, text: string, limit = 3): string[] {
  const tokens = normalizeArabic(text)
    .split(/[^\u0621-\u064A\d_a-zA-Z]+/)
    .filter((t) => t.length >= 2 && !STOP_WORDS.has(t));
  if (tokens.length === 0) return [];
  const scored: { question: string; score: number }[] = [];
  for (const row of availableQuestions(role)) {
    const hay = normalizeArabic(`${row.question} ${row.keys.join(' ')}`);
    const score = tokens.reduce((n, t) => (hay.includes(t) ? n + 1 : n), 0);
    if (score > 0) scored.push({ question: row.question, score });
  }
  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((s) => s.question);
}

/** بند 4/بند 7: أزرار أقرب الأسئلة — الأقرب أولاً (2-3)؛ المكتبة لا
 *  ترسم أقل من زرين، فالأقرب المنفرد يُقرن معه التالية من أسئلة الدور
 *  نفسه (والخالي تماماً يبدأ من أول أسئلة الدور). */
export function nearestOptionsOf(role: AskRole, text: string): string[] {
  const near = nearestQuestions(role, text);
  if (near.length >= 2) return near.slice(0, 3);
  return [
    ...near,
    ...availableQuestions(role)
      .map((q) => q.question)
      .filter((q) => !near.includes(q))
      .slice(0, 2 - near.length),
  ];
}

/** MICRO-R8 (أمر الوكيل الخامس، البند 4): سؤال المتابعة بالفترة وحدها —
 *  «وبالشهر الماضي؟»، «ومبارح؟»، «وهالأسبوع؟» (بواو العطف أو بلاها، وبعلامة
 *  الاستفهام أو بلاها). يعود بالفترة، أو undefined إذا كان السؤال شيئاً آخر. */
const PERIOD_PATTERNS: readonly [FollowPeriod, RegExp][] = [
  ['lastMonth', /^(?:و)?(?:ب)?(?:(?:ال)?شهر(?:ال)?ماضي|قبلشهر|الشهرالليطافي)$/],
  ['thisMonth', /^(?:و)?(?:ب)?(?:ه(?:ذا|ال)شهر|هذاالشهر)$/],
  ['lastWeek', /^(?:و)?(?:ب)?(?:(?:ال)?اسبوع(?:ال)?ماضي|قبل(?:ال)?اسبوع)$/],
  ['thisWeek', /^(?:و)?(?:ب)?(?:ه(?:ذا|ال)(?:ا)?سبوع)$/],
  ['yesterday', /^(?:و)?(?:ب)?(?:مبارح|امبارح|البارحه|البارح)$/],
  ['today', /^(?:و)?(?:ب)?(?:اليوم|النهارده)$/],
];
export function followUpPeriod(text: string): FollowPeriod | undefined {
  const n = normalizeArabic(text).replace(/[؟?\s]/g, '');
  return PERIOD_PATTERNS.find(([, re]) => re.test(n))?.[0];
}

/** خيارات «عن أي شيء؟»: الأسئلة المعروفة لهذه الفترة. */
export const PERIOD_OPTIONS: Readonly<Record<FollowPeriod, readonly string[]>> = {
  thisMonth: ['كم ربحت هالشهر؟', 'كم بعت اليوم؟ ومبارح؟'],
  lastMonth: ['ربحي أحسن من الشهر الماضي؟', 'مبيعات تشرين الأول؟'],
  thisWeek: ['كم بعت هالأسبوع؟', 'شو لازم أدفع هالأسبوع؟'],
  lastWeek: ['كم بعت هالأسبوع؟', 'شو دفعاتي الثابتة كل شهر؟'],
  today: ['كم بعت اليوم؟ ومبارح؟', 'شو عندي اليوم؟'],
  yesterday: ['كم بعت اليوم؟ ومبارح؟', 'شو عندي اليوم؟'],
};

/** The engine. nowMinutes = the device clock (minutes since midnight) for س4. */
/** جواب السؤال كاملاً: المحرك، ثم عقد المشروع الفارغ أو بلا مشروع
 *  (MICRO-R8 القسم 4: لا رقم قبل أول حركة تصنعه — stage.ts).
 *  lastQuestion: السؤال السابق الذي جاء جوابه — لسؤال المتابعة بالفترة (البند 4). */
export function answerQuestion(state: SimStateLike, question: string, nowMinutes: number, lastQuestion?: string): AskResult {
  return stageAnswer(state, question, answerWithEngine(state, question, nowMinutes, lastQuestion));
}

/** سؤال المتابعة على السؤال السابق: جوابه بنفس الشكل على الفترة الجديدة، أو «عن أي شيء؟». */
function followUpAnswer(state: SimStateLike, period: FollowPeriod, lastQuestion: string | undefined): AskResult {
  const m = lastQuestion === undefined ? undefined : findQuestion84(lastQuestion);
  const follow = m?.q.followUp;
  if (m !== undefined && follow !== undefined) {
    const answer84 = follow(state, m.param, period);
    return { status: 'answer', parts: parts84(answer84, state.amountsHidden === true), answer84 };
  }
  return { status: 'plausible', text: 'عن أي شيء؟', options: PERIOD_OPTIONS[period] };
}

function answerWithEngine(state: SimStateLike, question: string, nowMinutes: number, lastQuestion?: string): AskResult {
  const role = askRoleOf(state);

  // The driver asking about finances: خارج صلاحياتك (§5.3) — before anything else.
  if (role === 'driver' && DRIVER_FINANCE_KEYS.some((k) => matchesKeys(question, [k]))) {
    return { status: 'limit', text: 'هذا خارج صلاحياتك في هذا المشروع.' };
  }

  // MICRO-R8 (الأسئلة الـ84): سؤال الدور القديم بنصه التام أولاً (جوابه
  // المحسوب من الحالة نفسها)، ثم جدول الـ84 لمالك المشروع — جوابه
  // (Answer84) من الحالة الحية ويعرضه parts84 إلى أن تصل مكوّنات الأشكال
  // التسعة — ثم القديم بالمفاتيح الواسعة.
  const normalized = normalizeArabic(question);
  const m84 = role === 'owner' ? findQuestion84(question) : undefined;
  const exact = QUESTIONS.find((q) => q.role === role && normalizeArabic(q.question) === normalized);
  if (exact) {
    const parts = exact.build(state, nowMinutes);
    // A row whose whole answer is one polite refusal (س9) IS the limit result.
    if (parts.length === 1 && parts[0]!.kind === 'limit') {
      return { status: 'limit', text: parts[0]!.text };
    }
    return { status: 'answer', parts, ...(m84 === undefined ? {} : { answer84: m84.q.build(state, m84.param) }) };
  }
  if (m84 !== undefined) {
    const answer84 = m84.q.build(state, m84.param);
    return { status: 'answer', parts: parts84(answer84, state.amountsHidden === true), answer84 };
  }

  const row = QUESTIONS.find((q) => q.role === role && matchesKeys(question, q.keys));
  if (row) {
    const parts = row.build(state, nowMinutes);
    if (parts.length === 1 && parts[0]!.kind === 'limit') {
      return { status: 'limit', text: parts[0]!.text };
    }
    return { status: 'answer', parts };
  }

  // س9 (ربح) is known to every other role too — with its limit answer.
  if (role !== 'driver' && matchesKeys(question, ['ربح'])) {
    return { status: 'limit', text: 'لا تتوفر بيانات كافية للإجابة عن هذا السؤال.' };
  }

  // MICRO-R8 (البند 4): «وبالشهر الماضي؟» بعد جواب ربح أو مبيعات — على السؤال
  // السابق، وبلا سؤال سابق (أو سؤال لا فترة له) «عن أي شيء؟» لا بطاقة الإذن.
  const period = followUpPeriod(question);
  if (period !== undefined) return followUpAnswer(state, period, lastQuestion);

  // MICRO-R8: «مبيعات الشهر الماضي؟» — الفترة وحدها ناقصة (شهر تشرين
  // الأول أم آخر 30 يوماً؟): يسأل القطعة الناقصة وحدها، ويغيّر كل خيار
  // الفترة المسؤولة عنها.
  if (normalized.includes('مبيعات') && normalized.includes('الماضي')) {
    return {
      status: 'plausible',
      text: 'تشرين الأول، أم آخر 30 يوماً؟',
      options: ['مبيعات تشرين الأول؟', 'مبيعات آخر 30 يوماً؟'],
    };
  }

  // بند 4: محتمل — «هل تقصد:» بأزرار أقرب الأسئلة (2-3)؛ وغير
  // مفهوم — «لم أفهم سؤالك.» مع أقرب أسئلة الدور المعروفة.
  const near = nearestQuestions(role, question);
  if (near.length > 0) {
    return { status: 'plausible', text: 'هل تقصد:', options: nearestOptionsOf(role, question) };
  }
  return {
    status: 'unknown',
    text: 'لم أفهم سؤالك.',
    available: availableQuestions(role).map((q) => ({ question: q.question })),
  };
}
