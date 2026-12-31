/**
 * AskAnswer.types.ts — props of Micro's text answer (BATCH2-SPECS §7.4).
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';

export interface AskAnswerProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** The answer's content: paragraphs, lists, Money nodes and the
   *  embedded computed results, tables, nav cards (§7.4 item 2). */
  children?: ReactNode;
  /** idle (complete) | loading (AskThinking takes the place) | error
   *  (the incomplete pair, §7.4 item 4). */
  state?: 'idle' | 'loading' | 'error';
  /** K2.4: the suggestion chips under this answer — full short
   *  questions («كم الداخل هذا الأسبوع؟»). Rendered ONLY under the
   *  last answer (the app composes the conversation; the component
   *  renders what it is given). Up to 4 in the empty conversation,
   *  3 after an answer — the host's choice. Decision 74(هـ): they
   *  arrive after the answer COMPLETES — a pure motion.duration.sm
   *  opacity on their first appearance, never during the stream. */
  /** 79د (§6): the follow-up suggestions — the SAME neutral chip
   *  contract as AskPanel's: a plain string or { text, icon } with a
   *  23.23 semantic icon name (calendar/chart/debt/fund-cash/note). */
  suggestions?: (string | { text: string; icon?: 'calendar' | 'chart' | 'debt' | 'fund-cash' | 'note' })[];
  /** K2.4: a suggestion's press SENDS its text as the user's message
   *  (never writes it into the field). */
  onSuggestion?: (text: string) => void;
  /** Decision 74(هـ): the answer's own small action row — «انسخ»
   *  (IconButton copy) under the LAST COMPLETED answer ALONE, after
   *  the stream completes. The host passes the row to the last answer
   *  only (never the old answers) and only once complete; the
   *  component renders it in the idle state ALONE — never beside the
   *  thinking placeholder nor the error pair. */
  actions?: AskAnswerAction[];
  /** The retry press («أعد المحاولة», the error state's action). */
  onRetry?: () => void;
  /** MICRO-R6 §4 (القرار 93): the message's own animated mark — the
   *  MicroLogo (think while the answer works, answer when it lands,
   *  wait beside the confirmation card, saved after the save).
   *  When provided it REPLACES the built-in 16px static symbol; the
   *  app owns the motion (the panel stays shape-only). The mark is
   *  decorative — its screen-reader name is the app's. */
  mark?: ReactNode;
  /** MICRO-R8: `advice` = جواب المساعد الذكي. إطار وعنوان «نصيحة عامة»
   *  وسطر مصدره فوق النص، بلا شعار مايكرو. لا يأخذ `mark` ولا `detail`.
   *  (اسم الخاصية `variant` لا `kind`: 23.18 يمنع اسم `kind`، ونوع الشيء
   *  عند الموجز `variant` — الشكل نفسه لا يتغير.) */
  /*  ASK-2 (القرار 4): `opinion` = الجواب كله من المساعد الذكي (استشارة
   *  أو أفكار). شكل الجواب العادي بشعاره، وفوق نصه سطر صغير «رأي المساعد
   *  الذكي»، بلا إطار. يحل محل `advice`، ويُحذف `advice` حين تنتقل المحاكاة. */
  variant?: 'data' | 'opinion' | 'advice';
  /** MICRO-R8: ما يكمل الجملة (الرقم، والقائمة، والرسم). يأخذ عرض
   *  المحادثة كله تحت سطر الشعار، لا العمود الذي بجانبه. */
  detail?: ReactNode;
  /** ASK-2 (البند 1): زر «كيف حُسب؟» تحت الجملة. يُمرَّر
   *  `AskComputedResult display="link"`. يقف مع زر النسخ في سطر واحد، ومع
   *  `explanation` يقف تحت الرقم وفوق الشرح. */
  basis?: ReactNode;
  /** ASK-2 (البند 13): جواب من محادثة سابقة. وقته فوق الجملة، فيُقرأ قبل
   *  الرقم، ومعه زر يسأل السؤال نفسه من جديد. `time` يصل منسّقاً
   *  («12/12/2026، 4:20 م»). لجواب فيه رقم أو رأي، لا لكل جواب. */
  stale?: { time: string; onPress?: () => void };
  /** ASK-2 (البند 2): شرح المساعد الذكي تحت جواب مايكرو. الجواب يظهر
   *  فوراً وكاملاً، والشرح يصل بعده في مكانه بلا إزاحة لما فوقه. */
  explanation?: AskAnswerExplain;
  /** MICRO-R6 §4: while the answer WORKS (the mark thinks) the region
   *  is NOT live — the polite announcement carries the answer's words
   *  only once complete (23.17); the working state's own announcement
   *  rides the app's status node (AskThinking's role=status). */
  working?: boolean;
  /** React 19 ref-as-prop on the root element. */
  ref?: Ref<HTMLDivElement>;
}

/** ASK-2: شرح المساعد الذكي وحالاته. المكتبة شكل فقط: التطبيق يرسل،
 *  وينتظر، ويمنع كل مبلغ أو نسبة لم يضعها مايكرو (القرار 7)، ويضع
 *  المبالغ عقد `Money`. */
export interface AskAnswerExplain {
  /** `working` يُعَدّ · `ready` وصل · `failed` لم يصل أو مُنع · `unavailable`
   *  لن يُطلب الآن (انتهى الحد، أو لا إذن، أو لا إنترنت). */
  state: 'working' | 'ready' | 'failed' | 'unavailable';
  /** نص الشرح، ومعه `AskPoints` عند السبب والاستشارة والأفكار. ومع
   *  `unavailable` يحل محل السطر: `AskLimit` حين ينتهي الحد. */
  children?: ReactNode;
  /** سطر الحالة: `working` («جارٍ إعداد الرأي…» للاستشارة)، أو `failed`، أو
   *  `unavailable`. الافتراضي للأوليين من نصوص المكتبة. */
  caption?: string;
  /** زر سطر `unavailable` («مراجعة الإذن»). */
  action?: { label: string; onPress: () => void };
  /** «أعد المحاولة» في `failed`. */
  onRetry?: () => void;
}

/** One small action under the answer (Decision 74(هـ)): the label is
 *  the screen reader's name; the icon node rides IconButton's own 48
 *  zone («انسخ» passes CopyIcon). */
export interface AskAnswerAction {
  label: string;
  icon?: ReactNode;
  onPress?: () => void;
}
