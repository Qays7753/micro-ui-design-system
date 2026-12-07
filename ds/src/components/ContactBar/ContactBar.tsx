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
 */
import { useState } from 'react';
import { t } from '../../i18n/ar';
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
  className,
  id,
  style,
  ref,
  ...rest
}: ContactBarProps) {
  const intl = toInternational(value);
  const [copied, setCopied] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);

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

  const callButton = (
    <a
      className="mds-button mds-button--secondary mds-button--sm mds-contact-bar-link"
      href={canCall ? `tel:${intl}` : undefined}
      role={canCall ? undefined : 'button'}
      onClick={canCall ? undefined : (e) => { e.preventDefault(); setSheetOpen(true); }}
      aria-label={t('sr.contactCall', { name: label })}
    >
      <span className="mds-contact-bar-icon" aria-hidden="true"><PhoneIcon size={20} /></span>
      {t('contact.call')}
    </a>
  );

  const whatsAppButton = (
    <a
      className="mds-button mds-button--secondary mds-button--sm mds-contact-bar-link"
      href={whatsAppLink(intl, message)}
      target="_blank"
      rel="noreferrer"
      aria-label={t('sr.contactWhatsapp', { name: label })}
    >
      <span className="mds-contact-bar-icon" aria-hidden="true"><WhatsappIcon size={20} /></span>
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
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      data-ds-check="contact-bar"
      {...rest}
    >
      {showNumber ? (
        <div className="mds-contact-bar-number">
          <span className="mds-contact-bar-number-text mds-type-body-strong">{value}</span>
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
      <div className="mds-contact-bar-row">
        {channels === 'call' ? (
          callButton
        ) : whatsAppLabel ? (
          /* 2.3.1 order rule: a custom WhatsApp label comes FIRST */
          <>{whatsAppButton}{callButton}</>
        ) : (
          <>{callButton}{whatsAppButton}</>
        )}
      </div>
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
