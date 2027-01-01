/**
 * @micro/ds — public entry (batch 1 foundations: tokens, fonts, icons,
 * Arabic i18n and shared logic). Components arrive from S3 (plan section 4).
 *
 * The CSS import keeps `dist/styles.css` in sync with the JS entry; apps that
 * prefer explicit CSS can import '@micro/ds/styles.css' instead.
 */
import './styles.css';

export * from './tokens/tokens';
export * from './i18n/ar';
export * from './i18n/plural';
export * from './i18n/time';
export * from './lib';
export * from './icons';
export * from './components/Money';
export * from './components/MoneyQuad';
export * from './components/AmountVisibilityToggle';
export * from './components/Checkbox';
export * from './components/Radio';
export * from './components/Toggle';
export * from './components/SearchField';
export * from './components/TextArea';
export * from './components/AmountField';
export * from './components/AmountKeypad';
export * from './components/MovementTypeControl';
export * from './components/QuantityStepper';
export * from './components/DateQuickChips';
export * from './components/TimePicker';
export * from './components/DurationPicker';
export * from './components/PeriodSwitcher';
export * from './components/MonthGrid';
export * from './components/DatePicker';
export * from './components/PartyPicker';
export * from './components/FundPicker';
export * from './components/PhotoUploader';
export * from './components/VoiceInput';
export * from './components/SlideToConfirm';
export * from './components/PriceTierBuilder';
export * from './components/KeyValueList';
export * from './components/BeforeAfter';
export * from './components/DataTable';
export * from './components/Disclosure';
export * from './components/ActivityLog';
export * from './components/LinkedObjects';
export * from './components/ErrorState';
export * from './components/PermissionNotice';
export * from './components/ObjectSheet';
export * from './components/GoogleSignInSlot';
export * from './components/LockedDetails';
export * from './components/NotificationCenter';
export * from './components/GuestShell';
export * from './lib/format-time';
export * from './lib/format-duration';
export * from './lib/format-period';
export * from './lib/normalize-amount';
export * from './lib/money-icons';
export * from './components/StatusBadge';
export * from './components/EntityMark';
export * from './components/Button';
export * from './components/IconButton';
export * from './components/TextField';
export * from './components/SegmentedControl';
export * from './components/StepList';
export * from './components/StartCard';
export * from './components/StartArt';
export * from './components/PhotoCrop';
export * from './components/FilterChips';
/* micro-r7/3-10-search (MICRO-R7 — النسخ أولاً): «حدّد بحثك» —
 * FilterBar فوق النتائج، وFilterGroup وFilterRow داخل صفحة الخيارات. */
export * from './components/SearchFilters';
export * from './components/Surface';
export * from './components/Well';
export * from './components/Section';
export * from './components/Tile';
export * from './components/HeroSurface';
export * from './components/ObjectRow';
export * from './components/ObjectCard';
export * from './components/Metric';
export * from './components/MetricSmall';
export * from './components/Sheet';
export * from './components/SidePanel';
export * from './components/ConfirmSheet';
export * from './components/ActionBar';
export * from './components/AskButton';
export * from './components/NotificationsButton';
/* micro-r5/2-notifications-search (القرار 91 — النسخ أولاً): إشعارات
 * 0.21.0 الخمسة: الصفحة والصف والبطاقة والجرس ومربع بحث الصفحة.
 * kit الإشعارات (lib/notification-kit) داخلي كchart-kit: تستهلكه
 * المكوّنات وحدها ولا يُصدّر من الجذر. */
export * from './components/NotificationsBell';
export * from './components/NotificationBanner';
export * from './components/NotificationRow';
export * from './components/NotificationsPage';
export * from './components/PageSearch';
export * from './components/ProjectSwitcher';
export * from './components/ContextBar';
export * from './components/TabBar';
export * from './components/PageHeader';
export * from './components/SaveState';
export * from './components/Toast';
export * from './components/ToolRow';
/* ROUND-FIX §9 (أمر المالك 31/12/2026): الأشكال المعتمدة التي كانت رسومًا في
 * المحاكي تدخل المكتبة — سطر المكان في صف السوق (الوكيل الأول). */
