import type { SVGProps } from 'react';
import type { IconSize } from '../tokens/tokens';
export interface MoneyBetweenIconProps extends Omit<SVGProps<SVGSVGElement>, 'children' | 'width' | 'height'> {
    /** 28 = rows/sheets (size.icon-movement) · 24 = the two tiles · 20 = LinkedObjects (القرار 85 §3). */
    size?: IconSize;
}
export declare function MoneyBetweenIcon({ size, className, ...rest }: MoneyBetweenIconProps): import("react").JSX.Element;
