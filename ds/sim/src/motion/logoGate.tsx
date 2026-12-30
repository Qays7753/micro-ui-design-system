/**
 * motion/logoGate.tsx — ت4 «الفتح» بعد MICRO-R6 (القرار 93): ‏open-first
 * وopen-daily وopen-return تحل محل arrival.tsx وarrivalGate.tsx (ح32/ح33
 * أُلغيتا بما يذكره README micro-r6 القسم 7). سطر واحد في جذر التطبيق
 * (r6 §4): `<MicroLogo shape="lockup" motion={kind} to={askLogo}
 * onEnd={…} />` — والطبقة نفسها لا تمسك اللمس أبداً (r6 §5)، فالصفحة
 * تحتها تعمل من أول لحظة.
 *
 * النوع (ت4 يبقى منه قرار «أول مرة أم لا»):
 *  - `open-first`: أول إقلاع بعد التثبيت (العلم يُسجَّل عند القراءة
 *    الأولى) — 2405 (الصفحة ظاهرة عند 2100).
 *  - `open-return`: العودة بعد «غياب طويل» — القرار 93: **3 أيام من
 *    آخر استعمال، لا من آخر فتح**. الرقم واحد في مكان واحد هنا
 *    (LONG_ABSENCE_DAYS)، والتخزين في المحاكاة لا في المكتبة.
 *  - `open-daily`: كل فتح آخر — 635 (الصفحة ظاهرة عند 410).
 *
 * «آخر استعمال» لا «آخر فتح»: أول لمسة أو مفتاح في الجلسة يسجل اليوم
 * (installAppUseTracking في App.tsx — المالك يفتح ويغلق بلا لمس فلا
 * يُعدّ استعمالاً). الفتح البارد وحده لا يكتب شيئاً.
 *
 * splash (القسم 1 نقطة 3 — وافق المالك 25/12): على iPhone مع open-first
 * وopen-return: يبدأ من صورة البدء الثابتة ويخفيها بهدوء في 200 فلا
 * قفزة بين صورة النظام والحركة. open-daily بلا splash — صورة البدء
 * نفسها أول لقطته.
 *
 * وضع التقييم: open-first في كل إقلاع (والعلم يُكتب كعادته كي يعود
 * السلوك الحقيقي بإطفائه).
 */

import { useEffect, useState } from 'react';
import { MicroLogo } from '@micro/ds';
import type { MicroLogoOpeningMotion } from '@micro/ds';
import { useSim } from '../state/store';
import { daysBetween, todayISO } from '../state/clock';
import { askMarkLive, guestMarkLive } from './logoRefs';

/** أول إقلاع (التثبيت) — العلم نفسه الذي كان في arrivalGate. */
const ARRIVAL_FLAG = 'micro-sim:arrived';
/** آخر يوم استُعمل فيه التطبيق (لا آخر فتح) — MICRO-R6/القرار 93. */
const LAST_USE_KEY = 'micro-sim:last-use-day';

/**
 * «غياب طويل» = 3 أيام من آخر استعمال — القرار 93: قال المالك «يومين
 * أو 3 أيام» واختار المنسق 3. **رقم واحد في مكان واحد** في المحاكاة،
 * سهل التغيير، وليس في المكتبة.
 */
export const LONG_ABSENCE_DAYS = 3;

/** نوع فتح هذا الإقلاع (ت4) — يُقرأ في تأثير لا في الرسم (النقاء). */
export function openingKindForLaunch(evaluation: boolean): MicroLogoOpeningMotion {
  try {
    const seen = window.localStorage.getItem(ARRIVAL_FLAG);
    if (!seen) window.localStorage.setItem(ARRIVAL_FLAG, '1');
    if (evaluation) return 'open-first'; // وضع التقييم: أول فتح في كل إقلاع
    if (!seen) return 'open-first';
    const lastUse = window.localStorage.getItem(LAST_USE_KEY);
    if (lastUse) {
      const away = daysBetween(lastUse, todayISO());
      if (away >= LONG_ABSENCE_DAYS) return 'open-return';
    }
    return 'open-daily';
  } catch {
    // التخزين ممنوع (وضع خاص) — فتح يومي عادي.
    return 'open-daily';
  }
}

/**
 * تسجيل «آخر استعمال» (لا آخر فتح): أول لمسة أو مفتاح في الجلسة يكتب
 * اليوم إن تغيّر. مرة واحدة في اليوم — الكتابة رخيصة والقراءة وحدها
 * تحسم نوع الفتح القادم.
 */
export function installAppUseTracking(): () => void {
  if (typeof window === 'undefined') return () => undefined;
  const mark = () => {
    try {
      const today = todayISO();
      if (window.localStorage.getItem(LAST_USE_KEY) !== today) {
        window.localStorage.setItem(LAST_USE_KEY, today);
      }
    } catch {
      /* التخزين ممنوع — النوع يبقى daily */
    }
  };
  window.addEventListener('pointerdown', mark, { capture: true });
  window.addEventListener('keydown', mark, { capture: true });
  return () => {
    window.removeEventListener('pointerdown', mark, { capture: true });
    window.removeEventListener('keydown', mark, { capture: true });
  };
}

/** iPhone (مع iPod) — قرار 93: «splash يعمل على iPhone». */
function isIPhone(): boolean {
  if (typeof navigator === 'undefined') return false;
  return /iPhone|iPod/.test(navigator.userAgent);
}

/**
 * بوابة الفتح: تُركَّب مرة واحدة لكل تحميل بارد في جذر التطبيق (فوق
 * كل شاشة — شاشة الأدوار تحتها بساكنها، والهدف هو شعار الشريط: رمز
 * «اسأل» في كل الأدوار، وشعار الزائر في رحلته).
 */
export function LogoGate({ evaluationOverride }: { evaluationOverride?: boolean } = {}) {
  const { role, buyer, toggles } = useSim();
  // القراءة كسولة في التركيب والكتابة في تأثير مرة واحدة (نمط arrivalGate
  // السابق نفسه) — لا setState متزامن داخل تأثير ولا أثر جانبي في الرسم.
  const [kind] = useState<MicroLogoOpeningMotion>(() =>
    openingKindForLaunch(evaluationOverride ?? toggles.evaluation),
  );
  const [ended, setEnded] = useState(false);
  // القرار 93: splash على iPhone مع open-first وopen-return وحدهما —
  // يُحسم مرة عند التركيب (لا قراءة مرجع في الرسم).
  const [splash] = useState(() => isIPhone());
  useEffect(() => {
    // ت4 — العلم يُسجَّل عند أول إقلاع بعد التثبيت (بغضّ وضع التقييم).
    try {
      if (!window.localStorage.getItem(ARRIVAL_FLAG)) window.localStorage.setItem(ARRIVAL_FLAG, '1');
    } catch {
      /* التخزين ممنوع — الفتح يومي */
    }
  }, []);
  if (ended) return null;
  /* جولة MICRO-R8 (الوكيل الأول، البند 2): الهدف حي (logoRefs.ts) —
     شعار الشريط يُقرأ من الشجرة في كل إطار، فهو حاضر حين يبدأ الفتح
     (المرجع المركّب كان يُقرأ فراغاً في begin) وتُخفى رمزه حتى الهبوط. */
  const to = role === 'guest' || buyer ? guestMarkLive : askMarkLive;
  return (
    <MicroLogo
      shape="lockup"
      motion={kind}
      to={to}
      /* القرار 93: splash على iPhone مع open-first وopen-return وحدهما. */
      splash={splash && kind !== 'open-daily'}
      onEnd={() => setEnded(true)}
    />
  );
}
