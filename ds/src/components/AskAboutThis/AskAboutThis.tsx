/**
 * AskAboutThis — the ask-about-this trigger (BATCH2-SPECS §7.10).
 *
 * - An IconButton (48) with the symbol at size.ask-symbol-inline, at
 *   the END of the metric's label line or the chart's title — never
 *   inside HeroSurface (23.21, ق2 — the caller's placement, checked by
 *   the gates).
 * - The press opens the AskPanel with the prepared question in its
 *   field — editable, NOT sent (ق1: the send is the user's press).
 * - Screen reader (§7.10 item 7, Decision 22): «اسأل مايكرو عن <label>».
 */
import { t } from '../../i18n/ar';
import { AskSymbolIcon } from '../../icons';
import { IconButton } from '../IconButton/index';
import type { AskAboutThisProps } from './AskAboutThis.types';
import './AskAboutThis.css';

export function AskAboutThis({
  label,
  value,
  onPress,
  className,
  id,
  style,
  ref,
  ...rest
}: AskAboutThisProps) {
  // The prepared question rides the app's flow (the same value it
  // passes the AskPanel) — the button itself only opens; no sending.
  void value;
  return (
    <IconButton
      ref={ref}
      id={id}
      style={style}
      label={t('sr.askAbout', { label })}
      onPress={onPress}
      className={['mds-ask-about-this', className].filter(Boolean).join(' ')}
      data-ds-check="ask-about-this"
      {...rest}
    >
      <AskSymbolIcon size={16} />
    </IconButton>
  );
}