export * from './components/ListingHeader';
export * from './components/PlaceLine';
export * from './components/SellerLine';
export * from './components/ResultLine';
export * from './components/InlineBanner';
export * from './components/EmptyState';
export * from './components/Skeleton';
/* R6 (القرار 93): حركة شعار مايكرو — نسخ حرفي من مرجع المنسق في
 * docs/design-system/micro-r6؛ الثلاثة (MicroLogo وTip وWrite) ومعها
 * captureMicroLogo وأنواعها، والحساب كله في src/lib/micro-logo. */
export * from './components/MicroLogo';
/* MICRO-R7 (micro-r7/4/01-logo-first §2، موافقة 27/12): حركة الشعار في
 * أول دخول بعد التثبيت — نسخ حرفي من مرجع المنسق؛ المكوّن والجدول في
 * first.ts والاسم الإنجليزي حرفاً بحرف في english.ts، والحساب كله في
 * lib/micro-logo الموجودة. */
export * from './components/MicroLogoFirst';
/* Domains (plan B, stage 5) — agent-2 components, one linking line (PLAN-B). */
export * from './domains';

export * from './components/QuickActions';
export * from './components/ChoiceGrid';
export * from './components/NameField';
export * from './components/DateLine';
export * from './components/LineItemRow';
export * from './components/ReviewCard';
/* MICRO-R7 (الأساس، 06-rows §2): الاسم الذي يبقى على سطر واحد ويمشي إن
 * طال — طابور واحد لكل الشاشة، في lib/slide-name. */
export * from './components/SlideName';
/* MICRO-R7 (النقطة 5، 05-needs-you): بطاقة «يحتاجك» — الأهم أولاً كبيراً
 * ومعه زر الفعل نفسه، ثم صفّان من ترتيب الصفوف (06). */
export * from './components/NeedsYou';
/* A10 (Decision 43, F5.6.1) — the motion addendum's app-facing tools: the
 * §2.2 «(الاثنان)» contract gives the app the presence state machine (the
 * entering/leaving hold with the undo paint) to compose with the presence
 * props on the list elements; the FLIP itself rides the Surface `flip`
 * prop and the landed light rides the `landed` props. */
export { usePresence, PRESENCE_ENTER_TOTAL, PRESENCE_LEAVE_MS } from './motion/use-presence';
export type { PresenceState, PresenceApi, PresenceOpts } from './motion/use-presence';
/* 120 (نمط #34): درع النقرة المصنّعة على طبقات دخول الشاشات — كروميوم
 * يولّد بعد كل لمسة نقرة تلحقها، ولمسة الشاشة الخارجة تصل نقرتها على
 * الطاشة الداخلة فتفتح ما تحتها. الدرع يبتلع كل نقرة بلا زوج هبوطها
 * على طبقتها (نمط شواهد Sheet #17 محصوراً بالطبقة). */
export { useGhostClickShield } from './motion/use-ghost-click-shield';
/* ح38 (جرد النقل — الجزء 5ج): خطاف سحب صف الإجراء المكشوف — انقل كما هو
 * من المحاكاة (كان ds/sim/src/motion/useSwipeAction.ts)؛ قاعدة الإفلات
 * §3.5-3 معه في motion/motion-math لأنه اعتماده الوحيد في المكتبة.
 * عقد الواجهة نفسه: translateX وactionOpacity وsettle وactionPress
 * وrowPress — المستدعي يكتب transition بقاعدة الإفلات (micro). */
export { useSwipeAction, swipeTransitionStyle } from './motion/use-swipe-action';
export type { SwipeActionOptions, SwipeBindings } from './motion/use-swipe-action';
export { releaseDuration } from './motion/motion-math';
export type { ReleaseInput } from './motion/motion-math';
