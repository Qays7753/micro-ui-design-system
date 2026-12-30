/**
 * AskConsent.types.ts — إذن إرسال سؤال إلى المساعد الذكي (MICRO-R8، القسم 3).
 * يُري المستخدم ما يُرسل حرفياً، وما لا يُرسل. لا يرسل بنفسه: التطبيق يرسل.
 */
import type { HTMLAttributes, Ref } from 'react';
export interface AskConsentProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'onChange'> {
    /** نص السؤال كما كتبه المستخدم. */
    value: string;
    /** المستخدم عدّل السؤال قبل إرساله. */
    onChange: (value: string) => void;
    /** «أرسل السؤال»: موافقة تبقى حتى يوقفها المستخدم. يصل النص بعد حذف الفراغ من طرفيه. */
    onSend: (value: string) => void;
    /** «لا ترسل». */
    onRefuse: () => void;
    /** يُرسل الآن: الزران لا يعملان. */
    busy?: boolean;
    ref?: Ref<HTMLDivElement>;
}
