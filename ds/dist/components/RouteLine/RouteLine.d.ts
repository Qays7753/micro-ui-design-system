import type { RouteLineProps, RouteStop } from './RouteLine.types';
import './RouteLine.css';
/** د1's link: the precise point (lat,lng) when passed; the encoded
 *  textual query otherwise. */
export declare function mapsHref(stop: RouteStop): string;
export declare function RouteLine({ variant, from, to, progress, tone, driver, fullDayLabel, className, id, style, ref, ...rest }: RouteLineProps): import("react").JSX.Element;
