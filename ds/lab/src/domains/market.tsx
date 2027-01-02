/**
 * market.tsx — the B4 market wing of the domains lab (plan B). Every
 * example owns real state or is deliberately frozen (press-stable, the
 * ds-states contract). Sections: the market components + the market
 * compose page (§5.8).
 */

import { useState } from 'react';
import {
  ActionBar, AskButton, AvailabilityIcon, BackIcon, Button, CatAdsIcon, CatGasIcon, CatMaterialsIcon,
  CatRentIcon, CatToolsIcon, CatTransportIcon, CatUtilitiesIcon, CategoryFoodIcon, ClockIcon, ContactBar, ContextBar, DeliveryIcon,
  ForwardIcon, FundCashIcon, Toggle, TextField,
  FilterBar, FilterChips, FilterGroup, FilterRow, Gallery, IconButton, InfoIcon, KeyValueList, ListingCard, ListingStatusBadge,
  ListingHeader, MadeInJordanIcon, MapPinIcon, MinOrderIcon, Money, NotificationsButton, ObjectRow, PlaceLine, PriceTierBuilder, PriceTierTable,
  PlusIcon, ProjectSwitcher, QuantityStepper, QuickActions, ReportIcon, ResultLine, ReportSheet, SaveIcon, SearchField, Section,
  SelectedIcon, SellerLine, ShareIcon, Sheet, StatusBadge, SupplierHeader, Surface, TabBar, TabBarTab, ToolRow, UsedIcon,
  CATEGORY_ART,
  ar, t, pluralAr, pluralNouns, NavTodayIcon, NavFinanceIcon, NavMarketIcon } from '@micro/ds';
import type { PriceTier } from '@micro/ds';
import type { DomainSection } from './index';
import { usePressLog, PressLog } from '../press-log';
import { PHOTOS, LISTING_PHOTOS } from './marketPhotos';

// lib-review R1/18: the lab works from file:// with no network — inline SVGs stand in for the photos.
/* FIX-LIBRARY 39: صور العيّنات صور النموذج نفسها (marketPhotos) — كانت
   رسومًا تجريدية (شمس وتلال). */
const FLOUR = PHOTOS.flour;
const SATIN = PHOTOS.film;
/* MARKET 2.0 §1.4.1 (القرار 91): عينات مربعات الأقسام المرسومة — الرسمة
 * من CATEGORY_ART كما هي (الأسماء المختصرة عينات المختبر من جدول 3.7،
 * حتى 12 حرفاً — سطر واحد داخل المربع على 390 و360 و320، وإثباتها
 * في اختبار QuickActions نفسه). الرئيسية: أقسام الإدارة السبعة +
 * «كل الأقسام»؛ و«كل الأقسام»: 15 مواد ومعدات ثم 5 خدمات وغيرها. */
const artItem = (key: string, label: string) => ({ value: key, label, art: CATEGORY_ART[key] });
/* FIX-LIBRARY 40: ترتيب الرئيسية المعتمد (design-kit 13-market S01، والمحاكي):
   التغليف، مواد غذائية، الأقمشة، المطاعم / العدد، التنظيف، الصيانة، وكل
   الأقسام ثامناً دائماً (السوق 2.0 §1.4). */
const CATEGORY_ART_HOME = [
  artItem('01-packaging', 'التغليف'),
  artItem('02-food', 'مواد غذائية'),
  artItem('04-fabric', 'الأقمشة'),
  artItem('11-restaurant', 'المطاعم'),
  artItem('10-tools', 'العدد'),
  artItem('08-cleaning', 'التنظيف'),
  artItem('16-maintenance', 'الصيانة'),
  artItem('all', 'كل الأقسام'),
];
const CATEGORY_ART_MATERIALS = [
  artItem('01-packaging', 'التغليف'),
  artItem('02-food', 'مواد غذائية'),
  artItem('03-produce', 'خضار وفواكه'),
  artItem('04-fabric', 'الأقمشة'),
  artItem('05-wood', 'الأخشاب'),
  artItem('06-building', 'البناء'),
  artItem('07-printing', 'الطباعة'),
  artItem('08-cleaning', 'التنظيف'),
  artItem('09-beauty', 'التجميل'),
  artItem('10-tools', 'العدد'),
  artItem('11-restaurant', 'المطاعم'),
  artItem('12-industrial', 'معدات صناعية'),
  artItem('13-shop-fitting', 'المتاجر'),
  artItem('14-salon-clinic', 'صالون وعيادة'),
  artItem('15-devices', 'الأجهزة'),
];
const CATEGORY_ART_SERVICES = [
  artItem('16-maintenance', 'الصيانة'),
  artItem('17-transport', 'النقل'),
  artItem('18-contracting', 'المقاولات'),
  artItem('19-business', 'خدمات أعمال'),
  artItem('20-other', 'أخرى'),
];
const TIERS = [
  { value: 't1', from: 1, to: 10, price: 2.5 },
  { value: 't2', from: 11, to: 50, price: 2.25 },
  { value: 't3', from: 51, price: 2 },
];

/* A9 (السوق 2.1.11): the market's «من كمية» builder — the from model
   with the market limits (2 and 6 — concept §8.3) and the unit's three
   forms (3.6). Every edit owns real state (the live discipline). */
const FROM_TIERS: PriceTier[] = [
  { value: 'f1', from: 10, price: 2.5 },
  { value: 'f2', from: 50, price: 2.25 },
];

function PriceTierBuilderGarden() {
  const [fromTiers, setFromTiers] = useState<PriceTier[]>(FROM_TIERS);
  const [minOrder, setMinOrder] = useState(10);
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('market.tierFromModel')} ({fromTiers.length})</span>
        <PriceTierBuilder
          label={t('title.priceTierBuilder')}
          unit="كرتونة"
          model="from"
          firstFrom={minOrder}
          minItems={2}
          maxItems={6}
          unitForms={{ singular: 'كرتونة', plural: 'كراتين', defined: 'الكرتونة' }}
          items={fromTiers}
          onChange={setFromTiers}
        />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('market.tierMinOrder')}</span>
        <div className="lab-touch-row">
          {/* the app's own minimum-order field (S-05): raising it past the
              second tier's start shows the error under the second row */}
          <Button variant="secondary" size="sm" data-ds-exempt="" onPress={() => setMinOrder((n) => (n >= 100 ? 10 : n === 10 ? 50 : 10))}>
            {`${t('market.tierMinOrder')}: ${minOrder}`}
          </Button>
        </div>
      </div>
      <div className="lab-row lab-row--full" role="status">
        <span className="lab-label">{fromTiers.length > 0 ? `${t('market.tierCount')} ${fromTiers.length}` : t('state.empty')}</span>
      </div>
    </div>
  );
}

