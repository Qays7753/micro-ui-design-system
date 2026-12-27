/**
 * shell/SimTabBar.tsx — م6 (تشخيص الهاتف 0.3.13): شريط التبويبات **خارج
 * الشاشات المتحركة** (ح08 «الممنوع: انزلاق الأشرطة الثابتة — تبقى في
 * مكانها إن وُجدت في الشاشتين»). كان كل شاشة تحمل شريطها داخلها فحركه
 * ScreenPresence مع الشاشة كلها: شريطان لحظة تبديل القائمة↔التقويم،
 * والشريط ينزلق 655px عند الرجوع. الآن الشريط واحد ثابت على مستوى الهيكل
 * (position: fixed) لا يشارك في أي طبقة انتقال، ويظهر فقط حين الشاشة
 * الحالية من شاشات التبويبات (ح08: إن لم يوجد في الشاشتين فلا انزلاق —
 * يظهر ويختفي بلا حركة).
 *
 * م2-ب — الحجز بارتفاع الشريط **الفعلي** (لا قيمة ثابتة): ResizeObserver
 * يكتب `--sim-tabbar-h` على الجذر ما دام الشريط مركّبًا، فيتبع كل خط
 * (100%/200%) وكل دور، ويُنظف عند التفكيك.
 */
import { useEffect, useRef, type ComponentType, type ReactNode } from 'react';
import { useSim, useSimDispatch } from '../state/store';
import { OwnerTabBar, ReviewerTabBar } from '../screens/parts';
import { MARKET_BROWSE_SCREENS } from '../state/types';
import { MARKET_NEXT_READY } from '../state/featureFlags';
import type { Screen } from '../state/types';
import { TabBar, TabBarTab, HistoryIcon, ListingsIcon, NavDeliveryIcon, NavMarketIcon, NavOrdersIcon, ProfileIcon, SaveIcon } from '@micro/ds';
import type { IconSize } from '@micro/ds';
import { needsDriverUpdate } from '../delivery/parts';
import { scrollToTopOf } from '../motion/scrollRestore';

/** شاشات المالك ذات التبويبات (§5.1) — الحركات شاشة فرعية بلا شريط.
 *  بند 1: التقويم طريقة عرض داخل «الطلبات» — ليست شاشة. */
const OWNER_TABS: readonly Screen[] = ['today', 'finance', 'orders', 'delivery', 'market'];
/** شاشات المراجع ذات التبويبات. */
const REVIEWER_TABS: readonly Screen[] = ['review', 'reports', 'drivers', 'deliveryAdmin'];
/** شاشات السائق ذات التبويبات (المجموعة 4 — 9.0: أربعة تبويبات). */
const DRIVER_TABS: readonly Screen[] = ['driverOrders', 'myJobs', 'driverLog', 'driverMine'];
/* قرار 21 (سوق v1 — الجزء 5): شريط التبويبات يبقى في شاشات تصفح السوق
 * (M-01..M-04 وM-11) لكل من شريطه يفتح السوق — هذه القاعدة في السوق
 * تُقدّم على قرار 30. وS-01 (إعلاناتي) بلا شريط: شاشة فرعية برأسها
 * (تبويب «إعلاناتي» في شريط المورد مدخل إليها، يُضغط من شاشات التصفح)،
 * وقرار 50 (ثلاثة تبويبات للمورد) باقٍ في محتوى الشريط نفسه. */

/** شريط تبويبات السائق (9.0): الطلبات بشارة الطلبات الجديدة، وعملي
 *  بشارة ما يحتاج تحديثًا (مضى وقتها)، وسجلّي بنقطة إن وُجد تقييم جديد
 *  لم يره — كلها شارة K7 الأصلية في TabBarTab (القرار 49)، بلا صفيحة
 *  sim-tabbadge. */
