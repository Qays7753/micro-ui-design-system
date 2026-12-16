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
 * مصنّعة، ولمسة زر «رجوع» على الشاشة الخارجة تصل نقرتها إلى بلاطة في
 * الشاشة الداخلة فتفتحها. درع المكتبة useGhostClickShield على الطبقة
 * الداخلة يبتلع كل نقرة بلا زوج هبوطها على طبقتها (نمط شواهد Sheet).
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

  // تعديل حالة وقت الرسم بالنمط الموثق: عند تغيّر الشاشة تسجَّل السابقة
  // هي «الخارجة» بمفتاحها، والدخلة تأخذ سمتها في الرسم الأول لها.
  if (prevKey !== screenKey) {
    setPrevKey(screenKey);
    setNavCount((c) => c + 1);
    setLeaving({ key: prevKey, kind: navKind });
  }

  useEffect(() => {
    if (!leaving) return undefined;
    // بيئة بلا حركات: لا شيء يُنتظر — مؤقّت صفر يحذفها بعد الرسم الحالي.
    const ms = animated() ? exitMs(leaving.kind) * labScale + 80 : 0;
    const t = window.setTimeout(() => setLeaving(null), ms);
    return () => window.clearTimeout(t);
  }, [leaving, labScale]);

  const enterAttr = navCount === 0 ? 'idle' : ENTER_ATTR[navKind];
  // البند 120: الدرع مسلّح في نافذة الانتقال وحدها («حتى تستقر») —
  // الطبقة الخارجة ما زالت معلّقة والمصنّعة تلحق اللمسة فوراً
  const ghostShield = useGhostClickShield(Boolean(leaving));
  return (
    <div className="sim-screen-host">
      {leaving ? (
        <div
          className="sim-screen-layer sim-screen-layer--leaving"
          data-ds-screen={EXIT_ATTR[leaving.kind]}
          aria-hidden="true"
        >
          <PinnedScreenContext.Provider value={leaving.key}>{children}</PinnedScreenContext.Provider>
        </div>
      ) : null}
      <div ref={ghostShield} className="sim-screen-layer" data-ds-screen={enterAttr}>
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
