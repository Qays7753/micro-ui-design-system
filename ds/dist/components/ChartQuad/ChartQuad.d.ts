import type { ChartQuadProps } from './ChartQuad.types';
import './ChartQuad.css';
/**
 * قرار القائمة (نقي وقابل للاختبار): لا يبقى للعمود أثر مرئي في
 * خلية (أقل عمود = عُشر عرضها) حين تتسع حصة النص لرقمها.
 */
export declare function quadTextCramped(cellW: number, zoneW: number, gap: number): boolean;
export declare function ChartQuad({ title, center, items, hidden, hiddenLabel, missingLabel, className, ref, ...rest }: ChartQuadProps): import("react").JSX.Element;
