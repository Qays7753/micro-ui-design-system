/**
 * motion/useSwipeAction.ts — ح38 «السحب على صف الطلب» (§6.1 من مواصفة
 * مانج، جاءت مع القوائم M8/MC1).
 *
 * - **الالتقاط**: سحب أفقي يبدأ على الصف نحو البداية (اليمين في RTL)؛
 *   يُعد سحبًا حين تتجاوز الحركة `motion.swipe.slop` 8 و`|dx| ≥ 1.5 × |dy|`
 *   (`motion.swipe.axis-ratio`) — وإلا فالتمرير العمودي يأخذها. اللمس
 *   الذي يبدأ في أول `gesture.back-edge` 24 من اليمين يُتجاهل إن كان
 *   `useEdgeBack` مفعّلًا (حارس ح09).
 * - **المتابعة**: `translateX` = مسافة الإصبع 1:1 حتى `size.swipe-action`
 *   96؛ بعدها × `gesture.overdrag-factor` 0.25 وحدها بحد
 *   `gesture.overdrag-max` 24 — أقصى مسار 120.
 * - **الزر المكشوف**: opacity = المسافة ÷ 96.
 * - **الإفلات**: يُفتح (إلى 96) إن كانت المسافة ≥ 48 (open-ratio 0.5)
 *   أو السرعة ≥ 0.5px/ms (`motion.swipe.velocity`)؛ وإلا يُغلق إلى 0 —
 *   المدة بقاعدة الإفلات §3.5 (3) بـ`releaseDuration` وease.micro
 *   (الأداة نفسها التي سحبت الورقة في ح07).
 * - **صف واحد مفتوح**: فتح صف ثانٍ يغلق الأول (المفتوح محفوظ عند
 *   المستدعي بمعرّف الصف).
 * - **الضغط**: على الزر → `onAction` ثم يُغلق الصف؛ على الصف المفتوح →
 *   يُغلق فقط؛ على الصف المغلق → يمر للضغط العادي (onPress العادي).
 * - **المستويات**: السحب يتبع الإصبع في كل المستويات؛ مع تقليل الحركة
 *   الإكمال فوري بلا انتقال (§6.2-7) — و«بدون» يصفّر كل الانتقالات
 *   أصلاً عبر motion.css.
 *
 * منقول كما هو من المحاكاة (جرد النقل ح38 — TRANSFER-CLEANUP):
 * كانت `ds/sim/src/motion/useSwipeAction.ts` قبل الجزء 5ج.
 */

import { useCallback, useRef, useState } from 'react';
import { MOTION } from './tokens';

const SWIPE_MAX = 96;

/** ساعة السحب: performance.now — أحداث jsdom لا تحمل timeStamp قابلًا
 *  للتمرير فالساعة الموحدة هي الدليل (السرعة = مسافة ÷ زمن فعلي). */
const perfNow = (): number =>
  typeof performance !== 'undefined' && typeof performance.now === 'function'
    ? performance.now()
    : Date.now();
const OVERDRAG_TRAVEL = MOTION.gesture['overdrag-max']; // 24 فوق الحد
const FULL_TRAVEL = SWIPE_MAX + OVERDRAG_TRAVEL;

export interface SwipeActionOptions {
  /** يُطلق عند الضغط على الزر المكشوف — ثم يُغلق الصف (الورقة يفتحها المستدعي). */
  onAction: () => void;
  /** معرّف الصف المفتوح حاليًا (صف واحد في الصفحة — ح38 الممنوع). */
  openId: string | null;
  setOpenId: (id: string | null) => void;
  /** معرّف هذا الصف. */
  id: string;
  /** يتعطّل مع تعطيل الصف نفسه. */
  disabled?: boolean;
}

export interface SwipeBindings {
  translateX: number;
  actionOpacity: number;
  open: boolean;
  dragging: boolean;
  /** جولة الإتمام الجارية — المستدعي يكتب transition بهذه المدة. */
  settle: { to: number; dur: number } | null;
  onPointerDown: (e: React.PointerEvent<HTMLElement>) => void;
  onPointerMove: (e: React.PointerEvent<HTMLElement>) => void;
  onPointerUp: (e: React.PointerEvent<HTMLElement>) => void;
  onPointerCancel: (e: React.PointerEvent<HTMLElement>) => void;
  /** ضغطة الزر المكشوف — تُمرَّر للزر الخلفي. */
  actionPress: () => void;
  /** ضغطة الصف (تُدمج مع onPress العادي: الصف المفتوح يُغلق أولاً). */
  rowPress: (normalPress: () => void) => void;
}

/** قاعدة الإفلات §3.5 (3) — نفس أداة الورقة (motionMath). */
import { releaseDuration } from './motion-math';

