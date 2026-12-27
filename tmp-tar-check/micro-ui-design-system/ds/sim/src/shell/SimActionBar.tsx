/**
 * shell/SimActionBar.tsx — شريط الفعل على مستوى الشاشة (P6.2): يلفّ ActionBar
 * المكتبة ويقيس ارتفاعه **الفعلي** (م2-ب نفسها التي حلّت شريط التبويبات):
 * ResizeObserver يكتب `--sim-actionbar-h` على الجذر ما دام الشريط مركّبًا،
 * فتَحجز نهاية جسم الشاشة مساحة الشريط + `scroll-end-padding` («آخر
 * المحتوى فوقه بها» — P6.2) في كل خط (100%/200% ولفّ التسميات) وكل دور،
 * ويُنظف عند التفكيك (الشاشات بلا شريط تعود إلى `scroll-end-padding` وحدها).
 *
 * أشرطة الأوراق لا تمرّ من هنا — SheetBody في المكتبة يحجز مساحتها داخل
 * الورقة نفسها (23.15). والشاشة ذات TabBar لا تحمل ActionBar أصلًا (P6.2).
 */
import { useEffect, useRef, type ReactNode } from 'react';

/** مضيف شريط الفعل الثابت: يقيس ارتفاعه الفعلي ويكتبه متغيرًا للجذر. */
export function SimActionBar({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    // أداء (0.3.14 — قاعدة شريط التبويبات نفسها): صفة على جذر الهيكل بدل
    // `:has(> .mds-action-bar)` في sim.css — WebKit يعيد مطابقة `:has()` على
    // الشجرة كلها عند كل تغيّر، والصفة كتابة واحدة عند التركيب وتنظيف عند
    // التفكيك بلا مسح.
    const host = el.closest('.sim-app');
    host?.setAttribute('data-sim-actionbar-live', '');
    // المضيف بلا ارتفاع (الشريط داخله ثابت fixed خارج التدفق) — القياس
    // على الشريط نفسه وإلا كتبنا 0px فبقي آخر المحتوى تحت الشريط حتى في
    // قاع التمرير (قيسناه على «الحركات»: آخر عنصر 764 تحت قمة شريط 703).
    // المراقبة تبقى على المضيف والشريط معاً فالالتفاف عند 200% يُلتقط.
    const barEl = () => (el.querySelector<HTMLElement>('.mds-action-bar') ?? el);
    const set = () =>
      document.documentElement.style.setProperty('--sim-actionbar-h', `${barEl().offsetHeight}px`);
    set();
    // jsdom (الجناح) بلا ResizeObserver — يكفي القياس الأول + حدث تغيّر
    // المنظر؛ المتصفح يراقب الشريط نفسه فالخط 200% ولفّ التسمية يُقاس.
    if (typeof ResizeObserver !== 'function') {
      window.addEventListener('resize', set);
      return () => {
        window.removeEventListener('resize', set);
        document.documentElement.style.removeProperty('--sim-actionbar-h');
        host?.removeAttribute('data-sim-actionbar-live');
      };
    }
    const ro = new ResizeObserver(set);
    ro.observe(el);
    for (const child of el.children) ro.observe(child);
    return () => {
      ro.disconnect();
      document.documentElement.style.removeProperty('--sim-actionbar-h');
      host?.removeAttribute('data-sim-actionbar-live');
    };
  }, []);
  return (
    <div ref={ref} className="sim-actionbar-host">
      {children}
    </div>
  );
}
