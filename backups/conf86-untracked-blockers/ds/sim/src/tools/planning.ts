/**
 * tools/planning.ts — أدوات التخطيط 2 إلى 5 «أدواتي» (MICRO-TOOLS-1.0 §4
 * مع قرارات المالك): دوال نقية وحدها — الشاشات تقرأ ولا تحسب. المال
 * بالفلس (عدد صحيح) والتقريب نصف لأعلى إلى أقرب فلس (roundFils من
 * pricing.ts)، والأعداد مقرّبة لأعلى حيث يقول الموجز.
 *
 * ما يُكتب في الأدوات يبقى في ذاكرة الجلسة وحدها (قرار المالك في البند 6
 * «إن رفضت») — لا شيء هنا يلمس التخزين.
 */
import { roundFils, type Fils } from './pricing';

/* ── الأداة 2: «قيمة ساعة عملك» (§4.1) ─────────────────────────── */

export interface HourValueInput {
  /** كم تريد مقابل عملك في الشهر (فلس، 0 مقبول). */
  pay: Fils | null;
  /** أيام العمل في الشهر (1 إلى 31، عدد صحيح). */
  days: number | null;
  /** الساعات المنتجة في اليوم (أكثر من 0 وحتى 24، الكسر مقبول). */
  hours: number | null;
}

export interface HourValueResult {
  /** قيمة الساعة بالفلس: المقابل ÷ (الأيام × الساعات). */
  hourly: Fils;
  /** الساعات المنتجة في الشهر: الأيام × الساعات. */
  monthlyHours: number;
}

/** أخطاء الحقول الثلاثة بنصوص المواصفة — فارغة تعني الحقل سليماً. */
export function hourValueErrors(input: HourValueInput): Partial<Record<'pay' | 'days' | 'hours', string>> {
  const errors: Partial<Record<'pay' | 'days' | 'hours', string>> = {};
  if (input.pay == null) errors.pay = 'أدخل المبلغ. اكتب 0 إن لم يوجد.';
  if (input.days == null || !Number.isInteger(input.days) || input.days < 1 || input.days > 31) {
    errors.days = 'اكتب عدداً من 1 إلى 31.';
  }
  if (input.hours == null || input.hours <= 0 || input.hours > 24) {
    errors.hours = 'اكتب عدداً أكبر من 0 وحتى 24.';
  }
  return errors;
}

/** الحساب — نقية تماماً. ترجع null عند أي نقص أو خطأ. */
export function computeHourValue(input: HourValueInput): HourValueResult | null {
  if (Object.keys(hourValueErrors(input)).length > 0) return null;
  const monthlyHours = input.days! * input.hours!;
  if (monthlyHours <= 0) return null;
  return {
    hourly: roundFils(input.pay! / monthlyHours),
    monthlyHours,
  };
}

