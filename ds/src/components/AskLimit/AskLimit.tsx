/**
 * AskLimit — the out-of-scope answer (BATCH2-SPECS §7.8).
 *
 * - In the answer's place: info icon 20 in text-secondary, 8, then the
 *   body sentence in text-secondary. NO problem color (ق1), NO button.
 * - The screen reader hears «Micro: <الجملة>» (§7.8 item 7).
 */
import { t } from '../../i18n/ar';
import { InfoIcon } from '../../icons';
import { IsolatedText } from '../../lib/isolate';
import type { AskLimitProps } from './AskLimit.types';
import './AskLimit.css';

/** القرار 6: العدد الباقي يظهر حين تبقى 3. */
const SHOW_FROM = 3;

export function AskLimit({
  label = '',
  count,
  time,
  className,
  id,
  style,
  ref,
  ...rest
}: AskLimitProps) {
  if (count !== undefined && count > SHOW_FROM) return null;
  const left = count !== undefined && count > 0;
  const text =
    count === undefined ? label
    : count <= 0 ? t('ask.limit.over')
    : count === 1 ? t('ask.limit.one')
    : count === 2 ? t('ask.limit.two')
    : t('ask.limit.few', { count });
  const back = count !== undefined && !left && time ? t('ask.limit.back', { time }) : undefined;
  const works = count !== undefined && !left ? t('ask.limit.works') : undefined;
  return (
    <div
      ref={ref}
      id={id}
      style={style}
      className={['mds-ask-limit', className]
        .filter(Boolean)
        .join(' ')}
      role="status"
      aria-label={`${t('ask.microPrefix')} ${[text, back, works].filter(Boolean).join(' ')}`}
      data-ds-check="ask-limit"
      {...rest}
    >
      <span className="mds-ask-limit-icon" aria-hidden="true">
        <InfoIcon size={20} />
      </span>
      <span className={`mds-ask-limit-text ${left ? 'mds-type-caption' : 'mds-type-body'}`}>
        {text}
        {back ? <span className="mds-ask-limit-line"><IsolatedText text={back} /></span> : null}
        {works ? <span className="mds-ask-limit-line">{works}</span> : null}
      </span>
    </div>
  );
}
