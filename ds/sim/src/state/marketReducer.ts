/**
 * S-سوق — مخفّض السوق (مواصفة السوق كلها): الفلاتر (M-05..M-08)،
 * والحفظ والمشاهدة (M-09/M-11)، وتنقّل الشاشات (M-02/M-03/M-04/M-09)،
 * وإعلاناتي بأزرارها السريعة وقوائمها (S-01، 3.1)، والتحديث السريع
 * (S-02)، وبيانات المورد وتوثيقه (S-03/S-04)، والمحرر الثلاثي
 * (S-05/S-06)، والتواصل وأرقامه (2.1.7)، والبلاغ (M-14). نقاء تام:
 * كل الأفعال هنا فقط، والشاشات تقرأ ولا تحسب.
 */
import type { MarketListing } from '../data/marketTypes';
import { OWNER_CONTACT_PHONE } from '../data/contact';
import type { ListingDraft, MarketState, SimAction, SimState } from './types';
import { MARKET_BROWSE_SCREENS, MARKET_SCREENS } from './types';
import { emptyListingDraft } from './initial';
import { MARKET_CITY_NAMES } from '../data/marketLocations';

/** كل أفعال السوق (market/*). */
export type MarketAction = Extract<SimAction, { type: `market/${string}` }>;

/** رجوع كـui/back (نفس قواعد #56: سلسلة الرجوع خطوة خطوة). */
function backTo(state: SimState, fallback: SimState['ui']['screen']): SimState {
  if (state.ui.prevScreen === null) {
    return { ...state, ui: { ...state.ui, screen: fallback, navKind: 'tab', prevScreen: null, navStack: [], search: '' } };
  }
  const navStack = state.ui.navStack.slice(0, -1);
  return {
    ...state,
    ui: {
      ...state.ui,
      screen: state.ui.prevScreen,
      navKind: 'back',
      prevScreen: navStack.length ? navStack[navStack.length - 1] : null,
      navStack,
    },
  };
}

/** انتقال forward من الشاشة الحالية (نفس قواعد #56). وقرار 21 (سوق
 *  v1): يطوي البحث الموسّع، وbrowseKey (إن مُرّر) يحدّث آخر شاشة
 *  تصفح سوق — فلا يُحدّثها M-09 ولا المحرر (ليستا تصفحاً). */
function forwardTo(state: SimState, screen: SimState['ui']['screen'], browseKey?: SimState['ui']['screen']): SimState {
  const from = state.ui.screen;
  return {
    ...state,
    ui: { ...state.ui, screen, navKind: 'forward', prevScreen: from, navStack: [...state.ui.navStack, from], search: '', searchOpen: false, ...(browseKey ? { lastMarketScreen: browseKey } : {}) },
  };
}

/** الإعلان من مسودة المحرر (تحويل الأرقام النصية عند الحفظ). */
function draftToListing(draft: ListingDraft, id: string, supplierId: string, status: MarketListing['status'], postedAt: string): MarketListing {
  const unit = draft.unit === 'other' ? undefined : draft.unit ?? undefined;
  return {
    id,
    supplierId,
    title: draft.title,
    photos: draft.photos,
    category: draft.categoryId ?? 'other',
    sub: draft.sub ?? '',
    otherKind: draft.otherKind ?? undefined,
    condition: draft.condition ?? undefined,
    madeInJordan: draft.madeInJordan || undefined,
    description: draft.description,
    pricing: draft.pricing ?? 'byRequest',
    unit,
    unitOther: draft.unit === 'other' ? draft.unitOther : undefined,
    minOrderQty: draft.minOrderQty ? Number(draft.minOrderQty) : undefined,
    multiple: draft.multiple ? Number(draft.multiple) || 1 : 1,
    price: draft.price ? Number(draft.price) : undefined,
    tiers: draft.tiers.map((t) => ({ ...t })),
    priceNote: draft.priceNote || undefined,
    availability: draft.availability ?? 'available',
    options: draft.options.map((o) => ({ ...o })),
    city: draft.city ?? 'عمان',
    area: draft.area ?? 'أخرى',
    delivers: draft.pickup === 'pickup' ? 'pickup' : draft.deliverCities.length ? [...draft.deliverCities] : 'all',
    payments: [...draft.payments],
    phone: draft.phone,
    whatsapp: draft.whatsappMode !== 'none',
    preferredChannel: draft.preferredChannel ?? 'call',
    hours: { mode: draft.hoursMode ?? 'any', days: draft.hoursDays.length ? [...draft.hoursDays] : undefined, from: draft.hoursFrom ?? undefined, to: draft.hoursTo ?? undefined },
    status,
    views: 0,
    contacts30d: 0,
    saves: 0,
    postedAt,
  };
}

