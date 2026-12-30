/**
 * StartShow.tsx — بداية المحاكي عرضاً للمشاهدة (جولة MICRO-R8، قرار
 * المالك 1 — ROUND-R8.md): المقدمة وكل شاشات رحلة الدخول وحالاتها
 * الجانبية شريحة بعد شريحة، بالسحب يميناً ويساراً (باتجاه RTL: السحب
 * يميناً إلى التالي ويساراً إلى السابق) ومعهما سهمان، ورقم الشاشة من
 * المجموع، و«تخطَّ إلى السيناريوهات».
 *
 * - لا دخول حقيقي: كل شريحة StartFlow بصورة `present` — لا انتقال تلقائي
 *   (J02 لا يمضي وحده)، ولا لوحة مفاتيح تُفتح وحدها (J06 بلا تركيز
 *   تلقائي)، ولا كتابة ولا حفظ، وأزرارها لا تترك الشريحة.
 * - حركة الشعار تعمل في الشاشة الأولى (StartFlow يُركَّب من أولها لكل
 *   شريحة بمفتاحها) وتُعاد عند الرجوع إليها.
 * - آخرها صفحة اختيار السيناريو (الشاشة الحقيقية كما هي اليوم — الدخول
 *   إلى السيناريو يعمل كما هو)، والرجوع منها يمشي الشاشات إلى المقدمة.
 * - رجوع الهاتف = الشاشة السابقة (motion/startShowBack.ts).
 * - الشريط (التنقل) منفصل عن رسم الشاشة فوقه ويحمل data-sim-bar: ليس من
 *   التصميم (نمط شريط المحاكاة SimBar).
 * - السحب لا يتعارض مع التمرير العمودي: يُحسب سحباً فقط إن كان الأفقي
 *   أقوى من الرأسي بنسبة المحور (motion.swipe.axis-ratio) وبعد المِنزلق
 *   (motion.swipe.slop)، والالتزام بمسافة أو سرعة رجوع الحافة نفسها، ولا
 *   يُمنع التمرير أبداً؛ وpointercancel (المتصفح أخذ التمرير) يلغيه.
 * خلف START_FLOW_READY (false على main) — لا مدخل إليها إلا بالمفتاح.
 */
import { useEffect, useRef, type ReactNode } from 'react';
import { ArrowBackIcon, ArrowPrevIcon, Button, IconButton, getToken } from '@micro/ds';
import { StartFlow } from './StartFlow';
import type { StartScreenId } from './startTexts';
import { useStartShowBack } from '../../motion/startShowBack';
import './StartShow.css';

/** شرائح العرض بالترتيب المنطقي — كل حالة في الكود مرة واحدة. */
export const SHOW_SLIDES: readonly StartScreenId[] = [
  'welcome', // J01 المقدمة
  'noAccount', // J03 «ليس عندي حساب Google؟» فوق الشاشة الأولى
  'waiting', // J02 ننتظر Google
  'cancelled', // J14 لم يكتمل الدخول
  'offline', // J15 لا إنترنت
  'createAccount', // J04 أنشئ حساب Google
  'return', // J10 أهلاً بعودتك
  'expired', // J11 انتهت الجلسة
  'sharedPhone', // J12 هاتف مشترك
  'signedOut', // J13 بعد الخروج
  'browser', // J16 المتصفح الداخلي (الزائر: تصفّح بلا حساب)
  'roles', // J05 الأدوار
  'projectName', // J06 اسم المشروع
  'firstOpen', // J07 أول شاشة صاحب مشروع
  'driverStart', // J08 السائق قبل أن يبدأ
  'driverWait', // J09 السائق ينتظر القبول
  'supplierStart', // المورد: حسابه في المحاكاة
];

/** موضع صفحة اختيار السيناريو — آخر شرائح العرض. */
export const SHOW_SELECTION = SHOW_SLIDES.length;
/** عدد شرائح العرض كلها (مع صفحة الاختيار). */
export const SHOW_COUNT = SHOW_SLIDES.length + 1;

