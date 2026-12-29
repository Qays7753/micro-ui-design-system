/**
 * MarketNextHome.tsx — M-01 القادمة (MICRO-MARKET-2.0 §1، الجزء 1: S01
 * إلى S04) — رئيسية السوق بترتيب 1.2: صف السوق، ثم الأقسام الثمانية
 * المرسومة، ثم «شاهدتها مؤخراً» إن وُجدت وإلا سطر البائع (§1.6)، ثم
 * «أحدث الإعلانات». خلف MARKET_NEXT_READY (MarketNextFlow وحدها تركبها).
 *
 * - صف السوق (§1.3): تركيب ToolRow لا مكوّن — من اليمين «كل الأردن»
 *   بmap-pin وسهم يفتح ورقة الموقع، ومن اليسار «+» ممتلئة ثم إعلاناتي
 *   بعددها ثم المحفوظة (الزائر بلا حساب: «إعلاناتي» بعدده محذوفان —
 *   بلاغ المالك 26/12 — و«+» و«المحفوظة» يقودانه إلى ورقة الدخول)؛
 *   المقاسات نفسها: لمس 48 وظاهر 40 (عقد IconButton نفسه: secondary
 *   وprimary — قرار «زر + ممتلئ»)، والصف يتحرك مع المحتوى (أُزيل
 *   تثبيته ببلاغ المالك 26/12).
 * - الأقسام (§1.4): QuickActions بخيار art — سبعة أقسام الإدارة و«كل
 *   الأقسام» ثامنة، الرسومات من CATEGORY_ART كما نُقلت (القرار 91).
 * - «شاهدتها مؤخراً» (§1.5): الصورة 104 والاسم والسعر بلا بطاقة بيضاء
 *   (بطاقة mini مجردة من سطحها في هذا الشريط وحده — §1.5 حرفياً)؛ وغير
 *   المتاح لا يظهر في الرئيسية (يبقى في القسم).
 * - سطر البائع (§1.6/S03): بعد الأقسام فقط إن لم توجد «شاهدتها مؤخراً»
 *   — وإلا بعدها؛ ويختفي بعد أول إعلان للمورّد.
 * - الكلمات من 1-words وMICRO-MARKET-2.0 نفسها؛ لا دخول حقيقي ولا شبكة.
 */
import {
  AddIcon,
  CATEGORY_ART,
  ExpandIcon,
  ForwardIcon,
  IconButton,
  ListingCard,
  ListingsIcon,
  MapPinIcon,
  NavMarketIcon,
  PickerSteeringIcon,
  QuickActions,
  SaveIcon,
  SearchField,
  Section,
  Tile,
} from '@micro/ds';
import { GoogleSlotSim } from '../start/GoogleSlotSim';
import { useMemo, useState } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { MARKET_SEARCH } from '../../texts';
import { MK, marketCardProps, marketListingSearchText, normalizeMarketText } from './marketParts';
import { HOME_CATEGORY_ORDER } from '../../data/marketCategories';
import type { MarketListing } from '../../data/marketTypes';
import type { MarketNextView, NextCategoryId } from './MarketNextFlow';

/* كلمات الجزء 1 من المواصفة (1.2/1.6) و1-words — السطور الجديدة وحدها؛
 * البقية من MK والنصوص القائمة. */
/* الجولة 4 (4/04-guest): كلمات صفحة الزائر الجديدة — البطاقة
 * والمربعان ورأسا القسمين (4/TEXTS: «المربعان» و«عناوين الأقسام»
 * وAPPROVAL إلغاء انتظار البنود 5-7). */
export const GUEST_WORDS = {
  inviteTitle1: 'عندك مشروع؟',
  inviteTitle2: 'رتّب فلوسه وطلباته',
  inviteBody: 'سجّل البيع والمصروف، واعرف كم معك، ومين عليه لك.',
  googleLabel: 'المتابعة باستخدام Google',
  marketTile: 'السوق',
  marketTileLine: 'مواد وخدمات',
  directoryTile: 'دليل السائقين',
  directoryTileLine: 'من كل المحافظات',
  sectionsTitle: 'أقسام السوق',
  latestTitle: 'أحدث الإعلانات',
  all: 'الكل',
} as const;

