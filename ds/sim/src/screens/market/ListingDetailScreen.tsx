/**
 * M-09/M-10 — تفاصيل الإعلان والمعرض (مواصفة السوق §6): صفحة قرار
 * والسعر في الشاشة الأولى. الشريط الفرعي «تفاصيل الإعلان» و«اسأل» و
 * `more`† (شارك وأبلغ — قرار المالك 2026-12-13: المشاركة في ⋮)،
 * والمعرض 4:3 بعرض الشاشة (bleed) والحفظ وحده فوق الصورة (قرار 6)،
 * وهـ.3 (MICRO-VISUAL-POLISH-1.0) ترتيب احترافي: سطح واحد للأساسيات
 * (العنوان h2 ثم السعر ثم سطر «منذ … · شوهد … مرة») يضم الحاسبة
 * (قرار 8) ثم سطح المورد — علامة 44 والاسم و«موثّق» والمدينة المشتقة
 * من إعلانات المورد نفسها و«إعلانات أخرى»، صف واحد يُضغط ويفتح نتائج
 * المورد (القرار 73ج: هوية المورد قبل «معلومات التعامل») — ثم معلومات
 * التعامل في سطح واحد: القيم القصيرة (التوصيل والدفع والحد الأدنى)
 * خلايا بعمودين كنمط P3 والبقية صفوفاً، ثم الوصف ثم المواصفات
 * (الخيارات أول ثلاثة)، والإعلانات المشابهة، والسطر الثابت، وشريط
 * التواصل الثابت (قرار 7) — الرقم عند أول ضغطة (2.1.7). الزائر يرى
 * الأسعار والتواصل والحفظ والبلاغ تفتح الدخول (M-12). عرض المورد:
 * إحصاءات وشريط تحديث سريع وعدّل. M-10: العارض عند ضغط المعرض.
 */
import {
  Button,
  ContactBar,
  Gallery,
  InlineBanner,
  KeyValueList,
  ListingCard,
  MetricSmall,
  Money,
  PriceTierTable,
  QuantityStepper,
  Section,
  StatusBadge,
  SupplierHeader,
  Surface,
} from '@micro/ds';
import { useState } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { ContextBarShell } from '../parts';
import {
  MK,
  deliversText,
  hoursText,
  isWithinHours,
  marketCardProps,
  marketPhotoUrl,
  servesText,
  unitSingular,
  unitWithCount,
  whatsappMessage,
} from './marketParts';
import { marketSupplierById, marketSupplierCity } from '../../data/marketData';
import { marketCategoryById } from '../../data/marketCategories';
import {
  AvailabilityIcon,
  ClockIcon,
  DeliveryIcon,
  InfoIcon,
  MapPinIcon,
  MinOrderIcon,
  PaymentIcon,
  SaveIcon,
  SelectedIcon,
  ServiceAreaIcon,
} from '@micro/ds';

/** بديل المعرض الرقمي (الجزء 4): لمن photos: 0 وحده — بطاقة رمادية
 * برقم الموضع. الإعلانات ذات الصور تأخذ ملفاتها الحقيقية من
 * public/market عبر marketPhotoUrl. */
function photoUrl(n: number): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="270"><rect width="360" height="270" fill="#eceff1"/><rect x="8" y="8" width="344" height="254" fill="none" stroke="#c8cdd0" stroke-width="2" rx="16"/><text x="180" y="160" font-size="72" text-anchor="middle" fill="#9aa3a7" font-family="sans-serif">${n}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

