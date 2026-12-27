/**
 * NotificationsPage.types.ts — صفحة الإشعارات (N03 إلى N15).
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
import type { NotificationIcon } from '../../lib/notification-kit/index';
import type { NotificationData } from '../NotificationRow/index';
export interface NotificationsGroup {
    id: string;
    /** «اليوم»، «أمس»، «سابقاً». */
    title: string;
    /** الأحدث أولاً. مجموعة فارغة لا تظهر. */
    items: readonly NotificationData[];
}
/** بطاقة فوق القائمة: بلا إنترنت، أو إشعارات الهاتف مغلقة. */
export interface NotificationsNotice {
    id: string;
    icon: Extract<NotificationIcon, 'wifi-slash' | 'bell'>;
    title: string;
    text: string;
    /** زرها: «فعّلها». */
    actionText?: string;
}
export interface NotificationsPageProps extends Omit<HTMLAttributes<HTMLElement>, 'title' | 'children'> {
    /** «الإشعارات». */
    title: string;
    /** اسم زر الرجوع: «رجوع». */
    backLabel: string;
    /** نهاية الشريط: زر «اسأل» كما هو في مكتبتكم. */
    end?: ReactNode;
    /** `loading`: خمسة صفوف هيكل. و`empty`: رسم الجرس. */
    state?: 'ready' | 'loading' | 'empty';
    groups: readonly NotificationsGroup[];
    notices?: readonly NotificationsNotice[];
    /** بلا إنترنت: أزرار الإشعارات لا تعمل. والبطاقة من `notices`. */
    offline?: boolean;
    /** إخفاء المبالغ. */
    hidden?: boolean;
    /** عنوان أول مجموعة في الهيكل: «اليوم». */
    loadingTitle: string;
    /** «لا إشعارات بعد». */
    emptyTitle: string;
    /** سطر بحسب الدور: «هنا تصلك ردود السائقين، وأخبار التوصيل.» */
    emptyText: string;
    /** «اجعل الكل مقروءاً». يظهر حين يوجد اثنان غير مقروءين أو أكثر. */
    markAllText: string;
    /** بطاقة المضيف فوق القائمة قبل أول مجموعة: «رسالة الصباح»
     *  (micro-r4/1-notifications §9: «رسالة واحدة في الصباح» تفتح
     *  «مشروعي الآن» — لا تدخل القائمة ولا تعدّ الجرس). بلا عقدة لا
     *  شيء يُرسم — الشكل الحالي لا يتغير. */
    above?: ReactNode;
    /** زر يظهر حين يصل إشعار وأنت نازل: «إشعار جديد». */
    newItemText: string;
    /** آخر القائمة: «تبقى الإشعارات 30 يوماً». */
    footer: string;
    /** الإشعار الذي رجعت منه: يضيء ثم يهدأ. */
    returnedId?: string;
    /** لقارئ الشاشة. الافتراضي «جديد» و«المبلغ مخفي». */
    unreadLabel?: string;
    hiddenLabel?: string;
    onBack: () => void;
    onOpen: (id: string) => void;
    onAction?: (id: string, actionId: string) => void;
    onMarkAllRead?: () => void;
    onNoticeAction?: (id: string) => void;
    /** منطقة التمرير، ليحفظ التطبيق موضعها ويعيده إن أزال الصفحة. */
    scrollRef?: Ref<HTMLDivElement>;
    /** React 19: المرجع خاصية، على الجذر. */
    ref?: Ref<HTMLElement>;
}
