/**
 * motion/useEdgeBack.ts — ح09: الرجوع والسحب من الحافة (الملحق جدول أ).
 * الأداة كما ستكون في `ds/src/motion/use-edge-back.ts` — §2.3: «السحب
 * نفسه، ومتابعة الإصبع، وقرار الإتمام، كلها في المكتبة. التنقّل الفعلي
 * (`onBack`) في التطبيق».
 *
 * القيم الحرفية من الملحق:
 *  - البداية في أول 24px من الحافة اليمنى (`gesture.back-edge`)، باتجاه
 *    اليسار؛ والانخراط بعد تجاوز `swipe.slop` 8px حتى لا يبدأ اللمس
 *    العابر سحبًا.
 *  - الحالية تتبع الإصبع 1:1 نحو translateX(−dx)، والسابقة
 *    translateX(30% × (1 − التقدم)) وشفافيتها 0.6 → 1 (رموز screen).
 *  - الإتمام: المسافة ≥ 35% من العرض أو السرعة يسارًا ≥ 0.5px/ms.
 *    المدة بقاعدة الإفلات §3.5-3 (releaseDuration)، ثم onBack — لا قبلها.
 *  - الإلغاء: العودة بقاعدة الإفلات نفسها إلى 0 والسابقة إلى 30%.
 *  - pointercancel: إعادة فورية بلا حركة (الإصبع غاب).
 *  - تقليل الحركة: السحب يتبع الإصبع في كل المستويات (المستويات ح09).
 *
 * الشاشة السابقة: المحاكاة بلا مكدس مثبت — الطبقة تحتها تُركَّب لحظة
 * بداية السحب من ScreenRouter بمفتاح الشاشة السابقة (PinnedScreenContext)
 * فالتي تُكشف حقيقية لا شكل فارغ، وتُحذف عند انتهاء المسار. عند النقل
 * يمرر المضيف عنصر شاشته السابقة نفسه.
 */

import { useEffect, useRef, useState, type RefObject } from 'react';
import { releaseDuration } from '@micro/ds'; // قاعدة الإفلات: مكتبية منذ الجزء 5ج
import { MOTION } from './tokens';

export interface EdgeBackOptions {
  enabled: boolean;
  onBack: () => void;
  /** إبطاء المختبر ×scale لنافذة إتمام الإفلات. */
  labScale?: number;
  /** المدة الأساسية للرجوع الكامل (رموز screen.back افتراضيًا). */
  baseMs?: number;
}

export interface EdgeBackHandle {
  /** عنصر الشاشة الحالية — تُعقّد عليه مستمعات السحب. */
  currentRef: RefObject<HTMLDivElement | null>;
  /** عنصر الشاشة السابقة الكاشفة (يُمرَّر إن ظاهرة). */
  previousRef: RefObject<HTMLDivElement | null>;
  /** صحيح أثناء السحب أو حركة الإفلات (لتركيب الطبقة السابقة). */
  active: boolean;
}

const GESTURE = MOTION.gesture;

