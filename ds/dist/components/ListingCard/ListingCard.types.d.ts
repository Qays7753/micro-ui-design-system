/**
 * ListingCard.types.ts — props of the market listing card (BATCH2-SPECS
 * §5.1 + MARKET 2.1.1; BRIEF 23.18 unified vocabulary).
 *
 * One offer in the market grid (2-up on the phone): Surface pad-8, the
 * whole card pressable. The 4:3 image (r-md, center crop, entity-image-
 * edge inset) — a small centered image rides surface-well; no image: the
 * camera glyph on surface-well (owner decision, REPORT-B round 2). Under:
 * title body-strong (2 lines), the amount-row price «2.500 د / عبوة» (or
 * «من …» with tiers), and the supplier line (mark 32 + name caption).
 * Unavailable: a neutral badge replaces the price; NO availability badge
 * otherwise. Visitor: the price is LockedDetails — and NEVER in the page
 * (ق3). The supplier's OWN list is ObjectRow + ListingStatusBadge, NOT
 * this.
 *
 * MARKET 2.1.1 (A9) — the market options (all additive †): `aspect`
 * `square` (the concept §9 grid), the structured `price` line, the
 * `saved`/`onSave` heart-over-photo button (the DriverCard favorite
 * pattern), the `verified` entity-approved mark, the single status `tag`,
 * the `lines` captions, the `postedAt`/`delivers` time row, the `stale`
 * hint, the `notice` badge, `state` `unavailable`/`preview`, and the
 * `mini` size («شاهدتها مؤخراً»). The market card reads as a LINK with
 * the full composed name; the batch-2 form keeps its button exactly as it
 * was.
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
import type { MoneyInput } from '../../lib/format-money';
import type { Tone } from '../../tokens/tokens';
/** MARKET 2.1.1: the structured price line (the concept §9's most
 *  prominent row). Every part keeps to itself: the unit drops to its
 *  own line alone, the amount is never clipped (ق3). */
export interface ListingPrice {
    /** «من» أو «يبدأ من» — the app's word before the amount. */
    prefix?: string;
    /** «2.500 د» — Money `detailed` (decision 26: market prices carry
     *  three decimals in the card, the details, and «إعلاناتي»). */
    amount?: MoneyInput;
    /** «الكرتونة» — « / {unit}» after the amount; drops alone if it
     *  does not fit (ق3). */
    unit?: string;
    /** «السعر عند التواصل» — label-strong replaces the whole line. */
    byRequest?: boolean;
}
/** MARKET 2.1.1: the single status tag over the photo (the SHORT
 *  label rides the badge; `fullLabel` is the screen reader's word). */
export interface ListingTag {
    label: string;
    fullLabel?: string;
    /** The status's own icon (14) — e.g. ListingStatusBadge's set. */
    icon?: ReactNode;
}
/** MARKET 2.1.1: the StatusBadge under the price («تغيّر السعر» in
 *  «المحفوظة») — the app's label, tone, and icon. */
