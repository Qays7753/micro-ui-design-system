/** AskConsent.tsx — MICRO-R8، القسم 3، وASK-2 (الدفعة 2). انظر AskConsent.types.ts. */
import { useState } from 'react';
import { t } from '../../i18n/ar';
import { ClearIcon, CheckSelectIcon, ToneProblemIcon } from '../../icons';
import { Button } from '../Button/index';
import { IsolatedText } from '../../lib/isolate';
import { TextField } from '../TextField/index';
import type { AskConsentProps } from './AskConsent.types';
import './AskConsent.css';

/** بند في «يُرسل» أو «لا يُرسل»: ما هو، ثم ما يحدث له. */
function Item({ label, caption }: { label: string; caption?: string }) {
  return (
    <li>
      <span>{label}</span>
      {caption ? <span className="mds-ask-consent-note mds-type-caption">{caption}</span> : null}
    </li>
  );
}

export function AskConsent({
  variant = 'question', value = '', onChange, onSend, onRefuse, busy = false,
  state = 'idle', onUndo, returned = false, max = 30, onOpen, projectName, className, ref, ...rest
}: AskConsentProps) {
  const [editing, setEditing] = useState(false);
  const text = value.trim();
  const assistant = variant === 'assistant';
  const full = variant === 'remember' && state === 'full';
  const words = {
    question: { title: undefined, note: t('ask.consent.note'), send: t('ask.consent.send'), refuse: t('ask.consent.refuse'), done: '', failed: '' },
    assistant: { title: t('ask.assistant.title'), note: t('ask.assistant.note'), send: t('ask.assistant.agree'), refuse: t('ask.assistant.refuse'), done: '', failed: '' },
    remember: { title: t(full ? 'ask.remember.fullTitle' : 'ask.remember.title'), note: full ? t('ask.remember.full', { count: max }) : t('ask.remember.note'), send: t(full ? 'ask.remember.open' : 'ask.remember.yes'), refuse: t('ask.remember.no'), done: t('ask.remember.done'), failed: t('ask.remember.failed') },
    improve: { title: t('ask.improve.title'), note: t('ask.improve.note'), send: t('ask.improve.send'), refuse: t('ask.improve.cancel'), done: t('ask.improve.done'), failed: t('ask.improve.failed') },
  }[variant];

  if (state === 'done' && words.done) {
    return (
      <div ref={ref} role="status" className={['mds-ask-consent-done', className].filter(Boolean).join(' ')} data-ds-check="ask-consent" {...rest}>
        <CheckSelectIcon size={16} className="mds-ask-consent-yes" />
        <span className="mds-ask-consent-text">{words.done}</span>
        {onUndo ? <Button variant="text" size="sm" onPress={onUndo}>{t('askDraft.undo')}</Button> : null}
      </div>
    );
  }

  const quote = editing ? (
    <TextField label={t(variant === 'remember' ? 'ask.remember.field' : variant === 'improve' ? 'ask.improve.field' : 'ask.consent.sent')} value={value} onChange={(v) => onChange?.(v)} />
  ) : (
    <span className="mds-ask-consent-row">
      <q className="mds-ask-consent-text">{value}</q>
      {onChange && !full ? (
        <Button variant="text" size="sm" disabled={busy} onPress={() => setEditing(true)}>
          {t('ask.consent.edit')}
        </Button>
      ) : null}
    </span>
  );
  const head = (kind: 'yes' | 'no') => (
    <span className="mds-ask-consent-head mds-type-label-strong">
      {kind === 'yes' ? <CheckSelectIcon size={16} className="mds-ask-consent-yes" /> : <ClearIcon size={16} className="mds-ask-consent-no" />}
      {t(kind === 'yes' ? 'ask.consent.sent' : 'ask.consent.kept')}
    </span>
  );

  return (
    <div
      ref={ref}
      role="group"
      aria-label={words.title ?? words.send}
      className={['mds-ask-consent', className].filter(Boolean).join(' ')}
      data-ds-check="ask-consent"
      {...rest}
    >
      {words.title ? <h3 className="mds-ask-consent-title mds-type-body-strong">{words.title}</h3> : null}
      {assistant ? (
        <>
          {returned ? <p className="mds-ask-consent-returned">{t('ask.assistant.returned')}</p> : null}
          <div className="mds-ask-consent-part">
            {head('yes')}
            <ul className="mds-ask-consent-list">
              <Item label={t('ask.assistant.sentQuestion')} />
              <Item label={t('ask.assistant.sentNumbers')} />
              <Item label={t('ask.assistant.sentNotes')} caption={t('ask.assistant.sentNotesLine')} />
              <Item label={t('ask.assistant.sentMemory')} />
              <Item label={t('ask.assistant.sentVoice')} />
            </ul>
          </div>
          <div className="mds-ask-consent-part">
            {head('no')}
            <ul className="mds-ask-consent-list">
              <Item label={t('ask.assistant.keptNames')} caption={t('ask.assistant.keptNamesLine')} />
              <Item label={t('ask.assistant.keptPhones')} caption={t('ask.assistant.keptPhonesLine')} />
            </ul>
          </div>
        </>
      ) : variant === 'question' ? (
        <>
          <div className="mds-ask-consent-part">
            {editing ? null : head('yes')}
            {quote}
          </div>
          <div className="mds-ask-consent-part">
            {head('no')}
            <span>{t('ask.consent.keptWhat')}</span>
          </div>
        </>
      ) : (
        <div className="mds-ask-consent-part">{quote}</div>
      )}
      {variant === 'remember' && projectName ? (
        <p className="mds-ask-consent-project"><IsolatedText text={t('ask.remember.project', { name: projectName })} /></p>
      ) : null}
      <p className={full ? 'mds-ask-consent-project' : 'mds-ask-consent-note mds-type-caption'}>{words.note}</p>
      {variant === 'question' ? <p className="mds-ask-consent-note mds-type-caption">{t('ask.consent.once')}</p> : null}
      {state === 'failed' && words.failed ? (
        <p className="mds-ask-consent-failed" role="alert">
          <ToneProblemIcon size={14} />
          {words.failed}
        </p>
      ) : null}
      {/* D8 (owner, 31/12/2026; R5/5): decision pairs keep the primary on
          the LEFT. The DOM keeps the primary first (it reads first, and it
          is the top line when the pair stacks); the CSS row-reverse seats
          the first child on the end side — left in RTL. */}
      <div className="mds-ask-consent-actions">
        <Button disabled={!assistant && !text} loading={busy} onPress={() => (full ? onOpen?.() : onSend(text))}>
          {state === 'failed' ? t('ask.retry') : words.send}
        </Button>
        <Button variant="secondary" disabled={busy} onPress={onRefuse}>
          {words.refuse}
        </Button>
      </div>
    </div>
  );
}