/** مسودة من إعلان قائم (تعديل/إكمال/إعادة إرسال). */
function listingToDraft(l: MarketListing): ListingDraft {
  return {
    photos: l.photos,
    title: l.title,
    categoryId: l.category,
    sub: l.sub || null,
    otherKind: l.otherKind ?? null,
    condition: l.condition ?? null,
    madeInJordan: l.madeInJordan ?? false,
    description: l.description,
    pricing: l.pricing,
    unit: l.unit ?? (l.unitOther ? 'other' : null),
    unitOther: l.unitOther ?? '',
    minOrderQty: l.minOrderQty != null ? String(l.minOrderQty) : '',
    multiple: l.multiple != null ? String(l.multiple) : '',
    price: l.price != null ? String(l.price) : '',
    tiers: (l.tiers ?? []).map((t) => ({ ...t })),
    priceNote: l.priceNote ?? '',
    availability: l.availability,
    options: l.options?.map((o) => ({ ...o })) ?? [],
    city: l.city,
    area: l.area,
    pickup: l.delivers === 'pickup' ? 'pickup' : 'deliver',
    deliverCities: Array.isArray(l.delivers) ? [...l.delivers] : [],
    payments: [...l.payments],
    phone: l.phone,
    whatsappMode: l.whatsapp ? 'same' : 'none',
    whatsappNumber: '',
    preferredChannel: l.preferredChannel,
    hoursMode: l.hours.mode,
    hoursDays: l.hours.days ? [...l.hours.days] : [],
    hoursFrom: l.hours.from ?? null,
    hoursTo: l.hours.to ?? null,
  };
}

/** أرضية شريحة السوق بعد فشل كل شيء (أمان الأفعال الناقصة). */
function withMarket(state: SimState, patch: Partial<MarketState>): SimState {
  return { ...state, market: { ...state.market, ...patch } };
}

/** قرار 21 (سوق v1 — سلوك TabBar): الفلاتر كلها تُمسح عند العودة إلى
 *  M-01 بالتبويب — القسم أيضاً (خلافاً ب«امسح الكل» في M-03 الذي يبقي
 *  سياق الشاشة) — فالعودة إلى الرئيسية تصفير تام. */
function clearedFilters(filters: MarketState['filters']): MarketState['filters'] {
  return {
    ...filters,
    category: null,
    sub: null,
    locations: [],
    delivers: [],
    payments: [],
    pricing: [],
    condition: [],
    availability: [],
    postedWithin: null,
    verifiedOnly: false,
    madeInJordan: false,
  };
}

