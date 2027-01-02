/**
 * ContactBar.types.ts — props of the contact bar (BATCH2-SPECS §4.5;
 * BRIEF 23.18 unified vocabulary; DELIVERY 3.1 §2.3.1 new options).
 *
 * Reaching a driver or supplier OUTSIDE Micro: two equal secondary
 * compact buttons — «اتصل» (tel:) and «واتساب» (wa.me) — with their 20
 * icons at the start, chip-gap apart. In the market, a caption line
 * «الشراء والتواصل خارج Micro.» rides field-to-help under the row. In
 * driver mode the buttons grow to touch-driver. In-app chat does not
 * exist in Micro — never here.
 *
 * DELIVERY 3.1 §2.3.1 adds: showNumber (the number line above the row
 * with a copy IconButton), message (the prefilled WhatsApp text),
 * whatsAppLabel (custom label — WhatsApp first), channels=call (the
 * single full-width «اتصل»), canCall=false (the device cannot call —
 * «اتصل» opens the Sheet instead of the tel: link).
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
import type { Density } from '../../lib/types';
export interface ContactBarProps extends HTMLAttributes<HTMLDivElement> {
    /** The phone in LOCAL form («079 123 4567»); the links derive the
     *  international form (drop the leading 0) themselves (ق1). */
    value: string;
    /** The person's name for the accessible names («اتصل بعمر الزعبي»). */
    label: string;
    /** large = driver mode: every touch target touch-driver tall. */
    density?: Density;
    /** Adds the market caption line under the row (§4.5 item 2). */
    market?: boolean;
    /** locked: the whole bar becomes a LockedDetails placeholder (ق2:
     *  visitors never see a number) — full width, two-button shape. */
    locked?: boolean;
    /** DELIVERY 2.3.1: the number line above the buttons — the local
     *  number body-strong + a copy IconButton (Check with check-draw
     *  after copying). Default false (the current look unchanged). */
    showNumber?: boolean;
    /** DELIVERY 2.3.1: the prefilled WhatsApp message (?text=, URL-
     *  encoded, capped per ق3). No default — no text parameter. */
    message?: string;
    /** DELIVERY 2.3.1: custom WhatsApp label (e.g. «ذكّره عبر واتساب») —
     *  the WhatsApp button comes FIRST when set (spec order rule). */
    whatsAppLabel?: string;
    /** DELIVERY 2.3.1: `call` renders «اتصل» ALONE, secondary sm full
     *  width — for Ask panels where WhatsApp is impossible. Default both. */
    channels?: 'both' | 'call';
    /** DELIVERY 2.3.1: false = this device cannot call (tablet/desktop) —
     *  «اتصل» opens the cannot-call Sheet instead of the tel: link (ق4).
     *  Default true. The app decides from the device; the library only
     *  renders per this flag. */
    canCall?: boolean;
    /**
     * MARKET 2.1.7 (B3): `sticky` — the contact bar becomes THE one
     * fixed element of the M-09 sub-screen (القرار 29): the
     * ActionBar's own shell (background, top hairline ح11,
     * padding-block 12 / padding-inline), fixed to the bottom inline
     * edges, with env(safe-area-inset-bottom) below. Default `inline` —
     * the ordinary flow bar the manage/delivery screens use.
     */
    placement?: 'inline' | 'sticky';
    /**
     * MARKET 2.1.7 → D1 (owner decision 31/12/2026): the supplier's
     * preferred channel, set per listing (a supplier who answers on
     * WhatsApp fast). On `pair="channel"` the two buttons keep their
     * places whatever the value — «اتصل» always first (the right in
     * RTL), «واتساب» always second — and one line above the pair reads
     * «يفضّل المورد واتساب» or «يفضّل المورد الاتصال». On the old
     * `pair="links"` the preferred button is primary and first (ق2).
     * No default — no line, the equal pair. `channels="call"` already
     * renders «اتصل» alone.
     */
    primaryChannel?: 'call' | 'whatsapp';
    /**
     * MARKET 2.1.7: the status line above the buttons — off-hours
     * (ClockIcon, «خارج ساعات التواصل…») or the daily contact limit
     * (ToneWaitingIcon, «تجاوزت حد التواصل اليومي. حاول غداً.» with
     * `disabled`). The app passes its own icon+text; the bar renders the
     * line (icon 16 text-secondary, 4, caption text-secondary, ≤2
     * lines, then space-8, then the buttons). No default — no line.
     */
    status?: {
        text: string;
        icon?: ReactNode;
    };
    /**
     * MARKET 2.1.7: both buttons disabled (the daily-limit state rides
     * `status` + this). The buttons keep their shape; presses do
     * nothing and `onBeforeOpen` never fires (ق3).
     */
    disabled?: boolean;
    /**
     * MARKET 2.1.7: where the `showNumber` line rides — `top` (the
     * manage look, above the buttons) or `bottom` (the M-09 compact
     * line UNDER the sticky pair: space-12 then a 24-visible row, the
     * number caption-strong in a bdi + the «انسخ الرقم» text-sm
     * button with copy 16 whose 48 touch extends 12 above and 12 below
     * the row — touching neither the buttons nor the TabBar, ق5).
     * Default `top`.
     */
    numberLine?: 'top' | 'bottom';
    /**
     * MARKET 2.1.7: the async number fetch — the market's numbers are
     * NOT on the page (ق1); on the FIRST press of either button the bar
     * calls this, the app asks its server (the same call logs the
     * contact and counts the hidden daily limit), and the returned value
     * opens tel:/wa.me. While it runs the pressed button shows
     * `loading` and the other disables. The library never stores nor
     * fetches: it calls and awaits. No default — the buttons use the
     * `value` prop directly (manage/delivery, the number is known).
     */
    onBeforeOpen?: () => Promise<string>;
    /** React 19 ref-as-prop on the root element. */
    ref?: Ref<HTMLDivElement>;
    /** 13-market S14 (the kit): `channel` — each button wears ITS OWN
     *  channel's color (اتصل = brand-anchor bg + surface text, واتساب =
     *  the WhatsApp green bg + text-primary), NOT the primary/secondary
     *  swap. A press fills the WhatsApp button with its darker green.
     *  D1 (31/12/2026): `primaryChannel` never moves these two buttons —
     *  the preference rides one line above the pair.
     *  ROUND-FIX §9 (owner 31/12/2026): `channel` is the DEFAULT pair.
     *  `links` is the OLD variant (two secondary buttons; `primaryChannel`
     *  and `whatsAppLabel` swap their places) — it stays for the pages still
     *  drawn with it and is marked «قديم». */
    pair?: 'channel' | 'links';
    /** 13-market S14: no internet — both buttons sit on
     *  status-neutral-bg in text-secondary (the model's offline row) and
     *  their links never open. Independent of `disabled` (the daily
     *  limit keeps the pair's own colors). Default false. */
    offline?: boolean;
}
