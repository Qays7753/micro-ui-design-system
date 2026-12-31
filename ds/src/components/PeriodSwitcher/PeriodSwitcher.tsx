/**
 * PeriodSwitcher.tsx — the period switcher (BATCH2-SPECS §1.27;
 * MICRO-R7 2/09-week-and-month §ب — «اليمين هو التالي، واليسار هو
 * السابق، في كل مكان»، والأسهم لا تُعكس مع RTL: التالي سهم arrow-next
 * خام يشير يميناً والسابق سهم arrow-prev خام يشير يساراً، في الأوضاع
 * الثلاثة).
 *
 * - ONE-SIZE items (the month bar, mds-period-bar — MICRO-R7 §ب): a
 *   single white card of THREE buttons between hairlines — «التالي»
 *   FIRST (the right in RTL), the middle that returns to today, and
 *   «السابق» LAST (the left). The middle is a BUTTON only when `onToday`
 *   is passed (in «الطلبات»: the existing backToToday); without it the
 *   middle is a static label (the DatePicker sheet's month — no dead
 *   buttons). `todayHint` rides under the month («اليوم 27» inside the
 *   current period, «ارجع لليوم» outside — the computed default when
 *   omitted); away from the current period the card carries --away (the
 *   middle tells what it does). The old «الحالية» jump button is GONE in
 *   one-size mode: the middle IS the return. At 320 the grid shrinks the
 *   step columns (minmax(0,48) → ≈40); at 200% the card takes its own
 *   line (min-inline-size 8em). weekArrows: the same card, the arrows
 *   step a week, the right is next.
 * - MULTI-SIZE items: the row exactly as it was (BATCH2 §1.27) — only the
 *   two arrows' direction changed (MICRO-R7): «التالي» first on the right
 *   with arrow-next, «السابق» last on the left with arrow-prev. ONE
 *   control row at size.touch-min, no background (criterion 1): the
 *   period label `label-strong` centered with `expand` 16 at its end,
 *   and — only while the user is OUTSIDE the current period — the compact
 *   secondary jump button «اليوم»/«هذا الأسبوع»/«هذا الشهر» (criterion
 *   2), which fades in and out (motion.fade).
 * - The label is a BUTTON that opens the size sheet (multi-size only):
 *   a SegmentedControl (يوم/أسبوع/شهر) whose press re-anchors the period
 *   on the SAME start and closes, and — only when `items` allows it —
 *   the «فترة مخصصة» row that arms the range mode with its ActionBar
 *   «اعرض الفترة» (§1.27-2: it shows in range mode only). The range grid
 *   itself (MonthGrid, range mode) lands in its own unit and wires in at
 *   the DatePicker composition (4.15) — the same documented interim as
 *   DateQuickChips' sheet (kh16).
 * - Screen reader (§1.27-7): the arrows are named «الشهر السابق» /
 *   «الشهر التالي» (the size's word), the label «الفترة: تشرين الثاني
 *   2026، غيّر الفترة», the bar's middle «11/2026، ارجع لليوم», and every
 *   change announces the new period's SPOKEN form («تشرين الأول 2026»)
 *   through a polite region.
 * - The month shows MM/YYYY and SPEAKS the Levantine name (criterion 3);
 *   the week starts at `weekStart` (criterion 4, م-خ1).
 * - «التالي» disables at `max` (§1.27-4).
 */
import { useMemo, useState, type ReactNode } from 'react';
import { t } from '../../i18n/ar';
import type { ArKey } from '../../i18n/ar';
import { ArrowNextIcon, ArrowPrevIcon, ExpandIcon } from '../../icons';
import {
  currentPeriod,
  epochDays,
  formatPeriod,
  isSamePeriod,
  normalizePeriod,
  parseDateParts,
  periodEnd,
  startOfToday,
  stepPeriod,
} from '../../lib/format-period';
import type { SimpleDate } from '../../lib/format-period';
import { IsolatedText } from '../../lib/isolate';
import { usePress } from '../../lib/use-press';
import { ActionBar } from '../ActionBar/index';
import { Button } from '../Button/index';
import { IconButton } from '../IconButton/index';
import { SegmentedControl } from '../SegmentedControl/index';
import { Sheet } from '../Sheet/index';
import type { PeriodSize, PeriodSwitcherProps, PeriodValue } from './PeriodSwitcher.types';
import './PeriodSwitcher.css';

/** The fixed sizes in their segment order; `custom` is the sheet's own row. */
const FIXED_SIZES: readonly PeriodSize[] = ['day', 'week', 'month'];

