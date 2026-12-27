import type { QuickActionsProps } from './QuickActions.types';
import './QuickActions.css';
/** MARKET 2.1.2 + أمر «مراجعة الهاتف الحقيقي» (البند 136): قرار انهيار
 * شبكة الأقسام (rows=2) دالة نقية في مدخلاتها وحدها (اختبارية
 * بالأرقام المقيسة). الحالة المستقرة صفان × ceil(n/2) عموداً،
 * والانهيار إلى عمودين فقط حين (1) لا يتسع أعرض اسم مختصر فعلاً في
 * بلاطة عمود الصف بسطرين — عرضه بلا لفّ أوسع من ضعف المتاح فتنقص
 * «…» (وهو معنى «نحو 200%»: الأسماء لا تتسع)، أو (2) حين يكسر العمود
 * أرضية اللمس size.touch-min (عمود أضيق من 48 لا يُلمس). مدخلات
 * القرار كله عروضٌ لا يغيرها القرار نفسه — نقطة ثابتة لا تتأرجح
 * (بمعنى #35). مسار rows=1 (1.1) وعتبته size.quick-action-min
 * لا يدخل هنا إطلاقاً. */
export declare function categoriesCollapse(input: {
    container: number;
    perRow: number;
    nTiles: number;
    gap: number;
    padInline: number;
    touchMin: number;
    widestLabel: number;
}): boolean;
export declare function QuickActions({ items, layout, label, maxVisible, moreLabel, rows, moreHref, art, onPress, className, id, style, ref, }: QuickActionsProps): import("react").JSX.Element | null;
