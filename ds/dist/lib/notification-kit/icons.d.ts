/** notification-kit/icons.tsx — أيقونات Phosphor المستعملة في الإشعارات. الأختام bold، والباقي regular. */
export type NotificationStamp = 'truck' | 'check' | 'x' | 'tag' | 'clock';
export type NotificationIcon = 'flag' | 'prohibit' | 'steering-wheel' | 'user' | 'bell' | 'wifi-slash';
declare const ICONS: Readonly<Record<NotificationIcon | 'caret-left' | 'arrow-right' | 'clock' | 'result', string>>;
export declare function StampGlyph({ name, className }: {
    name: NotificationStamp;
    className?: string;
}): import("react").JSX.Element;
export declare function KitGlyph({ name, className }: {
    name: keyof typeof ICONS;
    className?: string;
}): import("react").JSX.Element;
export {};
