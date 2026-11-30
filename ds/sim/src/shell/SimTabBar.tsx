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
import { useEffect, useRef, type ReactNode } from 'react';
import { useSim } from '../state/store';
import { OwnerTabBar, ReviewerTabBar } from '../screens/parts';
import type { Screen } from '../state/types';

/** شاشات المالك ذات التبويبات (§5.1) — الحركات شاشة فرعية بلا شريط.
 *  بند 1: التقويم طريقة عرض داخل «الطلبات» — ليست شاشة. */
const OWNER_TABS: readonly Screen[] = ['today', 'finance', 'orders', 'delivery', 'market'];
/** شاشات المراجع ذات التبويبات. */
const REVIEWER_TABS: readonly Screen[] = ['review', 'reports', 'drivers'];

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
  if (role === 'owner' && OWNER_TABS.includes(ui.screen)) {
    return <TabBarHost key="owner"><OwnerTabBar /></TabBarHost>;
  }
  if (role === 'reviewer' && REVIEWER_TABS.includes(ui.screen)) {
    return <TabBarHost key="reviewer"><ReviewerTabBar /></TabBarHost>;
  }
  return null;
}
