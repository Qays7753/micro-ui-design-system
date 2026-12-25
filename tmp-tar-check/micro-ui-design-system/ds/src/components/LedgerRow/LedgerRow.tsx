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
import { MoneyBetweenIcon, MoneyInIcon, MoneyOutIcon } from '../../icons';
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
        /* القرار 85 §3/§8: the meaning's circle leads when the host
           passes no A7 mark — the ledger's money rows previously carried
           no mark at all (ق5). Loss carries no circle (its word is the
           label). */
        mark === undefined && amount.direction !== 'none' && amount.direction !== 'loss'
          ? 'mds-ledger-row--with-circle'
          : '',
        amount.direction !== 'none' ? `mds-ledger-row--${amount.direction}` : '',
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
      {mark === undefined && amount.direction !== 'none' && amount.direction !== 'loss' ? (
        /* القرار 85 §3: the circle at 28 — FILLED green (in), HOLLOW
           petrol (out), the composite terracotta (transfer) — never
           flipped, no EntityMark around it. */
        <span className="mds-ledger-row-circle" aria-hidden="true">
          {amount.direction === 'in' ? <MoneyInIcon /> : amount.direction === 'out' ? <MoneyOutIcon /> : <MoneyBetweenIcon />}
        </span>
      ) : null}
      <span className="mds-ledger-row-text">
        <span className="mds-ledger-row-first">
          <span className="mds-ledger-row-title mds-type-body-strong mds-clamp-2">{label}</span>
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
        {/* القرار 85: the unified direction — the magnitude unsigned in
            the meaning's color; none keeps the value's own sign (below
            zero → «−» red). */}
        <Money
          value={amount.value}
          direction={amount.direction === 'none' ? undefined : amount.direction}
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
