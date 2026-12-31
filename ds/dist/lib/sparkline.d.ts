export interface SparkGeometry {
    points: string;
    endX: number;
    endY: number;
}
/** The sparkline's vertical scale — لوحة المؤشرات §2.1/§2.4:
 *  'period' (الافتراضي، سلوك اليوم): من أدنى قيمة في الفترة إلى
 *  أعلاها — رصيدك يتغير قليلاً فيقول الخط شيئاً (§2.4)؛
 *  'zero' — من صفر إلى أعلى القيم: «قاعدة المقارنة صادقة» في مبيعات
 *  اليوم، فيوم بلا مبيعات يلامس القاعدة (§2.1)، وسلسلة كلها صفر تظل
 *  على القاعدة. */
export type SparkBaseline = 'period' | 'zero';
/** Map the series into the 80×height viewBox: x 4→76, y inverted inside the
 *  pad (a rising value climbs), a flat series centered, a single value at
 *  the line's end. */
export declare function sparkGeometry(values: readonly number[], height: number, baseline?: SparkBaseline, scale?: {
    min: number;
    max: number;
}): SparkGeometry;
export interface SparklineSvgProps {
    values: readonly number[];
    /** Class on the polyline — the caller's CSS colors and strokes it. */
    lineClassName: string;
    /** Class on the endpoint dot — fill for the fixed mode, stroke for the
     *  stretched mode (the round cap IS the dot there). */
    dotClassName: string;
    /** Hidden amounts: draw neither line nor dot (the slot stays, 23.22). */
    hidden?: boolean;
    /** Rendered height in px (the viewBox height follows it): the tile's 24
     *  or the hero's 32 (size.hero-sparkline-height, 1.7 ت2). */
    height?: number;
    /** Stretch to the container's full width (the hero's full-content-width
     *  line, 1.7 ت2.4). */
    fullWidth?: boolean;
    /** The stretched dot's diameter in px (the strokeWidth of the
     *  zero-length round-capped path): the hero passes
     *  size.chart-now-point (ق4 of VISUAL-REVIEW-1.0 — the one «now» point
     *  at its own size); the default stays the tile's dot-signal. */
    dotSize?: number;
    /** لوحة المؤشرات §2.1/§2.4 — مقياس الخط العمودي: 'period' (أدنى
     *  الفترة، الافتراضي والسلوك القائم في كل مكان) أو 'zero' (من صفر —
     *  قاعدة المقارنة الصادقة لمبيعات اليوم). */
    baseline?: SparkBaseline;
    /** ROUND-FIX ب4 (4-dashboard §4.1): a SHARED vertical scale for lines
     *  that are drawn together (the period and the previous period) — the
     *  minimum and maximum of all their values; omitted, each line scales
     *  to itself as before. */
    scale?: {
        min: number;
        max: number;
    };
}
export declare function SparklineSvg({ values, lineClassName, dotClassName, hidden, height, fullWidth, dotSize, baseline, scale, }: SparklineSvgProps): import("react").JSX.Element;
