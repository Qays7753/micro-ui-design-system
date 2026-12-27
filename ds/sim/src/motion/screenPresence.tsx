/**
 * motion/screenPresence.tsx — جزء التطبيق من ح08 (شاشة فرعية) وح10
 * (تبديل التبويب) وح09 (الرجوع): يغلّف مبدّل الشاشات في المحاكاة، ويبقي
 * الشاشة الخارجة مركّبةً أثناء حركة خروجها ثم يحذفها، ويضع صفة البيانات
 * `data-ds-screen` على الطبقتين — الجديدة `enter-*` والخارجة `exit-*`
 * (§2.3). قواعد CSS نفسها في motion.css (تبقى للنقل)، وهذا الغلاف جزء
 * تطبيق يبقى مثالًا لمبرمج Micro في ds/USAGE.md عند النقل.
 *
 * القاعدة 3.5-1: الشاشة الخارجة pointer-events:none — لا تعترض اللمس.
 * الالتقاط بالنمط الموثق «adjusting state on prop change» — تعديل حالة
 * وقت الرسم بلا مراجع، فيصير الرسم التالي يحمل الطبقتين معًا.
 *
 * البند 120 (نمط #34 — درع المكتبة): كروميوم يولّد بعد كل لمسة نقرة
 * مصنّفة، ولمسة زر «رجوع» على الشاشة الخارجة تصل نقرتها إلى بلاطة في
 * الشاشة الداخلة فتفتحها. درع المكتبة useGhostClickShield على مضيف
 * الطبقات يبتلع كل نقرة بلا زوج هبوطها داخل المضيف (نمط شواهد Sheet).
 *
 * «الخيال» (مراجعة هاتف المالك على 0.17.5 — الإصلاح في هذا الأصل وحده):
 * عند تعمّقين متتاليين من نوع واحد (دليل→ملف سائق→نموذج الحجز، أو
 * تبويب→تبويب) كانت حركة الدخول لا تبدأ إطلاقاً: طبقة الدخول عنصر DOM
 * واحد يعيش عبر التنقلات، وقيمة `data-ds-screen` لا تتغير بين انتقالين
 * متتاليين من النوع نفسه (enter-forward→enter-forward)، والمتصفح لا
 * يعيد تشغيل حركة CSS إلا إذا تغيّر animation-name — فتُرسم الشاشة
 * الجديدة فوراً في مكانها النهائي تحت نسخة الشاشة القديمة (طبقة
 * الخروج) التي تنزلق وتخفت فوقها، فيرى المالك شبح الصفحة السابقة لحظة
 * ثم الصفحة الجديدة. الإصلاح: مفتاح React يتغير مع كل تنقل فيُعاد
 * تركيب الطبقتين (الداخلة والخارجة) عنصرين جديدين — فتبدأ حركتاهما معاً
 * من أول انتقال مهما تكرر النوع، كما قرر ملحقا الحركة 1.0/1.1: الجديدة
 * تدخل والقديمة تخرج بالمدد المعتمدة، ولا إطار تُرسم فيه القديمة جامدة
 * مكانها بعد أن بدأت الجديدة. مرجع الدرع انتقل معها إلى المضيف الثابت
 * (sim-screen-host لا يُعاد تركيبه) فيبقى مسلّحاً طوال نافذة الانتقال
 * مهما تبادلت الطبقات (البند 120 يبقى سليماً).
 *
 * «خيال الصفحة السابقة» (بلاغ المالك 22/12/2026 — SCREEN-TRANSITION-
 * GHOST وقرار المالك 81و؛ شرط نشر 0.19.0): أربعة عيوب أُصلحت معاً —
 * 1) طبقة الدخول بلا خلفية فتظهر القديمة من فراغاتها → خلفية canvas
 *    على `.sim-screen-layer` في sim.css.
 * 2) بعد انتهاء حركة الدخول يزول transform عن الداخلة فتفقد سياق
 *    التكديس، والخارجة ما زالت مركّبة (z-index: 0) فتقفز فوقها بشفافية
 *    0.60 نحو 100ms حتى تنتهي مهلة +80 — وفي الرجوع كانت الراجعة تُرسم
 *    فوق الخارجة وهي نصف شفافة فتختلطان → ما دامت طبقة خارجة موجودة
 *    فقط: الداخلة `--over-exit` (relative;z-index:1) في الفتح، والخارجة
 *    `--leaving--above` (z-index:2) في الرجوع. لا z-index دائم على
 *    الطبقة الحالية بعد حذف الخارجة — يحبس Toast تحت مضيف شريط
 *    التبويبات (z 20).
 * 3) التبويبات (قرار 81و يعدّل ح10): لا تلاشٍ متقاطع — القديمة تختفي
 *    من أول إطار ولا طبقة خارجة تُرسم أصلاً؛ والداخلة تدخل وحدها.
 *    حالة `leaving` تُضبط كذلك (الدرع يظل مسلّحاً نافذة الانتقال —
 *    نقرة مصنّعة من لمسة على الشاشة القديمة المفتوحة لحظة تبديل التبويب
 *    تُبتلع كالبند 120) لكن لا شيء يُرسم منها.
 * 4) الخروج من صفحة ممرَّرة كان يقفز: الخارجة مطلقة على طول المضيف
 *    والنافذة تُصفَّر للداخلة (ت9) فتُرسم القديمة من أولها — الخارجة
 *    الآن ثابتة بهندسة المضيف الملتقطة لحظة المغادرة (قمة المضيف
 *    وارتفاع المنفذ): تلتصق بقمة المنفذ ويُضبط scrollTop بمقدار
 *    التمرير (أو تنزل عند قمة المضيف تحت شريط المطوّر) فتتجمد الصفحة
 *    القديمة بالضبط كما رآها المستخدم: اللاصق يبقى لاصقاً في مكانه،
 *    والشريط الثابت أسفلها، والمحتوى الممرَّر في موضعه.
 *
 * تقليل الحركة (ح08 المستويات + أمر المراجعة): تبديل فوري — بلا طبقة
 * خارجة أصلاً وبلا صفة enter-* (idle) فلا حركة دخول ولا نسخة قديمة
 * فوق الجديدة؛ القراءة من prefers-reduced-motion مباشرة (يرى محاكاة
 * إعداد الهاتف من reducedSim لأنها تعيد توجيه الاستعلام نفسه).
 *
 * البند 228 (نمط #34 عند دخول التطبيق — 27/12/2026): دخول التطبيق من
 * شاشة الأدوار أو من رحلة الدخول (بطاقات J07 بclick وشريطها السفلي
 * وسائر نهاياتها بusePress تفجّر عند touchend) لا يمر بنافذة انتقال
 * — الهيكل كله يُركّب حديثاً فلا طبقة خارجة، والدرع — المسلّح في
 * نافذة الانتقال وحدها — معطّل، فتسقط النقرة المصنّعة للّمسة نفسها
 * (هبوطها كان على شاشة الأدوار/الرحلة قبل تركيب المضيف فلا زوج له
 * في الدرع) على بلاطة في الشاشة الأولى فتفتحها (مقيساً على ويبكِت —
 * DIAGNOSIS 228). التسليح لنافذة الدخول كذلك: أول تركيب للمضيف هو
 * لحظة الدخول نفسها (الهيكل لا يُركّب إلا بعده)، فيفعّل الدرع نافذة
 * استقرارٍ ثم يطفئه. المس الحقيقي لا يُمس: لمسة تلي الدخول يهبط
 * عنصرها في المضيف فيمرّ زوجها سليماً — والنقرة الخالصة (jsdom بلا
 * هبوط حي) لا يسلّح الدرعُ لها حكماً كما في Sheet (#17).
 */

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { createContext, useContext } from 'react';
import { useGhostClickShield } from '@micro/ds';
import type { NavKind } from '../state/types';
import { MOTION } from './tokens';