function ListingCardGarden() {
  /* FIX-LIBRARY 39 — المعتمد أولًا (micro-r7/3/11-ads A01): بطاقة السوق في
   شبكة عمودين: صورة مربعة وعليها الحفظ، ثم السعر ووحدته سطرًا واحدًا، ثم
   الاسم في سطرين، ثم المدينة والوقت. كل ضغطة تترك أثرًا. */
  const [saved, setSaved] = useState<Record<string, boolean>>({ boxes: true });
  const [opened, setOpened] = useState(0);
  const toggle = (key: string) => setSaved((all) => ({ ...all, [key]: !all[key] }));
  const open = () => setOpened((n) => n + 1);
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">أحدث الإعلانات</span>
        <div className="lab-grid-2">
          <ListingCard
            label="كراتين شحن مضلعة 30×40 سم، خمس طبقات"
            image={PHOTOS.boxes}
            aspect="square"
            price={{ prefix: 'من', amount: 0.45, unit: 'الكرتونة' }}
            lines={['عمان', 'منذ 3 ساعات']}
            verified
            saved={saved.boxes}
            onSave={() => toggle('boxes')}
            onPress={open}
          />
          <ListingCard
            label="تمر مجحول ممتاز، كرتونة 10 كغ"
            image={PHOTOS.dates}
            aspect="square"
            price={{ prefix: 'من', amount: 35, unit: 'الكرتونة' }}
            lines={['عمان', 'منذ 3 ساعات']}
            saved={saved.dates}
            onSave={() => toggle('dates')}
            onPress={open}
          />
        </div>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">شاهدتها مؤخراً — البطاقة الصغيرة</span>
        <div className="mds-card-strip">
          <ListingCard
            label="طحين أبيض 50 كغ"
            image={PHOTOS.flour}
            size="mini"
            price={{ prefix: 'من', amount: 27.5, unit: 'الكيس' }}
            saved={saved.flour}
            onSave={() => toggle('flour')}
            onPress={open}
          />
          <ListingCard label="أكواب ورقية 1000 كوب" image={PHOTOS.cups} size="mini" price={{ amount: 12 }} onPress={open} />
          <ListingCard label="شريط تغليف شفاف 500 م" image={PHOTOS.film} size="mini" price={{ prefix: 'من', amount: 4 }} onPress={open} />
        </div>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">حالات: السعر عند التواصل، غير متاح، بلا صورة، إعلانك، تحميل</span>
        <div className="lab-grid-2">
          <ListingCard label="خيط بوليستر 5000 م" image={PHOTOS.labels2} aspect="square" price={{ byRequest: true }} lines={['عمان']} onPress={open} />
          <ListingCard label="شريط تغليف شفاف 500 م" image={PHOTOS.film} aspect="square" state="unavailable" onRemove={() => setOpened((n) => n + 1)} />
        </div>
        <div className="lab-grid-2" style={{ marginBlockStart: 12 }}>
          <ListingCard label="بلوك خرساني 20×20×40" icon={<CatMaterialsIcon />} aspect="square" price={{ amount: 0.9, unit: 'القطعة' }} lines={['إربد', 'منذ يومين']} onPress={open} />
          <ListingCard label="أكواب ورقية 1000 كوب" image={PHOTOS.cups} aspect="square" price={{ amount: 12, unit: 'العبوة' }} tag={{ label: 'إعلانك', fullLabel: 'هذا إعلانك' }} onPress={open} />
        </div>
        <div className="lab-grid-2" style={{ marginBlockStart: 12 }}>
          <ListingCard label="…" aspect="square" price={{ amount: 12 }} state="loading" />
          <ListingCard label="ملصقات حرارية 50×30، رول 1000 ملصق" image={PHOTOS.labels} aspect="square" price={{ amount: 6.3, unit: 'الرول' }} lines={['الزرقاء', 'منذ أسبوع']} onPress={open} />
        </div>
      </div>
      <div className="lab-row lab-row--full" role="status">
        <span className="lab-label">{opened > 0 ? `فُتح إعلان ${opened} مرة` : 'لم يُفتح إعلان'}</span>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">قديم — بطاقة الدفعة الثانية (الاسم ثم البائع ثم السعر)</span>
        <div className="lab-grid-2">
          <ListingCard label="طحين أبيض 50 كغ" value={2.5} caption="عبوة" supplier="مخبز الأصيل للجملة" image={FLOUR} />
          <ListingCard label={'قماش ساتان،\u00A0لفّة 25 م'} value={4} caption="لفّة" supplier="مؤسسة الخطيب للأقمشة" image={SATIN} />
        </div>
      </div>
    </div>
  );
}

/* A9 (السوق 2.1.1): the market card garden — the square grid card with
   every option, the live save button, the unavailable saved listing,
   the preview, the stale/on-request rows, the mini rail, and the
   market loading. Every pressable owns real state (the live
   discipline: a press must leave a trace). */
function MarketCardGarden() {
  const [saved, setSaved] = useState(true);
  const [savePresses, setSavePresses] = useState(0);
  const [removed, setRemoved] = useState(0);
  const [miniSaved, setMiniSaved] = useState(false);
  const BOX = PHOTOS.boxesSmall;
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('market.marketCard')} ({savePresses})</span>
        <div className="lab-grid-2">
          <ListingCard
            label="كراتين شحن مضلعة 40×30 سم"
            image={BOX}
            aspect="4:3"
            price={{ prefix: 'من', amount: 12.5, unit: 'الكرتونة' }}
            lines={['خلدا، عمان']}
            verified
            tag={{ label: 'جديد', fullLabel: 'إعلان جديد' }}
            saved={saved}
            onSave={() => { setSaved((s) => !s); setSavePresses((n) => n + 1); }}
            onPress={() => { setSavePresses((n) => n + 1); }}
          />
          <ListingCard
            label="خيط بوليستر 5000 م"
            image={BOX}
            aspect="4:3"
            price={{ byRequest: true }}
            lines={['عمان']}
            stale
            notice={{ label: 'تغيّر السعر', tone: 'waiting' }}
            onPress={() => { setSavePresses((n) => n + 1); }}
          />
        </div>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['listing.noLonger'].text} ({removed})</span>
        <div className="lab-grid-2">
          <ListingCard
            label="كراتين شحن مضلعة 40×30 سم"
            image={BOX}
            aspect="square"
            state="unavailable"
            onRemove={() => setRemoved((n) => n + 1)}
          />
          <ListingCard label="معاينة في المحرر" image={BOX} aspect="square" price={{ amount: 12.5 }} state="preview" />
        </div>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['editor.photos'].text}</span>
        <div className="lab-grid-2">
          <ListingCard label="…" aspect="square" price={{ amount: 12.5 }} state="loading" />
          <ListingCard label="…" aspect="square" price={{ amount: 12.5 }} state="loading" />
        </div>
      </div>
      {/* MICRO-R7 (3/11-ads §1–2): «شاهدتها مؤخراً» هي البطاقة نفسها أصغر —
          الشريط صنف المكوّن mds-card-strip (يصل حافة المحتوى ويمر بالإصبع)،
          وزر الحفظ يظهر في المصغرة إذا مُرر onSave، والسعر الأقل من دينار
          كله بلون واحد (0.450)، والوحدة تظهر مع المبلغ، وبلا سطر الميتا. */}
      <div className="lab-row lab-row--full"><span className="lab-label">{t('market.miniRail')} ({savePresses + removed})</span>
        <div className="mds-card-strip">
          <ListingCard
            label="كراتين شحن مضلعة"
            image={BOX}
            size="mini"
            price={{ prefix: 'من', amount: 12.5, unit: 'الكرتونة' }}
            lines={['خلدا، عمان']}
            saved={miniSaved}
            onSave={() => { setMiniSaved((s) => !s); setSavePresses((n) => n + 1); }}
            onPress={() => setSavePresses((n) => n + 1)}
          />
          <ListingCard label="خيط بوليستر 5000 م" image={BOX} size="mini" price={{ amount: 0.450 }} onPress={() => setSavePresses((n) => n + 1)} />
          <ListingCard label="أكياس تغليف شفافة" image={BOX} size="mini" price={{ prefix: 'من', amount: 4 }} onPress={() => setSavePresses((n) => n + 1)} />
        </div>
      </div>
      <div className="lab-row lab-row--full" role="status">
        <span className="lab-label">{savePresses > 0 || removed > 0 ? `${t('state.opened')} ${savePresses + removed}` : t('state.empty')}</span>
      </div>
    </div>
  );
}

