/**
 * ContactBar — reaching out beyond Micro (BATCH2-SPECS §4.5; DELIVERY
 * 3.1 §2.3.1's new options).
 *
 * - Two equal secondary compact buttons: «اتصل» (PhoneIcon 20 first) on
 *   tel:+962XXXXXXXXX and «واتساب» (WhatsappIcon 20 first) on
 *   https://wa.me/962XXXXXXXXX — the international form derives from the
 *   local 07X number by dropping the leading 0 (ق1), digits stripped.
 * - market: the caption «الشراء والتواصل خارج Micro.» under the row.
 * - density="large" (driver mode): touch-driver tall targets.
 * - locked: LockedDetails-shaped placeholder instead (ق2: no number for
 *   visitors). No phone → the component is not used at all (the app
 *   omits it).
 * - showNumber (2.3.1): the number line above the buttons — the local
 *   number body-strong text-primary + a copy IconButton; after copying
 *   the icon becomes SelectedIcon (check-draw). The number row is
 *   touch-min tall (touch-driver in driver mode) so the copy target
 *   itself meets the floor.
 * - message (2.3.1 ق3): the prefilled WhatsApp text rides the link as
 *   ?text=, URL-encoded; capped at 1000 chars after encoding.
 * - whatsAppLabel (2.3.1): a custom label puts the WhatsApp button
 *   FIRST (the spec's order rule) — «ذكّره عبر واتساب» before «اتصل».
 * - channels="call" (2.3.1): «اتصل» alone, secondary sm full width —
 *   never a primary button.
 * - canCall=false (2.3.1 ق4): «اتصل» opens the cannot-call Sheet (the
 *   number number-lg in a bdi, the hint line, ActionBar copy with
 *   saveState) instead of the tel: link. The sheet stays open after
 *   copying — the user may still want to read the number.
 * - Auto-stacking (2.3.1 ق6): when a label does not fit half the row
 *   (320), the row stacks instead of wrapping mid-label.
 * - Screen reader: «اتصل بعمر الزعبي» / «واتساب عمر الزعبي، يفتح
 *   تطبيقاً آخر» (§4.5 item 7).
 *
 * MARKET 2.1.7 (B3) adds:
 * - placement="sticky" (القرار 29): the M-09 sub-screen's ONE fixed
 *   element — the ActionBar shell (background, top hairline ح11,
 *   padding-block 12 / padding-inline) at the bottom inline edges with
 *   env(safe-area-inset-bottom) below; no TabBar under it. The
 *   «تكديس» rule rides it too: labels that do not fit half the width
 *   at 200% stack full-width, primary first, space-8 between.
 * - primaryChannel: the supplier's preferred channel. On the channel
 *   pair (D1, 31/12/2026) the places NEVER swap — «اتصل» stays first
 *   (the right in RTL) and «واتساب» second — and one line above the
 *   pair says «يفضّل المورد واتساب» / «يفضّل المورد الاتصال». On the
 *   old `links` pair the preferred button is primary and first (ق2).
 *   channels="call" stays the single button.
 * - pair (ROUND-FIX §9, owner 31/12/2026): `channel` is the DEFAULT — the
 *   approved pair (S14: each button in its own channel's colour, places
 *   fixed by D1). `links` is the OLD pair (two secondary buttons, the
 *   preference swaps them): it stays for the pages still drawn with it and
 *   is marked «قديم» in the lab and the README.
 * - status: the line above the buttons — the app's { text, icon }
 *   (off-hours clock / daily-limit ToneWaiting, whose state also sets
 *   disabled). Icon 16 text-secondary, 4, caption text-secondary,
 *   ≤2 lines, then space-8, then the buttons.
 * - disabled: both buttons disabled (ق3: dead presses, and
 *   onBeforeOpen never fires).
 * - numberLine="bottom": the M-09 compact number line UNDER the pair —
 *   space-12, a 24-visible row: the number caption-strong in a bdi +
 *   «انسخ الرقم» text button (sm) with copy 16; its 48 touch extends 12 above
 *   and below the row (ق5: it touches neither the buttons nor the
 *   TabBar). After copying: SelectedIcon by motion.check-draw, holds
 *   motion.save-hold, then returns; no Toast; «نُسخ الرقم» announced
 *   politely.
 * - onBeforeOpen (ق1): the market's numbers are NOT on the page — the
 *   FIRST press of either button calls it and awaits the value, then
 *   opens tel:/wa.me with it. While waiting: the pressed button
 *   loading (ح24), the other disabled. The library never stores nor
 *   fetches: it calls and awaits.
 */
