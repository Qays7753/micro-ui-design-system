/**
 * StartArt.types.ts — لوحة الرسم في شاشات الدخول.
 * النموذج المعتمد: 2-start (J01 إلى J16)، و7-login-360x640 للشاشات القصيرة.
 */
import type { HTMLAttributes, Ref } from 'react';

/** أي رسم يظهر. */
export type StartArtScene =
  /** الترحيب بأجزائه السبعة: J01، J02، J10، J13، J14، J15. */
  | 'welcome'
  /** الهاتف والمفتاح: J03، J04. */
  | 'account'
  /** من تطبيق آخر إلى المتصفح، والسهم: J16. */
  | 'browser'
  /** صندوق المنتجات، بلا أي اسم عليه: J06. */
  | 'project'
  /** السيارة وبطاقة السائق: J08. */
  | 'driver'
  /** لوح المراجعة والساعة: J09. */
  | 'review'
  /* MICRO-R8: جزء واحد من لوحة الترحيب، للشاشة الفارغة. */
  | 'orders'
  | 'money'
  | 'delivery';

/** ما تحت اللوحة. يغيّر ارتفاعها على الشاشة القصيرة (أقل من 700) وحدها. */
export type StartArtSpace =
  | 'default'
  /** الترحيب وتحته رسالة (J13، J14، J15): ‏304 بدل 316. */
  | 'banner'
  /** ثلاث بطاقات تحت الرسم (J03): ‏116 بدل 160. */
  | 'three-cards';

/** MICRO-R8: الأجزاء التي تُرسم وحدها. */
export type StartArtTileScene = 'orders' | 'money' | 'delivery';

export interface StartArtProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** أي رسم يظهر. */
  scene: StartArtScene;
  /** وصف واحد قصير لقارئ الشاشة. لا وصف لكل قطعة. */
  label: string;
  /** ما تحت اللوحة. الافتراضي `default`. */
  space?: StartArtSpace;
  /** يوقف كل حركة فوراً في مكانها: نافذة Google مفتوحة، أو التطبيق في الخلفية. */
  paused?: boolean;
  /** React 19: المرجع خاصية، على الجذر. */
  ref?: Ref<HTMLDivElement>;
  /* conf98 جولة التطابق (نموذج J06): اسم المشروع يُكتب على
   * بطاقة الصندوق في رسم «project» — يتغير مع كتابة المستخدم.
   * بلا قيمة يبقى الرسم كما كان في كل الاستعمالات القائمة. */
  projectName?: string;
}
