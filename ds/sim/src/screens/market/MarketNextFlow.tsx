/**
 * MarketNextFlow.tsx — حاوية جولة السوق 2.0: ملفات الشاشات الجديدة
 * (MarketNext*.tsx) خلف MARKET_NEXT_READY في featureFlags.ts، وتركيبها من
 * MarketScreen.tsx وحده (سطر الربط). التنقل داخل الجولة سلسلة محلية:
 * الرئيسية أصلها، و«كل الأقسام» والقسم والنتائج و«كل الفلاتر» تدخل
 * أماماً وترجع بسهم الرأس — وكل شاشة تعيد موضع تمريرها بمفتاحها عبر
 * useScrollRestore (ت9)، فالرجوع من القسم يعيد الرئيسية إلى موضعها
 * نفسه (شرط الرحلة: «الرجوع إلى الموضع نفسه»).
 */
import { useCallback, useState } from 'react';
import { AskButton, BackIcon } from '@micro/ds';
import { useSimDispatch } from '../../state/store';
import { ContextBarShell } from '../parts';
import { useScrollRestore } from '../../motion/scrollRestore';
import { MarketNextHomeBody } from './MarketNextHome';
import { MarketNextAllSections } from './MarketNextAllSections';
import { MarketNextSectionBody } from './MarketNextSection';

/** مفتاح قسم بيانات السوق (id في marketCategories). */
export type NextCategoryId = string;

/** شاشات الجولة: الرئيسية أصل السلسلة دائماً. */
export type MarketNextView =
  | { name: 'home' }
  | { name: 'allSections' }
  | { name: 'section'; categoryId: NextCategoryId }
  | { name: 'results'; scope: 'latest' | 'search' }
  | { name: 'filters'; from: 'section' | 'results' };

/** رأس الشاشة الفرعية (S05/S15): رجوع + العنوان + اسأل مايكرو —
 *  نموذج 13-market نفسه؛ الرجوع سلسلة الجولة المحلية لا شريط المحاكاة. */
export function MarketNextTopBar({ title, onBack }: { title: string; onBack: () => void }) {
  const dispatch = useSimDispatch();
  return (
    <header className="sim-next-topbar">
      <button type="button" className="sim-next-topbar__back" aria-label="رجوع" onClick={onBack}>
        <BackIcon size={22} />
      </button>
      <h1 className="sim-next-topbar__title">{title}</h1>
      <AskButton onPress={() => dispatch({ type: 'ui/openSheet', id: 'ask' })} />
    </header>
  );
}

/** الجولة كلها — تركبها MarketScreen.tsx خلف المفتاح وحده. */
export function MarketNextFlow() {
  const dispatch = useSimDispatch();
  /* السلسلة + ح08: كل دخول أمامي وجهة جديدة تبدأ من الأعلى، وكل رجوع
   * يعيد موضع شاشته المحفوظ (ت9 — كما سلوك الشاشات في App.tsx). */
  const [stack, setStack] = useState<{ views: MarketNextView[]; forward: boolean }>({
    views: [{ name: 'home' }],
    forward: true,
  });
  const view = stack.views[stack.views.length - 1];
  const onNavigate = useCallback(
    (v: MarketNextView) => {
      /* بذرة سياق القسم كما market/openCategory في الرئيسية القائمة:
       * دخول شاشة القسم يثبّت القسم ويصفّر فرعه — بلا انتقال حقيقي. */
      if (v.name === 'section') {
        dispatch({ type: 'market/setFilters', patch: { category: v.categoryId, sub: null } });
      }
      setStack((s) => ({ views: [...s.views, v], forward: true }));
    },
    [dispatch],
  );
  const onBack = useCallback(() => {
    setStack((s) => (s.views.length > 1 ? { views: s.views.slice(0, -1), forward: false } : s));
  }, []);

  switch (view.name) {
    case 'allSections':
      return (
        <div className="sim-screen sim-screen--sub" data-sim-screen-body="marketNext-allSections">
          <MarketNextTopBar title="كل الأقسام" onBack={onBack} />
          <div className="sim-screen__body">
            <MarketNextAllSections onOpenSection={(id) => onNavigate({ name: 'section', categoryId: id })} />
          </div>
        </div>
      );
    case 'section':
    case 'results':
    case 'filters':
      return (
        <MarketNextSectionBody
          view={view}
          onBack={onBack}
          onNavigate={onNavigate}
          enteredForward={stack.forward}
        />
      );
    default:
      /* الرئيسية: شريط السوق الرئيسي نفسه (مربع البحث تحت الشريط كما
       * اليوم) ثم جسم 1.2. */
      return (
        <>
          <ContextBarShell variant="main" />
          <div className="sim-screen__body" data-sim-screen-body="marketNext-home">
            {/* ت9: استعادة موضع الرئيسية القادمة — مسار النافذة كما
                بقية الشاشات؛ يُحفظ عند مغادرتها ويُعاد قبل أول رسم عند
                الرجوع إليها (شرط الرحلة)، والدخول إليها تبويب دائماً. */}
            <HomeRestore resetOnEnter={stack.forward} />
            <MarketNextHomeBody onNavigate={onNavigate} />
          </div>
        </>
      );
  }
}

/** استعادة موضع الرئيسية (ت9) — مفتاح خاص بالجولة القادمة. */
function HomeRestore({ resetOnEnter }: { resetOnEnter: boolean }) {
  useScrollRestore('marketNext:home', { resetOnEnter });
  return null;
}
