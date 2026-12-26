/**
 * ListingCard — one offer in the market grid (BATCH2-SPECS §5.1 + MARKET
 * 2.1.1).
 *
 * Batch-2 form (button root) — unchanged:
 * - The 4:3 figure is reserved before load (ق1); photos crop center with
 *   the entity-image-edge inset; none: the camera glyph in text-secondary
 *   centered on the well — an OWNER DECISION (REPORT-B fix round 2).
 * - Title body-strong 2 lines; the amount-row price (tiers say «من»);
 *   unavailable: a NEUTRAL badge replaces the price; visitor:
 *   LockedDetails — ق3: no number anywhere in the page.
 * - Market prices are not project amounts: hidden mode leaves them.
 *
 * Market form (MARKET 2.1.1, A9 — any market option present) — a
 * div role="link" root (the spec reads the card as a link with the full
 * composed name) so the save button can nest over the photo:
 * - The FIXED anatomy from the top (75هـ.2): the 4:3 photo, the title
 *   (body-strong, 2 lines), the price (ONE line, Money — 79ز: the ONE
 *   most prominent text), then the ONE meta row: supplier + city
 *   captions in text-secondary with AT MOST ONE badge («موثّق») riding
 *   IN that line — never a standalone row (the badges were competing
 *   with the price). Rows gap layout.row-line-gap; photo-to-title
 *   layout.card-media-padding. The time row, the min-order line and
 *   the informational used/jordan tags left the card with 75هـ.2 (they
 *   live in M-09); the functional tag states (unavailable/busy/mine)
 *   stay over the photo (bottom start, StatusBadge neutral) beside the
 *   save button (top end, DriverCard's favorite pattern — 48 touch
 *   zone, Fill alone carries the state, ق2: never fires onPress).
 * - The price line's parts keep to themselves: the unit drops to its
 *   own line alone, the amount is never clipped (ق3); «السعر عند
 *   التواصل» replaces the whole line; `stale` carries ToneWaiting 14 +
 *   the hint; `notice` is a StatusBadge under (M-11's price change).
 * - `state="unavailable"`: the saved listing that is gone — grayscale
 *   photo, the «لم يعد متاحاً» Prohibit tag, the price/lines/time rows
 *   disappear, and «أزل» (a text sm button, only with `onRemove` — never
 *   a dead button) takes their place; the card never opens (concept
 *   §13.1). `state="preview"`: no press, no save, no focus.
 * - `size="mini"`: the 120-wide card — photo 104, one-line title, the
 *   prefix + amount alone in label-strong; nothing else rides it.
 * - Large font: a container query on the CARD's width (never the font
 *   ratio) turns it horizontal when the text column would drop under
 *   size.listing-card-text-min (6em) — practically 360 at 150% and 320
 *   at 125% (ق5); the em inside the query tracks the card's own
 *   inherited font, proven on both engines.
 * - Screen reader: «{title}، {price in words}، {supplier}، {lines}،
 *   {tag fullLabel}، موثّق»; the save button: «احفظ الإعلان، {title}»
 *   with aria-pressed.
 */
import { useState } from 'react';
import { t, getMoneyTexts } from '../../i18n/ar';
import { AmountVisibilityProvider } from '../../lib/amount-visibility';
import { IsolatedText } from '../../lib/isolate';
import { Money } from '../Money/index';
import { formatMoney } from '../../lib/format-money';
import { usePress } from '../../lib/use-press';
import { CameraIcon, ProhibitIcon, SaveIcon, ToneWaitingIcon, VerifiedIcon } from '../../icons';
import { Button } from '../Button/index';
import { EntityMark } from '../EntityMark/index';
import { Skeleton } from '../Skeleton/index';
import { StatusBadge } from '../StatusBadge/index';
import type { ListingCardProps, ListingPrice } from './ListingCard.types';
import './ListingCard.css';

/** The market price words: Money `detailed` (decision 26). */
function priceAria(price: ListingPrice): string {
  if (price.byRequest || price.amount === undefined) return t('listing.priceOnRequest');
  return formatMoney(price.amount, { texts: getMoneyTexts() }).aria;
}

