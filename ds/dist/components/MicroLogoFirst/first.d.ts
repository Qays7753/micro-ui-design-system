/** نهاية الحركة. بعدها ينكشف الاسم في الشاشة الأولى. */
export declare const FIRST_END: number;
export interface FirstParts {
    layer: HTMLElement;
    page: HTMLElement;
    symbol: SVGSVGElement;
    english: HTMLElement;
    arabic: HTMLElement;
}
/** يرسم اللحظة t. target هو الشعار الثابت في الشاشة الأولى. */
export declare function drawFirst(t: number, el: FirstParts, target: DOMRect): void;
/** wait: مخفي حتى تصل الحركة. in: ينكشف اسمه. still: ظاهر بلا حركة. */
export declare function markTarget(target: HTMLElement, state: 'wait' | 'in' | 'still' | null): void;
