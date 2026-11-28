/**
 * motion/edgeBack.tsx — ربط ح09 في المحاكاة: غلاف الشاشات الفرعية يفعّل
 * useEdgeBack، ويركّب الطبقة السابقة الحقيقية تحته لحظة بداية السحب من
 * ScreenRouter بمفتاح الشاشة السابقة (PinnedScreenContext) — فالتي
 * تُكشف أثناء السحب شاشة حقيقية لا سطح فارغ — ثم تُحذف عند انتهاء
 * المسار (الإتمام أو الرجوع). عند النقل يبقى useEdgeBack للأداة، وهذا
 * الغلاف يصير مثال ds/USAGE.md (ت6) للمضيف الذي يملك شاشة سابقة مثبتة.
 */

import type { ReactNode } from 'react';
import { ScreenRouter } from '../screens/ScreenRouter';
import { useSim, useSimDispatch } from '../state/store';
import { PinnedScreenContext } from './screenPresence';
import { useMotionPrefs } from './motionPrefs';
import { useEdgeBack } from './useEdgeBack';

export function SimEdgeBack({ children }: { children: ReactNode }) {
  const { ui } = useSim();
  const dispatch = useSimDispatch();
  const motion = useMotionPrefs();
  const enabled = ui.prevScreen !== null;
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