function GalleryGarden() {
  const [idx, setIdx] = useState(0);
  const [opened, setOpened] = useState(0);
  const [viewer, setViewer] = useState(false);
  const [saved, setSaved] = useState(false);
  const [savedDark, setSavedDark] = useState(false);
  const [reviewPresses, setReviewPresses] = useState(0);
  const photos = LISTING_PHOTOS.map((value) => ({ value, caption: 'ملصقات مطبوعة باركود، رول 1000 ملصق' }));
  /* FIX-LIBRARY 44 — المعتمد أولًا (السوق 2.0 §3.1، S12): صورة 4:3 من حافة
   إلى حافة، والنقاط في شارة داكنة أسفل الصورة في الوسط، وزر الحفظ فوق
   الصورة يمينًا أعلى. يُمرَّر بالإصبع. */
  const saveButton = (pressed: boolean, onToggle: () => void) => (
    <button type="button" aria-label="احفظ الإعلان" aria-pressed={pressed} onClick={onToggle}>
      <SaveIcon size={20} weight={pressed ? 'fill' : 'regular'} />
    </button>
  );
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['gallery.imageOf'].text.replace('{current}', String(idx + 1)).replace('{total}', String(photos.length))} — اسحب بالإصبع</span>
        <div className="lab-market-gallery">
          <Gallery
            items={photos}
            value={idx}
            onChange={(v) => { setIdx(v); setOpened((n) => n + 1); }}
            bleed
            dots="overlay"
            tone="light"
            indent="frame"
            overlays={{ end: saveButton(saved, () => setSaved((v) => !v)) }}
          />
        </div>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">صورة واحدة: بلا نقاط</span>
        <div className="lab-market-gallery">
          <Gallery items={[{ value: PHOTOS.flour, caption: 'طحين أبيض 50 كغ' }]} value={0} bleed dots="overlay" tone="light" indent="frame" />
        </div>
      </div>
      <div className="lab-row lab-row--full" role="status">
        <span className="lab-label">{`تحرّكت الصور ${opened} مرة`}</span>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">عرض الصورة كبيرة</span>
        <div className="lab-touch-row">
          <Button variant="secondary" size="sm" onPress={() => setViewer(true)}>{ar['editor.photos'].text}</Button>
        </div>
        <div className="lab-sheet-stage">
          {viewer ? (
            <Gallery items={photos} value={idx} onChange={setIdx} mode="viewer" onDismiss={() => setViewer(false)} />
          ) : null}
        </div>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">مراجعة صور الإعلان (الإدارة)</span>
        <Gallery
          mode="review"
          items={[
            { value: PHOTOS.labels, caption: 'ملصقات', fresh: true },
            { value: PHOTOS.labels2, caption: 'ملصقات', fresh: true, rejected: true },
            { value: PHOTOS.boxes, caption: 'ملصقات' },
            { value: PHOTOS.film, caption: 'ملصقات' },
          ]}
          onOpen={() => setReviewPresses((n) => n + 1)}
          onReject={() => setReviewPresses((n) => n + 1)}
        />
        <span className="lab-label" role="status">{reviewPresses > 0 ? `عُدّلت ${reviewPresses} صورة` : ''}</span>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">قديم — شريط الصور بأزرار السابق والتالي والنقاط تحته</span>
        <Gallery
          items={photos}
          onChange={() => setOpened((n) => n + 1)}
          overlays={{ end: saveButton(savedDark, () => setSavedDark((v) => !v)) }}
        />
      </div>
    </div>
  );
}

function PriceTierTableGarden() {
  const [hi, setHi] = useState(1);
  return (
    <div>
      {/* FIX-LIBRARY 41 — المعتمد أولًا (13-market S12/S13، السوق 2.0 §3.2):
          بطاقات الكمية والسعر؛ الشريحة الداكنة هي التي تطابق الكمية. */}
      <div className="lab-row lab-row--full"><span className="lab-label">أسعار الكمية: البطاقة الداكنة تطابق الكمية</span>
        <PriceTierTable variant="cards" unit="كرتونة" unitForms={{ singular: 'كرتونة', plural: 'كراتين', defined: 'الكرتونة' }} items={TIERS} highlight={hi} size="sm" />
        <div className="lab-touch-row" role="group" aria-label="الكمية">
          {[0, 1, 2].map((i) => (
            <Button key={i} variant="text" size="sm" aria-pressed={hi === i} onPress={() => setHi(i)}>{`من ${TIERS[i].from}`}</Button>
          ))}
        </div>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">البطاقات بمقاس أكبر للسعر</span>
        <PriceTierTable variant="cards" unit="كرتونة" unitForms={{ singular: 'كرتونة', plural: 'كراتين', defined: 'الكرتونة' }} items={TIERS} highlight={hi} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">قديم — جدول الشرائح (يبقى لورقة المراجعة فقط)</span>
        <PriceTierTable items={TIERS} unit="كرتونة" />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">الزائر: الأرقام مخفية</span>
        <PriceTierTable items={TIERS} locked />
      </div>
    </div>
  );
}

function SupplierHeaderGarden() {
  const [presses, log] = usePressLog('المورّد');
  return (
    <div>
      {/* FIX-LIBRARY 84 — المعتمد أولًا (13-market S12 .rw، السوق 2.0 §3.2 بند 4):
          بطاقة المورّد: العلامة، ثم الاسم، وتحته «موثّق · 6 إعلانات أخرى»،
          والسهم في الطرف. الضغط يفتح إعلانات المورّد. */}
      <div className="lab-row lab-row--full"><span className="lab-label">المورّد في تفاصيل الإعلان</span>
        <SupplierHeader size="sm" card label="مؤسسة الخطيب للتغليف" approved items={6} onPress={() => log('إعلانات المورّد')} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">مورّد غير موثّق وبلا إعلانات أخرى</span>
        <SupplierHeader size="sm" card label="مخبز الأصيل للجملة" items={0} onPress={() => log('إعلانات المورّد')} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.loading')}</span>
        <SupplierHeader size="sm" card label="…" state="loading" />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">قديم — رأس صفحة المورّد الكبير</span>
        <SupplierHeader label="مؤسسة الخطيب للأقمشة والأستيك والخيوط بكافة أنواعها" caption="عمان" items={2} />
      </div>
      {presses ? <div className="lab-row lab-row--full" role="status"><span className="lab-label">{presses}</span></div> : null}
    </div>
  );
}

/** FIX-LIBRARY 48: شارة حالة الإعلان مكوّن قائم (قرار المالك 2/1: تبقى) —
 *  حالاته الست المعتمدة لقائمة «إعلاناتي». */
function ListingStatusBadgeGarden() {
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.normal')}</span>
        <div className="lab-badge-row lab-badge-row--wrap">
          <ListingStatusBadge state="published" label="منشور" />
          <ListingStatusBadge state="inReview" label={t('listing.reviewPending')} />
          <ListingStatusBadge state="needsEdits" label="يحتاج تعديلاً" caption="السعر غير مطابق للوحدة" />
          <ListingStatusBadge state="needsAvailability" label="يحتاج تأكيد التوفر" caption="لم يؤكَّد توفره منذ 7 أيام" />
          <ListingStatusBadge state="rejected" label={t('listing.rejected')} caption="الصور غير واضحة" />
          <ListingStatusBadge state="paused" label="مخفي" />
        </div>
      </div>
    </div>
  );
}

function ReportSheetGarden() {
  // The honest close flow (و-2 item 30, the lab's documented pattern):
  // the sheet plays its exit motion on the X press, THEN the app removes
  // it — remounted fresh at once so the sample stays for review and the
  // press scan (23.2) keeps hitting it.
  const [sampleKey, setSampleKey] = useState(0);
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.normal')}</span>
        <div className="lab-sheet-stage">
          <ReportSheet
            key={sampleKey}
            items={['محتوى مضلل', 'سعر غير صحيح', 'منتج مقلد']}
            onDismiss={() => setSampleKey((k) => k + 1)}
          />
        </div>
      </div>
    </div>
  );
}


