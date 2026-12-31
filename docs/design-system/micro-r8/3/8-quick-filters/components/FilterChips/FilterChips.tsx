/**
 * FilterChips — the horizontally scrolling filter chip row (BRIEF 9.1) +
 * the cells layout and per-cell dropdown menu (DESIGN-STANDARD-4.0
 * ADDENDUM-B, owner decisions 2026-12-13: ب1/ب5/ب6).
 *
 * Default layout (BRIEF 9.1):
 * - Chips are 40 high inside a 48 touch row (9.1: 40 داخل لمس 48), full
 *   radius, 16 inline padding, 8 between them; the label type is `label`
 *   (14/20) and the selected one `label-strong`.
 * - Unselected: white with a 1px surface-edge border. Selected:
 *   brand-anchor fill, on-anchor text and a ✓ 16 (SelectedIcon) —
 *   selection is never color alone (23.2).
 * - The row scrolls horizontally with NO arrows and NO edge fades
 *   (gradients are banned); the scrollbar is hidden. The next chip peeks
 *   at least 24px at first render and the end padding is 16 (23.16).
 * - Press: surface-pressed background (23.2), no scale, no ripple; the
 *   press cancels when the pointer moves more than 8px (lib/use-press).
 *   Focus ring 2px brand-text offset 2, :focus-visible only.
 * - Multi-select: tapping a chip toggles it in the value array; the app
 *   owns the selection (BRIEF 11). The row is a labelled group and each
 *   chip an aria-pressed button (23.17).
 *
 * Cells layout `layout="cells"`† (ADDENDUM-B 1أ, P4.1 + 13-market):
 * - Four content-width cells in ONE row, gap layout.chip-gap (8), NO
 *   horizontal scroll; each is a WHITE CARD — surface fill with its
 *   hairline surface-edge border and radius-md 12 (13-market .cl
 *   button) — size.filter-cell (56) high with
 *   layout.filter-cell-padding (8) inline padding.
 * - Two lines: the filter name in `caption` + text-secondary with a
 *   caret at the end (the spec's 12 is not a token size — the
 *   coordinator ruled the smallest token icon size 14 rides; see
 *   README), and under it the value in `label-strong` or «الكل».
 *   The caret hides when the cell's inner width drops below 56 (K1.2's
 *   hide pattern, the 320 case).
 * - Every cell carries the arrow (أمر المالك 26/12: سهم في كل خلية
 *   تفتح قائمة أو ورقة — كل خلية تفتح أحدهما؛ النموذج 13-market
 *   S05/S07–S10 يحمله في الخلايا كلها).
 * - Chosen cell (S07 .on): brand-anchor fill AND border, the name line
 *   on-anchor-secondary (#A8C4C9) and the value on-anchor (#fff);
 *   value one line then «…» (Y7). NO «✕» in the cell — clearing
 *   happens through the menu's first option «أي…» (1ج).
 * - Open cell (S08 .op): the 2px field-focus brand-text border with the
 *   inline padding giving back its pixel — the text holds its place.
 * - More than 4 filters: the first 3 cells + «كل الفلاتر · {N}» — a
 *   filter is never hidden by scroll.
 * - 200% text scale: when a cell's width can't hold the name, the row
 *   becomes two columns in two rows (the ListingCard container check).
 *
 * The per-cell `menu`† (ADDENDUM-B 1ج — single select, ≤ 15 options):
 * - Opens BELOW the cell with an 8 gap, aligned to the cell's start;
 *   width max(cell, size.menu-min-width 200), shifted to stay in the
 *   screen margin; opens ABOVE when it can't fit below.
 * - surface fill, border.hairline surface-edge, elevation.float,
 *   radius.md, layer.sheet; rows size.row-plain (56): `body` value line
 *   + optional `caption` line; the chosen one `body-strong` + selected 20.
 * - Up to quality.menu-visible-rows (8) rows visible, the rest scrolls
 *   inside, half the 9th row visible to say it scrolls.
 * - First option is ALWAYS «أي…» — the clear. Choosing closes at once
 *   (no «طبّق», O-02). Outside press, system back and Escape close —
 *   and the outside press does NOT press what sits under it. Focus
 *   moves to the chosen option at open, back to the cell at close.
 * - Motion: opacity + 0.96→1 scale from the cell, motion.duration.sm;
 *   close motion.exit.sm; reduced motion: opacity only. 200% text
 *   scale: if taller than 70% of the screen, the same content renders
 *   in a bottom sheet.
 * - Android back: the APP owns the history entry (K1.3 — SidePanel's
 *   contract); more than quality.menu-max-options (15) options renders
 *   NO menu (P4.1 — the sheet path belongs to the app).
 * - No new `Menu` component: the dropdown lives inside FilterChips
 *   (owner decision ب1).
 */
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode, Ref } from 'react';
import { usePress } from '../../lib/use-press';
import { SelectedIcon, ExpandIcon, FiltersIcon, ForwardIcon } from '../../icons';
import { IconButton } from '../IconButton/index';
import { tokens } from '../../tokens/tokens';
import { t } from '../../i18n/ar';
import type { ChipOption, FilterCell, FilterCellMenu, FilterMenuOption } from './FilterChips.types';
import type { FilterChipsProps } from './FilterChips.types';
import './FilterChips.css';

const MENU_MAX = tokens.quality['menu-max-options'];

