/**
 * NotificationRow.types.ts — إشعار واحد.
 * النموذج المعتمد: MICRO-R4، ‏1-notifications (N03 إلى N09، وN13، وN15).
 */
import type { LiHTMLAttributes, Ref } from 'react';
import type { NotificationMediaData, NotificationSentence, NotificationStamp } from '../../lib/notification-kit/index';
/** زر داخل الإشعار. وجوده معناه: ينتظر منك. */
export interface NotificationRowAction {
    id: string;
    /** النص، ومبلغه إن وُجد: `['وافق بـ ', { amount: '4' }]`. */
    text: NotificationSentence;
    /** `main`: الممتلئ. و`quiet`: الرمادي. */
    tone: 'main' | 'quiet';
}
/** بيانات الإشعار. النصوص كلها جاهزة من التطبيق. */
export interface NotificationData {
    id: string;
    media: NotificationMediaData;
    /** الختم على زاوية الصورة: نوع الخبر. */
    stamp?: NotificationStamp;
    /** الجملة. الفعل أولاً. */
    text: NotificationSentence;
    /** السطر تحتها: المنتج أولاً، ثم المكان أو الموعد. */
    context?: string;
    /** «الآن»، «قبل 10 دقائق»، «1:15 م»، «24/11». */
    time: string;
    /** غير مقروء: النقطة، والجملة أعرض. */
    unread?: boolean;
    /** المهلة: «ينتهي بعد 50 دقيقة». تختفي بعد القرار. */
    due?: string;
    /** حتى اثنين. */
    actions?: readonly NotificationRowAction[];
    /** أزرار بديلة حين تُخفى المبالغ: «افتح العرض» مكان «وافق بـ 4 د». */
    actionsWhenHidden?: readonly NotificationRowAction[];
    /** بعد القرار: «وافقت. تأكد الحجز.». تحل محل الأزرار. */
    result?: string;
    /** ما كان يفتحه حُذف: السطر باهت. */
    gone?: boolean;
}
export interface NotificationRowProps extends Omit<LiHTMLAttributes<HTMLLIElement>, 'children' | 'onSelect'> {
    item: NotificationData;
    /** كلمة قبل الجملة لقارئ الشاشة، لغير المقروء. الافتراضي «جديد». */
    unreadLabel?: string;
    /** لقارئ الشاشة مكان المبلغ المخفي. الافتراضي «المبلغ مخفي». */
    hiddenLabel?: string;
    /** إخفاء المبالغ. */
    hidden?: boolean;
    /** بلا إنترنت: الأزرار لا تعمل. والإشعار يُفتح. */
    offline?: boolean;
    /** رجعت إليه من شاشته: يضيء ثم يهدأ. */
    returned?: boolean;
    /** ضغط الإشعار نفسه. يُرسل للمحذوف أيضاً: التطبيق يقول إنه لم يعد موجوداً. */
    onOpen: (id: string) => void;
    /** ضغط زر. القرار والحفظ والتراجع في التطبيق، ثم يعود `result`. */
    onAction?: (id: string, actionId: string) => void;
    /** React 19: المرجع خاصية، على الجذر. */
    ref?: Ref<HTMLLIElement>;
}
