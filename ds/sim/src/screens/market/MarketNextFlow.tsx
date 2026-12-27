/**
 * MarketNextFlow.tsx — حاوية جولة السوق 2.0: ملفات الشاشات الجديدة
 * (MarketNext*.tsx) خلف MARKET_NEXT_READY في featureFlags.ts، وتركيبها من
 * MarketScreen.tsx وحده (سطر الربط — المالك والمورد) وGuestMarket.tsx
 * (الزائر: أمر المطابقة 26/12 «الزائر يرى السوق الجديد نفسه»). التنقل
 * داخل الجولة سلسلة في المخفض (market.next — لا حالة محلية) كي يقرأها
 * ضغط تبويب «السوق» فيعيدها إلى الرئيسية من أي عمق (قرار 21 مع
 * الجولة): الرئيسية أصلها، و«كل الأقسام» والقسم والنتائج و«كل الفلاتر»
 * تدخل أماماً وترجع بسهم الرأس، وكل شاشة تعيد موضع تمريرها بمفتاحها
 * عبر useScrollRestore (ت9)، فالرجوع من القسم يعيد الرئيسية إلى موضعها
 * نفسه (شرط الرحلة: «الرجوع إلى الموضع نفسه»).
 */
import { useCallback } from 'react';
import { AskButton, BackIcon } from '@micro/ds';
import { useSim, useSimDispatch } from '../../state/store';
import { ContextBarShell } from '../parts';
import { useScrollRestore } from '../../motion/scrollRestore';
import { MarketNextHomeBody, MarketNextGuestHome } from './MarketNextHome';
import { MarketNextAllSections } from './MarketNextAllSections';
import { MarketNextSectionBody } from './MarketNextSection';
import type { MarketNextView } from '../../state/types';

export type { MarketNextView } from '../../state/types';

/** مفتاح قسم بيانات السوق (id في marketCategories). */
export type NextCategoryId = string;

/** رأس الشاشة الفرعية (S05/S15): رجوع + العنوان + اسأل مايكرو —
 *  نموذج 13-market نفسه؛ الرجوع سلسلة الجولة لا شريط المحاكاة،
 *  والزائر بلا «اسأل» (البند 127: شاشات الزائر الفرعية تُسقط
 *  الإشعارات و«اسأل» كليهما). */
export function MarketNextTopBar({ title, onBack }: { title: string; onBack: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const isGuest = state.role === 'guest';
  return (
    <header className="sim-next-topbar">
      <button type="button" className="sim-next-topbar__back" aria-label="رجوع" onClick={onBack}>
        <BackIcon size={22} />
      </button>
      <h1 className="sim-next-topbar__title">{title}</h1>
      {isGuest ? null : <AskButton onPress={() => dispatch({ type: 'ui/openSheet', id: 'ask' })} />}
    </header>
  );
}

/** الجولة كلها — تركبها MarketScreen.tsx (المالك والمورد) و
 *  GuestMarket.tsx (الزائر) خلف المفتاح وحده. */
export function MarketNextFlow({ variant = 'owner' }: { variant?: 'owner' | 'guest' }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const { views, forward } = state.market.next;
  const view = views[views.length - 1] ?? { name: 'home' as const };
  const onNavigate = useCallback(
    (v: MarketNextView) => {
      /* بذرة سياق القسم صارت في المخفض (market/nextNavigate) — لا
       * انتقال حقيقي ولا كتابة مزدوجة. */
      dispatch({ type: 'market/nextNavigate', view: v });
    },
    [dispatch],
  );
  const onBack = useCallback(() => {
    dispatch({ type: 'market/nextBack' });
  }, [dispatch]);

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
          enteredForward={forward}
        />
      );
    default:
      /* الرئيسية: المالك والمورد بشريط السوق الرئيسي (مربع البحث تحت
       * الشريط كما اليوم) ثم جسم 1.2؛ والزائر بهيكل الزائر نفسه
       * (GuestShell: h1 ومبدّل السوق/الدليل وخانة Google في شريطه)
       * وجسمه الجديد — الجولة واحدة والعقد واحد. */
      if (variant === 'guest') {
        return (
          <>
            {/* ت9: استعادة موضع رئيسية الزائر — المفتاح نفسه. */}
            <HomeRestore resetOnEnter={forward} />
            <MarketNextGuestHome onNavigate={onNavigate} />
          </>
        );
      }
      return (
        <>
          <ContextBarShell variant="main" />
          <div className="sim-screen__body" data-sim-screen-body="marketNext-home">
            {/* ت9: استعادة موضع الرئيسية القادمة — مسار النافذة كما
                بقية الشاشات؛ يُحفظ عند مغادرتها ويُعاد قبل أول رسم عند
                الرجوع إليها (شرط الرحلة)، والدخول إليها تبويب دائماً. */}
            <HomeRestore resetOnEnter={forward} />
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
