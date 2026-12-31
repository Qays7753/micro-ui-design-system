/**
 * StepList.types.ts — props of the numbered onboarding steps
 * (micro-final/2-start §11.1, Decision 87 — the «0.21.0» batch).
 *
 * A vertical numbered list for the start journey's how-to screens
 * (J04 «أنشئ حساب Google», J16 «افتح مايكرو في متصفحك»): one step
 * per line — a 32 circle in brand-anchor carrying its Rubik number,
 * the step's words beside it (body 16), and a hairline connecting a
 * step to the one after it. Steps carry a state: `done` (numbered
 * circle with a settled look), `now` (the live one), `next` (still
 * to come, quieter). The words never number themselves — the circle
 * is the number, so a screen reader hears «الخطوة 2: …».
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';

/** One step's state through the journey (§11.1 «بحالات»). */
export type StepListStepState = 'done' | 'now' | 'next';

export interface StepListStep {
  /** The step's words from the app («افتح متصفحك واكتب micro.iq»). */
  label: string;
  /* conf98 رحلة الدخول (جولة التطابق، نموذج 2-start J04/J09/J16):
   * سطر ثانٍ تحت كلمات الخطوة، لا «—» داخل السطر. المتروك بلا
   * قيمة لا يرسم شيئًا — كل الاستعمالات القائمة كما هي. */
  line?: string;
  /** MICRO-R8: ما يُفعل في هذه الخطوة (زر أو حقل). يظهر تحتها وهي `now` فقط. */
  content?: ReactNode;
  /** جولة الإصلاح (R3/8 — design-kit/10-help-photo-install ‏.sp): صورة الزر
   *  الذي سيضغطه المستخدم في هذه الخطوة، أيقونة 24 على ميدالية 44 في طرف
   *  السطر. حين تحمله أي خطوة صار بين السطور فاصل شعري (النموذج نفسه). */
  trailing?: ReactNode;
  /** `done` | `now` | `next` — defaults to `next`. */
  state?: StepListStepState;
}

export interface StepListProps extends Omit<HTMLAttributes<HTMLOListElement>, 'children'> {
  /** The steps in order; the circle's number is the list position. */
  items: readonly StepListStep[];
  /** The list's name for screen readers («خطوات إنشاء الحساب»). */
  label: string;
  /* conf98 جولة التطابق (نموذج J09): علامات بدل الأرقام —
   * ✓ خضراء للمنجزة، ونقطة تراكوتا للحالية، ودائرة فارغة
   * للقادمة. الافتراضي false: أرقام كما في J04/J16. */
  marks?: boolean;
  /** 276/2: `md` (الافتراضي — الدائرة 28 والفجوة 12 وخط النص) · `lg` —
   *  قائمة شاشات رحلة الدخول المرقّمة (نموذج J04/J16): الدائرة
   *  `size.circle-step` (32) ورقمها بخط العرض، والفجوة 14، والتسمية
   *  أعلى 4 بلا أسفل، والعنوان والسطر بخط العرض. العلامات (الحالات)
   *  تبقى 28 في الحجمين. */
  size?: 'md' | 'lg';
  /** MICRO-R8: خطوات تُعمل في مكانها: المكتملة ✓ خضراء، والحالية رقم ممتلئ ومعها فعلها، والقادمة رقم بإطار. */
  tasks?: boolean;
  /** React 19 ref-as-prop on the root element. */
  ref?: Ref<HTMLOListElement>;
}
