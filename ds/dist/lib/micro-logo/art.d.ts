export declare function SymbolSvg({ size, unread, className }: {
    size: number;
    unread?: boolean;
    className?: string;
}): import("react").JSX.Element;
export declare function LetteringSvg(): import("react").JSX.Element;
/** مكان الرمز داخل لوحة الشعار بعرض width. box: مقاس رسمه بعدد صحيح،
 *  فلا يقرّبه المتصفح، والباقي بالتكبير. */
export declare function symbolInLockup(width: number): {
    x: number;
    y: number;
    size: number;
    box: number;
};
/** الشعار كاملاً، ساكناً: الاسم والرمز في مكانيهما. */
export declare function LockupArt({ width, children }: {
    width: number;
    children?: React.ReactNode;
}): import("react").JSX.Element;