export function useSwipeAction({ onAction, openId, setOpenId, id, disabled = false }: SwipeActionOptions): SwipeBindings {
  const [dx, setDx] = useState(0);
  const [dragging, setDragging] = useState(false);
  /** جولة الإتمام: الهدف والمدة بقاعدة الإفلات — المستدعي يكتب الانتقال. */
  const [settle, setSettle] = useState<{ to: number; dur: number } | null>(null);
  const start = useRef<{ x: number; y: number; t: number } | null>(null);
  const intent = useRef<'none' | 'horizontal' | 'vertical'>('none');
  const last = useRef<{ x: number; t: number } | null>(null);
  const velocity = useRef(0);
  const open = openId === id;

  // المسافة الفعلية للصف: المفتوح يجلس عند 96 ما لم يُسحب يدويًا.
  const effective = dragging ? dx : open ? SWIPE_MAX : 0;

  const beginSettle = useCallback((target: number) => {
    const dist = Math.abs(target - effective);
    const v = Math.max(velocity.current, MOTION.gesture['velocity-floor']);
    const dur = releaseDuration({
      distanceLeft: Math.max(dist, 1),
      distanceFull: FULL_TRAVEL,
      velocityPxMs: v,
      baseMs: MOTION.duration.sm,
    });
    setSettle({ to: target, dur });
    setDx(target);
    window.setTimeout(() => {
      setSettle(null);
      setOpenId(target >= SWIPE_MAX ? id : null);
    }, Math.max(dur, 60) + 20);
  }, [effective, setOpenId, id]);

  const onPointerDown = useCallback((e: React.PointerEvent<HTMLElement>) => {
    if (disabled) return;
    // حارس الحافة (ح09): أول gesture.back-edge من اليمين يُتجاهل —
    // السحب من الحافة رجوع شاشة، لا سحب صف. البيئات بلا قياس (jsdom
    // مستطيلاتها أصفار) تخرج من الحارس فلا يأسِر السحب المفحوص آليًا.
    const rect = e.currentTarget.getBoundingClientRect();
    const inRowHorizontally = rect.width > 0 && e.clientX <= rect.right && e.clientX >= rect.left;
    const fromRightEdge = rect.right - e.clientX;
    if (!open && inRowHorizontally && fromRightEdge <= MOTION.gesture['back-edge']) return;
    const t = perfNow();
    start.current = { x: e.clientX, y: e.clientY, t };
    intent.current = 'none';
    velocity.current = 0;
    last.current = { x: e.clientX, t };
  }, [disabled, open]);

  const onPointerMove = useCallback((e: React.PointerEvent<HTMLElement>) => {
    const s = start.current;
    if (!s || disabled) return;
    const dxRaw = e.clientX - s.x;
    const dyRaw = e.clientY - s.y;
    if (intent.current === 'none') {
      // الالتقاط: أفقي إن تجاوز slop و|dx| ≥ 1.5×|dy| — وإلا التمرير يأخذها.
      if (Math.abs(dxRaw) >= MOTION.swipe.slop || Math.abs(dyRaw) >= MOTION.swipe.slop) {
        intent.current = Math.abs(dxRaw) >= MOTION.swipe['axis-ratio'] * Math.abs(dyRaw) ? 'horizontal' : 'vertical';
        if (intent.current === 'horizontal') {
          setDragging(true);
          try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* البيئة بلا قبض */ }
        }
      }
      if (intent.current !== 'horizontal') return;
    }
    if (intent.current !== 'horizontal') return;
    // السرعة من آخر نقطة (لقاعدة الإفلات).
    if (last.current) {
      const dt = Math.max(perfNow() - last.current.t, 1);
      velocity.current = Math.abs(e.clientX - last.current.x) / dt;
    }
    last.current = { x: e.clientX, t: perfNow() };
    // متابعة 1:1 حتى 96 ثم ×overdrag-factor بحد overdrag-max.
    const base = Math.max(0, Math.min(dxRaw, SWIPE_MAX));
    const over = dxRaw > SWIPE_MAX ? Math.min((dxRaw - SWIPE_MAX) * MOTION.gesture['overdrag-factor'], OVERDRAG_TRAVEL) : 0;
    const neg = dxRaw < 0 ? Math.max(dxRaw * MOTION.gesture['overdrag-factor'], -OVERDRAG_TRAVEL) : 0;
    setDx(Math.max(0, Math.min(base + over + neg + (open ? SWIPE_MAX - dxRaw * 0 : 0), FULL_TRAVEL)));
    void dyRaw;
  }, [disabled, open]);

  const finish = useCallback(() => {
    const s = start.current;
    start.current = null;
    if (!s || intent.current !== 'horizontal') {
      setDragging(false);
      setDx(open ? SWIPE_MAX : 0);
      return;
    }
    setDragging(false);
    // قاعدة الإفلات: مسافة ≥ 48 (open-ratio) أو سرعة ≥ 0.5 → مفتوح.
    const shouldOpen = dx >= SWIPE_MAX * MOTION.swipe['open-ratio'] || velocity.current >= MOTION.swipe.velocity;
    beginSettle(shouldOpen ? SWIPE_MAX : 0);
  }, [dx, open, beginSettle]);

  const onPointerUp = useCallback(() => finish(), [finish]);
  const onPointerCancel = useCallback(() => {
    start.current = null;
    setDragging(false);
    setDx(open ? SWIPE_MAX : 0);
  }, [open]);

  const actionPress = useCallback(() => {
    setOpenId(null);
    onAction();
  }, [onAction, setOpenId]);

  const rowPress = useCallback(
    (normalPress: () => void) => {
      if (open) {
        // الضغط على الصف المفتوح يغلقه (لا يفتح ورقته).
        beginSettle(0);
        return;
      }
      normalPress();
    },
    [open, beginSettle],
  );

  return {
    translateX: effective,
    actionOpacity: Math.min(Math.max(effective / SWIPE_MAX, 0), 1),
    open,
    dragging,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onPointerCancel,
    actionPress,
    rowPress,
    settle,
  };
}

/** الستايل أثناء الإتمام: انتقال inline بقاعدة الإفلات بـmicro. */
export function swipeTransitionStyle(settle: { dur: number } | null): React.CSSProperties | undefined {
  if (!settle) return undefined;
  return { transition: `transform ${settle.dur}ms var(--ds-motion-ease-micro, ease)` };
}

void FULL_TRAVEL;
