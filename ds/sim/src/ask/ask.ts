/**
 * The ask engine (§5.3): normalize the question, match it against the rows
 * for the CURRENT role, and build the answer from the live data. The driver
 * asking about finances gets the out-of-scope limit; س9 is known to every
 * role except the driver (whose ربح is finance scope); anything else is
 * «سؤال غير موجود» with the role's available questions.
 */
import { DRIVER_FINANCE_KEYS, QUESTIONS } from './answers';
import { matchesKeys, normalizeArabic } from './normalize';
import type { AskQuestionRow, AskResult, SimStateLike } from './types';

export type AskRole = 'owner' | 'driver' | 'supplier' | 'reviewer' | 'guest';

/** The role the ask engine serves (the guest stays the guest, buyer or not). */
export function askRoleOf(state: SimStateLike): AskRole {
  return (state.role ?? 'guest') as AskRole;
}

/** The questions a role may ask (the unknown-question Surface lists them). */
export function availableQuestions(role: AskRole): AskQuestionRow[] {
  const own = QUESTIONS.filter((q) => q.role === role);
  // س9 (ربح) is known to every role EXCEPT the driver (finance scope).
  if (role === 'driver' || own.some((q) => q.keys.length === 1 && q.keys[0] === 'ربح')) return own;
  return [...own, QUESTIONS.find((q) => q.role === 'owner' && q.keys.length === 1 && q.keys[0] === 'ربح')!];
}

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

/** The engine. nowMinutes = the device clock (minutes since midnight) for س4. */
export function answerQuestion(state: SimStateLike, question: string, nowMinutes: number): AskResult {
  const role = askRoleOf(state);

  // The driver asking about finances: خارج صلاحياتك (§5.3) — before anything else.
  if (role === 'driver' && DRIVER_FINANCE_KEYS.some((k) => matchesKeys(question, [k]))) {
    return { status: 'limit', text: 'هذا خارج صلاحياتك في هذا المشروع.' };
  }

  // The first row of this role that matches.
  const row = QUESTIONS.find((q) => q.role === role && matchesKeys(question, q.keys));
  if (row) {
    const parts = row.build(state, nowMinutes);
    // A row whose whole answer is one polite refusal (س9) IS the limit result.
    if (parts.length === 1 && parts[0]!.kind === 'limit') {
      return { status: 'limit', text: parts[0]!.text };
    }
    return { status: 'answer', parts };
  }

  // س9 (ربح) is known to every other role too — with its limit answer.
  if (role !== 'driver' && matchesKeys(question, ['ربح'])) {
    return { status: 'limit', text: 'لا أملك بيانات كافية لهذا السؤال.' };
  }

  // بند 4: محتمل — «هل تقصد:» بأزرار أقرب الأسئلة (2-3)؛ وغير
  // مفهوم — «لم أفهم سؤالك.» مع أقرب أسئلة الدور المعروفة.
  const near = nearestQuestions(role, question);
  if (near.length > 0) {
    // الأزرار زنان فأكثر (المكتبة لا ترسم أقل من زرين): الأقرب أولاً،
    // فإن انفرد قُرّبت معه التالية من أسئلة الدور نفسه.
    const options =
      near.length >= 2
        ? near.slice(0, 3)
        : [
            ...near,
            ...availableQuestions(role)
              .map((q) => q.question)
              .filter((q) => !near.includes(q))
              .slice(0, 2 - near.length),
          ];
    return { status: 'plausible', text: 'هل تقصد:', options };
  }
  return {
    status: 'unknown',
    text: 'لم أفهم سؤالك.',
    available: availableQuestions(role).map((q) => ({ question: q.question })),
  };
}