import { useState } from 'react';
import { t } from '../../i18n/ar';
import { IsolatedText } from '../../lib/isolate';
import { PhoneIcon, WhatsappIcon, CopyIcon, SelectedIcon } from '../../icons';
import { Button } from '../Button/index';
import { Sheet } from '../Sheet/index';
import type { ContactBarProps } from './ContactBar.types';
import './ContactBar.css';

/** «079 123 4567» → «+962791234567»: strip non-digits, drop the leading
 *  0, prepend the Jordan country code (the brief's only market). */
export function toInternational(local: string): string {
  const digits = local.replace(/[^\d]/g, '').replace(/^0/, '');
  return `+962${digits}`;
}

/** The WhatsApp link with the optional prefilled message (ق3: encoded,
 *  capped at 1000 chars — wa.me's documented limit). */
function whatsAppLink(intl: string, message?: string): string {
  const base = `https://wa.me/${intl.replace('+', '')}`;
  if (!message) return base;
  const encoded = encodeURIComponent(message).slice(0, 1000);
  return `${base}?text=${encoded}`;
}

export function ContactBar({
  value,
  label,
  density = 'regular',
  market = false,
  locked = false,
  showNumber = false,
  message,
  whatsAppLabel,
  channels = 'both',
  canCall = true,
  placement = 'inline',
  primaryChannel,
  status,
  disabled = false,
  numberLine = 'top',
  onBeforeOpen,
  pair = 'channel',
  offline = false,
  className,
  id,
  style,
  ref,
  ...rest
}: ContactBarProps) {
  const intl = toInternational(value);
  const [copied, setCopied] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  // 2.1.7 ق1: the async fetch state — which channel is fetching (the
  // pressed button rides loading, the other disables), and the fetched
  // number (subsequent presses are immediate).
  const [fetching, setFetching] = useState<'call' | 'whatsapp' | null>(null);
  const [fetched, setFetched] = useState<string | null>(null);
  const [fetchError, setFetchError] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value.replace(/[^\d]/g, ''));
    } catch {
      /* the lab falls back to nothing; the check still shows (the copy
       * happened or the attempt was made — the number is visible). */
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  if (locked) {
    return (
      <div
        ref={ref}
        id={id}
        style={style}
        className={['mds-contact-bar', 'mds-contact-bar--locked', className].filter(Boolean).join(' ')}
        data-ds-check="contact-bar"
        aria-label={t('contact.marketNote')}
        {...rest}
      >
        <div className="mds-contact-bar-row">
          {/* ق2: the visitor sees placeholders, never a number — the
              LockedDetails shape as two inert button-like blocks. */}
          <span className="mds-contact-bar-locked" aria-hidden="true">•••••</span>
          <span className="mds-contact-bar-locked" aria-hidden="true">•••••</span>
        </div>
        {market ? <span className="mds-contact-bar-note mds-type-caption">{t('contact.marketNote')}</span> : null}
      </div>
    );
  }

  // 2.1.7 ق1: the fetched number replaces the prop's for the links once
  // the app returned it; the fetch errors show the status line's error
  // sentence instead (the buttons return, no link follows).
  const activeIntl = fetched ? toInternational(fetched) : intl;
  const busy = fetching !== null;
  const errorStatus = fetchError
    ? { text: t('contact.numberError'), icon: null }
    : status ?? null;

  /** ق1: on the FIRST press (no fetched value yet), call onBeforeOpen
   *  and await the number, then open the link. Later presses open
   *  immediately. The fetch's own failure never throws to the user —
   *  the buttons return and the status line carries the sentence.
   *  S14 offline: the links never open at all (the pair sits neutral). */
  const openLink = (channel: 'call' | 'whatsapp') => (e: React.MouseEvent) => {
    if (offline) {
      e.preventDefault();
      return;
    }
    if (!onBeforeOpen || fetched) return;
    e.preventDefault();
    setFetching(channel);
    setFetchError(false);
    onBeforeOpen()
      .then((number) => {
        setFetched(number);
        setFetching(null);
        const href =
          channel === 'call'
            ? `tel:${toInternational(number)}`
            : whatsAppLink(toInternational(number), message);
        window.open(href, channel === 'whatsapp' ? '_blank' : '_self');
      })
      .catch(() => {
        setFetching(null);
        setFetchError(true);
      });
  };

  const callButton = (
    <a
      className={[
        'mds-button',
        pair === 'channel' ? 'mds-contact-bar-channel-call' : primaryChannel === 'call' ? 'mds-button--primary' : 'mds-button--secondary',
        'mds-button--sm',
        'mds-contact-bar-link',
      ].join(' ')}
      href={offline || !canCall ? undefined : `tel:${activeIntl}`}
      role={canCall ? undefined : 'button'}
      onClick={
        canCall
          ? openLink('call')
          : (e) => { e.preventDefault(); setSheetOpen(true); }
      }
      aria-disabled={disabled || offline || busy ? 'true' : undefined}
      aria-busy={fetching === 'call' ? 'true' : undefined}
      aria-label={t('sr.contactCall', { name: label })}
    >
      <span className="mds-contact-bar-icon" aria-hidden="true"><PhoneIcon size={20} /></span>
      {t('contact.call')}
    </a>
  );

  const whatsAppButton = (
    <a
      className={[
        'mds-button',
        pair === 'channel' ? 'mds-contact-bar-channel-whatsapp' : primaryChannel === 'whatsapp' ? 'mds-button--primary' : 'mds-button--secondary',
        'mds-button--sm',
        'mds-contact-bar-link',
      ].join(' ')}
      href={offline ? undefined : whatsAppLink(activeIntl, message)}
      target="_blank"
      rel="noreferrer"
      onClick={openLink('whatsapp')}
      aria-disabled={disabled || offline || busy ? 'true' : undefined}
      aria-busy={fetching === 'whatsapp' ? 'true' : undefined}
      aria-label={t('sr.contactWhatsapp', { name: label })}
    >
      <span className="mds-contact-bar-icon" aria-hidden="true"><WhatsappIcon size={pair === 'channel' ? 22 : 20} /></span>
      {whatsAppLabel || t('contact.whatsapp')}
    </a>
  );

  return (
    <div
      ref={ref}
      id={id}
      style={style}
      className={[
        'mds-contact-bar',
        density === 'large' ? 'mds-contact-bar--large' : '',
        channels === 'call' ? 'mds-contact-bar--call-only' : '',
        placement === 'sticky' ? 'mds-contact-bar--sticky' : '',
        pair === 'channel' ? 'mds-contact-bar--channel' : '',
        offline ? 'mds-contact-bar--offline' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      data-ds-check="contact-bar"
      {...rest}
    >
      {errorStatus ? (
        /* 2.1.7: the status line above the buttons — icon 16
            text-secondary, 4, caption ≤2 lines, then space-8. The
            fetch-error sentence replaces the app's line (the buttons
            returned, the reason rides the same line). */
        <p className="mds-contact-bar-status">
          {errorStatus.icon ? (
            <span className="mds-contact-bar-status-icon" aria-hidden="true">{errorStatus.icon}</span>
          ) : null}
          <span className="mds-type-caption">{errorStatus.text}</span>
        </p>
      ) : null}
      {showNumber && numberLine === 'top' ? (
        <div className="mds-contact-bar-number">
          {/* R3 (check 21): the number line — digits ride the shared LTR
              isolation like the bottom line (its own witness, dir="ltr"). */}
          <span className="mds-contact-bar-number-text mds-type-body-strong">{IsolatedText({ text: value })}</span>
          <button
            type="button"
            className="mds-contact-bar-copy"
            onClick={copy}
            aria-label={t('contact.copyNumber', { name: label })}
            data-ds-check="contact-copy"
          >
            {copied ? <SelectedIcon size={20} aria-hidden="true" /> : <CopyIcon size={20} aria-hidden="true" />}
          </button>
          {copied ? <span role="status" className="mds-contact-bar-copied mds-type-caption">{t('contact.copied')}</span> : null}
        </div>
      ) : null}
      {/* D1 (owner decision 31/12/2026): the channel pair's places never
          swap — «اتصل» is always first (the right in RTL) and «واتساب»
          second. The supplier's preference rides one line ABOVE the pair
          instead of moving a button under the user's hand. */}
      {pair === 'channel' && primaryChannel ? (
        <p className="mds-contact-bar-preference mds-type-caption" data-ds-check="contact-preference">
          {t(primaryChannel === 'whatsapp' ? 'contact.prefersWhatsapp' : 'contact.prefersCall')}
        </p>
      ) : null}
      <div className="mds-contact-bar-row">
        {channels === 'call' ? (
          callButton
        ) : pair === 'channel' ? (
          /* D1: the channel pair keeps its places whatever the preference */
          <>{callButton}{whatsAppButton}</>
        ) : primaryChannel === 'whatsapp' ? (
          /* 2.1.7 ق2 (the old `links` pair): the primary channel's button
              is first and filled */
          <>{whatsAppButton}{callButton}</>
        ) : primaryChannel === 'call' ? (
          <>{callButton}{whatsAppButton}</>
        ) : whatsAppLabel ? (
          /* 2.3.1 order rule: a custom WhatsApp label comes FIRST */
          <>{whatsAppButton}{callButton}</>
        ) : (
          <>{callButton}{whatsAppButton}</>
        )}
      </div>
      {showNumber && numberLine === 'bottom' ? (
        /* 2.1.7 (M-09): the compact number line UNDER the pair —
            space-12 above it; a 24-visible row (the number
            caption-strong bdi + the copy text button (sm) with copy 16); the
            copy button's 48 touch extends 12 above and below the row,
            touching neither the buttons nor the TabBar (ق5). After
            copying: SelectedIcon (check-draw), no Toast, «نُسخ الرقم»
            announced politely. */
        <div className="mds-contact-bar-number mds-contact-bar-number--bottom">
          {/* R2/1: the digits ride the shared isolation (LTR + nowrap) like
              the top line — the number never splits in two at 200%. */}
          <span className="mds-contact-bar-number-text mds-type-caption-strong" dir="ltr">{IsolatedText({ text: fetched ?? value })}</span>
          <Button
            variant="text"
            size="sm"
            className="mds-contact-bar-number-copy"
            aria-label={t('contact.copyNumber', { name: label })}
            onPress={copy}
          >
            <span className="mds-contact-bar-status-icon" aria-hidden="true">
              {copied ? <SelectedIcon size={16} /> : <CopyIcon size={16} />}
            </span>
            {t('contact.copyNumberAction')}
          </Button>
          {copied ? (
            <span role="status" className="mds-visually-hidden">{t('contact.copiedSr')}</span>
          ) : null}
        </div>
      ) : null}
      {market ? <span className="mds-contact-bar-note mds-type-caption">{t('contact.marketNote')}</span> : null}
      {sheetOpen ? (
        /* 2.3.1 ق4: a real Sheet (the house pattern — Escape and the
           backdrop close it THE USER'S WAY, 23.11); the copy button
           keeps the sheet open (the user may still read the number). */
        <Sheet
          label={t('contact.callSheetTitle', { name: label })}
          variant="detail"
          onDismiss={() => setSheetOpen(false)}
        >
          <bdi className="mds-contact-bar-sheet-number mds-type-number-lg">{value}</bdi>
          <span className="mds-contact-bar-sheet-hint mds-type-body">{t('contact.cannotCallHere')}</span>
          <div className="mds-contact-bar-sheet-actions">
            <Button
              variant="primary"
              onPress={copy}
            >
              {copied ? t('contact.copied') : t('contact.copyNumberAction')}
            </Button>
            <Button
              variant="secondary"
              onPress={() => setSheetOpen(false)}
            >
              {t('contact.closeSheet')}
            </Button>
          </div>
        </Sheet>
      ) : null}
    </div>
  );
}
