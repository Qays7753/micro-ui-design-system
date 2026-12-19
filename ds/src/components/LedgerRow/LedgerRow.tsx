/**
 * LedgerRow — the manage ledger row (MANAGE-SPECS 2.7, C-10).
 *
 * - The row at row-with-mark with NO mark (ق5): the first line the
 *   title body-strong (one line, ellipsized) with the optional
 *   «ملغاة» badge 8 after it, the amount Money detailed amount-row at
 *   the END with its direction (3.1); the second line the caption
 *   parts « · »-separated.
 * - The hidden amounts render «•••• د» with no sign, no color (ق3) —
 *   Money's own hidden machinery (the visibility context).
 * - Screen reader: «<العنوان>، <المبلغ بالاتجاه>، <السطر الثاني>،
 *   <ملغاة إن وُجدت>» — the words ride Money's own sr machinery.
 */
import { usePress } from '../../lib/use-press';
import { EntityMark } from '../EntityMark/index';
import { Money } from '../Money/index';
import { StatusBadge } from '../StatusBadge/index';
import type { LedgerCaptionPart, LedgerRowProps } from './LedgerRow.types';
import './LedgerRow.css';

export function LedgerRow({
  label,
  caption,
  amount,
  mark,
  cancelled,
  onPress,
  className,
  id,
  style,
  ref,
  ...rest
}: LedgerRowProps) {
  const { isPressed, pressProps } = usePress({ onPress: () => onPress?.(), disabled: false });

  return (
    <div
      ref={ref}
      id={id}
      style={style}
      className={[
        'mds-ledger-row',
        mark !== undefined ? 'mds-ledger-row--with-mark' : '',
        isPressed ? 'mds-ledger-row--pressed' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      data-ds-check="ledger-row"
      /* القرار 75(أ): the list-row marker for the Surface list hairline. */
      data-ds-row=""
      {...rest}
      {...pressProps}
    >
      {/* A7 (`mark`†): the party's EntityMark when the host opts in — the
          72 row-with-mark anatomy; NO mark stays the default (C5). */}
      {mark !== undefined ? <EntityMark value={mark} /> : null}
      <span className="mds-ledger-row-text">
        <span className="mds-ledger-row-first">
          <span className="mds-ledger-row-title mds-type-body-strong">{label}</span>
          {cancelled ? <StatusBadge tone="neutral" label={cancelled.label} /> : null}
        </span>
        <span className="mds-ledger-row-caption mds-type-caption">
          {caption.map((part, i) => (
            <span key={i} className="mds-ledger-row-caption-part">
              {i > 0 ? <span aria-hidden="true"> · </span> : null}
              {partToNode(part)}
            </span>
          ))}
        </span>
      </span>
      <span className="mds-ledger-row-amount mds-type-amount-row">
        <Money
          value={amount.value}
          flow={amount.direction === 'in' ? 'in' : amount.direction === 'out' ? 'out' : undefined}
          disabled={amount.muted || cancelled !== undefined}
        />
      </span>
    </div>
  );
}

function partToNode(part: string | LedgerCaptionPart): React.ReactNode {
  if (typeof part === 'string') return part;
  return (
    <>
      {part.label ? `${part.label} ` : ''}
      <Money value={part.money} />
    </>
  );
}
