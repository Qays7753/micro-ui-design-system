/**
 * Statement — the manage statement (MANAGE-SPECS 2.11, P-31/32/33).
 *
 * - A Surface per section (surface-to-surface between them): the
 *   optional title-card title, then the rows by their kind —
 *   item (body / Money detailed body), subtotal (body-strong /
 *   amount-row, a hairline line-table line above then 4), total
 *   (title-card 48-high, a hairline border-field line above then 4),
 *   note (caption text-secondary full width, no amount).
 * - indent 1 adds statement-indent at the row's START.
 * - The amounts END-aligned on the money edge (tabular Money) — the
 *   negatives with their sign, no brackets, no color (ق4).
 * - Screen reader: each section role="table" with its title, each row
 *   a row with rowheader + cell; total is preceded by «المجموع».
 * - ق1: lines ONLY above subtotal and total. ق2: every amount is
 *   Money. ق3: the amounts' END edge equal within a section ±0.5px.
 */
import { t } from '../../i18n/ar';
import { Money } from '../Money/index';
import { Skeleton } from '../Skeleton/index';
import { Surface } from '../Surface/index';
import type { StatementProps, StatementRow } from './Statement.types';
import './Statement.css';

export function Statement({
  items,
  state = 'idle',
  className,
  id,
  style,
  ref,
  ...rest
}: StatementProps) {
  if (state === 'loading') {
    return (
      <div
        ref={ref}
        id={id}
        style={style}
        className={['mds-statement', 'mds-statement--loading', className].filter(Boolean).join(' ')}
        data-ds-check="statement"
        {...rest}
      >
        <Surface>
          <span className="mds-statement-skeleton">
            <Skeleton variant="body" />
            <Skeleton variant="body" />
            <Skeleton variant="body" />
          </span>
        </Surface>
      </div>
    );
  }

  if (state === 'empty') {
    return (
      <div
        ref={ref}
        id={id}
        style={style}
        className={['mds-statement', className].filter(Boolean).join(' ')}
        data-ds-check="statement"
        {...rest}
      >
        <span className="mds-statement-empty mds-type-body">{t('manage.emptyPeriod')}</span>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      id={id}
      style={style}
      className={['mds-statement', className].filter(Boolean).join(' ')}
      data-ds-check="statement"
      {...rest}
    >
      {items.map((section, i) => (
        <div key={i} className="mds-statement-section" role="table" aria-label={section.title}>
          <Surface>
            {section.title ? (
              <span className="mds-statement-title mds-type-title-card">{section.title}</span>
            ) : null}
            {section.rows.map((row, j) => (
              <StatementLine key={j} row={row} />
            ))}
          </Surface>
        </div>
      ))}
    </div>
  );
}

function StatementLine({ row }: { row: StatementRow }) {
  if (row.mode === 'note') {
    return (
      <span className="mds-statement-note mds-type-caption">{row.label}</span>
    );
  }

  const isTotal = row.mode === 'total';

  return (
    <span
      className={[
        'mds-statement-row',
        `mds-statement-row--${row.mode}`,
        row.indent ? 'mds-statement-row--indent' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      role="row"
    >
      <span
        className={[
          'mds-statement-row-label',
          row.mode === 'item' ? 'mds-type-body' : isTotal ? 'mds-type-title-card' : 'mds-type-body-strong',
        ]
          .filter(Boolean)
          .join(' ')}
        role="rowheader"
      >
        {isTotal ? <span className="mds-visually-hidden">{t('manage.srTotal')}</span> : null}
        {/* «كيف حُسبت» (ROUND-FIX ب7): the operation sign leads the name in
            its own slot, a decoration the reader does not hear (Q12). */}
        {row.leading !== undefined && row.leading !== null ? (
          <span className="mds-statement-row-leading" aria-hidden="true">{row.leading}</span>
        ) : null}
        {row.label}
      </span>
      <span className="mds-statement-row-amount mds-type-amount-row" role="cell">
        {row.amount?.unknown ? (
          <span className="mds-statement-unknown mds-type-caption">{t('manage.unknownBalance')}</span>
        ) : (
          /* a `null` value is MISSING («—»), never zero (BRIEF §8). */
          <Money value={row.amount?.value === undefined ? 0 : row.amount.value} direction={row.amount?.direction} />
        )}
      </span>
    </span>
  );
}
