/**
 * AskNavResult — the single-object answer (BATCH2-SPECS §7.7).
 *
 * - The app's object card (OrderCard or a short DebtCard — WITHOUT its
 *  action, ق2) wrapped as ONE link: the whole card opens the object
 *  sheet above the panel (sheet-2 — the app's own sheet).
 * - ق1: the link's name is the object's own name — never a word
 *  starting with «افتح» (و-2 item 19).
 * - The object deleted (gone): the card dims to text-secondary and the
 *  «لم يعد موجوداً» line shows; the press is gone with it.
 */
import { t } from '../../i18n/ar';
import { usePress } from '../../lib/use-press';
import type { AskNavResultProps } from './AskNavResult.types';
import './AskNavResult.css';

export function AskNavResult({
  label,
  children,
  gone = false,
  onPress,
  className,
  id,
  style,
  ref,
  ...rest
}: AskNavResultProps) {
  const { isPressed, pressProps } = usePress({ onPress: () => !gone && onPress?.(), disabled: gone });

  return (
    <div
      ref={ref}
      id={id}
      style={style}
      role="link"
      tabIndex={gone ? -1 : 0}
      aria-label={gone ? t('manage.gonePair', { label, gone: t('ask.gone') }) : label}
      className={[
        'mds-ask-nav-result',
        gone ? 'mds-ask-nav-result--gone' : '',
        isPressed ? 'mds-ask-nav-result--pressed' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      data-ds-check="ask-nav-result"
      {...pressProps}
      {...rest}
    >
      <div className="mds-ask-nav-result-card">{children}</div>
      {gone ? <span className="mds-ask-nav-result-gone mds-type-caption">{t('ask.gone')}</span> : null}
    </div>
  );
}
