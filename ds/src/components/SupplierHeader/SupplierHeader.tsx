/**
 * SupplierHeader — the supplier page/sheet header (BATCH2-SPECS §5.4).
 *
 * - EntityMark 64 with the approved badge when the supplier is; then 12;
 *   the name title-section over the caption
 *   «<المنطقة> · <العدد> عرضاً».
 * - The name is NOT a heading (market §2.1.6 قارئ الشاشة: «الاسم ليس
 *   heading» — and L7: the screen's only h1 is the bar's box, so a
 *   component-mounted h1 doubled it in every composed screen —
 *   13.2 "h1 عدد 2" on market-compose). BATCH2 §5.4 item 7's h1 was
 *   the page-era wording; the standard's L7 + the market spec rule.
 * - ق1: the count's wording follows 24.1(8) for 0/1/2/3/11.
 * - Screen reader: «مخبز الأصيل للجملة، معتمد، إربد، 12 عرضاً».
 */
import { t } from '../../i18n/ar';
import { EntityMark } from '../EntityMark/index';
import { ForwardIcon } from '../../icons';
import { Skeleton } from '../Skeleton/index';
import { IsolatedText } from '../../lib/isolate';
import type { SupplierHeaderProps } from './SupplierHeader.types';
import './SupplierHeader.css';

/** 24.1(8) count wording: «عرض واحد» / «عرضان» / «N عروض» / «N عرضاً». */
export function offersCountWord(n: number): string {
  if (n === 1) return t('supplier.oneOffer');
  if (n === 2) return t('supplier.twoOffers');
  if (n >= 3 && n <= 10) return t('supplier.offers', { n: n });
  return t('supplier.offersMany', { n: n });
}

export function SupplierHeader({
  label,
  caption,
  items,
  approved = false,
  src,
  size = 'md',
  link,
  state = 'idle',
  className,
  id,
  style,
  ref,
  ...rest
}: SupplierHeaderProps) {
  const loading = state === 'loading';
  const ariaLabel = [
    label,
    approved ? t('quote.approved') : '',
    caption ?? '',
    items !== undefined ? offersCountWord(items) : '',
  ].filter(Boolean).join(t('sr.listSeparator'));

  return (
    <div
      ref={ref}
      id={id}
      style={style}
      aria-label={ariaLabel}
      className={[
        'mds-supplier-header',
        size === 'sm' ? 'mds-supplier-header--sm' : '',
        loading ? 'mds-supplier-header--loading' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      data-ds-check="supplier-header"
      {...rest}
    >
      {loading ? (
        <>
          <EntityMark><Skeleton variant="mark" /></EntityMark>
          <span className="mds-supplier-header-id">
            <Skeleton variant="body" />
            <Skeleton variant="caption" />
          </span>
        </>
      ) : (
        <>
          {size === 'sm' ? (
            /* §2.1.6: سطر المورد داخل التفاصيل — علامة 44 بصورة أو حرف،
             * والاسم body-strong بسطرين، والشارة بجانبه، والرابط وحده
             * يُضغط (يفتح M-04 لا صفحة متجر). */
            <>
              <EntityMark value={label} src={src} size="md" tone={approved ? 'done' : undefined} />
              <span className="mds-supplier-header-id">
                <span className="mds-supplier-header-name mds-type-body-strong">
                  {label}
                  {approved ? (
                    <span className="mds-supplier-header-verified">{t('supplier.verified')}</span>
                  ) : null}
                </span>
                {caption || items !== undefined ? (
                  <span className="mds-supplier-header-caption mds-type-caption">
                    {/* 125(ب)/#106: «عضو منذ 03/2025» نص في المواصفة (0.5.4)
                        والصيغة تعزل LTR بأداة #61 — الكلمات العربية خارج
                        العزل كما في تشريح Money. */}
                    {IsolatedText({
                      text: [caption, items !== undefined ? offersCountWord(items) : '']
                        .filter(Boolean)
                        .join(` ${t('sr.listSeparator')} `),
                    })}
                  </span>
                ) : null}
                {link ? (
                  <a className="mds-supplier-header-link" href={link.href}>
                    {link.label}
                    <ForwardIcon size={16} />
                  </a>
                ) : null}
              </span>
            </>
          ) : (
            <>
              <EntityMark value={label} src={src} size="lg" tone={approved ? 'done' : undefined} />
              <span className="mds-supplier-header-id">
                <p className="mds-supplier-header-name">{label}</p>
                {caption || items !== undefined ? (
                  <span className="mds-supplier-header-caption mds-type-caption">
                    {/* 125(ب)/#106: «عضو منذ 03/2025» نص في المواصفة (0.5.4)
                        والصيغة تعزل LTR بأداة #61 — الكلمات العربية خارج
                        العزل كما في تشريح Money. */}
                    {IsolatedText({
                      text: [caption, items !== undefined ? offersCountWord(items) : '']
                        .filter(Boolean)
                        .join(` ${t('sr.listSeparator')} `),
                    })}
                  </span>
                ) : null}
                {link ? (
                  <a className="mds-supplier-header-link" href={link.href}>
                    {link.label}
                    <ForwardIcon size={16} />
                  </a>
                ) : null}
              </span>
            </>
          )}
        </>
      )}
    </div>
  );
}
