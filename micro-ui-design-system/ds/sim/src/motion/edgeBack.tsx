/**
 * motion/edgeBack.tsx — ربط ح09 في المحاكاة: غلاف الشاشات الفرعية يفعّل
 * useEdgeBack، ويركّب الطبقة السابقة الحقيقية تحته لحظة بداية السحب من
 * ScreenRouter بمفتاح الشاشة السابقة (PinnedScreenContext) — فالتي
 * تُكشف أثناء السحب شاشة حقيقية لا سطح فارغ — ثم تُحذف عند انتهاء
 * المسار (الإتمام أو الرجوع). عند النقل يبقى useEdgeBack للأداة، وهذا
 * الغلاف يصير مثال ds/USAGE.md (ت6) للمضيف الذي يملك شاشة سابقة مثبتة.
 */

import { useState, type ReactNode } from 'react';
import { ScreenRouter } from '../screens/ScreenRouter';
import { useSim, useSimDispatch } from '../state/store';
import { PinnedScreenContext } from './screenPresence';
import { useMotionPrefs } from './motionPrefs';
import { useEdgeBack } from './useEdgeBack';

export function SimEdgeBack({ children }: { children: ReactNode }) {
  const { ui } = useSim();
  const dispatch = useSimDispatch();
  const motion = useMotionPrefs();
  // ت6 — useEdgeBack مفعّل فقط حين display-mode: standalone على iOS؛
  // على أندرويد رجوع النظام وحده (جسر التاريخ يغلق عبر popstate).
  const [standalone] = useState(
    () =>
      typeof window !== 'undefined' &&
      (window.matchMedia('(display-mode: standalone)').matches ||
        (window.navigator as { standalone?: boolean }).standalone === true),
  );
  const enabled = standalone && ui.prevScreen !== null;
  const { currentRef, previousRef, active } = useEdgeBack({
    enabled,
    onBack: () => dispatch({ type: 'ui/back' }),
    labScale: motion.labScale,
  });

  return (
    <>
      {active && ui.prevScreen ? (
        <div ref={previousRef} className="sim-edge-underlay" data-sim-edge-underlay aria-hidden="true">
          <PinnedScreenContext.Provider value={ui.prevScreen}>
            <ScreenRouter />
          </PinnedScreenContext.Provider>
        </div>
      ) : null}
      <div ref={currentRef} className="sim-edge-layer" data-sim-edge-layer={enabled ? 'on' : undefined}>
        {children}
      </div>
    </>
  );
}
