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
      return withPricing(state, { draft: action.draft, dirty: true, exitAsk: false });
    case 'pricing/exitAsk':
      return withPricing(state, { exitAsk: action.ask });
    case 'pricing/exitDiscard':
      // «تجاهل»: الخروج — المسودة تُفرغ والعودة للشاشة التي فُتحت منها.
      return {
        ...state,
        ui: { ...state.ui, screen: state.ui.prevScreen ?? 'today', navKind: 'back', prevScreen: null, navStack: [] },
        pricing: { ...state.pricing, draft: null, dirty: false, exitAsk: false, openSavedId: null },
      };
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
      });
    }
    case 'pricing/openSaved': {
      const account = state.pricing.saved.find((a) => a.id === action.id) ?? null;
      if (!account) return state;
      return withPricing(state, { openSavedId: account.id, draft: account.input, dirty: false, exitAsk: false });
    }
    case 'pricing/delete': {
      const saved = state.pricing.saved.filter((a) => a.id !== action.id);
      return withPricing(state, {
        saved,
        openSavedId: state.pricing.openSavedId === action.id ? null : state.pricing.openSavedId,
      });
    }
    default:
      return state;
  }
}
