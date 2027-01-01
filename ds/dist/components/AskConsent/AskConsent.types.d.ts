/**
 * AskConsent.types.ts — بطاقة «اسأل» التي تسأل قبل أن يخرج شيء أو يُحفظ شيء.
 *
 * MICRO-R8، القسم 3: إذن إرسال سؤال واحد (`question`).
 * ASK-2 (الدفعة 2): إذن المساعد الذكي (`assistant`)، و«هل أتذكّر هذا؟»
 * (`remember`)، و«أرسل السؤال لتحسين مايكرو» (`improve`). الشكل واحد: ماذا
 * سيُرسل أو يُحفظ حرفياً، ثم سطر يشرح، ثم زران.
 * شكل فقط: لا ترسل ولا تحفظ. التطبيق يفعل، ويرجع بـ`state`.
 */
import type { HTMLAttributes, Ref } from 'react';
export interface AskConsentProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'onChange'> {
    /** `question` القديم، ويُحذف حين تنتقل المحاكاة إلى `assistant`. */
    variant?: 'question' | 'assistant' | 'remember' | 'improve';
    /** النص الذي سيُرسل أو يُحفظ، حرفياً. لا يُستعمل مع `assistant`. */
    value?: string;
    /** المستخدم عدّل النص. بلا هذا الفعل لا يظهر «عدّل». */
    onChange?: (value: string) => void;
    /** الموافقة. يصل النص بعد حذف الفراغ من طرفيه. */
    onSend: (value: string) => void;
    /** الرفض. */
    onRefuse: () => void;
    /** يُرسل أو يُحفظ الآن: الزران لا يعملان. */
    busy?: boolean;
    /** مع `remember` و`improve`: `failed` لم يكتمل، و`done` تم، فتصير البطاقة
     *  سطراً. و`full` مع `remember`: القائمة وصلت إلى `max`، فالزر يفتحها. */
    state?: 'idle' | 'failed' | 'done' | 'full';
    /** مع `full`: أكبر عدد يتذكّره المساعد لكل مشروع. */
    max?: number;
    /** مع `full`: يفتح «ما يتذكّره المساعد» للمشروع نفسه. */
    onOpen?: () => void;
    /** مع `remember`: لمن عنده أكثر من مشروع. يقول لأي مشروع يُحفظ. */
    projectName?: string;
    /** مع `remember` بعد `done`: «تراجع». */
    onUndo?: () => void;
    /** مع `assistant`: وافق سابقاً على إرسال أقل، فيُقال له لماذا نسأله ثانية. */
    returned?: boolean;
    ref?: Ref<HTMLDivElement>;
}
