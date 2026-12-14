/**
 * ReportItem — one reported listing in the reports list
 * (BATCH2-SPECS §6.4).
 *
 * - The ObjectRow anatomy: mark 44, the name, the most frequent reason
 *   as the caption, the end column = the counted reports in amount-row
 *   («3 بلاغات») + the waiting StatusBadge at 3 or more (the spec's
 *   threshold — a comparison, not arithmetic).
 * - The count's wording rides pluralAr (بلاغ / بلاغان / 3 بلاغات) —
 *   the forms live in the domains dictionary (ق1).
 * - The press opens the app's DecisionCard in the keep/stop mode —
 *   the app's composition, never rendered here.
 * - Screen reader (§6.4 item 7): «قماش ساتان، السبب: سعر مضلل،
 *   3 بلاغات».
 */
import { t } from '../../i18n/ar';
import { pluralAr } from '../../i18n/plural';
import { reportNouns } from '../../i18n/ar-domains';
import { ObjectRow } from '../ObjectRow/index';
import { StatusBadge } from '../StatusBadge/index';
import type { ReportItemProps } from './ReportItem.types';
import './ReportItem.css';

export function ReportItem({
  label,
  caption,
  value,
  leading,
  onPress,
  disabled,
  className,
  id,
  style,
  ref,
  ...rest
}: ReportItemProps) {
  const counted = pluralAr(value, reportNouns.reports);
  const badge = value >= 3 ? <StatusBadge tone="waiting" /> : null;
  const aria = [label, `${t('report.reasonPrefix')}${caption}`, counted]
    .filter(Boolean)
    .join(t('sr.listSeparator'));

  return (
    <ObjectRow
      label={label}
      caption={caption}
      leading={leading}
      value={<span className="mds-report-item-count mds-type-amount-row">{counted}</span>}
      trailing={badge}
      onPress={onPress}
      disabled={disabled}
      className={['mds-report-item', className].filter(Boolean).join(' ')}
      id={id}
      style={style}
      ref={ref}
      data-ds-check="report-item"
      aria-label={aria}
      {...rest}
    />
  );
}