export function marketReducer(state: SimState, action: MarketAction): SimState {
  switch (action.type) {
    /* ── التنقل ── */
    case 'market/openHome':
      return { ...state, ui: { ...state.ui, screen: 'market', navKind: 'tab', prevScreen: null, navStack: [], search: '', searchOpen: false, lastMarketScreen: 'market' } };
    case 'market/pressTab': {
      /* قرار 21 (سوق v1 — سلوك TabBar): ضغط تبويب السوق.
       * - من داخل السوق (أي شاشة سوق غير M-01): العودة إلى M-01
       *   وتُمسح الفلاتر («العودة إلى الرئيسية تصفير»). في M-01 نفسه
       *   لا يصل هنا (المكوّن يكتفي بإعادة التمرير إلى الأعلى).
       * - من تبويب آخر: العودة إلى آخر شاشة سوق كما تُركت بفلاترها
       *   وترتيبها وموضع تمريرها (ت9 يعيد الموضع بkind=tab).
       */
      if (MARKET_SCREENS.includes(state.ui.screen) && state.ui.screen !== 'market') {
        return {
          ...withMarket(state, { filters: clearedFilters(state.market.filters) }),
          ui: {
            ...state.ui,
            screen: 'market',
            navKind: 'tab',
            prevScreen: null,
            navStack: [],
            search: '',
            searchOpen: false,
            lastMarketScreen: 'market',
            sheet: null,
            sheetStack: [],
          },
        };
      }
      const dest = state.ui.lastMarketScreen ?? 'market';
      return {
        ...state,
        ui: {
          ...state.ui,
          screen: dest,
          navKind: 'tab',
          prevScreen: null,
          navStack: [],
          search: '',
          searchOpen: false,
          ...(MARKET_BROWSE_SCREENS.includes(dest) ? { lastMarketScreen: dest } : {}),
          sheet: null,
          sheetStack: [],
        },
      };
    }
    /* ── السوق 2.0 (MICRO-MARKET-2.0): تنقّل الجولة القادمة. السلسلة
       في المخفض كي يقرأها ضغط تبويب «السوق» — عيبة المنسق 26/12: كان
       التبويب داخل قسم لا يعيد إلى رئيسية الجولة (حالة محلية لا يراها
       الشريط). قراراتها قرارات السوق نفسها (قرار 21 وت9). ── */
    case 'market/nextNavigate': {
      /* بذرة سياق القسم كما market/openCategory في الرئيسية القائمة:
       * دخول شاشة القسم يثبّت القسم ويصفّر فرعه — بلا انتقال حقيقي. */
      const seed: Partial<MarketState> =
        action.view.name === 'section'
          ? { filters: { ...state.market.filters, category: action.view.categoryId, sub: null } }
          : {};
      return withMarket(state, {
        ...seed,
        next: { views: [...state.market.next.views, action.view], forward: true },
      });
    }
    case 'market/nextBack':
      /* سهم الرأس: خطوة إلى الوراء — والرئيسية أصل السلسلة فلا أخذ
       * منها (الحالة تُقرأ كما كانت حين length=1). */
      return state.market.next.views.length > 1
        ? withMarket(state, { next: { views: state.market.next.views.slice(0, -1), forward: false } })
        : state;
    case 'market/nextReset':
      /* قرار 21 مع الجولة القادمة: «العودة إلى الرئيسية تصفير تام» —
       * الفلاتر كلها (القسم أيضاً) والسلسلة إلى الرئيسية وحدها،
       * والرجوع (forward=false) يستعيد موضع الرئيسية المحفوظ (ت9). */
      return withMarket(state, {
        filters: clearedFilters(state.market.filters),
        next: { views: [{ name: 'home' }], forward: false },
      });
    case 'market/openCategory':
      // M-03 يفتح بفلاتر القسم نفسها: قسم محدد وبلا فرع وبلا فلاتر أخرى.
      return forwardTo(
        withMarket(state, { filters: { ...state.market.filters, category: action.categoryId, sub: null, locations: [], delivers: [], payments: [], pricing: [], condition: [], availability: [], postedWithin: null, verifiedOnly: false, madeInJordan: false } }),
        'marketCategory',
        'marketCategory',
      );
    case 'market/openResults': {
      const seed = action.seed ?? {};
      return forwardTo(
        withMarket(state, {
          resultsScope: action.scope,
          resultsSupplierId: action.supplierId ?? null,
          resultsTitle: action.title ?? null,
          resultsQuery: action.scope === 'search' ? state.ui.search.trim() || null : null,
          // الفلتر السريع (M-01) يزرع شرطه فوق فلاتر نظيفة.
          filters: { ...state.market.filters, locations: [], delivers: [], payments: [], pricing: [], condition: [], availability: [], postedWithin: null, verifiedOnly: false, madeInJordan: false, category: null, ...seed },
        }),
        'marketResults',
        'marketResults',
      );
    }
    case 'market/openListing': {
      // المشاهدة تُسجل مع الفتح (13.2: أحدثها أولاً حتى 10)، وui.openListing
      // يحمل رقم إعلان السوق (تفاصيل السوق تقرؤه؛ أرقام السوق ليست في
      // إعلانات المراجعة القديمة فلا ورقة قديمة تفتح).
      const seen = [action.id, ...state.market.seenIds.filter((x) => x !== action.id)].slice(0, 10);
      const next = forwardTo(withMarket(state, { seenIds: seen }), 'marketListing');
      return { ...next, ui: { ...next.ui, openListing: action.id } };
    }
    /* ── الفلاتر ── */
    case 'market/setSub':
      return withMarket(state, { filters: { ...state.market.filters, sub: action.sub } });
    case 'market/setFilters':
      return withMarket(state, { filters: { ...state.market.filters, ...action.patch } });
    case 'market/clearFilters':
      // «امسح الكل» يمسح كل قيم الفلاتر ويبقي سياق الشاشة (القسم في M-03).
      return withMarket(state, {
        filters: {
          ...state.market.filters,
          sub: null,
          locations: [],
          delivers: [],
          payments: [],
          pricing: [],
          condition: [],
          availability: [],
          postedWithin: null,
          verifiedOnly: false,
          madeInJordan: false,
        },
      });
    case 'market/setSort':
      return withMarket(state, { filters: { ...state.market.filters, sort: action.sort } });
    /* ── الحفظ والمشاهدة ── */
    case 'market/toggleSave': {
      const has = state.market.savedIds.includes(action.id);
      const savedIds = has ? state.market.savedIds.filter((x) => x !== action.id) : [action.id, ...state.market.savedIds];
      const listing = state.market.listings.find((l) => l.id === action.id);
      const savedPrices = { ...state.market.savedPrices };
      if (!has && listing) {
        // سعر وقت الحفظ (وسم «تغيّر السعر» في المحفوظة).
        const price = listing.pricing === 'fixed' ? listing.price : listing.pricing === 'startsAt' ? listing.price : undefined;
        if (price != null) savedPrices[action.id] = price;
      } else {
        delete savedPrices[action.id];
      }
      return withMarket(state, { savedIds, savedPrices });
    }
    case 'market/unsave': {
      const savedIds = state.market.savedIds.filter((x) => x !== action.id);
      const savedPrices = { ...state.market.savedPrices };
      delete savedPrices[action.id];
      return withMarket(state, { savedIds, savedPrices });
    }
    case 'market/setMyArea':
      return withMarket(state, { myArea: { city: action.city, area: action.area ?? null } });
    /* ── إعلاناتي (S-01) ── */
    case 'market/vendorSet': {
      // 3.5: تغيير الاسم لمورد موثّق يعيد التوثيق إلى المراجعة.
      const renameVerified = action.patch.name !== undefined && action.patch.name !== state.market.vendor.name && state.market.vendor.verification === 'verified';
      return withMarket(state, {
        vendor: { ...state.market.vendor, ...action.patch, ...(renameVerified ? { verification: 'inReview' as const } : {}) },
      });
    }
    case 'market/vendorVerify':
      return withMarket(state, { vendor: { ...state.market.vendor, verification: 'inReview' } });
    case 'market/quickUpdate': {
      const listings = state.market.listings.map((l) => {
        if (l.id !== action.id) return l;
        const tiers = (l.tiers ?? []).map((t) => ({ from: t.from, price: action.patch.tierPrices?.[t.from] ?? t.price }));
        const next: MarketListing = {
          ...l,
          price: action.patch.price ?? l.price,
          minOrderQty: action.patch.minOrderQty ?? l.minOrderQty,
          multiple: action.patch.multiple ?? l.multiple,
          availability: action.patch.availability ?? l.availability,
          tiers,
        };
        // يسري فوراً ويُحتسب تأكيداً للتوفر (3.5) — «يحتاج تأكيد التوفر» يصير «منشوراً».
        if (next.status === 'needsAvailability') next.status = 'published';
        return next;
      });
      return withMarket(state, { listings });
    }
    case 'market/confirmAvailability': {
      const listings = state.market.listings.map((l) => (l.id === action.id && l.status === 'needsAvailability' ? { ...l, status: 'published' as const } : l));
      return withMarket(state, { listings });
    }
    case 'market/listingAction': {
      const listings = state.market.listings
        .map((l): MarketListing | null => {
          if (l.id !== action.id) return l;
          switch (action.action) {
            case 'pause':
              return l.status === 'published' || l.status === 'needsAvailability' ? { ...l, status: 'paused' } : l;
            case 'resume':
              return l.status === 'paused' ? { ...l, status: 'published' } : l;
            case 'delete':
              return null;
            case 'toDrafts':
              return l.status === 'inReview' || l.status === 'needsEdits' || l.status === 'rejected' ? { ...l, status: 'draft' } : l;
            case 'republish':
              // الموثوق ينشر فوراً بتاريخ جديد، وغيره ينتظر المراجعة (3.5).
              return state.market.vendor.verification === 'verified'
                ? { ...l, status: 'published', postedAt: 'الآن' }
                : { ...l, status: 'inReview' };
            default:
              return l;
          }
        })
        .filter((l): l is MarketListing => l !== null);
      return withMarket(state, { listings });
    }
    /* ── المحرر (S-05/S-06) ── */
    case 'market/editorStart': {
      const existing = action.listingId != null ? state.market.listings.find((l) => l.id === action.listingId) : undefined;
      const draft = existing ? listingToDraft(existing) : emptyListingDraft();
      if (!existing) {
        // رقم الاتصال معبأ من الحساب إن وجد (S-05.3) — رقم المالك
        // المشترك للتواصل (قرار المالك: المحاكاة عامة).
        draft.phone = OWNER_CONTACT_PHONE;
        draft.whatsappMode = 'same';
        // القرار 10: من له إعلان سابق تفتح خطوته الثالثة ملخصاً معبأ من
        // إعلانه السابق (8.5: بيانات التعامل تعبأ من آخر إعلان).
        const previous = state.market.listings.find((l) => l.supplierId === 'aseel' && l.status === 'published');
        if (previous) {
          draft.city = previous.city;
          draft.area = previous.area;
          draft.pickup = previous.delivers === 'pickup' ? 'pickup' : 'deliver';
          draft.deliverCities = Array.isArray(previous.delivers) ? [...previous.delivers] : previous.delivers === 'all' ? [...MARKET_CITY_NAMES] : [];
          draft.payments = [...previous.payments];
          draft.whatsappMode = previous.whatsapp ? 'same' : 'none';
          draft.preferredChannel = previous.preferredChannel;
          draft.hoursMode = previous.hours.mode;
          draft.hoursDays = previous.hours.days ? [...previous.hours.days] : [];
          draft.hoursFrom = previous.hours.from ?? null;
          draft.hoursTo = previous.hours.to ?? null;
        }
      }
      const step = action.step ?? (action.mode === 'continue' ? 1 : existing && action.mode === 'edit' ? 1 : 1);
      return forwardTo(
        withMarket(state, { editor: draft, editorStep: step, editorMode: action.mode, editorEditId: action.listingId ?? null, editorDirty: false }),
        'listingEditor',
      );
    }
    case 'market/editorField':
      return state.market.editor === null
        ? state
        : withMarket(state, { editor: { ...state.market.editor, ...action.patch }, editorDirty: true });
    case 'market/editorTierSave': {
      if (state.market.editor === null) return state;
      const tiers = [...state.market.editor.tiers];
      tiers[action.index] = { ...action.tier };
      tiers.sort((a, b) => a.from - b.from);
      return withMarket(state, { editor: { ...state.market.editor, tiers }, editorDirty: true });
    }
    case 'market/editorTierRemove': {
      if (state.market.editor === null) return state;
      const tiers = state.market.editor.tiers.filter((_, i) => i !== action.index);
      return withMarket(state, { editor: { ...state.market.editor, tiers }, editorDirty: true });
    }
    case 'market/editorOptionSave': {
      if (state.market.editor === null) return state;
      const options = state.market.editor.options.map((o) => ({ ...o }));
      if (action.index === null) options.push({ ...action.option });
      else options[action.index] = { ...action.option };
      return withMarket(state, { editor: { ...state.market.editor, options }, editorDirty: true });
    }
    case 'market/editorOptionRemove': {
      if (state.market.editor === null) return state;
      const options = state.market.editor.options.filter((_, i) => i !== action.index);
      return withMarket(state, { editor: { ...state.market.editor, options }, editorDirty: true });
    }
    case 'market/editorStep':
      return withMarket(state, { editorStep: action.step });
    case 'market/editorDraftSave': {
      if (state.market.editor === null) return backTo(state, 'myListings');
      const listings = upsertDraft(state, 'draft', 'منذ دقيقة');
      const next = withMarket(state, { listings });
      return backTo(next, 'myListings');
    }
    case 'market/editorDiscard':
      return backTo(withMarket(state, { editor: null }), 'market');
    case 'market/editorSubmit': {
      if (state.market.editor === null) return backTo(state, 'myListings');
      const editing = state.market.editorEditId != null ? state.market.listings.find((l) => l.id === state.market.editorEditId) : undefined;
      const trusted = state.market.vendor.verification === 'verified';
      // الجديد: الموثوق ينشر فوراً وغيره ينتظر المراجعة (3.3). وتعديل
      // المنشور لمورد غير موثوق يبقى المنشور حتى القبول (editPending).
      const status: MarketListing['status'] = editing
        ? editing.status === 'draft' || editing.status === 'needsEdits' || editing.status === 'rejected' || editing.status === 'inReview' || editing.status === 'hidden'
          ? trusted
            ? 'published'
            : 'inReview'
          : editing.status
        : trusted
          ? 'published'
          : 'inReview';
      const editPending = editing != null && editing.status === 'published' && !trusted;
      const listings = upsertDraft(state, status, trusted ? 'الآن' : 'منذ دقيقة', editPending);
      const next = withMarket(state, { listings });
      return backTo(next, 'myListings');
    }
    /* ── التواصل والبلاغ ── */
    case 'market/numberReveal':
      return state.market.revealedNumbers.includes(action.id)
        ? state
        : withMarket(state, { revealedNumbers: [...state.market.revealedNumbers, action.id] });
    case 'market/safetySeen':
      return withMarket(state, { safetySeen: true });
    case 'market/installShown':
      return withMarket(state, { installPromptShown: true });
    case 'market/report':
      return state.market.reported.includes(action.id) ? state : withMarket(state, { reported: [...state.market.reported, action.id] });
    case 'market/reached':
      // M-15 — إشارة جودة للإدارة؛ لا شيء يظهر علناً فلا حالة تبقى.
      return state;
    case 'market/reachedAsk': {
      // M-15: فتح السؤال — يُسجَّل فوراً (مرة لكل إعلان في اليوم).
      const asked = state.market.reachedAsked.includes(action.id) ? state.market.reachedAsked : [...state.market.reachedAsked, action.id];
      return withMarket(state, { reachedAsked: asked, reachedFor: action.id });
    }
    case 'market/contact': {
      const contactedToday = state.market.contactedToday.includes(action.id) ? state.market.contactedToday : [...state.market.contactedToday, action.id];
      // M-15: وقت الضغطة — شرط الثلاثين ثانية قبل السؤال.
      const contactedAt = { ...state.market.contactedAt, [action.id]: action.at ?? Date.now() };
      const listings = state.market.listings.map((l) => (l.id === action.id ? { ...l, contacts30d: l.contacts30d + 1 } : l));
      return withMarket(state, { contactedToday, contactedAt, listings });
    }
    default:
      return state;
  }
}

