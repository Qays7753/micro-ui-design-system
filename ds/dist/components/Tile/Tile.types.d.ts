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
    /** MICRO-R7 (14-delivery §2) — الشكل الثاني: مربّعا التوصيل العريضان.
     *  `layout="action"`: بلاطة فعل عريضة (icon 28 + كلمة title-card)،
     *  لا رأس ولا رقم — قاعها من size.tile-action وزواياها
     *  radius.money-tile. مع `value` عقدة Money تصير بلاطة المبالغ:
     *  المبلغ (title-section) وسطر «عند N سائقين» (trailing) وسطر المتأخر
     *  (status) وتصير الكلمة aria-label للزر (المرجع V01)، وبلا قيمة تبقى
     *  الكلمة ظاهرة والسطر تحتها (V02 «لا شيء الآن»). سبع خانات فأكثر
     *  (V04): صنف --long يحفره المكوّن من عدد خانات الصحيح فتنكسر الشبكة
     *  عمودين تحت بعضهما (قاعدة :has في CSS). بلا layout تبقى بلاطة 23.9
     *  كما هي تماماً. */
    layout?: 'action';
    /** The header icon (20, text-secondary, no container) — BRIEF 23.9.
     *  في layout="action" الأيقونة عارية بحجمها الذي يمررها المضيف (28
     *  في المرجع) — لا إطار رأس. */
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
    /** The single 13/20 text-secondary line under the number.
     *  MICRO-R7 (14-delivery §2) layout="action": في الشكل الثاني السطر
     *  هو سطر المبالغ («عند 3 سائقين») داخل مجموعة المبلغ، والسطر المتأخر
     *  يركب `status`. */
    trailing?: string;
    /** The 24-high sparkline above the number — one tile max (finance), the
     *  recent series (23.25 «آخر قيمة», addendum 1.6 أ-ج): a brand-data line
     *  of weight 2 with a dot-signal endpoint in sparkline-endpoint. With
     *  hidden amounts the slot stays but draws no values (23.22: «الخط
     *  الصغير ظاهر بلا قيم»). */
    draft?: readonly number[];
    /** Grid position decides the outer 28 corner (BRIEF 23.9) — the 2×2
     *  block has FOUR outer corners (البند 152): start = top-start (the
     *  first tile), start-end = top-end (the second), end-start =
     *  bottom-start (the third), end = bottom-end (the fourth). The
     *  two-tile row keeps start/end on its two ends as before.
     *  MICRO-R7 (14-delivery §2): `'anchor'` — شكل مربّعي التوصيل: غامق
     *  brand-anchor بنص on-anchor للفعل الأول («احجز توصيلاً»)، والعادي
     *  أبيض للمبالغ. مع layout="action" وحدها (زوايا الشكل الثاني من
     *  radius.money-tile لا من موضع الشبكة). */
    tone?: 'start' | 'start-end' | 'end-start' | 'end' | 'anchor';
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
    /** القرار 88 (بطاقات المال — MICRO-MONEY-TILES-1.0 §6): the money-tile
     *  variant. 'center' is the tiles' own anatomy: the name row on top
     *  (the name 15/24/500 text-primary at the start, the box icon or the
     *  money circle 22 at the end), the amount in the CENTER, and ONE
     *  word line under it whose 24-high box is RESERVED ALWAYS (empty
     *  word or none — the four amounts stay on one line, §1). The height
     *  floor becomes 136, the padding 14 and the radius 20 on ALL FOUR
     *  corners (§1 — the signature 28/8 corners step aside); the ≤310px
     *  container switches the padding and the amounts' band sizes to the
     *  compact ones (§2), and the single-column stack (200%) drops the
     *  height floor — the height follows the content (§5). The default
     *  'start' keeps 23.9's own anatomy untouched. */
    align?: 'start' | 'center';
    /** §1/§6 + D2: the money mark in the name row AND the amount's meaning
     *  color — a DEBT direction: 'in' («لك») draws the hand-arrow-down hand
     *  in role.money-in and 'out' («عليك») the hand-arrow-up hand in
     *  role.money-out (lib/money-icons; the shared hand/arrow rule), both 22,
     *  both turning text-secondary with hidden amounts (§5/المحافظة على
     *  الشكل — البند 192's own rule). The circle takes the name row's
     *  end slot when NO `leading` icon is passed (a passed icon wins —
     *  «لا دائرة حول أيقونة الصندوق»); the AMOUNT's color itself rides
     *  the Money node the host passes with its own direction (the value
     *  slot renders the host's node as-is). */
    direction?: 'in' | 'out';
    /** §1/§6: a StatusBadge node in place of the word line («تحت الصفر»
     *  under the red below-zero number, «متأخر واحد» …) — inside the
     *  SAME reserved 24-high line, centered. `status` wins over
     *  `trailing` when both are passed. */
    status?: ReactNode;
    /** §2: the amount size BAND — ONE value for the whole row, decided by
     *  the row's LONGEST amount (a negative from 1,000 up drops one
     *  band): 'a' ≤ 9,999 → 26 (compact 22), 'b' ≤ 99,999 → 23 (19),
     *  'c' more → 19 (16). The band rides the value slot's trio; the
     *  ≤310px container query (size.money-tile-compact-max documents the
     *  literal) swaps in the compact sizes on its own. The value itself
     *  arrives as a Money node with size="inherit" (the band owns the
     *  trio — no auto-shrink fights it). */
    amountBand?: 'a' | 'b' | 'c';
    /** القرار 89 (micro-r3-2/5-funds §2/§8 — MICRO-FUNDS-1.0, بطاقات
     *  الصناديق): the EMPTY ghost — the dashed frame that keeps the
     *  second fund's place in the funds page. The frame is 2 dashed
     *  on-anchor-secondary with NO background, the word (the `label`)
     *  brand-text 15/22/600 beside the `leading` icon on one centered
     *  row, and the sub-line (`trailing`, secondary) under it; the card
     *  stays pressable — pressing opens the add/split flow («أضف الحساب»
     *  / «افصل الحساب») so NO separate button exists. No name row, no
     *  value slot, no word-line reservation: the ghost reads nothing —
     *  it IS the action. Rides the money-tile geometry (align="center"
     *  — the 136 floor, the 14 padding and the 20 radius stay). */
    empty?: boolean;
    /** ح26 (البند 152 — the light FundCard carried before the boxes grid
     *  replaced it): the tile its sheet touched lights once after the
     *  sheet closes; the app resets it to false on onLandedEnd. Same
     *  ladder as the 2.2 rows (frequent 200 hold + 600 fade; rare 400 +
     *  800). */
    landed?: false | 'frequent' | 'rare';
    /** fires when the landing light completes (ت11 — the timer channel). */
    onLandedEnd?: () => void;
    /** القرار 79(أ) / ف8 (MICRO-POLISH-R2-1.0 §1): drop the fixed height
     *  floor. `true` drops 23.9's 152 min-height (`size.tile-height`):
     *  the height follows the content (the «فلوسك» funds grid's own
     *  anatomy: two lines and the 16 padding — no imposed blank), and the
     *  squares of one row take the TALLEST tile's height (the grid's
     *  written align-items: stretch). The default (false) keeps 23.9
     *  untouched; the token itself stays for every other fixed use —
     *  this option is the escape, not the new default. (The name avoids
     *  the banned 23.18 alias `height`: a free-value height is exactly
     *  what the vocabulary forbids — this is the behavior switch, not a
     *  number.) */
    contentHeight?: boolean;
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