/* FIX-LIBRARY 40 — أقسام السوق برسوماتها المعتمدة (السوق 2.0 §1.4، S01/S15):
   ثمانية مربعات مرسومة في الرئيسية 4×2 بترتيبها المعتمد، ثم «كل الأقسام»
   ثلاثة في الصف: 15 مواد ومعدات ثم 5 خدمات وغيرها. الرسومات من
   CATEGORY_ART كما هي. أيقونات المصروف مدخل آخر باسمه (expense-categories). */
function CategoriesGridGarden() {
  const [picked, setPicked] = useState<string[]>([]);
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">أقسام السوق في الرئيسية</span>
        <QuickActions
          items={CATEGORY_ART_HOME}
          layout="grid"
          art="home"
          rows={2}
          label="أقسام السوق"
          onPress={(v) => setPicked((p) => [...p, v])}
        />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">كل الأقسام — مواد ومعدات</span>
        <QuickActions
          items={CATEGORY_ART_MATERIALS}
          layout="grid"
          art="catalog"
          label="مواد ومعدات"
          onPress={(v) => setPicked((p) => [...p, v])}
        />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">كل الأقسام — خدمات وغيرها</span>
        <QuickActions
          items={CATEGORY_ART_SERVICES}
          layout="grid"
          art="catalog"
          label="خدمات وغيرها"
          onPress={(v) => setPicked((p) => [...p, v])}
        />
      </div>
      <div className="lab-row lab-row--full" role="status">
        <span className="lab-label">{picked.length > 0 ? `فُتح قسم ${picked[picked.length - 1]}` : 'لم يُفتح قسم'}</span>
      </div>
    </div>
  );
}

/* أقسام المصروف (اختيار التصنيف في نموذج مصروف) — أيقونات خطية لا رسومات
   السوق، وباسمها الخاص حتى لا تُخلط بأقسام السوق (FIX-LIBRARY 40). */
function ExpenseCategoriesGarden() {
  const [picked, setPicked] = useState<string[]>([]);
  const cats = [
    { value: 'materials', label: t('manage.catMaterials'), icon: <CatMaterialsIcon /> },
    { value: 'utilities', label: t('manage.catUtilities'), icon: <CatUtilitiesIcon /> },
    { value: 'gas', label: t('manage.catGas'), icon: <CatGasIcon /> },
    { value: 'rent', label: t('manage.catRent'), icon: <CatRentIcon /> },
    { value: 'transport', label: t('manage.catTransport'), icon: <CatTransportIcon /> },
    { value: 'ads', label: t('manage.catAds'), icon: <CatAdsIcon /> },
    { value: 'tools', label: t('manage.catTools'), icon: <CatToolsIcon /> },
  ];
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">أقسام المصروف</span>
        <QuickActions
          items={cats}
          layout="grid"
          rows={2}
          label="أقسام المصروف"
          onPress={(v) => setPicked((p) => [...p, v])}
        />
      </div>
      <div className="lab-row lab-row--full" role="status">
        <span className="lab-label">{picked.length > 0 ? `اختير ${picked[picked.length - 1]}` : 'لم يُختر قسم'}</span>
      </div>
    </div>
  );
}

function MarketSearch() {
  // ds-lab-live round 2: the specimen used onChange={() => {}} — a fill
  // reset to the frozen value and the gate read the field inert. Real
  // state, like every other specimen (lab-live: no inert presses).
  const [q, setQ] = useState('');
  return <SearchField label={t('nav.market')} value={q} onChange={setQ} />;
}

function MarketCompose() {
  // البند 256: أزرار الشريط كانت بلا فعل — كل ضغطة تُكتب في سطر النتيجة تحت الشريط.
  const [barLog, barPress] = usePressLog('الشريط');
  // Frozen like every compose page: both wings stacked, no view swaps.
  // #107 (P4.1 جدول 1ب): the sheet-path cell — multi-select areas, no
  // `menu`† — fires onCellOpen and the host opens its M-05 sheet; the
  // dropdown cells («الفرع», «جملة», «أقمشة») keep their own menus alone.
  const [areaSheetOpen, setAreaSheetOpen] = useState(false);
  const [areas, setAreas] = useState<string[]>([]);
  return (
    <div className="lab-compose-screen" data-ds-check="market-compose">
      <ContextBar
        label={t('sr.switchProject')}
        leading={<ProjectSwitcher label="ورشة الياسمين للخياطة" caption={ar['role.owner'].text} onPress={() => barPress('تغيير المشروع')} />}
        trailing={<><NotificationsButton value={3} onPress={() => barPress('الإشعارات')} /><AskButton onPress={() => barPress('اسأل')} /></>}
      />
        <PressLog text={barLog} />
      <h2 className="mds-type-title-section" style={{ margin: 0 }}>{t('nav.market')}</h2>
      <MarketSearch />
      {areaSheetOpen ? (
        <Sheet label="المناطق" size="auto" onDismiss={() => setAreaSheetOpen(false)}>
          <p className="mds-type-body">M-05: ورقة فلتر واحد للاختيار المتعدد.</p>
          <FilterChips
            label="المناطق"
            leading={['مكة', 'وسط البلد', 'طريق صويلح', 'تلاع العلي'].map((a) => ({ value: a, label: a }))}
            value={areas}
            onChange={setAreas}
          />
        </Sheet>
      ) : null}
      {/* #84 (الملحق ب، M-03/b2): صف الأقسام الفرعية وصف الفلاتر صارا
          صف خلايا واحدًا (P4.1) — لا صف رقائق يتمرر أفقياً عند 200%
          (رصد الفحص 44: 52–92px فوق). «الفرع» قائمة منسدلة، والفلاتر
          المتعددة ورقة M-05؛ «كل الفلاتر · 2» الخلية الرابعة. */}
      <FilterChips
        layout="cells"
        label={t('nav.market')}
        leading={[]}
        cells={[
          { value: 'branch', label: 'الفرع', menu: { clearLabel: 'أي فرع', options: [
            { value: 'irbid', label: 'إربد' },
            { value: 'amman', label: 'عمّان' },
            { value: 'zarqa', label: 'الزرقاء' },
          ] } },
          { value: 'areas', label: 'الموقع', selectedLabel: areas.length ? `${areas.length} مناطق` : undefined },
          { value: 'fabric', label: 'أقمشة', menu: { clearLabel: 'أي قسم', options: [
            { value: 'fabric', label: 'أقمشة' },
            { value: 'food', label: 'مواد غذائية' },
          ] } },
        ]}
        allLabel="الكل"
        allFiltersLabel="كل الفلاتر"
        appliedCount={2}
        onAllFilters={() => {}}
        onCellOpen={(cell) => { if (cell.value === 'areas') setAreaSheetOpen(true); }}
        value={areas.length ? ['areas'] : []}
        onChange={(v) => { if (!v.includes('areas')) setAreas([]); }}
      />
      <div className="lab-grid-2" style={{ marginBlockStart: 'var(--mds-space-12)' }}>
        <ListingCard label="طحين أبيض 50 كغ" value={2.5} caption="عبوة" supplier="مخبز الأصيل للجملة" image={FLOUR} />
        <ListingCard label={'قماش ساتان،\u00A0لفّة 25 م'} value={4} caption="لفّة" supplier="مؤسسة الخطيب للأقمشة" image={SATIN} />
        <ListingCard label="خميرة فورية 500 غ" value={1.75} caption="كيس" supplier="مخبز الأصيل للجملة" />
        <ListingCard label="خيط بوليستر 5000 م" value={0.9} caption="بكرة" supplier="مؤسسة الخطيب للأقمشة" />
      </div>
      {/* التفاصيل والسجل وGuestShell: مكوّنات مرحلة 4 — يُكمَّل بعد الدمج */}
      <Section label={ar['listing.rejected'].text}>
        <PriceTierTable items={TIERS} />
        <SupplierHeader label="مخبز الأصيل للجملة" caption="إربد" items={12} approved />
        <ContactBar value="079 123 4567" label="مخبز الأصيل للجملة" market />
      </Section>
      <TabBar value={2} onChange={() => {}}>
        <TabBarTab label="اليوم" icon={NavTodayIcon} onPress={() => {}} />
        <TabBarTab label="المالية" icon={NavFinanceIcon} onPress={() => {}} />
        <TabBarTab label="السوق" icon={NavMarketIcon} onPress={() => {}} />
      </TabBar>
    </div>
  );
}