/**
 * مفتاح الشاشة المثبّت: الطبقة الخارجة تثبّت مفتاح الشاشة السابقة فوق
 * مبدّل الشاشات — لأن children العنصر نفسه (`<ScreenRouter/>`) فلو أعيد
 * رسمه بلا تثبيت لعرض الشاشة الجديدة مرتين.
 */
export const PinnedScreenContext = createContext<string | null>(null);

const ENTER_ATTR: Record<NavKind, string> = {
  forward: 'enter-forward',
  tab: 'enter-tab',
  back: 'enter-back',
};

const EXIT_ATTR: Record<NavKind, string> = {
  forward: 'exit-forward',
  tab: 'exit-tab',
  back: 'exit-back',
};

const REDUCE_QUERY = '(prefers-reduced-motion: reduce)';

/** تقليل الحركة كما يقرأه المزوّد (ح08): الاستعلام نفسه الذي تعيد
 *  المحاكاة توجيهه من لوحتها، فيرى الإعداد الحقيقي والمحاكى معاً. */
function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia(REDUCE_QUERY).matches
      : false,
  );
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return undefined;
    const mq = window.matchMedia(REDUCE_QUERY);
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return reduced;
}

/** مدة الخروج من الرموز — نافذة إبقاء الشاشة الخارجة قبل حذفها. */
function exitMs(kind: NavKind): number {
  if (kind === 'tab') return MOTION.tab.out;
  return MOTION.screen[kind === 'back' ? 'back' : 'forward'];
}

