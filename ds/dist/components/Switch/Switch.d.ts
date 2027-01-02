/**
 * Switch.tsx — زر التشغيل والإطفاء (design-kit/1-toggle — القرار 91:
 * النسخ أولاً).
 *
 * - مسار 52×32 كامل الاستدارة: متوقف بحدّ رمادي فوق السطح، ومشغّل
 *   ممتلئ بالبترولي. الكرة 24 تبدأ صغيرة (16 بصرياً) ورمادية عند
 *   البداية، وتنتهي بيضاء كبيرة وفيها ✓ (مقروء بلا ألوان من موضعها).
 * - الضغط يكبّر الكرة تحت الإصبع ويغيّر خلفية المسار للحظة الضغطة.
 * - ينتظر الحفظ: الكرة واقفة وفيها دولاب يدور (والحفظ يجري فعلاً —
 *   النموذج لا يعطّل الزر أثناء الانتظار).
 * - المعطّل رمادي كله، والمشغّل المعطّل رمادي بمقبض أبيض و✓ باهت.
 * - المدخل الحقيقي role="switch" مخفي بصرياً، والملصق الجذري هو منطقة
 *   اللمس — بلا جافاسكربت يعمل النموذج بهذا العقد نفسه (input:checked
 *   + المسار).
 */
import type { SwitchProps } from './Switch.types';
import './Switch.css';
/**
 * SwitchDrawing — the drawing itself (1-toggle §4: «هذه هي رسمته التي
 * يحملها»): the track + the thumb + the check, ONE markup and ONE CSS
 * (Switch.css) for the standalone Switch and Toggle's row button alike.
 * Exported so Toggle composes it instead of copying the tree: the import
 * carries Switch.css into every graph that builds either control — the
 * library's dist, the lab, the standalone and the simulation build — so
 * the row's switch and the standalone switch can never fall apart.
 * The caller keeps the model's contract: the real input directly
 * precedes this track (input:checked + .mds-switch-track).
 */
export declare function SwitchDrawing(): import("react").JSX.Element;
export declare function Switch({ selected, busy, disabled, onChange, switchLabel, className, id, style, ref, ...rest }: SwitchProps): import("react").JSX.Element;