/** عدد صحيح أو بكسر مقصوص من أصفاره: 110، و5.5، و7.25. */
export function countText(n: number): string {
  const rounded = Math.round(n * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : String(rounded).replace(/0+$/, '').replace(/\.$/, '');
}

/* ── الأداة 3: «كم أحتاج أن أبيع؟» (§4.2) ─────────────────────── */

/** الفترة كلمة في النصوص فقط — لا تدخل في أي معادلة (البند 14). */
export type SalesPeriod = 'week' | 'month' | 'year';

export const PERIOD_LABELS: Record<SalesPeriod, { name: string; expenses: string }> = {
  week: { name: 'أسبوع', expenses: 'مصاريف الأسبوع الثابتة' },
  month: { name: 'شهر', expenses: 'مصاريف الشهر الثابتة' },
  year: { name: 'سنة', expenses: 'مصاريف السنة الثابتة' },
};

export interface SalesQuantityInput {
  /** سعر بيع الوحدة (أكثر من 0). */
  price: Fils | null;
  /** تكلفة الوحدة (0 مقبول). */
  unitCost: Fils | null;
  /** مصاريف الفترة الثابتة (0 مقبول). */
  expenses: Fils | null;
  /** ربح إضافي تريده (اختياري). */
  target: Fils | null;
}

export interface SalesQuantityResult {
  /** العدد التقديري (مقرّب لأعلى). */
  units: number;
  /** كل بيع يساهم بـ (فلس). */
  contribution: Fils;
  /** منها لتغطية المصاريف — مع هدف فقط. */
  coveringUnits: number | null;
}

/** أخطاء الحقول — الفترة ليست حقلاً حسابياً فلا خطأ لها. */
export function salesQuantityErrors(input: SalesQuantityInput): Partial<Record<'price' | 'unitCost' | 'expenses', string>> {
  const errors: Partial<Record<'price' | 'unitCost' | 'expenses', string>> = {};
  if (input.price == null) errors.price = 'أدخل المبلغ. اكتب 0 إن لم يوجد.';
  else if (input.price <= 0) errors.price = 'اكتب مبلغاً أكبر من صفر.';
  if (input.unitCost == null) errors.unitCost = 'أدخل المبلغ. اكتب 0 إن لم يوجد.';
  if (input.expenses == null) errors.expenses = 'أدخل المبلغ. اكتب 0 إن لم يوجد.';
  return errors;
}

/**
 * السعر لا يزيد عن التكلفة: لا عدد — الرسالة في مكان النتيجة بلا رقم
 * (§4.2: InlineBanner، يختفي عند تعديل مدخل). ترجع null والحالة
 * `priceNotAboveCost` صحيحة.
 */
export function computeSalesQuantity(input: SalesQuantityInput): {
  result: SalesQuantityResult | null;
  priceNotAboveCost: boolean;
} {
  if (Object.keys(salesQuantityErrors(input)).length > 0) return { result: null, priceNotAboveCost: false };
  const contribution = input.price! - input.unitCost!;
  if (contribution <= 0) return { result: null, priceNotAboveCost: true };
  const expenses = input.expenses!;
  const target = input.target ?? 0;
  const units = Math.ceil((expenses + target) / contribution);
  return {
    result: {
      units,
      contribution,
      coveringUnits: input.target != null ? Math.ceil(expenses / contribution) : null,
    },
    priceNotAboveCost: false,
  };
}

/** المعدود: «وحدة» للواحد والصفر، و«وحدتان»، و«3 وحدات» إلى «10 وحدات»، و«11 وحدة» فأكثر. */
export function unitCount(n: number): string {
  if (n === 1 || n === 0) return n === 0 ? '0 وحدة' : 'وحدة';
  if (n === 2) return 'وحدتان';
  if (n >= 3 && n <= 10) return `${n} وحدات`;
  return `${n} وحدة`;
}

/* ── الأداة 4: «نصيب المشروع من فاتورة» (§4.3) ─────────────────── */

export type ShareBasis =
  | { kind: 'percent'; /** النسبة 0 إلى 100 (0 مقبولة). */ percent: number | null }
  | { kind: 'usage'; /** استخدام المشروع. */ own: number | null; /** إجمالي الاستخدام (أكبر من صفر). */ total: number | null };

export interface InvoiceShareInput {
  /** قيمة الفاتورة (0 مقبولة). */
  invoice: Fils | null;
  basis: ShareBasis | null;
}

export interface InvoiceShareResult {
  /** النصيب التقديري بالفلس. */
  share: Fils;
  /** خارج حصة المشروع بالفلس. */
  outside: Fils;
  /** «25%» أو «30 من 120، أي 25%». */
  basisText: string;
}

/** أخطاء الحقول — الأساس بلا اختيار ليس خطأ حقل بل خطأ الراديو. */
export function invoiceShareErrors(input: InvoiceShareInput): Partial<Record<'invoice' | 'percent' | 'own' | 'total', string>> {
  const errors: Partial<Record<'invoice' | 'percent' | 'own' | 'total', string>> = {};
  if (input.invoice == null) errors.invoice = 'أدخل المبلغ. اكتب 0 إن لم يوجد.';
  const basis = input.basis;
  if (basis?.kind === 'percent') {
    if (basis.percent == null) errors.percent = 'اكتب رقماً. اكتب 0 إن لم يوجد.';
    else if (basis.percent < 0 || basis.percent > 100) errors.percent = 'اكتب نسبة بين 0 و100.';
  }
  if (basis?.kind === 'usage') {
    if (basis.own == null) errors.own = 'اكتب رقماً. اكتب 0 إن لم يوجد.';
    if (basis.total == null || basis.total <= 0) errors.total = 'أدخل إجمالي الاستخدام، أكبر من صفر.';
    else if (basis.own != null && basis.own > basis.total) errors.total = 'استخدام المشروع لا يزيد عن الإجمالي.';
  }
  return errors;
}

/** نسبة العرض بلا أصفار زائدة: 25%، و33.33% (بحد خانتين). */
function percentText(pct: number): string {
  const rounded = Math.round(pct * 100) / 100;
  return `${countText(rounded)}%`;
}

export function computeInvoiceShare(input: InvoiceShareInput): InvoiceShareResult | null {
  if (Object.keys(invoiceShareErrors(input)).length > 0) return null;
  const basis = input.basis!;
  if (basis.kind === 'percent') {
    const share = roundFils(input.invoice! * (basis.percent! / 100));
    return { share, outside: input.invoice! - share, basisText: percentText(basis.percent!) };
  }
  const ratio = basis.own! / basis.total!;
  const share = roundFils(input.invoice! * ratio);
  return {
    share,
    outside: input.invoice! - share,
    basisText: `${countText(basis.own!)} من ${countText(basis.total!)}، أي ${percentText(ratio * 100)}`,
  };
}

/* ── الأداة 5: «راجع فكرتك» (§4.4) ─────────────────────────────── */

/** أسئلة الخمسة بترتيب المواصفة. */
export const IDEA_QUESTIONS = [
  'ماذا ستبيع أو تقدم؟',
  'من سيشتري؟',
  'كم تتوقع تكلفة الوحدة وسعرها؟',
  'كيف ستصل لأول عميل؟',
  'ما الذي تحتاج التأكد منه قبل البدء؟',
] as const;

/** موضوع كل سؤال في الصفوف (4.4). */
export const IDEA_TOPICS = [
  'ما تبيعه',
  'من يشتري',
  'التكلفة والسعر',
  'الوصول لأول عميل',
  'ما تتأكد منه',
] as const;

export type IdeaStep = 'noAnswer' | 'askCustomer' | 'calcCost' | 'smallestInfo' | 'tryActual';

/** الجدول بالترتيب وأول ما ينطبق — خطوة واحدة فقط (معيار 41). */
export function ideaStep(answers: readonly string[]): IdeaStep {
  const answered = answers.map((a) => a.trim() !== '');
  if (!answered.some(Boolean)) return 'noAnswer';
  if (!answered[1] || !answered[3]) return 'askCustomer';
  if (!answered[2]) return 'calcCost';
  if (!answered[4]) return 'smallestInfo';
  return 'tryActual';
}

export const IDEA_STEP_SENTENCES: Record<IdeaStep, string> = {
  noAnswer: 'أجب عن سؤال واحد الآن.',
  askCustomer: 'اسأل عميلاً محتملاً عن رأيه.',
  calcCost: 'احسب تكلفة أول نموذج في أداة «التكلفة والسعر».',
  smallestInfo: 'حدد أصغر معلومة تحتاج التأكد منها قبل أول التزام مالي.',
  tryActual: 'جرّب حساب تكلفة أول نسخة فعلية وقارنها بتقديرك.',
};

/** هل للخطوة زر «افتح التكلفة والسعر»؟ السطران الثالث والأخير فقط (4.4). */
export function ideaStepHasToolButton(step: IdeaStep): boolean {
  return step === 'calcCost' || step === 'tryActual';
}

/** أول سطر من الإجابة (لصفوف «ما حددته»). */
export function firstLine(text: string): string {
  const trimmed = text.trim();
  const cut = trimmed.indexOf('\n');
  return cut === -1 ? trimmed : trimmed.slice(0, cut).trim();
}
