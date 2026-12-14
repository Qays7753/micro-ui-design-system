/**
 * motion/arrivalGate.tsx — ت4 «الفتح» + تركيب ح32/ح33 في التطبيق (الملحق
 * قسم 9، دليل التطبيق المضيف): طبقة الوصول تُركَّب مرة واحدة لكل تحميل
 * بارد، **فقط حين أول شاشة بـAskButton ظاهرة** — شاشة الأدوار لا تمرر
 * arrival لأحد (ت4)، والترحيب يشغّل ح34 التجمّع على رمزها.
 *
 * النوع (ت4): `first-launch` في أول إقلاع بعد التثبيت (علم في التخزين
 * يُسجَّل عند القراءة الأولى)، و`handoff` في كل تحميل بارد بعده.
 * **وضع التقييم (ملحق 1.1 — أمر المالك):** حين يكون مفعّلًا ح32 بفقرة
 * «الشعار الكامل» تُركَّب في **كل** فتح — والعلم يُكتب كعادته كي يعود
 * السلوك الحقيقي بإطفائه.
 *
 * المضيف: شريط الزائر العلوي (GuestShell الحقيقي): هدف الطيران علامته
 * (`data-ds-check="guest-mark"` — سمة المكتبة نفسها) أو أيّ هدف يعلّمه
 * التطبيق بـ`data-sim-guest-logo`؛ وبقية الأدوار رمز AskButton
 * (`data-sim-ask-target`).
 *
 * الخفيف وتقليل الحركة: الطبقة كلها تلاشٍ xs (داخل SymbolArrival نفسها).
 */

import { useEffect, useState } from 'react';
import { SymbolArrival, type ArrivalHost, type ArrivalKind } from './arrival';
import { useSim } from '../state/store';

const ARRIVAL_FLAG = 'micro-sim:arrived';

/** نوع وصول هذا الإقلاع (ت4) — يُقرأ في تأثير لا في الرسم (النقاء).
 *  العلم يُكتب حتى تحت وضع التقييم (ح32 كل فتح) كي يعود السلوك الحقيقي
 *  (ح33) بمطفائه. */
export function arrivalKindForLaunch(evaluation: boolean): ArrivalKind {
  try {
    const seen = window.localStorage.getItem(ARRIVAL_FLAG);
    if (!seen) window.localStorage.setItem(ARRIVAL_FLAG, '1');
    if (evaluation) return 'first-launch'; // وضع التقييم: ح32 في كل فتح
    return seen ? 'handoff' : 'first-launch';
  } catch {
    // التخزين ممنوع (وضع خاص) — التحميل يُعامل handoff.
    return 'handoff';
  }
}

export function SymbolArrivalGate({ evaluationOverride }: { evaluationOverride?: boolean } = {}) {
  const { role, buyer, toggles } = useSim();
  // القراءة كسولة في التركيب (كذاكرى light في App) — الكتابة في تأثير
  // مرة واحدة، فلا setState متزامن داخل تأثير ولا أثر جانبي في الرسم.
  // evaluationOverride: للمختبر والاختبارات (التطبيق يقرأ المفتاح).
  const [kind] = useState<ArrivalKind>(() =>
    arrivalKindForLaunch(evaluationOverride ?? toggles.evaluation),
  );
  const host: ArrivalHost = role === 'guest' || buyer ? 'guest' : 'ask';
  const [ended, setEnded] = useState(false);
  useEffect(() => {
    // ت4 — العلم يُسجَّل عند أول إقلاع بعد التثبيت (بغضّ وضع التقييم).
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
      host={host}
      getTargetRect={() => {
        if (host === 'guest') {
          // GuestShell الحقيقي مركّب في سوق الزائر — علامة الشريط العلوي
          // هدف الطيران (سمة المكتبة `data-ds-check="guest-mark"`؛ وسمة
          // التطبيق `data-sim-guest-logo` تسبقها إن وُجدت). إن لم يوجد
          // الغلاف بعد (تحميل بارد خارج رحلة الزائر) يخفت الشعار مع الطبقة.
          const logo = document.querySelector<HTMLElement>('[data-sim-guest-logo], [data-ds-check="guest-mark"]');
          return logo?.getBoundingClientRect() ?? null;
        }
        const anchor = document.querySelector<HTMLElement>('[data-sim-ask-target]');
        const btn = anchor?.querySelector('button') ?? anchor;
        if (!btn) return null;
        // ح32 الهدف — «مستطيل رمزه (getBoundingClientRect)» بلاطة 1.1:
        // رمز الزر لا الزر كله، وإلا استقر الرمز على صندوق البلاطة
        // بمقاس أكبر من رمزه (scale = عرض الهدف ÷ 42.35).
        const sym = btn.querySelector('svg') ?? btn;
        return sym.getBoundingClientRect();
      }}
      onArrivalEnd={() => setEnded(true)}
    />
  );
}