export const NEXT_WORDS = {
  city: 'كل الأردن',
  recentTitle: 'شاهدتها مؤخراً',
  latestTitle: 'أحدث الإعلانات',
  latestAll: 'الكل',
  sellerBold: 'تبيع بالجملة؟',
  sellerLine: 'أضف إعلانك، ويصلك أصحاب المشاريع',
  groups: { materials: 'مواد ومعدات', services: 'خدمات وغيرها' },
} as const;

/** أسماء الأقسام المختصرة كما في 1-words («أسماء أقسام السوق
 * المختصرة»: الأقمشة والمطاعم والمتاجر) — المختصر واحد في الرئيسية
 * و«كل الأقسام» وعنوان صفحة القسم (أمر المطابقة 26/12). */
export const NEXT_CATEGORY_SHORT: Record<string, string> = {
  packaging: 'التغليف',
  food: 'مواد غذائية',
  produce: 'خضار وفواكه',
  textiles: 'الأقمشة',
  wood: 'الأخشاب',
  construction: 'البناء',
  printing: 'الطباعة',
  cleaning: 'التنظيف',
  cosmetics: 'التجميل',
  tools: 'العدد',
  restaurant: 'المطاعم',
  industrial: 'معدات صناعية',
  store: 'المتاجر',
  salon: 'صالون وعيادة',
  tech: 'الأجهزة',
  maintenance: 'الصيانة',
  transport: 'النقل',
  contracting: 'المقاولات',
  business: 'خدمات أعمال',
  other: 'أخرى',
};

/** مفتاح رسمة القسم في CATEGORY_ART من مفتاحه في بيانات السوق —
 * الرسومات مرقّمة بترتيب جدول 3.7 نفسه (§1.4.1). */
export const NEXT_CATEGORY_ART_KEY: Record<string, string> = {
  packaging: '01-packaging',
  food: '02-food',
  produce: '03-produce',
  textiles: '04-fabric',
  wood: '05-wood',
  construction: '06-building',
  printing: '07-printing',
  cleaning: '08-cleaning',
  cosmetics: '09-beauty',
  tools: '10-tools',
  restaurant: '11-restaurant',
  industrial: '12-industrial',
  store: '13-shop-fitting',
  salon: '14-salon-clinic',
  tech: '15-devices',
  maintenance: '16-maintenance',
  transport: '17-transport',
  contracting: '18-contracting',
  business: '19-business',
  other: '20-other',
};