function DriverTabBar() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const requests = state.bookings.filter(
    (b) => b.driverId === 'D-1042' && b.state === 'awaitingDriver',
  ).length;
  const needs = state.bookings.filter(
    (b) => b.driverId === 'D-1042' && ['confirmed', 'withDriver'].includes(b.state) && needsDriverUpdate(b),
  ).length;
  const items: Array<{
    key: Screen;
    label: string;
    icon: ComponentType<{ size?: IconSize; weight?: 'regular' | 'fill'; className?: string }>;
    badge?: number | boolean;
    badgeLabel?: string;
  }> = [
    {
      key: 'driverOrders',
      label: 'الطلبات',
      icon: NavOrdersIcon,
      badge: requests || undefined,
      badgeLabel: requests ? `الطلبات، ${requests} جديدة لم تُرد عليها` : undefined,
    },
    {
      key: 'myJobs',
      label: 'عملي',
      icon: NavDeliveryIcon,
      badge: needs || undefined,
      badgeLabel: needs ? `عملي، ${needs} تحتاج تحديثاً` : undefined,
    },
    {
      key: 'driverLog',
      label: 'سجلّي',
      icon: HistoryIcon,
      badge: state.ui.driverRatingsUnread || undefined,
      badgeLabel: state.ui.driverRatingsUnread ? 'سجلّي، تقييم جديد لم تره' : undefined,
    },
    { key: 'driverMine', label: 'ملفي', icon: ProfileIcon },
  ];
  const index = Math.max(0, items.findIndex((i) => i.key === state.ui.screen));
  return (
    <TabBar value={index} onChange={(i) => dispatch({ type: 'ui/navigate', screen: items[i]!.key })}>
      {items.map((item, i) => (
        <TabBarTab
          key={item.key}
          label={item.label}
          icon={item.icon}
          badge={item.badge}
          badgeLabel={item.badgeLabel}
          selected={i === index}
          onPress={() => {
            if (item.key === state.ui.screen) scrollToTopOf(item.key);
            else dispatch({ type: 'ui/navigate', screen: item.key });
          }}
        />
      ))}
    </TabBar>
  );
}

/** شريط تبويبات المورد (قرار 50): «السوق» و«إعلاناتي» و«المحفوظة» —
 *  العدد شارة على «إعلاناتي» (تُرى من أي شاشة)، وبلا أي شارة على
 *  الباقيين. */
function SupplierTabBar() {
  const state = useSim();
  const dispatch = useSimDispatch();
  // القرار 50 «العدد شارة على إعلاناتي»: مصدرها إعلانات السوق نفسها
  // (aseel — المصدر نفسه الذي تعدّه شاشة S-01: SupplierListings.tsx)،
  // لا إعلانات عروض ما قبل S-سوق (كانت 5 قديمة مقابل 12 حقيقية).
  const mine = state.market.listings.filter((l) => l.supplierId === 'aseel');
  const items: Array<{
    key: Screen;
    label: string;
    icon: ComponentType<{ size?: IconSize; weight?: 'regular' | 'fill'; className?: string }>;
    badge?: number;
    badgeLabel?: string;
  }> = [
    { key: 'market', label: 'السوق', icon: NavMarketIcon },
    {
      key: 'myListings',
      label: 'إعلاناتي',
      icon: ListingsIcon,
      badge: mine.length || undefined,
      badgeLabel: mine.length ? `إعلاناتي، ${mine.length} إعلاناً` : undefined,
    },
    { key: 'savedListings', label: 'المحفوظة', icon: SaveIcon },
  ];
  const index = Math.max(0, items.findIndex((i) => i.key === state.ui.screen));
  return (
    <TabBar
      value={index}
      /* قرار 21 (سوق v1): المعالجة كلها في onPress — onChange يُطلق من
       * المكتبة بعده مباشرة (23.18) فلا يعيد تنقلاً أعمى فوق سلوك
       * التبويب (pressTab من داخل السوق وforward لإعلاناتي). */
      onChange={() => undefined}
    >
      {items.map((item, i) => (
        <TabBarTab
          key={item.key}
          label={item.label}
          icon={item.icon}
          badge={item.badge}
          badgeLabel={item.badgeLabel}
          selected={i === index}
          onPress={() => {
            if (item.key === 'market') {
              /* قرار 21 (سوق v1 — سلوك TabBar): في M-01 إعادة التمرير
               * إلى الأعلى، ومن أي شاشة سوق أخرى العودة إلى M-01
               * بمسح الفلاتر، ومن تبويب آخر آخر شاشة سوق كما تُركت.
               * السوق 2.0 (عيبة المنسق 26/12): داخل جولة السوق
               * القادمة يبقى ui.screen=market فكان التبويب يمرّر
               * فقط — السلسلة في المخفض فيعيدةا التبويب إلى
               * رئيسية الجولة بالتصفير التام. وشرط ui.screen=market
               * لازم (كما OwnerTabBar في parts.tsx): من تبويب آخر مع
               * عمق جولة كان التصفير يعمل وحده ولا يفتح السوق أصلاً —
               * ومن تبويب آخر آخر شاشة سوق كما تُركت (pressTab). */
              if (MARKET_NEXT_READY && state.ui.screen === 'market') {
                if (state.market.next.views.length > 1) {
                  dispatch({ type: 'market/nextReset' });
                } else {
                  scrollToTopOf('market');
                }
              } else if (state.ui.screen === 'market') scrollToTopOf('market');
              else dispatch({ type: 'market/pressTab' });
            } else if (item.key === state.ui.screen) scrollToTopOf(item.key);
            else if (item.key === 'myListings') {
              /* قرار 21: S-01 شاشة فرعية بلا شريط — دخولها forward
               * فسهم «رجوع» حيّ في رأسها مهما كان طريق الوصول. */
              dispatch({ type: 'ui/navigate', screen: item.key, kind: 'forward' });
            } else dispatch({ type: 'ui/navigate', screen: item.key });
          }}
        />
      ))}
    </TabBar>
  );
}

