/**
 * tools/pricing.ts — الأداة 1 «التكلفة والسعر»: الحساب كله دوال نقية
 * (MICRO-TOOLS-1.0 §5 + قرارات المالك 2026-12-22 التي تتقدم على
 * المواصفة عند التعارض). الشاشات تقرأ ولا تحسب.
 *
 * - المال بالفلس عدداً صحيحاً (Fils)، والتقريب نصف لأعلى إلى أقرب فلس.
 * - وقت العمل مرة واحدة للحساب كله: «دقائق العمل للكمية كلها».
 * - «إيرادات أخرى» و«مصاريف أخرى»: أكثر من سطر، المبلغ لازم والوصف
 *   اختياري.
 * - الزيادة على التكلفة تقبل فوق 100%، والهامش 100% فأكثر مرفوض
 *   (قسمة على صفر أو أقل)، ونسبة الخصم والعمولة بين 0 و100.
 * - المعادلات (الموجز §2): إجمالي الحساب = قيمة المنتجات بعد الخصم
 *   + الإيرادات الأخرى؛ الربح = الإجمالي − كل التكاليف؛ الهامش =
 *   الربح ÷ الإجمالي؛ سعر بمبلغ = التكلفة + المبلغ؛ سعر بهامش =
 *   التكلفة ÷ (1 − الهامش)؛ سعر بزيادة = التكلفة × (1 + الزيادة).
 */

/** المال بالفلس (عدد صحيح). 1 دينار = 1000 فلس. */
export type Fils = number;

export type CostMethod = 'direct' | 'components' | 'total';
export type WorkCertainty = 'confirmed' | 'estimate';
export type ProductKind = 'product' | 'service';

/** صف مكوّن (5.3): الاسم، والكمية للوحدة الواحدة، ووحدة القياس،
 * وتكلفة الواحدة. مجموع الصف محسوب ولا يُكتب. */
export interface PricingComponent {
  id: string;
  name: string;
  /** الكمية للوحدة الواحدة (كسر مقبول). */
  qty: number | null;
  /** وحدة القياس اختيارية: «قطعة، كغ، متر». */
  unit: string;
  /** تكلفة الواحدة بالفلس. */
  unitCost: Fils | null;
}

/** وقت العمل — قرار المالك (البند 11): مرة واحدة للحساب كله، والحقل
 * «دقائق العمل للكمية كلها»، والصف يبقى في «عند الحاجة» دائماً. */
export interface WorkTime {
  /** دقائق العمل للكمية كلها. */
  minutes: number | null;
  /** أجر الساعة بالفلس. */
  hourlyRate: Fils | null;
  certainty: WorkCertainty | null;
}

export interface PricingProduct {
  id: string;
  name: string;
  kind: ProductKind;
  /** يبدأ 1 ولا يقبل 0 (QuantityStepper min=1). */
  qty: number;
  /** طريقة التكلفة الواحدة النشطة — لا تجمع طريقتان (معيار 26). */
  costMethod: CostMethod;
  /** «أدخل التكلفة»: تكلفة الوحدة بالفلس. */
  directCost: Fils | null;
  /** «التكلفة للكمية كاملة»: مبلغ واحد لكل العدد. */
  totalCost: Fils | null;
  /** مكونات الوحدة (طريقة «احسبها من المكونات»). */
  components: PricingComponent[];
  /** سعر بيع الوحدة بالفلس. */
  price: Fils | null;
}

/** سطر مبلغ (تصحيح المنسّق): أكثر من سطر، المبلغ لازم والوصف اختياري. */
export interface MoneyLine {
  amount: Fils | null;
  description: string;
}

export interface PriceExperiment {
  discountKind: 'amount' | 'percent' | null;
  /** نسبة مئوية حين kind=percent (بين 0 و100)، أو فلس حين amount. */
  discountValue: number | null;
  commissionKind: 'amount' | 'percent' | null;
  commissionValue: number | null;
  /** أساس نسبة العمولة: يُطلب فقط حين تُكتب نسبة عمولة. */
  commissionBasis: 'afterDiscount' | 'total' | null;
}

