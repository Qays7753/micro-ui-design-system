/**
 * motion/useSwipeAction.ts — ح38 «السحب على صف الطلب» (§6.1 من مواصفة
 * مانج، جاءت مع القوائم M8/MC1).
 *
 * - **الالتقاط**: سحب أفقي يبدأ على الصف نحو البداية (اليمين في RTL)؛
 *   يُعد سحبًا حين تتجاوز الحركة `motion.swipe.slop` 8 و`|dx| ≥ 1.5 × |dy|`
 *   (`motion.swipe.axis-ratio`) — وإلا فالتمرير العمودي يأخذها. اللمس
 *   الذي يبدأ في أول `gesture.back-edge` 24 من اليمين يُتجاهل إن كان
 *   `useEdgeBack` مفعّلًا (حارس ح09).
 * - **المتابعة**: `translateX` = مسافة الإصبع 1:1 حتى `size.swipe-action`
 *   96؛ بعدها × `gesture.overdrag-factor` 0.25 وحدها بحد
 *   `gesture.overdrag-max` 24 — أقصى مسار 120.
 * - **الزر المكشوف**: opacity = المسافة ÷ 96.
 * - **الإفلات**: يُفتح (إلى 96) إن كانت المسافة ≥ 48 (open-ratio 0.5)
 *   أو السرعة ≥ 0.5px/ms (`motion.swipe.velocity`)؛ وإلا يُغلق إلى 0 —
 *   المدة بقاعدة الإفلات §3.5 (3) بـ`releaseDuration` وease.micro
 *   (الأداة نفسها التي سحبت الورقة في ح07).
 * - **صف واحد مفتوح**: فتح صف ثانٍ يغلق الأول (المفتوح محفوظ عند
 *   المستدعي بمعرّف الصف).
 * - **الضغط**: على الزر → `onAction` ثم يُغلق الصف؛ على الصف المفتوح →
 *   يُغلق فقط؛ على الصف المغلق → يمر للضغط العادي (onPress العادي).
 * - **المستويات**: السحب يتبع الإصبع في كل المستويات؛ مع تقليل الحركة
 *   الإكمال فوري بلا انتقال (§6.2-7) — و«بدون» يصفّر كل الانتقالات
 *   أصلاً عبر motion.css.
 *
 * منقول كما هو من المحاكاة (جرد النقل ح38 — TRANSFER-CLEANUP):
 * كانت `ds/sim/src/motion/useSwipeAction.ts` قبل الجزء 5ج.
 */
export interface SwipeActionOptions {
    /** يُطلق عند الضغط على الزر المكشوف — ثم يُغلق الصف (الورقة يفتحها المستدعي). */
    onAction: () => void;
    /** معرّف الصف المفتوح حاليًا (صف واحد في الصفحة — ح38 الممنوع). */
    openId: string | null;
    setOpenId: (id: string | null) => void;
    /** معرّف هذا الصف. */
    id: string;
    /** يتعطّل مع تعطيل الصف نفسه. */
    disabled?: boolean;
}
export interface SwipeBindings {
    translateX: number;
    actionOpacity: number;
    open: boolean;
    dragging: boolean;
    /** جولة الإتمام الجارية — المستدعي يكتب transition بهذه المدة. */
    settle: {
        to: number;
        dur: number;
    } | null;
    onPointerDown: (e: React.PointerEvent<HTMLElement>) => void;
    onPointerMove: (e: React.PointerEvent<HTMLElement>) => void;
    onPointerUp: (e: React.PointerEvent<HTMLElement>) => void;
    onPointerCancel: (e: React.PointerEvent<HTMLElement>) => void;
    /** ضغطة الزر المكشوف — تُمرَّر للزر الخلفي. */
    actionPress: () => void;
    /** ضغطة الصف (تُدمج مع onPress العادي: الصف المفتوح يُغلق أولاً). */
    rowPress: (normalPress: () => void) => void;
}
export declare function useSwipeAction({ onAction, openId, setOpenId, id, disabled }: SwipeActionOptions): SwipeBindings;
/** الستايل أثناء الإتمام: انتقال inline بقاعدة الإفلات بـmicro. */
export declare function swipeTransitionStyle(settle: {
    dur: number;
} | null): React.CSSProperties | undefined;