export interface ListingNotice {
    label: string;
    tone: Tone;
    icon?: ReactNode;
}
export interface ListingCardProps extends Omit<HTMLAttributes<HTMLElement>, 'onChange' | 'children' | 'onPress'> {
    /** The offer title: «طحين أبيض 50 كغ» (2 lines max; mini: 1 line). */
    label: string;
    /** The price; renders the amount-row «2.500 د / عبوة» or «من 2 د» with
     *  tiers. Ignored when unavailable or locked. */
    value?: MoneyInput;
    /** The unit word from the app: «عبوة». */
    caption?: string;
    /** True when the price is tiered («من 2 د / عبوة»). */
    tone?: 'flat' | 'tiers';
    /** The supplier's name for the bottom line + fallback mark. */
    supplier?: string;
    /** The main image URL (center crop); failed/absent: the `icon` (the
     *  market's category icon 32) or the camera glyph on surface-well. */
    image?: string;
    /** MARKET 2.1.1: the category icon (3.7) riding the well at 32 in
     *  text-secondary when the photo fails or is absent — «no empty
     *  space» (concept §8.6). Without it the camera glyph stays. */
    icon?: ReactNode;
    /** Unavailable: a neutral badge replaces the price row. */
    unavailable?: boolean;
    /** Visitor: LockedDetails replaces the price — ق3: no number in page. */
    locked?: boolean;
    /** Fires when the card opens (the listing's sheet). */
    onPress?: () => void;
    /** idle · loading — loading rests the card on skeletons. */
    state?: 'idle' | 'loading' | 'unavailable' | 'preview';
    /** MARKET 2.1.1: the photo's ratio — the market grid passes `square`
     *  (concept §9); the ratio is reserved before load (ق1). */
    aspect?: '4:3' | 'square';
    /** MARKET 2.1.1: the structured price line with its parts. */
    price?: ListingPrice;
    /** MARKET 2.1.1: the saved state of the save button (the Fill icon
     *  alone carries the state; aria-pressed mirrors it). */
    saved?: boolean;
    /** MARKET 2.1.1: the save button over the photo — without it (and
     *  without `saved`) NO button at all (the DriverCard #39 rule: never
     *  a dead focusable). Does not fire `onPress` (ق2). */
    onSave?: () => void;
    /** MARKET 2.1.1 + 75هـ.2: the entity-approved word — rides INLINE in
     *  the one meta row under the price (with the supplier and city),
     *  the card's single badge, never over the photo. */
    verified?: boolean;
    /** MARKET 2.1.1 — the single status tag over the photo (neutral;
     *  75هـ.2 kept it for the FUNCTIONAL states — unavailable/busy/mine —
     *  the informational used/jordan badges moved to M-09 alone). */
    tag?: ListingTag;
    /** MARKET 2.1.1 + 75هـ.2: the city captions («خلدا، عمان») — they
     *  ride IN the one meta row under the price with the supplier and
     *  the single «موثّق» badge, never as rows of their own. */
    lines?: readonly string[];
    /** MARKET 2.1.1: the «قد لا يكون محدّثاً» hint row (concept §9). */
    stale?: boolean;
    /** MARKET 2.1.1: the StatusBadge under the price. */
    notice?: ListingNotice;
    /** MARKET 2.1.1: `mini` — the 120-wide card («شاهدتها مؤخراً» and
     *  «إعلانات مشابهة»): photo 104, one-line title, prefix + amount
     *  alone in label-strong; no save button, badge, tag, or rows. */
    size?: 'md' | 'mini';
    /** MARKET 2.1.1 (`unavailable` only): the app's remove action for the
     *  saved listing that is no longer available — renders the «أزل»
     *  text button; without it only the tag and grayscale stay. */
    onRemove?: () => void;
    /** القرار 72أ (2026-12-17): بطاقة الشبكة لا تنقلب أبداً — عمودية بعرض
     *  المحتوى عند أي خط، والقرار يحل محل «البطاقة الأفقية عند الخط
     *  الكبير» في 2.1.1 للشبكة. `flip`† هو نمط القوائم خارج الشبكة
     *  وحدها (بطاقة بعرض المحتوى في قائمة): حين يهبط عمود النص دون
     *  `size.listing-card-text-min` (6em من body) تقلب الصورة إلى صف
     *  — دون الصنف لا تنقلب بطاقة في أي مكان (الشبكة لا تمرّره أبداً).
     *  لا أثر مع `size="mini"` ولا مع بطاقة الدفعة الثانية. */
    flip?: boolean;
    /** React 19 ref-as-prop on the root element. */
    ref?: Ref<HTMLElement>;
    /** Arbitrary data attributes ride the root (the gates' data-ds-check). */
    [key: `data-${string}`]: string | number | boolean | undefined;
}