export function FilterChips({
  leading,
  value,
  onChange,
  disabled = false,
  label,
  layout,
  cells,
  allLabel,
  allFiltersLabel,
  appliedCount,
  onAllFilters,
  onCellOpen,
  onChipOpen,
  counter,
  trailing,
  className,
  id,
  style,
  ref,
  ...rest
}: FilterChipsProps) {
  if (layout === 'cells') {
    if (allLabel === undefined) {
      throw new Error('FilterChips: layout="cells" requires allLabel.');
    }
    return (
      <CellsRow
        ref={ref}
        cells={cells ?? []}
        value={value}
        onChange={onChange}
        disabled={disabled}
        label={label}
        allLabel={allLabel}
        allFiltersLabel={allFiltersLabel}
        appliedCount={appliedCount}
        onAllFilters={onAllFilters}
        onCellOpen={onCellOpen}
        className={className}
        id={id}
        style={style}
        rest={rest}
      />
    );
  }
  // M-08 §2.2.3 — سطر المختار/الفلاتر المطبقة: رقائق تُزال بضغطها،
  // تنكسر أسطراً ولا تتمرر. الخيار الثالث، قبل مسار الشريط الافتراضي.
  if (layout === 'applied') {
    return (
      <AppliedRow
        ref={ref}
        leading={leading}
        value={value}
        onChange={onChange}
        disabled={disabled}
        label={label}
        trailing={trailing}
        className={className}
        id={id}
        style={style}
        rest={rest}
      />
    );
  }
  // القرار 75(و): شريط الاختصارات — روابط بلا حالة، حتى 6 فقط (ما
  // منحه المالك لصف الاختصارات وحده؛ أكثر من ذلك يبقى صف الفلاتر).
  if (layout === 'links' && leading.length > 6) {
    throw new Error('FilterChips: layout="links" is for up to 6 quick links (the links cap of decision 75 links).');
  }
  const toggle = (chipValue: string) => {
    const next = value.includes(chipValue)
      ? value.filter((v) => v !== chipValue)
      : [...value, chipValue];
    onChange(next);
  };

  // 79(…) / القسم 3 + ف20: الصف الواحد الذي يتمرر صار عقد الشريط
  // نفسه — «سطر واحد يتحرك أفقياً، بلا شريط تمرير، ولا لفّ على
  // سطرين» — فالشريطان (الفلاتر ذو الحالة، والاختصارات بلا حالة)
  // نفس الآلة: حافة ظاهرة ≥ scroll-peek-min وبلا لف. الروابط تبقى
  // بلا رقاقة عدّاد (لا فلاتر تُعدّ).
  return (
    <Strip
      ref={ref}
      leading={leading}
      value={value}
      disabled={disabled}
      label={label}
      toggle={toggle}
      links={layout === 'links'}
      counter={layout === 'links' ? undefined : counter}
      appliedCount={appliedCount}
      onAllFilters={onAllFilters}
      onChipOpen={onChipOpen}
      className={className}
      id={id}
      style={style}
      rest={rest}
    />
  );
}

/** الشريط (75و ثم 79/القسم 3 + ف20): الرقاقات في صف واحد يتمرر —
 *  الصف الواحد صار عقد كل شريط الفلاتر نفسه (إلغاء التفاف القرار 65
 *  هنا: «سطر واحد يتحرك أفقياً... لا لفّ على سطرين»)، وبضمان الطرف
 *  الظاهر: إن كان القطع الطبيعي عند حافة الشريط أقل من
 *  layout.scroll-peek-min يزحزح الشريط تمريره بمقدار الناقص فقط،
 *  والرقاقة الأولى تستوعب الزحزحة في حشوتها الافتتاحية
 *  (`--peek-lead`: chip-padding + scroll-peek-min) فلا يُقصّ نصها أبداً —
 *  الحشوة الظاهرة تبقى ≥ حشوة الرقاقة نفسها. القياس بعد التخطيط
 *  وعند كل تغيير مقاس (ResizeObserver) وبعد تحميل الخطوط، والتنفيذ
 *  غائب في بيئات بلا تخطيط (jsdom: scrollWidth = 0 فلا شيء يُزحزح).
 *  `links` = صف الاختصارات بلا حالة (75و كما كان)؛ وإلا فهو صف
 *  الفلاتر: رقاقات تحديد وفتح + رقاقة العدّاد الأخيرة إن مرّرت. */