/* القسم 6 (السوق M-09): عينة تفاصيل الإعلان — الشريط الفرعي بورقة more†
   (القرار 35/62: «شارك» و«أبلغ عن الإعلان»)، والمربع «تفاصيل الإعلان» هو
   h1 الشاشة الوحيد (K1.2) والعنوان h2 والأقسام h3 (M-09 قارئ الشاشة)،
   والمعرض bleed تحت الشريط والحفظ وحده فوق الصورة (القرار 52)، وسطر
   المورد بعد معلومات التعامل (القرار 6)، والشريط اللاصق بلا TabBar
   (2.1.7) مع مساحة محجوزة تحته. كل ضغطة حية (انضباط المختبر). */
function M09Detail() {
  const [saved, setSaved] = useState(false);
  const [presses, setPresses] = useState(0);
  const [idx, setIdx] = useState(0);
  const [qty, setQty] = useState(10);
  const [more, setMore] = useState(false);
  const [shared, setShared] = useState(false);
  const [reported, setReported] = useState(false);
  const [descOpen, setDescOpen] = useState(false);
  const NAME = 'ملصقات مطبوعة باركود، رول 1000 ملصق';
  const photos = LISTING_PHOTOS.map((v) => ({ value: v, caption: NAME }));
  const estimate = qty * 2.5;
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('market.m09Hint')} ({presses})</span>
        <div className="lab-m09-stage" data-ds-check="m09-detail">
          <ContextBar
            variant="sub"
            label={t('market.detailTitle')}
            leading={<IconButton label={t('button.back')} onPress={() => setPresses((n) => n + 1)}><BackIcon /></IconButton>}
            onMore={() => { setPresses((n) => n + 1); setShared(false); setMore(true); }}
            trailing={<AskButton onPress={() => setPresses((n) => n + 1)} />}
          />
          <div className="lab-m09-body">
            {/* البند 382 (بقيان عيّنة M-09): كل ضغطة تترك أثرًا — سهمّا المعرض
                يعدّان مع زر الحفظ في عدّاد العيّنة نفسه. */}
            <Gallery
              items={photos}
              value={idx}
              onChange={(v) => { setIdx(v); setPresses((n) => n + 1); }}
              bleed
              dots="overlay"
              overlays={{ end: (
                  <button
                    type="button"
                    aria-label={t('listing.saveOf', { name: NAME })}
                    aria-pressed={saved}
                    onClick={() => { setSaved((s) => !s); setPresses((n) => n + 1); }}
                  >
                    <SaveIcon size={24} weight={saved ? 'fill' : 'regular'} />
                  </button>
              ) }}
            />
            <div className="lab-m09-tags">
              <StatusBadge tone="neutral" icon={<CategoryFoodIcon size={14} />} label="مواد غذائية" />
              <StatusBadge tone="neutral" icon={<UsedIcon size={14} />} label="مستعمل" />
              <StatusBadge tone="neutral" icon={<MadeInJordanIcon size={14} />} label="صنع في الأردن" />
            </div>
            <h2 className="mds-section-title mds-type-title-section lab-m09-title">{NAME}</h2>
            <p className="mds-type-caption lab-m09-caption">الإعلان 20931 · منذ 3 ساعات · شوهد 320 مرة</p>
            <Surface className="lab-m09-price">
              <Money value={12.5} size="lg" />
              <span className="mds-type-body lab-m09-unit">/ كرتونة</span>
              <div className="lab-m09-calc">
                <QuantityStepper
                  label={t('market.quantityLabel', { unit: 'كرتونة' })}
                  value={qty}
                  min={10}
                  step={10}
                  onChange={setQty}
                />
                <p className="mds-type-body-strong">
                  {t('market.estimate')} <Money value={estimate} />
                </p>
                <p className="mds-type-caption lab-m09-caption">{t('market.nonBinding')}</p>
              </div>
            </Surface>
            <h3 className="mds-section-title mds-type-title-section lab-m09-h3">{t('market.dealInfo')}</h3>
            <Surface>
              <KeyValueList
                variant="icon"
                items={[
                  { label: 'الموقع', icon: <MapPinIcon size={20} />, value: 'خلدا، عمان' },
                  { label: 'الحد الأدنى للطلب', icon: <MinOrderIcon size={20} />, value: 'الحد الأدنى للطلب: 10 كراتين' },
                  { label: 'التوفر', icon: <AvailabilityIcon size={20} />, value: 'متوفر' },
                  { label: 'التوصيل', icon: <DeliveryIcon size={20} />, value: 'توصيل متاح إلى: عمان، الزرقاء' },
                ]}
              />
            </Surface>
            <div className="lab-m09-supplier">
              <SupplierHeader
                size="sm"
                label="مخبز الأصيل للجملة"
                caption="إربد · شارع الجامعة"
                items={12}
                approved
                link={{ label: 'إعلانات أخرى من مخبز الأصيل للجملة (12)', href: '#market-compose' }}
              />
            </div>
            <h3 className="mds-section-title mds-type-title-section lab-m09-h3">{ar['editor.description'].text}</h3>
            <p className="mds-type-body lab-m09-desc" data-open={descOpen}>
              طحين أبيض فاخر للخبز والمخبوزات، عبوات 50 كغ داخل كراتين مضلعة تحفظه من الرطوبة.
              مطحون في معمل عائلي في إربد يعمل منذ 1998، ويمر على غربال دقيق قبل التعبئة.
              يُطلب بمضاعفات 10 كراتين، ويوصل التوصيل إلى عمان والزرقاء خلال يومين من الاتفاق.
              الأسعار تخص الكمية المتفق عليها مع المورد مباشرة، والفاتورة تصدر مع كل شحنة.
              يوجد توفير في الكميات فوق 100 كرتونة بأسعار خاصة تُتفق عليها مع المورد.
              تخزين مثالي في مكان جاف بعيداً عن الشمس حتى سنة كاملة من تاريخ التعبئة.
              للاستفسار عن مواصفات المطحنة أو شهادات الجودة تواصل مع المورد قبل الطلب.
              عينة مجانية لأول تعامل داخل المحافظة عند طلب 20 كرتوناً أو أكثر.
            </p>
            <Button variant="text" size="sm" onPress={() => { setDescOpen((o) => !o); setPresses((n) => n + 1); }}>
              {descOpen ? t('market.showLess') : t('market.showMore')}
            </Button>
            <h3 className="mds-section-title mds-type-title-section lab-m09-h3">{t('market.similar')}</h3>
            <div className="lab-m09-rail">
              <ListingCard label="طحين أسمر 50 كغ" size="mini" price={{ amount: 2.25 }} onPress={() => setPresses((n) => n + 1)} />
              <ListingCard label="خميرة فورية 500 غ" size="mini" price={{ amount: 1.75 }} onPress={() => setPresses((n) => n + 1)} />
              <ListingCard label="سكر ناعم 10 كغ" size="mini" price={{ amount: 9.5 }} onPress={() => setPresses((n) => n + 1)} />
            </div>
            <p className="mds-type-caption lab-m09-fixed">
              <InfoIcon size={16} aria-hidden="true" />
              {t('market.bridgeNote')}
            </p>
          </div>
          {/* المادة 14 من M-09: مساحة بارتفاع شريط التواصل حتى لا يغطي آخر
              المحتوى (2.1.7: الزران 76 = حشوتا الشريط + زر md 52). */}
          <div className="lab-m09-reserve" aria-hidden="true" />
          <ContactBar value="079 123 4567" label="مخبز الأصيل للجملة" placement="sticky" />
        </div>
      </div>
      {more ? (
        <div className="lab-row lab-row--full"><span className="lab-label">{t('market.moreOptions')} ({presses})</span>
          <div className="lab-sheet-stage">
            <Sheet label={t('market.moreOptions')} onDismiss={() => setMore(false)}>
              <div className="mds-sheet-body lab-m09-more">
                {shared ? (
                  <p className="mds-type-caption lab-m09-caption" role="status">
                    <SelectedIcon size={14} aria-hidden="true" />
                    {t('market.shared')}
                  </p>
                ) : null}
                <ObjectRow
                  label={t('market.share')}
                  leading={<ShareIcon size={24} />}
                  onPress={() => { setShared(true); setPresses((n) => n + 1); }}
                />
                {reported ? (
                  <p className="mds-type-caption lab-m09-caption">
                    <SelectedIcon size={14} aria-hidden="true" />
                    {t('market.reported')}
                  </p>
                ) : (
                  <ObjectRow
                    label={t('market.reportListing')}
                    leading={<ReportIcon size={24} />}
                    onPress={() => { setReported(true); setPresses((n) => n + 1); }}
                  />
                )}
              </div>
            </Sheet>
          </div>
        </div>
      ) : null}
    </div>
  );
}