export interface PricingExtras {
  delivery: Fils | null;
  packaging: Fils | null;
  waste: Fils | null;
  /** مصاريف أخرى: أكثر من سطر. */
  otherExpenses: MoneyLine[];
  /** إيرادات أخرى: أكثر من سطر. */
  otherRevenues: MoneyLine[];
  experiment: PriceExperiment;
  title: string | null;
}

export interface PricingInput {
  products: PricingProduct[];
  workTime: WorkTime;
  extras: PricingExtras;
}

/** تكلفة وحدة منتج حسب طريقته — لا تجمع طريقتين. */
export interface UnitCostResult {
  /** تكلفة الوحدة محسوبة، أو null حين ناقصة. */
  unitCost: Fils | null;
  /** «مجموع جزئي» حين ناقص (طريقة المكونات). */
  partial: Fils;
  /** أسماء المكونات الناقصة («أدخل التكلفة» لكل ناقص). */
  missingNames: string[];
}

/** النتيجة الكاملة للحساب. */
export interface PricingResult {
  /** تكلفة الوحدة لكل منتج (null حين ناقصة). */
  unitCosts: Fils[];
  /** قيمة المنتجات قبل الخصم (Σ عدد × سعر) — null إن نقص سعر أو تكلفة. */
  productsValue: Fils | null;
  discount: Fils;
  otherRevenues: Fils;
  /** إجمالي الحساب = قيمة المنتجات بعد الخصم + الإيرادات الأخرى. */
  total: Fils | null;
  /** تكلفة المنتجات (Σ عدد × تكلفة الوحدة). */
  productsCost: Fils | null;
  /** وقت العمل مرة واحدة للحساب كله. */
  workTimeCost: Fils | null;
  commission: Fils;
  /** كل التكاليف. */
  totalCosts: Fils | null;
  /** الربح المتوقع (سالب = خسارة متوقعة). */
  profit: Fils | null;
  /** الهامش % = الربح ÷ الإجمالي — null حين الإجمالي صفر. */
  marginPct: number | null;
  /** رسائل الرفض (خصم زائد، نسبة خارج الحد، أساس ناقص). */
  invalid: string[];
  /** جملة نقص بداية الشريط (5.2) — null حين الحساب كامل. */
  incompleteHint: string | null;
}

/** التقريب نصف لأعلى إلى أقرب فلس (الموجب). */
export function roundFils(x: number): Fils {
  return x >= 0 ? Math.floor(x + 0.5) : -Math.floor(-x + 0.5);
}

/** الهامش نصاً: حتى خانتين عشريتين بلا أصفار زائدة، وإشارة السالب
 * الحقيقية «−» (U+2212). */
export function formatMarginPercent(pct: number): string {
  const neg = pct < 0;
  const abs = Math.abs(pct);
  const rounded = Math.round(abs * 100) / 100;
  const text = Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2).replace(/0+$/, '').replace(/\.$/, '');
  return `${neg ? '−' : ''}${text}%`;
}

const MISSING_COST = 'أدخل التكلفة لحساب الربح.';
const MISSING_PRICE = 'أدخل السعر لحساب الربح.';

function productLabel(p: PricingProduct, index: number): string {
  return p.name.trim() || (p.kind === 'service' ? `الخدمة ${index + 1}` : `المنتج ${index + 1}`);
}

/** جملة النقص باسمه: بالاسم بين علامتي التنصيص، وبالتسمية البديلة
 * بلا علامات («أكمل المكوّن 4…» — 5.2). */
function incompletePhrase(label: string): string {
  const generic = label.startsWith('المنتج') || label.startsWith('الخدمة') || label.startsWith('مكوّن');
  return generic ? `أكمل ${label} لحساب الربح.` : `أكمل «${label}» لحساب الربح.`;
}

