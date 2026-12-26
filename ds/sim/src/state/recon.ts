/**
 * recon.ts — منطق المطابقة النقي (P-50 … P-53، القسم 7 من الكونسبت و§7.1
 * و§7.3 من المواصفة و§13.10-أ/ج). لا ربط بالواجهة ولا بالـreducer: دوال
 * نقية تُختبر بأرقام القسم 14، والربط في reducer.ts بأسطر قليلة.
 *
 * القواعد الملزمة:
 * - المسجَّل لكل صندوق = مجموع آثار الحركات عليه (BOX[k]).
 * - Δk = الموجود − المسجَّل.
 * - فرقان متعاكسان: اقتراح Q14 بقيمة min(|Δ1|, |Δ2|) من الصندوق السالب
 *   إلى الموجب، وبعد التأكيد يُعاد حساب الفروق.
 * - كل إجابة تسجّل قيدها بتاريخ المطابقة على الصندوق صاحب الفرق.
 * - «إنهاء»: Q19 لكل صندوق بفرقه المتبقي (BOX[k] += diff، UNEXP += diff)
 *   — لا يدخل الربح أبدًا (الثابت I5).
 * - الرصيد الافتتاحي غير المعروف (§7.3): أول مطابقة تحسب
 *   computed_opening = الموجود − مجموع آثار القيود منذ البداية؛ إن كان
 *   ≥ 0 فـQ1 بهذه القيمة بتاريخ إنشاء الصندوق بلا أسئلة ولا Q19، وإلا
 *   فـQ1 بقيمة صفر ثم الفرق السالب بأسئلة «أقل» ثم Q19.
 *
 * الوحدة: فلس صحيح، والمبالغ موجبة والاتجاه في `type`.
 */
import type { FundId, Movement } from '../data/types';
import { movementEffectOnFund } from '../data';

/** ما أدخله المستخدم لصندوق في الخطوة 1 (P-50). */
export interface ReconCounting {
  fund: FundId;
  /** null = «مطابق» (الموجود = المسجَّل) — لا يتاح للصندوق غير المعروف. */
  counted: number | null;
}

/** فرق صندوق واحد بعد إدخال الموجود. */
export interface FundDiff {
  fund: FundId;
  /** المسجَّل (فلس). */
  recorded: number;
  /** الموجود (فلس) — null إن اختار «مطابق». */
  counted: number | null;
  /** Δ = الموجود − المسجَّل (فلس؛ «مطابق» → 0). */
  diff: number;
}

/** الموجودات الفعلية لحركات الصندوق منذ البداية (لحساب الافتتاحي §7.3). */
function fundEffects(movements: readonly Movement[], fund: FundId): number {
  return movements.reduce((sum, m) => sum + movementEffectOnFund(m, fund), 0);
}

/** المسجَّل لكل صندوق من الحركات المحفوظة (المسودة لا تُحسب أبدًا). */
export function recordedBalance(movements: readonly Movement[], fund: FundId): number {
  return fundEffects(movements, fund);
}

/**
 * الخطوة 1 (P-50): فروق الصناديق كلها من إدخالات المستخدم.
 * ترتيب الصناديق كما ورد (النقد أولًا مسؤولية المستدعي).
 */
export function computeDiffs(
  movements: readonly Movement[],
  countings: readonly ReconCounting[],
): FundDiff[] {
  return countings.map((c) => {
    const recorded = fundEffects(movements, c.fund);
    const counted = c.counted ?? recorded;
    return { fund: c.fund, recorded, counted: c.counted, diff: counted - recorded };
  });
}

/** اقتراح التحويل (P-51): فرقان متعاكسان → min(|Δ1|, |Δ2|) من السالب إلى الموجب. */
export function transferProposal(diffs: readonly FundDiff[]): { amount: number; from: FundId; to: FundId } | null {
  const nonZero = diffs.filter((d) => d.diff !== 0);
  const negative = nonZero.find((d) => d.diff < 0);
  const positive = nonZero.find((d) => d.diff > 0);
  if (!negative || !positive) return null;
  return { amount: Math.min(Math.abs(negative.diff), positive.diff), from: negative.fund, to: positive.fund };
}

/**
 * مجموعة أسئلة الفرق لصندوق بفرقه (P-52): Δ < 0 → أسئلة «أقل»، Δ > 0 →
 * أسئلة «أكثر». سؤال «هل سددت التزاماً؟» يظهر فقط إن وُجدت خطوط «عليك»
 * مفتوحة (النص §7.1-3)؛ «هل حصّلت مبلغاً من أحد؟» دائمًا (فيه خيار
 * المستحق السابق).
 */
