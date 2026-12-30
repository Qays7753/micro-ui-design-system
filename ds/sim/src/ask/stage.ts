/**
 * MICRO-R8 (البند 5 — القسم 4: المشروع الجديد): «اسأل» حين يكون المشروع
 * فارغاً أو لا يوجد مشروع. «لا يظهر رقم قبل أول حركة تصنعه»: سؤال جوابه
 * من بيانات المشروع يعود بجملة صادقة وزر يصنع البيانات (K02: «سجّل أول
 * بيع»؛ N05: «أنشئ مشروعك»). وأسئلة البداية في المشروع الفارغ (K01):
 * سجّل بيع 25 دينار / سجّل مصروف 7 دنانير / كيف أضيف طلباً؟ — الأخير جوابه
 * كيف يُصنع الطلب وزره يصنعه. لا شيء هنا يُرسل إلى المساعد ولا يمرّ بالـ84.
 */
import type { SimState } from '../state/types';
import { projectStage, type ProjectStage } from '../state/projectStage';
import { normalizeArabic } from './normalize';
import type { AskResult, SimStateLike } from './types';

/** زر يصنع البيانات الناقصة: رحلة (سجّل…)، أو ورقة طلب جديد، أو شاشة. */
export interface StageAction {
  label: string;
  target: 'journey:sale' | 'journey:expense' | 'newOrder' | 'screen:finance' | 'screen:quickProject';
  /** زر أساسي (بلا مشروع: «أنشئ مشروعك») — وإلا ثانوي. */
  primary?: boolean;
}

/** سؤال جوابه بيانات لا توجد بعد: جملة بلا رقم، وزر يصنعها. */
export interface StageResult {
  status: 'stage';
  text: string;
  action: StageAction;
}

/** مرحلة المشروع من الحالة — والحالة الجزئية (بلا توصيلات ولا حجوزات) بلا مرحلة. */
export function stageOf(state: SimStateLike): ProjectStage | undefined {
  const s = state as Partial<SimState>;
  if (s.noProject === true) return 'none';
  if (!Array.isArray(s.deliveries) || !Array.isArray(s.bookings)) return undefined;
  return projectStage(s as SimState);
}

/** بلا مشروع (N05): «اسأل» يفتح عادياً، والزر يظهر داخل المحادثة حين يحتاج الجواب مشروعاً. */
export const NO_PROJECT: StageResult = {
  status: 'stage',
  text: 'هذا يحتاج مشروعاً، وليس عندك مشروع بعد.',
  action: { label: 'أنشئ مشروعك', target: 'screen:quickProject', primary: true },
};

/** «كيف أضيف طلباً؟» في المشروع الفارغ: كيف يُصنع الطلب، وزره يصنعه. */
export const ORDER_GUIDE: StageResult = {
  status: 'stage',
  text: 'افتح «الطلبات» واضغط «سجّل أول طلب»: اسم الزبون، وما يطلب، وموعده.',
  action: { label: 'سجّل أول طلب', target: 'newOrder' },
};

const SALE: StageAction = { label: 'سجّل أول بيع', target: 'journey:sale' };
const EXPENSE: StageAction = { label: 'سجّل أول مصروف', target: 'journey:expense' };
const ORDER: StageAction = { label: 'سجّل أول طلب', target: 'newOrder' };

/** جملة وزر لكل موضوع — بالترتيب: ما يُختبر أولاً يفوز. */
const TOPIC: readonly (readonly [RegExp, string, StageAction])[] = [
  [/مصروف|صرفت|دفعت على|مشتريات/, 'لم تسجّل أي مصروف بعد، فلا مصاريف أحسبها.', EXPENSE],
  [/صندوق|صناديق|رصيد|كاش|سحبت|معي الان|عندي الان|تحت الصفر/, 'لم تكتب رصيدك ولم تسجّل حركة بعد، فلا مبلغ أحسبه.', { label: 'اكتب كم معك', target: 'screen:finance' }],
  [/دين|ديون|عليه|تحصيل|حصلت/, 'لم تسجّل أي طلب أو دين بعد، فلا ديون أحسبها.', ORDER],
  [/طلب|تسليم|مخزون|منتج|سعر|اسعار|تكلفه|مكون|زبون|زبائن|مورد/, 'لم تسجّل أي طلب بعد.', ORDER],
  [/خرج/, 'لم تسجّل أي مصروف بعد، فلا خرج أحسبه.', EXPENSE],
  [/بعت|بيع|مبيعات|دخل/, 'لم تسجّل أي بيع بعد، فلا مبيعات أحسبها.', SALE],
  [/ربح|خسرت|حسبت/, 'لم تسجّل أي بيع أو مصروف بعد، فلا ربح أحسبه.', SALE],
];

const DEFAULT_EMPTY: readonly [string, StageAction] = ['لم تسجّل أي بيع أو مصروف بعد، فلا ربح أحسبه.', SALE];

/** بلا أرقام: الجمل والكلمات المكتوبة في «اسأل» حين لا توجد بيانات. */
const ORDER_HELP = /اضيف طلب|اضيف طلبا|كيف اسجل طلب/;

/** سؤال المستخدم في المشروع الفارغ أو بلا مشروع: جوابه من البيانات (status: answer)
 *  يعود بالجملة والزر؛ وغيره (رحلة، أو غير مفهوم، أو خارج الصلاحيات) كما هو. */
export function stageAnswer(state: SimStateLike, question: string, result: AskResult): AskResult {
  const stage = stageOf(state);
  if (stage === undefined || stage === 'active' || (state.role ?? 'guest') !== 'owner') return result;
  const n = normalizeArabic(question);
  if (stage === 'empty' && ORDER_HELP.test(n)) return ORDER_GUIDE;
  if (result.status !== 'answer') return result;
  if (stage === 'none') return NO_PROJECT;
  const hit = TOPIC.find(([re]) => re.test(n));
  const [text, action] = hit === undefined ? DEFAULT_EMPTY : [hit[1], hit[2]];
  return { status: 'stage', text, action };
}

/** أسئلة البداية في المشروع الفارغ (K01) — أما «كل الأسئلة» فمن AskPanel. */
export const EMPTY_START: readonly string[] = ['سجّل بيع 25 دينار', 'سجّل مصروف 7 دنانير', 'كيف أضيف طلباً؟'];
