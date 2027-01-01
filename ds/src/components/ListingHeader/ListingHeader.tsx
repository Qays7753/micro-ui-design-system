/**
 * ListingHeader — the listing detail's header (MICRO-MARKET-2.0 §3.2, S12).
 *
 * - Under the gallery: the title (20/28/600, 16 below the picture), then
 *   the price (24/34/600 display number, «من» and «/ رول» 14 secondary, the
 *   unit «د» at 0.6em), then one caption line «جديد · الزرقاء · منذ
 *   أسبوع» (13/20 secondary, 4 under the price). No dashes-as-badges (§3.2).
 * - The price's four forms (§3.2): fixed («6.300 د / رول»), by quantity
 *   («من 6.300 د / رول»), starts at («يبدأ من 6.300 د»), on request
 *   («السعر عند التواصل» — the note 20/28/600, no number and no row 3
 *   after it). The app passes the words; the library draws the shapes.
 * - Measured on the approved model at 360 (design-kit/13-market S12): the
 *   title 296×56 (two lines), the price row 296×34, the caption 296×20 at
 *   +4; the prefix and the unit word 14/24 weight 400 in text-secondary.
 * - The caption line rides the shared isolation (isolate.tsx): a date or a
 *   number inside it never flips, and « · » never starts nor ends a line.
 */
import { t } from '../../i18n/ar';
import { IsolatedText } from '../../lib/isolate';
import { Money } from '../Money/index';
import type { ListingHeaderProps } from './ListingHeader.types';
import './ListingHeader.css';

export function ListingHeader({ title, price, lines, className, id, style, ref, ...rest }: ListingHeaderProps) {
  const classes = ['mds-listing-header', className].filter(Boolean).join(' ');
  return (
    <header ref={ref} id={id} style={style} className={classes} data-ds-check="listing-header" {...rest}>
      <h2 className="mds-listing-header-title">{title}</h2>
      {price.byRequest ? (
        /* §3.2: «السعر عند التواصل» — the note in the title's weight, no number */
        <p className="mds-listing-header-price mds-listing-header-price--note">{t('listing.priceOnRequest')}</p>
      ) : price.amount != null ? (
        <p className="mds-listing-header-price">
          {price.prefix ? <small className="mds-listing-header-price-part">{price.prefix}</small> : null}
          <Money value={price.amount} size="inherit" unit="small" className="mds-listing-header-amount" />
          {price.unit ? <small className="mds-listing-header-price-part">/ {price.unit}</small> : null}
        </p>
      ) : null}
      {lines && lines.length > 0 ? (
        <p className="mds-listing-header-meta mds-type-caption">{IsolatedText({ text: lines.join(' · ') })}</p>
      ) : null}
    </header>
  );
}