/** إدخال مسودة المحرر في الإعلانات (جديدة أو تعديل قائمة). */
function upsertDraft(state: SimState, status: MarketListing['status'], postedAt: string, editPending?: boolean): MarketListing[] {
  const draft = state.market.editor;
  const editId = state.market.editorEditId;
  if (draft === null) return state.market.listings;
  const id = editId ?? nextListingId(state.market.listings);
  const existing = editId != null ? state.market.listings.find((l) => l.id === editId) : undefined;
  const listing: MarketListing = { ...draftToListing(draft, id, existing?.supplierId ?? 'aseel', existing?.status === 'published' ? existing.status : status, postedAt) };
  if (existing) {
    // المنشور المعدل يحفظ إحصاءاته ومكانه، ومعه «تعديل قيد المراجعة».
    listing.status = existing.status === 'published' && editPending ? 'published' : status;
    listing.editPending = editPending || undefined;
    listing.views = existing.views;
    listing.contacts30d = existing.contacts30d;
    listing.saves = existing.saves;
    return state.market.listings.map((l) => (l.id === editId ? listing : l));
  }
  return [listing, ...state.market.listings];
}

/** رقم الإعلان التالي (0.4.1: أرقام متصاعدة). */
function nextListingId(listings: readonly MarketListing[]): string {
  const max = listings.reduce((m, l) => {
    const n = Number.parseInt(l.id, 10);
    return Number.isFinite(n) && n > m ? n : m;
  }, 0);
  return String(max + 1);
}
