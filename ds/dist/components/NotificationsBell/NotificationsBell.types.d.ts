/**
 * NotificationsBell.types.ts — الجرس في الشريط العلوي (N01).
 * مربع 40، وجرس 22، وعدد 18، ولمس 48.
 */
import type { ButtonHTMLAttributes, Ref } from 'react';
export interface NotificationsBellProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'type' | 'aria-label'> {
    /** ما وصل منذ آخر مرة فُتحت الإشعارات. ليس عدد غير المقروء. صفر: بلا عدد. */
    count: number;
    /** لقارئ الشاشة، جاهزاً: «الإشعارات، 3 جديدة»، أو «الإشعارات». */
    label: string;
    /** يهتز الجرس مرة كلما تغيّرت هذه القيمة: معرّف آخر إشعار وصل. لا يهتز عند الفتح الأول. */
    arrivalKey?: string | number;
    /** الضغط. التطبيق يفتح الصفحة، ويجعل `count` صفراً. */
    onPress: () => void;
    /** React 19: المرجع خاصية، على الزر. */
    ref?: Ref<HTMLButtonElement>;
}
