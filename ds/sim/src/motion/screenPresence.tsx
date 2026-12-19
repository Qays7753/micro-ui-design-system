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
 * من أول انتقال مهما تكرر النوع، كما تقرر ملحقا الحركة 1.0/1.1: الجديدة
 * تدخل والقديمة تخرج بالمدد المعتمدة، ولا إطار تُرسم فيه القديمة جامدة
 * مكانها بعد أن بدأت الجديدة. مرجع الدرع انتقل معها إلى المضيف الثابت
 * (sim-screen-host لا يُعاد تركيبه) فيبقى مسلّحاً طوال نافذة الانتقال
 * مهما تبادلت الطبقات (البند 120 يبقى سليماً).
 *
 * تقليل الحركة (ح08 المستويات + أمر المراجعة): تبديل فوري — بلا طبقة
 * خارجة أصلاً وبلا صفة enter-* (idle) فلا حركة دخول ولا نسخة قديمة
 * فوق الجديدة؛ القراءة من prefers-reduced-motion مباشرة (يرى محاكاة
 * إعداد الهاتف من reducedSim لأنها تعيد توجيه الاستعلام نفسه).
 */

import { useEffect, useState, type ReactNode } from 'react';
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
  const [leaving, setLeaving] = useState<{ key: string; kind: NavKind } | null>(null);
  const reduced = usePrefersReducedMotion();

  // تعديل حالة وقت الرسم بالنمط الموثق: عند تغيّر الشاشة تسجَّل السابقة
  // هي «الخارجة» بمفتاحها، والدخلة تأخذ سمتها في الرسم الأول لها.
  // تقليل الحركة: تبديل فوري — لا طبقة خارجة أصلاً.
  if (prevKey !== screenKey) {
    setPrevKey(screenKey);
    setNavCount((c) => c + 1);
    setLeaving(reduced ? null : { key: prevKey, kind: navKind });
  }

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
  const ghostShield = useGhostClickShield(Boolean(leaving));
  return (
    <div className="sim-screen-host" ref={ghostShield}>
      {leaving ? (
        <div
          /* مفتاح لكل تنقل: طبقة الخروج تُعاد تركيبها عنصراً جديداً فتبدأ
             حركة خروجها حتى في التعمّقات المتتالية السريعة (نفس جذر
             «الخيال» على الجهة الأخرى). */
          key={`exit-${navCount}`}
          className="sim-screen-layer sim-screen-layer--leaving"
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
        className="sim-screen-layer"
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
