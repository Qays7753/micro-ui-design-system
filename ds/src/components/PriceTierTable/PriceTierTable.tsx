/**
 * PriceTierTable — a listing's price tiers (BATCH2-SPECS §5.3 + market
 * §2.1.4 / A9).
 *
 * - A semantic three-column table: «من» / «إلى» / the price column —
 *   «سعر الكرتونة» with the listing's REAL unit (`unit` /
 *   `unitForms.defined`; FIX-LIBRARY 83: never a fixed «للعبوة»), or
 *   «سعر الوحدة» when no unit is given; the LAST tier's «إلى» reads
 *   «فما فوق»; the price column carries Money (tabular digits).
 * - `columns="from"` (market §2.1.4): TWO columns — «الكمية» و«سعر
 *   {unit}» (the real unit) — the quantity cell reads «من {n} {unit}»; no «إلى»: the
 *   table is ordered, and each tier's bound is the previous one's start.
 * - `highlight` (Decision 23/ت10): ONE highlighted row — background
 *   brand-signal-tint with the word «كميتك» (caption-strong,
 *   text-primary) in the quantity cell instead of a ✓ — a highlight,
 *   not a selection. The swap rides `opacity` in motion.duration.xs.
 * - locked (visitor): the LockedDetails SHAPE — three well rows, no
 *   numbers in the page at all (ق1).
 * - Screen reader: the table is named «شرائح السعر» (caption); the
 *   highlighted row reads «الشريحة المطابقة لكميتك».
 */
import { t } from '../../i18n/ar';
import { Money } from '../Money/index';
import type { PriceTierUnitForms } from '../PriceTierBuilder/index';
import type { PriceTierTableProps } from './PriceTierTable.types';
import './PriceTierTable.css';

/** The price column's heading (FIX-LIBRARY 83): the catalog's defined
 *  form («الكرتونة») when the host passes `unitForms`, else the bare unit
 *  word with its article from the dictionary («سعر الكرتونة»), else
 *  «سعر الوحدة» — the heading names the real unit, never a fixed pack. */
export function unitHeading(unit: string | undefined, unitForms?: PriceTierUnitForms): string {
  if (unitForms?.defined) return t('tier.priceOfUnit', { unit: unitForms.defined });
  if (!unit) return t('tier.unitPrice');
  return t('tier.priceOfArticle', { unit });
}

export function PriceTierTable({
  items,
  variant = 'table',
  columns = 'range',
  unit,
  unitForms,
  highlight,
  size = 'md',
  locked = false,
  className,
  id,
  style,
  ref,
  ...rest
}: PriceTierTableProps) {
  const priceHeading = unitHeading(unit, unitForms);
  if (locked) {
    return (
      <div
        ref={ref}
        id={id}
        style={style}
        aria-label={t('tier.tableName')}
        className={['mds-price-tier-table-locked', className].filter(Boolean).join(' ')}
        data-ds-check="price-tier-table"
        {...rest}
      >
        <span className="mds-price-tier-table-locked-row" aria-hidden="true" />
        <span className="mds-price-tier-table-locked-row" aria-hidden="true" />
        <span className="mds-price-tier-table-locked-row" aria-hidden="true" />
      </div>
    );
  }

  /* 13-market S12/S13 (the kit): the cards shape — a named list of tier
   * chips (the table's caption word still names it); the highlight chip
   * carries the highlightSr word. Not a table element: the chips are
   * status cells, not tabular data rows. */
  if (variant === 'cards') {
    return (
      <div
        ref={ref}
        id={id}
        style={style}
        role="list"
        aria-label={t('tier.tableName')}
        className={['mds-price-tier-cards', size === 'sm' ? 'mds-price-tier-cards--price-sm' : '', className]
          .filter(Boolean)
          .join(' ')}
        data-ds-check="price-tier-table"
        {...rest}
      >
        {items.map((tier, i) => {
          const mine = highlight === i;
          return (
            <div
              key={`${tier.from}-card-${i}`}
              role="listitem"
              aria-label={mine ? t('tier.highlightSr') : undefined}
              className={['mds-price-tier-card', mine ? 'mds-price-tier-card--yours' : '']
                .filter(Boolean)
                .join(' ')}
            >
              <span className="mds-price-tier-card-qty mds-type-caption">
                {t('tier.fromQty', { n: tier.from, unit: unit ?? '' })}
              </span>
              <span className="mds-price-tier-card-price">
                <Money value={tier.price} />
              </span>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <table
      ref={ref as React.Ref<HTMLTableElement>}
      id={id}
      style={style}
      className={['mds-price-tier-table', className].filter(Boolean).join(' ')}
      data-ds-check="price-tier-table"
      {...(rest as React.TableHTMLAttributes<HTMLTableElement>)}
    >
      <caption>{t('tier.tableName')}</caption>
      <thead>
        <tr>
          {columns === 'from' ? (
            <>
              <th scope="col">{t('tier.quantity')}</th>
              <th scope="col">{priceHeading}</th>
            </>
          ) : (
            <>
              <th scope="col">{t('tier.from')}</th>
              <th scope="col">{t('tier.to')}</th>
              <th scope="col">{priceHeading}</th>
            </>
          )}
        </tr>
      </thead>
      <tbody>
        {items.map((tier, i) => {
          const last = i === items.length - 1;
          const mine = highlight === i;
          return (
            <tr
              key={`${tier.from}-${i}`}
              className={mine ? 'mds-price-tier-table-row--yours' : undefined}
              aria-label={mine ? t('tier.highlightSr') : undefined}
            >
              {columns === 'from' ? (
                <>
                  <td>
                    <span className="mds-price-tier-table-qty">
                      {mine ? <span className="mds-price-tier-table-yours">{t('tier.yours')}</span> : null}
                      <span>{t('tier.fromQty', { n: tier.from, unit: unit ?? '' })}</span>
                    </span>
                  </td>
                  <td><Money value={tier.price} /></td>
                </>
              ) : (
                <>
                  <td>
                    <span className="mds-price-tier-table-qty">
                      {mine ? <span className="mds-price-tier-table-yours">{t('tier.yours')}</span> : null}
                      <span>{tier.from}</span>
                    </span>
                  </td>
                  <td>{last || tier.to === undefined ? t('tier.andAbove') : tier.to}</td>
                  <td><Money value={tier.price} /></td>
                </>
              )}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
