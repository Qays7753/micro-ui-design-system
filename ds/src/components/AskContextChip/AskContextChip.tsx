/**
 * AskContextChip — the fixed context chip of the Ask panel's header
 * (BATCH2-SPECS §7.2).
 *
 * - NOT interactive (ق1): a plain element — chip height, r-full,
 *   surface-well, chip padding; the text caption-strong in
 *   text-secondary, one line, clipped.
 * - The screen reader reads the full sentence «تسأل عن: …» (§7.2
 *   item 7) — the label carries the words; the chip owns the prefix.
 */
import { t } from '../../i18n/ar';
import type { AskContextChipProps } from './AskContextChip.types';
import './AskContextChip.css';

export function AskContextChip({
  label,
  className,
  id,
  style,
  ref,
  ...rest
}: AskContextChipProps) {
  return (
    <div
      ref={ref}
      id={id}
      style={style}
      className={['mds-ask-context-chip', className].filter(Boolean).join(' ')}
      data-ds-check="ask-context-chip"
      {...rest}
    >
      <span className="mds-ask-context-chip-text mds-type-caption-strong">
        {t('ask.contextPrefix', { context: label })}
      </span>
    </div>
  );
}
