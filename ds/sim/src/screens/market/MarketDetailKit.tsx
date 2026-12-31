/**
 * MarketDetailKit.tsx — تفاصيل الإعلان حرفياً من نماذج
 * docs/design-system/design-kit/13-market (S12 الشاشة الأولى، S13 كاملة،
 * S14 حالات زرّي الاتصال) — أمر المالك 26/12/2026 الجزء 2، خلف
 * MARKET_NEXT_READY = false في ملفات جديدة للخامس وحده.
 *
 * البنية (S12/S13): الشريط 56 (رجوع 48/40 واسم 17 و«⋯» واسأل)، المعرض
 * 4:3 بعرض الشاشة ونقاط فوقه في جُرم معتم وحفظ 40 في طرفه، سطح الأساسيات
 * (العنوان 20/600 ثم السعر ثم سطر الحالة)، «السعر حسب الكمية» ببطاقات
 * الشرائح الثلاث (الشريحة المطابقة تملأ البترولي وتتبدل مع العدد)، عدّاد
 * الوجوه مع «المجموع تقريباً»، صف المورّد (علامة 44 والاسم و«موثّق · N
 * إعلانات أخرى» والسهم)، «كيف تشتري» (صفوف 56 بأيقونات 22 وشارة «الآن»)،
 * الوصف، سطر الإخلاء، والشريط السفلي الثابت (اتصل بترولي وواتساب أخضر).
 *
 * الحالات (الجزء 2 بند 3): سعر واحد بلا كميات (fixed بلا عدّاد)، إعلان
 * غير متاح (سطر الحال + الزران معطّلان)، إعلانك أنت (إحصاءات وشريط
 * المورد: تحديث سريع وتعديل)، واسم طويل يلتف على 320. الرجوع يعيد إلى
 * موضعك في القائمة نفسه (ت9 في App — هذا الملف لا يلمس التمرير).
 *
 * الإدخال للقياس: ‎?detail=<معرف الإعلان> وحده (كالباب ‎?panel=k01 —
 * لا مدخل مستخدم والمفتاح مطفأ معه على main).
 */
import {
  ArrowBackIcon,
  BackIcon,
  ClockIcon,
  ContactBar,
  DeliveryIcon,
  Gallery,
  InlineBanner,
  MapPinIcon,
  MetricSmall,
  MicroLogo,
  MinOrderIcon,
  Money,
  MoreIcon,
  PaymentIcon,
  PhoneIcon,
  PriceTierTable,
  QuantityStepper,
  SaveIcon,
  StatusBadge,
  SelectedIcon,
  VerifiedIcon,
  WhatsappIcon,
} from '@micro/ds';
import { useState } from 'react';
import { usePress } from '@micro/ds';
import { useSim, useSimDispatch } from '../../state/store';
import {
  MK,
  deliversText,
  hoursText,
  isWithinHours,
  marketPhotoUrl,
  unitSingular,
  unitWithCount,
  whatsappMessage,
} from './marketParts';
import { marketSupplierById } from '../../data/marketData';
import './MarketDetailKit.css';

/** ‎?detail=<id> — مدخل القياس وحده؛ لا قيمة بلا المفتاح (عقد الباب). */
function detailParam(): string | undefined {
  return new URLSearchParams(window.location.search).get('detail') ?? undefined;
}

/** كلمات الشاشة حرفياً من النموذج (S12/S13) — تختلف عن كتالوج M-09
 * القديم حيث اختلف النموذج: «المورّد» (لا «المورد») وشارة «الآن»
 * وقسم «كيف تشتري» وسطر الإخلاء بلفظ النموذج نفسه. */
const KIT = {
  back: 'رجوع',
  moreLabel: 'المزيد',
  askSr: 'اسأل مايكرو',
  title: 'تفاصيل الإعلان',
  supplier: 'المورّد',
  howToBuy: 'كيف تشتري',
  nowBadge: 'الآن',
  fromPrefix: 'من',
  tiersTitle: 'السعر حسب الكمية',
  totalApprox: 'المجموع تقريباً',
  noticeLine: 'مايكرو يعرّفك على المورّد فقط. الاتفاق والدفع بينكما.',
} as const;

/** «موثّق · N إعلانات أخرى» بصيغة العدد العربية الصحيحة. */
function otherListingsLine(count: number): string {
  if (count === 1) return 'إعلان آخر';
  if (count === 2) return 'إعلانان آخران';
  return `${count} إعلانات أخرى`;
}

