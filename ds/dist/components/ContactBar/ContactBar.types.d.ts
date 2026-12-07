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
import type { HTMLAttributes, Ref } from 'react';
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
    /** React 19 ref-as-prop on the root element. */
    ref?: Ref<HTMLDivElement>;
}
