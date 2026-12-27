/**
 * MarketNextFlow.tsx — حاوية جولة السوق 2.0: ملفات الشاشات الجديدة
 * (MarketNext*.tsx) خلف MARKET_NEXT_READY في featureFlags.ts، وتركيبها من
 * MarketScreen.tsx وحده (سطر الربط). التنقل داخل الجولة سلسلة محلية:
 * الرئيسية أصلها، و«كل الأقسام» والقسم والنتائج و«كل الفلاتر» تدخل
 * أماماً وترجع بسهم الرأس — وكل شاشة تعيد موضع تمريرها بمفتاحها عبر
 * useScrollRestore (ت9)، فالرجوع من القسم يعيد الرئيسية إلى موضعها
 * نفسه (شرط الرحلة: «الرجوع إلى الموضع نفسه»). والسلسلة في المخزن
 * (state.market.nextFlow — عيب رصد المنسق 26/12: فتح تفاصيل الإعلان
 * شاشة ui حقيقية يفكك هذه الحاوية، فبقيت السلسلة المحلية فإنطفأت
 * معها — وصار الرجوع من التفاصيل إلى أول الرئيسية عند تمرير 0
 * بدل القسم الذي غادره المستخدم عند 200) — فتستعيد الحاوية سلسلتها
 * وموضع شاشتها عند العودة كما كانت.
 *
 * - دعمة guest (عيب المالك في SIM-PENDING — «الزائر ما زال يرى السوق
 *   القديم»): الجولة نفسها تركب للزائر من GuestMarket.tsx (خلف المفتاح)،
 *   فرئيسيتها في هيكل الزائر (h1 والمبدّل بقرار 40 — بلا شريط السياق)،
 *   وشاشاتها الفرعية برأسها كما كل الأدوار (البند 127: بلا «اسأل»
 *   للزائر في الشريط الفرعي).
 * - عدّاد nextHomePress (عيب المالك — «ضغط تبويب «السوق» لا يعيد إلى
 *   رئيسية السوق الجديدة»): سلسلة الجولة في المخزن فتبويب الشريط
 *   (خارجها) لا يصل إليها؛ الشريطان (المالك والمورد) يرسلان pressTab
 *   والمخفّض يصفّر السلسلة إلى الرئيسية ويزيد العدّاد — وهو مفتاح
 *   تركيب الحاوية في MarketScreen.tsx فتركب من جديد وتقرأ سلسلتها
 *   المصفّرة من الأعلى (حالة مستمدة عند الاستعمال لا كتابة داخل أثر —
 *   قاعدة react-hooks/set-state-in-effect نفسها في QuickActions).
 */
import { useCallback } from 'react';
import { ArrowBackIcon, AskButton, GuestShell, SegmentedControl } from '@micro/ds';
import type { SegmentOption } from '@micro/ds';
import { useSim, useSimDispatch } from '../../state/store';
import { ContextBarShell } from '../parts';
import { SearchNextGuest, SearchNextHost } from '../search/SearchNext';
import { SEARCH_NEXT_READY } from '../../state/featureFlags';
import { guestMarkRef } from '../../motion/logoRefs';
import { useScrollRestore } from '../../motion/scrollRestore';
import { useScreenPinned } from '../../motion/screenPresence';
import { MarketNextHomeBody } from './MarketNextHome';
import { MarketNextAllSections } from './MarketNextAllSections';
import { MarketNextSectionBody } from './MarketNextSection';
import type { NextFlowView } from '../../state/types';
import { MK } from './marketParts';

/** مفتاح قسم بيانات السوق (id في marketCategories). */
export type NextCategoryId = string;

/** شاشات الجولة — عقد types.ts نفسه (يصدّر للتوافق). */
export type MarketNextView = NextFlowView;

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
        {/* سهم رجوع النموذج الممتلئ (S12/S13: ArrowBackIcon) لا ‏›
            (رصد المنسق 27/12 — شرطة ContextBarShell عند الأول تبقى له). */}
        <ArrowBackIcon size={22} />
      </button>
      <h1 className="sim-next-topbar__title">{title}</h1>
      {role !== 'guest' ? <AskButton onPress={() => dispatch({ type: 'ui/openSheet', id: 'ask' })} /> : null}
    </header>
  );
}

/** الجولة كلها — تركبها MarketScreen.tsx (الأدوار المسجلة) وGuestMarket.tsx
 *  (الزائر — دعمة guest) خلف المفتاح وحده. */
