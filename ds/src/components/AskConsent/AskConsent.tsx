/** AskConsent.tsx — MICRO-R8، القسم 3. انظر AskConsent.types.ts. */
import { useState } from 'react';
import { t } from '../../i18n/ar';
import { ClearIcon, CheckSelectIcon } from '../../icons';
import { Button } from '../Button/index';
import { TextField } from '../TextField/index';
import type { AskConsentProps } from './AskConsent.types';
import './AskConsent.css';

export function AskConsent({ value, onChange, onSend, onRefuse, busy = false, className, ref, ...rest }: AskConsentProps) {
  const [editing, setEditing] = useState(false);
  const text = value.trim();
  return (
    <div
      ref={ref}
      role="group"
      aria-label={t('ask.consent.send')}
      className={['mds-ask-consent', className].filter(Boolean).join(' ')}
      data-ds-check="ask-consent"
      {...rest}
    >
      <div className="mds-ask-consent-part">
        {editing ? null : (
        <span className="mds-ask-consent-head mds-type-label-strong">
          <CheckSelectIcon size={16} className="mds-ask-consent-yes" />
          {t('ask.consent.sent')}
        </span>
        )}
        {editing ? (
          <TextField label={t('ask.consent.sent')} value={value} onChange={onChange} />
        ) : (
          <span className="mds-ask-consent-row">
            <q className="mds-ask-consent-text">{value}</q>
            <Button variant="text" size="sm" disabled={busy} onPress={() => setEditing(true)}>
              {t('ask.consent.edit')}
            </Button>
          </span>
        )}
      </div>
      <div className="mds-ask-consent-part">
        <span className="mds-ask-consent-head mds-type-label-strong">
          <ClearIcon size={16} className="mds-ask-consent-no" />
          {t('ask.consent.kept')}
        </span>
        <span>{t('ask.consent.keptWhat')}</span>
      </div>
      <p className="mds-ask-consent-note mds-type-caption">{t('ask.consent.note')}</p>
      <p className="mds-ask-consent-note mds-type-caption">{t('ask.consent.once')}</p>
      {/* D8 (owner, 31/12/2026; R5/5): decision pairs keep the primary on
          the LEFT. The DOM keeps the primary first (it reads first, and it
          is the top line when the pair stacks); the CSS row-reverse seats
          the first child on the end side — left in RTL. */}
      <div className="mds-ask-consent-actions">
        <Button disabled={!text} loading={busy} onPress={() => onSend(text)}>
          {t('ask.consent.send')}
        </Button>
        <Button variant="secondary" disabled={busy} onPress={onRefuse}>
          {t('ask.consent.refuse')}
        </Button>
      </div>
    </div>
  );
}
