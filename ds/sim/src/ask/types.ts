/**
 * Ask Micro, no artificial intelligence (addendum §5.3): the answers are DATA,
 * built from the live in-memory data. The parts mirror the Ask component
 * vocabulary of BATCH2-SPECS §7 — the answer sentence, the computed result,
 * the inline table, the nav result, the limit, and the draft card — with
 * every DINAR amount riding its own typed part so the hidden-amounts rule
 * (23.22: never an amount inside Ask answers) can be applied by the UI.
 */
import type { StageAction } from './stage';
import type { SimRole } from '../data/types';
import type { Product } from '../data/products';
import type { Answer84 } from './q84/shared';

/** One inline piece of an answer sentence: words stay words, amounts stay
 *  amounts — and counts ride their own part too (DIAGNOSIS 219: لا رقم
 *  فوق كلمة؛ العدّ ليس مبلغًا فلا يُخفى مع «إخفاء المبالغ»). */
export type AskInlinePart =
  | { t: 'word'; text: string }
  | { t: 'amount'; fils: number }
  | { t: 'pct'; signed: number }
  | { t: 'count'; n: number }
  /* MICRO-R8: كسر عشري مشتق من المبالغ («من كل 10 دنانير: 6.1») — ليس
   *  مبلغاً بالفلس، ويُخفى مع «إخفاء المبالغ» لأنه يحسب منها. */
  | { t: 'decimal'; value: number };

/** A table cell: text or a dinar amount. */
export type AskCell = { text: string } | { amount: number };

export type AskPart =
  /** AskAnswer — one sentence, inline parts. */
  | { kind: 'answer'; inline: readonly AskInlinePart[] }
  /** AskComputedResult — the headline number with its source line. */
  | { kind: 'computed'; fils: number; source: string }
  /** AskInlineTable — headers and rows. */
  | { kind: 'table'; headers: readonly string[]; rows: readonly (readonly AskCell[])[] }
  /** AskNavResult — navigates to the object. */
  | { kind: 'nav'; label: string; target: string }
  /** AskLimit — the polite refusal. */
  | { kind: 'limit'; text: string }
  /** AskDraftCard — a draft the user reviews and saves. */
  | {
      kind: 'draft';
      type: 'in' | 'out';
      amount: number;
      /** The fund name, or null when the draft still needs one (س7). */
      fund: string | null;
      party: string | null;
      note: string;
    };

export interface AskQuestionRow {
  /** The row's role. */
  role: SimRole;
  /** The visible question (the addendum's س1…س10 wording). */
  question: string;
  /** The matching keys — the normalized question must contain every word. */
  keys: readonly string[];
  /** Builds the answer from the LIVE state; the device clock decides س4's nav. */
  build: (state: SimStateLike, nowMinutes: number) => AskPart[];
}

/** The minimal state surface the builders need (the store satisfies it).
 * صدق الأرقام (أمر المالك 27/12): project — الجواب من مشروع الشاشة
 * نفسه (projectView)، وamountsHidden — النسبة تسقط من الجواب كما
 * تسقط من الشاشة، وop — «مبيعات اليوم» حركات «بيع» وحدها كما في البطل. */
export interface SimStateLike {
  role: SimRole | null;
  buyer: boolean;
  project?: string;
  /** منتجات المشروع الحية (منتج أضافه المالك يُرى في «اسأل»). */
  products?: ReadonlyArray<Product>;
  amountsHidden?: boolean;
  movements: ReadonlyArray<{
    saved: boolean;
    type: 'in' | 'out' | 'transfer';
    date: string;
    amount: number;
    party: string | null;
    id: string;
    op?: string;
    fund?: string;
    from?: string;
    to?: string;
    /* MICRO-R8 (الأسئلة الـ84): حقول يحتاجها حساب الأجوبة من الحالة
     * نفسها — التصنيف والطلب المرتبط والملاحظة والحركة المرتبطة. */
    category?: string;
    linkedOrderId?: string;
    linkedDebtId?: string;
    note?: string | null;
  }>;
  orders: ReadonlyArray<{
    id: string; project: string; customer: string; content: string; price: number | null;
    dueDate: string | null; time: string | null; status: string;
    /* MICRO-R8: البنود والدفعة المقدمة والتكلفة — لربح الطلبات والمنتجات. */
    lines?: readonly { product: string; qty: number; unit: string; price: number | null }[];
    prepaid?: number;
    cost?: number | null;
    note?: string;
  }>;
  debts: ReadonlyArray<{ id: string; party: string; side: 'forYou' | 'againstYou'; remaining: number; dueDate: string | null; overdue: boolean; settled: boolean; since: string }>;
  deliveries: ReadonlyArray<{ id: string; driver: string | null; status: string; date: string }>;
  /* بند 3 (أمر المالك 30/12/2026): «كم ربحت هالشهر؟» من حساب الربح
   * المعروض في المؤشرات نفسه (periodFigures) — يحتاج مفتاح الافتتاحي
   * غير المعروف وعقد المراجعة الحاسم للفجوات، إن وُجدا في الحالة.
   * بند 5: «شو لازم أدفع هالأسبوع؟» من مواعيد الدفع نفسها. */
  toggles?: { unknownOpening: boolean };
  reviews?: { lastClean: unknown; lastDone: string | null };
  paymentSchedules?: ReadonlyArray<{
    id: string;
    name: string;
    amount: number;
    firstDueOn: string;
    repeat: 'none' | 'monthly';
    stoppedOn: string | null;
    source: 'user' | 'debt';
    linkedDebtId?: string;
  }>;
  paymentOccurrences?: ReadonlyArray<{
    id?: string;
    scheduleId: string;
    dueOn: string;
    /* مبلغ الدفعة المخزَّن (فلس) — من موعده إن لم يُخزَّن بعد. */
    amount?: number;
    state: 'open' | 'paid' | 'skipped';
  }>;
}

export type AskResult =
  | { status: 'answer'; parts: AskPart[]; answer84?: Answer84 }
  | { status: 'limit'; text: string }
  /** بند 4 (أمر المالك 30/12/2026): محتمل — «هل تقصد:» بأزرار
   *  أقرب الأسئلة (2-3). */
  | { status: 'plausible'; text: string; options: readonly string[] }
  | { status: 'unknown'; text: string; available: readonly { question: string }[] }
  /** MICRO-R8 (البند 5 — القسم 4): جوابه من بيانات لا توجد بعد في
   *  المشروع الفارغ أو بلا مشروع — جملة بلا رقم وزر يصنعها (K02، N05). */
  | { status: 'stage'; text: string; action: StageAction };

/** AskThinking's delay — sim.ask-delay (addendum م-ر20), simulation only. */
export const ASK_DELAY_MS = 1200;
