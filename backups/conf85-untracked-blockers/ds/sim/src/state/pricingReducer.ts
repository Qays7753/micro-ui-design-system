/**
 * state/pricingReducer.ts — أدواتي-1 «التكلفة والسعر» (MICRO-TOOLS-1.0
 * §5.7): شريحة التسعير. المحفوظات على الجهاز (المحاكي وحده يخزن —
 * storage.ts يمررها)، والمسودة الجارية عابرة للجلسة وحدها (تُسقط عند
 * الحفظ على الجهاز). الحساب كله في tools/pricing.ts دوال نقية — هنا
 * تنظيم الحالة فقط.
 */
import type { SimAction, SimState } from './types';

type PricingAction = Extract<SimAction, { type: `pricing/${string}` }>;

function withPricing(state: SimState, patch: Partial<SimState['pricing']>): SimState {
  return { ...state, pricing: { ...state.pricing, ...patch } };
}

/** ترتيب «حساباتي المحفوظة»: الأحدث تعديلاً أولاً (5.7). */
function newestFirst(saved: SimState['pricing']['saved']): SimState['pricing']['saved'] {
  return [...saved].sort((a, b) => (a.savedAt < b.savedAt ? 1 : -1));
}

export function pricingReducer(state: SimState, action: PricingAction): SimState {
  switch (action.type) {
    case 'pricing/openTool':
      // فتح الأداة: حساب جديد فارغ — إلا أن مفتوحاً محفوظاً يُفتح
      // بمدخلاته (المسودة تُزرع هنا من المحفوظ فيبقى النقاء هنا).
      return withPricing(state, {
        draft: null,
        dirty: false,
        exitAsk: false,
      });
    case 'pricing/setDraft':
      // الشاشة تدفع المسودة كاملة بعد أي تعديل — والحفاظ على النقاء.
      return withPricing(state, { draft: action.draft, dirty: true, exitAsk: false, rollback: null });
    case 'pricing/exitAsk':
      return withPricing(state, { exitAsk: action.ask });
    case 'pricing/exitDiscard':
      // «تجاهل»: الخروج — المسودة تُفرغ والعودة للشاشة التي فُتحت منها
      // الأداة. فرقعة السلسلة كما في ui/back نفسه (لا تصفيرها): الأداة 1
      // تُفتح من «راجع فكرتك» (زر «افتح التكلفة والسعر» — §4.4) ومن
      // «حساباتي المحفوظة» ومن «أدواتي»، والرجوع الثاني بعدها يعمل.
      {
        const navStack = state.ui.navStack.slice(0, -1);
        const prevScreen = navStack.length ? navStack[navStack.length - 1]! : null;
        return {
          ...state,
          ui: { ...state.ui, screen: state.ui.prevScreen ?? 'today', navKind: 'back', prevScreen, navStack },
          pricing: { ...state.pricing, draft: null, dirty: false, exitAsk: false, openSavedId: null },
        };
      }
    case 'pricing/newAccount':
      // «ابدأ من جديد» في حساب محفوظ: حساب جديد فارغ والمحفوظ كما هو.
      return withPricing(state, { openSavedId: null, draft: null, dirty: false, exitAsk: false });
    case 'pricing/save': {
      // حفظ المفتوح إن وُجد، وإلا حساب جديد — «احفظ التعديلات» لا
      // تنشئ ثانياً (معيار 34).
      const openId = state.pricing.openSavedId;
      const saved = openId
        ? state.pricing.saved.map((a) => (a.id === openId ? action.account : a))
        : [...state.pricing.saved, action.account];
      return withPricing(state, {
        saved: newestFirst(saved),
        openSavedId: action.account.id,
        dirty: false,
        saveFailed: false,
        // لقطة ما قبل الحفظ تُستعمل مرة واحدة لو فشل الوصول للجهاز
        // (35): الحفظ يُسحب وتعود الحالة كما كانت — الزر كما كان
        // («احفظ الحساب» مفعّلاً) والمدخلات باقية.
        rollback: { saved: state.pricing.saved, openSavedId: state.pricing.openSavedId, draft: state.pricing.draft, dirty: state.pricing.dirty, exitAsk: state.pricing.exitAsk, saveFailed: false, deletedNotice: state.pricing.deletedNotice, rollback: null },
      });
    }
    case 'pricing/saveCopy': {
      // «احفظ نسخة» (5.7): حساب جديد بقيم الحساب الظاهرة، يُفتح هو —
      // والأصل لا يتغير (لا استبدال كpricing/save). والنسخة تُزرع
      // مسودةً كالمفتوح من المحفوظات: تعديلاتها التالية تحمل عنوانها
      // «نسخة من …» ولا تسقطه.
      return withPricing(state, {
        saved: newestFirst([...state.pricing.saved, action.account]),
        openSavedId: action.account.id,
        draft: action.account.input,
        dirty: false,
        saveFailed: false,
        rollback: null,
      });
    }
    case 'pricing/saveDone':
      // الحفظ وصل الجهاز — لقطة ما قبل الحفظ لم تعد صالحة (تُسقط كي لا
      // يسحبها فشل تخزين لاحق لا صلة له).
      return state.pricing.rollback == null ? state : withPricing(state, { rollback: null });
    case 'pricing/saveFailed': {
      // فشل الوصول للتخزين (35): يسحب آخر حفظ في الطريق ويعيد الحالة
      // كما كانت — الزر كما كان وكل المدخلات باقية — ويكشف العلم للتوست.
      // بلا لقطة (فشل تخزين آخر): العلم وحده إن لم يكن مرفوعاً (وإلا
      // الحالة نفسها فلا إعادة رسم ولا دوران).
      const back = state.pricing.rollback;
      if (!back) {
        return state.pricing.saveFailed ? state : withPricing(state, { saveFailed: true });
      }
      return withPricing(state, { ...back, saveFailed: true });
    }
    case 'pricing/openSaved': {
      const account = state.pricing.saved.find((a) => a.id === action.id) ?? null;
      if (!account) return state;
      return withPricing(state, { openSavedId: account.id, draft: account.input, dirty: false, exitAsk: false, rollback: null });
    }
    case 'pricing/delete': {
      const saved = state.pricing.saved.filter((a) => a.id !== action.id);
      return withPricing(state, {
        saved,
        openSavedId: state.pricing.openSavedId === action.id ? null : state.pricing.openSavedId,
        // «حُذف الحساب.» يرافق العودة إلى القائمة أو الأداة (5.7).
        deletedNotice: true,
      });
    }
    case 'pricing/deleteNoticeSeen':
      return state.pricing.deletedNotice ? withPricing(state, { deletedNotice: false }) : state;
    case 'pricing/saveFailedSeen':
      return state.pricing.saveFailed ? withPricing(state, { saveFailed: false }) : state;
    default:
      return state;
  }
}