/* ── ROUND-FIX §9: الأشكال المعتمدة التي كانت رسومًا في المحاكي ── */

/** سطر المكان (MICRO-MARKET-2.0 §1.3، S01): أداة صف السوق الأولى. */
function PlaceLineGarden() {
  const [city, setCity] = useState<string | null>(null);
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.normal')}</span>
        <div data-ds-check="place-line-plain"><PlaceLine label={city ?? t('toolRow.location')} onPress={() => setCity(city ? null : 'إربد')} /></div>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('toolRow.marketRow')} — المكان في بداية ToolRow</span>
        <div className="lab-tool-row-stage" data-ds-check="place-line-row">
          <ToolRow
            aria-label={t('toolRow.marketGroup')}
            start={<PlaceLine label={city ?? t('toolRow.location')} onPress={() => setCity(city ? null : 'إربد')} />}
            tools={[
              <IconButton key="add" variant="primary" label={t('toolRow.addOrder')} onPress={() => {}}><PlusIcon size={20} /></IconButton>,
            ]}
            end={[
              <IconButton key="saved" variant="secondary" label={t('toolRow.saved')} onPress={() => {}}><SaveIcon size={20} weight="fill" /></IconButton>,
            ]}
          />
        </div>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">اسم مدينة طويل</span>
        <div><PlaceLine label="مخيم الشاطئ — شمال البحر" onPress={() => {}} /></div>
      </div>
    </div>
  );
}

/** سطر البائع (MICRO-MARKET-2.0 §1.6، S03): لمن لم يعلن من قبل. */
function SellerLineGarden() {
  const [opened, setOpened] = useState(0);
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.normal')}</span>
        <SellerLine onPress={() => setOpened((n) => n + 1)} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">الضغط يفتح إضافة إعلان</span>
        <span className="lab-tech" data-ds-check="seller-line-opens">{opened > 0 ? `فُتح ${opened} مرة` : 'لم يُفتح'}</span>
      </div>
    </div>
  );
}

/** سطر النتائج (MICRO-R7 3/10-search §2، MICRO-MARKET-2.0 §2.4، 13-market S05).
 *  FIX-LIBRARY 45: العدد، ثم «امسح الكل» حين يوجد اختيار، ثم الترتيب. */
function ResultLineGarden() {
  const [sort, setSort] = useState<'الأحدث' | 'الأقرب' | 'الأرخص'>('الأحدث');
  const [filtered, setFiltered] = useState(true);
  const [sortPresses, setSortPresses] = useState(0);
  const sorts: Array<'الأحدث' | 'الأقرب' | 'الأرخص'> = ['الأحدث', 'الأقرب', 'الأرخص'];
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">{filtered ? 'مع اختيار تصفية' : 'بلا اختيار'}</span>
        <ResultLine
          count={pluralAr(7, pluralNouns.listings)}
          sort={sort}
          onSort={() => { setSort((s) => sorts[(sorts.indexOf(s) + 1) % sorts.length]); setSortPresses((n) => n + 1); }}
          clearLabel={filtered ? t('searchFilters.clearAll') : undefined}
          onClearAll={filtered ? () => setFiltered(false) : undefined}
        />
      </div>
      <div className="lab-row lab-row--full" role="status">
        <span className="lab-label">{`الترتيب: ${sort} (${sortPresses} ضغطة)`}</span>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.empty')} — بطاقة تقول ماذا تفعل</span>
        <ResultLine
          count={pluralNouns.listings.zero}
          none={{
            heading: 'لا نتائج بهذا التحديد',
            label: 'جرّب إزالة اختيار واحد، أو امسح الكل.',
            trailing: <Button variant="primary" onPress={() => setFiltered(true)}>{t('searchFilters.clearAll')}</Button>,
          }}
        />
      </div>
    </div>
  );
}

/** صف السوق (السوق 2.0 §1.3، 13-market S01 .tr؛ القرار 89: ToolRow† تركيب).
 *  FIX-LIBRARY 46: مدخل وحده — المكان «كل الأردن» يمينًا، والمحفوظة
 *  وإعلاناتي بعددها و«+» يسارًا. */
function MarketRowGarden() {
  const [city, setCity] = useState<string | null>(null);
  const [presses, log] = usePressLog('صف السوق');
  return (
    <div>
      <div className="lab-row lab-row--full">
        <div className="lab-tool-row-stage" data-ds-check="market-row">
          <ToolRow
            aria-label={t('toolRow.marketGroup')}
            start={<PlaceLine label={city ?? t('toolRow.location')} onPress={() => { setCity(city ? null : 'إربد'); log('المكان'); }} />}
            end={[
              <IconButton key="add" variant="primary" label={t('toolRow.addListing')} onPress={() => log('إضافة إعلان')}><PlusIcon size={20} /></IconButton>,
              <IconButton key="mine" variant="secondary" label={t('toolRow.myAds')} onPress={() => log('إعلاناتي')}><CatAdsIcon /></IconButton>,
              <IconButton key="saved" variant="secondary" label={t('toolRow.saved')} onPress={() => log('المحفوظة')}><SaveIcon size={20} weight="fill" /></IconButton>,
            ]}
          />
        </div>
      </div>
      <div className="lab-row lab-row--full" role="status">
        <span className="lab-label">{presses || 'لم يُضغط شيء'}</span>
      </div>
    </div>
  );
}

/** صفحة «تصفية النتائج» للسوق (micro-r7/3/10-search P05، 13-market S05).
 *  FIX-LIBRARY 43: الزر الغامق والرقائق السريعة بأمثلة السوق أولًا، ثم
 *  الصفحة الكاملة: المسودة داخلها وحدها، والعدد في الزر يتغير مع كل
 *  ضغطة، و«امسح الكل» تمسح داخل الصفحة، والزر الثابت يطبّق ويغلق. */
