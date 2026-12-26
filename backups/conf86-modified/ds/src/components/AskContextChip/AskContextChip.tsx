/**
 * AskContextChip — the fixed context chip of the Ask panel's header
 * (BATCH2-SPECS §7.2).
 *
 * - Decision 79د (MICRO-POLISH-R2 §6, ف10): the header's context
 *   chip is the SCREEN NAME ALONE («السوق») in type.label with
 *   CaretDown 12 — NO border, NO well background, NO project name
 *   (the greeting carries the project) and NEVER the drawn
 *   «تسأل عن:» prefix (the cut «…ورشة الياسمـ…» was ف10's own
 *   exhibit). The full sentence stays for the screen reader alone.
 * - NOT interactive (ق1): a plain element — chip height, chip padding;
 *   one line, ellipsized.
 */
import { ExpandIcon } from '../../icons';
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
      aria-label={t('ask.contextPrefix', { context: label })}
      {...rest}
    >
      <span className="mds-ask-context-chip-text mds-type-label">
        {label}
      </span>
      <span className="mds-ask-context-chip-caret" aria-hidden="true">
        <ExpandIcon size={14} />
      </span>
    </div>
  );
}