export function useEdgeBack({ enabled, onBack, labScale = 1, baseMs = MOTION.screen.back }: EdgeBackOptions): EdgeBackHandle {
  const currentRef = useRef<HTMLDivElement | null>(null);
  const previousRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(false);
  const onBackRef = useRef(onBack);
  useEffect(() => {
    onBackRef.current = onBack;
  }, [onBack]);

  useEffect(() => {
    if (!enabled) return undefined;
    const el = currentRef.current;
    if (!el) return undefined;

    let tracking = false;
    let engaged = false;
    let startX = 0;
    let lastX = 0;
    let lastT = 0;
    let vx = 0;
    let width = 0;
    let settling = false;
    let committed = false;

    const clearStyles = (previous: HTMLElement | null) => {
      el.style.transform = '';
      el.style.transition = '';
      if (previous) {
        previous.style.transform = '';
        previous.style.opacity = '';
        previous.style.transition = '';
      }
    };

    const previousEl = () => previousRef.current;

    const applyFollow = (dx: number) => {
      const progress = Math.min(1, Math.max(0, dx / width));
      el.style.transition = 'none';
      el.style.transform = `translateX(${-dx}px)`;
      const prev = previousEl();
      if (prev) {
        prev.style.transition = 'none';
        // السابقة: 30% × (1 − التقدم) نحو 0، والشفافية 0.6 → 1.
        prev.style.transform = `translateX(${width * MOTION.screen['underlay-shift'] * (1 - progress)}px)`;
        prev.style.opacity = String(
          MOTION.screen['underlay-opacity'] + (1 - MOTION.screen['underlay-opacity']) * progress,
        );
      }
    };

    const finish = (commit: boolean, velocity: number) => {
      const dx = Math.abs(parseFloat(el.style.transform.replace(/[^-\d.]/g, '')) || 0);
      const prev = previousEl();
      if (commit) {
        // الإتمام: بقاعدة الإفلات إلى −100% ثم onBack بعد الحركة.
        const dur = releaseDuration({
          distanceLeft: Math.max(1, width - dx),
          distanceFull: width,
          velocityPxMs: velocity,
          baseMs,
        }) * labScale;
        el.style.transition = `transform ${Math.round(dur)}ms var(--ds-motion-ease-micro)`;
        el.style.transform = 'translateX(-100%)';
        if (prev) {
          prev.style.transition = `transform ${Math.round(dur)}ms var(--ds-motion-ease-micro), opacity ${Math.round(dur)}ms var(--ds-motion-ease-micro)`;
          prev.style.transform = 'translateX(0)';
          prev.style.opacity = '1';
        }
        committed = true;
        const done = (e: Event) => {
          const t = e.target as HTMLElement;
          if (t !== el || (e as TransitionEvent).propertyName !== 'transform') return;
          el.removeEventListener('transitionend', done);
          clearStyles(prev);
          setActive(false);
          settling = false;
          onBackRef.current();
        };
        el.addEventListener('transitionend', done);
        settling = true;
      } else {
        // الرجوع بقاعدة الإفلات إلى 0 والسابقة إلى 30%، ثم تنظيف.
        const dur = releaseDuration({
          distanceLeft: Math.max(1, dx),
          distanceFull: width,
          velocityPxMs: velocity,
          baseMs,
        }) * labScale;
        el.style.transition = `transform ${Math.round(dur)}ms var(--ds-motion-ease-micro)`;
        el.style.transform = 'translateX(0)';
        if (prev) {
          prev.style.transition = `transform ${Math.round(dur)}ms var(--ds-motion-ease-micro), opacity ${Math.round(dur)}ms var(--ds-motion-ease-micro)`;
          prev.style.transform = `translateX(${MOTION.screen['underlay-shift'] * 100}%)`;
          prev.style.opacity = String(MOTION.screen['underlay-opacity']);
        }
        settling = true;
        const done = (e: Event) => {
          const t = e.target as HTMLElement;
          if (t !== el || (e as TransitionEvent).propertyName !== 'transform') return;
          el.removeEventListener('transitionend', done);
          clearStyles(prev);
          setActive(false);
          settling = false;
        };
        el.addEventListener('transitionend', done);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (settling || committed) return;
      const rect = el.getBoundingClientRect();
      width = rect.width;
      // البداية في أول 24px من الحافة اليمنى فقط (الممنوع: لا سحب بلا حافة).
      if (e.clientX < rect.right - GESTURE['back-edge']) return;
      tracking = true;
      engaged = false;
      committed = false;
      startX = e.clientX;
      lastX = e.clientX;
      lastT = performance.now();
      vx = 0;
      // القبض على المؤشر: يتابع البتر المسار كلّه حتى لو خرج الإصبع من
      // العنصر — الطبقة الحالية تنزاح فالنقطة تقع فوق الطبقة السابقة،
      // وWebKit يصيبها بpointerup إن لا قبض (المكتبة نفسها تقبض في Sheet).
      (el as HTMLElement).setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!tracking || settling) return;
      const now = performance.now();
      const dt = now - lastT;
      if (dt > 0) vx = (e.clientX - lastX) / dt;
      lastX = e.clientX;
      lastT = now;
      const dx = Math.max(0, startX - e.clientX); // اليسار موجب
      if (!engaged) {
        if (dx < MOTION.swipe.slop) return;
        engaged = true;
        setActive(true);
        // الطبقة السابقة تُركَّب أول إطار — ننتظر مرجعها ثم نطبق المواضع.
        requestAnimationFrame(() => applyFollow(dx));
        return;
      }
      applyFollow(dx);
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!tracking || settling) return;
      tracking = false;
      const dx = Math.max(0, startX - e.clientX);
      if (!engaged) return; // لمسة عابرة قرب الحافة — بلا سحب
      const commit =
        dx >= width * GESTURE['back-commit-ratio'] ||
        (vx < 0 && Math.abs(vx) >= GESTURE['back-commit-velocity']);
      finish(commit, vx);
    };

    const onPointerCancel = () => {
      if (!tracking) return;
      tracking = false;
      const prev = previousEl();
      if (engaged && !settling) {
        // الإصبع غاب (النظام أخذ الإيماءة): إعادة فورية بلا حركة.
        clearStyles(prev);
        setActive(false);
        engaged = false;
      }
    };

    el.addEventListener('pointerdown', onPointerDown);
    el.addEventListener('pointermove', onPointerMove);
    el.addEventListener('pointerup', onPointerUp);
    el.addEventListener('pointercancel', onPointerCancel);
    return () => {
      el.removeEventListener('pointerdown', onPointerDown);
      el.removeEventListener('pointermove', onPointerMove);
      el.removeEventListener('pointerup', onPointerUp);
      el.removeEventListener('pointercancel', onPointerCancel);
    };
  }, [enabled, baseMs, labScale]);

  return { currentRef, previousRef, active };
}
