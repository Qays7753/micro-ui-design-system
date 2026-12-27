/**
 * AskUserMessage — the user's question in the conversation
 * (BATCH2-SPECS §7.3 + MICRO-ASK-CHAT-1.0 §2.3, 0.20.0).
 *
 * - Decision 1 (§2.3): the message sits at the END — «رسالة المستخدم
 *   تنتقل إلى اليسار (النهاية)، وكلام مايكرو يبقى على اليمين» — the
 *   speaker known from their place (ك2: the user at the end, Micro at
 *   the start, on 320/360/430).
 * - The bubble: surface-well, radius.lg, padding 10×16, type.body —
 *   max 84% of the conversation's width (§2.3), no tail, no time, no
 *   image. The well's own measure stays the reading measure's twin
 *   (75ز4) so the phone's column and the tablet's cap hold.
 * - A spoken question: the mic icon 16 in text-secondary before the
 *   text (voice).
 * - Not sent (state error): under it the problem-colored «لم يُرسل»
 *   caption + the text Button «أعد الإرسال».
 * - Screen reader: «أنت: <النص>» (§7.3 item 7).
 */
import { t } from '../../i18n/ar';
import { MicIcon } from '../../icons';
import { Button } from '../Button/index';
import { Well } from '../Well/index';
import type { AskUserMessageProps } from './AskUserMessage.types';
import './AskUserMessage.css';

export function AskUserMessage({
  label,
  state = 'idle',
  voice = false,
  onRetry,
  className,
  id,
  style,
  ref,
  ...rest
}: AskUserMessageProps) {
  return (
    <div
      ref={ref}
      id={id}
      style={style}
      className={['mds-ask-user-message', state === 'error' ? 'mds-ask-user-message--error' : '', className]
        .filter(Boolean)
        .join(' ')}
      aria-label={`${t('ask.you')} ${label}`}
      data-ds-check="ask-user-message"
      {...rest}
    >
      <Well className="mds-ask-user-message-well">
        <span dir="auto" className="mds-ask-user-message-text mds-type-body">
          {voice ? (
            <span className="mds-ask-user-message-voice" aria-hidden="true">
              <MicIcon size={16} />
            </span>
          ) : null}
          {label}
        </span>
      </Well>
      {state === 'error' ? (
        <span className="mds-error-row">
          <span className="mds-ask-user-message-error-text mds-type-caption">{t('ask.notSent')}</span>
          {/* The error row is the 48 touch zone (its own min-block-size);
              the sm text button's visual stays 44 (23.3) — the documented
              exemption pattern of Button sm inside its 48 row. */}
          <Button variant="text" size="sm" data-ds-exempt="" onPress={onRetry}>
            {t('ask.resend')}
          </Button>
        </span>
      ) : null}
    </div>
  );
}
