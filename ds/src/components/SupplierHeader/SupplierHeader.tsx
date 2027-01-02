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
import { pluralNouns, t } from '../../i18n/ar';
import { pluralAr } from '../../i18n/plural';
import { EntityMark } from '../EntityMark/index';
import { ForwardIcon } from '../../icons';
import { Skeleton } from '../Skeleton/index';
import { IsolatedText } from '../../lib/isolate';
import { usePress } from '../../lib/use-press';
import type { KeyboardEvent } from 'react';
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
  card = false,
  link,
  state = 'idle',
  onPress,
  actionLabel,
  className,
  id,
  style,
  ref,
  ...rest
}: SupplierHeaderProps) {
  const loading = state === 'loading';
  /* هـ.3: ضغطة الصف بنمط المكتبة نفسه (23.2/K5) — أحداث المؤشر،
   * وإلغاء فوق 8px (تمرير لا ضغط)، وdata-pressed للحالة المرئية. */
  const { isPressed, pressProps } = usePress({ onPress });
  const ariaLabel = [
    label,
    approved ? t('quote.approved') : '',
    caption ?? '',
    items !== undefined ? (size === 'sm' ? pluralAr(items, pluralNouns.otherListings) : offersCountWord(items)) : '',
    onPress && actionLabel ? actionLabel : '',
  ].filter(Boolean).join(t('sr.listSeparator'));
  /* FIX-LIBRARY 84 (13-market S12 .rw): سطر المورّد في التفاصيل — «موثّق ·
   * 6 إعلانات أخرى» سطرًا ثانويًا واحدًا تحت الاسم، بلا عنوان ولا رابط. */
  /* الفاصل «·» كما سطر الميتا في بطاقة الإعلان (فراغان غير منفصلين). */
  const smCaption = [
    approved ? t('supplier.verified') : '',
    items !== undefined ? pluralAr(items, pluralNouns.otherListings) : '',
    caption ?? '',
  ].filter(Boolean).join('\u00A0·\u00A0');

  return (
    <div
      ref={ref}
      id={id}
      style={style}
      aria-label={ariaLabel}
      className={[
        'mds-supplier-header',
        size === 'sm' ? 'mds-supplier-header--sm' : '',
        size === 'sm' && card ? 'mds-supplier-header--card' : '',
        loading ? 'mds-supplier-header--loading' : '',
        /* هـ.3: الصف الواحد الذي يُضغط — مساس كامل ولمس 48 وذيل الفعل. */
        onPress ? 'mds-supplier-header--pressable' : '',
        isPressed ? 'mds-supplier-header--pressed' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      data-ds-check="supplier-header"
      {...(onPress
        ? {
            role: 'button' as const,
            tabIndex: 0,
            'data-pressed': isPressed || undefined,
            onKeyDown: (e: KeyboardEvent<HTMLDivElement>) => {
              // مساس لوحة المفاتيح: Enter وSpace كلاهما يفتح — ومرة واحدة.
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onPress();
              }
            },
            ...pressProps,
          }
        : {})}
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
              {/* S12 .av: العلامة 44 محايدة (status-neutral-bg) بحرف 16/600 —
                  لا لون توثيق على العلامة؛ التوثيق كلمة في السطر الثاني. */}
              <EntityMark value={label} src={src} size="md" />
              <span className="mds-supplier-header-id">
                <span className="mds-supplier-header-name mds-type-body-strong">{label}</span>
                {smCaption ? (
                  <span className="mds-supplier-header-caption mds-type-caption" data-ds-check="supplier-caption">
                    {/* 125(ب)/#106: «عضو منذ 03/2025» نص في المواصفة (0.5.4)
                        والصيغة تعزل LTR بأداة #61 — الكلمات العربية خارج
                        العزل كما في تشريح Money. */}
                    {IsolatedText({ text: smCaption })}
                  </span>
                ) : null}
                {link ? (
                  <a className="mds-supplier-header-link" href={link.href}>
                    {link.label}
                    <ForwardIcon size={16} />
                  </a>
                ) : null}
              </span>
              {onPress ? (
                /* هـ.3: ذيل الفعل في نهاية الصف — التسمية والسهم معاً،
                 * والصف كله فوقهما زر واحد. S12: السهم وحده حين لا تسمية. */
                <span className="mds-supplier-header-action" aria-hidden="true">
                  {actionLabel ? <span className="mds-supplier-header-action-label">{actionLabel}</span> : null}
                  <ForwardIcon size={16} />
                </span>
              ) : null}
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
