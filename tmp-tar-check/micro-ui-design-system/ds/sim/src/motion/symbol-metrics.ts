/**
 * motion/symbol-metrics.ts — هندسة الرمز التي كانت في tokens.ts المكتوب
 * باليد. بعد A8 (F5.4) صار tokens.ts مولَّداً من tokens.json ولا يحمل إلا
 * الرموز، فانتقلت الثوابت غير الرمزية هنا — ملف عادي يستورد من المولَّد:
 *
 *  - MOTION_SYMBOL_U: وحدة الرمز U = 64 (قرار المالك)، فالحد الأقصى
 *    للإزاحة نصفها = 32 (MOTION.brand['offset-max']).
 *  - MICRO_SYMBOL_SIZE: مقاسا `MicroSymbol` — من `MOTION_EXTRAS` نفسها
 *    (`size.micro-symbol` في tokens.json).
 *  - BRAND_FLIGHT_START (م1 — تشخيص الهاتف 0.3.13 — ح32-ج): بداية الطيران
 *    بعد اكتمال الالتئام، مشتقة من الرموز لا قيمة خام: الانفصال + آخر
 *    تأخير انضمام (module-right) + مدة الانضمام = 240 + 160 + 240 = 640 —
 *    لا `flight` (360، وهي مدة الطيران نفسها) كما كان يقيس خطأً سابقاً.
 */
import { MOTION, MOTION_EXTRAS } from './tokens';

/** وحدة الرمز U = 64 (قرار المالك). */
export const MOTION_SYMBOL_U = 64;

/** مقاسا `MicroSymbol` (size.micro-symbol). */
export const MICRO_SYMBOL_SIZE = MOTION_EXTRAS['size.micro-symbol'] as { sm: 28; lg: 96 };

/** ح32-ج: بداية الطيران بعد اكتمال الالتئام (مشتقة، لا قيمة خام). */
export const BRAND_FLIGHT_START =
  MOTION.brand['first-launch'].split.ms
  + MOTION.brand['first-launch'].join.delay.right
  + MOTION.brand['first-launch'].join.ms;
