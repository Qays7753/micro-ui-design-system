/**
 * data/admin.ts — بذور شاشات الإدارة (خطة 1.5 — S-مراجع):
 * وثائق السائقين بانتهائها (A-03 للفحص وA-12 للمراقبة)، والإشارات
 * المتكررة خلال 30 يوماً (A-11)، وطلبات «أريد سائقاً» مجمّعة بالطريق
 * (A-13). كلها بذور تجربة كما بذور الحجوزات والسائقين — SIM_NOW هو
 * «الآن» الذي تُقاس عليه المدد.
 */
import { SIM_NOW } from './bookings';

/** وثيقة سائق — للفحص عند التقديم (A-03) ولمراقبة الانتهاء (A-12). */
export interface AdminDoc {
  /** 'D-1042' — صاحب الوثيقة. */
  driverId: string;
  /** اسم الوثيقة كما يراها السائق في D-02.3. */
  kind: 'الهوية' | 'رخصة القيادة' | 'إثبات المركبة';
  /** تاريخ الانتهاء (ISO محلي بلا ثوانٍ). */
  expiresOn: string;
}

/** أيام حتى الانتهاء من SIM_NOW (سالب = منتهية). */
export function docDaysLeft(doc: AdminDoc): number {
  const now = new Date(`${SIM_NOW}:00`);
  const end = new Date(`${doc.expiresOn}:00`);
  return Math.round((end.getTime() - now.getTime()) / 86_400_000);
}

/** وثائق السائقين — رخصة عمر تنتهي خلال أسبوعين (A-12 «تنتهي خلال 30
 *  يوماً»)، وهوية سائد منتهية (A-12 «المنتهية»)، ووثائق المتقدم مهند
 *  مرفوعة حديثاً بانتظار فحصها في A-03. */
export const ADMIN_DOCS: readonly AdminDoc[] = [
  { driverId: 'D-1042', kind: 'الهوية', expiresOn: '2027-06-01T00:00' },
  { driverId: 'D-1042', kind: 'رخصة القيادة', expiresOn: '2026-12-10T00:00' },
  { driverId: 'D-1042', kind: 'إثبات المركبة', expiresOn: '2027-03-01T00:00' },
  { driverId: 'D-1055', kind: 'الهوية', expiresOn: '2026-11-20T00:00' },
  { driverId: 'D-1055', kind: 'رخصة القيادة', expiresOn: '2027-01-15T00:00' },
  { driverId: 'D-1061', kind: 'الهوية', expiresOn: '2027-11-26T00:00' },
  { driverId: 'D-1061', kind: 'رخصة القيادة', expiresOn: '2027-11-26T00:00' },
  { driverId: 'D-1061', kind: 'إثبات المركبة', expiresOn: '2027-11-26T00:00' },
  /* يزن (طابور السوق — نموذج DRIVERS): وثائقه الثلاث المرفوعة بتقديمه،
   *  سارية بعيدة فلا تدخل مراقبة A-12، وتُفحص في A-03. */
  { driverId: 'yazan', kind: 'الهوية', expiresOn: '2027-05-01T00:00' },
  { driverId: 'yazan', kind: 'رخصة القيادة', expiresOn: '2027-05-01T00:00' },
  { driverId: 'yazan', kind: 'إثبات المركبة', expiresOn: '2027-05-01T00:00' },
];

/** وثائق سائق بعينه بترتيب D-02.3 (الهوية ثم الرخصة ثم الإثبات). */
export function docsOfDriver(driverId: string, docs: readonly AdminDoc[] = ADMIN_DOCS): readonly AdminDoc[] {
  const order: Record<AdminDoc['kind'], number> = { الهوية: 0, 'رخصة القيادة': 1, 'إثبات المركبة': 2 };
  return docs.filter((d) => d.driverId === driverId).sort((a, b) => order[a.kind] - order[b.kind]);
}

/** طرف معلَّم في الإشارات المتكررة (A-11) — سائق أو مشروع. */
export interface AdminSignal {
  /** مفتاح الطرف: 'D-1055' للسائق، أو ProjectId للمشروع. */
  ref: string;
  kind: 'driver' | 'project';
  /** عدد الإشارات خلال 30 يوماً. */
  signals: number;
  /** عدد حجوزاته في الفترة نفسها — إلى جانب الإشارات (ر-أ5). */
  bookings: number;
}

/** الإشارات المتكررة (ر-أ5): سائد بثلاث إشارات مقابل 11 حجزاً، ومشروع
 *  حلويات الريف بإشارتين مقابل 6 حجوزات. */
export const ADMIN_SIGNALS: readonly AdminSignal[] = [
  { ref: 'D-1055', kind: 'driver', signals: 3, bookings: 11 },
  { ref: 'reef', kind: 'project', signals: 2, bookings: 6 },
];

/** طلبات «أريد سائقاً لهذا الطريق» مجمّعة بالطريق (A-13/ر-أ9). */
export interface RoadRequest {
  /** المحافظة التي يبدأ منها الطريق. */
  from: string;
  /** المحافظة التي ينتهي إليها. */
  to: string;
  /** عدد الطلبات على هذا الطريق. */
  count: number;
  /** آخر تاريخ طلب (ISO محلي). */
  lastAt: string;
  /** أيام الأسبوع المطلوبة. */
  days: readonly string[];
}

export const ROAD_REQUESTS: readonly RoadRequest[] = [
  { from: 'عمّان', to: 'الزرقاء', count: 4, lastAt: '2026-11-26T09:30', days: ['السبت', 'الثلاثاء'] },
  { from: 'الزرقاء', to: 'إربد', count: 2, lastAt: '2026-11-25T14:00', days: ['الخميس'] },
];
