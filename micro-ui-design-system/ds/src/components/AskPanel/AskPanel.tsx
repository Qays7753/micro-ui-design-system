/**
 * AskPanel — the Ask Micro panel (BATCH2-SPECS §7.1).
 *
 * - Sheet 92% (the phone): surface background (ق1). The header: the
 *   handle (Sheet's own) + a row of AskContextChip at the start and
 *   the close IconButton at the end.
 * - The conversation scrolls (overscroll contained): the app's message
 *   nodes as children, section-spaced between question and answer.
 * - The writing area at the panel's bottom: the hairline top border in
 *   surface-edge, the composed field (no visible label, named «اسأل
 *   Micro», 1–4 lines, enterkeyhint=send — ق2; composed directly like
 *   TimePicker's field because TextArea's enterkeyhint is FIXED
 *   «enter» per §1.2-8) with the mic (VoiceInput) at the end while the
 *   field is EMPTY, the send IconButton when it has text. The send is
 *   the ONLY send (no auto-send, no suggestions on the first open —
 *   ق4).
 * - Offline: the InlineBanner atop the conversation and the send
 *   disabled.
 * - Screen reader: the dialog «Ask Micro»; the focus lands in the
 *   field on the first open.
 */
import { useEffect, useRef, useState } from 'react';
import { t } from '../../i18n/ar';
import { CloseIcon, HistoryIcon, SendIcon, StopIcon } from '../../icons';
import { AskContextChip } from '../AskContextChip/index';
import { IconButton } from '../IconButton/index';
import { InlineBanner } from '../InlineBanner/index';
import { Sheet } from '../Sheet/index';
import { VoiceInput } from '../VoiceInput/index';
import type { AskPanelProps } from './AskPanel.types';
import './AskPanel.css';

export function AskPanel({
  label,
  value,
  state = 'idle',
  presentation = 'sheet',
  busy = false,
  onHistory,
  onStop,
  children,
  onChange,
  onSend,
  onDismiss,
  onClosed,
  className,
  id,
  style,
  ref,
  ...rest
}: AskPanelProps) {
  const [text, setText] = useState(value ?? '');
  const lastProp = useRef(value ?? '');
  const field = useRef<HTMLTextAreaElement>(null);

  // Semi-controlled (§5.3 «الأسئلة الجاهزة تُكتب في الحقل»): the app writes
  // a ready question by changing `value` — the field follows. Manual
  // typing never fights it: the prop only wins when the app actually
  // CHANGES it (an echoed onChange comes back as the last-seen prop).
  useEffect(() => {
    const v = value ?? '';
    if (v !== lastProp.current) {
      lastProp.current = v;
      setText(v);
    }
  }, [value]);

  // The first open: the focus lands in the field (§7.1 item 4).
  useEffect(() => {
    field.current?.focus();
  }, []);

  const set = (v: string) => {
    lastProp.current = v;
    setText(v);
    onChange?.(v);
  };

  const send = () => {
    if (!text.trim() || state === 'offline') return;
    onSend?.(text);
    setText('');
    lastProp.current = '';
    onChange?.('');
  };

  return (
    <Sheet
      label={t('ask.title')}
      /* K2.1 presentation="screen": the full-screen depth (Decision
         47's target) — 100% of the window, flat crown, the TabBar
         hidden under it, no handle/drag (the honest close: X, system
         back). Sheet's size=full owns a «رجوع» header — not the ask
         anatomy — so the ask panel grows the SHEET by its own root
         modifier instead (mds-ask-panel--screen on .mds-sheet). */
      className={
        presentation === 'screen'
          ? ['mds-ask-panel-sheet--screen', className].filter(Boolean).join(' ')
          : className
      }
      /* #42 (DIAGNOSIS-PHONE, the repair round): the ask sheet's close is
         THIS panel's own chip-row IconButton — its spec's §7.1 letter
         («a row of AskContextChip at the start and the close IconButton at
         the end») — so the Sheet's corner close is silenced here: ONE
         closer, the drag/scrim/Escape paths untouched. */
      hideClose
      onDismiss={onDismiss}
      onClosed={onClosed}
      id={id}
      style={style}
      ref={ref}
      data-ds-check="ask-panel"
      {...rest}
    >
      <div className="mds-ask-panel">
        <div className={['mds-ask-panel-header', busy ? 'mds-ask-panel-header--busy' : ''].filter(Boolean).join(' ')}>
          <AskContextChip label={label} />
          {onHistory ? (
            <IconButton label={t('ask.historyTitle')} onPress={onHistory} className="mds-ask-panel-history">
              <HistoryIcon size={20} />
            </IconButton>
          ) : null}
          <IconButton label={t('ask.close')} onPress={onDismiss} className="mds-ask-panel-close">
            <CloseIcon size={20} />
          </IconButton>
        </div>
        <div className="mds-ask-panel-conversation">
          {state === 'offline' ? (
            <InlineBanner tone="offline" label={t('ask.offline')} />
          ) : null}
          {children}
        </div>
        {/* K2.5 (A6, Decision 17): the writing box — surface floor,
            surface-edge hairline, radius.xl, ONE row: the field grows
            to quality.ask-input-max-lines inside, and the trailing
            button flips empty→mic (VoiceInput), text→send (terracotta
            fill), busy→stop. Send by press alone; Enter a newline. */}
        <div className="mds-ask-panel-writing">
          <div className="mds-ask-panel-box">
            <textarea
              ref={field}
              className="mds-ask-panel-field mds-text-field-input mds-type-body"
              aria-label={t('ask.askMicro')}
              placeholder={t('ask.fieldPlaceholder')}
              value={text}
              enterKeyHint="send"
              rows={1}
              onChange={(e) => set(e.target.value)}
            />
            <div className="mds-ask-panel-actions">
              {busy && onStop ? (
                <IconButton
                  label={t('ask.stopAnswer')}
                  onPress={onStop}
                  className="mds-ask-panel-stop"
                >
                  <StopIcon size={24} />
                </IconButton>
              ) : text.trim() === '' ? (
                <VoiceInput value={undefined} onChange={set} disabled={state === 'offline'} />
              ) : (
                <IconButton
                  label={t('ask.send')}
                  onPress={send}
                  disabled={state === 'offline'}
                  className="mds-ask-panel-send"
                >
                  <SendIcon size={24} />
                </IconButton>
              )}
            </div>
          </div>
        </div>
      </div>
    </Sheet>
  );
}