export function MarketNextFlow({ guest = false }: { guest?: boolean }) {
  const dispatch = useSimDispatch();
  /* السلسلة + ح08: كل دخول أمامي وجهة جديدة تبدأ من الأعلى، وكل رجوع
   * يعيد موضع شاشته المحفوظ (ت9 — كما سلوك الشاشات في App.tsx). السلسلة
   * في المخزن (market/nextFlow) لا هنا: الحاوية تُفكك عند فتح تفاصيل
   * الإعلان (شاشة ui حقيقية) فبقاؤها هنا يفقدها — وتقرأ من المخزن عند
   * كل تركيب فتعود الجولة من التفاصيل إلى شاشتها نفسها بموضعها. */
  const stack = useSim().market.nextFlow;
  /* نسخة الطبقة الخارجة المثبّتة لا تلمس ذاكرة التمرير (ت9):
   * إعادة تركيبها في نافذة الخروج كانت تُصفّر موضع الشاشة الحية
   * فيُفقد الرجوع موضع المستخدم (عيب رصد المنسق). */
  const pinned = useScreenPinned();
  const view = stack.views[stack.views.length - 1];
  const onNavigate = useCallback(
    (v: MarketNextView) => {
      /* بذرة سياق القسم كما market/openCategory في الرئيسية القائمة:
       * دخول شاشة القسم يثبّت القسم ويصفّر فرعه — بلا انتقال حقيقي. */
      if (v.name === 'section') {
        dispatch({ type: 'market/setFilters', patch: { category: v.categoryId, sub: null } });
      }
      dispatch({ type: 'market/nextFlow', views: [...stack.views, v], forward: true });
    },
    [dispatch, stack.views],
  );
  const onBack = useCallback(() => {
    if (stack.views.length > 1) {
      dispatch({ type: 'market/nextFlow', views: stack.views.slice(0, -1), forward: false });
    }
  }, [dispatch, stack.views]);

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
        const guestHome = (
          <>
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
              {/* ت9: استعادة موضع الرئيسية — مسار النافذة كما
                  بقية الشاشات؛ يُحفظ عند مغادرتها ويُعاد قبل أول رسم عند
                  الرجوع إليها (شرط الرحلة)، والدخول إليها تبويب دائماً. */}
              <HomeRestore resetOnEnter={stack.forward} enabled={!pinned} />
              <MarketNextHomeBody onNavigate={onNavigate} />
            </div>
          </>
        );
        /* الجزء 2 (البحث الجديد — أمر المالك 27/12): بحث الزائر حقه تحت
         * الشريط يصعد 60 إلى مكانه (§8) خلف SEARCH_NEXT_READY وحده. */
        if (SEARCH_NEXT_READY) {
          return <SearchNextGuest screen="market">{guestHome}</SearchNextGuest>;
        }
        return (
          <GuestShell
            className="sim-screen sim-screen--guest"
            data-sim-screen-body="market"
            /* MICRO-R6 §4: مرساة فتح الزائر — شعار الشريط الساكن. */
            markRef={guestMarkRef}
          >
            {guestHome}
          </GuestShell>
        );
      }
      /* الرئيسية: شريط السوق الرئيسي نفسه (مربع البحث تحت الشريط كما
       * اليوم) ثم جسم 1.2 — والبحث الجديد خلف مفتاحه في المضيف (أمر
       * المالك 27/12 الجزء 2: لا تعدَّل ملفات MarketNextHome إلا
       * الربط، وهذا ملف الربط). */
      if (SEARCH_NEXT_READY) {
        return (
          <SearchNextHost screen="market">
            <div className="sim-screen__body" data-sim-screen-body="marketNext-home">
              <HomeRestore resetOnEnter={stack.forward} enabled={!pinned} />
              <MarketNextHomeBody onNavigate={onNavigate} />
            </div>
          </SearchNextHost>
        );
      }
      return (
        <>
          <ContextBarShell variant="main" />
          <div className="sim-screen__body" data-sim-screen-body="marketNext-home">
            {/* ت9: استعادة موضع الرئيسية القادمة — مسار النافذة كما
                بقية الشاشات؛ يُحفظ عند مغادرتها ويُعاد قبل أول رسم عند
                الرجوع إليها (شرط الرحلة)، والدخول إليها تبويب دائماً. */}
            <HomeRestore resetOnEnter={stack.forward} enabled={!pinned} />
            <MarketNextHomeBody onNavigate={onNavigate} />
          </div>
        </>
      );
  }
}

/** استعادة موضع الرئيسية (ت9) — مفتاح خاص بالجولة القادمة.
 * أمر المالك 28/12 (الجزء 2 — §6 «ثم إلى الصفحة وموضعها»): في بناء
 * البحث (SearchNextHost) حاوي تمرير الرئيسية صفحة PageSearch لا النافذة
 * — العنصر الصريح يوجه الاستعادة إليها، وبلا بحث يغيب فالنافذة كما هي. */
function HomeRestore({ resetOnEnter, enabled }: { resetOnEnter: boolean; enabled: boolean }) {
  useScrollRestore('marketNext:home', {
    element: () => document.querySelector<HTMLElement>('.mds-page-search-page'),
    resetOnEnter,
    enabled,
  });
  return null;
}