export function PeriodSwitcher({
  value,
  items = FIXED_SIZES,
  max,
  weekStart = 0,
  today: todayKey,
  hideJump = false,
  weekArrows,
  onToday,
  todayHint,
  trailing,
  placement = 'inline',
  tight = false,
  cardTitle,
  cardSubtitle,
  onChange,
  className,
  id,
  style,
  ref,
  ...rest
}: PeriodSwitcherProps) {
  const [sheetOpen, setSheetOpen] = useState(false);
  const normalized = normalizePeriod(value, weekStart);
  // #36 (the repair round): the host may pin "today" (WeekStrip's own
  // ISO contract, YYYY-MM-DD) — the format's own-day highlight and the
  // «هذا الشهر» jump's target apply to it. Omitted (or unparseable):
  // the DEVICE CLOCK exactly as before, so no existing host changes.
  const today = useMemo<SimpleDate>(() => {
    if (todayKey !== undefined) {
      const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(todayKey);
      if (m) return { year: +m[1], month: +m[2], day: +m[3] };
    }
    return startOfToday();
  }, [todayKey]);
  const formatted = formatPeriod(normalized, weekStart, today);

  /** «التالي» disables when the next period would pass `max` (§1.27-4).
   *  MICRO-ORDERS-CALENDAR ج3/ج5: in the week-arrows mode the same rule
   *  reads `from` + 7 days — the week step rides the same button. */
  const nextPeriod = stepPeriod(normalized, weekStart, 1);
  const maxDate = parseDateParts(max);
  const weekNextDisabled = (() => {
    if (!weekArrows || maxDate === undefined) return false;
    const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(weekArrows.from);
    if (!iso) return false;
    return epochDays({ year: Number.parseInt(iso[1] ?? '0', 10), month: Number.parseInt(iso[2] ?? '0', 10), day: Number.parseInt(iso[3] ?? '0', 10) }) + 7 > epochDays(maxDate);
  })();
  const nextDisabled = weekArrows
    ? weekNextDisabled
    : maxDate !== undefined && epochDays(periodEnd(nextPeriod)) > epochDays(maxDate);

  /** The jump button: the period of the same size that contains today —
   * a custom range has no defined «الفترة الحالية», so no jump row.
   * MICRO-ORDERS-CALENDAR أ4 (hideJump): the orders calendar stops the
   * jump — «ارجع لليوم» lives in its day-title row (decision 3). */
  const jumpTarget =
    normalized.size === 'day' || normalized.size === 'week' || normalized.size === 'month'
      ? currentPeriod(normalized.size, weekStart, today)
      : undefined;
  const showJump =
    placement === 'inline' && !hideJump && jumpTarget !== undefined && !isSamePeriod(normalized, jumpTarget);

  const classes = ['mds-period-switcher', placement === 'card' ? 'mds-period-switcher--card' : '', tight ? 'mds-period-switcher--tight' : '', className]
    .filter(Boolean)
    .join(' ');

  /* القرار 89 (MICRO-FINANCE-WEEK-1.0 §2.1): رأس البطاقة — سطران
   *  (العنوان الكبير والسطر التحتاني) في البداية، والسهمان في النهاية
   *  وحدهما: بلا زر «الحالية» ولا ورقة الحجم ولا trailing ولا ورقة
   *  حجم (الكلمتان من التطبيق — التسمية ليست زراً). */
  if (placement === 'card') {
    return (
      <div ref={ref} id={id} style={style} className={classes} data-size={normalized.size} data-ds-check="period-switcher" {...rest}>
        <div className="mds-period-card-head">
          {cardTitle !== undefined ? (
            <span key={cardTitle} className="mds-period-card-title mds-type-title-card mds-truncate">
              {/* R3/الفحص 21 (13.21 — جولة المكوّنات البند 3): عنوان الأسبوع «8 إلى 14/11» يحمل تاريخاً فيعزل كما يعزل السطر التحتاني. */}
              {IsolatedText({ text: cardTitle })}
            </span>
          ) : null}
          {cardSubtitle !== undefined ? (
            <span key={cardSubtitle} className="mds-period-card-sub mds-type-label mds-truncate">
              {/* ج7: التواريخ أرقام متساوية العرض بمعزل LTR — نمط
                  التسمية القائم نفسه. */}
              {IsolatedText({ text: cardSubtitle })}
            </span>
          ) : null}
        </div>
        {/* MICRO-R7 (2/09-week-and-month): «اليمين هو التالي، واليسار هو
            السابق، في كل مكان» — التالي أولاً (يمين RTL) بسهم arrow-next
            خام لا يُعكس، والسابع آخر الرأس بسهم arrow-prev. */}
        <IconButton
          label={t(weekArrows ? 'period.srWeekNext' : stepWord(normalized.size, 1))}
          onPress={() => {
            if (weekArrows) weekArrows.onStep(1);
            else onChange?.(nextPeriod);
          }}
          disabled={nextDisabled}
        >
          <ArrowNextIcon size={24} />
        </IconButton>
        <IconButton
          label={t(weekArrows ? 'period.srWeekPrev' : stepWord(normalized.size, -1))}
          onPress={() => {
            if (weekArrows) weekArrows.onStep(-1);
            else onChange?.(stepPeriod(normalized, weekStart, -1));
          }}
        >
          <ArrowPrevIcon size={24} />
        </IconButton>
        {/* §1.27-7: كل تغيير يُعلن الشكل المنطوق بأدب — كما في السطر. */}
        <span className="mds-visually-hidden" aria-live="polite">
          {formatted.spoken}
        </span>
      </div>
    );
  }

  /* MICRO-R7 (2/09-week-and-month §ب — قرار المالك): شريط الحجم الواحد
   *  (mds-period-bar) — بطاقة بيضاء واحدة فيها ثلاثة أزرار بينها خطوط:
   *  «التالي» أول البطاقة على اليمين بسهم arrow-next خام، والوسط يرجع
   *  لليوم (زر حين يُمرَّر onToday، وإلا تسمية ساكنة كما في شهر
   *  DatePicker — لا زر ميت)، و«السابق» آخرها على اليسار بسهم
   *  arrow-prev. بعيد عن الفترة الحالية (--away): الوسط يقول ماذا يفعل.
   *  الأسبوع المطوي (weekArrows): البطاقة نفسها والسهمان ينقلان أسبوعاً
   *  واليمين هو التالي. زر «الحالية» القديم لا مكان له هنا: الوسط هو
   *  الرجوع. الشبكة تنكمش على 320 (minmax(0,48) — السهم نحو 40) وتأخذ
   *  البطاقة سطرها وحدها في خط 200% (min-inline-size 8em من الجذر). */
  if (items.length === 1) {
    const away =
      onToday !== undefined && jumpTarget !== undefined && !isSamePeriod(normalized, jumpTarget);
    const hint =
      onToday === undefined
        ? null
        : todayHint !== undefined
          ? todayHint
          : away
            ? t('period.backToToday')
            : t('period.todayHint', { day: String(today.day) });
    /* النموذج: role="group" aria-label="الشهر" — الصيغة المعرفة من كلمة
     *  الخطوة نفسها («الشهر التالي» ← «الشهر»، و«اليوم التالي» ←
     *  «اليوم»، و«الفترة التالية» ← «الفترة») — بلا كلمة جديدة. */
    const groupLabel = t(stepWord(normalized.size, 1))
      .replace(t('period.nextSuffixM'), '')
      .replace(t('period.nextSuffixF'), '');
    return (
      <div
        ref={ref}
        id={id}
        style={style}
        className={`${classes} mds-period-switcher--bar`}
        data-size={normalized.size}
        data-ds-check="period-switcher"
        {...rest}
      >
        <div
          className={['mds-period-bar', away ? 'mds-period-bar--away' : ''].filter(Boolean).join(' ')}
          role="group"
          aria-label={groupLabel}
        >
          <PeriodBarStep
            label={t(weekArrows ? 'period.srWeekNext' : stepWord(normalized.size, 1))}
            disabled={nextDisabled}
            onPress={() => {
              if (weekArrows) weekArrows.onStep(1);
              else onChange?.(nextPeriod);
            }}
          >
            <ArrowNextIcon />
          </PeriodBarStep>
          {onToday !== undefined ? (
            <PeriodBarNow
              aria={t('period.srNow', { label: formatted.text })}
              monthText={formatted.text}
              hint={hint}
              onPress={onToday}
            />
          ) : (
            <span className="mds-period-bar-now">
              <span className="mds-type-tool-row-month">{IsolatedText({ text: formatted.text })}</span>
            </span>
          )}
          <PeriodBarStep
            label={t(weekArrows ? 'period.srWeekPrev' : stepWord(normalized.size, -1))}
            onPress={() => {
              if (weekArrows) weekArrows.onStep(-1);
              else onChange?.(stepPeriod(normalized, weekStart, -1));
            }}
          >
            <ArrowPrevIcon />
          </PeriodBarStep>
        </div>
        {/* ج6 (MAIN-SCREENS-1.1 §4.1): البلاطة في نهاية الصف كما هي —
            لاصقة بالبطاقة (بلا فجوة الجذر — نموذج x-tools). */}
        {trailing}
        {/* §1.27-7: كل تغيير يُعلن الشكل المنطوق بأدب — كما في السطر. */}
        <span className="mds-visually-hidden" aria-live="polite">
          {formatted.spoken}
        </span>
      </div>
    );
  }

  return (
    <div ref={ref} id={id} style={style} className={classes} data-size={normalized.size} data-ds-check="period-switcher" {...rest}>
      <IconButton
        label={t(weekArrows ? 'period.srWeekNext' : stepWord(normalized.size, 1))}
        onPress={() => {
          if (weekArrows) weekArrows.onStep(1);
          else onChange?.(nextPeriod);
        }}
        disabled={nextDisabled}
      >
        <ArrowNextIcon size={24} />
      </IconButton>
      <PeriodLabelButton
        name={t('period.srName', { spoken: formatted.spoken })}
        text={formatted.text}
        onOpen={() => setSheetOpen(true)}
      />
      <IconButton
        label={t(weekArrows ? 'period.srWeekPrev' : stepWord(normalized.size, -1))}
        onPress={() => {
          if (weekArrows) weekArrows.onStep(-1);
          else onChange?.(stepPeriod(normalized, weekStart, -1));
        }}
      >
        <ArrowPrevIcon size={24} />
      </IconButton>
      {showJump && jumpTarget ? (
        <Button
          variant="secondary"
          mode="canvas"
          size="sm"
          className="mds-period-jump"
          /* The sm visual (44) rides the row's own touch floor (48,
             م3's container rule — QuickActions' secondary zone pattern);
             the REAL region is Button's own pseudo 48-zone (أ17 #23) —
             the rect-based gates can't see a pseudo box, so the drawn
             pill itself is exempt, exactly like QuickActions' secondary. */
          data-ds-exempt=""
          onPress={() => onChange?.(jumpTarget)}
        >
          {t(jumpWord(normalized.size))}
        </Button>
      ) : null}
      {/* ج6 (MAIN-SCREENS-1.1 §4.1): the ONE tile at the row's END — the
          orders strip's view toggle (the app's own IconButton
          secondary: ListBullets / CalendarBlank). */}
      {trailing}
      {/* §1.27-7: every change announces the period's spoken form politely. */}
      <span className="mds-visually-hidden" aria-live="polite">
        {formatted.spoken}
      </span>
      {sheetOpen && items.length > 1 ? (
        <SizeSheet
          value={normalized}
          items={items}
          weekStart={weekStart}
          onResize={(next) => {
            onChange?.(next);
            setSheetOpen(false);
          }}
          onDismiss={() => setSheetOpen(false)}
        />
      ) : null}
    </div>
  );
}

