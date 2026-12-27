/**
 * AskLimit — the out-of-scope answer (BATCH2-SPECS §7.8).
 *
 * - In the answer's place: info icon 20 in text-secondary, 8, then the
 *   body sentence in text-secondary. NO problem color (ق1), NO button.
 * - The screen reader hears «Micro: <الجملة>» (§7.8 item 7).
 */
import { t } from '../../i18n/ar';
import { InfoIcon } from '../../icons';
import type { AskLimitProps } from './AskLimit.types';
import './AskLimit.css';

export function AskLimit({
  tone = 'neutral',
  label,
  className,
  id,
  style,
  ref,
  ...rest
}: AskLimitProps) {
  return (
    <div
      ref={ref}
      id={id}
      style={style}
      className={['mds-ask-limit', `mds-ask-limit--${tone}`, className]
        .filter(Boolean)
        .join(' ')}
      role="status"
      aria-label={`${t('ask.microPrefix')} ${label}`}
      data-ds-check="ask-limit"
      {...rest}
    >
      <span className="mds-ask-limit-icon" aria-hidden="true">
        <InfoIcon size={20} />
      </span>
      <span className="mds-ask-limit-text mds-type-body">{label}</span>
    </div>
  );
}
