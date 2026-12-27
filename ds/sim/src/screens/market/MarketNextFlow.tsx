/**
 * MarketNextFlow.tsx — حاوية جولة السوق 2.0: ملفات الشاشات الجديدة
 * (MarketNext*.tsx) خلف MARKET_NEXT_READY في featureFlags.ts، وتركيبها من
 * MarketScreen.tsx وحده (سطر الربط). التنقل داخل الجولة سلسلة محلية:
 * الرئيسية أصلها، و«كل الأقسام» والقسم والنتائج و«كل الفلاتر» تدخل
 * أماماً وترجع بسهم الرأس — وكل شاشة تعيد موضع تمريرها بمفتاحها عبر
 * useScrollRestore (ت9)، فالرجوع من القسم يعيد الرئيسية إلى موضعها
 * نفسه (شرط الرحلة: «الرجوع إلى الموضع نفسه»).
 *
 * - دعمة guest (عيب المالك في SIM-PENDING — «الزائر ما زال يرى السوق
 *   القديم»): الجولة نفسها تركب للزائر من GuestMarket.tsx (خلف المفتاح)،
 *   فرئيسيتها في هيكل الزائر (h1 والمبدّل بقرار 40 — بلا شريط السياق)،
 *   وشاشاتها الفرعية برأسها كما كل الأدوار (البند 127: بلا «اسأل»
 *   للزائر في الشريط الفرعي).
 * - عدّاد nextHomePress (عيب المالك — «ضغط تبويب «السوق» لا يعيد إلى
 *   رئيسية السوق الجديدة»): سلسلة الجولة محلية فتبويب الشريط (خارجها)
 *   لا يصل إليها؛ الشريطان (المالك والمورد) يرسلان pressTab والعدّاد
 *   مفتاح تركيب الجولة في MarketScreen.tsx — تركيب جديد عند الضغطة
 *   يبدأ من الرئيسية (حالة مستمدة عند الاستعمال لا كتابة داخل أثر —
 *   قاعدة react-hooks/set-state-in-effect نفسها في QuickActions).
 */
import { useCallback, useState } from 'react';
import { AskButton, BackIcon, GuestShell, SegmentedControl } from '@micro/ds';
import type { SegmentOption } from '@micro/ds';
import { useSim, useSimDispatch } from '../../state/store';
import { ContextBarShell } from '../parts';
import { guestMarkRef } from '../../motion/logoRefs';
import { useScrollRestore } from '../../motion/scrollRestore';
import { MarketNextHomeBody } from './MarketNextHome';
import { MarketNextAllSections } from './MarketNextAllSections';
import { MarketNextSectionBody } from './MarketNextSection';
import { MK } from './marketParts';

/** مفتاح قسم بيانات السوق (id في marketCategories). */
export type NextCategoryId = string;

/** شاشات الجولة: الرئيسية أصل السلسلة دائماً. */
export type MarketNextView =
  | { name: 'home' }
  | { name: 'allSections' }
  | { name: 'section'; categoryId: NextCategoryId }
  | { name: 'results'; scope: 'latest' | 'search' }
  | { name: 'filters'; from: 'section' | 'results' };

/** أجزاء مبدّل الزائر (الاستثناء المكتوب: دليل السائقين القديم يبقى
 *  كما هو حتى جولته — نفس أجزاء GuestMarket.tsx). */
const GUEST_SEGMENTS: readonly SegmentOption[] = [
  { value: 'market', label: MK.market },
  { value: 'directory', label: MK.guestDirectory },
];

/** رأس الشاشة الفرعية (S05/S15): رجوع + العنوان + اسأل مايكرو —
 *  نموذج 13-market نفسه؛ الرجوع سلسلة الجولة المحلية لا شريط المحاكاة.
 *  البند 127 (قرار 35): الزائر بلا «اسأل» في شريطه الفرعي — أسقط له
 *  وحده كما شاشات السوق الفرعية القائمة. */
export function MarketNextTopBar({ title, onBack }: { title: string; onBack: () => void }) {
  const dispatch = useSimDispatch();
  const role = useSim().role;
  return (
    <header className="sim-next-topbar">
      <button type="button" className="sim-next-topbar__back" aria-label="رجوع" onClick={onBack}>
        <BackIcon size={22} />
      </button>
      <h1 className="sim-next-topbar__title">{title}</h1>
      {role !== 'guest' ? <AskButton onPress={() => dispatch({ type: 'ui/openSheet', id: 'ask' })} /> : null}
    </header>
  );
}

/** الجولة كلها — تركبها MarketScreen.tsx (الأدوار المسجلة) وGuestMarket.tsx
 *  (الزائر — دعمة guest) خلف المفتاح وحده. مفتاح تركيبها في
 *  MarketScreen.tsx عدّاد nextHomePress: ضغط تبويب «السوق» أثناء
 *  الجولة يعيد تركيبها فتبدأ من الرئيسية (والفلاتر صفّرها المخفّض
 *  قبل الوصول — قرار 21، وتمريرها من الأعلى كما التبويب النشط ر-17). */
export function MarketNextFlow({ guest = false }: { guest?: boolean }) {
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
      if (guest) {
        /* رئيسية الزائر (عيب المالك): هيكل الزائر نفسه — h1 باسم الجزء
         * (L7/Y3)، ومبدّل «السوق / دليل السائقين» (استثناء مكتوب يبقى)،
         * وبحث المحتوى أول الجسم (القرار 40 — في MarketNextHomeBody)،
         * ومرساة الشعار الساكن للبوابة (R6 §4). */
        return (
          <GuestShell
            className="sim-screen sim-screen--guest"
            data-sim-screen-body="market"
            /* MICRO-R6 §4: مرساة فتح الزائر — شعار الشريط الساكن. */
            markRef={guestMarkRef}
          >
            <h1 className="sim-entity-title sim-guest-h1">{MK.market}</h1>
            <div className="sim-guest-seg" data-market-switch-exception="دليل السائقين — خارج مواصفة السوق، يبقى حتى جولته">
              <SegmentedControl
                leading={GUEST_SEGMENTS}
                value="market"
                onChange={(v) => dispatch({ type: 'delivery/guestSegment', segment: v as 'market' | 'directory' })}
                label={MK.guestSegmentsLabel}
              />
            </div>
            <div className="sim-screen__body" data-sim-screen-body="marketNext-home">
              {/* ت9: استعادة موضع الرئيسية — مسار النافذة كما بقية
                  الشاشات؛ يُحفظ عند مغادرتها ويُعاد قبل أول رسم عند
                  الرجوع إليها (شرط الرحلة)، والدخول إليها تبويب دائماً. */}
              <HomeRestore resetOnEnter={stack.forward} />
              <MarketNextHomeBody onNavigate={onNavigate} />
            </div>
          </GuestShell>
        );
      }
      /* الرئيسية: شريط السوق الرئيسي نفسه (مربع البحث تحت الشريط كما
       * اليوم) ثم جسم 1.2. */
      return (
        <>
          <ContextBarShell variant="main" />
          <div className="sim-screen__body" data-sim-screen-body="marketNext-home">
            {/* ت9: استعادة موضع الرئيسية — مسار النافذة كما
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