export function MarketFiltersGarden() {
  const [fired, setFired] = useState<string[]>([]);
  const fire = (n: string) => setFired((f) => [...f, n]);
  const QUICK = [
    { id: 'amman', label: t('searchFilters.quickCity'), section: 'place' },
    { id: 'under10', label: t('searchFilters.quickUnder10'), section: 'price' },
    { id: 'week', label: t('searchFilters.quickWeek'), section: 'posted' },
    { id: 'verified', label: t('searchFilters.quickVerified'), section: 'verified' },
    { id: 'jordan', label: t('searchFilters.quickJordan'), section: 'jordan' },
  ];
  const [filters, setFilters] = useState<string[]>([]);
  const toggle = (id: string) => setFilters((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const count = new Set(QUICK.filter((q) => filters.includes(q.id)).map((q) => q.section)).size;
  const [applied, setApplied] = useState<string[]>([]);
  const [pageOpen, setPageOpen] = useState(false);
  const [draft, setDraft] = useState<string[]>([]);
  const [cityRow, setCityRow] = useState(false);
  const [deliversRow, setDeliversRow] = useState(false);
  const [priceFrom, setPriceFrom] = useState('');
  const [priceTo, setPriceTo] = useState('');
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [jordanOnly, setJordanOnly] = useState(false);
  const [cause, setCause] = useState(true);
  const chips = (ids: Array<[string, string]>) => ids.map(([id, label]) => ({ value: id, label }));
  const TYPES = chips([['cartons', t('searchFilters.typeCartons')], ['bags', t('searchFilters.typeBags')], ['rolls', t('searchFilters.typeRolls')]]);
  const PAY = chips([['cash', t('searchFilters.payCash')], ['cliq', t('searchFilters.payCliq')], ['later', t('searchFilters.payLater')], ['cheque', t('searchFilters.payCheque')]]);
  const POSTED = chips([['day', t('searchFilters.postedDay')], ['week2', t('searchFilters.postedWeek')], ['month', t('searchFilters.postedMonth')]]);
  const PRICING = chips([['fixed', t('searchFilters.pricingFixed')], ['tiers', t('searchFilters.pricingTiers')], ['from', t('searchFilters.pricingFrom')], ['request', t('searchFilters.pricingRequest')]]);
  const COND = chips([['new', t('searchFilters.condNew')], ['used', t('searchFilters.condUsed')], ['available', t('searchFilters.condAvailable')], ['ondemand', t('searchFilters.condOnDemand')]]);
  const inDraft = (list: Array<{ value: string }>) => list.some((c) => draft.includes(c.value));
  const draftCount = new Set([
    ...QUICK.filter((q) => draft.includes(q.id)).map((q) => q.section),
    ...(cityRow ? ['city'] : []), ...(deliversRow ? ['delivers'] : []),
    ...(verifiedOnly ? ['v'] : []), ...(jordanOnly ? ['j'] : []),
  ]).size + [TYPES, PAY, POSTED, PRICING, COND].filter(inDraft).length;
  const clearDraft = () => { setDraft([]); setCityRow(false); setDeliversRow(false); setPriceFrom(''); setPriceTo(''); setVerifiedOnly(false); setJordanOnly(false); };
  const results = Math.max(0, 7 - draftCount * 2);
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('searchFilters.stNone')} — الاختيار السريع يعمل فورًا</span>
        <FilterBar
          label={t('searchFilters.open')}
          count={count}
          onOpen={() => { setDraft(filters); setPageOpen(true); }}
          quick={[
            ...QUICK.filter((q) => filters.includes(q.id)),
            ...QUICK.filter((q) => !filters.includes(q.id)),
          ].map((q) => ({ id: q.id, label: q.label, selected: filters.includes(q.id), onPress: () => toggle(q.id) }))}
          quickLabel={t('searchFilters.quick')}
          saved={{ label: t('searchFilters.savedOnly'), selected: false, onPress: () => fire('المحفوظة') }}
        />
      </div>
      <div className="lab-row lab-row--full" role="status">
        <span className="lab-label">{filters.length ? `مختار: ${QUICK.filter((q) => filters.includes(q.id)).map((q) => q.label).join('، ')}` : 'المطبَّق: لا شيء'}</span>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('searchFilters.stNoResult')} — السبب في الشريط وزره يزيله</span>
        <div className="lab-bar-stage">
          {cause ? (
            <ActionBar
              label={t('searchFilters.removeCauseMarket')}
              emphasis="secondary"
              leadingContent={<p className="mds-filter-none">{t('searchFilters.noResultMarket')}</p>}
              onPress={() => setCause(false)}
            />
          ) : (
            <ActionBar label={t('searchFilters.showListings').replace('{count}', pluralAr(7, pluralNouns.listings))} onPress={() => setCause(true)} />
          )}
        </div>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('searchFilters.pageDemo')}</span>
        <span className="lab-caption mds-type-caption">{pageOpen ? 'مفتوحة' : 'مغلقة'} — المطبَّق: {applied.length ? QUICK.filter((q) => applied.includes(q.id)).map((q) => q.label).join('، ') : 'لا شيء'}</span>
      </div>
      {pageOpen ? (
        <Sheet
          size="full"
          label={t('searchFilters.open')}
          headerActions={draft.length || cityRow || deliversRow || verifiedOnly || jordanOnly ? (
            <Button variant="text" size="sm" onPress={clearDraft}>{t('searchFilters.clearAll')}</Button>
          ) : undefined}
          onDismiss={() => setPageOpen(false)}
        >
          <FilterGroup title={t('searchFilters.groupType')}>
            <FilterChips label={t('searchFilters.groupType')} leading={TYPES} value={draft} onChange={setDraft} />
          </FilterGroup>
          <FilterGroup title={t('searchFilters.groupPlace')}>
            <FilterRow label={t('searchFilters.city')} value={cityRow ? 'عمّان' : t('searchFilters.anywhere')} chosen={cityRow} onPress={() => setCityRow((v) => !v)} />
            <FilterRow label={t('searchFilters.deliversTo')} value={deliversRow ? 'إربد' : t('searchFilters.anywhere')} chosen={deliversRow} onPress={() => setDeliversRow((v) => !v)} />
          </FilterGroup>
          <FilterGroup title={t('searchFilters.groupPrice')}>
            <div className="mds-filter-pair">
              <TextField label={t('filter.from')} value={priceFrom} onChange={setPriceFrom} />
              <TextField label={t('filter.to')} value={priceTo} onChange={setPriceTo} />
            </div>
          </FilterGroup>
          <FilterGroup title={t('searchFilters.groupPayment')}>
            <FilterChips label={t('searchFilters.groupPayment')} leading={PAY} value={draft} onChange={setDraft} />
          </FilterGroup>
          <FilterGroup title={t('searchFilters.groupPosted')}>
            <FilterChips label={t('searchFilters.groupPosted')} leading={POSTED} value={draft} onChange={setDraft} />
          </FilterGroup>
          <FilterGroup title={t('searchFilters.groupPricing')}>
            <FilterChips label={t('searchFilters.groupPricing')} leading={PRICING} value={draft} onChange={setDraft} />
          </FilterGroup>
          <FilterGroup title={t('searchFilters.groupCondition')}>
            <FilterChips label={t('searchFilters.groupCondition')} leading={COND} value={draft} onChange={setDraft} />
          </FilterGroup>
          <FilterGroup>
            <Toggle label={t('searchFilters.verifiedOnly')} selected={verifiedOnly} onChange={setVerifiedOnly} />
            <Toggle label={t('searchFilters.madeInJordan')} selected={jordanOnly} onChange={setJordanOnly} />
          </FilterGroup>
          <ActionBar
            label={t('searchFilters.showListings').replace('{count}', results === 0 ? 'لا نتائج' : pluralAr(results, pluralNouns.listings))}
            onPress={() => { setFilters(draft); setApplied(draft); setPageOpen(false); }}
          />
        </Sheet>
      ) : null}
      {fired.length ? <div className="lab-row lab-row--full"><span className="lab-label">{fired.join('، ')}</span></div> : null}
    </div>
  );
}

