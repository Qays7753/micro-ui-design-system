/** HelpPage.types.ts — صفحة «المساعدة» (MICRO-HELP-PHOTO-INSTALL-1.0 §1). */
import type { HTMLAttributes } from 'react';

export interface HelpPageItem {
  /** السؤال بكلمات الناس. */
  readonly q: string;
  /** الجواب الذي يُفتح في مكانه. */
  readonly a: string;
}

export interface HelpPageProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** عنوان بطاقة «اسأل مايكرو» وسطرها الثاني. */
  askTitle: string;
  askCaption: string;
  /** ضغط البطاقة: يفتح المحادثة عند المضيف. */
  onAsk: () => void;
  /** عنوان قسم الأسئلة. */
  questionsTitle: string;
  /** الأسئلة بترتيب المضيف. */
  items: readonly HelpPageItem[];
  /** السؤال المفتوح أول ما تُعرض الصفحة: رقمه (الافتراضي 2 — الثالث)، أو null فتُغلق كلها. */
  defaultOpen?: number | null;
  /** عنوان قسم التواصل وصفّه. */
  contactTitle: string;
  contactLabel: string;
  contactCaption: string;
  /** ضغط صف التواصل: يبلّغ المضيف ولا يفتح شيئاً هنا. */
  onContact: () => void;
}