export type ReconQuestionKind =
  | 'expense' // r.less.expense → P-64 بوضع المطابقة
  | 'withdraw' // r.less.withdraw → P-65 «سحب» + «سحب شخصي»
  | 'pay' // r.less.pay → P-63 «سداد»
  | 'lend' // r.less.lend → P-65 «سحب» + «سلفة لشخص»
  | 'collect' // r.more.collect → P-63 «تحصيل»
  | 'sale' // r.more.sale → بيع مباشر (نموذج مؤقت حتى يصل P-60)
  | 'deposit' // r.more.deposit → P-65 «إيداع» + «من مالي الشخصي»
  | 'borrow'; // r.more.borrow → P-65 «إيداع» + «مبلغ مستدان من شخص»

export function questionsFor(diff: number, hasOpenPayables: boolean): readonly ReconQuestionKind[] {
  if (diff < 0) {
    return hasOpenPayables
      ? (['expense', 'withdraw', 'pay', 'lend'] as const)
      : (['expense', 'withdraw', 'lend'] as const);
  }
  return ['collect', 'sale', 'deposit', 'borrow'] as const;
}

/**
 * Q19 — تسوية المطابقة لكل صندوق بفرقه المتبقي: حركة واحدة على الصندوق
 * باتجاه الفرق، op 'reconcile' وعلم unexplained ليقرأها لوحة المؤشرات
 * (1.8: الفرق غير المفسَّر يُعرض بجانب الربح ولا يدخله). موجب → داخل،
 * سالب → خارج. الفرق صفر → لا حركة.
 */
export function unexplainedMovement(
  fund: FundId,
  diff: number,
  date: string,
  time: string,
): Omit<Movement, 'id'> | null {
  if (diff === 0) return null;
  return {
    op: 'reconcile',
    date,
    time,
    type: diff > 0 ? 'in' : 'out',
    fund,
    amount: Math.abs(diff),
    party: null,
    note: diff > 0 ? 'زيادة لم نعرف سببها' : 'نقص لم نعرف سببه',
    saved: true,
    unexplained: true,
  };
}

/**
 * §7.3 — أول مطابقة لصندوق رصيده الافتتاحي غير معروف:
 * computed_opening = الموجود − مجموع آثار القيود منذ البداية.
 * - ≥ 0 → Q1 بهذه القيمة بتاريخ إنشاء الصندوق (أقدم حركة تمسّه، وإلا
 *   أقدم حركة على الإطلاق)، بلا أسئلة ولا Q19.
 * - < 0 → Q1 بقيمة صفر، والفرق السالب المتبقي يُعامل بأسئلة «أقل» ثم
 *   Q19 (مسؤولية المستدعي: يعيد تمرير الفرق في مسار P-52).
 */
export interface UnknownOpeningResult {
  /** حركة Q1 الجاهزة للإلحاق (بلا id)، أو null إذا ما من افتتاحي. */
  opening: Omit<Movement, 'id'> | null;
  /** الفرق السالب المتبقي لأسئلة «أقل» (0 إذا الافتتاحي ≥ 0). */
  remainingNegative: number;
}

export function unknownOpening(
  movements: readonly Movement[],
  fund: FundId,
  counted: number,
  date: string,
  time: string,
): UnknownOpeningResult {
  const effects = fundEffects(movements, fund);
  const computed = counted - effects;
  // تاريخ إنشاء الصندوق: أقدم حركة تمسه؛ فإن لم توجد فأقدم حركة في السجل.
  const touching = movements.find((m) => movementEffectOnFund(m, fund) !== 0);
  const anyMovement = movements[0];
  const createdAt = touching?.date ?? anyMovement?.date ?? date;
  // Q1 بقيمة موجبة فقط: الصفر والسالب لا ينشئان حركة — الصندوق يصير
  // معروفًا بحالة الرصيد نفسها (تدوين الافتتاحي في السجل للقيم وحدها).
  if (computed > 0) {
    return {
      opening: {
        op: 'opening',
        date: createdAt,
        time,
        type: 'in',
        fund,
        amount: computed,
        party: null,
        note: 'الرصيد الافتتاحي — حُسب من أول مطابقة',
        saved: true,
      },
      remainingNegative: 0,
    };
  }
  return { opening: null, remainingNegative: Math.min(0, computed) };
}

/**
 * مجموع الفرق غير المفسَّر في فترة (للعرض بجانب الربح — §13.8): حركات
 * المطابقة الموسومة unexplained وحدها.
 */
export function unexplainedTotal(movements: readonly Movement[]): number {
  return movements.reduce(
    (sum, m) => sum + (m.saved && m.unexplained ? (m.type === 'in' ? m.amount : -m.amount) : 0),
    0,
  );
}