/** رأس تفاصيل الإعلان (MICRO-MARKET-2.0 §3.2، S12). */
function ListingHeaderGarden() {
  const LINES = ['جديد', 'الزرقاء', 'منذ أسبوع'];
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">سعر ثابت</span>
        <ListingHeader title="ملصقات مطبوعة باركود، رول 1000 ملصق" price={{ amount: 6.3, unit: 'رول' }} lines={LINES} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">السعر حسب الكمية</span>
        <ListingHeader title="ملصقات مطبوعة باركود، رول 1000 ملصق" price={{ prefix: 'من', amount: 6.3, unit: 'رول' }} lines={LINES} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">يبدأ من</span>
        <ListingHeader title="شريك تغليف شفاف 500 م" price={{ prefix: 'يبدأ من', amount: 18.9 }} lines={LINES} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">السعر عند التواصل</span>
        <ListingHeader title="كرتون مموج مزدوج 30×40 سم" price={{ byRequest: true }} lines={['مستعمل', 'إربد', 'منذ يومين']} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">اسم طويل ومبلغ من 7 أرقام على 320 وخط 200%</span>
        <ListingHeader
          title="ملصقات مطبوعة باركود مقاومة للماء والحرارة لصناديق التغليف الكبيرة، رول 1000 ملصق 50×30"
          price={{ prefix: 'من', amount: 1234567.5, unit: 'كرتونة' }}
          lines={['مستعمل', 'إربد', '12/2026']}
        />
      </div>
    </div>
  );
}

/**
 * بقية S12 من مكوّنات موجودة (ROUND-FIX §9 — الوكيل الأول 4هـ): صف المورد
 * (‏ObjectRow داخل Surface)، «كيف تشتري» (‏Surface density=list + ObjectRow مع
 * أيقونة)، الوصف، السطر الثابت، وزرا الزائر (‏ContactBar بالزوج الافتراضي).
 * رؤوس الأقام (‏`.mh` في النموذج: 18/28/600، فوقها 24، أدنى 44) لا مكوّن
 * يرسمها بعد — هنا مرسومة بأصناف النوع نفسها، وأُثبتت للمالك في التقرير.
 */
function S12RestGarden() {
  const [presses, log] = usePressLog('صف المورد');
  const heading = { margin: '24px 0 0', minHeight: 44, display: 'flex', alignItems: 'center' } as const;
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">صف المورد — ObjectRow داخل Surface</span>
        <div>
          <h3 className="mds-type-title-card" style={heading}>المورّد</h3>
          <Surface density="list">
            <ObjectRow
              leading="مؤسسة الخطيب للتغليف"
              label="مؤسسة الخطيب للتغليف"
              caption={(
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <SelectedIcon size={16} aria-hidden="true" />
                  {`${t('supplier.verified')} · 6 إعلانات أخرى`}
                </span>
              )}
              trailing={<ForwardIcon size={16} aria-hidden="true" />}
              trailingBeside
              density="tight"
              onPress={() => log('صف المورد')}
            />
          </Surface>
          {presses ? <PressLog text={presses} /> : null}
        </div>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">«كيف تشتري» — Surface density=list + ObjectRow</span>
        <div>
          <h3 className="mds-type-title-card" style={heading}>كيف تشتري</h3>
          <Surface density="list">
            <ObjectRow leading={<MinOrderIcon size={22} aria-hidden="true" />} label="أقل طلب رولان، ثم 2 فأكثر" />
            <ObjectRow leading={<DeliveryIcon size={22} aria-hidden="true" />} label="يوصّل إلى عمّان، والزرقاء، وإربد، والمفرق" />
            <ObjectRow leading={<FundCashIcon size={22} aria-hidden="true" />} label="نقداً، أو CliQ، أو تحويل" />
            <ObjectRow leading={<MapPinIcon size={22} aria-hidden="true" />} label="حي النزهة، الزرقاء" />
            <ObjectRow leading={<ClockIcon size={22} aria-hidden="true" />} label="السبت إلى الخميس، 8:00 ص إلى 4:00 م"
              trailing={<StatusBadge tone="done" label={t('title.now')} />} />
          </Surface>
        </div>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">الوصف والسطر الثابت</span>
        <div>
          <h3 className="mds-type-title-card" style={heading}>{t('editor.description')}</h3>
          <p className="mds-type-body" style={{ margin: 0 }}>ملصقات حرارية بيضاء 50×30 ملم، تناسب طابعات الباركود المعروفة. الطباعة حسب الطلب خلال يومين.</p>
          <p className="mds-type-caption" style={{ margin: '24px 0 16px' }}>{t('market.bridgeNote')}</p>
        </div>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">زرا الزائر — ContactBar (الزوج الافتراضي channel؛ هيكل الشريط السفلي هو placement=sticky في عينة M-09)</span>
        <ContactBar value="079 123 4567" label="مؤسسة الخطيب للتغليف" />
      </div>
    </div>
  );
}

export const marketSections: DomainSection[] = [
  { id: 'listing-card', name: t('lab.h.listingCard'), content: <ListingCardGarden /> },
  /* A9 (السوق 2.1.1): بطاقة السوق بخياراتها */
  { id: 'market-card', name: t('lab.h.marketCard'), content: <MarketCardGarden /> },
  /* A9 (السوق 2.1.11): بانب «من كمية» بحدود السوق */
  { id: 'market-tier-builder', name: t('lab.h.marketTierBuilder'), content: <PriceTierBuilderGarden /> },
  { id: 'gallery', name: t('lab.h.gallery'), content: <GalleryGarden /> },
  { id: 'price-tier-table', name: t('lab.h.priceTierTable'), content: <PriceTierTableGarden /> },
  { id: 'supplier-header', name: t('lab.h.supplierHeader'), content: <SupplierHeaderGarden /> },
  { id: 'report-sheet', name: t('lab.h.reportSheet'), content: <ReportSheetGarden /> },
  { id: 'listing-status-badge', name: t('lab.h.listingStatusBadge'), content: <ListingStatusBadgeGarden /> },
  /* FIX-LIBRARY 40: أقسام السوق المرسومة أولًا، وأيقونات المصروف مدخل باسمه */
  { id: 'categories-grid', name: t('lab.h.categoriesGrid'), content: <CategoriesGridGarden /> },
  { id: 'expense-categories', name: 'أقسام المصروف', content: <ExpenseCategoriesGarden /> },
  /* القسم 6 (السوق M-09): تفاصيل الإعلان — الشريط الفرعي والمعرض واللاصق */
  { id: 'm09-detail', name: t('lab.h.m09'), content: <M09Detail /> },
  /* ROUND-FIX §9: الأشكال المعتمدة التي دخلت المكتبة */
  { id: 'listing-header', name: t('lab.h.listingHeader'), content: <><ListingHeaderGarden /><S12RestGarden /></> },
  { id: 'place-line', name: t('lab.h.placeLine'), content: <PlaceLineGarden /> },
  { id: 'seller-line', name: t('lab.h.sellerLine'), content: <SellerLineGarden /> },
  { id: 'result-line', name: t('lab.h.resultLine'), content: <ResultLineGarden /> },
  /* FIX-LIBRARY 46: صف السوق مدخل وحده (ToolRow كما هو) */
  { id: 'market-row', name: t('toolRow.marketRow'), content: <MarketRowGarden /> },
  { id: 'market-compose', name: t('lab.h.marketCompose'), content: <MarketCompose /> },
];
