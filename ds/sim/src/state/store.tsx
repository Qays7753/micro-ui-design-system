/**
 * The store provider — ONE store for the whole app (SA3): useReducer over the
 * pure reducer, hydrated from the device on mount, saved on every change
 * (owner decision 2). The screens dispatch through useSimDispatch and read
 * through useSim/useSimSelector.
 */
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type Dispatch,
  type ReactNode,
} from 'react';
import { initialState } from './initial';
import { reducer } from './reducer';
import { loadState, saveState } from './storage';
import type { SimAction, SimState } from './types';

/**
 * البند 68 (DIAGNOSIS-PHONE): التركيز التسلسلي للمتصفح عند العودة
 * بالرجوع يسحب موضع التمرير من الموضع المستعاد. آلية العطل: الزر
 * المضغوط (زر الرجوع أو بطاقة الدخول الأمامي) يُزال من DOM أثناء
 * الالتزام وهو مفعّل، فيبحث المتصفح عن «أقرب قابل للتركيز» من نقطة
 * البدء التسلسلية ويركّزه ويسحب التمرير إليه (scrollY النهائي 75 لا
 * 900، والمكدس بلا أي إطار تطبيق — تركيز أصلي من المتصفح). العلاج:
 * تفريغ التركيز **قبل** الالتزام — إن لم يكن عنصر مفعّل أصلًا لحظة
 * الإزالة فلا فقد تركيز فلا بحث تسلسلي فلا سحب.
 *
 * يشمل الرجوع (ui/back) والدخول الأمامي (ui/navigate بkind=forward):
 * كلاهما يفكك الشاشة الحاملة للزر المضغوط. التبويب (kind=tab) مستثنى
 * عمدًا: زر التبويب يبقى حيًا فيستقر فيه التركيز بلا سحب (شاهد البند
 * 68 نفسه)، ولوحة الحساب والأوراق ليست انتقال شاشة فتدبيرها التركيزي
 * الخاص (ت20 — K1.3) لا يُمس.
 */
const FOCUS_STEALING_NAV: ReadonlySet<string> = new Set(['ui/back', 'role/change']);

function blurActiveElementBeforeScreenChange(action: SimAction): void {
  const steals = FOCUS_STEALING_NAV.has(action.type)
    || (action.type === 'ui/navigate' && (action.kind ?? 'tab') === 'forward');
  if (!steals) return;
  const el = document.activeElement;
  if (el instanceof HTMLElement && el !== document.body) el.blur();
}


interface SimContextValue {
  state: SimState;
  dispatch: Dispatch<SimAction>;
}

const SimContext = createContext<SimContextValue | null>(null);

/**
 * مرآة الحالة الحية للاستعمال من خارج React (main.tsx — أمر المالك 28/12
 * الجزء 2): إعادة التحميل التلقائية بعد تحديث الـservice worker لا تقطع
 * المستخدم — تنتظر حتى يغلق ما بيده، والمرآة هي كيف يقرأ main الحالة
 * الحية بلا اشتراك React. تُحدَّث في كل رسم (تعيين مرجع متكرر بلا أثر).
 */
export const liveState: { current: SimState | null } = { current: null };

/**
 * هل المستخدم في منتصف عمل تخسره إعادة التحميل؟ (أمر المالك 28/12
 * الجزء 2: «إن كانت ورقة أو نموذج مفتوحاً، فلتنتظر إغلاقه»)
 * - ورقة مفتوحة: كل نماذج المال (بيع وتحصيل ومصروف وتحويل وتعديل حركة)
 *   أوراق، واسأل وورقة الكائن والقصة المفتوحة كذلك.
 * - مسودة تسعير غير محفوظة (pricing.dirty).
 * - شاشة نموذج بحالة محلية تضيع بالتحميل: الحجز بخطواته، ومحرر الإعلان
 *   بثلاث خطواته، والمشروع السريع، وتقديم السائق، وقصّتا الصورة.
 */
const MID_WORK_SCREENS: ReadonlySet<string> = new Set([
  'bookingForm',
  'listingEditor',
  'quickProject',
  'driverApply',
  'cropProject',
  'cropPerson',
]);

export function userIsMidWork(state: SimState | null): boolean {
  if (state == null) return false;
  if (state.ui.sheet !== null || state.ui.openListing !== null) return true;
  if (state.pricing.dirty) return true;
  return MID_WORK_SCREENS.has(state.ui.screen);
}

export function SimProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, () => loadState() ?? initialState());

  // Persist every change the experimenter records (the store's own state only;
  // transient navigation lives outside it).
  // أدواتي-1 (35): فشل الوصول للجهاز لا يُكسر به الأثر — يُخبر شريحة
  // التسعير فتسحب الحفظ وتُظهر توست «لم يُحفظ الحساب. حاول مرة أخرى.»
  // والمدخلات باقية. والنجاح يسقط لقطة ما قبل الحفظ فلا يسحبها فشلٌ لاحق.
  useEffect(() => {
    // المرآة الحية للاستعمال من خارج React (main.tsx — تعليق المرآة أعلاه).
    liveState.current = state;
    try {
      saveState(state);
      if (state.pricing.rollback != null) dispatch({ type: 'pricing/saveDone' });
    } catch {
      if (!state.pricing.saveFailed) dispatch({ type: 'pricing/saveFailed' });
    }
  }, [state]);

  // البند 68: تغليف الإرسال — تفريغ التركيز قبل انتقال الشاشة الذي يفكك
  // حامل الزر المضغوط (الشرح أعلاه). التفريغ لا يمس ت20: القوائم
  // والأوراق تدبر تركيزها بنفسها وليست انتقال شاشة.
  const guardedDispatch = useMemo<Dispatch<SimAction>>(
    () => (action) => {
      blurActiveElementBeforeScreenChange(action);
      dispatch(action);
    },
    [dispatch],
  );

  const value = useMemo(() => ({ state, dispatch: guardedDispatch }), [state, guardedDispatch]);
  return <SimContext.Provider value={value}>{children}</SimContext.Provider>;
}

export function useSim(): SimState {
  const ctx = useContext(SimContext);
  if (!ctx) throw new Error('useSim: no SimProvider above');
  return ctx.state;
}

export function useSimDispatch(): Dispatch<SimAction> {
  const ctx = useContext(SimContext);
  if (!ctx) throw new Error('useSimDispatch: no SimProvider above');
  return ctx.dispatch;
}
