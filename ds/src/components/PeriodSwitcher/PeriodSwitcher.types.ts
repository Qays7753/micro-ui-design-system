/**
 * PeriodSwitcher.types.ts — props of the period switcher (BATCH2-SPECS
 * §1.27, 23.18).
 *
 * ABOVE content that depends on a period (finance, charts, calendar) —
 * NOT for a single date in a form (DateQuickChips). The value carries the
 * size AND the start; the end derives from the grid (or rides `end` for a
 * custom range). A SINGLE allowed size (items of one) is the month-only
 * anatomy the DatePicker composition rides: the label is NOT a button and
 * no size sheet exists (ADDENDUM §3.4-2 «بوضع الشهر فقط»).
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';

/** The period sizes (§1.27-2): the three segments plus the custom range. */
export type PeriodSize = 'day' | 'week' | 'month' | 'custom';

export interface PeriodValue {
  /** The period's size. */
  size: PeriodSize;
  /** The period's first day, DD/MM/YYYY (snapped to the size's grid). */
  start: string;
  /** The period's last day, DD/MM/YYYY — custom ranges carry it; the
   * fixed sizes derive their end and ignore it. */
  end?: string;
}

export interface PeriodSwitcherProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'children'> {
  /** The period (size + start) — controlled by the app (BRIEF 11). */
  value: PeriodValue;
  /** The allowed sizes (§1.27-3 `items`). One size only = the label is
   * not a button and no size sheet opens (the DatePicker composition's
   * month-only anatomy). Defaults to day/week/month — `custom` joins when
   * the size sheet's range mode is wired (MonthGrid, unit 4.15). */
  items?: readonly PeriodSize[];
  /** The latest day the periods may reach (DD/MM/YYYY) — «التالي»
   * disables when the next period would pass it (§1.27-4). */
  max?: string;
  /** The first day of the week, 0 (Sunday, the owner's decision 1.1) to
   * 6 — criterion 4: the week starts here (م-خ1). */
  weekStart?: number;
  /** Reports the stepped / resized / jumped-to period (unified onChange,
   * 23.18) — always grid-snapped. */
  onChange?: (value: PeriodValue) => void;
  /** #36 (the repair round): today's date key (ISO, YYYY-MM-DD —
   *  WeekStrip's own contract). The format's own-day highlight and the
   *  «هذا الشهر» jump's target period apply to it. Omitted: the DEVICE
   *  CLOCK, exactly as before (no existing host changes). The host with
   *  a pinned calendar keeps «this month» in its month. */
  today?: string;
  /** MICRO-ORDERS-CALENDAR أ4 (decision 3: «هذا الشهر» يخرج من الصف):
   *  pass true to STOP the jump-to-current-period button — the orders
   *  calendar's own «ارجع لليوم» lives in its day-title row instead.
   *  The default (absent/false) keeps the jump exactly as it is — no
   *  other screen changes. */
  hideJump?: boolean;
  /** MICRO-ORDERS-CALENDAR أ4/ج5 (the orders calendar folded to the
   *  week): while passed, the arrows carry the WEEK words
   *  («الأسبوع السابق» / «الأسبوع التالي») and report a ±7-day step
   *  from `from` (ISO YYYY-MM-DD) through `onStep` instead of stepping
   *  the month — the same buttons the prototype's calendar rides. The
   *  label keeps the month's own form (the value still rides
   *  size=month); «التالي» disables when `from` + 7 days would pass
   *  `max`. Absent: the month arrows exactly as before. */
  weekArrows?: {
    from: string;
    onStep: (delta: 1 | -1) => void;
  };
  /** MICRO-R7 (2/09-week-and-month §ب — قرار المالك «اليمين هو التالي»):
   *  وسط شريط الحجم الواحد (mds-period-bar) يرجع لليوم: حين يُمرَّر يصير
   *  الوسط زراً يضغطه (في «الطلبات»: backToToday الموجودة). بدله يبقى
   *  الوسط تسمية ساكنة (شهر DatePicker بلا رجوع) — لا زر ميت. زر
   *  «الحالية» القديم خرج من وضع الحجم الواحد: الوسط هو الرجوع. */
  onToday?: () => void;
  /** MICRO-R7 (2/09-week-and-month §ب): سطر التلميح تحت الشهر في وسط
   *  الشريط — «اليوم 27» في الشهر الحالي و«ارجع لليوم» في غيره (كلمة
   *  المضيف). حين يُهمل مع onToday موجود يُحسب الافتراض من قيمة
   *  الفترة واليوم: «اليوم {يوم}» داخل الفترة الحالية و«ارجع لليوم»
   *  خارجها. بلا onToday لا تلميح إطلاقاً. */
  todayHint?: string;
  /** ج6 (MAIN-SCREENS-1.1 §4.1/§7.1): ONE tile at the row's END — the
   *  orders strip's view toggle (the IconButton variant="secondary" the
   *  app composes: ListBullets «اعرض كقائمة» in the calendar,
   *  CalendarBlank «اعرض كتقويم» in the list). An absent trailing keeps
   *  the row exactly as it is. */
  trailing?: ReactNode;
  /** MICRO-FINANCE-WEEK-1.0 §2.1 (القرار 89 — «هذا الأسبوع» في
   *  «المالية»): `card` — رأس بطاقة سطرين بدل السطر الواحد 48: العنوان
   *  الكبير (cardTitle) وتحته السطر الثاني (cardSubtitle — التاريخ
   *  عادة)، وفي النهاية سهما «السابق» و«التالي» وحدهما — بلا زر
   *  «الحالية» ولا ورقة الحجم ولا trailing (الكلمتان من التطبيق:
   *  «هذا الأسبوع» وتحته «22 إلى 28/11»، وبعد الابتعاد التاريخ
   *  عنواناً وتحته «قبل أسبوعين»). الافتراضي `inline` يبقى السطر
   *  الواحد كما هو بالضبط — لا مستعمل قائم يتغير. */
  placement?: 'inline' | 'card';
  /** `tight` (أمر المالك، جولة المكوّنات — البند 3؛ نموذج 6-orders
   *  O03 .tr): الصف الواحد يبقى واحداً على الشاشات دون 360 — تُصفَّر
   *  فجوة المكوّن (4×5) وحدها فتتسع الأزرار الخمسة (48×5) والشهر
   *  (54) في العرض المتاح على 320 (304)، واللمس 48 كما هو. على 360
   *  وأكثر لا يغيّر شيئاً. مكان قاعدة كانت في شاشة الطلبات. */
  tight?: boolean;
  /** مع placement="card" وحده: العنوان الكبير (title-card 18/600) —
   *  كلمة التطبيق («هذا الأسبوع» في الأسبوع الحالي، أو التاريخ نفسه
   *  عنواناً بعد الابتعاد). في inline يُهمل. */
  cardTitle?: string;
  /** مع placement="card" وحده: السطر التحتاني (label بلون
   *  text-secondary) — التاريخ تحت الاسم («22 إلى 28/11») أو النسبة
   *  الزمنية («قبل أسبوعين») تحت التاريخ. في inline يُهمل. */
  cardSubtitle?: string;
  /** React 19 ref-as-prop on the row root. */
  ref?: Ref<HTMLDivElement>;
  /** Standard pass-throughs. */
  className?: string;
  id?: string;
  style?: React.CSSProperties;
  /** Arbitrary data attributes ride the root (the gates' data-ds-check). */
  [key: `data-${string}`]: string | number | boolean | undefined;
}
