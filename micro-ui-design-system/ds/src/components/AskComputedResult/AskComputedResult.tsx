/**
 * AskComputedResult — a computed number inside an answer
 * (BATCH2-SPECS §7.5).
 *
 * - A Surface with the surface-edge border (on the panel's white
 *   background): MetricSmall (the label + the number-lg), then 8, then
 *   the source link «كيف حُسبت؟» (caption-strong, underlined 23.24(9)).
 * - ق1: NO source (items) → the component does not render at all.
 * - The link opens the second sheet (sheet-2): «مصدر الرقم», the way
 *   line, and the source rows.
 * - Screen reader (§7.5 item 7): «<label>، <value>» and the link reads
 *   «كيف حُسبت <label>».
 */
import { useState } from 'react';
import { t } from '../../i18n/ar';
import { MetricSmall } from '../MetricSmall/index';
import { Sheet } from '../Sheet/index';
import { Surface } from '../Surface/index';
import type { AskComputedResultProps } from './AskComputedResult.types';
import './AskComputedResult.css';

export function AskComputedResult({
  label,
  value,
  items,
  trailing,
  className,
  id,
  style,
  ref,
  ...rest
}: AskComputedResultProps) {
  const [open, setOpen] = useState(false);
  // ق1: a number without a source is never shown (9.11).
  if (!items) return null;

  return (
    <>
      <Surface
        ref={ref}
        id={id}
        style={style}
        className={['mds-ask-computed', className].filter(Boolean).join(' ')}
        data-ds-check="ask-computed-result"
        {...rest}
      >
        <MetricSmall label={label} value={value} trailing={trailing} />
        <button
          type="button"
          className="mds-ask-computed-link mds-type-caption-strong"
          aria-label={t('sr.howCalculated', { label })}
          onClick={() => setOpen(true)}
        >
          {t('ask.howCalculated')}
        </button>
      </Surface>
      {open ? (
        <Sheet label={t('ask.numberSource')} onDismiss={() => setOpen(false)}>
          <div className="mds-sheet-body">
            <span className="mds-ask-computed-way mds-type-caption">{items.caption}</span>
            <Surface>{items.rows}</Surface>
          </div>
        </Sheet>
      ) : null}
    </>
  );
}
