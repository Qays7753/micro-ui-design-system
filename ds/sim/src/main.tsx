// The simulation mounts the @micro/ds components from their source through
// the '@micro/ds' alias (like the lab) — the consumer owns only its layout.
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@micro/ds/styles.css';
import './tailwind-bridge.css';
import './sim.css';
import './motion/motion.css';
import { App } from './App';
import { liveState, userIsMidWork } from './state/store';
import { installReducedSim } from './motion/reducedSim';
// نصوص المكتبة المستبدَلة من المضيف (3ج.1) — مرة واحدة قبل أول رسم.
import './hostTexts';

// «تقليل الحركة» المحاكى يجب أن يعاد توجيهه قبل أول mount ليلتقطه المزوّد.
installReducedSim();

/*
 * PWA freshness (بلاغ المالك، جولة المستخدم 2026-11-28): the INSTALLED PWA
 * must never show a stale build. The workbox service worker is generated
 * with skipWaiting()+clientsClaim() (vite-plugin-pwa registerType:
 * 'autoUpdate'), so when a NEW service worker finishes installing it takes
 * control of this already-open page — and we reload ONCE so the owner lands
 * on the latest version the moment he opens the app, without closing or
 * deleting anything. Guard rails:
 *  - only reload when the page was ALREADY controlled (an update, not the
 *    very first install, which would reload pointlessly);
 *  - the flag survives only this page instance — after the reload the new
 *    worker is the controller, so no loop is possible.
 *
 * أمر المالك 28/12 (الجزء 2 — التطبيق المثبّت يجد النسخة الجديدة):
 * الفحص كان يجري عند فتح الصفحة من الصفر وحده، فمن يرجع إليه من
 * الخلفية يبقى على القديمة. الآن:
 *  - العودة إلى التطبيق (visibilitychange إلى ظاهر) تطلب
 *    registration.update() — مرة كل 10 دقائق على الأكثر (الطابع الزمني
 *    يعدّ طلباتنا وحدها؛ تسجيل التحميل الأول شأن المتصفح).
 *  - بلا إنترنت (أو أي فشل) الطلب يسكت: لا يعطل شيئاً ولا يرمي.
 *  - إعادة الفتح التلقائية لا تقطع المستخدم: إن كانت ورقة أو نموذج
 *    مفتوحاً (userIsMidWork من المرآة الحية) تنتظر إغلاقه ثم تعيد
 *    التحميل — الفحص كل ثانيتين حتى يفرغ.
 */
if ('serviceWorker' in navigator) {
  const hadController = navigator.serviceWorker.controller !== null;
  let reloaded = false;
  let reloadTimer: number | undefined;

  const reloadWhenClear = () => {
    if (!hadController || reloaded) return;
    if (!userIsMidWork(liveState.current)) {
      reloaded = true;
      window.location.reload();
      return;
    }
    // المستخدم في منتصف عمل — إعادة التحميل تنتظر إغلاقه.
    reloadTimer = window.setTimeout(reloadWhenClear, 2000);
  };

  navigator.serviceWorker.addEventListener('controllerchange', reloadWhenClear);
  window.addEventListener('pagehide', () => window.clearTimeout(reloadTimer));

  // العودة من الخلفية تفحص التحديث — مرة كل 10 دقائق على الأكثر.
  let lastUpdateCheck = 0;
  const UPDATE_CHECK_MIN_INTERVAL = 10 * 60 * 1000;
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible') return;
    const now = Date.now();
    if (now - lastUpdateCheck < UPDATE_CHECK_MIN_INTERVAL) return;
    lastUpdateCheck = now;
    navigator.serviceWorker
      .getRegistration()
      .then((registration) => registration?.update())
      .catch(() => {
        /* بلا إنترنت أو أي فشل: يسكت الطلب ولا يعطل شيئاً. */
      });
  });
}

createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