/** مضيف الشريط الثابت: يقيس ارتفاعه الفعلي ويكتبه متغيرًا للجذر (م2-ب). */
function TabBarHost({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    // أداء (0.3.14): صفة على جذر الهيكل بدل `:has(> [data-sim-tabbar])` في
    // sim.css — WebKit يعيد مطابقة `:has()` على الشجرة كلها عند كل تغيّر،
    // والصفة كتابة واحدة عند التركيب وتنظيف عند التفكيك بلا مسح.
    const host = el.closest('.sim-app');
    host?.setAttribute('data-sim-tabbar-live', '');
    const set = () => document.documentElement.style.setProperty('--sim-tabbar-h', `${el.offsetHeight}px`);
    set();
    // jsdom (الجناح) بلا ResizeObserver — يكفي القياس الأول + حدث تغيّر
    // المنظر؛ المتصفح يراقب الشريط نفسه فالخط 200% ولفّ التسميات يُقاس.
    if (typeof ResizeObserver !== 'function') {
      window.addEventListener('resize', set);
      return () => {
        window.removeEventListener('resize', set);
        document.documentElement.style.removeProperty('--sim-tabbar-h');
        host?.removeAttribute('data-sim-tabbar-live');
      };
    }
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => {
      ro.disconnect();
      document.documentElement.style.removeProperty('--sim-tabbar-h');
      host?.removeAttribute('data-sim-tabbar-live');
    };
  }, []);
  return (
    <div ref={ref} className="sim-tabbar-host" data-sim-tabbar="">
      {children}
    </div>
  );
}

export function SimTabBar() {
  const { role, ui } = useSim();
  /* قرار 21 (سوق v1 — الجزء 5): البحث الموسّع (K1.3) صفحة فوق الشاشة
   * فلا شريط تحتها — يخفى في كل دور ما دام المربع مفتوحاً. */
  if (ui.searchOpen) return null;
  /* المالك يبقى بشريطه في شاشات تصفح السوق (قرار 21)، والسائق
   * والمراجع كالعادة. */
  if (role === 'owner' && (OWNER_TABS.includes(ui.screen) || MARKET_BROWSE_SCREENS.includes(ui.screen))) {
    return <TabBarHost key="owner"><OwnerTabBar /></TabBarHost>;
  }
  if (role === 'driver' && DRIVER_TABS.includes(ui.screen)) {
    return <TabBarHost key="driver"><DriverTabBar /></TabBarHost>;
  }
  if (role === 'reviewer' && REVIEWER_TABS.includes(ui.screen)) {
    return <TabBarHost key="reviewer"><ReviewerTabBar /></TabBarHost>;
  }
  /* المورد: شاشات تصفح السوق وحدها (قرار 21) — وS-01 (إعلاناتي)
   * والمحرر وM-09 بلا شريط (لا شريطين سفليين معاً أبداً). */
  if (role === 'supplier' && MARKET_BROWSE_SCREENS.includes(ui.screen)) {
    return <TabBarHost key="supplier"><SupplierTabBar /></TabBarHost>;
  }
  return null;
}
