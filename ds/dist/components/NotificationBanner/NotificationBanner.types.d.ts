/**
 * NotificationBanner.types.ts — البطاقة النازلة من الأعلى (N16).
 * إشعار ينتظر منك وصل وأنت داخل مايكرو. بلا أزرار.
 */
import type { HTMLAttributes, Ref } from 'react';
import type { NotificationMediaData, NotificationSentence, NotificationStamp } from '../../lib/notification-kit/index';
export interface NotificationBannerItem {
    id: string;
    media: NotificationMediaData;
    stamp?: NotificationStamp;
    text: NotificationSentence;
    context?: string;
}
export interface NotificationBannerProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    /** الإشعار. `null`: لا بطاقة. إن تغيّر وهي ظاهرة تتبدل الجملة، ويبدأ العدّ من جديد. */
    item: NotificationBannerItem | null;
    /** إخفاء المبالغ. */
    hidden?: boolean;
    /** لقارئ الشاشة مكان المبلغ المخفي. الافتراضي «المبلغ مخفي». */
    hiddenLabel?: string;
    /** كم تبقى، بالميلي ثانية. الافتراضي 5000. */
    duration?: number;
    /** ضغطها. */
    onOpen: (id: string) => void;
    /** انتهى وقتها، أو سُحبت لأعلى. التطبيق يجعل `item` فارغاً. */
    onDismiss: (id: string) => void;
    /** React 19: المرجع خاصية، على الجذر. */
    ref?: Ref<HTMLDivElement>;
}
