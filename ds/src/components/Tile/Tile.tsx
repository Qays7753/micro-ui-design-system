/**
 * Tile — the Bento cell of «اليوم» (BRIEF 23.9).
 *
 * - Four equal tiles in a 2×2 grid (the parent grid class mds-tile-grid);
 *   height 152, padding 16, 1px surface-edge border, NO shadow.
 * - Corner radii per grid position (tone): the OUTER corner of the block
 *   is 28 (radius.signature-outer — like the wordmark units), the other
 *   three 8. start = top-start corner is outer; end = bottom-end corner.
 *   القرار 78(ب): `corner` derives the distinctive corner by POSITION —
 *   'auto' reads it from the .mds-tile-grid position rules, the explicit
 *   values name the physical corner, 'none' drops it — and overrides the
 *   manual tone whenever passed.
 * - Header at the TOP: icon 20 text-secondary bare + 8 + label 14/20/500
 *   text-secondary; attention dot 8 status-waiting-fg at the line's end
 *   with a screen-reader text (23.17).
 * - Content pinned to the BOTTOM: the number (number-lg Rubik 28/36/500)
 *   — «—» when the value is missing, in the SAME number typography (owner
 *   decision 2026-11-25) — then one 13/20 text-secondary line. Two facts
 *   max. The 24-high sparkline (draft) sits above the number.
 * - Press: scale(.98) (23.9). Tapping opens the filtered domain (onPress).
 */
import { isValidElement } from 'react';
import { IsolatedText } from '../../lib/isolate';
import { usePress } from '../../lib/use-press';
import { useAmountVisibility } from '../../lib/amount-visibility';
import { getMoneyTexts } from '../../i18n/ar';
import { SparklineSvg } from '../../lib/sparkline';
import { MONEY_ICONS } from '../../lib/money-icons';
import { rowMotionAttrs, useRowLandedEnd } from '../../motion/row-motion';
import { amountComparable, useValueSwap } from '../../motion/use-value-swap';
import type { TileProps } from './Tile.types';
import './Tile.css';

/* MICRO-R7 (14-delivery V04): خانات صحيح المبلغ من عقدة Money نفسها —
   «1,892,750.250» → 7 (الفلس لا يوسّع المربع) — لقاعدة سبع خانات
   فأكثر في --long. ليس عنصراً فالعدد صفر. */
function integerDigits(value: unknown): number {
  if (!isValidElement(value)) return 0;
  const v = (value.props as { value?: string | number } | null | undefined)?.value;
  return (String(v ?? '').split('.')[0] ?? '').replace(/[^0-9]/g, '').length;
}

/* D2 (ROUND-FIX, amending decision 85; item 328): the tile's direction is
 * a DEBT — «لك» (in) and «عليك» (out) — so its mark is the HAND from the
 * shared money icons (hand-arrow-down «لك», hand-arrow-up «عليك»), never the
 * movement arrow. The mark's colour stays the meaning's own (decision 85 §7);
 * the two hands now carry the in/out distinction the filled/outline arrows
 * used to. Module-level: no component is created during render. */
const ForYouIcon = MONEY_ICONS.forYou;
const AgainstYouIcon = MONEY_ICONS.againstYou;

