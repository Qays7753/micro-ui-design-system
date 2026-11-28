/**
 * motion/screenPresence.tsx — جزء التطبيق من ح08 (شاشة فرعية) وح10
 * (تبديل التبويب) وح09 (الرجوع): يغلّف مبدّل الشاشات في المحاكاة، ويبقي
 * الشاشة الخارجة مركّبةً أثناء حركة خروجها ثم يحذفها، ويضع صفة البيانات
 * `data-ds-screen` على الطبقتين — الجديدة `enter-*` والخارجة `exit-*`
 * (§2.3). قواعد CSS نفسها في motion.css (تبقى للنقل)، وهذا الغلاف جزء
 * تطبيق يبقى مثالًا لمبرمج Micro في ds/USAGE.md عند النقل.
 *
 * القاعدة 3.5-1: الشاشة الخارجة pointer-events:none — لا تعترض اللمس.
 */

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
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
  const firstRender = useRef(true);
  const prevKey = useRef(screenKey);
  const prevKind = useRef<NavKind>('tab');
  const [leaving, setLeaving] = useState<{ key: string; kind: NavKind } | null>(null);

  const isFirst = firstRender.current;
  firstRender.current = false;

  // تعديل حالة وقت الرسم بالنمط الموثق (React: adjusting state on prop
  // change): عند تغيّر الشاشة تُسجَّل الشاشة السابقة هي «الخارجة» بمفتاحها.
  if (prevKey.current !== screenKey) {
    setLeaving({ key: prevKey.current, kind: prevKind.current });
  }
  // مراجع الرسم التالي — بعد الالتقاط دائمًا.
  prevKey.current = screenKey;
  prevKind.current = navKind;

  useEffect(() => {
    if (!leaving) return undefined;
    if (!animated()) {
      setLeaving(null);
      return undefined;
    }
    // الإبطاء ×10 من المختبر يسري (نافذة الحذف بمدة الحركة ×scale + هامش).
    const t = window.setTimeout(() => setLeaving(null), exitMs(leaving.kind) * labScale + 80);
    return () => window.clearTimeout(t);
  }, [leaving, labScale]);

  const enterAttr = isFirst ? 'idle' : ENTER_ATTR[navKind];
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
      <div className="sim-screen-layer" data-ds-screen={enterAttr}>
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
