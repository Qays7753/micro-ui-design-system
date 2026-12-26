/**
 * Switch.types.ts — زر التشغيل والإطفاء وحده (design-kit/1-toggle).
 * النموذج المعتمد: 1-toggle/index.html، القسمان 1 و2.
 *
 * الزر وحده بلا سطر: إن أردت الصف كاملاً فذلك Toggle — وهذه هي
 * رسمته التي يحملها. «زر تشغيل وإطفاء» لغويّاً لا «مبدّل» (لا تُبدّل
 * شيئاً: أنت تشغّل وتطفئ حسماً).
 */
import type { CSSProperties, LabelHTMLAttributes, Ref } from 'react';

export interface SwitchProps {
  /** مشغّل (مضبوط من التطبيق). */
  selected?: boolean;
  /** ينتظر الحفظ: الكرة واقفة وفيها دولاب يدور — والزر لا يتعطل. */
  busy?: boolean;
  /** يعطّل الزر (والسبب مكتوب عند المستهلك). */
  disabled?: boolean;
  /** اسم الزر لقارئ الشاشة حين يقف وحده («إشعارات الطلبات»)؛ داخل صفٍّ يسمّيه نص الصف. */
  switchLabel?: string;
  /** يطلق مع الحالة التالية. */
  onChange?: (selected: boolean) => void;
  /** React 19: المرجع خاصية، على الملصق الجذري. */
  ref?: Ref<HTMLLabelElement>;
  /** التمريرات القياسية. */
  className?: string;
  id?: string;
  style?: CSSProperties;
  /** سمات data-* تعبر الجذر (بوابات data-ds-check). */
  [key: `data-${string}`]: string | number | boolean | undefined;
}

// العقد الأصلي للمكون يمرر بقايا سمات الـlabel إن وجدت؛ لكن هذا المكون
// يعلن واجهته كاملة أعلاه — لا نستورد LabelHTMLAttributes في الواجهة
// ليبقى العقد صريحاً كما في النموذج.
export type { LabelHTMLAttributes };