/** زر الشاشة بنمط التطبيق نفسه (23.2): usePress — اللمس الحقيقي
 *  والإلكتروني يطلقان onPress بالسلوك الموحّد، والكلاس المضغوط
 *  من عائد الأداة (لا onClick مباشراً في أي زر). */
function KitPress({ className, fire, children, sr }: {
  className: string;
  fire: () => void;
  children: React.ReactNode;
  sr?: string;
}) {
  const { isPressed, pressProps } = usePress({ onPress: fire });
  return (
    <button
      type="button"
      className={[className, isPressed ? 'kit-pressed' : ''].filter(Boolean).join(' ')}
      aria-label={sr}
      {...pressProps}
    >
      {children}
    </button>
  );
}

export function MarketDetailKit() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const [paramId] = useState<string | undefined>(detailParam);
  const listing =
    state.market.listings.find((l) => l.id === (paramId ?? state.ui.openListing)) ?? null;
  const [photoIndex, setPhotoIndex] = useState(0);
  const [qty, setQty] = useState(listing?.minOrderQty ?? 1);
  // جلسة الإعلان: تغييره يعيد ضبط العدّاد والصورة (إعداد الحالة أثناء
  // الرسم — النمط الرسمي للمحاكاة، لا أثراً).
  const session = `${listing?.id ?? 'none'}:${listing?.minOrderQty ?? ''}`;
  const [sessionSeen, setSessionSeen] = useState(session);
  if (sessionSeen !== session) {
    setSessionSeen(session);
    setQty(listing?.minOrderQty ?? 1);
    setPhotoIndex(0);
  }

  if (listing === null) {
    return (
      <div className="sim-screen sim-screen--sub" data-sim-screen-body="marketListing-kit">
        <header className="kit-tb">
          <KitPress className="kit-b" sr={KIT.back} fire={() => dispatch({ type: 'ui/back' })}>
            {/* S12: سهم الرجوع الممتلئ (ArrowBackIcon — مسار النموذج
                ‏M221.66 نفسه)، لا الشرطة ‏› (رصد المنسق 27/12). */}
            <span className="kit-ib"><ArrowBackIcon size={22} /></span>
          </KitPress>
          <h1 className="kit-title">{KIT.title}</h1>
        </header>
        <div className="sim-screen__body kit-body">
          <p className="kit-cap kit-missing">{MK.saved.unavailable}</p>
        </div>
      </div>
    );
  }

  const supplier = marketSupplierById(listing.supplierId);
  /* «إعلانك» على كل القوائم (شرط البطاقة في الرئيسية والقسم:
   * supplierId==='aseel' && !isGuest) يجب أن يفتح صفحة إعلانك نفسها
   * (رصد المنسق 27/12: بطاقة موسومة «إعلانك» تفتح مورّداً آخر
   * «مخبز الأصيل للجملة» بزريّ اتصال — المالك Zman Greens صاحب
   * إعلانه). إعلانك: الإحصاءات وشريط تحديث سريع/عدّل بلا زرّي
   * اتصال ولا مورّد آخر (المواصفة: عرض المورد لإعلته). */
  const isGuest = state.role === 'guest' && !state.buyer;
  const isMine = listing.supplierId === 'aseel' && !isGuest;
  const unavailable = listing.availability === 'temporarilyUnavailable';
  const unit = unitSingular(listing.unit);
  const photos = Array.from({ length: Math.max(listing.photos, 1) }, (_, i) => ({
    value: marketPhotoUrl(listing.id, i + 1),
    caption: listing.title,
  }));
  const within = isWithinHours(listing);
  const saved = state.market.savedIds.includes(listing.id);
  const revealed = state.market.revealedNumbers.includes(listing.id);
  const others = state.market.listings.filter(
    (l) => l.supplierId === listing.supplierId && l.status === 'published' && l.id !== listing.id,
  );
  const tiered = listing.pricing === 'tiered' && (listing.tiers?.length ?? 0) > 0;
  const tiers = (listing.tiers ?? []).map((t) => ({ from: t.from, price: t.price }));
  let tierIndex = -1;
  for (let i = 0; i < tiers.length; i += 1) {
    if (qty >= tiers[i].from) tierIndex = i;
  }
  const estimate = tiered && tierIndex >= 0 ? qty * Number(tiers[tierIndex].price) : null;

  const back = () => dispatch({ type: 'ui/back' });
  /* الحفظ يحتاج حساباً (الجزء 2 بند 4): الزائر بلا حساب تقوده ضغطة
   * الحفظ إلى ورقة الدخول كما في شاشة التفاصيل القائمة (M-12) — لا
   * حفظ صامت لزائر. */
  const toggleSave = () => {
    if (isGuest) {
      dispatch({ type: 'ui/openSheet', id: `market-login:save:${listing.id}` });
      return;
    }
    dispatch({ type: 'market/toggleSave', id: listing.id });
  };

  return (
    <div className="sim-screen sim-screen--sub" data-sim-screen-body="marketListing-kit">
      {/* الشريط 56 (S12): رجوع، الاسم 17/500، «⋯»، اسأل. */}
      <header className="kit-tb">
        <KitPress className="kit-b" sr={KIT.back} fire={back}>
          {/* S12: سهم الرجوع الممتلئ كالنموذج (رصد المنسق 27/12) — لا ‏›. */}
          <span className="kit-ib"><ArrowBackIcon size={22} /></span>
        </KitPress>
        <h1 className="kit-title">{KIT.title}</h1>
        {/* «⋯» يفتح ورقة خيارات النموذج (المشاركة والإبلاغ) على الإعلان
            الظاهر نفسه: الرقم في معرف الورقة كما صفوف إعلاناتي — مدخل
            ‎?detail= يعرض إعلاناً غير المفتوح في مسار التنقل فلو قرأت الورقة
            رقم المفتوح لشاركت/أبلغت عن إعلان آخر غير المرئي. */}
        <KitPress className="kit-b" sr={KIT.moreLabel} fire={() => dispatch({ type: 'ui/openSheet', id: `market-more:${listing.id}` })}>
          <span className="kit-ib"><MoreIcon size={20} /></span>
        </KitPress>
        <KitPress className="kit-b kit-b--ask" sr={KIT.askSr} fire={() => dispatch({ type: 'ui/openSheet', id: 'ask' })}>
          <span className="kit-ib"><MicroLogo size={36} /></span>
        </KitPress>
      </header>

      <div className="sim-screen__body kit-body">
        {/* المعرض 4:3 بعرض الشاشة، النقاط فوقه في جُرم معتم، والحفظ 40
            في طرفه (S12 حرفياً). */}
        <Gallery
          items={photos}
          bleed
          dots="overlay"
          /* S12: زر الحفظ حلقة بيضاء بعلامة brand-text عند 12/12 — من
           * المكوّن (tone/indent) لا من CSS المحاكي. */
          tone="light"
          indent="frame"
          value={photoIndex}
          onChange={setPhotoIndex}
          overlays={{
            end: !isMine ? (
              <KitPress
                className="kit-save"
                sr={saved ? MK.details.removeSaveLabel : MK.details.saveLabel}
                fire={toggleSave}
              >
                <SaveIcon size={20} weight={saved ? 'fill' : 'regular'} />
              </KitPress>
            ) : undefined,
          }}
        />

        {/* الأساسيات (S12 .pd): العنوان 20/600، السعر، سطر الحالة. */}
        <div className="kit-pd">
          <h2 className="kit-dtl">{listing.title}</h2>
          {listing.pricing === 'fixed' && listing.price != null ? (
            <p className="kit-price">
              <Money value={listing.price} size="inherit" unit="small" />
              {unit ? <small className="kit-price-unit"> / {unit}</small> : null}
            </p>
          ) : null}
          {tiered && tierIndex >= 0 ? (
            <p className="kit-price">
              <small className="kit-price-prefix">{KIT.fromPrefix} </small>
              <Money value={tiers[tiers.length - 1].price} size="inherit" unit="small" />
              {unit ? <small className="kit-price-unit"> / {unit}</small> : null}
            </p>
          ) : null}
          {listing.pricing === 'startsAt' && listing.price != null ? (
            <p className="kit-price">
              <small className="kit-price-prefix">{MK.price.startsAt} </small>
              <Money value={listing.price} size="inherit" unit="small" />
            </p>
          ) : null}
          {listing.pricing === 'byRequest' ? (
            <p className="kit-price kit-price--note">{MK.price.byRequest}</p>
          ) : null}
          <p className="kit-cap kit-meta">
            {`${[MK.condition[listing.condition as keyof typeof MK.condition] ?? '', listing.city, listing.postedAt].filter(Boolean).join(' · ')}`}
          </p>
        </div>

        {/* إعلانك أنت: الإحصاءات بدل التواصل (الحالة الثالثة). */}
        {isMine ? (
          <>
            <div className="kit-mh"><h2 className="kit-h">{MK.details.stats.period30}</h2></div>
            <div className="kit-sf kit-stats">
              <MetricSmall label={MK.details.stats.views} value={String(listing.views)} />
              <MetricSmall label={MK.details.stats.contacts} value={String(listing.contacts30d)} />
              <MetricSmall label={MK.details.stats.saves} value={String(listing.saves)} />
            </div>
          </>
        ) : null}

        {/* غير متاح مؤقتاً: رسالة المكتبة بوضعها البطاقي (inline:
            سطح أبيض وخط شعري واستدارة البطاقات والأيقونة بجانب
            النص — رصد المنسق 27/12: الحواف حادة والأيقونة فوق النص
            والعرض أضيق من بطاقات الصفحة) — والزران معطّلان في الشريط
            أدناه. */}
        {unavailable && !isMine ? (
          <div className="kit-banner">
            <InlineBanner tone="waiting" placement="inline" label={MK.details.staleTemp} />
          </div>
        ) : null}

        {/* السعر حسب الكمية (S12 .pc): البطاقات الثلاث + العدّاد
            والمجموع — السعر الواحد بلا كميات لا يرسم هذا القسم أصلاً
            (الحالة الأولى). */}
        {tiered && !isMine ? (
          <>
            <div className="kit-mh"><h2 className="kit-h">{KIT.tiersTitle}</h2></div>
            <div className="kit-sf kit-pc">
              <PriceTierTable variant="cards" unit={unit} items={tiers} highlight={tierIndex} size="sm" />
              <QuantityStepper
                label={MK.quantity(unit)}
                value={qty}
                min={listing.minOrderQty ?? 1}
                step={listing.multiple ?? 1}
                variant="face"
                /* 276/7: مقاس عدّاد السوق خيار على المكوّن — كانت قواعد في
                   MarketDetailKit.css؛ والمجموع يرث مقاسه (size=inherit). */
                size="lg"
                total={estimate != null ? <Money size="inherit" value={estimate} /> : undefined}
                totalLabel={KIT.totalApprox}
                onChange={setQty}
              />
            </div>
          </>
        ) : null}

        {/* المورّد (S12): علامة 44 والاسم و«موثّق · N إعلانات أخرى». */}
        {!isMine && supplier ? (
          <>
            <div className="kit-mh"><h2 className="kit-h">{KIT.supplier}</h2></div>
            <KitPress
              className="kit-sf kit-rw"
              sr={MK.details.otherListings}
              fire={() =>
                dispatch({
                  type: 'market/openResults',
                  scope: 'supplier',
                  supplierId: supplier.id,
                  title: MK.results.supplierTitle(supplier.name),
                })
              }
            >
              <span className="kit-av" aria-hidden="true">{supplier.name.slice(0, 1)}</span>
              <span className="kit-rw-m">
                <b>{supplier.name}</b>
                {others.length > 0 ? (
                  <small>
                    {supplier.verified ? (
                      <span className="kit-verified" aria-hidden="true"><VerifiedIcon size={16} /></span>
                    ) : null}
                    {supplier.verified ? 'موثّق · ' : ''}
                    {otherListingsLine(others.length)}
                  </small>
                ) : supplier.verified ? (
                  <small>
                    <span className="kit-verified" aria-hidden="true"><VerifiedIcon size={16} /></span>
                    موثّق
                  </small>
                ) : null}
              </span>
              <span className="kit-rw-e" aria-hidden="true"><BackIcon size={20} /></span>
            </KitPress>
          </>
        ) : null}

        {/* كيف تشتري (S12 .kv): صفوف 56 بأيقونات 22 وشارة «الآن». */}
        <div className="kit-mh"><h2 className="kit-h">{KIT.howToBuy}</h2></div>
        <div className="kit-sf">
          {listing.unit && listing.minOrderQty != null ? (
            <div className="kit-kv-row">
              <MinOrderIcon size={22} />
              <span className="kit-kv-m">
                {MK.minOrder(listing.minOrderQty, unitWithCount(listing.minOrderQty, listing.unit))}
                {(listing.multiple ?? 1) > 1 ? ` ثم ${listing.multiple} فأكثر` : ''}
              </span>
            </div>
          ) : null}
          {listing.unit ? (
            <div className="kit-kv-row">
              <DeliveryIcon size={22} />
              <span className="kit-kv-m">{deliversText(listing)}</span>
            </div>
          ) : null}
          <div className="kit-kv-row">
            <PaymentIcon size={22} />
            <span className="kit-kv-m">{listing.payments.map((p) => MK.payments[p]).join(' · ')}</span>
          </div>
          <div className="kit-kv-row">
            <MapPinIcon size={22} />
            <span className="kit-kv-m">{`${listing.area}، ${listing.city}`}</span>
          </div>
          <div className="kit-kv-row">
            <ClockIcon size={22} />
            <span className="kit-kv-m">{hoursText(listing)}</span>
            {within ? (
              <span className="kit-now">
                <StatusBadge tone="done"><SelectedIcon size={14} /> {KIT.nowBadge}</StatusBadge>
              </span>
            ) : null}
          </div>
        </div>

        {/* الوصف (S13) ثم سطر الإخلاء. */}
        <div className="kit-mh"><h2 className="kit-h">{MK.details.description}</h2></div>
        <p className="kit-desc">{listing.description}</p>
        <p className="kit-cap kit-disclaimer">{KIT.noticeLine}</p>
        <div className="kit-contact-space" />
      </div>

      {/* الشريط السفلي الثابت (S13 .act وS14): اتصل بترولي وواتساب أخضر —
          أو شريط المورد في إعلانك (الحالة الثالثة)، أو الزران معطّلين
          لغير المتاح. وبلا إنترنت (S14): الزران محايدان — الزوج الحي
          (ContactBar) يحمله offline بلا روابط أصلاً، والشريط البديل
          (قبل ورقة النصيحة/للزائر) يحمل صنف الحال نفسها والمسوّدات
          المحلية (الدخول والنصيحة) تبقى تعمل بلا شبكة. */}
      {isMine ? (
        <div className="kit-act">
          <KitPress className="kit-bt kit-bt--primary" fire={() => dispatch({ type: 'ui/openSheet', id: 'market-quick' })}>
            {MK.details.supplierBar.quickUpdate}
          </KitPress>
          <KitPress className="kit-bt kit-bt--secondary" fire={() => dispatch({ type: 'market/editorStart', mode: 'edit', listingId: listing.id })}>
            {MK.details.supplierBar.edit}
          </KitPress>
        </div>
      ) : isGuest || !state.market.safetySeen ? (
        <div className={state.toggles.offline ? 'kit-act kit-act--offline' : 'kit-act'}>
          <KitPress
            className="kit-bt kit-bt--primary"
            fire={() => dispatch({ type: 'ui/openSheet', id: isGuest ? 'market-login:call' : 'market-safety' })}
          >
            {/* S12 .bt.p: أيقونة الهاتف 20 قبل الكلمة (currentColor — أبيض
                على البترول) — كانت غائبة عن هذا الشريط البديل (رصد
                المنسق: الزران بلا أيقونتيهما). */}
            <span className="kit-bt-icon" aria-hidden="true"><PhoneIcon size={20} /></span>
            {MK.details.call}
          </KitPress>
          {listing.whatsapp ? (
            <KitPress
              className="kit-bt kit-bt--whatsapp"
              fire={() => dispatch({ type: 'ui/openSheet', id: isGuest ? 'market-login:call' : 'market-safety' })}
            >
              {/* S12 .bt.wa: أيقونة واتساب 22 قبل الكلمة بلون text-primary. */}
              <span className="kit-bt-icon" aria-hidden="true"><WhatsappIcon size={22} /></span>
              {MK.details.whatsapp}
            </KitPress>
          ) : null}
        </div>
      ) : (
        <ContactBar
          placement="sticky"
          pair="channel"
          primaryChannel={listing.preferredChannel}
          label={supplier?.name ?? ''}
          value={revealed ? listing.phone : ''}
          /* رقم محلي فوق الزرين بعد أول ضغطة (2.3.1 كالشاشة القديمة —
           * كان غائباً هنا فبقي الرقم مخفياً بعد كشفه: رحلة الزائر
           * باللمس، جولة المكوّنات). */
          showNumber={revealed}
          channels={listing.whatsapp ? 'both' : 'call'}
          disabled={unavailable}
          offline={state.toggles.offline}
          message={whatsappMessage(listing)}
          onBeforeOpen={async () => {
            dispatch({ type: 'market/contact', id: listing.id, at: Date.now() });
            dispatch({ type: 'market/numberReveal', id: listing.id });
            return listing.phone;
          }}
        />
      )}
    </div>
  );
}
