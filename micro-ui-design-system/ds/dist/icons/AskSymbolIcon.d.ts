import type { SVGProps } from 'react';
export interface AskSymbolIconProps extends Omit<SVGProps<SVGSVGElement>, 'children' | 'width' | 'height'> {
    /** 24 = AskButton's bar tile (size.icon-24, MAIN-SCREENS-1.1 §1.2) · 28 = standalone (size.ask-symbol) · 16 = inline before answers (size.ask-symbol-inline). */
    size?: 16 | 24 | 28;
}
export declare function AskSymbolIcon({ size, className, ...rest }: AskSymbolIconProps): import("react").JSX.Element;