/** تكلفة الوحدة حسب الطريق النشط وحده (معيار 26: لا جمع طريقتين). */
export function unitCostOf(p: PricingProduct): UnitCostResult {
  if (p.costMethod === 'direct') {
    return { unitCost: p.directCost, partial: 0, missingNames: [] };
  }
  if (p.costMethod === 'total') {
    if (p.totalCost == null) return { unitCost: null, partial: 0, missingNames: [] };
    return { unitCost: roundFils(p.totalCost / p.qty), partial: 0, missingNames: [] };
  }
  const missingNames: string[] = [];
  let partial = 0;
  for (const c of p.components) {
    if (c.qty == null || c.unitCost == null) {
      missingNames.push(c.name.trim() || 'مكوّن');
    } else {
      partial += roundFils(c.qty * c.unitCost);
    }
  }
  return { unitCost: missingNames.length ? null : partial, partial, missingNames };
}

/** «ساعدني في تحديد السعر» (5.6): مبلغ فوق التكلفة، أو هامش من سعر
 * البيع، أو زيادة على التكلفة. الهامش 100% فأكثر مرفوض (قسمة على صفر
 * أو أقل)، والزيادة قد تتجاوز 100 (قرار المالك). */
export function suggestSellingPrice(
  unitCost: Fils,
  method: 'amount' | 'margin' | 'markup',
  value: number | null,
): Fils | null {
  if (value == null || !Number.isFinite(value)) return null;
  if (method === 'amount') return unitCost + Math.round(value);
  if (method === 'margin') {
    if (value >= 100) return null;
    return roundFils(unitCost / (1 - value / 100));
  }
  // markup — قد تتجاوز 100.
  return roundFils(unitCost * (1 + value / 100));
}

/** اسم الحساب الظاهر (5.7): العنوان، ثم اسم أول منتج، ثم «حساب
 * 24/10/2026، 10:42 ص» بالتاريخ والوقت (بند 8: شكل واحد للتاريخ في
 * التطبيق كله). حفظ بلا أي اسم ينجح باسم التاريخ والوقت (معيار 32). */
export function accountDisplayName(input: PricingInput, savedAt: string): string {
  const title = input.extras.title?.trim();
  if (title) return title;
  const name = input.products[0]?.name.trim();
  if (name) return name;
  const d = new Date(savedAt);
  const day = d.getDate();
  const month = d.getMonth() + 1;
  const year = d.getFullYear();
  const hours = d.getHours();
  const h12 = hours % 12 === 0 ? 12 : hours % 12;
  const mm = String(d.getMinutes()).padStart(2, '0');
  const ampm = hours < 12 ? 'ص' : 'م';
  return `حساب ${day}/${month}/${year}، ${h12}:${mm} ${ampm}`;
}

