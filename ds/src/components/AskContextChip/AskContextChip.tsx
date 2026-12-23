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
 * - MICRO-ASK-CHAT-1.0 §2.1/§7 (decision 84's `caption` option): the
 *   TWO-LINE header — the project in type.label-strong with
 *   caret-down 16, and below it the caption («من: مشروعي الآن») in
 *   type.micro's size at weight 400. The one-line mode is untouched:
 *   the option switches the shape, the owner's priority («ما يظهر في
 *   الشاشة هو مكوّن المكتبة نفسه») — the app passes the caption, the
 *   library draws the two lines.
 */
import { ExpandIcon } from '../../icons';
import { t } from '../../i18n/ar';
import type { AskContextChipProps } from './AskContextChip.types';
import './AskContextChip.css';

export function AskContextChip({
  label,
  caption,
  className,
  id,
  style,
  ref,
  ...rest
}: AskContextChipProps) {
  /* §2.1: a non-empty caption is the two-line header's switch — an
   * empty string is a forgotten prop, not a mode. */
  const twoLines = (caption ?? '') !== '';
  const classes = [
    'mds-ask-context-chip',
    twoLines ? 'mds-ask-context-chip--caption' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');
  return (
    <div
      ref={ref}
      id={id}
      style={style}
      className={classes}
      data-ds-check="ask-context-chip"
      /* ف10: the one-line chip clips — the full sentence rides
       * aria-label for the reader alone. The two-line header draws
       * BOTH lines whole (nothing clipped), so the reader takes the
       * drawn words themselves and no aria-label overrides them. */
      aria-label={twoLines ? undefined : t('ask.contextPrefix', { context: label })}
      {...rest}
    >
      <span className="mds-ask-context-chip-line">
        <span
          className={[
            'mds-ask-context-chip-text',
            twoLines ? 'mds-type-label-strong' : 'mds-type-label',
          ].join(' ')}
        >
          {label}
        </span>
        <span className="mds-ask-context-chip-caret" aria-hidden="true">
          <ExpandIcon size={twoLines ? 16 : 14} />
        </span>
      </span>
      {twoLines ? <span className="mds-ask-context-chip-caption">{caption}</span> : null}
    </div>
  );
}
