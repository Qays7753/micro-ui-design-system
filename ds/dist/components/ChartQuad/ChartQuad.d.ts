import type { ChartQuadProps } from './ChartQuad.types';
import './ChartQuad.css';
/** The quarter's place between the circle's edge (0) and its largest radius
 *  (1), by the AREA rule of 4.3: radius = √(d² + (value ÷ largest) × (k² − d²)).
 *  0 = no quarter (zero or missing). */
export declare function quarterSize(value: number | null, largest: number, tier?: 0 | 1 | 2): number;
/**
 * قرار القائمة (نقي وقابل للاختبار): حين لا يبقى للربع سُمكه الأدنى
 * (حافة الدائرة + أقل سُمك ظاهر) بعد حصة النص — القائمة.
 */
export declare function quadTextCramped(cellW: number, zoneW: number, gap: number): boolean;
export declare function ChartQuad({ title, center, items, hidden, hiddenLabel, missingLabel, className, ref, ...rest }: ChartQuadProps): import("react").JSX.Element;
