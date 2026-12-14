/**
 * motion/useOpenedMark.ts — ح04: الصف الذي فُتحت ورقته يبقى معلَّمًا
 * تحتها، والخلفية المضغوطة تخرج بتلاشٍ 600 ميكرو **بدءًا من onClosed**
 * (أي بعد حركة إغلاق الورقة نفسها).
 *
 * يعيد دالة تُعطى معرّف ورقة الصف فترجم حالته إلى صفات البيانات:
 *  - ورقة مفتوحة: `{ 'data-sim-opened': 'true' }` — الخلفية ثابتة بلا
 *    انتقال (الدخول فوري كما في ح03).
 *  - أثناء حركة إغلاق الورقة: يبقى 'true' (العلامة لا تزال).
 *  - بعد الإغلاق (onClosed): `{ 'data-sim-opened': 'fade' }` — القاعدة
 *    في motion.css تنقل الخلفية إلى شفافة/سطح بانتقال 600 ميكرو.
 *
 * التوقيت: العلامة أثر تطبيق عرضيّ على حالة الورقة في المخزن (ليست
 * متابعة لورقة معيّنة)، فيبدأ التلاشي حين تنزل الحالة null — أي عند
 * onDismiss — بمدة خروج المكتبة exit.lg من الرموز (250)، وهي لحظة
 * اكتمال الخروج نفسها. كان حدث `sim-sheet-closed` من الجسر يجلب اللحظة
 * من transitionend لكنه انتقل إلى المكتبة (bfb3b71a: onClosed خاصية على
 * كل ورقة) — وتتبّعها لكل ورقة هنا أعقد من أثر عرضيّ؛ فبقي رمز الخروج
 * الموثّق مرجع التلاشي (سجل النقل في REPORT-MOTION — والعلامة نفسها
 * تنتظر ح04: خاصية `opened` على عناصر المكتبة، حينها يُحذف هذا الملف).
 */

import { useEffect, useRef, useState } from 'react';
import { MOTION } from './tokens';

export type OpenedMark = 'true' | 'fade' | undefined;

export interface OpenedMarkProps {
  'data-sim-opened'?: OpenedMark;
}

export function useOpenedMark(openSheetId: string | null) {
  const [fading, setFading] = useState<string | null>(null);
  const lastOpenRef = useRef<string | null>(null);

  // التلاشي يبدأ عند اكتمال الخروج: الحالة نزلت null لحظة onDismiss فجاء
  // المؤقت بمدة خروج الورقة نفسها (exit.lg من الرموز) — على المحركات
  // الحقيقية يقارب لحظة اكتمال الخروج (§3.4: التلاشي مع نهاية الخروج لا
  // بعدها)، وفي jsdom بلا تحويلات هو المسار نفسه. إن فُتحت ورقة أخرى في
  // الأثناء يعيد الاشتقاق أدناه الترتيب.
  useEffect(() => {
    if (openSheetId !== null) {
      lastOpenRef.current = openSheetId;
      return undefined;
    }
    const closed = lastOpenRef.current;
    if (!closed) return undefined;
    const t = window.setTimeout(() => setFading(closed), MOTION.exit.lg);
    return () => window.clearTimeout(t);
  }, [openSheetId]);

  // ما دامت ورقة مفتوحة فلا تلاشي ساريًا — مشتق لا حالة (بلا setState في effect).
  const effectiveFading = openSheetId !== null ? null : fading;

  /** صفات العلامة لصف فُتحت ورقة `sheetId`. */
  return function mark(sheetId: string): OpenedMarkProps {
    if (openSheetId === sheetId) return { 'data-sim-opened': 'true' };
    if (effectiveFading === sheetId) return { 'data-sim-opened': 'fade' };
    // أثناء حركة إغلاق الورقة (قبل onClosed) تبقى العلامة 'true'.
    if (openSheetId === null && lastOpenRef.current === sheetId) return { 'data-sim-opened': 'true' };
    return {};
  };
}