/* رموز القرار من tokens.json — أسماء لا قيم خام. */
const SLOP = getToken('motion.swipe.slop');
const AXIS_RATIO = getToken('motion.swipe.axis-ratio');
const COMMIT_RATIO = getToken('motion.gesture.back-commit-ratio');
const COMMIT_VELOCITY = getToken('motion.gesture.back-commit-velocity');

interface SwipeStart {
  x: number;
  y: number;
  t: number;
}

export function StartShow({
  index,
  onIndex,
  selectionPage,
}: {
  /** الشريحة الحالية: 0 المقدمة … SHOW_SELECTION صفحة الاختيار. */
  index: number;
  onIndex: (next: number) => void;
  /** صفحة اختيار السيناريو (شاشة الأدوار وما يرافقها) — تُرسم كما هي
   *  في آخر شرائح العرض. */
  selectionPage: ReactNode;
}) {
  useStartShowBack(index, onIndex);
  const at = Math.max(0, Math.min(SHOW_SELECTION, index));
  const go = (next: number) => onIndex(Math.max(0, Math.min(SHOW_SELECTION, next)));

  /* السحب: يبدأ بأي لمسة على منطقة الشاشة، ويُحسب عند رفعها.
     المستمعون أصليون في مرحلة الالتقاط على المنطقة نفسها، لا خصائص
     React في مرحلة الفقاعة، ومن مصدرين يكمّل بعضهما بعضاً — قياس
     المتصفح بلمس حقيقي (reports/r8-startshow):
     - لمسة على طبقة حركة الشعار (MicroLogoFirst، الشريحة الأولى أثناء
       الحركة) تنهي الحركة في مستمع pointerdown أصلي عليها فيُزال هدفها
       من الشجرة، فما وصلت فقاعة React إلى المنطقة (فضاع onPointerDown
       وما سُجّل بدء السحب) وما ولّد المتصفح أحداث touch بعدها أبداً —
       بقي مصدر pointer وحده.
     - داخل حاوية تمرير (`.sim-start-scroll` في J04 وJ07) المتصفح يأخذ
       اللمسة تمريراً فيطلق pointercancel قبل أن تُرفع — فما كانت السحبة
       تُحسب بأحداث pointer وحدها؛ أحداث touch تستمر تصل خلال التمرير.
     فكل مصدر يسجّل بدءه، وأول انتهاء (pointerup أوtouchend) يحسب السحبة
     ويمسح البدءين معاً، فلا سحبة تُحسب مرتين. الالتقاط على المنطقة يسبق
     الهدف فلا يضيع؛ والمستمعون لا يمنعون سلوكاً افتراضياً ولا يوقفون
     انتشاراً، فالتمرير العمودي يعمل كما هو. */
  const areaRef = useRef<HTMLDivElement | null>(null);
  const pointer = useRef<SwipeStart | null>(null);
  const touch = useRef<SwipeStart | null>(null);
  const latest = useRef({ at, go });
  useEffect(() => {
    latest.current = { at, go };
  });
  useEffect(() => {
    const el = areaRef.current;
    if (!el) return;
    const commit = (start: SwipeStart, x: number, y: number) => {
      pointer.current = null;
      touch.current = null;
      const dx = x - start.x;
      const dy = y - start.y;
      /* بيئة بلا قياس (نقاط بلا إحداثيات) ليست سحباً. */
      if (!Number.isFinite(dx) || !Number.isFinite(dy)) return;
      if (Math.abs(dx) < SLOP) return;
      /* الأفقي أقوى من الرأسي، وإلا فهو تمرير عمودي. */
      if (Math.abs(dx) <= AXIS_RATIO * Math.abs(dy)) return;
      const width = el.clientWidth || 1;
      const velocity = Math.abs(dx) / Math.max(1, performance.now() - start.t);
      if (Math.abs(dx) < COMMIT_RATIO * width && velocity < COMMIT_VELOCITY) return;
      const { at: here, go: move } = latest.current;
      /* RTL: السحب يميناً (الأصبع إلى اليمين) يكشف الشريحة التالية على
         اليسار، والسحب يساراً يرجع إلى السابقة — اتجاه رجوع الحافة نفسه. */
      if (dx > 0) move(here + 1);
      else move(here - 1);
    };
    const pointerDown = (e: PointerEvent) => {
      pointer.current = { x: e.clientX, y: e.clientY, t: performance.now() };
    };
    const pointerUp = (e: PointerEvent) => {
      const start = pointer.current;
      pointer.current = null;
      if (start) commit(start, e.clientX, e.clientY);
    };
    /* المتصفح أخذ اللمسة تمريراً: بدء pointer يسقط، وبدء touch يبقى
       لأحداث touch التي تستمر تصل. */
    const pointerCancel = () => {
      pointer.current = null;
    };
    const touchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) {
        touch.current = null;
        return;
      }
      const t = e.touches[0];
      touch.current = { x: t.clientX, y: t.clientY, t: performance.now() };
    };
    const touchEnd = (e: TouchEvent) => {
      const start = touch.current;
      touch.current = null;
      if (!start || e.touches.length > 0) return;
      const t = e.changedTouches[0];
      if (t) commit(start, t.clientX, t.clientY);
    };
    const touchCancel = () => {
      touch.current = null;
    };
    el.addEventListener('pointerdown', pointerDown, { capture: true });
    el.addEventListener('pointerup', pointerUp, { capture: true });
    el.addEventListener('pointercancel', pointerCancel, { capture: true });
    el.addEventListener('touchstart', touchStart, { passive: true, capture: true });
    el.addEventListener('touchend', touchEnd, { passive: true, capture: true });
    el.addEventListener('touchcancel', touchCancel, { passive: true, capture: true });
    return () => {
      el.removeEventListener('pointerdown', pointerDown, { capture: true });
      el.removeEventListener('pointerup', pointerUp, { capture: true });
      el.removeEventListener('pointercancel', pointerCancel, { capture: true });
      el.removeEventListener('touchstart', touchStart, { capture: true });
      el.removeEventListener('touchend', touchEnd, { capture: true });
      el.removeEventListener('touchcancel', touchCancel, { capture: true });
    };
  }, []);

  const slide = at < SHOW_SELECTION ? SHOW_SLIDES[at] : null;

  return (
    <div className="sim-startshow" data-sim-show-index={at}>
      <nav className="sim-startshow-bar" data-sim-bar="" aria-label="التنقل بين شاشات العرض">
        {/* «السابق»: سهم الرجوع نفسه في كل المحاكاة (→ في RTL). */}
        <IconButton
          variant="secondary"
          label="الشاشة السابقة"
          disabled={at === 0}
          onPress={() => go(at - 1)}
        >
          <ArrowBackIcon />
        </IconButton>
        <span className="sim-startshow-count" aria-live="polite">
          {at + 1} / {SHOW_COUNT}
        </span>
        {/* «التالي»: في RTL التالي على اليسار — السهم الأيسر الوحيد في
            قائمة 23.23. */}
        <IconButton
          variant="secondary"
          label="الشاشة التالية"
          disabled={at === SHOW_SELECTION}
          onPress={() => go(at + 1)}
        >
          <ArrowPrevIcon />
        </IconButton>
        {at < SHOW_SELECTION ? (
          <Button variant="text" size="sm" onPress={() => go(SHOW_SELECTION)}>
            تخطَّ إلى السيناريوهات
          </Button>
        ) : null}
      </nav>
      <div ref={areaRef} className="sim-startshow-screen">
        {slide ? (
          /* مفتاح الشريحة يركّب StartFlow من جديد لكل شريحة: حركة الشعار
             تعمل في المقدمة وتُعاد عند الرجوع إليها، ولا حالة تنتقل. */
          <StartFlow key={slide} startScreen={slide} present />
        ) : (
          selectionPage
        )}
      </div>
    </div>
  );
}