export function Tile({
  layout,
  leading,
  label,
  state = false,
  caption,
  value,
  valueVariant = 'number-lg',
  valueTone = 'neutral',
  valueSlot = 'number',
  trailing,
  draft,
  tone = 'start',
  corner,
  contentHeight = false,
  align = 'start',
  direction,
  status,
  amountBand,
  empty = false,
  landed,
  onLandedEnd,
  onPress,
  disabled = false,
  className,
  id,
  style,
  ref,
  ...rest
}: TileProps) {
  const { isPressed, pressProps } = usePress({ onPress: () => onPress?.(), disabled });
  // ح26 (البند 152 — the light FundCard carried): the timer owns
  // onLandedEnd at hold+fade exactly (ق1) — the same ladder the 2.2 rows
  // share; the light itself lives in motion.css keyed by data-ds-landed.
  useRowLandedEnd(landed, onLandedEnd);
  // البند 152: an action cell reads nothing — no value slot at all.
  const showValue = valueSlot !== 'none';
  // 23.22 («سلوك كل مكوّن» — Tile المالية): الرقم مخفي «•••» والخط الصغير
  // يبقى ظاهرًا بلا قيم؛ القيمة الحقيقية تغادر الصفحة. المفقودة «—» تغلب الإخفاء.
  // The FINANCE tile is the sparkline tile (23.9: «بلاطة واحدة كحد أقصى —
  // المالية») — its number is the money amount, so ONLY it hides; the other
  // tiles' numbers are non-financial counters and stay visible (23.22:
  // «الأعداد غير المالية ظاهرة»). Recorded for the owner under «يحتاج قرار
  // المالك»: a money tile without a sparkline would need its own marker.
  const { hidden } = useAmountVisibility();
  const isMoneyTile = draft !== undefined;
  // A node value (a Money node — the 5.1 finance tile) renders itself: its
  // own LTR isolation, sign, unit and hidden-amounts form; the string path
  // keeps the tile's own glyph swap (missing «—», hidden «••••» for the
  // finance tile only — the other tiles' counters are non-financial).
  const isNodeValue = value !== undefined && value !== null && typeof value !== 'string';
  const number =
    value === undefined
      ? getMoneyTexts().missingGlyph
      : isNodeValue
        ? value
        : hidden && isMoneyTile
          ? getMoneyTexts().hiddenGlyph
          : value;
  // ح17 (A10, the addendum §5-ب): a real value change after the first
  // paint swaps the STRING number (the node path renders its own Money
  // whose swap rides inside it); the hidden round (the finance tile)
  // never arms — ح18 owns it. The old layer repaints the same glyph
  // logic over the PREVIOUS value.
  const valueSwap = useValueSwap<string | undefined>(amountComparable(typeof value === 'string' ? value : undefined), {
    enabled: !isNodeValue && !(hidden && isMoneyTile),
    raw: typeof value === 'string' ? value : undefined,
  });
  const numberFor = (v: string | undefined): string =>
    v === undefined
      ? getMoneyTexts().missingGlyph
      : hidden && isMoneyTile
        ? getMoneyTexts().hiddenGlyph
        : v;
  const classes = [
    'mds-tile',
    /* MICRO-R7 (14-delivery §2): الشكل الثاني — مربّعا التوصيل. لا
     * رأس ولا رقم ولا زوايا موضع: قاع tile-action وزوايا money-tile،
     * والأيقونة عارية والكلمة title-card (V01). */
    layout === 'action' ? 'mds-tile--action' : '',
    /* القرار 78(ب): `corner` OVERRIDES `tone` — with a corner passed
     * the manual tone class never rides (the position rules of the
     * grid, or the explicit corner below, own the radius alone); with
     * no corner the manual `tone` keeps today's behavior untouched.
     * MICRO-R7: في الشكل الثاني زوايا الموضع لا معنى لها (زواياه
     * money-tile الأربع) — فلا يركب منها شيء، وanchor وحدها تركب. */
    corner === undefined && (layout !== 'action' || tone === 'anchor')
      ? `mds-tile--${tone}`
      : '',
    /* القرار 79(أ) / ف8: contentHeight drops the fixed 152 floor —
     * the height follows the content and the row squares stretch to
     * the tallest (the grid's written align-items: stretch). */
    contentHeight ? 'mds-tile--height-content' : '',
    /* القرار 88 (بطاقات المال §6): the money-tile variant + the
     * amount band (§2) — both classes carry CSS anatomy only; the
     * value itself is the host's Money node (size="inherit"). */
    align === 'center' ? 'mds-tile--center' : '',
    amountBand ? `mds-tile--amount-${amountBand}` : '',
    /* القرار 89 (micro-r3-2/5-funds §2/§8 — MICRO-FUNDS-1.0): the
     * EMPTY ghost — the dashed frame that keeps the second fund's
     * place («أضف الحساب»/«افصل الحساب»). CSS anatomy only; the word
     * and the sub-line are the label and the trailing. */
    empty ? 'mds-tile--empty' : '',
    isPressed ? 'mds-tile--pressed' : '',
    disabled ? 'mds-tile--disabled' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');
  /* القرار 88 §1/§6: the name row's END mark — the host's box icon when
   * passed, else the money circle the direction names (filled for in,
   * outline for out; gray with hidden amounts, §5 — the shape stays,
   * البند 192's own rule). The circle never wraps a box icon. */
  const mark =
    leading ??
    (direction ? (
      <span
        className={[
          'mds-tile-money-circle',
          direction === 'in' ? 'mds-tile-money-circle--in' : 'mds-tile-money-circle--out',
          hidden ? 'mds-tile-money-circle--hidden' : '',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {direction === 'in' ? <ForYouIcon /> : <AgainstYouIcon />}
      </span>
    ) : null);

  return (
    <button
      ref={ref}
      id={id}
      style={style}
      type="button"
      className={classes}
      disabled={disabled}
      data-ds-exempt={disabled ? undefined : ''}
      {...(corner !== undefined ? { 'data-ds-corner': corner } : {})}
      {...(layout === 'action' && isNodeValue && label ? { 'aria-label': label } : {})}
      {...pressProps}
      data-ds-check="tile"
      {...rowMotionAttrs({ landed })}
      {...rest}
    >
      {layout === 'action' ? (
        /* MICRO-R7 (14-delivery §2 — V01): مربّعا التوصيل. الأيقونة
         * عارية (28 من المضيف) ثم الكلمة title-card؛ ومع value عقدة
         * Money تصير بلاطة المبالغ: المبلغ (title-section عبر
         * .mds-tile-action-money) وسطر trailing داخل مجموعته وسطر
         * المتأخر (status) بعده، والكلمة aria-label وحدها لا تُرى.
         * سبع خانات فأكثر (V04): --long من عدد خانات صحيح المبلغ فتنكسر
         * شبكة المربعين عموداً واحداً (قاعدة :has في CSS)؛ والإخفاء
         * (V05) يلغيها — علامة •••• ثابتة العرض. */
        <>
          {mark}
          {isNodeValue ? (
            <>
              <span
                className={[
                  'mds-tile-action-money',
                  /* V04: سبع خانات فأكثر — خانات الصحيح وحدها (الفلس
                   * لا يوسّع)، من value عقدة Money نفسها. */
                  !hidden &&
                    integerDigits(value) >= 7
                    ? 'mds-tile-action-money--long'
                    : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                {value}
                {trailing ? (
                  <span className="mds-tile-action-line">{IsolatedText({ text: trailing })}</span>
                ) : null}
              </span>
              {status ? (
                <span className="mds-tile-action-line mds-tile-action-line--late">
                  {typeof status === 'string' ? IsolatedText({ text: status }) : status}
                </span>
              ) : null}
            </>
          ) : (
            <>
              <span className="mds-tile-action-label">{label}</span>
              {trailing ? (
                <span className="mds-tile-action-line">{IsolatedText({ text: trailing })}</span>
              ) : null}
              {status ? (
                <span className="mds-tile-action-line mds-tile-action-line--late">
                  {typeof status === 'string' ? IsolatedText({ text: status }) : status}
                </span>
              ) : null}
            </>
          )}
        </>
      ) : empty ? (
        /* القرار 89 (micro-r3-2/5-funds §2 — MICRO-FUNDS-1.0): the ghost
         * card — the icon above the word (label) (F02, R3/10), the
         * sub-line (trailing) under it, all inside the dashed frame; NO
         * name row, NO value slot, NO word-line reservation (the ghost
         * reads nothing — it IS the action: «أضف الحساب»/«افصل الحساب»). */
        <span className="mds-tile-ghost">
          <span className="mds-tile-ghost-main">
            {leading ? (
              <span className="mds-tile-ghost-icon" aria-hidden="true">{leading}</span>
            ) : null}
            <span className="mds-tile-ghost-word">{label}</span>
          </span>
          {trailing ? (
            <span className="mds-tile-ghost-sub mds-type-caption">{IsolatedText({ text: trailing })}</span>
          ) : null}
        </span>
      ) : (
      <>
      <span className="mds-tile-header">
        {mark ? <span className="mds-tile-header-icon" aria-hidden="true">{mark}</span> : null}
        <span className="mds-tile-header-label mds-type-label">{label}</span>
        {state ? (
          <span className="mds-tile-dot" role="img" aria-label={caption ?? ''} />
        ) : null}
      </span>
      <span className="mds-tile-content">
        {draft ? (
          <span className="mds-tile-sparkline" aria-hidden="true">
            <SparklineSvg
              values={draft}
              hidden={hidden}
              lineClassName="mds-tile-sparkline-line"
              dotClassName="mds-tile-sparkline-dot"
            />
          </span>
        ) : null}
        {/* البند 152: an action tile (valueSlot="none") draws NO value
            slot — «—» is a reading anatomy and an action reads nothing. */}
        {showValue ? (
        <span
          className={[
            'mds-tile-value',
            /* القرار 75(ج): the fund tile's Money line + the negative
             * balance's problem tone (text color only — never a
             * background). */
            valueVariant === 'amount-row' ? 'mds-tile-value--amount-row' : '',
            valueTone === 'problem' ? 'mds-tile-value--problem' : '',
            valueSwap.n !== null ? 'mds-value-swap' : '',
          ]
            .filter(Boolean)
            .join(' ')}
          {...(isNodeValue ? {} : valueSwap.attrs)}
        >
          {isNodeValue ? (
            number
          ) : (
            <>
              {valueSwap.n !== null ? (
                <span className="mds-value-swap-old" key={`o${valueSwap.n}`}>
                  <bdi dir="ltr">{numberFor(valueSwap.from ?? undefined)}</bdi>
                </span>
              ) : null}
              <span className="mds-value-swap-new" key={`n${valueSwap.n ?? 0}`}>
                <bdi dir="ltr">{numberFor(typeof value === 'string' ? value : undefined)}</bdi>
              </span>
              {valueSwap.n !== null ? <span className="mds-value-swap-flash" key={`f${valueSwap.n}`} /> : null}
            </>
          )}
        </span>
        ) : null}
        {/* R3 (check 21): the tile's line («اليوم · التالي 4:00 م») —
            the time digits isolated, the words outside.
            القرار 88 §1/§6: in the money-tile variant the 24-high line
            is RESERVED ALWAYS (empty word or none — the four amounts
            stay on one line), and a `status` badge takes the line over
            the `trailing` word («تحت الصفر» under the red number). */}
        {align === 'center' || trailing ? (
          <span className="mds-tile-line mds-type-caption">
            {/* جولة 0.20.0 (الفراغ الضائع): صيغة center تجعل السطر inline-flex
                — النص كله في عنصر واحد داخله حتى لا يُقصّ فراغ ما بعد bdi
                (نفس علة «9:00ص» في SlotPicker). */}
            {status ?? (trailing ? <span className="mds-tile-line-text">{IsolatedText({ text: trailing })}</span> : null)}
          </span>
        ) : null}
      </span>
      </>
      )}
    </button>
  );
}