/** MICRO-R7 (2/09 §ب): زرا الشريط — أزرار مسطحة بعقد الضغط الموحد
 *  (usePress: لمس بالإحداثيات ولوحة مفاتيح)، والشكل من :active في
 *  CSS النموذج المنسوخ حرفياً. */
function PeriodBarStep({
  label,
  disabled,
  onPress,
  children,
}: {
  label: string;
  disabled?: boolean;
  onPress: () => void;
  children: ReactNode;
}) {
  const { pressProps } = usePress({ onPress, disabled });
  return (
    <button type="button" className="mds-period-bar-step" aria-label={label} disabled={disabled} {...pressProps}>
      {children}
    </button>
  );
}

/** MICRO-R7 (2/09 §ب): وسط الشريط — الشهر وتحته التلميح، والضغط يرجع
 *  لليوم (زر حي فقط حين يمرر المضيف onToday). */
function PeriodBarNow({
  aria,
  monthText,
  hint,
  onPress,
}: {
  aria: string;
  monthText: string;
  hint: string | null;
  onPress: () => void;
}) {
  const { pressProps } = usePress({ onPress });
  return (
    <button type="button" className="mds-period-bar-now" aria-label={aria} {...pressProps}>
      <span className="mds-type-tool-row-month">{IsolatedText({ text: monthText })}</span>
      {hint !== null ? <span className="mds-period-bar-hint">{hint}</span> : null}
    </button>
  );
}

