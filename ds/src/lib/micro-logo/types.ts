import type { RefObject } from 'react';

/** حركات الرمز في مكانه. */
export type MicroLogoSymbolMotion =
  /** ساكن. والانتقال إليه من أي حركة ينهيها بسلاسة. */
  | 'none'
  /** زر «اسأل»: مرة أو مرتين في اليوم. */
  | 'invite'
  /** بداية «اسأل» بضغطة قصيرة. */
  | 'start'
  /** الإصبع على الزر: يضمّ ويبقى حتى يقرر التطبيق. */
  | 'press'
  /** الميكروفون يتجهز: مفتوح وواقف. */
  | 'arm'
  /** يستمع: يتبع level. */
  | 'listen'
  /** يفكر: يستمر ما دام مطلوباً. */
  | 'think'
  /** وصل الجواب. */
  | 'answer'
  /** ينتظر التأكيد: مفتوح وواقف. */
  | 'wait'
  /** تم الحفظ. */
  | 'saved';

/** حركات فتح التطبيق (الرمز والاسم معاً، ثم الانتقال إلى to). */
export type MicroLogoOpeningMotion = 'open-first' | 'open-daily' | 'open-return';

export type MicroLogoMotion = MicroLogoSymbolMotion | MicroLogoOpeningMotion;

/** لقطة لمكان الشعار وشكله، من captureMicroLogo. */
export interface MicroLogoSnapshot {
  left: number;
  top: number;
  /** عرض الرمز في الشاشة. */
  size: number;
  /** شكله لحظة اللقطة، يكمل منه المكان الجديد. */
  shape?: unknown;
}

/** مكان في الشاشة: عنصر، أو ref، أو لقطة محفوظة. */
export type MicroLogoPlace = RefObject<Element | null> | Element | MicroLogoSnapshot | null;
