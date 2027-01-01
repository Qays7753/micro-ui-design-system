/**
 * HeroSurface.types.ts — props of the hero surface (BRIEF 1.5, 23.8 +
 * MAIN-SCREENS-1.1 §2.2/§2.6, unit ج5).
 *
 * The ONE hero of the screen: brand-anchor fill, symmetric 24 radius,
 * padding 20 (24 on tablet). Inside, in order: label 14/20/500 in
 * on-anchor-secondary with the AmountVisibilityToggle at the line's end;
 * 4; the value Rubik 40/48/500 white with tabular digits and −0.01em
 * tracking — cents in the same size but on-anchor-secondary — the unit
 * «د» Plex 16/24/500 on-anchor-secondary on the number's baseline, 4
 * away; 8; the diff line (arrow 14 Bold + 13/20/400 on-anchor-secondary,
 * no green/red inside the hero); 12; the source link 13/20/600 white with
 * a 1px underline offset 3. Height by content, min 152; a number that does
 * not fit drops to number-lg 28/36 in ONE step. Banned: ornaments,
 * watermarks, gradients, background shapes, any addition — the ONE
 * exception since addendum 1.6 (أ-ج / 23.21): the optional small line
 * (23.25). Free design-value props banned (23.18).
 *
 * MAIN-SCREENS-1.1 §2.2 (ج5): variant="status" — the value is WORDS at
 * title-screen (28/36/600 display) in on-anchor, no toggle (§2.2.1: the
 * toggle rides AMOUNTS only), the third line at `caption` with its link
 * at `caption-strong`, and the loading skeleton (size.skeleton-hero for
 * the value + one caption line) with aria-busy — the surface itself
 * unchanged. `variant="number"` (the default) keeps the behavior exactly
 * as it is.
 */
import type { ReactNode, Ref } from 'react';
import type { SparkBaseline } from '../../lib/sparkline';
import type { MoneyInput } from '../../lib/format-money';
/** البند 1 من 1.2 (لوحة المؤشرات، معتمد): زر اختصار البطل —
 *  أيقونة وكلمة، بتعبئة role.hero-action-bg، ارتفاع مرئي
 *  size.control-xs (40) داخل منطقة لمس size.touch-min (48). زران
 *  كحد أقصى، وهذان الزران لبطاقة «مبيعات اليوم» وحدها (§2.3).
 */