/** The label in multi-size mode: a real button that opens the size sheet. */
function PeriodLabelButton({
  name,
  text,
  onOpen,
}: {
  name: string;
  text: string;
  onOpen: () => void;
}) {
  const { isPressed, pressProps } = usePress({ onPress: onOpen });
  const classes = [
    'mds-period-label',
    'mds-period-label--button',
    isPressed ? 'mds-period-label--pressed' : '',
  ]
    .filter(Boolean)
    .join(' ');
  return (
    <button type="button" className={classes} aria-label={name} {...pressProps}>
      {/* key = the text: the swap remount replays the fade (motion.fade). */}
      <span key={text} className="mds-period-label-text mds-type-label-strong">
        {/* R3 (check 21): «12/2026» و«06/12 – 12/12» — each date side
            isolated, the dash between them stays in the reading flow. */}
        {IsolatedText({ text })}
      </span>
      <ExpandIcon size={16} className="mds-period-label-icon" />
    </button>
  );
}

/** The size sheet (§1.27-2): the size segments and the custom row. */
function SizeSheet({
  value,
  items,
  weekStart,
  onResize,
  onDismiss,
}: {
  value: PeriodValue;
  items: readonly PeriodSize[];
  weekStart: number;
  onResize: (value: PeriodValue) => void;
  onDismiss: () => void;
}) {
  const [customMode, setCustomMode] = useState(false);
  const segments = FIXED_SIZES.filter((size) => items.includes(size)).map((size) => ({
    value: size,
    label: t(sizeWord(size)),
  }));

  return (
    <Sheet label={t('period.sheetTitle')} onDismiss={onDismiss}>
      {segments.length > 1 ? (
        <SegmentedControl
          label={t('period.sizeGroup')}
          leading={segments}
          value={value.size === 'custom' ? '' : value.size}
          onChange={(next) => {
            // The resized period keeps the SAME start (the grid snaps it:
            // a month start becomes its week's start, and so on).
            onResize(normalizePeriod({ size: next as PeriodSize, start: value.start }, weekStart));
          }}
        />
      ) : null}
      {items.includes('custom') ? <CustomRow armed={customMode} onArm={() => setCustomMode(true)} /> : null}
      {/* §1.27-2: the ActionBar exists in RANGE MODE ONLY. The range grid
          itself (MonthGrid range mode) lands in its own unit and wires in
          at the DatePicker composition (4.15) — until then the bar stays
          armed but disabled, exactly as the spec's «يظهر في وضع المدى
          فقط» words it. */}
      {customMode ? <ActionBar label={t('period.apply')} disabled onPress={() => undefined} leading /> : null}
    </Sheet>
  );
}

