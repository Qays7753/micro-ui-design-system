/**
 * motion/arrivalGate.tsx — ت4 «الفتح» + تركيب ح32/ح33 في التطبيق (الملحق
 * قسم 9، دليل التطبيق المضيف): طبقة الوصول تُركَّب مرة واحدة لكل تحميل
 * بارد، **فقط حين أول شاشة بـAskButton ظاهرة** — شاشة الأدوار لا تمرر
 * arrival لأحد (ت4)، والترحيب يشغّل ح34 التجمّع على رمزها.
 *
 * النوع (ت4): `first-launch` في أول إقلاع بعد التثبيت (علم في التخزين
 * يُسجَّل عند القراءة الأولى)، و`handoff` في كل تحميل بارد بعده. العودة
 * من الخلفية أو bfcache لا تُركّب شيئًا — البوابة تُركَّب عند الإقلاع
 * ولا يعيد تركيبها visibilitychange.
 *
 * الهدف: مستطيل رمز AskButton (data-sim-ask-target — المرساة في
 * ContextBarShell) — يُقاس لحظة الطيران لا عند التركيب، فالهدف قد يتحرك.
 * الخفيف وتقليل الحركة: الطبقة كلها تلاشٍ xs (داخل SymbolArrival نفسها).
 */

import { useEffect, useState } from 'react';
import { SymbolArrival, type ArrivalKind } from './arrival';

const ARRIVAL_FLAG = 'micro-sim:arrived';

/** نوع وصول هذا الإقلاع (ت4) — يُقرأ في تأثير لا في الرسم (النقاء). */
export function arrivalKindForLaunch(): ArrivalKind {
  try {
    if (window.localStorage.getItem(ARRIVAL_FLAG)) return 'handoff';
    window.localStorage.setItem(ARRIVAL_FLAG, '1');
    return 'first-launch';
  } catch {
    // التخزين ممنوع (وضع خاص) — التحميل يُعامل handoff.
    return 'handoff';
  }
}

export function SymbolArrivalGate() {
  // القراءة كسولة في التركيب (كذاكرى light في App) — الكتابة في تأثير
  // مرة واحدة، فلا setState متزامن داخل تأثير ولا أثر جانبي في الرسم.
  const [kind] = useState<ArrivalKind>(() => {
    try {
      return window.localStorage.getItem(ARRIVAL_FLAG) ? 'handoff' : 'first-launch';
    } catch {
      return 'handoff';
    }
  });
  const [ended, setEnded] = useState(false);
  useEffect(() => {
    // ت4 — العلم يُسجَّل عند أول إقلاع بعد التثبيت.
    try {
      if (!window.localStorage.getItem(ARRIVAL_FLAG)) window.localStorage.setItem(ARRIVAL_FLAG, '1');
    } catch {
      /* التخزين ممنوع — التحميل بقي handoff */
    }
  }, []);
  if (ended) return null;
  return (
    <SymbolArrival
      kind={kind}
      getTargetRect={() => {
        const anchor = document.querySelector<HTMLElement>('[data-sim-ask-target]');
        const btn = anchor?.querySelector('button') ?? anchor;
        if (!btn) return null;
        // ح32 الهدف — «مستطيل رمزه 28 (getBoundingClientRect)، أي
        // s = 0.2917»: رمز الزر لا الزر كله، وإلا استقر الرمز على صندوق
        // الزر بمقاس أكبر من رمزه.
        const sym = btn.querySelector('svg') ?? btn;
        return sym.getBoundingClientRect();
      }}
      onArrivalEnd={() => setEnded(true)}
    />
  );
}