export interface HeroSurfaceAction {
    /** The visible label — «المؤشرات» / «أدواتي». */
    label: string;
    /** The screen-reader name when it differs from the painted label
     *  (§2.1: «المؤشرات» يُقرأ «لوحة المؤشرات»). */
    srLabel?: string;
    /** The 20 icon at the text's start (§2.1: layout.button-icon-gap 8). */
    icon: ReactNode;
    /** Fires when the button is pressed (ح02، وrole.pressed-on-anchor). */
    onPress: () => void;
}
/** One side of the dashboard's split (design-kit/4-dashboard §4.1). */
export interface HeroSplitSide {
    /** The period's amount (hidden amounts render «••••» through Money). */
    value: MoneyInput;
    /** 4-dashboard §5.2 (ROUND-FIX د2): whole dinars, no cents («890 د»,
     *  not «890.000 د») — the dashboard's own shape, formatMoney `whole`. */
    whole?: boolean;
    /** The change ratio — the app's node (an arrow icon and «17%», or
     *  words), drawn BESIDE the number at the row's end (4-dashboard §4.1:
     *  «دخل وخرج: رقم ونسبة التغيّر»). Always on-anchor here (no green or
     *  red inside the surface); hidden amounts drop it (D02: «تختفي نسب
     *  التغيّر»). */
    change?: ReactNode;
}
/** The dashboard's «دخل وخرج»: the period's IN and OUT. */
export interface HeroSplit {
    in: HeroSplitSide;
    out: HeroSplitSide;
}
export interface HeroSurfaceProps {
    /** The label (14/20/500, on-anchor-secondary). */
    label: string;
    /** ج5 (MAIN-SCREENS §2.2/§7.1 — the spec's own `kind` name rides the
     *  unified 23.18 vocabulary as `variant`, the MonthGrid owner-decision
     *  1.3 precedent): `number` (default) — the behavior exactly as it is;
     *  `status` — the value is WORDS at title-screen (28/36/600) in
     *  on-anchor, with NO AmountVisibilityToggle (§2.2.1: the toggle rides
     *  amounts only) and the surface's own height contract (§2.2: 132). */
    variant?: 'number' | 'status';
    /** The main value; rendered as «1,245» white + «.750» secondary when it
     *  carries cents. `undefined` renders «—» in the SAME display-hero
     *  typography (owner decision 2026-11-25). Hidden amounts render
     *  «••••» + the unit (BRIEF 23.22 [مؤكد]). */
    value?: string;
    /** The unit («د») shown beside the number; omitted for unitless values.
     *  Stays with the hidden bullets (23.22), drops for the missing «—»
     *  (و-2 item 9: «—» وحدها بلا وحدة). */
    trailing?: string;
    /** The diff line WITHOUT an invented ratio: arrow 14 + text 13/20/600.
     *  Omitted entirely for numbers without a comparison (23.8). With hidden
     *  amounts the app passes the no-ratio wording (23.22: arrow + word only). */
    direction?: ReactNode;
    /** ROUND-FIX B4 (design-kit/4-dashboard §4.1 «دخل وخرج»): the SPLIT —
     *  the period's IN and its OUT in two columns under the diff line (one
     *  column when the two do not fit), each the word, a number (Money
     *  size «section») and its change ratio. The ratio is ALWAYS white here
     *  (no green, no red — the dashboard's rule); the words are the money
     *  texts' own «دخل»/«خرج». With hidden amounts the numbers hide (Money
     *  carries the bullets). Omitted = no split. */
    split?: HeroSplit;
    /** The optional hero sparkline (23.25 «خط السطح البطل», addendum 1.6 أ-ج):
     *  the recent series, drawn as ONE line of height sparkline-height 24,
     *  stroke signal-line in hero-sparkline with a dot-signal endpoint —
     *  the line and its dot are ONE terracotta use (و-2 item 2) — 12 under
     *  the diff line, one line max. With hidden amounts the line STAYS but
     *  carries no values (23.22). Not rendered while `loading`. */
    draft?: readonly number[];
    /** 4-dashboard §4.1 (ROUND-FIX ب4): `trend` — the PREVIOUS period's
     *  line behind the `draft` line (one value per draft point; a `null`
     *  point is skipped), continuous and faint (on-anchor-secondary at the
     *  anchor's own flash, size.hero-trend-previous-stroke 1.5); with it the
     *  draft line turns white (on-anchor, size.hero-trend-stroke 2.5) and
     *  keeps its «now» point. The two lines share ONE vertical scale, so
     *  the comparison is honest. Hidden amounts draw neither line (23.22).
     *  4-dashboard §4.1 (ROUND-FIX د2): in the profit card (`split`) the
     *  previous line takes the approved strength (on-anchor-secondary at 55%,
     *  size.hero-trend-previous-stroke 1.5) and STAYS when amounts are hidden
     *  (D02: the charts keep their shapes); `label` names it in the key under
     *  the line («الشهر الماضي»). */
    trend?: {
        previous: readonly (number | null)[];
        label?: string;
    };
    /** لوحة المؤشرات §2.1/§2.4 — مقياس خط التراكوتا العمودي: 'period'
     *  (الافتراضي: من أدنى قيمة في الفترة إلى أعلاها — «رصيدك» §2.4)
     *  أو 'zero' (من الصفر: «قاعدة المقارنة الصادقة» في «مبيعات اليوم»
     *  §2.1 — فيوم بلا مبيعات يلامس القاعدة). */
    draftScale?: SparkBaseline;
    /** 4-dashboard §4.1 (ROUND-FIX د2): the period's START date («1 آذار»),
     *  written at the LEFT end of the row under the profit line (`split`):
     *  «تحته: بداية الفترة يساراً، و«اليوم» يميناً، ومفتاح الفترة الماضية
     *  بينهما». Omitted = the row shows «اليوم» and the key alone. */
    start?: string;
    /** ج5 (MAIN-SCREENS §2.2's states): true while the number is loading —
     *  the SAME surface with a skeleton for the value (size.skeleton-hero)
     *  and for one line (the caption skeleton), the real value hidden from
     *  the page, and aria-busy on the region (23.17). The app flips it when
     *  its fetch resolves. */
    loading?: boolean;
    /** The source link line («من 32 حركة») 13/20/600 white, underline 1px
     *  offset 3. */
    debt?: string;
    /** Fires when the source link is pressed. */
    onDismiss?: () => void;
    /** Reports the embedded visibility toggle's press (23.22: the toggle sits
     *  at the label line's end inside the hero). The app applies it to the
     *  AmountVisibilityProvider — the library owns no state. */
    onChange?: (visible: boolean) => void;
    /** البند 1 من 1.2 (لوحة المؤشرات، معتمد): ترتيب القسم 2 من
     *  MICRO-DASHBOARD-1.0 — اسم البطل (22/600) والفرق في صف واحد
     *  والرقم تحته والمصدر في نهاية صف الرقم وخط التراكوتا والفاصل.
     *  `stack` (الافتراضي) يبقي كل بطل قائم كما هو حرفياً. */
    layout?: 'stack' | 'headline';
    /** البند 1 من 1.2: زرا الاختصار (اثنان كحد أقصى — §2.3: لبطاقة
     *  «مبيعات اليوم» وحدها). البطاقة نفسها لا تُضغط (§2.1)،
     *  والزران يعملان من أول لحظة وحتى في التحميل والخطأ (§2.2).
     *  مع layout=stack لا يُرسمان (الخيار للبطل الجديد وحده). */
    actions?: readonly HeroSurfaceAction[];
    /** React 19 ref-as-prop on the root element. */
    ref?: Ref<HTMLElement>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
}