/** The «فترة مخصصة» row — the range mode's arm (§1.27-2). */
function CustomRow({ armed, onArm }: { armed: boolean; onArm: () => void }) {
  const { isPressed, pressProps } = usePress({ onPress: onArm });
  const classes = [
    'mds-period-custom',
    armed ? 'mds-period-custom--armed' : '',
    isPressed ? 'mds-period-custom--pressed' : '',
  ]
    .filter(Boolean)
    .join(' ');
  return (
    <button type="button" className={classes} aria-pressed={armed} data-ds-check="period-switcher" {...pressProps}>
      <span className="mds-period-custom-text mds-type-body-strong">{t('period.custom')}</span>
    </button>
  );
}

/** The size's segment word (§1.27-8: يوم، أسبوع، شهر، فترة مخصصة). */
function sizeWord(size: PeriodSize): ArKey {
  if (size === 'day') return 'period.day';
  if (size === 'week') return 'period.week';
  if (size === 'month') return 'period.month';
  return 'period.custom';
}

/** The arrow's accessible word (§1.27-7: «الشهر السابق»/«الشهر التالي»). */
function stepWord(size: PeriodSize, direction: -1 | 1): ArKey {
  if (size === 'day') return direction === -1 ? 'period.srDayPrev' : 'period.srDayNext';
  if (size === 'week') return direction === -1 ? 'period.srWeekPrev' : 'period.srWeekNext';
  if (size === 'month') return direction === -1 ? 'period.srMonthPrev' : 'period.srMonthNext';
  return direction === -1 ? 'period.srCustomPrev' : 'period.srCustomNext';
}

/** The jump button's word (§1.27-2: «اليوم»/«هذا الأسبوع»/«هذا الشهر»). */
function jumpWord(size: PeriodSize): ArKey {
  if (size === 'week') return 'period.thisWeek';
  if (size === 'month') return 'period.thisMonth';
  return 'period.today';
}