/** الحساب كله — نقاء تام: لا تلمس DOM ولا تخزيناً. */
export function calculatePricing(input: PricingInput): PricingResult {
  const invalid: string[] = [];
  const exp = input.extras.experiment;
  const unitCosts: Fils[] = [];
  const missingUnitCosts: Array<{ label: string }> = [];
  const missingPrices: Array<{ label: string }> = [];
  const missingComponents: Array<{ label: string }> = [];

  let productsValue = 0;
  let productsCost = 0;
  input.products.forEach((p, i) => {
    const u = unitCostOf(p);
    unitCosts.push(u.unitCost ?? 0);
    if (p.price == null) missingPrices.push({ label: productLabel(p, i) });
    if (u.unitCost == null) {
      if (p.costMethod === 'components' && u.missingNames.length) {
        missingComponents.push({ label: u.missingNames[0]! });
      } else {
        missingUnitCosts.push({ label: productLabel(p, i) });
      }
    }
    if (p.price != null && u.unitCost != null) {
      productsValue += roundFils(p.qty * p.price);
      productsCost += roundFils(p.qty * u.unitCost);
    }
  });

  // الخصم: مبلغ، أو نسبة من قيمة المنتجات — ولا يزيد عنها (البند 13).
  let discount = 0;
  if (exp.discountKind != null && exp.discountValue != null) {
    if (exp.discountKind === 'amount') {
      discount = Math.round(exp.discountValue);
      if (discount > productsValue) invalid.push('الخصم لا يزيد عن قيمة المنتجات.');
    } else {
      if (exp.discountValue < 0 || exp.discountValue > 100) invalid.push('اكتب نسبة بين 0 و100.');
      discount = roundFils(productsValue * (exp.discountValue / 100));
    }
  }

  const otherRevenues = input.extras.otherRevenues.reduce(
    (sum, l) => sum + (l.amount ?? 0), 0);
  const otherExpenses = input.extras.otherExpenses.reduce(
    (sum, l) => sum + (l.amount ?? 0), 0);

  // العمولة: مبلغ، أو نسبة على أساسها — وأساسها يُطلب مع النسبة وحدها.
  let commission = 0;
  if (exp.commissionKind != null && exp.commissionValue != null) {
    if (exp.commissionKind === 'amount') {
      commission = Math.round(exp.commissionValue);
    } else {
      if (exp.commissionValue < 0 || exp.commissionValue > 100) {
        invalid.push('اكتب نسبة بين 0 و100.');
      } else if (exp.commissionBasis == null) {
        invalid.push('اختر أساس النسبة.');
      } else {
        const basis = exp.commissionBasis === 'afterDiscount'
          ? productsValue - discount
          : productsValue - discount + otherRevenues;
        commission = roundFils(basis * (exp.commissionValue / 100));
      }
    }
  }

  // وقت العمل: مرة واحدة للحساب كله (قرار المالك في البند 11).
  const workTimeCost = input.workTime.minutes != null && input.workTime.hourlyRate != null
    ? roundFils((input.workTime.minutes / 60) * input.workTime.hourlyRate)
    : null;

  const total = productsValue - discount + otherRevenues;
  const delivery = input.extras.delivery ?? 0;
  const packaging = input.extras.packaging ?? 0;
  const waste = input.extras.waste ?? 0;
  const totalCosts = productsCost + delivery + packaging + waste + otherExpenses
    + (workTimeCost ?? 0) + commission;

  /* جملة نقص بداية الشريط (5.2) بترتيب جدولها: المكوّن الناقص باسمه،
   * ثم «لا تكلفة ولا سعر»، ثم التكلفة، ثم السعر، والمنتج الناقص بين
   * عدة باسمه. */
  const incomplete = missingPrices.length + missingUnitCosts.length + missingComponents.length > 0;
  let incompleteHint: string | null = null;
  const costMissing = missingUnitCosts.length + missingComponents.length > 0;
  if (missingComponents.length) {
    incompleteHint = incompletePhrase(missingComponents[0]!.label);
  } else if (input.products.length > 1) {
    if (incomplete) {
      const i = input.products.findIndex((p) => p.price == null || unitCostOf(p).unitCost == null);
      incompleteHint = incompletePhrase(productLabel(input.products[i]!, i));
    }
  } else {
    if (costMissing && missingPrices.length) incompleteHint = 'أدخل التكلفة والسعر.';
    else if (costMissing) incompleteHint = MISSING_COST;
    else if (missingPrices.length) incompleteHint = MISSING_PRICE;
  }

  const marginPct = total === 0 ? null : (total - totalCosts) / total * 100;

  return {
    unitCosts,
    productsValue: missingPrices.length || missingUnitCosts.length || missingComponents.length ? null : productsValue,
    discount,
    otherRevenues,
    total,
    productsCost: missingUnitCosts.length || missingComponents.length ? null : productsCost,
    workTimeCost,
    commission,
    totalCosts: missingUnitCosts.length || missingComponents.length ? null : totalCosts,
    profit: incomplete ? null : total - totalCosts,
    marginPct: incomplete ? null : marginPct,
    invalid,
    incompleteHint,
  };
}
