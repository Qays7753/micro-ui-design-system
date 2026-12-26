import type { SVGProps } from 'react';
export interface AskSymbolIconProps extends Omit<SVGProps<SVGSVGElement>, 'children' | 'width' | 'height'> {
    /** 24 = AskButton's bar tile (size.icon-24, MAIN-SCREENS-1.1 §1.2) · 28 = standalone (size.ask-symbol) · 16 = inline before answers (size.ask-symbol-inline) · 48 = the empty conversation's centered welcome (size.empty-mark, القرار 75ز1) · 64 = the ask landing's centered symbol (MICRO-ASK-CHAT-1.0 §2.2, 0.20.0). */
    size?: 16 | 24 | 28 | 48 | 64;
}
export declare function AskSymbolIcon({ size, className, ...rest }: AskSymbolIconProps): import("react").JSX.Element;
