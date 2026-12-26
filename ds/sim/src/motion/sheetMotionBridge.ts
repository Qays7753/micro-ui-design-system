/**
 * motion/sheetMotionBridge.ts — جسر الأوراق (M4، الاثنان): الأجزاء التي
 * تعيش في التطبيق حتى يقرر المالك نقلها إلى Sheet نفسه في ds/src. كلها
 * على المستند لأن أوراق المكتبة تُركَّب عبر portal إلى body:
 *
 * 1. ح05 التركيز بعد الحركة: `animationend` لدخول اللوحة (mds-sheet-in أو
 *    النسخة المخفّضة mds-sheet-in-reduced — اسما المكتبة منذ نقل حركة
 *    الورقة إلى Sheet.css) → التركيز على عنوان الورقة —
 *    قبول ح05 ق2: بعد انتهاء الحركة لا قبلها.
 * 2. ح06 إشارة onClosed — **انتقلت إلى المكتبة** (bfb3b71a: خاصية
 *    onClosed على Sheet نفسها بضمان «لا ورقة يتيمة» داخليًا: settle على
 *    أي خاصية + مؤقت احتياطي داخل المكوّن): مستهلكو §3.4 يقرأون
 *    الخاصية على ورقتهم بدل إعادة اختراع مستمعي transitionend — فحُذف
 *    حدث `sim-sheet-closed` وما كان يسمعه (LandedWatcher وuseOpenedMark
 *    والمختبر) صار يقرأ إشارة المكتبة أو رمز الخروج الموثّق (سجل النقل
 *    في REPORT-MOTION).
 * 3. ح07 قاعدة الإفلات §3.5-3: تتبّع السحب على المستند (capture فلا يعيق
 *    المكوّن)، وعند الإفلات تُحسب المدة بقاعدة `releaseDuration` (4.55 ×
 *    المتبقي ÷ السرعة، محصورة 160–420، وتحت الأرضية الأساسية × النسبة
 *    بحد 160) وتوضع inline على اللوحة — فيسبقها على قاعدة الإغلاق
 *    (inline فوق class) فيكمل الإفلات بسرعة الإصبع بمنحنى micro لا exit،
 *    للإغلاق والرجوع معًا. الـinline يُنظَّف عند transitionend حتى لا
 *    يعلق على مسار إغلاق لاحق بلا سحب.
 *
 * الباقي هنا (ح05 وح07) بلا مقابل في المكتبة بعد — عند نقلها يُحذف هذا
 * الجسر كله من المحاكاة (سجل النقل).
 */

import { currentTranslateY } from './motionMath';
import { releaseDuration } from '@micro/ds'; // قاعدة الإفلات: مكتبية منذ الجزء 5ج
import { MOTION } from './tokens';

/** أسماء حركات الدخول التي تعدها motion.css (الملفقة والمخفّضة). */
const ENTRY_ANIMATIONS = new Set(['mds-sheet-in', 'mds-sheet-in-reduced']);

/** قراءة إزاحة السحب الحالية من inline transform (السحب يكتبه المكوّن). */
function inlineDragY(panel: HTMLElement): number {
  const t = panel.style.transform;
  const m = t.match(/translateY\((-?[\d.]+)px\)/);
  if (m) return Math.max(0, parseFloat(m[1]!));
  // في المحركات الحقيقية إن كُتب التحويل بغير الصيغة الحرفية أعلاه.
  return Math.max(0, currentTranslateY(panel));
}