export function ListingCard({
  label,
  value,
  caption,
  tone = 'flat',
  supplier,
  image,
  icon,
  unavailable = false,
  locked = false,
  onPress,
  state = 'idle',
  aspect = '4:3',
  price,
  saved,
  onSave,
  verified = false,
  tag,
  lines,
  stale = false,
  notice,
  size = 'md',
  flip = false,
  onRemove,
  className,
  id,
  style,
  ref,
  ...rest
}: ListingCardProps) {
  const loading = state === 'loading';
  const marketUnavailable = state === 'unavailable';
  const preview = state === 'preview';
  const mini = size === 'mini';
  const isSaved = saved ?? false;
  /* The market form is active when any MARKET 2.1.1 option is present —
     the batch-2 button form stays exactly as it was otherwise. */
  const market = Boolean(
    price
    || tag
    || notice
    || saved !== undefined
    || onSave
    || verified
    || lines !== undefined
    || stale
    || mini
    || marketUnavailable
    || preview,
  );
  /* R2-D3 (العين الجديدة): the mini card's money — the digits ride ALONE
   * in their LTR island and «د» flows after them as plain text, exactly
   * the full card's Money anatomy (measured live: the whole-display
   * island glued «د» INSIDE, so RTL read «من د 35,000» with the unit
   * stuck between the prefix and the number). The VALUE is the host's
   * own — passed to formatMoney as-is (the fils→dinars conversion is
   * the data layer's contract, R4-49 — never the card's). */
  const miniMoney =
    mini && price && price.amount !== undefined
      ? formatMoney(price.amount, { texts: getMoneyTexts() })
      : null;
  const { isPressed, pressProps } = usePress({
    onPress: () => onPress?.(),
    /* R2 §2 («وتبقى البطاقة قابلة للفتح»): البطاقة غير المتاحة تُفتح
     * كغيرها — التشبع والشفافية والشارة والسعر المستبدل تشريح بصري
     * فقط. يبقى الإرسال معطلاً في التحميل والمعاينة فقط. */
    disabled: loading || preview,
  });

  if (loading && !market) {
    return (
      <div className="mds-listing-card mds-listing-card--loading" aria-busy="true" id={id} style={style}>
        <span className="mds-listing-card-figure"><Skeleton variant="body" /></span>
        <span className="mds-listing-card-body">
          <Skeleton variant="body" />
          <Skeleton variant="caption" />
        </span>
      </div>
    );
  }

  /* ---------- the market form (MARKET 2.1.1) ---------- */
  if (market) {
    const rootClasses = [
      'mds-listing-card',
      'mds-listing-card--market',
      aspect === 'square' || mini ? 'mds-listing-card--square' : '',
      mini ? 'mds-listing-card--mini' : '',
      flip ? 'mds-listing-card--flip' : '',
      marketUnavailable ? 'mds-listing-card--unavailable' : '',
      preview ? 'mds-listing-card--preview' : '',
      isPressed ? 'mds-listing-card--pressed' : '',
      className,
    ].filter(Boolean).join(' ');

    /* R2 §2 (التحميل): المربع 1:1 بئر الهيكل ثم ثلاثة مستطيلات بعرض
       50% و90% و60% — لا أربعة أسطر. */
    if (loading) {
      return (
        <div className={rootClasses} aria-busy="true" id={id} style={style} data-ds-check="listing-card" {...rest}>
          <span className="mds-listing-card-figure mds-listing-card-figure--square">
            <Skeleton variant="body" className="mds-listing-card-figure-filler" />
          </span>
          <span className="mds-listing-card-body">
            <Skeleton variant="body" className="mds-listing-card-skeleton-1" />
            <Skeleton variant="body" className="mds-listing-card-skeleton-2" />
            <Skeleton variant="caption" className="mds-listing-card-skeleton-3" />
          </span>
        </div>
      );
    }

    /* R2 §2: سطر الميتا «{المدينة} · {منذ}» وحده بعد السعر والعنوان —
     * اسم المورد غاب عن البطاقة (في M-09)، و«موثّق» أيقونة فوق الصورة
     * تُقرأ للقارئ لا تُرى نصاً. */
    const ariaName = [
      label,
      marketUnavailable ? t('listing.unavailablePrice') : price ? priceAria(price) : '',
      ...(marketUnavailable ? [] : (lines ?? [])),
      tag && !marketUnavailable ? (tag.fullLabel ?? tag.label) : '',
      verified ? t('listing.verifiedWord') : '',
    ].filter(Boolean).join(t('sr.listSeparator'));

    /* The save button (the DriverCard favorite pattern): renders only
       with an action or a saved state (#39: never a dead button), never
       in preview or mini (mini has none by spec) — and not in the
       unavailable card (its one action is «أزل»). ق2: its press never
       fires the card's onPress. */
    const saveButton = !preview && !mini && !marketUnavailable && (onSave || isSaved) ? (
      <button
        type="button"
        className={['mds-listing-card-save', isSaved ? 'mds-listing-card-save--saved' : ''].filter(Boolean).join(' ')}
        aria-pressed={isSaved}
        aria-label={t('listing.saveOf', { name: label })}
        onClick={(e) => {
          e.stopPropagation();
          onSave?.();
        }}
        onPointerDown={(e) => e.stopPropagation()}
        onPointerUp={(e) => e.stopPropagation()}
      >
        {/* The Fill icon ALONE carries the saved state; the swap rides
            opacity on the quick step (A8's motion.duration.xs). */}
        <span className="mds-listing-card-save-icons" aria-hidden="true">
          <SaveIcon size={20} className="mds-listing-card-save-icon-regular" />
          <SaveIcon size={20} weight="fill" className="mds-listing-card-save-icon-filled" />
        </span>
      </button>
    ) : null;

    return (
      <div
        ref={ref as unknown as React.Ref<HTMLDivElement>}
        id={id}
        style={style}
        className={rootClasses}
        data-ds-check="listing-card"
        {...(onPress && !preview ? {
          role: 'link',
          tabIndex: 0,
          'aria-label': ariaName,
        } : {})}
        {...pressProps}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && onPress && !preview) {
            e.preventDefault();
            onPress?.();
          }
        }}
        {...rest}
      >
        {/* The STACK carries the flip: the card is the container the query
            reads (its own width), and a container query can never style
            the container ITSELF — so the axis switch rides this inner
            stack (the card keeps its padded shell around the row). */}
        <span className="mds-listing-card-stack">
          {/* R2 §2: الصورة مربعة (1:1) في نمط السوق دائماً — خيار
              aspect يبقى لعقد نمط الدفعة الثانية (4:3 الافتراضي). */}
          <span className={['mds-listing-card-figure', 'mds-listing-card-figure--square'].filter(Boolean).join(' ')}>
          <MarketPhoto image={image} categoryIcon={icon} />
          {/* R2 §2: موثّق — أيقونة SealCheck 16 Fill بلون brand-text في
              دائرة 24 بخلفية surface، على الصورة في الزاوية العليا من
              جهة البداية (انتقل من سطر الميتا إلى الصورة). */}
          {verified && !mini ? (
            <span className="mds-listing-card-verified">
              <VerifiedIcon size={16} aria-hidden="true" />
            </span>
          ) : null}
          {saveButton}
          {(tag || marketUnavailable) && !preview && !mini ? (
            <span className="mds-listing-card-tag">
              <StatusBadge
                tone="neutral"
                label={marketUnavailable ? t('listing.noLonger') : tag!.label}
                icon={marketUnavailable ? <ProhibitIcon size={14} /> : tag!.icon}
              />
            </span>
          ) : null}
        </span>
        <span className="mds-listing-card-body">
          {/* The tag's TWIN: the horizontal flip shows this one as the
              text column's FIRST row (96 does not fit the tag over the
              photo) and hides the one over the photo — one live node in
              the a11y tree at a time (2.1.1's horizontal card). */}
          {tag && !marketUnavailable && !preview && !mini ? (
            <span className="mds-listing-card-tag-inline">
              <StatusBadge tone="neutral" label={tag.label} icon={tag.icon} />
            </span>
          ) : null}
          {mini ? (
            /* Mini: keeps its own anatomy — the one-line title FIRST,
               then the prefix + digits island (R2 §2 is the GRID card;
               the strip's mini rides the 75هـ.2+R2-D3 contract). */
            <>
              <span className="mds-listing-card-title">{label}</span>
              <span className="mds-listing-card-price mds-listing-card-price--mini">
                {price?.prefix ? <span className="mds-listing-card-price-prefix mds-type-label-strong">{price.prefix}</span> : null}
                {miniMoney ? (
                  <span className="mds-listing-card-price-amount mds-type-label-strong">
                    <bdi className="mds-listing-card-price-digits" dir="ltr">
                      {miniMoney.sign}
                      {miniMoney.int}
                      {miniMoney.frac ? <span className="mds-listing-card-price-frac">{miniMoney.frac}</span> : null}
                    </bdi>
                    {miniMoney.unit ? <span className="mds-listing-card-price-unit-mini">{miniMoney.unit}</span> : null}
                  </span>
                ) : null}
              </span>
            </>
          ) : (
            /* R2 §2: السعر أول شيء تحت الصورة (قرار السوق)، ثم العنوان
               سطرين، ثم سطر الميتا الواحد «{المدينة} · {منذ}». */
            <>
              {marketUnavailable ? (
                /* «غير متاح» بلون ثانوي بلا خط السعر العريض — مثل «السعر
                   عند التواصل» لا «—» (R2 §2 «غير متاح»). */
                <span className="mds-listing-card-price mds-listing-card-price--unavailable mds-type-label">{t('listing.unavailablePrice')}</span>
              ) : price ? (
                <span className="mds-listing-card-price mds-listing-card-price--market">
                  {price.byRequest || price.amount === undefined ? (
                    /* «السعر عند التواصل» replaces the whole line. */
                    <span className="mds-listing-card-price-onrequest mds-type-label-strong">{t('listing.priceOnRequest')}</span>
                  ) : (
                    <>
                      {price.prefix ? <span className="mds-listing-card-price-prefix mds-type-caption">{price.prefix}</span> : null}
                      {/* و-2 item 8: every amount rides Money — and market
                          prices are NOT project amounts (9.9), so the
                          provider reset keeps them visible (23.22). */}
                      <AmountVisibilityProvider hidden={false}>
                        <Money value={price.amount} size="md" />
                      </AmountVisibilityProvider>
                      {price.unit ? <span className="mds-listing-card-price-unit mds-type-caption">{t('listing.perUnit', { unit: price.unit })}</span> : null}
                    </>
                  )}
                </span>
              ) : null}
              <span className="mds-listing-card-title">{label}</span>
              {/* R2 §2 — سطر الميتا الواحد: «{المدينة} · {منذ}» وحده،
                  واسم المورد في M-09. الفاصل «·» ملتصق بفراغين غير
                  قابلين للكسر (C2.4) فلا يبدأ سطراً عند الخط الكبير. */}
              {lines?.length ? (
                <span className="mds-listing-card-meta mds-type-caption">
                  {lines.map((line, i) => (
                    <span className="mds-listing-card-meta-part" key={i}>
                      {/* البند 163/فحص 21: التاريخ في سطر الميتا (نصاً خاماً
                          مثل «· 08/12/2026») كان بلا عزل LTR — الأجزاء
                          تمرّ بالعزل المشترك نفسه (bdi dir="ltr" على كل
                          تشغيلة أرقام، R3)، والنص العربي يبقى خاماً. */}
                      {`${i > 0 ? '\u00A0·\u00A0' : ''}`}
                      {IsolatedText({ text: line })}
                    </span>
                  ))}
                </span>
              ) : null}
              {marketUnavailable && onRemove ? (
                /* «أزل» فعل البطاقة غير المتاحة في المحفوظة (concept
                   §13.1) — تحت السطرين، والبطاقة تبقى قابلة للفتح
                   (R2 §2). */
                <Button variant="text" size="sm" className="mds-listing-card-remove" onPress={onRemove}>
                  {t('listing.remove')}
                </Button>
              ) : null}
            </>
          )}
          {!mini && !marketUnavailable && stale ? (
            <span className="mds-listing-card-stale mds-type-caption">
              <ToneWaitingIcon size={14} className="mds-listing-card-stale-icon" aria-hidden="true" />
              {t('listing.staleHint')}
            </span>
          ) : null}
          {!mini && !marketUnavailable && notice ? (
            <span className="mds-listing-card-notice">
              <StatusBadge tone={notice.tone} label={notice.label} icon={notice.icon} />
            </span>
          ) : null}
        </span>
        </span>
      </div>
    );
  }

  /* ---------- the batch-2 form (unchanged) ---------- */
  const ariaLabel = [
    label,
    unavailable ? t('listing.unavailable') : locked ? '' :
      value !== undefined ? formatMoney(value, { texts: getMoneyTexts() }).aria : '',
    unavailable || locked || value !== undefined ? `${caption ?? ''}` : '',
    supplier ?? '',
  ].filter(Boolean).join(t('sr.listSeparator'));

  return (
    <button
      ref={ref as unknown as React.Ref<HTMLButtonElement>}
      type="button"
      id={id}
      style={style}
      className={[
        'mds-listing-card',
        isPressed ? 'mds-listing-card--pressed' : '',
        className,
      ].filter(Boolean).join(' ')}
      aria-label={ariaLabel}
      data-ds-check="listing-card"
      {...pressProps}
      {...rest}
    >
      <span className="mds-listing-card-figure">
        {image ? (
          <img
            className={['mds-media-fill', /* small-image heuristic is the app's */ '']
              .filter(Boolean).join(' ')}
            src={image}
            alt=""
            aria-hidden="true"
            loading="lazy"
          />
        ) : (
          <CameraIcon size={24} className="mds-listing-card-figure-empty" aria-hidden="true" />
        )}
      </span>
      <span className="mds-listing-card-body">
        <span className="mds-listing-card-title">{label}</span>
        {unavailable ? (
          <StatusBadge tone="neutral" label={t('listing.unavailable')} />
        ) : locked ? (
          /* ق3: the visitor sees NO number — the locked block carries no
             digits; its aria says the price is hidden. */
          <span className="mds-listing-card-unit" aria-hidden="true">••••</span>
        ) : value !== undefined ? (
          <span className="mds-listing-card-price">
            {tone === 'tiers' ? <span className="mds-listing-card-unit">{t('listing.from')}</span> : null}
            {/* و-2 item 8: every amount rides Money — and market prices are
                NOT project amounts (9.9), so the provider reset keeps them
                visible when the app hides project amounts (23.22). */}
            <AmountVisibilityProvider hidden={false}>
              <Money value={value} size="lg" />
            </AmountVisibilityProvider>
            {caption ? <span className="mds-listing-card-unit">{t('listing.perUnit', { unit: caption })}</span> : null}
          </span>
        ) : null}
        {supplier ? (
          <span className="mds-listing-card-supplier">
            <EntityMark value={supplier} size="sm" />
            <span className="mds-listing-card-supplier-name mds-type-caption mds-truncate">{supplier}</span>
          </span>
        ) : null}
      </span>
    </button>
  );
}