/** M-09 — تفاصيل الإعلان. */
export function ListingDetailScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const listing = state.market.listings.find((l) => l.id === state.ui.openListing) ?? null;
  const [viewer, setViewer] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);
  // الحاسبة (قرار 8): القيمة الأولى أقل طلب.
  const [qty, setQty] = useState(listing?.minOrderQty ?? 1);
  const [qtyHint, setQtyHint] = useState<string | null>(null);
  // جلسة الإعلان: تغيّره (إعلان آخر أو أقل طلب مختلف) يعيد ضبط الحاسبة
  // والعارض — إعداد الحالة أثناء الرسم (النمط الرسمي) لا بأثر:
  // setState داخل أثر يمنعه react-hooks/set-state-in-effect.
  const detailSession = `${listing?.id ?? 'none'}:${listing?.minOrderQty ?? ''}`;
  const [detailSessionSeen, setDetailSessionSeen] = useState(detailSession);
  if (detailSessionSeen !== detailSession) {
    setDetailSessionSeen(detailSession);
    setQty(listing?.minOrderQty ?? 1);
    setQtyHint(null);
    setPhotoIndex(0);
    setViewer(false);
  }

  if (listing === null) {
    return (
      <div className="sim-screen" data-sim-screen-body="marketListing">
        <ContextBarShell backTo="السوق" title={MK.details.title} />
        <div className="sim-screen__body sim-market-empty">
          <p>{MK.saved.unavailable}</p>
          <Button variant="secondary" onPress={() => dispatch({ type: 'market/openHome' })}>
            ارجع إلى السوق
          </Button>
        </div>
      </div>
    );
  }

  const cat = marketCategoryById(listing.category);
  const supplier = marketSupplierById(listing.supplierId);
  /* «إعلانك» بشرط البطاقة نفسه (supplierId==='aseel' && !isGuest) في كل
   * قوائم السوق — كان هنا role==='supplier' وحده فيفتح المالك بطاقة
   * «إعلانك» فيرى مورّداً آخر بزريّ اتصال (رصد المنسق 27/12). */
  const isGuest = state.role === 'guest' && !state.buyer;
  const isMine = listing.supplierId === 'aseel' && !isGuest;
  const publicVisible = listing.status === 'published';
  const unit = unitSingular(listing.unit);
  const photos = Array.from({ length: Math.max(listing.photos, 1) }, (_, i) => ({ value: i < listing.photos ? marketPhotoUrl(listing.id, i + 1) : photoUrl(i + 1), caption: listing.title }));
  const within = isWithinHours(listing);
  const offHours = !within && listing.hours.mode === 'set';
  const needsQty = (listing.pricing === 'fixed' || listing.pricing === 'tiered') && listing.unit != null;
  const dailyLimit = state.market.contactedToday.length >= 50;
  const revealed = state.market.revealedNumbers.includes(listing.id);
  const saved = state.market.savedIds.includes(listing.id);
  const similar = state.market.listings.filter((l) => l.id !== listing.id && l.status === 'published' && l.category === listing.category).slice(0, 10);
  const tierIndex = listing.tiers ? listing.tiers.findIndex((t) => qty >= t.from) : -1;
  const tier = tierIndex >= 0 ? listing.tiers?.[tierIndex] : undefined;
  const estimate = listing.pricing === 'fixed' && listing.price != null ? qty * listing.price : listing.pricing === 'tiered' && tier ? qty * tier.price : null;

  const openMore = () => dispatch({ type: 'ui/openSheet', id: 'market-more' });
  const toggleSave = () => {
    if (isGuest) dispatch({ type: 'ui/openSheet', id: `market-login:save:${listing.id}` });
    else dispatch({ type: 'market/toggleSave', id: listing.id });
  };
  // الزائر: الزران يفتحان الدخول؛ والأولى للمسجل تفتح النصيحة (M-13)،
  // والثانية تنفّذ من onBeforeOpen — والرقم لا يأتي إلا مع الطلب (ق1).
  const barGate = (channel: 'call' | 'whatsapp') => {
    if (isGuest) {
      dispatch({ type: 'ui/openSheet', id: 'market-login:call' });
      return;
    }
    if (!state.market.safetySeen) {
      dispatch({ type: 'ui/openSheet', id: 'market-safety' });
      return;
    }
    void channel;
  };

  return (
    <div className="sim-screen sim-screen--sub" data-sim-screen-body="marketListing">
      <ContextBarShell backTo="السوق" title={MK.details.title} onMore={isMine ? openMore : publicVisible ? openMore : undefined} />
      <div className="sim-screen__body sim-market-detail">
        {/* المعرض 4:3 بعرض الشاشة — الحفظ وحده فوق الصورة (قرار 6)،
            والضغط عليه يفتح العارض (M-10). */}
        <div
          className="sim-market-gallery"
          onClick={() => setViewer(true)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') setViewer(true);
          }}
          role="button"
          tabIndex={0}
          aria-label={`صور ${listing.title}`}
        >
          <Gallery
            items={photos}
            bleed
            value={photoIndex}
            onChange={setPhotoIndex}
            overlays={{
              end: !isMine ? (
                <span
                  role="button"
                  tabIndex={0}
                  aria-pressed={saved}
                  aria-label={saved ? MK.details.removeSaveLabel : MK.details.saveLabel}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleSave();
                  }}
                >
                  <SaveIcon size={24} weight={saved ? 'fill' : 'regular'} />
                </span>
              ) : undefined,
            }}
          />
        </div>
        {viewer ? (
          <div className="sim-market-viewer">
            <Gallery items={photos} mode="viewer" value={photoIndex} onChange={setPhotoIndex} onDismiss={() => setViewer(false)} />
          </div>
        ) : null}

        {/* الوسوم فوق العنوان في التفاصيل (كما كانت فوق سطح
            الأساسيات). */}
        <div className="sim-market-tags" role="list">
          {listing.sub ? (
            <span role="listitem">
              <StatusBadge tone="neutral">{`${listing.sub}`}</StatusBadge>
            </span>
          ) : null}
          {listing.condition ? (
            <span role="listitem">
              <StatusBadge tone="neutral">{MK.condition[listing.condition]}</StatusBadge>
            </span>
          ) : null}
          {listing.madeInJordan ? (
            <span role="listitem">
              <StatusBadge tone="neutral">{MK.filter.jordan}</StatusBadge>
            </span>
          ) : null}
        </div>

        {/* هـ.3 (MICRO-VISUAL-POLISH-1.0): سطح واحد للأساسيات — العنوان،
            ثم السعر، ثم سطر «منذ … · شوهد … مرة»، والحاسبة (قرار 8) في
            السطح نفسه — لا سطح لكل عنصر (ط.0). */}
        <Section label={MK.details.priceLabel}>
          <Surface>
            <h2 className="sim-market-detail__title">{listing.title}</h2>
            {listing.pricing === 'fixed' ? (
              <p className="sim-market-price">
                <Money value={listing.price ?? 0} size="lg" />
                {unit ? <span className="sim-market-price__unit"> / {unit}</span> : null}
              </p>
            ) : null}
            {listing.pricing === 'tiered' ? (
              <>
                <p className="sim-market-price__label">{MK.price.tiersTitle}</p>
                <PriceTierTable
                  columns="from"
                  unit={unit}
                  items={(listing.tiers ?? []).map((t) => ({ from: t.from, price: t.price }))}
                  highlight={tierIndex >= 0 ? tierIndex : undefined}
                />
              </>
            ) : null}
            {listing.pricing === 'startsAt' ? (
              <p className="sim-market-price">
                <span className="sim-market-price__prefix">{MK.price.startsAt} </span>
                <Money value={listing.price ?? 0} size="lg" />
              </p>
            ) : null}
            {listing.pricing === 'byRequest' ? (
              <>
                <p className="sim-market-price__label">{MK.price.byRequest}</p>
                {listing.priceNote ? <p className="sim-market-detail__note">{listing.priceNote}</p> : null}
              </>
            ) : null}
            <p className="sim-market-detail__meta">{`${listing.postedAt}${listing.views > 0 ? ` · ${MK.details.views(listing.views)}` : ''}`}</p>
            {needsQty ? (
              <div className="sim-market-calc">
                <QuantityStepper
                  label={MK.quantity(unit)}
                  min={listing.minOrderQty ?? 1}
                  step={listing.multiple ?? 1}
                  value={qty}
                  onChange={(v) => {
                    setQty(v);
                    const min = listing.minOrderQty ?? 1;
                    const mult = listing.multiple ?? 1;
                    if (v < min) setQtyHint(MK.minOrderLine(min, unitWithCount(min, listing.unit)));
                    else if (mult > 1 && v % mult !== 0) setQtyHint(MK.multiplesLine(mult));
                    else setQtyHint(null);
                  }}
                />
                {estimate != null ? (
                  <p className="sim-market-calc__estimate" aria-live="polite">
                    {MK.price.estimate}: <Money value={estimate} />
                  </p>
                ) : null}
                {qtyHint ? <p className="sim-market-calc__hint">{qtyHint}</p> : null}
                {/* R2-D5: سطر «تقدير غير ملزم» مع الحاسبة وحدها — لا مع
                    «السعر عند التواصل» حيث لا تقدير في الشاشة أصلاً. */}
                <p className="sim-market-detail__fixed">
                  <InfoIcon size={16} /> {MK.price.estimateNote}
                </p>
              </div>
            ) : null}
          </Surface>
        </Section>

        {/* عرض المورد: الإحصاءات بدل التواصل (15.2) وحالته. */}
        {isMine ? (
          <Section label={MK.details.stats.period30}>
            <Surface>
              <div className="sim-market-stats">
                <MetricSmall label={MK.details.stats.views} value={String(listing.views)} />
                <MetricSmall label={MK.details.stats.contacts} value={String(listing.contacts30d)} />
                <MetricSmall label={MK.details.stats.saves} value={String(listing.saves)} />
              </div>
            </Surface>
          </Section>
        ) : null}

        {/* تنبيه الحداثة الواحد. */}
        {listing.status === 'needsAvailability' && !isMine ? <InlineBanner tone="waiting" label={MK.details.staleFresh} /> : null}
        {listing.availability === 'temporarilyUnavailable' ? <InlineBanner tone="info" label={MK.details.staleTemp} /> : null}
        {listing.availability === 'busy' ? <InlineBanner tone="info" label={MK.details.staleBusy} /> : null}

        {/* القرار 73ج (R2-D9) ثم هـ.3: هوية المورد وتوثيقه تقرآن قبل
            «معلومات التعامل» — قرار «هل أتعامل مع هذا؟» يسبق شروط العرض.
            سطح المورد: علامة 44 والاسم و«موثّق» والمدينة (مشتقة من
            إعلاناته نفسها) و«إعلانات أخرى» — صف واحد يُضغط ويفتح
            نتائج المورد (M-04). */}
        {!isMine && supplier ? (
          <Section label={MK.details.supplier}>
            <Surface>
              <SupplierHeader
                size="sm"
                label={supplier.name}
                approved={supplier.verified}
                caption={marketSupplierCity(supplier.id, state.market.listings) || undefined}
                {...(state.market.listings.some((l) => l.supplierId === supplier.id && l.status === 'published' && l.id !== listing.id)
                  ? {
                      actionLabel: MK.details.otherListings,
                      onPress: () =>
                        dispatch({
                          type: 'market/openResults',
                          scope: 'supplier',
                          supplierId: supplier.id,
                          title: MK.results.supplierTitle(supplier.name),
                        }),
                    }
                  : {})}
              />
            </Surface>
          </Section>
        ) : null}

        {/* هـ.3: معلومات التعامل في سطح واحد (ط.0) — القيم القصيرة
            (التوصيل والدفع وأقل طلب) خلايا بعمودين كنمط P3، والطويلة
            (الموقع والتوفر وساعات التواصل) صفوفاً كاملة بعدها. */}
        <Section label={MK.details.dealing}>
          <Surface>
            <div className="sim-market-dealing">
              <KeyValueList
                variant="icon"
                columns={2}
                items={[
                  ...(listing.unit ? [{ icon: <DeliveryIcon size={20} />, label: MK.details.deliversLabel, value: deliversText(listing) }] : []),
                  // فاصل «·» بفراغين غير قابلين للكسر (نمط R2-D4): لا ينهي «·» سطراً عند الخط 200% (C2.4/13.9).
                  { icon: <PaymentIcon size={20} />, label: MK.paymentLabel, value: listing.payments.map((p) => MK.payments[p]).join('\u00A0·\u00A0') },
                  ...(listing.unit && listing.minOrderQty != null
                    ? [
                        {
                          icon: <MinOrderIcon size={20} />,
                          label: MK.details.minOrderLabel,
                          value: `${MK.minOrder(listing.minOrderQty, unitWithCount(listing.minOrderQty, listing.unit))}${(listing.multiple ?? 1) > 1 ? `\u00A0·\u00A0${MK.multiples(listing.multiple ?? 1)}` : ''}`,
                        },
                      ]
                    : []),
                ]}
              />
              <KeyValueList
                variant="icon"
                items={[
                  { icon: <MapPinIcon size={20} />, label: MK.filter.location, value: `${listing.area}، ${listing.city}` },
                  { icon: <AvailabilityIcon size={20} />, label: MK.filter.availability, value: MK.availability[listing.availability] },
                  ...(cat?.kind === 'service' ? [{ icon: <ServiceAreaIcon size={20} />, label: MK.filter.serves, value: servesText(listing) }] : []),
                  {
                    icon: <ClockIcon size={20} />,
                    label: MK.details.hoursLabel,
                    value: hoursText(listing),
                    trailing: within ? (
                      <StatusBadge tone="done">
                        <SelectedIcon size={14} /> {MK.details.nowAvailable}
                      </StatusBadge>
                    ) : (
                      <StatusBadge tone="neutral">{MK.details.offHoursBadge}</StatusBadge>
                    ),
                  },
                ]}
              />
            </div>
          </Surface>
        </Section>

        {/* هـ.3: الوصف أولاً ثم المواصفات — «الوصف، ثم المواصفات». */}
        <Section label={MK.details.description}>
          <p className="sim-market-detail__desc">{listing.description}</p>
        </Section>

        {/* المواصفات: الخيارات المتاحة أول ثلاثة. */}
        {listing.options?.length ? (
          <Section label={MK.details.options(listing.options.length)} caption={listing.options.length}>
            <Surface>
              <div className="sim-rows">
                {listing.options.slice(0, 3).map((o) => (
                  <p key={o.name} className="sim-market-option">
                    <span className="sim-market-option__name">{o.name}</span>
                    <Money value={o.price} />
                  </p>
                ))}
              </div>
            </Surface>
          </Section>
        ) : null}

        {/* إعلانات مشابهة (mini). */}
        {similar.length > 0 && !isMine ? (
          <Section label={MK.details.similar}>
            {/* MICRO-R7 (11-ads §1): صف الإعلانات المشابهة صنف المكوّن
                نفسه mds-card-strip — يبلغ حافة الشاشة بعقد margin السالب
                (هامش الشاشة نفسه) ويمر بالإصبع بلا مقبض؛ بطاقاته المصغرة
                بسعرها ووحدتها وعنوانها سطرين بلا سطر الميتا (11-ads §2). */}
            <div className="mds-card-strip">
              {similar.map((l) => (
                <ListingCard
                  key={l.id}
                  {...marketCardProps(l, { saved: state.market.savedIds.includes(l.id), onOpen: () => dispatch({ type: 'market/openListing', id: l.id }), mini: true })}
                />
              ))}
            </div>
          </Section>
        ) : null}

        <p className="sim-market-detail__fixed">
          <InfoIcon size={16} /> {MK.details.noticeLine}
        </p>
        <div className="sim-market-contact-space" />
      </div>

      {/* شريط التواصل الثابت (قرار 7) — أو شريط المورد في عرضه. */}
      {isMine ? (
        <div className="sim-market-supplier-bar">
          <Button variant="secondary" onPress={() => dispatch({ type: 'ui/openSheet', id: 'market-quick' })}>
            {MK.details.supplierBar.quickUpdate}
          </Button>
          <Button variant="secondary" onPress={() => dispatch({ type: 'market/editorStart', mode: 'edit', listingId: listing.id })}>
            {MK.details.supplierBar.edit}
          </Button>
        </div>
      ) : publicVisible ? (
        isGuest || !state.market.safetySeen ? (
          // الزائر أو أول تواصل: الزران يفتحان الدخول/النصيحة أولاً
          // (M-12/M-13) ثم ينفّذ التواصل بعدها (2.2.6: بعد الدخول
          // يُنفَّذ الفعل نفسه).
          <div className="sim-market-gate-bar">
            <Button variant="primary" onPress={() => barGate('call')}>
              {MK.details.call}
            </Button>
            {listing.whatsapp ? (
              <Button variant="secondary" onPress={() => barGate('whatsapp')}>
                {MK.details.whatsapp}
              </Button>
            ) : null}
          </div>
        ) : (
          <ContactBar
            placement="sticky"
            label={supplier?.name ?? ''}
            value={revealed ? listing.phone : ''}
            channels={listing.whatsapp ? 'both' : 'call'}
            primaryChannel={offHours && listing.whatsapp ? 'whatsapp' : listing.preferredChannel}
            status={offHours ? { text: MK.details.offHours(hoursText(listing)) } : dailyLimit ? { text: MK.details.dailyLimit } : undefined}
            disabled={dailyLimit}
            numberLine="bottom"
            pair="links"
            showNumber={revealed}
            message={whatsappMessage(listing, needsQty && qty > (listing.minOrderQty ?? 0) ? { n: qty, unit: unitWithCount(qty, listing.unit) } : undefined)}
            onBeforeOpen={async () => {
              // الرقم عند أول ضغطة (2.1.7): يُطلب ويُسجَّل التواصل —
              // ومعه وقت الضغطة لمشغّل M-15 (الثلاثون ثانية).
              dispatch({ type: 'market/contact', id: listing.id, at: Date.now() });
              dispatch({ type: 'market/numberReveal', id: listing.id });
              return listing.phone;
            }}
          />
        )
      ) : null}
    </div>
  );
}