/**
 * بيئة بلا حركات (jsdom بلا AnimationEvent): لا حركة خروج تُنتظر فالشاشة
 * الخارجة تُحذف فورًا — في المتصفحات تبقى نافذة خروجها كاملة. دالة (لا
 * ثابت) كي تستطيع الاختبارات محاكاة متصفح بتعريف AnimationEvent.
 */
function animated(): boolean {
  return typeof window.AnimationEvent === 'function';
}

/** الطبقة الخارجة: مفتاحها ونوع خروجها (الجزء 1-4: هندسة التجميد
 *  تُطبَّق على عنصرها أثراً مستقلاً أدناه). */
interface Leaving {
  key: string;
  kind: NavKind;
}

export function ScreenPresence({
  screenKey,
  navKind,
  labScale,
  children,
}: {
  screenKey: string;
  navKind: NavKind;
  labScale: number;
  children: ReactNode;
}) {
  const [prevKey, setPrevKey] = useState(screenKey);
  const [navCount, setNavCount] = useState(0);
  const [leaving, setLeaving] = useState<Leaving | null>(null);
  const reduced = usePrefersReducedMotion();
  const hostElRef = useRef<HTMLDivElement | null>(null);
  const leavingElRef = useRef<HTMLDivElement | null>(null);
  // البند 228: نافذة استقرار الدخول — أول تركيب للمضيف (دخول التطبيق
  // من شاشة الأدوار أو من J07) يسلّم الدرع ثم يطفئه بعد النافذة. بيئة
  // بلا حركات (jsdom) لا سلسلة مصنّعة فيها أصلاً فنافذتها صفر.
  const [entrySettle, setEntrySettle] = useState(true);
  useEffect(() => {
    const ms = animated() ? MOTION.screen.forward * labScale + 80 : 0;
    const t = window.setTimeout(() => setEntrySettle(false), ms);
    return () => window.clearTimeout(t);
    // نافذة الدخول تقاس مرة عند التركيب الأول وحده — لا تعاد بكل رسم
    // (labScale لحظة الدخول، والهيكل لا يعيد دخولاً بلا role/enter جديد).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  // مضيف الطبقات: الدرع (مرجع المكتبة الثابت) وموضع الالتقاط معاً —
  // callback ثابت (مرجع الدرع نفسه ثابت) فلا فك/تركيب مع كل رسم.
  // النافذة: نافذة الخروج (leaving) أو نافذة الدخول (entrySettle —
  // البند 228): كلاهما «حتى تستقر»، والمستمعان يعاد ربطهما عند تغيّر
  // القيمة المنطقية وحدها فلا انفصال بين النافذتين المتتاليتين.
  const shieldRef = useGhostClickShield(Boolean(leaving) || entrySettle);
  const setHostRef = useCallback(
    (el: HTMLDivElement | null) => {
      hostElRef.current = el;
      shieldRef.current = el;
    },
    [shieldRef],
  );

  // تعديل حالة وقت الرسم بالنمط الموثق: عند تغيّر الشاشة تسجَّل السابقة
  // هي «الخارجة» بمفتاحها، والدخلة تأخذ سمتها في الرسم الأول لها.
  // تقليل الحركة: تبديل فوري — لا طبقة خارجة أصلاً.
  if (prevKey !== screenKey) {
    setPrevKey(screenKey);
    setNavCount((c) => c + 1);
    setLeaving(reduced ? null : { key: prevKey, kind: navKind });
  }

  // الجزء 1-4 — تجميد الخارجة على هندسة المضيف لحظة المغادرة، أثراً
  // مستقلاً بلا حالة ولا إعادة رسم (التطبيق على عنصر الطبقة مباشرة
  // قبل أول إطار مرسوم): يقرأ موضع النافذة قبل أن يلمسه استرجاع تمرير
  // الداخلة (آثار الأبناء تسبق آثار المضيف) وقبل أي تخطيط يقصّ موضع
  // الشاشة الأقصر — القراءة الأولى بلا قياس (بلا تخطيط)، ثم قمة المضيف
  // بالمستطيل (يفرض تخطيطاً قد يقصّ التمرير فيُعاد قراءته بعده) والفرق
  // يعيد بناء قمة المضيف الحقيقية فوق موضع رؤية المستخدم الأصلي.
  useLayoutEffect(() => {
    const el = leavingElRef.current;
    if (!leaving || !el) return;
    const scrollBefore = window.scrollY;
    const hostTop = hostElRef.current?.getBoundingClientRect().top ?? 0;
    const scrollAfter = window.scrollY;
    const hostDocTop = hostTop + scrollAfter;
    const top = Math.round(hostDocTop - scrollBefore);
    const vh = window.innerHeight;
    el.style.top = `${Math.max(0, top)}px`;
    el.style.height = `${Math.max(1, vh - Math.max(0, top))}px`;
    el.scrollTop = Math.max(0, -top);
  }, [leaving]);

  useEffect(() => {
    if (!leaving) return undefined;
    // بيئة بلا حركات: لا شيء يُنتظر — مؤقّت صفر يحذفها بعد الرسم الحالي.
    const ms = animated() ? exitMs(leaving.kind) * labScale + 80 : 0;
    const t = window.setTimeout(() => setLeaving(null), ms);
    return () => window.clearTimeout(t);
  }, [leaving, labScale]);

  const enterAttr = navCount === 0 || reduced ? 'idle' : ENTER_ATTR[navKind];
  // البند 120: الدرع مسلّح في نافذة الانتقال وحدها («حتى تستقر») — على
  // المضيف الثابت لا على طبقة الدخول التي تُعاد تركيبها كل تنقل، فلا
  // يفقد مستمعيه مع العنصر المفكّك أثناء التعمّقات المتتالية السريعة.
  // التبويب (قرار 81و): نافذة الانتقال قائمة (الحالة مضبوطة) وإن لم
  // تُرسم طبقة خارجة — الدرع يغطي نقرتها المصنّعة كالبند 120 نفسه.
  return (
    <div className="sim-screen-host" ref={setHostRef}>
      {leaving && leaving.kind !== 'tab' ? (
        <div
          /* مفتاح لكل تنقل: طبقة الخروج تُعاد تركيبها عنصراً جديداً فتبدأ
             حركة خروجها حتى في التعمّقات المتتالية السريعة (نفس جذر
             «الخيال» على الجهة الأخرى). الجزء 1-4: أثر التجميد أدناه
             يبني الطبقة على هندسة المضيف الملتقطة — قمّتها عند قمة
             المضيف إن كان تحت قمة المنفذ (شريط المطوّر) فلا تنزلق
             الصفحة فوقه، وارتفاعها إلى قاع المنفذ؛ وإن كان المضيف
             مرفوعاً بالتمرير (قمة سالبة) تلتصق بقمة المنفذ ويُضبط
             scrollTop بمقدار التمرير — فالمحتوى واللاصق والشريط
             الثابت كلها في مواضعها الحية بالضبط، بلا قفزة. */
          key={`exit-${navCount}`}
          ref={leavingElRef}
          className={
            leaving.kind === 'back'
              ? 'sim-screen-layer sim-screen-layer--leaving sim-screen-layer--leaving--above'
              : 'sim-screen-layer sim-screen-layer--leaving'
          }
          data-ds-screen={EXIT_ATTR[leaving.kind]}
          aria-hidden="true"
        >
          <PinnedScreenContext.Provider value={leaving.key}>{children}</PinnedScreenContext.Provider>
        </div>
      ) : null}
      <div
        /* مفتاح لكل تنقل (جذر «الخيال»): عنصر جديد يركّب فتبدأ حركة
           الدخول من أول إطار في كل انتقال مهما تكرر نوعه — طبقة واحدة
           تعيش عبر التنقلات تُبقي animation-name كما هو فلا يعيد
           المتصفح تشغيل الحركة، فتُرسم الجديدة فوراً تحت الخارجة. */
        key={`enter-${navCount}`}
        /* الجزء 1-2: في الفتح الأمامي فقط وما دامت الخارجة موجودة —
           الداخلة فوقها (relative;z-index:1) فلا تقفز فوقها الخارجة
           بعد انتهاء الحركة؛ وبعد حذف الخارجة يزول الصنف فلا z-index
           دائم يحبس Toast تحت شريط التبويبات. الرجوع بلا صنف: الخارجة
           نفسها فوق (--leaving--above). */
        className={
          leaving && navKind === 'forward'
            ? 'sim-screen-layer sim-screen-layer--over-exit'
            : 'sim-screen-layer'
        }
        data-ds-screen={enterAttr}
      >
        {children}
      </div>
    </div>
  );
}

/** قراءة مفتاح الشاشة الفعلي: المثبّت (الطبقة الخارجة) أو الحالي. */
export function useScreenKey(fallback: string): string {
  const pinned = useContext(PinnedScreenContext);
  return pinned ?? fallback;
}

/** هل تُرسم هذه الشاشة داخل طبقة خارجة (مثبّتة)؟ — الجزء 1: ما يقرأ
 *  حالة النافذة المشتركة (حد الشريط عند التمرير) يجمّد قيمته في نافذة
 *  الخروج فلا تتحرك الصفحة القديمة وهي تخرج. */
export function useScreenPinned(): boolean {
  return useContext(PinnedScreenContext) !== null;
}