export function installSheetMotionBridge(): () => void {
  const doc = document;

  /* (1) ح05 — التركيز على العنوان بعد انتهاء حركة الدخول، وإبطال
     الأنيميشن inline: بما أن قاعدة الدخول تعود كلما زالت
     .mds-sheet--dragging (أو --closing)، فلا بد من إبطاله فور انتهائه
     وإلا أعاد الدخول عند أول رفع إصبع فقفزت اللوحة بلا تحويل — ولا
     transitionend فتعلق الورقة مغلقة. */
  const onAnimationEnd = (e: AnimationEvent) => {
    const t = e.target;
    if (!(t instanceof HTMLElement) || !t.classList.contains('mds-sheet-panel')) return;
    if (!ENTRY_ANIMATIONS.has(e.animationName)) return;
    t.style.animation = 'none';
    const title = t.querySelector<HTMLElement>('.mds-sheet-title');
    if (!title) return;
    title.tabIndex = -1;
    title.focus({ preventScroll: true });
  };

  /* (ح07) — نظّف inline قاعدة الإفلات عند انتهاء أي تحويل (الرجوع
     والإغلاق معًا) حتى لا يعلق على إغلاق لاحق من زر الإغلاق بلا سحب —
     إشارة الإغلاق نفسها (onClosed) صارت من المكوّن (bfb3b71a) فلا حدث
     هنا أصلًا. */
  const onTransitionEnd = (e: TransitionEvent) => {
    const t = e.target;
    if (!(t instanceof HTMLElement) || !t.classList.contains('mds-sheet-panel')) return;
    if (e.propertyName !== 'transform') return;
    t.style.removeProperty('transition');
  };

  /* (3) ح07 — قاعدة الإفلات §3.5-3 أثناء سحب الورقة. */
  let tracking = false;
  let panel: HTMLElement | null = null;
  let sheetH = 0;
  let lastY = 0;
  let lastT = 0;
  let velocity = 0;

  const onPointerDown = (e: PointerEvent) => {
    const target = e.target;
    if (!(target instanceof Element)) return;
    const grab = target.closest('.mds-sheet-grab');
    if (!grab) return;
    const root = grab.closest('.mds-sheet');
    const p = root?.querySelector<HTMLElement>('.mds-sheet-panel') ?? null;
    if (!p) return;
    panel = p;
    tracking = true;
    velocity = 0;
    lastY = e.clientY;
    lastT = performance.now();
    sheetH = p.getBoundingClientRect().height;
    // لحظ الإصبع الورقة أثناء دخولها: الحركة تُلغى فورًا (3.5-1 لا شيء
    // يمنع اللمس) — والإبطال inline هنا يمنع كذلك «إعادة الدخول» عند
    // رفع الإصبع (زوال --dragging يعيد قاعدة الدخول إن لم يُبطَل).
    if (p.style.animationName !== 'none') p.style.animation = 'none';
  };

  const onPointerMove = (e: PointerEvent) => {
    if (!tracking) return;
    const now = performance.now();
    const dt = now - lastT;
    if (dt > 0) velocity = (e.clientY - lastY) / dt;
    lastY = e.clientY;
    lastT = now;
  };

  const applyRelease = () => {
    if (!tracking || !panel) return;
    tracking = false;
    const p = panel;
    const dragY = inlineDragY(p);
    const h = sheetH || p.getBoundingClientRect().height || 1;
    const dismissRatio = h * MOTION.gesture['sheet-dismiss-ratio'];
    const wantsClose =
      velocity > MOTION.gesture['sheet-dismiss-velocity'] || dragY >= dismissRatio;
    const dur = wantsClose
      ? releaseDuration({
          distanceLeft: Math.max(1, h - dragY),
          distanceFull: h,
          velocityPxMs: velocity,
          baseMs: MOTION.exit.lg,
        })
      : releaseDuration({
          distanceLeft: Math.max(1, dragY),
          distanceFull: h,
          velocityPxMs: velocity,
          baseMs: MOTION.duration.sm,
        });
    // inline يتقدم على قاعدة الإغلاق — المدة بقاعدة الإفلات والمنحنى micro
    // (ح07: الإغلاق بـmicro لا exit لأنه يكمل سرعة الإصبع).
    p.style.transition = `transform ${dur}ms var(--ds-motion-ease-micro)`;
    panel = null;
  };

  doc.addEventListener('animationend', onAnimationEnd, true);
  doc.addEventListener('transitionend', onTransitionEnd, true);
  doc.addEventListener('pointerdown', onPointerDown, true);
  doc.addEventListener('pointermove', onPointerMove, { capture: true, passive: true });
  doc.addEventListener('pointerup', applyRelease, true);
  doc.addEventListener('pointercancel', applyRelease, true);

  /* ح05 — إبطال الأنيميشن لحظة بداية الإغلاق مهما كان مُطلِقه (الستار،
     زر الإغلاق، Escape): إن أُغلق أثناء نافذة الدخول فإن الأنيميشن
     الجاري يطغى على inline transform حتى ينتهي فقفز اللوحة بلا تحويل
     — ولا transitionend فتعلق الورقة. المراقب ميكروتاسك فيسبق rAF
     الذي يكتب هدف التحويل. */
  const closingObserver = new MutationObserver((muts) => {
    for (const m of muts) {
      const t = m.target;
      if (!(t instanceof HTMLElement) || !t.classList.contains('mds-sheet--closing')) continue;
      const panel = t.querySelector<HTMLElement>('.mds-sheet-panel');
      if (panel && panel.style.animationName !== 'none') panel.style.animation = 'none';
    }
  });
  closingObserver.observe(doc.body, { attributes: true, subtree: true, attributeFilter: ['class'] });

  return () => {
    doc.removeEventListener('animationend', onAnimationEnd, true);
    doc.removeEventListener('transitionend', onTransitionEnd, true);
    doc.removeEventListener('pointerdown', onPointerDown, true);
    doc.removeEventListener('pointermove', onPointerMove, true);
    doc.removeEventListener('pointerup', applyRelease, true);
    doc.removeEventListener('pointercancel', applyRelease, true);
    closingObserver.disconnect();
  };
}