function Strip({
  leading,
  value,
  disabled,
  label,
  toggle,
  links,
  counter,
  appliedCount,
  onAllFilters,
  onChipOpen,
  className,
  id,
  style,
  rest,
  ref,
}: {
  leading: readonly ChipOption[];
  value: readonly string[];
  disabled?: boolean;
  label: string;
  toggle: (v: string) => void;
  links: boolean;
  counter?: { label: string };
  appliedCount?: number;
  onAllFilters?: () => void;
  onChipOpen?: (chip: ChipOption) => void;
  className?: string;
  id?: string;
  style?: CSSProperties;
  rest: Record<string, unknown>;
  ref?: Ref<HTMLDivElement>;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const setRefs = (el: HTMLDivElement | null) => {
    rowRef.current = el;
    if (typeof ref === 'function') ref(el);
    else if (ref && typeof ref === 'object') ref.current = el;
  };

  const guaranteePeek = () => {
    const row = rowRef.current;
    if (!row) return;
    const peek = tokens.layout['scroll-peek-min'];
    const gap = tokens.layout['chip-gap'];
    const first = row.querySelector<HTMLElement>(':scope > .mds-filter-chip');
    if (!first || row.scrollWidth <= row.clientWidth + 1) {
      if (first) first.classList.remove('mds-filter-chip--peek-lead');
      row.scrollLeft = 0;
      return;
    }
    // حجز سعة الزحزحة أولاً (الحشوة الافتتاحية للرقاقة الأولى: peek+gap
    // — الحد الأقصى الممكن حسابياً 24+8) ثم القياس على التخطيط الجديد.
    first.classList.add('mds-filter-chip--peek-lead');
    const r = row.getBoundingClientRect();
    const rtl = getComputedStyle(row).direction === 'rtl';
    const rects = [...row.querySelectorAll<HTMLElement>(':scope > .mds-filter-chip')]
      .map((c) => c.getBoundingClientRect());
    // الرقاقة العابرة: ما ينطبق على حافة الفيض من الصف — واحدة على الأكثر
    // (المتتالية التي بعدها خارجاً بالكلية).
    const cross = rects.filter((ri) => (rtl ? ri.left < r.left - 1 && ri.right > r.left
                                           : ri.right > r.right + 1 && ri.left < r.right))[0];
    // الجولة دلتا لا كتابة مطلقة: الضمان يُعاد (خط 200% عبر مراقبة
    // الرقاقات نفسها، وتحميل الخطوط، وكل تغيير مقاس) — والجولتان
    // المتتاليتان كانتا تلغيان بعضهما: الأولى تزحزح إلى peek والثانية
    // تقرأ الحافة محققة فتحسب nudge=0 وتكتب scrollLeft=0 فتُبطل
    // الضمان كله (كشفه المسبار: 19.8 على ويبكِت بخط 200%). الحافة
    // المحققة تُترك كما هي، والمطلوب يُزحزح من الموضع الحالي.
    if (cross) {
      const visible = rtl ? cross.right - r.left : r.right - cross.left;
      if (visible >= peek - 0.5) return;
      const nudge = Math.ceil(peek - visible);
      row.scrollLeft = row.scrollLeft + (rtl ? -nudge : nudge);
    } else {
      const inside = rects.filter((ri) => (rtl ? ri.left >= r.left && ri.right <= r.right
                                               : ri.left >= r.left && ri.right <= r.right));
      const last = inside[inside.length - 1];
      const s = last ? (rtl ? last.left - r.left : r.right - last.right) : 0;
      const nudge = Math.ceil(Math.min(peek + s, peek + gap));
      row.scrollLeft = row.scrollLeft + (rtl ? -nudge : nudge);
    }
  };

  /* MICRO-R8-3 — صف الاختصارات (`links`): زر ثابت عند آخر الصف ما دام
   * بعده شيء، فلا يتوقف الأمر على أين تُقطع الكلمة. مكانه محجوز ما دام
   * الصف أطول من الشاشة، فلا يقفز شيء حين يختفي في آخر الصف. */
  const [slot, setSlot] = useState(false);
  const [more, setMore] = useState(false);
  const readMore = () => {
    const row = rowRef.current;
    if (!row) return;
    // آخر رقاقة تحمل حشوة نهاية القائمة: ليست محتوى مخفياً.
    const left = row.scrollWidth - row.clientWidth - Math.abs(row.scrollLeft);
    setMore(left > tokens.layout['chip-padding'] + 1);
  };
  /* التوزيع: إن وقع آخر الصف في الفراغ بين رقاقتين، تتسع المسافات قليلاً
   * فتُقطع الرقاقة الأخيرة. لا تمرير، ولا قصّ للأولى، ولا توسيع لها. */
  const spreadLinks = () => {
    const row = rowRef.current;
    if (!row || !row.parentElement) return;
    const gap = tokens.layout['chip-gap'];
    const peek = tokens.layout['scroll-peek-min'];
    const chips = [...row.querySelectorAll<HTMLElement>(':scope > .mds-filter-chip')];
    const first = chips[0];
    if (!first) return;
    row.style.removeProperty('--strip-spread');
    first.style.removeProperty('padding-inline-end');
    const widths = chips.map((c) => c.offsetWidth);
    const total = widths.reduce((a, b) => a + b, 0) + gap * (chips.length - 1);
    setSlot(total > row.parentElement.clientWidth + 1);
    const room = row.clientWidth;
    if (total > room + 1) {
      let end = 0;
      let inside = 0;
      while (inside < widths.length && end + widths[inside]! <= room + 1) {
        end += widths[inside]! + gap;
        inside += 1;
      }
      // `end` = بداية الرقاقة التالية. ظاهرها أقل من الحد: ادفع التي قبلها.
      if (inside > 0 && room - end < peek) {
        const push = room - (end - gap) + gap;
        if (inside > 1) row.style.setProperty('--strip-spread', `${push / (inside - 1)}px`);
      }
    }
    readMore();
  };
  const settle = links ? spreadLinks : guaranteePeek;
  const showMore = () => {
    const row = rowRef.current;
    if (!row) return;
    const rtl = getComputedStyle(row).direction === 'rtl';
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const step = row.clientWidth - tokens.size['touch-min'];
    row.scrollBy({ left: rtl ? -step : step, behavior: reduced ? 'auto' : 'smooth' });
  };

  const settleRef = useRef(settle);
  useLayoutEffect(() => {
    settleRef.current = settle;
  });
  useLayoutEffect(() => {
    settleRef.current();
  }, [leading, value, slot]);
  useEffect(() => {
    const row = rowRef.current;
    if (!row || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => requestAnimationFrame(() => settleRef.current()));
    ro.observe(row);
    // خط 200% (79/القسم 3): صندوق الصف نفسه لا يتغير حين يكبر الجذر —
    // رقاقاته تتغير. مراقبة الرقاقات نفسها تعيد الضمان عند كل تغيير
    // مقاس يغير التخطيط (المسبار كشف حافة 4px على خط 200% قبلها).
    for (const chip of row.querySelectorAll(':scope > .mds-filter-chip')) {
      ro.observe(chip);
    }
    const fonts = (document as Document & { fonts?: { ready: Promise<unknown> } }).fonts;
    if (fonts) void fonts.ready.then(() => settleRef.current());
    return () => ro.disconnect();
  }, []);

  const row = (
    <div
      ref={setRefs}
      id={id}
      style={style}
      className={['mds-filter-chips', links ? 'mds-filter-chips--links' : '', className].filter(Boolean).join(' ')}
      role="group"
      aria-label={label}
      data-ds-check="filter-chips"
      {...rest}
      onScroll={links ? readMore : undefined}
    >
      {leading.map((chip) => (
        <Chip
          key={chip.value}
          chip={chip}
          selected={value.includes(chip.value)}
          disabled={disabled || chip.disabled === true}
          onToggle={toggle}
          onChipOpen={onChipOpen}
        />
      ))}
      {counter ? (
        <CounterChip
          label={counter.label}
          count={appliedCount ?? 0}
          disabled={disabled === true}
          onPress={onAllFilters}
        />
      ) : null}
    </div>
  );
  if (!links) return row;
  return (
    <div className="mds-filter-strip">
      {row}
      {slot ? (
        <span className={['mds-filter-strip-more', more ? '' : 'mds-filter-strip-more--end'].filter(Boolean).join(' ')}>
          <IconButton label={t('filterChips.more')} onPress={showMore}>
            <ForwardIcon size={20} />
          </IconButton>
        </span>
      ) : null}
    </div>
  );
}

/** One chip button — the variant decides the anatomy (79/القسم 3 + ف12):
 *  `toggle` (default): the ✓ 16 at the start when selected, NO arrow,
 *  and the press toggles the row's value array (unchanged).
 *  `select`: the caret at the END, the VALUE rides after choosing
 *  (`selectedLabel`), and the press OPENS the host's list — the row
 *  never toggles a select chip. */
function Chip({
  chip,
  selected,
  disabled,
  onToggle,
  onChipOpen,
}: {
  chip: ChipOption;
  selected: boolean;
  disabled: boolean;
  onToggle: (value: string) => void;
  onChipOpen?: (chip: ChipOption) => void;
}) {
  const isSelect = chip.variant === 'select';
  const chosen = isSelect && chip.selectedLabel !== undefined;
  const chipSelected = isSelect ? chosen === true : selected;
  const { isPressed, pressProps } = usePress({
    onPress: () => {
      // ف12: the select chip OPENS — the toggle path belongs to the
      // toggle variant alone. The host owns the list/sheet (M-05/M-06/M-08).
      if (isSelect) onChipOpen?.(chip);
      else onToggle(chip.value);
    },
    disabled,
  });
  const classes = [
    'mds-filter-chip',
    chipSelected ? 'mds-filter-chip--selected' : '',
    isPressed ? 'mds-filter-chip--pressed' : '',
    isSelect && chip.open ? 'mds-filter-chip--open' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type="button"
      className={classes}
      aria-pressed={isSelect ? undefined : selected === true}
      disabled={disabled}
      // The 48-high row (with its 4 block padding) is the touch zone; the
      // chip visual height is 40 (9.1) — the documented exemption pattern
      // of Button sm inside its 48 row (23.3).
      data-ds-exempt={disabled ? undefined : ''}
      {...pressProps}
    >
      {chipSelected && !isSelect ? (
        <SelectedIcon size={16} className="mds-filter-chip-check" />
      ) : null}
      <span className="mds-filter-chip-label">{isSelect && chip.selectedLabel !== undefined ? chip.selectedLabel : chip.label}</span>
      {isSelect ? (
        // ف12: the arrow means «opens a list» alone — and rotates 180°
        // while that list is open (motion.duration.xs, FilterChips.css).
        // §3 names CaretDown 12 which is not a token size — the smallest
        // token size rides (14), the coordinator's own caret ruling.
        <ExpandIcon size={14} className="mds-filter-chip-caret" aria-hidden="true" />
      ) : null}
    </button>
  );
}

/** رقاقة العدّاد (79/القسم 3): آخر رقاقة في الشريط — أيقونة الفلاتر
 *  16 مع «الفلاتر»، وبعد التطبيق «الفلاتر · N» بشكل المختار؛ تفتح
 *  شاشة الفلاتر الكاملة (M-06) عبر onAllFilters — لا تُعدّ ولا
 *  تُبدّل قيمة الصف أبداً. */
function CounterChip({
  label,
  count,
  disabled,
  onPress,
}: {
  label: string;
  count: number;
  disabled: boolean;
  onPress?: () => void;
}) {
  const applied = count > 0;
  const { isPressed, pressProps } = usePress({ onPress: () => onPress?.(), disabled });
  const classes = [
    'mds-filter-chip',
    applied ? 'mds-filter-chip--selected' : '',
    isPressed ? 'mds-filter-chip--pressed' : '',
    'mds-filter-chip--counter',
  ]
    .filter(Boolean)
    .join(' ');
  return (
    <button
      type="button"
      className={classes}
      aria-pressed={applied === true}
      disabled={disabled}
      data-ds-exempt={disabled ? undefined : ''}
      {...pressProps}
    >
      <FiltersIcon size={16} className="mds-filter-chip-counter-icon" aria-hidden="true" />
      <span className="mds-filter-chip-label">{applied ? `${label} · ${count}` : label}</span>
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* layout="applied"† (M-08 §2.2.3 — سطر الفلاتر المطبقة/المختار).      */
/* ------------------------------------------------------------------ */

/** The applied-values row: one «label ✕» chip per applied value — its
 *  press REMOVES it from the row's own value array. The row wraps onto
 *  more lines («ينكسر أسطراً ولا يتمرر») — a summary being removed, not
 *  a filter being toggled, so the wrapping of decision 65 stays in
 *  force here: nothing may hide an applied value. The row's own block
 *  spacing belongs to the host (the sheet's own rhythm), exactly as
 *  the hand-drawn simulation it replaces measured. */
function AppliedRow({
  leading,
  value,
  onChange,
  disabled,
  label,
  trailing,
  className,
  id,
  style,
  rest,
  ref,
}: {
  leading: readonly ChipOption[];
  value: readonly string[];
  onChange: (values: string[]) => void;
  disabled: boolean;
  label: string;
  trailing?: ReactNode;
  className?: string;
  id?: string;
  style?: CSSProperties;
  rest: Record<string, unknown>;
  ref?: Ref<HTMLDivElement>;
}) {
  const remove = (chipValue: string) => {
    onChange(value.filter((v) => v !== chipValue));
  };
  return (
    <div
      ref={ref}
      id={id}
      style={style}
      className={['mds-filter-chips', 'mds-filter-chips--applied', className]
        .filter(Boolean)
        .join(' ')}
      role="group"
      aria-label={label}
      data-ds-check="filter-chips"
      {...rest}
    >
      {leading.map((chip) => (
        <AppliedChip
          key={chip.value}
          chip={chip}
          disabled={disabled || chip.disabled === true}
          onRemove={remove}
        />
      ))}
      {trailing}
    </div>
  );
}

/** One applied chip — «label ✕». The ✕ rides INSIDE the label's own
 *  text (M-08 §2.2.3's literal «عمان ✕»), so it truncates with the
 *  label under the 200 cap and never renders as a separate glyph box;
 *  the accessible name is the REMOVE verb plus the value («أزل عمان»)
 *  — the press's own meaning, per 23.17. */
function AppliedChip({
  chip,
  disabled,
  onRemove,
}: {
  chip: ChipOption;
  disabled: boolean;
  onRemove: (value: string) => void;
}) {
  const { isPressed, pressProps } = usePress({
    onPress: () => onRemove(chip.value),
    disabled,
  });
  const classes = [
    'mds-filter-chip',
    'mds-filter-chip--applied-chip',
    isPressed ? 'mds-filter-chip--pressed' : '',
  ]
    .filter(Boolean)
    .join(' ');
  return (
    <button
      type="button"
      className={classes}
      aria-label={`${t('filter.remove')} ${chip.label}`}
      disabled={disabled}
      data-ds-exempt={disabled ? undefined : ''}
      {...pressProps}
    >
      <span className="mds-filter-chip-label">{chip.label} ✕</span>
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* layout="cells"† (ADDENDUM-B 1أ) + the per-cell menu† (1ج).          */
/* ------------------------------------------------------------------ */

type CellsRowProps = {
  ref?: React.Ref<HTMLDivElement>;
  cells: readonly FilterCell[];
  value: readonly string[];
  onChange: (values: string[]) => void;
  disabled: boolean;
  label: string;
  allLabel: string;
  allFiltersLabel?: string;
  appliedCount?: number;
  onAllFilters?: () => void;
  onCellOpen?: (cell: FilterCell) => void;
  className?: string;
  id?: string;
  style?: CSSProperties;
  rest: Record<string, unknown>;
};

function CellsRow({
  ref,
  cells,
  value,
  onChange,
  disabled,
  label,
  allLabel,
  allFiltersLabel,
  appliedCount,
  onAllFilters,
  onCellOpen,
  className,
  id,
  style,
  rest,
}: CellsRowProps) {
  // >4 filters: first 3 + «كل الفلاتر · N» (1أ). A filter is never
  // hidden by scroll; the count rides the app's own applied set.
  const over = cells.length > 4;
  const visible = over ? cells.slice(0, 3) : cells;
  const [open, setOpen] = useState<string | null>(null);
  const rowRef = useRef<HTMLDivElement | null>(null);

  const choose = (cell: FilterCell, optionValue: string) => {
    // Single select per cell (ب6): the chosen option replaces the cell's
    // previous choice; other cells keep theirs. The clear option ('')
    // removes the cell from the applied set.
    if (optionValue === '') {
      onChange(value.filter((v) => v !== cell.value));
      cell.menu?.onClear?.();
    } else {
      onChange([...value.filter((v) => v !== cell.value), optionValue]);
    }
    setOpen(null);
  };

  return (
    <div
      ref={(node) => {
        rowRef.current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref) (ref as { current: HTMLDivElement | null }).current = node;
      }}
      id={id}
      style={style}
      className={['mds-filter-cells', className].filter(Boolean).join(' ')}
      role="group"
      aria-label={label}
      data-ds-check="filter-chips-cells"
      {...rest}
    >
      {visible.map((cell, index) => (
        <Cell
          /* The key is the CELL'S OWN IDENTITY, never its (selected)
             value: hosts like the sim's adminDocs rebuild the array
             with `status:تنتهي قريباً` as the value on choose — a value
             key would remount the cell and the close-time focus return
             (cellRef.focus()) would land on a dead node (check 46's
             focus-restored). The index is the one identity that
             survives a value swap; cells themselves are static within
             a screen (the app owns the array). */
          key={`cell-${index}`}
          cell={cell}
          selectedValue={value.find((v) => v === cell.value) ?? null}
          selectedLabel={cell.selectedLabel}
          allLabel={allLabel}
          disabled={disabled || cell.disabled === true}
          open={open === cell.value}
          onOpenChange={(next) => setOpen(next ? cell.value : null)}
          onChoose={(optionValue) => choose(cell, optionValue)}
          onCellOpen={onCellOpen}
        />
      ))}
      {over && allFiltersLabel ? (
        <AllFiltersCell
          label={allFiltersLabel}
          count={appliedCount ?? 0}
          allZeroLabel={allLabel}
          disabled={disabled}
          onPress={onAllFilters}
        />
      ) : null}
    </div>
  );
}

/** One filter cell: two lines, the caret, and its dropdown. */
function Cell({
  cell,
  selectedValue,
  selectedLabel,
  allLabel,
  disabled,
  open,
  onOpenChange,
  onChoose,
  onCellOpen,
}: {
  cell: FilterCell;
  selectedValue: string | null;
  selectedLabel?: string;
  allLabel: string;
  disabled: boolean;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onChoose: (optionValue: string) => void;
  onCellOpen?: (cell: FilterCell) => void;
}) {
  const { isPressed, pressProps } = usePress({
    onPress: () => {
      // P4.1 جدول 1ب (#107): a cell WITH a within-15 menu still opens
      // its own dropdown alone (owner decision, untouched). A cell
      // WITHOUT one (no menu, or > 15 options) fires onCellOpen so the
      // app opens the filter's SHEET (M-05 / M-08) — never a dead press.
      if (canOpen) onOpenChange(!open);
      else onCellOpen?.(cell);
    },
    disabled,
  });
  const cellRef = useRef<HTMLButtonElement | null>(null);
  const menu = cell.menu;
  // P4.1: more than quality.menu-max-options (15) → no dropdown; a cell
  // without `menu` has no dropdown either — both instead fire
  // onCellOpen (1ب: the sheet path is the app's, chosen by what the
  // filter needs — multi/count → M-05, many/search → M-08).
  const canOpen = !disabled && menu !== undefined && menu.options.length <= MENU_MAX;
  const chosen = selectedValue !== null;
  if (cell.shortLabel !== undefined && cell.selectedLabel === undefined) {
    throw new Error('FilterChips: shortLabel needs its full name — set selectedLabel too (the reader hears it).');
  }
  const name = cell.label;
  // «كل الفلاتر» as a manual cell (السوق 2.0 §2.1/S05 — البند 221): not
  // a filter of its own — opens the destination, so it never reads
  // «الكل» after its name and carries the --all contract marker
  // (check 46 skips it: «خلية كل الفلاتر وحدها تفتح الشاشة الكاملة»).
  const isAllCell = cell.all === true;
  // The accessible name joins through the dictionary's own list separator
  // (24.2: no Arabic literal inside the component).
  const accessibleName = isAllCell
    ? name
    : chosen && selectedLabel
    ? [name, selectedLabel].join(t('sr.listSeparator'))
    : [name, allLabel].join(t('sr.listSeparator'));
  const classes = [
    'mds-filter-cell',
    isAllCell ? 'mds-filter-cell--all' : '',
    chosen ? 'mds-filter-cell--selected' : '',
    isPressed ? 'mds-filter-cell--pressed' : '',
    open ? 'mds-filter-cell--open' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <button
        ref={cellRef}
        type="button"
        className={classes}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={accessibleName}
        data-ds-check={isAllCell ? 'filter-cell-all' : 'filter-cell'}
        {...pressProps}
      >
        <span className="mds-filter-cell-name">
          <span className="mds-filter-cell-name-text">{name}</span>
          {/* أمر المالك 26/12 (خلية الفلتر): سهم في كل خلية تفتح قائمة أو
              ورقة — كل خلية تفتح أحدهما (القائمة داخلها حين menu ≤ 15،
              وإلا onCellOpen فورقة التطبيق)، والنموذج 13-market S05/S07–S10
              يحمل السهم في الخلايا كلها. نص ADDENDUM-B يسمّي 12، وهو ليس
              مقاس رمز — أصغر مقاسات الرموز، 14، يسري (حكم المنسق
              2026-12-13)؛ ويدور 180° والقائمة مفتوحة (--open). */}
          <ExpandIcon size={14} className="mds-filter-cell-caret" aria-hidden="true" />
        </span>
        <span className="mds-filter-cell-value">
          {/* MICRO-CARS-1.0: the cell's VISIBLE line is the short name
              (the cell is 76 wide on 360) — the reader hears the FULL
              name through accessibleName above. */}
          {chosen && cell.shortLabel ? cell.shortLabel : chosen && selectedLabel ? selectedLabel : allLabel}
        </span>
      </button>
      {canOpen && open ? (
        <CellMenu
          cellRef={cellRef}
          menu={menu}
          selectedValue={selectedValue}
          onChoose={onChoose}
          onClose={() => onOpenChange(false)}
        />
      ) : null}
    </>
  );
}

/** The dropdown (ADDENDUM-B 1ج) — lives inside FilterChips, not a Menu. */
function CellMenu({
  cellRef,
  menu,
  selectedValue,
  onChoose,
  onClose,
}: {
  cellRef: React.RefObject<HTMLButtonElement | null>;
  menu: FilterCellMenu;
  selectedValue: string | null;
  onChoose: (optionValue: string) => void;
  onClose: () => void;
}) {
  const menuRef = useRef<HTMLDivElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  const [placement, setPlacement] = useState<{ left: number; block: number; above: boolean } | null>(null);
  const [sheet, setSheet] = useState(false);

  // MICRO-MARKET-2.0 §2.2 + MICRO-CARS-1.0 (decision 90): the fixed-width
  // menus — standard 216 (the market's filters) and wide 288 (the car
  // types, on every size). Unset keeps the current content-sized form.
  // البند 205: الاسم size لا width — عرض حر ممنوع في 23.18، وصنف
  // مغلق على 'standard' | 'wide' كما size في Sheet.
  const menuSize = menu.size;
  const fixedWidth = menuSize === 'wide'
    ? tokens.size['menu-width-wide']
    : menuSize === 'standard'
      ? tokens.size['menu-width']
      : null;

  // Position: below the cell +8 aligned to its start, at least
  // size.menu-min-width (200) and shifted to stay inside the screen
  // margin; ABOVE the cell when it can't fit below (1ج).
  useLayoutEffect(() => {
    const cell = cellRef.current;
    const container = menuRef.current;
    if (!cell || !container) return;
    const cr = cell.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const margin = tokens.layout['screen-margin-phone'];
    const minWidth = tokens.size['menu-min-width'];
    const gap = tokens.layout['chip-gap'];
    /* The menu's OWN content width joins the calculation: the dropdown is
     * content-sized (its captions can make it far wider than the 200
     * minimum — the 200% font probe caught «من»'s menu overflowing the
     * screen's far edge by 112px). The box is measured in this very
     * layout pass — it already renders hidden (--placing) with its final
     * natural width, and its CSS max-width caps it inside the screen.
     * A fixed width rides alone: the token's own value IS the width. */
    const width = fixedWidth ?? Math.max(cr.width, minWidth, container.offsetWidth);
    /* 1ج + أمر المنسق (الجزء 1 بند 3): القائمة تفتح تحت زرها ومن
     * حافته — حافة البداية. الحساب القديم كان يجمع حسابًا فيزيائيًا
     * على cr.left ثم يكتبه في insetInlineStart (خاصية منطقية تنعكس
     * في RTL) فانعكست القائمة: قائمة «من» تفتح أقصى اليسار وزرها
     * أقصى اليمين، و«السيارة» بالعكس. الآن: في RTL حافة القائمة
     * اليمنى = حافة الخلية اليمنى وتمتد يسارًا محصورة في الهامش،
     * وفي LTR كما كان (حافة يسرى إلى يسرى). والكتابة فيزيائية
     * (left) لأن القيمة محسوبة باتجاه المستند نفسه. §2.2: الإزاحة
     * بقدر ما يلزم فقط حتى هامش 16 — لا حساب من يسار الشاشة أبداً. */
    const rtl = (cell.ownerDocument.documentElement.dir || 'ltr') === 'rtl';
    let left: number;
    if (rtl) {
      let right = Math.min(cr.right, vw - margin);
      if (right - width < margin) right = Math.min(vw - margin, margin + width);
      left = right - width;
    } else {
      left = cr.left;
      if (left + width > vw - margin) left = Math.max(margin, vw - margin - width);
    }
    const roomBelow = vh - cr.bottom;
    const height = container.offsetHeight;
    const above = roomBelow < height + gap && cr.top > height + gap;
    const block = above ? vh - cr.top + gap : cr.bottom + gap;
    setPlacement({ left, block, above });
    // 200% text scale: taller than 70% of the screen → the same
    // content in a bottom sheet (1ج) — the CONTENT-SIZED form alone;
    // the fixed-width menus never sheet: MICRO-CARS-1.0 «على شاشة أقصر
    // تتمرر القائمة داخلها» — the list scrolls inside, capped below
    // (the cap writes on the list itself right under this).
    setSheet(fixedWidth === null && height > vh * 0.7);
    if (fixedWidth !== null && listRef.current) {
      // The last option 16 before the screen's edge (MICRO-CARS-1.0):
      // the list caps to what's left below the cell — the menu scrolls
      // INSIDE, everything stays reachable, and the natural cap of
      // quality.menu-visible-rows stays for the content-sized form.
      const available = Math.max(0, vh - cr.bottom - gap - margin);
      listRef.current.style.maxHeight = `${Math.min(
        available,
        parseFloat(getComputedStyle(listRef.current).maxHeight) || available,
      )}px`;
    }
  }, [cellRef, menu, fixedWidth]);

  // Focus lands on the chosen option at OPEN (1ج) — AFTER the placement
  // pass: the menu renders its first frame visibility:hidden (--placing)
  // while position computes, and focus() on a hidden node silently fails
  // (measured on both engines: activeElement stayed the cell). A second
  // effect keyed on the settled placement runs when the menu is visible.
  useEffect(() => {
    if (placement === null) return;
    if (listRef.current) {
      const chosenEl = listRef.current.querySelector<HTMLElement>('[aria-selected="true"]');
      (chosenEl ?? listRef.current.querySelector<HTMLElement>('[role="option"]'))?.focus();
    }
  }, [placement]);

  // Close: Escape (1ج). Outside press lands on the layer's own pointer
  // handler; system back is the app's K1.3 history entry.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const options: readonly FilterMenuOption[] = [
    { value: '', label: menu.clearLabel },
    ...menu.options,
  ];

  const choose = (optionValue: string) => {
    onChoose(optionValue);
    cellRef.current?.focus();
  };

  const body = (
    <>
      <div className="mds-filter-menu-list" ref={listRef} role="listbox" tabIndex={-1}>
        {options.map((option) => {
          const selected = option.value !== '' && option.value === selectedValue;
          return (
            <MenuOption
              key={option.value}
              option={option}
              selected={selected}
              stacked={fixedWidth !== null}
              onChoose={() => choose(option.value)}
            />
          );
        })}
      </div>
    </>
  );

  if (sheet) {
    return (
      <div className="mds-filter-menu mds-filter-menu--sheet" ref={menuRef} role="presentation">
        <div className="mds-filter-menu-sheet-surface">{body}</div>
      </div>
    );
  }

  return (
    <>
      {/* The outside press closes ONLY the menu (1ج، البند 87): a
          transparent SCREEN-WIDE layer BEHIND the menu swallows the
          pointer and closes — the press never reaches what sits under
          it. The old box-only handler let an outside press fall through
          to the page (and press a driver card on 320 — probe 87). */}
      <div
        className="mds-filter-menu-backdrop"
        onPointerDown={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onClose();
        }}
      />
      <div
        className={[
          'mds-filter-menu',
          placement ? '' : 'mds-filter-menu--placing',
          placement?.above ? 'mds-filter-menu--above' : '',
          fixedWidth !== null ? 'mds-filter-menu--fixed' : '',
          menuSize === 'standard' ? 'mds-filter-menu--width-standard' : '',
          menuSize === 'wide' ? 'mds-filter-menu--width-wide' : '',
        ]
          .filter(Boolean)
          .join(' ')}
        ref={menuRef}
        role="presentation"
        style={
          placement
            ? { left: placement.left, insetBlockStart: placement.block }
            : undefined
        }
      >
        {body}
      </div>
    </>
  );
}

/** One dropdown row: value line + caption line; the chosen one bold.
 *  The `stacked`† anatomy (§2.2 + MICRO-CARS-1.0, the fixed-width
 *  menus): the NAME on its own line — a full line, it wraps and is
 *  NEVER truncated — and the explanation UNDER it (up to two lines,
 *  never truncated), so «شاحنة صغيرة» never reads «شاحنة ص…». */
function MenuOption({
  option,
  selected,
  stacked,
  onChoose,
}: {
  option: FilterMenuOption;
  selected: boolean;
  stacked: boolean;
  onChoose: () => void;
}) {
  const { isPressed, pressProps } = usePress({ onPress: onChoose, disabled: option.disabled === true });
  const classes = [
    'mds-filter-menu-option',
    selected ? 'mds-filter-menu-option--selected' : '',
    isPressed ? 'mds-filter-menu-option--pressed' : '',
    stacked ? 'mds-filter-menu-option--stacked' : '',
  ]
    .filter(Boolean)
    .join(' ');
  return (
    <div
      role="option"
      aria-selected={selected === true}
      aria-disabled={option.disabled === true || undefined}
      tabIndex={-1}
      className={classes}
      {...pressProps}
    >
      {stacked ? (
        /* §2.2: الاسم، وتحته الشرح — the name's line carries the chosen
           mark at its end, the explanation spans under it. */
        <>
          <span className="mds-filter-menu-option-line">
            <span
              className={[
                'mds-filter-menu-option-value',
                selected ? 'mds-strong-line' : '',
              ]
                .filter(Boolean)
                .join(' ')}
            >
              {option.label}
            </span>
            {selected ? (
              <SelectedIcon size={20} className="mds-filter-menu-option-check" aria-hidden="true" />
            ) : null}
          </span>
          {option.caption ? (
            <span className="mds-filter-menu-option-caption">{option.caption}</span>
          ) : null}
        </>
      ) : (
        <>
          <span
            className={[
              'mds-filter-menu-option-value',
              // #89-ب: the chosen option's body-strong type rides the shared
              // class (ds/src/strong-line.css — صنف مشترك، لا نسخ).
              selected ? 'mds-strong-line' : '',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            {option.label}
          </span>
          {option.caption ? (
            <span className="mds-filter-menu-option-caption">{option.caption}</span>
          ) : null}
          {selected ? (
            <SelectedIcon size={20} className="mds-filter-menu-option-check" aria-hidden="true" />
          ) : null}
        </>
      )}
    </div>
  );
}

/** «كل الفلاتر · {N}» — the 4th cell when there are more than 4 filters. */
function AllFiltersCell({
  label,
  count,
  allZeroLabel,
  disabled,
  onPress,
}: {
  label: string;
  count: number;
  allZeroLabel: string;
  disabled: boolean;
  onPress?: () => void;
}) {
  const { isPressed, pressProps } = usePress({ onPress: () => onPress?.(), disabled });
  const classes = [
    'mds-filter-cell',
    'mds-filter-cell--all',
    count > 0 ? 'mds-filter-cell--selected' : '',
    isPressed ? 'mds-filter-cell--pressed' : '',
  ]
    .filter(Boolean)
    .join(' ');
  return (
    <button
      type="button"
      className={classes}
      disabled={disabled}
      data-ds-check="filter-cell-all"
      {...pressProps}
    >
      <span className="mds-filter-cell-name">
        <span className="mds-filter-cell-name-text">{label}</span>
        <ExpandIcon size={14} className="mds-filter-cell-caret" aria-hidden="true" />
      </span>
      <span className="mds-filter-cell-value">
        {count > 0 ? `· ${count}` : allZeroLabel}
      </span>
    </button>
  );
}