/* ── صف السوق (§1.3): تركيب ToolRow — لا مكوّن ── */
function MarketToolRow({ onOpenCity }: { onOpenCity: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const isGuest = state.role === 'guest' && !state.buyer;
  const mineCount = state.market.listings.filter(
    (l) => l.supplierId === 'aseel' && l.status === 'published',
  ).length;

  /* كل فعل يحتاج حساباً يقود الزائر إلى ورقة الدخول بعنوان فعله
   * (M-12: add وsaved) — بلاغ المالك 26/12: زرا «+» و«المحفوظة»
   * يقودانه إلى الدخول، وزر «إعلاناتي» محذوف له مع عدده كلياً. */
  const loginOr = (loginSheet: string, then: () => void) => {
    if (isGuest) dispatch({ type: 'ui/openSheet', id: loginSheet });
    else then();
  };

  return (
    <div className="sim-next-toolrow" role="group" aria-label={MK.filtersRowLabel}>
      {/* من اليمين: المكان «كل الأردن» — يفتح M-08 (ورقة الموقع) */}
      <button type="button" className="sim-next-toolrow__city" onClick={onOpenCity}>
        <MapPinIcon size={20} />
        <span>{NEXT_WORDS.city}</span>
        <ExpandIcon size={14} className="sim-next-toolrow__caret" aria-hidden="true" />
      </button>
      {/* من اليسار: «+» ممتلئة، ثم إعلاناتي بعددها (للزائر بلا حساب
          محذوف الزر والعدد كلياً — بلاغ المالك 26/12: ليست له إعلانات)،
          ثم المحفوظة — المقاسات نفسها (§1.3): لمس 48 وظاهر 40. */}
      <div className="sim-next-toolrow__group">
        <IconButton
          label={MK.actions.add}
          variant="primary"
          onPress={() =>
            loginOr('market-login:add', () => {
              if (state.market.vendor.verification === 'verified' || state.market.vendor.termsAccepted) {
                dispatch({ type: 'market/editorStart', mode: 'new' });
              } else {
                dispatch({ type: 'ui/openSheet', id: 'market-vendor' });
              }
            })
          }
        >
          <AddIcon size={24} weight="fill" />
        </IconButton>
        {isGuest ? null : (
          <IconButton
            label={mineCount > 0 ? `${MK.actions.mine} · ${mineCount}` : MK.actions.mine}
            variant="secondary"
            onPress={() => loginOr('market-login:mine', () => dispatch({ type: 'ui/navigate', screen: 'myListings', kind: 'forward' }))}
          >
            <ListingsIcon size={24} />
            {mineCount > 0 ? <i className="sim-next-toolrow__count">{mineCount}</i> : null}
          </IconButton>
        )}
        <IconButton
          label={MK.actions.saved}
          variant="secondary"
          onPress={() =>
            loginOr('market-login:saved', () =>
              dispatch({ type: 'ui/navigate', screen: 'savedListings', kind: state.role === 'supplier' ? 'tab' : 'forward' }),
            )
          }
        >
          <SaveIcon size={24} />
        </IconButton>
      </div>
    </div>
  );
}

/* ── سطر البائع (§1.6/S03): سطر واحد، يختفي بعد أول إعلان ── */
function SellerLine({ onOpen }: { onOpen: () => void }) {
  return (
    <button type="button" className="sim-next-sellerline" onClick={onOpen}>
      <span className="sim-next-sellerline__text">
        <b>{NEXT_WORDS.sellerBold}</b>
        <small>{NEXT_WORDS.sellerLine}</small>
      </span>
      <ForwardIcon size={16} />
    </button>
  );
}

/** جسم M-01 القادمة — يركّبه MarketNextFlow وحدها خلف المفتاح. */
export function MarketNextHomeBody({ onNavigate }: { onNavigate: (view: MarketNextView) => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const isGuest = state.role === 'guest' && !state.buyer;
  /* الزائر: بحث المحتوى تحت الهيكل (القرار 40 كما في الرئيسية الحالية). */
  const [guestQuery, setGuestQuery] = useState('');
  const query = isGuest ? guestQuery : state.ui.search;

  /* §1.5: غير المتاح لا يظهر في الرئيسية أبداً — يبقى في القسم. */
  const published = useMemo(() => state.market.listings.filter((l) => l.status === 'published'), [state.market.listings]);
  const visible = useMemo(() => {
    const q = normalizeMarketText(query.trim());
    if (!q) return published;
    return published.filter((l) => marketListingSearchText(l).includes(q));
  }, [published, query]);

  /* «شاهدتها مؤخراً»: المنشورة وحدها (§1.5)، حتى عشرة كما اليوم. */
  const seen = state.market.seenIds
    .map((id) => state.market.listings.find((l) => l.id === id))
    .filter((l): l is MarketListing => l != null && l.status === 'published')
    .slice(0, 10);

  /* سطر البائع (§1.6): لمن لم يعلن من قبل — يختفي بعد أول إعلان. */
  const neverListed = !state.market.listings.some((l) => l.supplierId === 'aseel');
  const sellerLine = neverListed && !isGuest ? (
    <SellerLine onOpen={() => dispatch({ type: 'market/editorStart', mode: 'new' })} />
  ) : null;

  /* الأقسام (§1.4): سبعة تختارها الإدارة والثامن دائماً «كل الأقسام». */
  const tiles = useMemo(
    () => [
      ...HOME_CATEGORY_ORDER.map((id) => {
        const artKey = NEXT_CATEGORY_ART_KEY[id];
        return artKey ? { value: `cat:${id}`, label: NEXT_CATEGORY_SHORT[id], art: CATEGORY_ART[artKey] } : null;
      }).filter((x): x is { value: string; label: string; art: string } => x != null),
      { value: 'all', label: MK.allCategories, art: CATEGORY_ART['all'] },
    ],
    [],
  );

  const openListing = (id: string) => dispatch({ type: 'market/openListing', id });
  const saveOrLogin = (id: string) => {
    if (isGuest) {
      // الجولة 4 (البند 3): الورقة تحمل الإعلان نفسه — بعد الدخول
      // يُحفظ ويرجع الزائر إلى مكانه.
      dispatch({ type: 'ui/openSheet', id: `market-login:save:${id}` });
      return;
    }
    dispatch({ type: 'market/toggleSave', id });
  };

  return (
    <>
      {isGuest ? (
        <div className="sim-market-guest-search">
          <SearchField label={MARKET_SEARCH} placeholder={MK.searchInMarket} value={guestQuery} onChange={setGuestQuery} />
        </div>
      ) : null}

      {/* 1.2-2: صف السوق — 56 ثابت تحت الشريط (§1.3). */}
      <MarketToolRow onOpenCity={() => dispatch({ type: 'ui/openSheet', id: 'market-location:tool' })} />

      {/* 1.2-3: الأقسام الثمانية المرسومة — المربع كله زر (§1.4). */}
      <div className="sim-next-categories">
        <QuickActions
          layout="grid"
          art="home"
          rows={2}
          label={MK.categoriesLabel}
          items={tiles}
          onPress={(v) => {
            if (v === 'all') onNavigate({ name: 'allSections' });
            else if (v.startsWith('cat:')) onNavigate({ name: 'section', categoryId: v.slice(4) as NextCategoryId });
          }}
        />
      </div>

      {/* 1.2-4: «شاهدتها مؤخراً» إن وُجدت، وإلا سطر البائع — والسطر
          بعدها إن وُجدت (§1.6: بعد الأقسام فقط إن لم توجد، وإلا بعدها).
          رأسا القسمين مكوّن Section نفسه (عقد الرئيسية القائمة: العنوان
          و«الكل» رابط). */}
      {seen.length > 0 ? (
        <>
          <Section label={NEXT_WORDS.recentTitle}>
            {/* MICRO-R7 (3/11 §1/§3): «شاهدتها مؤخراً» هي بطاقة الإعلان
                نفسها أصغر (142) بسعرها ووحدتها وزر حفظها — والصف صف
                المكوّن mds-card-strip يبلغ حافة الشاشة ويمر بالإصبع. */}
            <div className="mds-card-strip" role="list">
              {seen.map((l) => (
                <ListingCard
                  key={l.id}
                  {...marketCardProps(l, {
                    saved: state.market.savedIds.includes(l.id),
                    onSave: () => saveOrLogin(l.id),
                    onOpen: () => openListing(l.id),
                    mini: true,
                  })}
                />
              ))}
            </div>
          </Section>
          {sellerLine}
        </>
      ) : (
        sellerLine
      )}

      {/* 1.2-5: «أحدث الإعلانات» — الشبكة عمودين و«الكل» (رابط القسم
          الثابت في المكتبة — «الكل» يدخل نتائج الأحدث). */}
      <Section
        label={NEXT_WORDS.latestTitle}
        onPress={() => onNavigate({ name: 'results', scope: 'latest' })}
      >
        <div className="sim-market-grid2" role="list">
          {visible.map((l) => (
            <ListingCard
              key={l.id}
              {...marketCardProps(l, {
                saved: state.market.savedIds.includes(l.id),
                onSave: () => saveOrLogin(l.id),
                onOpen: () => openListing(l.id),
                mine: l.supplierId === 'aseel' && !isGuest,
              })}
            />
          ))}
        </div>
      </Section>
    </>
  );
}


/* ── الجولة 4 (4/04-guest G01/G02): جسم صفحة الزائر الجديدة ──
 * بطاقة الدعوة الغامقة، ثم المربعان المتساويان، ثم أقسام السوق،
 * ثم أحدث الإعلانات في صف المكوّن mds-card-strip ببطاقات mini.
 * بلا عنوان ظاهر ولا مبدّل ولا صف السوق ولا حقل بحث في الجسم —
 * البحث في شريط الهيكل (بحث السوق الموجود) والعنوان «السوق»
 * مخفي لقارئ الشاشة. */
export function GuestHomeBody({
  onNavigate,
  onEnter,
}: {
  onNavigate: (view: MarketNextView) => void;
  /** «المتابعة باستخدام Google» في البطاقة: دخول مباشر (المحاكاة). */
  onEnter: () => void;
}) {
  const state = useSim();
  const dispatch = useSimDispatch();

  /* أحدث الإعلانات: المنشورة (الأسعار عامة فلا إخفاء ولا سالب). */
  const published = useMemo(
    () => state.market.listings.filter((l) => l.status === 'published'),
    [state.market.listings],
  );

  /* الأقسام الثمانية نفسها من الرئيسية (الرسومات وترتيبها لا يُلمس). */
  const tiles = useMemo(
    () => [
      ...HOME_CATEGORY_ORDER.map((id) => {
        const artKey = NEXT_CATEGORY_ART_KEY[id];
        return artKey ? { value: `cat:${id}`, label: NEXT_CATEGORY_SHORT[id], art: CATEGORY_ART[artKey] } : null;
      }).filter((x): x is { value: string; label: string; art: string } => x != null),
      { value: 'all', label: MK.allCategories, art: CATEGORY_ART['all'] },
    ],
    [],
  );

  const openListing = (id: string) => dispatch({ type: 'market/openListing', id });
  /* علامة الحفظ للزائر: لوح «ادخل لتحفظه» — وبعد الدخول يُحفظ
   * الإعلان نفسه ويرجع إلى مكانه (البند 3). */
  const saveOrLogin = (id: string) => {
    dispatch({ type: 'ui/openSheet', id: `market-login:save:${id}` });
  };

  return (
    <>
      {/* بطاقة الدعوة الغامقة (component.css: sim-guest-hero) — h2 سطران
          وسطر الشرح وزر Google للدخول المباشر (المحاكاة: دخول فوري). */}
      <section className="sim-guest-hero">
        <h2>
          {GUEST_WORDS.inviteTitle1}
          <br />
          {GUEST_WORDS.inviteTitle2}
        </h2>
        <p className="mds-type-body">{GUEST_WORDS.inviteBody}</p>
        <GoogleSlotSim label={GUEST_WORDS.googleLabel} onPress={onEnter} />
      </section>

      {/* المربعان المتساويان — Tile layout="action" من الدفعة 3،
          الأيقونتان من المكتبة (النموذج: واجهة السوق ومركز السائق). */}
      <div className="mds-tile-grid sim-guest-tiles">
        <Tile
          layout="action"
          label={GUEST_WORDS.marketTile}
          trailing={GUEST_WORDS.marketTileLine}
          leading={<NavMarketIcon size={28} />}
          onPress={() => onNavigate({ name: 'market' })}
        />
        <Tile
          layout="action"
          label={GUEST_WORDS.directoryTile}
          trailing={GUEST_WORDS.directoryTileLine}
          leading={<PickerSteeringIcon size={28} />}
          onPress={() => onNavigate({ name: 'directory' })}
        />
      </div>

      {/* أقسام السوق — h2 العنوان بلا رابط، والشبكة نفسها. */}
      <h2 className="sim-guest-h2">{GUEST_WORDS.sectionsTitle}</h2>
      <div className="sim-next-categories">
        <QuickActions
          layout="grid"
          art="home"
          rows={2}
          label={GUEST_WORDS.sectionsTitle}
          items={tiles}
          onPress={(v) => {
            if (v === 'all') onNavigate({ name: 'allSections' });
            else if (v.startsWith('cat:')) onNavigate({ name: 'section', categoryId: v.slice(4) as NextCategoryId });
          }}
        />
      </div>

      {/* أحدث الإعلانات — «الكل» يدخل نتائج الأحدث، والصف صف
          mds-card-strip ببطاقات mini (لا شبكة عمودين هنا). */}
      <Section
        label={GUEST_WORDS.latestTitle}
        onPress={() => onNavigate({ name: 'results', scope: 'latest' })}
      >
        <div className="mds-card-strip" role="list">
          {published.slice(0, 8).map((l) => (
            <ListingCard
              key={l.id}
              {...marketCardProps(l, {
                saved: state.market.savedIds.includes(l.id),
                onSave: () => saveOrLogin(l.id),
                onOpen: () => openListing(l.id),
                mini: true,
              })}
            />
          ))}
        </div>
      </Section>
    </>
  );
}
