/**
 * Tile.types.ts — props of the Bento Tile (BRIEF 23.9, 23.18).
 *
 * A 152-high Bento cell: header (icon 20 text-secondary no container + 8 +
 * label 14/20/500 text-secondary, attention dot 8 status-waiting-fg at the
 * header line's end with a screen-reader text), content pinned to the
 * BOTTOM (number-lg Rubik 28/36/500 + one 13/20 text-secondary line; two
 * facts max). One tile (finance) may carry a 24-high sparkline above the
 * number. Corner radii per grid position: the OUTER corner of the 2×2
 * block is 28 (radius.signature-outer), the other three 8 — exactly like
 * the wordmark units. Press: scale(.98). Tapping opens the filtered
 * domain. Free design-value props banned (23.18).
 */
import type { ReactNode, Ref } from 'react';

export interface TileProps {
  /** The header icon (20, text-secondary, no container) — BRIEF 23.9. */
  leading?: ReactNode;
  /** The header label (14/20/500, text-secondary). */
  label: string;
  /** Attention dot at the header line's end; presence flag (BRIEF 23.9). */
  state?: boolean;
  /** Screen-reader text for the attention dot (23.17). */
  caption?: string;
  /** القرار 75(ج) — the fund-balance variant: the value slot renders at
   *  type.amount-row (16/24/600 — the Money line the «المالية» fund
   *  tiles carry), replacing the number-lg quartet. The default keeps
   *  23.9's own number anatomy untouched. */
  valueVariant?: 'number-lg' | 'amount-row';
  /** القرار 75(ج) — the NEGATIVE balance tone: the value's text rides
   *  status-problem-fg with NO background (أ.1: «إشارته كما في C3، ونصّه
   *  بلون status-problem-fg، بلا خلفية»). The default stays neutral. */
  valueTone?: 'neutral' | 'problem';
  /** The main number (number-lg Rubik 28/36/500) or «—» when missing
   *  (owner decision 2026-11-25: same number typography, not caption).
   *  A FINANCIAL value arrives as a <Money> node (lg size — the tile's own
   *  number quartet) so the sign and the unit «د» ride on Money and the
   *  hidden-amounts context applies (the 5.1 finance tile: «Money الإجمالي»);
   *  a plain string stays a non-financial counter. */
  value?: ReactNode;
  /** The single 13/20 text-secondary line under the number. */
  trailing?: string;
  /** The 24-high sparkline above the number — one tile max (finance), the
   *  recent series (23.25 «آخر قيمة», addendum 1.6 أ-ج): a brand-data line
   *  of weight 2 with a dot-signal endpoint in sparkline-endpoint. With
   *  hidden amounts the slot stays but draws no values (23.22: «الخط
   *  الصغير ظاهر بلا قيم»). */
  draft?: readonly number[];
  /** القرار 79 (MICRO-POLISH-R2 §1 — «فلوسك»): the tile's height.
   *  'tile' (the default) keeps the BRIEF 23.9 floor (size.tile-height
   *  152 — the symbol stays for every other usage); 'content' drops the
   *  fixed floor — the height follows the content and the grid row's
   *  own stretch equalizes the pair («المربعات بارتفاع المحتوى،
   *  ومربعا الصف الواحد بارتفاع الأطول — align-items: stretch»). */
  height?: 'tile' | 'content';

  /** Grid position decides the outer 28 corner (BRIEF 23.9) — the 2×2
   *  block has FOUR outer corners (البند 152): start = top-start (the
   *  first tile), start-end = top-end (the second), end-start =
   *  bottom-start (the third), end = bottom-end (the fourth). The
   *  two-tile row keeps start/end on its two ends as before. */
  tone?: 'start' | 'start-end' | 'end-start' | 'end';
  /** القرار 78(ب) (19/12/2026، بعد مراجعة 0.17.5 على هاتف المالك):
   *  the distinctive corner by POSITION — the whole grid reads as ONE
   *  big square with four OUTER rounded corners like the logo, and the
   *  inner seam corners stay ordinary. `corner` OVERRIDES `tone`
   *  whenever it is passed:
   *  - `'auto'` — the position rules of `.mds-tile-grid` derive the
   *    corner automatically: in the 2-column grid the first tile takes
   *    the top-start corner, the second the top-end (when it is not
   *    also the last), and the LAST row takes its true outer corners by
   *    the count's parity; in the single column (the big-font stack,
   *    خط 200%) the first takes أعلى اليمين, the last أسفل اليسار and
   *    everything between carries NO distinctive corner. Outside a
   *    `.mds-tile-grid` the auto mode finds no position — no
   *    distinctive corner (the explicit values are the escape).
   *  - `'start' | 'start-end' | 'end-start' | 'end'` — the explicit
   *    physical corner (same semantics as tone) for grids the library
   *    cannot read.
   *  - `'none'` — no distinctive corner at all (the base radius alone).
   *  The old manual `tone` stays untouched for hosts that pass it. */
  corner?: 'auto' | 'start' | 'start-end' | 'end-start' | 'end' | 'none';
  /** البند 152 (تطبيق 75ج أ.1): the fourth cell when boxes are three is
   *  an ACTION («تحويل») — a tile that reads nothing. valueSlot="none"
   *  draws no value slot at all: the missing glyph «—» is a READING
   *  anatomy (a missing number) and under an action it misreads as a
   *  broken action. The default keeps 23.9's number anatomy. */
  valueSlot?: 'number' | 'none';
  /** ح26 (البند 152 — the light FundCard carried before the boxes grid
   *  replaced it): the tile its sheet touched lights once after the
   *  sheet closes; the app resets it to false on onLandedEnd. Same
   *  ladder as the 2.2 rows (frequent 200 hold + 600 fade; rare 400 +
   *  800). */
  landed?: false | 'frequent' | 'rare';
  /** fires when the landing light completes (ت11 — the timer channel). */
  onLandedEnd?: () => void;
  /** القرار 79(أ) / ف8 (MICRO-POLISH-R2-1.0 §1): the tile's HEIGHT.
   *  `fixed` (default) keeps 23.9's own floor — the 152 min-height of
   *  `size.tile-height` — untouched. `content` DROPS the fixed floor:
   *  the height follows the content (the «فلوسك» funds grid's own
   *  anatomy: two lines and the 16 padding — no imposed blank), and
   *  the squares of one row take the TALLEST tile's height (the grid's
   *  written align-items: stretch). The token itself stays for every
   *  other fixed use — this option is the escape, not the new default. */
  height?: 'fixed' | 'content';
  /** Tapping opens the filtered domain (BRIEF 23.9). */
  onPress?: () => void;
  /** Disables the tile (23.24(15)). */
  disabled?: boolean;
  /** React 19 ref-as-prop on the tile element. */
  ref?: Ref<HTMLButtonElement>;
  /** Standard pass-throughs. */
  className?: string;
  id?: string;
  style?: React.CSSProperties;
}