/** The market photo (R2 §2 الحركة): the well (surface-well + the category
 * icon 32 / the camera glyph) is the BASE layer the figure always paints
 * — the img rides ON TOP of it and appears with an opacity fade over
 * motion.duration.sm once it LOADS (over the skeleton/well), so the box
 * never jumps and never flashes empty. A failed load leaves the well
 * alone (the error state IS the no-photo state per R2 §2). */
function MarketPhoto({ image, categoryIcon }: { image?: string; categoryIcon?: React.ReactNode }) {
  const [photoState, setPhotoState] = useState<'loading' | 'loaded' | 'failed'>(
    image ? 'loading' : 'failed',
  );
  const [lastSrc, setLastSrc] = useState(image);
  if (lastSrc !== image) {
    setLastSrc(image);
    setPhotoState(image ? 'loading' : 'failed');
  }
  return (
    <>
      <span className="mds-listing-card-figure-fallback" aria-hidden="true">
        {categoryIcon ? (
          <span className="mds-listing-card-figure-category">{categoryIcon}</span>
        ) : (
          <CameraIcon size={24} className="mds-listing-card-figure-empty" />
        )}
      </span>
      {image && photoState !== 'failed' ? (
        <img
          className={[
            'mds-listing-card-photo',
            photoState === 'loaded' ? 'mds-listing-card-photo--loaded' : '',
          ].filter(Boolean).join(' ')}
          src={image}
          alt=""
          aria-hidden="true"
          loading="lazy"
          onLoad={() => setPhotoState('loaded')}
          onError={() => setPhotoState('failed')}
        />
      ) : null}
    </>
  );
}
