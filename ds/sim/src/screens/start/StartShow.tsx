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
     React في مرحلة الفقاعة. قياس المتصفح (reports/r8-startshow): لمسة
     على طبقة حركة الشعار (MicroLogoFirst) تنهي الحركة في مستمع
     pointerdown أصلي عليها فيُزال هدف اللمسة من الشجرة قبل أن تصل فقاعة
     React إلى المنطقة — فضاع onPointerDown فما سُجّل بدء السحب، وما
     سحبت الشريحة الأولى أثناء الحركة أبداً. ومكوّنات المكتبة توقف
     انتشار pointer (ListingCard وOrderRow). الالتقاط على المنطقة يسبق
     الهدف فلا يضيع؛ ولا يُمنع سلوك افتراضي ولا يُوقف انتشار. */
  const areaRef = useRef<HTMLDivElement | null>(null);
  const swipe = useRef<SwipeStart | null>(null);
  const latest = useRef({ at, go });
  useEffect(() => {
    latest.current = { at, go };
  });
  useEffect(() => {
    const el = areaRef.current;
    if (!el) return;
    const down = (e: PointerEvent) => {
      swipe.current = { x: e.clientX, y: e.clientY, t: performance.now() };
    };
    const cancel = () => {
      swipe.current = null;
    };
    const up = (e: PointerEvent) => {
      const start = swipe.current;
      swipe.current = null;
      if (!start) return;
      const dx = e.clientX - start.x;
      const dy = e.clientY - start.y;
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
    el.addEventListener('pointerdown', down, { capture: true });
    el.addEventListener('pointerup', up, { capture: true });
    el.addEventListener('pointercancel', cancel, { capture: true });
    return () => {
      el.removeEventListener('pointerdown', down, { capture: true });
      el.removeEventListener('pointerup', up, { capture: true });
      el.removeEventListener('pointercancel', cancel, { capture: true });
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
