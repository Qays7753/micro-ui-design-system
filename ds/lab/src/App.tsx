/**
 * Lab App — one component page per S3 unit (plan S3, K27). So far: unit 1/4,
 * the Money page; unit 2/4, the AmountVisibilityToggle page (the lab's master
 * switch); StatusBadge and EntityMark join with their units.
 *
 * Structure rules the browser gates rely on (do not reorder lightly):
 * - The controls panel comes first, so every <button> sits inside the first
 *   viewport and ds-states can really press it; the two scale keys are the
 *   LAST buttons in DOM order (the 200% key reflows the page).
 * - Sections after the controls carry no interactive elements at all.
 * - The hidden-amounts demo nests its own AmountVisibilityProvider so
 *   `amount-hidden` probes exist at load whatever the master switch does.
 * - A permanently disabled control is never rendered in the lab: ds-states
 *   presses every visible button, and a disabled one shows no :active
 *   feedback by definition (23.24(15)) — the gate exercises the disabled
 *   look by toggling the native property instead.
 * - Only component/state names are shown (K32); all words come from the
 *   package dictionary, lab data comes from ./data (BRIEF 25).
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { GOVERNORATE_OPTIONS, DAY_OPTIONS, CAR_OPTIONS, CAR_TYPES, BRANCH_OPTIONS } from './filter-options';
import type { KeypadKey } from '@micro/ds';
import { RecordTable, ReviewQueueItem } from '@micro/ds';
import type { MovementTypeValue } from '@micro/ds';
import { IsolatedText, getMoneyTexts, formatMoney, AmountKeypad, ActionBar, AmountVisibilityProvider, BeforeAfter, AmountVisibilityToggle, DensityProvider, AskButton, AskSymbolIcon, BackIcon, BalanceRow, CalendarIcon, Button, Checkbox, CopyIcon, FavoriteIcon, RatingIcon, RouteIcon, AmountField, Radio, SearchField, TextArea, Toggle, ConfirmSheet, ContextBar, DangerIcon, DebtCard, DebtIcon, DeltaDownIcon, DeltaUpIcon, ArrowDownLeftIcon, ArrowUpRightIcon, EmptyState, EntityMark, FilterChips, StartArt, FundBankIcon, FundCashIcon, FundWalletIcon, HeroSurface, Switch, IconButton, InlineBanner, LinkedObjects, Metric, MetricSmall, MovementInIcon, MovementRow, MovementTypeControl, Money, MoneyBetweenIcon, MoneyInIcon, MoneyOutIcon, OrderIcon, QuantityStepper, DateQuickChips, DurationPicker, TimePicker, PeriodSwitcher, NavDeliveryIcon, NavFinanceIcon, NavMarketIcon, NavOrdersIcon, NavTodayIcon, PickerSteeringIcon, NotificationsButton, NotificationsBell, NotificationBanner, NotificationRow, NotificationsPage, PageSearch, ObjectCard, ObjectRow, PageHeader, ProjectSwitcher, RetryIcon, SaveState, Section, SelectedIcon, ProjectsBadgeIcon, ProfileIcon, ToolsCalcIcon, InstallFillIcon, ArrowNextIcon, InfoIcon, DeviceIcon, SafetyShieldIcon, UserSwitchIcon, UserPlusIcon, HelpFillIcon, NotifyFillIcon, ChevronDownIcon, SegmentedControl, Sheet, Skeleton, SlideName, SlidersIcon, MenuIcon, AmountsHiddenIcon, AmountsShownIcon, ExpandIcon, MoreIcon, NoteIcon, PlusIcon, TrashIcon, SettingsProjectIcon, SettingsAppIcon, SettingsAccountIcon, HelpIcon, SignOutIcon, CameraIcon, NotificationsIcon, StatusBadge, Surface, TabBar, TabBarTab, TextField, Tile, Toast, TransferRow, Well, SidePanel, AppointmentIcon, ViewListIcon, InsightsIcon, ToolsIcon, ChartIcon, AdminFrame, SplitView, t, overrideTexts, resetTextOverrides, ar } from '@micro/ds';
import { formatDateParts, weekStartOf, fromEpochDays, epochDays, parseDateParts, MonthGrid, DatePicker, DateLine, PartyPicker, FundPicker, PhotoUploader, SlideToConfirm, PriceTierBuilder, KeyValueList, DataTable, Disclosure, ActivityLog, ErrorState, PermissionNotice, ObjectSheet, GoogleSignInSlot, NotificationCenter, GuestShell, AgendaList, useMonthFold } from '@micro/ds';
import type { PeriodValue, MonthGridRange, PartyOption, FundOption, PhotoItem, PriceTier, LinkedObject, NotificationItem, NotificationsGroup, NotificationBannerItem, SidePanelHandle, MonthGridFoldHandle } from '@micro/ds';
import { pluralAr, pluralNouns } from '@micro/ds';
import { amounts, areas, drivers, edgeCases, funds, parties, projects, suppliers } from './data';
/* أ4 — inline data-URI SVG portraits for the EntityMark src and the driver
   photo specimens (offline-loadable on both engines; see the driverPhotos
   note below). */
const ENTITY_PHOTO_SM = 'data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 96 96%27%3E%3Crect width=%2796%27 height=%2796%27 fill=%27%23c96f4a%27/%3E%3Ccircle cx=%2748%27 cy=%2736%27 r=%2714%27 fill=%27%23f2e5c9%27/%3E%3Cpath d=%27M0 96h96V63c-16-8-32-8-48-4s-32-6-48-4z%27 fill=%27%238a5a42%27/%3E%3C/svg%3E';
const ENTITY_PHOTO_MD = 'data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 96 96%27%3E%3Crect width=%2796%27 height=%2796%27 fill=%27%234a8a7a%27/%3E%3Ccircle cx=%2748%27 cy=%2736%27 r=%2714%27 fill=%27%23f2e5c9%27/%3E%3Cpath d=%27M0 96h96V63c-16-8-32-8-48-4s-32-6-48-4z%27 fill=%27%232f5a4e%27/%3E%3C/svg%3E';
const ENTITY_PHOTO_LG = 'data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 96 96%27%3E%3Crect width=%2796%27 height=%2796%27 fill=%27%235a6a9e%27/%3E%3Ccircle cx=%2748%27 cy=%2736%27 r=%2714%27 fill=%27%23f2e5c9%27/%3E%3Cpath d=%27M0 96h96V63c-16-8-32-8-48-4s-32-6-48-4z%27 fill=%27%2339466b%27/%3E%3C/svg%3E';
const DRIVER_PHOTO = 'data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 320 400%27%3E%3Crect width=%27320%27 height=%27400%27 fill=%27%237a9e9f%27/%3E%3Ccircle cx=%27160%27 cy=%27152%27 r=%2760%27 fill=%27%23f2e5c9%27/%3E%3Cpath d=%27M0 400h320V264c-54-32-106-32-160-16s-106-24-160-16z%27 fill=%27%234a6a6b%27/%3E%3C/svg%3E';
const YOUSEF_PHOTO = 'data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 320 400%27%3E%3Crect width=%27320%27 height=%27400%27 fill=%27%235a7a9e%27/%3E%3Ccircle cx=%27160%27 cy=%27152%27 r=%2760%27 fill=%27%23f2e5c9%27/%3E%3Cpath d=%27M0 400h320V264c-54-32-106-32-160-16s-106-24-160-16z%27 fill=%27%23395068%27/%3E%3C/svg%3E';
const RAMI_PHOTO = 'data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 320 400%27%3E%3Crect width=%27320%27 height=%27400%27 fill=%27%239e7a5a%27/%3E%3Ccircle cx=%27160%27 cy=%27152%27 r=%2760%27 fill=%27%23f2e5c9%27/%3E%3Cpath d=%27M0 400h320V264c-54-32-106-32-160-16s-106-24-160-16z%27 fill=%27%23685039%27/%3E%3C/svg%3E';
/* Domains wing (plan B): one import, rendered as one block after the
   batch-1 sections (the sections join SECTIONS through domainSections). */
import { domainSections } from './domains';
/* 52 (أمر المكتبة 2027-01-02): حديقة التسجيل بمراحلها — يركّبها قسم
   voice-input في الفهرس (العيّنة الحية التي تقيسها البوابة). */
import { VoiceInputGarden } from './domains/ask';
/* R6 (micro-r6، القرار 93): صفحة حركة الشعار ومسرح مقارنتها. */
import { MicroLogoBareStage, MicroLogoSection, LogoFirstSection, microLogoBareParams } from './micro-logo';
/* جولة الخامس (عيب الجزء 1): مشهد معزول لدليل بكسل محرف الإرسال/الإيقاف. */
import { AskGlyphStage, askGlyphParams } from './ask-glyph-stage';
/* جولة المكوّنات (ROUND-FIX §9، الوكيل الرابع ه2): معرض المكوّنات — صفحة
   واحدة تعيد استعمال عيّنات الفهرس نفسها؛ ملف مستقل. */
import { ComponentGallery } from './component-gallery';
/* ROUND-FIX §9 (مهمة الثالث الخامسة): صفحات الحساب K04 إلى K10 من
   ObjectRow وSurface — ملف مستقل. */
import { PanelPagesSection } from './panel-pages';
import { MicroLogoTip } from '@micro/ds';
import './app.css';

/* لوحة المؤشرات §4.1 (د2): مسارا خط الربح في الصورة المعتمدة D01 —
   خمسة عشر يوماً، الربح المتراكم من الصفر (المحور من الصفر: y = 132 −
   القيمة)، والفترة الماضية على المقياس نفسه. */
const PROFIT_NOW = [43.4, 38, 46.9, 55.3, 53.5, 63.1, 70.8, 69.6, 79.5, 88.2, 94.7, 93.5, 104.6, 111.5, 118];
const PROFIT_PREVIOUS = [46.3, 46.3, 45.1, 52.3, 57.7, 56.5, 64.3, 69, 67.8, 74.4, 78.6, 85.2, 88.5, 94.1, 100.1];

const FUND_ICONS = {
  cash: FundCashIcon,
  bank: FundBankIcon,
  wallet: FundWalletIcon,
} as const;

/** Apply a keypad key to a raw amount value (the host app's job — the pad
 * only emits). Mirrors the pad's own disabling rules: one dot, three
 * fraction digits (BRIEF 8). */
/** MA5 (PLAN-MANAGE §4.1–4.12): the «يُكمَّل بعد الدمج» slot — an MB5
 *  component's PLACE in the manage composition, marked not faked (the MA4
 *  ruling: the six moved to design-system-b, the second agent's; their
 *  POSITIONS stay visible here). The pressable variant is a real button so
 *  the flow behind the place still runs live (the lab-live contract). */
function ManagePending({ component, note, onPress }: {
  component: string;
  note?: string;
  onPress?: () => void;
}) {
  /* m24 (ds-layout): the icon and the wrapping label are DIFFERENT types —
   * role classes keep the gate's first-class grouping from pairing a 20px
   * glyph span with the 80px wrapped label span of a long note. */
  const body = (
    <>
      <span className="lab-pending-icon" aria-hidden="true">⏳</span>
      <span className="lab-pending-text">يُكمَّل بعد الدمج — {component} (مبني على design-system-b، الوكيل الثاني){note ? ` — ${note}` : ''}</span>
    </>
  );
  if (onPress) {
    return (
      <button type="button" className="lab-pending" onClick={onPress}>
        {body}
      </button>
    );
  }
  return <div className="lab-pending">{body}</div>;
}

function applyKeypadKey(value: string, key: KeypadKey): string {
  if (key === 'backspace') return value.slice(0, -1);
  const next = value + key;
  const parts = next.split('.');
  if (parts.length > 2) return value;
  if (parts[1] !== undefined && parts[1].length > 3) return value;
  return next;
}

// ADDENDUM-B (1ج) filter menu data — the delivery directory's own
// lists: 12 governorates (concept §11) + «محافظة مشروعك» second after
// «أي محافظة» = 13 options; days with «اليوم» and «غداً»; cars with
// «ما تحمله». Lab garden data only — the app owns its real lists.
const SECTIONS: { id: string; name: string }[] = [
  { id: 'controls', name: t('title.amountToggle') },
  { id: 'text-override', name: t('title.textOverride') },
  { id: 'money', name: t('title.money') },
  { id: 'before-after', name: t('title.beforeAfter') },
  { id: 'badge', name: t('title.statusBadge') },
  { id: 'entity', name: t('title.entityMark') },
  { id: 'button', name: t('title.button') },
  { id: 'icon-button', name: t('title.iconButton') },
  { id: 'text-field', name: t('title.textField') },
  { id: 'segmented-control', name: t('title.segmentedControl') },
  { id: 'filter-chips', name: t('title.filterChips') },
  { id: 'filter-cells', name: t('lab.h.filterCells') },
  { id: 'surface', name: t('title.surface') },
  { id: 'well', name: t('title.well') },
  { id: 'section', name: t('title.section') },
  { id: 'hero', name: t('title.hero') },
  { id: 'sheet', name: t('title.sheet') },
  { id: 'action-bar', name: t('title.actionBar') },
  { id: 'skeleton', name: t('title.skeleton') },
  { id: 'empty-state', name: t('title.emptyState') },
  { id: 'inline-banner', name: t('title.inlineBanner') },
  { id: 'toast', name: t('title.toast') },
  { id: 'save-state', name: t('title.saveState') },
  { id: 'page-header', name: t('title.pageHeader') },
  { id: 'tab-bar', name: t('title.tabBar') },
  { id: 'context-bar', name: t('title.contextBar') },
  { id: 'project-switcher', name: t('title.projectSwitcher') },
  { id: 'side-panel', name: t('title.sidePanel') },
  { id: 'admin-frame', name: t('title.adminFrame') },
  { id: 'split-view', name: t('title.splitView') },
  { id: 'notifications-button', name: t('title.notificationsButton') },
  { id: 'notifications-bell', name: t('title.notificationsBell') },
  { id: 'notification-banner', name: t('title.notificationBanner') },
  { id: 'notification-row', name: t('title.notificationRow') },
  { id: 'notifications-page', name: t('title.notificationsPage') },
  { id: 'page-search', name: t('title.pageSearch') },
  { id: 'ask-button', name: t('title.askButton') },
  { id: 'micro-logo', name: t('title.microLogo') },
  { id: 'micro-logo-first', name: t('title.logoFirst') },
  { id: 'confirm-sheet', name: t('title.confirmSheet') },
  { id: 'checkbox', name: t('lab.h.checkbox') },
  { id: 'radio', name: t('lab.h.radio') },
  { id: 'toggle', name: t('lab.h.toggle') },
  { id: 'switch', name: t('lab.h.switch') },
  { id: 'search-field', name: t('lab.h.searchField') },
  { id: 'text-area', name: t('lab.h.textArea') },
  { id: 'amount-field', name: t('lab.h.amountField') },
  { id: 'amount-keypad', name: t('title.keypad') },
  { id: 'movement-type-control', name: t('title.movementTypeControl') },
  { id: 'quantity-stepper', name: t('title.quantityStepper') },
  { id: 'date-quick-chips', name: t('title.dateQuickChips') },
  { id: 'time-picker', name: t('title.timePicker') },
  { id: 'duration-picker', name: t('title.durationPicker') },
  { id: 'period-switcher', name: t('title.periodSwitcher') },
  { id: 'month-grid', name: t('title.monthGrid') },
  { id: 'date-picker', name: t('title.datePicker') },
  { id: 'party-picker', name: t('title.partyPicker') },
  { id: 'fund-picker', name: t('title.fundPicker') },
  { id: 'photo-uploader', name: t('title.photoUploader') },
  { id: 'voice-input', name: t('title.voiceInput') },
  { id: 'slide-to-confirm', name: t('title.slideToConfirm') },
  { id: 'price-tier-builder', name: t('title.priceTierBuilder') },
  { id: 'key-value-list', name: t('title.keyValueList') },
  { id: 'data-table', name: t('title.dataTable') },
  { id: 'disclosure', name: t('title.disclosure') },
  { id: 'activity-log', name: t('title.activityLog') },
  { id: 'linked-objects', name: t('title.linkedObjects') },
  { id: 'error-state', name: t('title.errorState') },
  { id: 'permission-notice', name: t('title.permissionNotice') },
  { id: 'object-sheet', name: t('title.objectSheet') },
  { id: 'google-sign-in-slot', name: t('title.googleSlot') },
  { id: 'notification-center', name: t('title.notificationCenter') },
  { id: 'guest-shell', name: t('title.guestShell') },
  { id: 'object-row', name: t('title.objectRow') },
  { id: 'object-card', name: t('title.objectCard') },
  { id: 'slide-name', name: t('title.slideName') },
  { id: 'metric', name: t('title.metric') },
  { id: 'metric-small', name: t('title.metricSmall') },
  { id: 'tile', name: t('title.tile') },
  // MA5's page is the MANAGE §4.1–4.12 composition («تركيب مانج» — the
  // operations wing: the new-operation sheet, the confirm window, the box
  // and payment source, the form error, the planned date, the
  // reconciliation). Its id was 'manage-compose' before the big merge;
  // renamed to 'manage-operations' because agent-2's domains wing (plan B,
  // stage 5) already carries 'manage-compose' («تركيب مالية مانج» — the
  // finance tab composition) with its documented data-ds-check marker and
  // registry exception (manage-compose: Statement). The union keeps BOTH
  // pages; the ids split so each keeps its own navigation anchor.
  { id: 'manage-operations', name: t('title.manageCompose') },
  // Domains (plan B, stage 5) — agent-2's own sections, one linking import.
  // lib-review R1/18: VoiceInput had TWO catalog sections with one id (this
  // file's own and the ask domain's garden); the catalog keeps the one that
  // carries the gates' data-ds-check="voice-input" sample.
  ...domainSections.filter((sec) => sec.id !== 'voice-input').map((sec) => ({ id: sec.id, name: sec.name })),
];

/**
 * البند 19 (تدقيق 2/1/2027): شريط الشاشة المعتمد (MICRO-SEARCH-1.0) —
 * القائمة والجرس ومربع اسم الصفحة الذي يكبر بحثاً حقيقياً في «الطلبات»:
 * يفتح فيضغط الحقل، والكتابة تُظهر نتائج حية بجزئها المطابق عريضاً،
 * وبلا نتائج سطر «لا يوجد … في الطلبات»، و«بحثت عنه» للسابقة وكل
 * سطر فيه «✕»، وبعد «بحث» يعود المربع إلى اسمه وحدّه بلون brand-text،
 * وتحت الشريط شارة الكلمة (§7). زر القائمة يفتح لوحة الحساب المعتمدة
 * وحدها (البند 20: لا قائمة جانبية غلط). شكل K1 القديم (البحث داخل
 * ContextBar) معلَّم «قديم» فتخفيه قاعدة المعرض، والكود باقٍ.
 */
function ContextBarSearchGarden({ onMenu, onAsk }: { onMenu: () => void; onAsk: () => void }) {
  const ORDERS = [
    { label: 'كراتين تغليف — حجز 1042', caption: 'مخبز الأصيل للجملة', trailing: 'الغد 9:00 ص' },
    { label: 'سلمى الحوراني — طلب 1172', caption: 'وارد 187 دينار و500 فلس', trailing: 'اليوم 11:53 ص' },
    { label: 'رنا العبادي — طلب 1041', caption: '150 حبة', trailing: 'أمس' },
    { label: 'أبو محمد — طلب 989', caption: 'جملة الخميس', trailing: 'الأحد' },
  ];
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState('');
  const [appliedWord, setAppliedWord] = useState<string | null>(null);
  const [recents, setRecents] = useState<string[]>(['كراتين', 'سلمى الحوراني']);
  const query = value.trim();
  const matches = query ? ORDERS.filter((o) => `${o.label} ${o.caption}`.includes(query)) : [];
  const mark = (text: string) => {
    const at = query ? text.indexOf(query) : -1;
    return at < 0 ? text : <>{text.slice(0, at)}<strong>{query}</strong>{text.slice(at + query.length)}</>;
  };
  const submit = (word: string) => {
    const clean = word.trim();
    if (!clean) return;
    setAppliedWord(clean);
    setValue(clean);
    setRecents((list) => [clean, ...list.filter((x) => x !== clean)].slice(0, 5));
    setOpen(false);
  };
  return (
    <div>
      <div className="lab-row lab-row--full">
        <span className="lab-label">الشريط المعتمد: المربع يكبر بحثاً في «الطلبات» — نتائج بجزئها المطابق عريضاً، وبلا نتائج «لا يوجد»، و«بحثت عنه»، وبعد البحث شارة الكلمة تحت الشريط</span>
        <div className="lab-search-page-stage" data-ds-check="context-bar-search">
          <PageSearch
            title="الطلبات"
            prefix="ابحث في"
            openLabel="الطلبات. اضغط للبحث في الطلبات"
            inputLabel="ابحث في الطلبات"
            cancelText="إلغاء"
            clearLabel="امسح"
            open={open}
            value={value}
            applied={Boolean(appliedWord)}
            start={<IconButton label="القائمة" aria-haspopup="dialog" onPress={onMenu}><MenuIcon /></IconButton>}
            end={<><NotificationsBell count={2} label="الإشعارات" onPress={() => {}} /><AskButton onPress={onAsk} /></>}
            results={query ? (
              matches.length ? (
                <div className="lab-search-panel">
                  <p className="lab-search-panel-note">في الطلبات فقط</p>
                  <Surface>
                    {matches.map((o) => (
                      <ObjectRow key={o.label} label={mark(o.label)} caption={mark(o.caption)} trailing={o.trailing} onPress={() => {}} />
                    ))}
                  </Surface>
                </div>
              ) : (
                <div className="lab-search-panel">
                  <p className="lab-search-panel-note">لا يوجد «{query}» في الطلبات</p>
                  <p className="lab-search-panel-note">هذا البحث في هذه الصفحة فقط. جرّب كلمة أقصر.</p>
                </div>
              )
            ) : (
              <div className="lab-search-panel">
                <p className="lab-search-panel-note">بحثت عنه</p>
                <Surface>
                  {recents.map((word) => (
                    <ObjectRow
                      key={word}
                      label={word}
                      trailing={(
                        <button
                          type="button"
                          className="lab-key"
                          aria-label={`امسح ${word}`}
                          onClick={(event) => { event.stopPropagation(); setRecents((list) => list.filter((x) => x !== word)); }}
                        >
                          ✕
                        </button>
                      )}
                      onPress={() => { setValue(word); setOpen(true); }}
                    />
                  ))}
                </Surface>
              </div>
            )}
            navigation={(
              <nav className="lab-search-nav" aria-label="التنقل">
                <button type="button">السوق</button>
                <button type="button">المالية</button>
                <button type="button">الطلبات</button>
              </nav>
            )}
            onOpen={() => setOpen(true)}
            onCancel={() => { setOpen(false); setValue(appliedWord ?? ''); }}
            onValueChange={setValue}
            onSubmit={submit}
          >
            <div className="lab-search-page-body">
              {appliedWord ? (
                <FilterChips
                  layout="applied"
                  label="كلمة البحث المعتمدة"
                  leading={[{ value: 'word', label: appliedWord }]}
                  value={['word']}
                  onChange={() => { setAppliedWord(null); setValue(''); }}
                />
              ) : null}
              <Surface>
                {ORDERS.map((o) => (
                  <ObjectRow key={o.label} label={o.label} caption={o.caption} trailing={o.trailing} onPress={() => {}} />
                ))}
              </Surface>
            </div>
          </PageSearch>
        </div>
      </div>
      <div className="lab-row lab-row--full">
        <span className="lab-label">قديم — مربع العنوان والبحث داخل الشريط قبل MICRO-SEARCH-1.0: الكتابة تدير الحالات، وتقديم البحث يثبّت الصف المعتمد ويُنمي السابقة، والقائمة نفسها مكدسة تحت النتائج (121)</span>
        <div className="lab-bar-stage">
          <ContextBar
            variant="main"
            label="الطلبات"
            leading={<IconButton label="القائمة" onPress={onMenu}><MenuIcon /></IconButton>}
            search={{
              onQueryChange: () => {},
              onSubmit: (text: string) => {
                setRecents((list) => [text, ...list.filter((x) => x !== text)].slice(0, 5));
              },
              onCancel: () => {},
            }}
            query={value}
            recent={recents}
            onRecentPress={(text: string) => { setValue(text); setAppliedWord(text); }}
            onRecentRemove={(text: string) => setRecents((list) => list.filter((x) => x !== text))}
            trailing={<AskButton onPress={onAsk} />}
          />
        </div>
      </div>
      <div className="lab-row lab-row--full">
        <span className="lab-label">الفرعي مع «⋯» (القرار 35)</span>
        <div className="lab-bar-stage" data-ds-check="context-bar-more">
          <ContextBar
            label="حجز 1042"
            leading={<IconButton label="رجوع" onPress={() => {}}><ArrowNextIcon /> {/* D9: سهم الرجوع بذيل */}</IconButton>}
            onMore={() => {}}
            trailing={<AskButton onPress={onAsk} />}
          />
        </div>
      </div>
    </div>
  );
}

/** MICRO-ADMIN A: the decision bar specimen — three decisions, each
 *  firing its own; the accepted presses are counted in the label. */
function AdminDecisionBarRow() {
  const [accepted, setAccepted] = useState(0);
  const [rejected, setRejected] = useState(0);
  const [edited, setEdited] = useState(0);
  return (
    <div className="lab-row lab-row--full" data-ds-check="action-bar-choices">
      <span className="lab-label">{ar['lab.actionBar.choices'].text} (اقبل {accepted} · تعديل {edited} · رفض {rejected})</span>
      <div className="lab-bar-stage">
        <ActionBar
          label="اقبل"
          placement="pane"
          guardKey={`item-${accepted + rejected + edited}`}
          onPress={() => setAccepted((n) => n + 1)}
          choices={[
            { label: 'يحتاج تعديلاً', onPress: () => setEdited((n) => n + 1) },
            { label: 'ارفض', tone: 'problem', onPress: () => setRejected((n) => n + 1) },
          ]}
          leading
        />
      </div>
    </div>
  );
}

/** العرض من العنوان: catalog أو gallery، وإلا رئيسية المختبر. */
function viewFromUrl(): 'compose' | 'catalog' | 'gallery' {
  const param = typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('view') : null;
  return param === 'catalog' ? 'catalog' : param === 'gallery' ? 'gallery' : 'compose';
}
function isGalleryUrl(): boolean {
  return viewFromUrl() === 'gallery';
}

export function App() {
  const [hidden, setHidden] = useState(false);
  const [scale, setScale] = useState<100 | 200>(100);
  // 3ج.1 demo state: is the app-word override active right now?
  const [textOverridden, setTextOverridden] = useState(false);
  const [segment, setSegment] = useState('today');
  // 2.1 (owner note §1): EVERY interactive lab example actually works when
  // pressed — no onChange={() => {}} anywhere in the lab or the compose page.
  const [segment3, setSegment3] = useState('in');
  const [segment4, setSegment4] = useState('all');
  const [segmentIcon, setSegmentIcon] = useState('today');
  // MICRO-R8: the equal-parts specimen (two options sharing the width).
  const [segmentEqual, setSegmentEqual] = useState('cost');
  const [segmentRounded, setSegmentRounded] = useState('cash');

  const [chips, setChips] = useState<string[]>(['in']);
  const [chipsMulti, setChipsMulti] = useState<string[]>(['in', 'transfer']);
  /* M-08 §2.2.3 — سطر المختار/الفلاتر المطبقة: رقائق تُزال بضغطها. */
  const [chipsApplied, setChipsApplied] = useState<string[]>(['in', 'out', 'transfer']);
  // ADDENDUM-B cells garden: the driver-directory filter row (1أ/1ج).
  const [filterFrom, setFilterFrom] = useState<string[]>([]);
  const [filterDay, setFilterDay] = useState<string[]>([]);
  const [filterCar, setFilterCar] = useState<string[]>([]);
  /* 0.21.0 (MICRO-CARS-1.0 + §2.2): القائمة العريضة 288 للسيارة بالاسم
     القصير في الخلية، وقائمة السوق 216 — كلتاهما بحالة حقيقية. */
  const [filterCarType, setFilterCarType] = useState<string[]>([]);
  const [filterBranch, setFilterBranch] = useState<string[]>([]);
  const [filterMany, setFilterMany] = useState<string[]>(['amman', 'sat']);
  const [allFiltersToast, setAllFiltersToast] = useState('');
  const [tab, setTab] = useState(2);
  const [tabDemo, setTabDemo] = useState(0);
  /* جولة التصليح، عيب 40: the O-05 price line's own live value — the
     expected price refreshes with every change (here: the review button
     itself toggles 4 ⇄ 3.5 so the lab proves the info block re-renders;
     DELIVERY 3.3: «يتحدث كلما تغيرت المحافظات أو نوع الطلب»). */
  const [priceHint, setPriceHint] = useState(4);
  const [sheetOpen, setSheetOpen] = useState(false);
  // MICRO-ADMIN A: the console frame's current page and the split view's
  // phone switch (the app owns both).
  const [adminPage, setAdminPage] = useState('queue');
  const [splitOpen, setSplitOpen] = useState(false);
  // MICRO-ADMIN A: the search field's results sample (the lab is the app).
  const [searchResultsQuery, setSearchResultsQuery] = useState('');
  const [searchResultsMessage, setSearchResultsMessage] = useState('999');
  /* The drop-placement garden keeps its own query: an outside press closes
     the floating panel (the component's own dismiss) without emptying the
     field the inline gardens share. */
  const [searchDropMessage, setSearchDropMessage] = useState('999');
  const [searchDropOpen, setSearchDropOpen] = useState(true);
  const searchResults = [
    { value: '20931', label: 'الحجز 20931', caption: 'حجز لدى الإدارة' },
    { value: '20917', label: 'الحجز 20917', caption: 'حجز لدى الإدارة' },
    { value: 'q', label: 'ق', caption: 'مدير' },
  ];
  // MA3.5 (MANAGE §3.5): the manage form sheet at FULL size — opened by the
  // press in the sheet section it owns the whole window (everything else
  // goes inert, focus lands on the title, «رجوع» closes), and the stage
  // specimen presents the same anatomy inline for measurement. The save
  // rides the ActionBar's own loading cycle (a real pending phase — the
  // response closes the sheet).
  const [fullSheetOpen, setFullSheetOpen] = useState(false);
  // The real overlay's fields carry real values too (the same lab-live
  // rule: a fill that cannot land reads the field inert).
  const [fullSheetAmount, setFullSheetAmount] = useState('');
  const [fullSheetNote, setFullSheetNote] = useState('');
  const [fullSheetStageKey, setFullSheetStageKey] = useState(0);
  // The stage's fields carry REAL local values (lab-live: a fill that
  // cannot land reads the field inert). The anatomy proof is untouched.
  const [fullSheetStageAmount, setFullSheetStageAmount] = useState('');
  const [fullSheetStageNote, setFullSheetStageNote] = useState('');
  const [fullSheetSaving, setFullSheetSaving] = useState(false);
  const saveFullSheet = () => {
    setFullSheetSaving(true);
    window.setTimeout(() => {
      setFullSheetSaving(false);
      setFullSheetOpen(false);
    }, 600);
  };
  // ت11 + ت12 demo (compose): the movement sheet's save runs a REAL pending
  // phase — the button's spinner and «يُرسل…» wait out motion.pending-delay
  // (nothing flashes for the first 300ms), the response lands at 600ms, the
  // sheet closes, the AFFECTED row takes motion.landed (ح26) and its
  // number swaps to the new value (ح17 — the count-up transitional left
  // with A10), and the Toast says it.
  const [saving, setSaving] = useState(false);
  const [rowValue, setRowValue] = useState(1245.75);
  const [composeLanded, setComposeLanded] = useState(false);
  const saveMovement = () => {
    // 4.8 (§1.5-4): a movement with no type chosen is NOT saved — the line
    // appears under the control and the sheet stays open.
    if (!movementSheetType) {
      setMovementSheetError(true);
      return;
    }
    setSaving(true);
    window.setTimeout(() => {
      setSaving(false);
      setSheetOpen(false);
      // a save from the EMPTY state records the first item — the content
      // returns with the landed row.
      setPageState('normal');
      setRowValue((v) => v + 45);
      setComposeLanded(true);
      setToastText(t('toast.movementSaved'));
      window.setTimeout(() => setComposeLanded(false), 1800);
    }, 600);
  };
  // ت12 demo: the row-garden landing sample replays motion.landed on press
  // (class off -> on restarts the one-shot animation).
  const [rowLanded, setRowLanded] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  // 2.1 demo sheets: every pressable in the lab opens its real sample.
  const [projectOpen, setProjectOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  /* micro-r4/1 §2 (دفعة 0.21.0): جرس العدّ — الزر «وصل إشعار» يزيد
     العدد فيرنّ الجرس مرة (motion.bell-swing)، والفتح يمسحه كله. */
  const [bellCount, setBellCount] = useState(3);
  // 4.32 — NotificationCenter: the REAL center replaces the 2.1أ mock.
  // The bell's value derives from the same items (ق2: the count in the
  // bell's name equals the dots); a press marks the item read in the
  // lab's own state AND the component owns the visual transition. The
  // payment line carries a real Money node — it hides with the page
  // (§1.23-6).
  const [notifState, setNotifState] = useState<'idle' | 'loading' | 'empty'>('idle');
  /* micro-r5/2-notifications-search (القرار 91 — النسخ أولاً): عينة
     مكوّنات الإشعارات والبحث الخمسة — الحالات حية: أزرار القرار تحسم
     فوراً (تختفي ويحل سطر النتيجة)، و«اجعل الكل مقروءاً» يطفئ النقاط
     معاً، والفارغة برسم الجرس وسطر الدور، والتحميل خمسة صفوف هيكل،
     وفتح الإشعار يضيء الصف بالرجوع إليه. */
  const [notifNewState, setNotifNewState] = useState<'ready' | 'loading' | 'empty'>('ready');
  const [pageRead, setPageRead] = useState<Record<string, boolean>>({});
  const [pageReturned, setPageReturned] = useState<string | null>(null);
  const [pageRound, setPageRound] = useState(0);
  const [pageNotice, setPageNotice] = useState(false);
  // البطاقة لا تنزل عند تحميل الصفحة (m23 على ويبكِت: قلب الصفحة أثناء
  // دخولها يفحص والمركز في الهواء) — نمط حديقة توست نفسه: الدخول بالضغط.
  // معرض المكوّنات (القسم 9ب) استثناء: المالك يفتح المعرض فيرى شكل البطاقة
  // بلا ضغطة، فتنزل عند التحميل وتبقى (مدة العيّنة فيه أطول).
  const [bannerGone, setBannerGone] = useState(() => !isGalleryUrl());
  const [bannerRound, setBannerRound] = useState(0);
  /* بطاقة النازلة بمبلغ (أمر المالك 26/12، عيب المبلغ): جملة نموذج
     العرض نفسها («وافق عمر الزعبي بسعر 4.000 د») في بطاقة، كي يقيس
     مسبار التباين المبلغ داخل البطاقة — مسرح مستقل باسم مختلف لا
     يمسّ مسرح القياس ضد النموذج. */
  const [bannerAmountGone, setBannerAmountGone] = useState(true);
  const [bannerAmountRound, setBannerAmountRound] = useState(0);
  const [bellArrival, setBellArrival] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [searchApplied, setSearchApplied] = useState(false);
  /* قانون المختبر (لا onChange فارغ): رقائق صفحة البحث وأزرار
     تنقّلها حالتان حيتان — الرقائق تُقلب، والتنقل يطلق توستاً. */
  const [pageSearchChips, setPageSearchChips] = useState<string[]>(['all']);
/* معرفات بيانات عرض الإشعارات — ليست معرفات أقسام المختبر: بوابة
   ds-registry تقرأ من هذا الملف معرفات الأقسام حرفياً (id: '..')، فلا
   يجوز أن تحمل بيانات العرض (مجموعات الصفحة وصفوفها وأزرارها) معرفات
   حرفية تُحسب أقساماً بلا مكوّن. القيم كما هي — التسمية وحدها عبر
   الثوابت. */
const NOTIF_DEMO_IDS = {
  today: 'today',
  yesterday: 'yesterday',
  offer: 'offer',
  order: 'order',
  delivery: 'delivery',
  stacked: 'stacked',
  earlier: 'earlier',
  system: 'system',
  rowOffer: 'row-offer',
  rowResult: 'row-result',
  rowGone: 'row-gone',
  rowSystem: 'row-system',
  openOffer: 'open-offer',
  approve: 'approve',
  reject: 'reject',
  net: 'net',
} as const;

  // عناصر الصفحة على نموذج micro-r5: الجملة قطعاً (الاسم عريض والمبلغ
  // يخفى مع الصفحة §2.1)، والختم على زاوية الصورة، والسياق تحت الجملة،
  // والمهلة والأزرار أو سطر النتيجة، وإشعار مجمّع بصورتين متداخلتين،
  // ومن الإدارة بأيقونتها النظامية.
  const notifPageGroups: readonly NotificationsGroup[] = [
    /* بيانات نموذج micro-r5/2 حرفياً (صفحة المالك في MICRO-R5-2-demo):
       نفس الجمل والصور والختم والوقت والسياق والمهلة والأزرار، ليتسنى
       قياس المكوّنات الخمسة مقابل النموذج بالعرض والبيانات نفسها
       (أمر المالك 26/12: أكبر فرق مسموح بكسل واحد). */
    {
      id: NOTIF_DEMO_IDS.today,
      title: t('title.today'),
      items: [
        {
          id: NOTIF_DEMO_IDS.offer,
          unread: !pageRead.offer,
          media: { kind: 'photo', src: DRIVER_PHOTO },
          stamp: 'tag',
          text: ['وافق ', { name: 'عمر الزعبي' }, ' بسعر ', { amount: '4 د' }],
          context: 'فستان سهرة، إلى الزرقاء',
          time: 'قبل 10 دقائق',
          due: 'ينتهي بعد 50 دقيقة',
          actionsWhenHidden: [
            { id: NOTIF_DEMO_IDS.openOffer, text: ['افتح العرض'], tone: 'main' as const },
          ],
          actions: [
            { id: NOTIF_DEMO_IDS.approve, text: ['وافق بـ ', { amount: '4 د' }], tone: 'main' as const },
            { id: NOTIF_DEMO_IDS.reject, text: ['ارفض'], tone: 'quiet' as const },
          ],
        },
        {
          id: NOTIF_DEMO_IDS.order,
          unread: !pageRead.order,
          media: { kind: 'photo', src: ENTITY_PHOTO_MD },
          stamp: 'check',
          text: ['سلّم ', { name: 'خالد الشوابكة' }, ' الغرض إلى أم أحمد'],
          context: 'ستائر صالون، 4 قطع',
          time: '1:15 م',
          actions: [
            { id: NOTIF_DEMO_IDS.approve, text: ['لا توجد مشكلة'], tone: 'main' as const },
            { id: NOTIF_DEMO_IDS.reject, text: ['توجد مشكلة'], tone: 'quiet' as const },
          ],
        },
        {
          id: NOTIF_DEMO_IDS.delivery,
          unread: !pageRead.delivery,
          media: { kind: 'photo', src: YOUSEF_PHOTO },
          stamp: 'truck',
          text: ['استلم ', { name: 'يوسف الخطيب' }, ' الغرض، وهو في الطريق'],
          context: 'مرايل عمل × 6، إلى إربد',
          time: '11:55 ص',
        },
      ],
    },
    {
      id: NOTIF_DEMO_IDS.yesterday,
      title: t('notify.yesterday'),
      items: [
        {
          id: NOTIF_DEMO_IDS.stacked,
          media: { kind: 'photo', src: RAMI_PHOTO },
          stamp: 'check',
          text: ['أكّد ', { name: 'رامي الدلابيح' }, ' الحجز'],
          context: 'كراتين شحن، الجلب السبت 10:00 ص',
          time: '5:10 م',
        },
        {
          id: NOTIF_DEMO_IDS.system,
          media: { kind: 'icon', icon: 'flag' },
          text: ['ردّت الإدارة على بلاغك'],
          context: 'التوصيل إلى مدبا',
          time: '2:00 م',
        },
      ],
    },
    {
      id: NOTIF_DEMO_IDS.earlier,
      title: t('notify.earlier'),
      items: [
        {
          id: NOTIF_DEMO_IDS.rowGone,
          media: { kind: 'photo', src: ENTITY_PHOTO_MD },
          stamp: 'x',
          text: ['اعتذر ', { name: 'خالد الشوابكة' }, ' عن طلبك: السيارة في الصيانة'],
          context: 'قميص رسمي × 2، إلى السلط',
          time: '24/11',
        },
        {
          id: NOTIF_DEMO_IDS.rowResult,
          media: { kind: 'icon', icon: 'prohibit' },
          text: ['ألغى ', { name: 'عمر الزعبي' }, ' الحجز'],
          context: 'هذا الحجز لم يعد موجوداً',
          time: '22/11',
          gone: true,
        },
      ],
    },
  ];
  // بطاقة النازلة: الإشعار الذي ينتظرك وأنت داخل مايكرو (N16) —
  // تدخل بالضغط على «أعدها» في قسمها، وتبقى 5 ثوانٍ ثم تصعد، وسحبها
  // لأعلى يخفيها (السحب نفسه قياس المسبار الخاص بها).
  const bannerItem: NotificationBannerItem | null = bannerGone
    ? null
    : {
        /* نموذج micro-r5/2 (NEW.owner) حرفياً. */
        id: NOTIF_DEMO_IDS.offer,
        media: { kind: 'photo', src: YOUSEF_PHOTO },
        stamp: 'check',
        text: ['سلّم ', { name: 'يوسف الخطيب' }, ' الغرض إلى متجر الندى'],
        context: 'مرايل عمل × 6',
      };
  const bannerAmountItem: NotificationBannerItem | null = bannerAmountGone
    ? null
    : {
        /* جملة عرض النموذج نفسها (o1) — بمبلغ ليقيسه مسبار التباين. */
        id: NOTIF_DEMO_IDS.offer,
        media: { kind: 'photo', src: DRIVER_PHOTO },
        stamp: 'tag',
        text: ['وافق ', { name: 'عمر الزعبي' }, ' بسعر ', { amount: '4 د' }],
        context: 'فستان سهرة، إلى الزرقاء',
      };
  const [notifItems, setNotifItems] = useState<readonly NotificationItem[]>([
    {
      value: 'quote-1',
      label: t('notif.quoteArrived'),
      leading: drivers[0],
      time: t('notif.timeAgo'),
      mode: 'today',
      unread: true,
    },
    {
      value: 'order-1203',
      label: t('notif.orderToday'),
      leading: parties[0],
      time: t('notif.timeToday'),
      mode: 'today',
    },
    {
      value: 'payment-7',
      label: (
        <>
          دفعة <Money value="30" /> من رنا العبادي
        </>
      ),
      leading: parties[2],
      time: t('notif.timeYesterday'),
      mode: 'earlier',
      unread: true,
    },
    {
      value: 'quote-2',
      label: t('sr.quoteArrived', { name: parties[3] }),
      leading: parties[3],
      time: t('notif.timeAgo'),
      mode: 'today',
    },
    {
      value: 'order-1198',
      label: 'طلب 1198 جاهز للتسليم',
      leading: parties[1],
      time: '10:02 ص',
      mode: 'today',
    },
    {
      value: 'payment-6',
      label: 'وصلت دفعة من أبو محمد (بقالة النور)',
      leading: parties[1],
      time: 'أمس 9:30 ص',
      mode: 'earlier',
    },
    {
      value: 'order-1175',
      label: 'طلب 1175 أكد الموعد',
      leading: parties[0],
      time: 'أمس 1:20 م',
      mode: 'earlier',
    },
  ]);
  const notifUnread = notifItems.filter((n) => n.unread === true).length;
  // 4.33 — GuestShell: the visitor's market screen (10.2(9)). The
  // public listing rows (the supplier stays visible and the price
  // shows — القرار 41); the search and the category chips are the
  // visitor's own.
  const [guestQuery, setGuestQuery] = useState('');
  const [guestCategory, setGuestCategory] = useState<readonly string[]>([]);
  const guestCategories = ['مخبوزات', 'ألبان', 'تنظيف'];
  /* البند 79 (القرار 41): السعر للزائر ظاهر — إعلانات السوق نفسها
     في المحاكي (طحين ع1 وخبز ع3) بأسعارها الحقيقية؛ بلا محتوى مقفل. */
  const marketListings = ['طحين أبيض فاخر 50 كغ', 'خبز صاج طازج — ربطة 10', 'كعك بالسمسم — كيس 1 كغ'];
  const marketListingPrices = ['22.000', '1.500', '3.000'];
  /* البند 19 (تدقيق 2/1/2027): بحث السوق الحي داخل عينة المربع —
     الجزء المطابق عريض (§6)، و«بحثت عنه» للسابقة (B03)، والاعتماد
     شارة تحت الشريط (§7). */
  const [psRecents, setPsRecents] = useState<string[]>(['طحين', 'خبز']);
  const [guestSearchOpen, setGuestSearchOpen] = useState(false);
  const [guestSearchValue, setGuestSearchValue] = useState('');
  const pageSearchQuery = searchValue.trim();
  const pageSearchMatches = pageSearchQuery ? marketListings.filter((l) => l.includes(pageSearchQuery)) : [];
  const pageSearchMark = (text: string) => {
    const found = pageSearchQuery ? text.indexOf(pageSearchQuery) : -1;
    return found < 0 ? text : <>{text.slice(0, found)}<strong>{pageSearchQuery}</strong>{text.slice(found + pageSearchQuery.length)}</>;
  };
  const [askOpen, setAskOpen] = useState(false);
  const [askText, setAskText] = useState('');
  /* Decision 74(أ): the app never arms the label anymore — icon alone
     from day one. askLabelShown stays the FOLD MOTION's own stage lever
     (§2-3's capability specimen, its row says so), and the invite's arm
     (§3) stays the app's state exactly as the host owns it. */
  const [askLabelShown, setAskLabelShown] = useState(true);
  const [askInviteArmed, setAskInviteArmed] = useState(false);
  /** r6 §4: the mark's own ref — the tip's anchor (and the probe's aim). */
  const askMarkRef = useRef<HTMLSpanElement | null>(null);
  /* K1.5 (A4): the tip's reason log — the host-side memory the rule
     demands (the library stores nothing). */
  const [askTipReasons, setAskTipReasons] = useState<string[]>([]);
  /* K1.5 (A4): the compose bar's own invite arm — the honest demo world
     (a phone frame at the page's top: no page scroll, the rule's strip). */
  const [composeInvite, setComposeInvite] = useState(false);
  const [sourceOpen, setSourceOpen] = useState(false);
  const [objectOpen, setObjectOpen] = useState(false);
  const [allOpen, setAllOpen] = useState(false);
  // Stage-4 batch-2 component samples — each one LIVE (2.1's rule holds for
  // every new garden too).
  const [cbA, setCbA] = useState(true);
  const [cbB, setCbB] = useState(false);
  const [cbC, setCbC] = useState(false);
  // MA3.14 — the manage form's two checkboxes: «إضافة إلى متتبّع الطلبات»
  // (f.track, P-60) checked, and «من مالي الشخصي» (C-03's single box)
  // unchecked by default — both Checkbox, never Toggle (the form rule).
  const [trackPick, setTrackPick] = useState(true);
  const [personalPick, setPersonalPick] = useState(false);
  // MA3.14 — the form's own save cycle (the rule's context: a form
  // saved by a button).
  const [formSave, setFormSave] = useState<'idle' | 'sending' | 'saved'>('idle');
  const [avail, setAvail] = useState('available');
  // MA3.8: the manage payment question's live choice — «جزء» reveals
  // AmountField under its row (ن-خ24).
  const [paymentPick, setPaymentPick] = useState<string>('full');
  // MA3.8: the manage box pick — «نقد» · «حساب».
  const [boxPick, setBoxPick] = useState('cash');
  const [toggleDemo, setToggleDemo] = useState(true);
  const [toggleDemo2, setToggleDemo2] = useState(false);
  const [switchDemo, setSwitchDemo] = useState(true);
  const [switchDemo2, setSwitchDemo2] = useState(false);
  const [searchDemo, setSearchDemo] = useState('');
  const [noteDemo, setNoteDemo] = useState('');
  const [amountDemo, setAmountDemo] = useState('');
  /* البند 86: قيمة عيّنة «الرقم المكتوب» في نموذج البيع. */
  const [writtenDemo, setWrittenDemo] = useState('12.500');
  // 4.7 — the AmountKeypad demo: the field above, the pad below (its keys
  // APPLY to the value; the long backspace press clears it — §1.4).
  const [keypadValue, setKeypadValue] = useState('');
  // MA3.4 — the save lifecycle's state on the demo button.
  const [saveCycle, setSaveCycle] = useState<'idle' | 'sending' | 'saved' | 'failed'>('idle');
  // MA3.3 — the fractional quantity's state (10.5 كغ — a wholesale
  // market quantity; the value changes stay legible to the press scan).
  const [qtyValue, setQtyValue] = useState(10.5);
  // MA3.2 — the manage amount field's own state (the refusal keeps the
  // old value; the error shows the app's wording).
  const [manageAmount, setManageAmount] = useState('25');
  const [manageAmountError, setManageAmountError] = useState(false);
  // 4.8 — MovementTypeControl: the lab garden (§1.5-10: «خارج» selected) and
  // the save-error demo (a save with nothing chosen shows the line under the
  // control, §1.5-4). The movement SHEET integration rides its own state so
  // the error logic is real: the save refuses until a type exists.
  const [movementDemoType, setMovementDemoType] = useState<MovementTypeValue | undefined>('out');
  const [movementFormType, setMovementFormType] = useState<MovementTypeValue | undefined>(undefined);
  const [movementFormError, setMovementFormError] = useState(false);
  const [movementSheetType, setMovementSheetType] = useState<MovementTypeValue | undefined>(undefined);
  const [movementSheetError, setMovementSheetError] = useState(false);
  // 4.9 — QuantityStepper: the lab garden (§1.6-10: «الكمية» at 2) with the
  // host-owned polite live region announcing each change (§1.6-7, the
  // §1.4-7 pattern).
  const [quantityDemo, setQuantityDemo] = useState(2);
  // 4.10 — DateQuickChips: §1.8-10's data («تاريخ البيع», «اليوم» selected)
  // plus the custom-date sample («14/07/2026») and the app-level picker
  // sheet the «تاريخ آخر» press opens — the kh16 interim pattern until the
  // library's month sheet lands (PeriodSwitcher + MonthGrid, then the
  // DatePicker composition wiring).
  const [saleDate, setSaleDate] = useState<string | undefined>('27/11/2026');
  const [saleDateError, setSaleDateError] = useState(false);
  const [customDateDemo, setCustomDateDemo] = useState<string | undefined>('14/07/2026');
  // 4.11 — TimePicker: the garden starts from the field's EMPTY state
  // (§1.9-4) — the spec data («وقت التسليم», 4:00 م = 960) arrives through
  // a real sheet pick. The clear button therefore never exists at the
  // states gate's collect time (the SearchField pattern: a value-conditioned
  // button that unmounts on its own press would fake a violation).
  const [deliveryTime, setDeliveryTime] = useState<number | undefined>(undefined);
  const [deliveryTimeError, setDeliveryTimeError] = useState(false);
  // 4.12 — DurationPicker: §3.3-10's data (45 minutes) — the duration
  // field does not exist before a time (criterion 2): the garden is a real
  // mini form where the duration field appears only after the time.
  const [orderDuration, setOrderDuration] = useState<number | undefined>(undefined);
  // 4.13 — PeriodSwitcher: every garden starts at the CURRENT period of
  // its size (the lab clock — at review time that IS the spec's own data
  // «11/2026», and the day label reads «اليوم»): «السابق» steps back and
  // the compact jump button «هذا الشهر»/«هذا الأسبوع»/«اليوم» APPEARS live
  // — it never exists at scan time, because it unmounts on its own press
  // (the 4.11 clear-button lesson: a self-unmounting button at rest fakes
  // a states violation). The month-only garden previews the DatePicker
  // composition's single-size anatomy (the label is not a button —
  // ADDENDUM §3.4-2).
  const todayParts = { year: new Date().getFullYear(), month: new Date().getMonth() + 1, day: new Date().getDate() };
  const thisMonth = formatDateParts({ year: todayParts.year, month: todayParts.month, day: 1 });
  const [financePeriod, setFinancePeriod] = useState<PeriodValue>({ size: 'month', start: thisMonth });
  const [weekPeriod, setWeekPeriod] = useState<PeriodValue>({ size: 'week', start: formatDateParts(weekStartOf(todayParts, 0)) });
  // القرار 89 (MICRO-FINANCE-WEEK-1.0 §2.1): رأس البطاقة — الأسبوع
  //  الحالي والأسبوع الأبعد (كلمتا التطبيق وصفّاه بالسلاسل المثبتة
  //  نفسها التي رسمها المرجع W01 — العينات هنا للشكل لا لليوم الحي).
  const [cardWeek, setCardWeek] = useState<PeriodValue>({ size: 'week', start: '22/11/2026' });
  const [cardFarWeek, setCardFarWeek] = useState<PeriodValue>({ size: 'week', start: '08/11/2026' });
  const [dayPeriod, setDayPeriod] = useState<PeriodValue>({ size: 'day', start: formatDateParts(todayParts) });
  const [monthOnlyPeriod, setMonthOnlyPeriod] = useState<PeriodValue>({ size: 'month', start: thisMonth });
  // عيّنة الحد الأقصى حيّة أيضاً (كانت قيمة ثابتة بلا onChange فكان سهمها لا يفعل شيئاً — ds-lab-live).
  const [maxMonthPeriod, setMaxMonthPeriod] = useState<PeriodValue>({ size: 'month', start: '01/12/2027' });
  // MICRO-R7 (2/09-week-and-month §ب): شريط الحجم الواحد mds-period-bar —
  // الشهر الحالي بوسطه الحي («اليوم 27»)، والشهر البعيد الذي يرجعه الوسط
  // («ارجع لليوم» + --away)، والأسبوع المطوي على البطاقة نفسها. التقويم
  // المثبت 27/11/2026 كما بقية حدائق المختبر.
  const [barMonth, setBarMonth] = useState<PeriodValue>({ size: 'month', start: '01/11/2026' });
  // البند 256: زر الوسط في الشهر الحالي يرجع إلى الشهر نفسه فلا يتغير شيء —
  // ضغطته تُعدّ في سطر تحت العيّنة.
  const [barTodayPresses, setBarTodayPresses] = useState(0);
  const [barAwayMonth, setBarAwayMonth] = useState<PeriodValue>({ size: 'month', start: '01/12/2026' });
  const [barFoldFrom, setBarFoldFrom] = useState('2026-11-22');
  const stepIsoWeek = (iso: string, delta: 1 | -1): string => {
    const d = new Date(`${iso}T00:00:00`);
    d.setDate(d.getDate() + 7 * delta);
    return d.toISOString().slice(0, 10);
  };
  /* القرار 89 (رأس البطاقة الحي): العنوان والسطر التحتاني يُشتقان من
     قيمة الأسبوع نفسها كما يفعل WeekBalanceCard — «هذا الأسبوع» والتاريخ
     في أسبوع المثبت، والتاريخ عنواناً وكلمة البعد (قبل أسبوع/أسبوعين/
     N أسابيع) تحته في الأبعد، فسهمَي الرأس حيّان في المختبر. */
  const cardHead = (v: PeriodValue) => {
    const start = parseDateParts(v.start) ?? { year: 2026, month: 11, day: 22 };
    const startParts = { year: start.year, month: start.month, day: start.day };
    const endParts = fromEpochDays(epochDays(startParts) + 6);
    const range = `${start.day} إلى ${endParts.day}/${endParts.month}`;
    const weeks = Math.round((epochDays(startParts) - epochDays({ year: 2026, month: 11, day: 22 })) / 7);
    if (weeks === 0) return { title: t('period.thisWeek'), sub: range };
    const away = weeks === 1 ? 'قبل أسبوع' : weeks === 2 ? 'قبل أسبوعين' : `قبل ${Math.abs(weeks)} أسابيع`;
    return { title: range, sub: away };
  };
  // 4.14 — MonthGrid: §3.5-10's data (11/2026, today 27, selected 30) with
  // items dots; the range garden starts from a
  // COMPLETE draft (pressing a day restarts it — the live gate's own
  // proof); the view garden shows the no-buttons anatomy.
  const [monthDay, setMonthDay] = useState<string | undefined>('30/11/2026');
  const [monthRange, setMonthRange] = useState<MonthGridRange | undefined>({ start: '02/11/2026', end: '05/11/2026' });
  // K3.1/K3.2 (A5): the plain-shape day and the HOST-owned collapse
  // state — the lab stores it, so the user finds the calendar as they
  // left it (the standard's own contract).
  const [plainDay, setPlainDay] = useState<string | undefined>('27/11/2026');
  const [monthCollapsed, setMonthCollapsed] = useState(false);
  // البند 157 (القرار 73أ): the tracked fold's LIVE sweep — the lab owns
  // the progress (the host owns the gesture on the real phone) and the
  // grid draws it: the probe steps this value for its monotonic ladder.
  const [foldSweep, setFoldSweep] = useState(0.5);
  // MICRO-ORDERS-CALENDAR-1.0 (أ2/أ3): the tile gardens' own day — the
  // approved orders calendar's white tiles, today's ring, the selected
  // fill, and the adjacent-month days of the selected week.
  const [tileDay, setTileDay] = useState<string | undefined>('29/12/2026');
  // MA3.10 — the month title garden: where the title appears it reads
  // the formatPeriod month form («11/2026»-shaped, MANAGE §3.10) and the
  // NAME stays with the screen reader. It starts at the CURRENT month
  // (the 4.13 convention): at rest the jump button «هذا الشهر» never
  // exists — it mounts only after a live step away and unmounts on its
  // own press, so the states scan never meets it. The arrows really step
  // the month and the grid follows; the November payment dots show when
  // the garden walks back to them.
  const [monthTitlePeriod, setMonthTitlePeriod] = useState<PeriodValue>({ size: 'month', start: thisMonth });
  // 4.15 — DatePicker: §3.4-10's data («30/11/2026» chosen at rest) plus
  // an empty garden whose pick demos the field's own sheet; the error
  // line shows when a save happens with nothing chosen (§3.4-4).
  const [dueDate, setDueDate] = useState<string | undefined>('30/11/2026');
  const [typedDate, setTypedDate] = useState<string | undefined>(undefined);
  const [dueDateError, setDueDateError] = useState(false);
  // 4.16 — PartyPicker: §1.10-10's data (the four parties) with phone
  // second lines and a debt line (Money at the end — hidden amounts
  // apply). The field starts EMPTY: the clear button unmounts on its own
  // press (the 4.11 lesson — it shows with ANY value), so it never rests
  // in the scan; a pick fills the field and reveals it live.
  const partyItems: readonly PartyOption[] = [
    { value: 'salma', label: parties[0], caption: '0790000000' },
    { value: 'abu', label: parties[1], debt: '45' },
    { value: 'rana', label: parties[2] },
    { value: 'khaled', label: parties[3], caption: '0781112223' },
  ];
  const [saleParty, setSaleParty] = useState<PartyOption | undefined>(undefined);
  // 4.17 — FundPicker: صندوقان فقط في كل عيّنة (قرار المالك 2027-01-02
  // وقرار 89): «نقد» و«حساب» بأرصدتهما — الشكل المعتمد زرّان جنب
  // بعضهما تحت كل واحد رصيده (كالمحاكي المنشور). عيّنات الثلاثة
  // والخمسة صناديق القديمة معلَّمة «قديم» فتخفيها قاعدة المعرض.
  const fundItems: readonly FundOption[] = [
    { value: 'cash', label: 'نقد', balance: '271.250', leading: <FundCashIcon size={16} /> },
    { value: 'bank', label: 'حساب', balance: '327.250', leading: <FundBankIcon size={16} /> },
  ];
  /* قديم — لا يُعرض: عيّنات ما قبل قرار الصندوقين (3 و5 صناديق). */
  const oldFundItems: readonly FundOption[] = [
    ...fundItems,
    { value: 'petty', label: 'المصروف النثري', balance: '-3', leading: <FundCashIcon size={16} /> },
  ];
  const manyFunds: readonly FundOption[] = [
    ...fundItems,
    { value: 'savings', label: 'صندوق التوفير', balance: '90', leading: <FundBankIcon size={16} /> },
    { value: 'reserve', label: 'صندوق الاحتياط', balance: '12.5', leading: <FundBankIcon size={16} /> },
  ];
  const [movementFund, setMovementFund] = useState<string | undefined>('cash');
  const [manyFund, setManyFund] = useState<string | undefined>('cash');
  /* جولة المكوّنات (31/12/2026، البند 3): عيّنة الخطأ حيّة — بلا صندوق مختار يظهر
     سطر «اختر الصندوق»، واختيار صندوق يذهب به. */
  const [errFund, setErrFund] = useState<string | undefined>(undefined);
  const [transferFrom] = useState<string | undefined>('cash');
  const [transferTo, setTransferTo] = useState<string | undefined>(undefined);
  /* البند 37: ورقتا التعديل والإلغاء (V02/V05) — تفتحان بالضغط داخل
     إطار الهاتف (قَبول 4.17). الحركة الأصلية: مصروف 7.000 من نقد،
     والأرصدة نقد 271.250 وحساب 324.250 وربح الشهر 412.000. */
  const [editSheetOpen, setEditSheetOpen] = useState(false);
  const [cancelSheetOpen, setCancelSheetOpen] = useState(false);
  /* البند 36: بند في نموذج البيع — صف ObjectRow يُضغط فيفتح ورقة
     «تعديل البند» (الوصف والعدّاد وسعر الوحدة — P-62 وconf94 ب3). */
  const [saleLineOpen, setSaleLineOpen] = useState(false);
  const [saleLineQty, setSaleLineQty] = useState(1);
  const [saleLinePrice, setSaleLinePrice] = useState('7.500');
  /* المجموع = الكمية × سعر الوحدة (فلساً) — كما يحسبه النموذج. */
  const saleLineTotal = `${((Math.round(Number.parseFloat(saleLinePrice || '0') * 1000) || 0) * saleLineQty) / 1000}`;
  const [editAmount, setEditAmount] = useState('7.000');
  const [editFund, setEditFund] = useState('cash');
  const editFils = Math.round(Number.parseFloat(editAmount || '0') * 1000) || 0;
  const editValid = editFils > 0;
  const editUnchanged = editValid && editFils === 7000 && editFund === 'cash';
  /* «بعد الحفظ» يعرض ما سيتغير وحده (§3): تغيير الصندوق يُظهر
     القديم والجديد معاً، وربح الشهر يتبع المبلغ وحده. */
  const editRows = !editValid || editUnchanged
    ? []
    : editFund === 'cash'
      ? [
          { label: 'نقد', now: '271.250', after: `${((271250 + 7000 - editFils) / 1000).toFixed(3)}` },
          { label: 'ربح الشهر', now: '412.000', after: `${((412000 + 7000 - editFils) / 1000).toFixed(3)}` },
        ]
      : [
          { label: 'نقد', now: '271.250', after: '278.250' },
          { label: 'حساب', now: '324.250', after: `${((324250 - editFils) / 1000).toFixed(3)}` },
          ...(editFils === 7000
            ? []
            : [{ label: 'ربح الشهر', now: '412.000', after: `${((412000 + 7000 - editFils) / 1000).toFixed(3)}` }]),
        ];
  // 4.18 — PhotoUploader: §1.11-10's data (4 photos, the first the
  // cover, one UPLOADING — the pulse with no buttons). The FAILED tile
  // (with its retry) rides the tests only: its retry unmounts on its own
  // press, so it never rests in the scan (the 4.11 lesson); the shots
  // capture it through the failed-state fixture... at rest here it is
  // idle, and the pulse keeps the fourth tile's own state demo.
  const [photos, setPhotos] = useState<readonly PhotoItem[]>([
    { value: 'p1', url: 'data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 300 300%27%3E%3Crect width=%27300%27 height=%27300%27 fill=%27%23c96f4a%27/%3E%3Ccircle cx=%27150%27 cy=%27112%27 r=%2756%27 fill=%27%23f2e5c9%27/%3E%3Cpath d=%27M0 300h300V198c-50-30-100-30-150-15s-100-22-150-15z%27 fill=%27%238a5a42%27/%3E%3C/svg%3E' },
    { value: 'p2', url: 'data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 300 300%27%3E%3Crect width=%27300%27 height=%27300%27 fill=%27%234a8a7a%27/%3E%3Ccircle cx=%27150%27 cy=%27112%27 r=%2756%27 fill=%27%23f2e5c9%27/%3E%3Cpath d=%27M0 300h300V198c-50-30-100-30-150-15s-100-22-150-15z%27 fill=%27%232f5a4e%27/%3E%3C/svg%3E' },
    { value: 'p3', url: 'data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 300 300%27%3E%3Crect width=%27300%27 height=%27300%27 fill=%27%235a6a9e%27/%3E%3Ccircle cx=%27150%27 cy=%27112%27 r=%2756%27 fill=%27%23f2e5c9%27/%3E%3Cpath d=%27M0 300h300V198c-50-30-100-30-150-15s-100-22-150-15z%27 fill=%27%2339466b%27/%3E%3C/svg%3E' },
    { value: 'p4', url: 'data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 300 300%27%3E%3Crect width=%27300%27 height=%27300%27 fill=%27%239e7a5a%27/%3E%3Ccircle cx=%27150%27 cy=%27112%27 r=%2756%27 fill=%27%23f2e5c9%27/%3E%3Cpath d=%27M0 300h300V198c-50-30-100-30-150-15s-100-22-150-15z%27 fill=%27%23685039%27/%3E%3C/svg%3E', state: 'uploading' },
  ]);
  // أ4 — the driver's single photo (spec 3.1 §2.3.5): the resting specimen
  // rides the 4:5 portrait photo; the empty add tile + the two buttons demo
  // through the second specimen below (the change button opens the picker).
  // Inline data-URI SVG portraits everywhere in أ4's lab specimens: they load
  // offline on BOTH engines (the lab's picsum photos ride the network and
  // WebKit's external fetch stalls in sandboxed runs).
  const [driverPhotos, setDriverPhotos] = useState<readonly PhotoItem[]>([
    { value: 'driver-photo', url: DRIVER_PHOTO },
  ]);
  // 4.20 — SlideToConfirm: the driver step's full cycle — the confirm
  // rides the real flow (loading → done), and the track always returns
  // to idle so every scan press finds it mounted (the 4.11 lesson).
  const [slideState, setSlideState] = useState<'idle' | 'loading' | 'done'>('idle');
  useEffect(() => {
    if (slideState === 'idle') return undefined;
    const ms = slideState === 'loading' ? 800 : 1600;
    const timer = window.setTimeout(
      () => setSlideState(slideState === 'loading' ? 'done' : 'idle'),
      ms,
    );
    return () => window.clearTimeout(timer);
  }, [slideState]);
  // 4.21 — PriceTierBuilder: garden 1 carries §1.14-10's own data (the
  // open «50 فما فوق» tail — no add button there by criterion 2's own
  // consequence); garden 2 closes its tail so the add button lives, and
  // both lists stay live through the real onChange.
  const [tierItems, setTierItems] = useState<readonly PriceTier[]>([
    { value: 't1', from: 1, to: 9, price: 2.5 },
    { value: 't2', from: 10, to: 49, price: 2.25 },
    { value: 't3', from: 50, price: 2 },
  ]);
  // 4.24 — Disclosure: the lab garden's own open state (the press rides
  // the real onChange).
  const [disclosureOpen, setDisclosureOpen] = useState(false);
  // R3/7: بطاقة الأسئلة (الوكيل الخامس) — السؤال المفتوح في عيّنة القائمة.
  const [helpOpen, setHelpOpen] = useState(1);

  // 4.26 — LinkedObjects: the §3.6-10 pair (طلب 1175 ↔ توصيل ت1، ودين سلمى)
  // rides both forms; the chip press opens the lab's mini detail sheet, and
  // the md garden links/unlinks through the real onChange.
  const [linkedItems, setLinkedItems] = useState<readonly LinkedObject[]>([
    { value: 'd1', mode: 'delivery', leading: <NavDeliveryIcon size={16} />, label: 'توصيل · عرض سعر وصل', trailing: <StatusBadge tone="waiting" label="بانتظارك" /> },
    { value: 'debt1', mode: 'debt', leading: <DebtIcon size={16} />, label: <>دين · لك <Money value="45" /></>, trailing: <StatusBadge tone="info" label="مؤكد" /> },
    // القرار 85 §3: حركة مرتبطة — الدائرة في «مرتبط بـ» بمقاس 20 لا
    // أصغر، ولونها من معناها (direction)، ورمادية الشكل عند الإخفاء.
    { value: 'm1', mode: 'movement', leading: <MoneyInIcon size={20} />, direction: 'in' as const, label: <>حركة · تحصيل <Money value="35" /></> },
    { value: 'm2', mode: 'movement', leading: <MoneyOutIcon size={20} />, direction: 'out' as const, label: <>حركة · سداد <Money value="20" /></> },
  ]);
  const [linkedOpen, setLinkedOpen] = useState<LinkedObject | null>(null);

  // 4.27 — ErrorState: the retry press really runs — the button spins,
  // then the sentence alternates between the two dictionary forms. The two
  // gardens carry SEPARATE busy flags so one's spin never disables the
  // other's press (the lab-live gate presses them in sequence).
  const [errorBusy, setErrorBusy] = useState(false);
  const [errorRecovered, setErrorRecovered] = useState(false);
  const [bannerBusy, setBannerBusy] = useState(false);
  const [bannerStamp, setBannerStamp] = useState('آخر تحديث 10:42 ص');
  // The retry REALLY recovers: the error block unmounts and the content
  // row returns; pressing the row re-fails the fetch (the live cycle). The
  // banner garden's retry advances the last-update stamp.
  const retry = () => {
    setErrorBusy(true);
    window.setTimeout(() => {
      setErrorBusy(false);
      setErrorRecovered(true);
    }, 400);
  };
  const retryBanner = () => {
    setBannerStamp((stamp) => (stamp === 'آخر تحديث 10:42 ص' ? 'آخر تحديث 1:15 م' : 'آخر تحديث 10:42 ص'));
    setBannerBusy(true);
    window.setTimeout(() => setBannerBusy(false), 900);
  };
  // 4.29 — ObjectSheet: the row press opens the full anatomy (the row's
  // own EntityMark is the shared element of the connected morph); the
  // state keys open the loading/error/locked forms. The error's retry
  // REALLY refetches: the sheet rests its loading skeletons, then the
  // anatomy returns.
  const [objectSheetState, setObjectSheetState] = useState<'idle' | 'loading' | 'error' | 'locked'>('idle');
  const [objectSheetOpen, setObjectSheetOpen] = useState(false);
  const [objectActionsOpen, setObjectActionsOpen] = useState(false);
  const openObjectSheet = (state: 'idle' | 'loading' | 'error' | 'locked') => {
    setObjectSheetState(state);
    setObjectSheetOpen(true);
  };
  const retryObjectSheet = () => {
    setObjectSheetState('loading');
    window.setTimeout(() => setObjectSheetState('idle'), 600);
  };
  // 4.30 — GoogleSignInSlot: the lab has NO network (and no Google
  // client id), so the button never draws — the honest lab states are
  // the spec's own: the loading skeleton (which rests exactly as the
  // spec describes it), the busy guard, and the error line with its
  // live retry. The full/bar forms both show; the cycle key walks the
  // states a real app walks.
  const [googleState, setGoogleState] = useState<'loading' | 'idle' | 'busy' | 'error'>('loading');
  const cycleGoogle = () => {
    setGoogleState((cur) => (cur === 'loading' ? 'idle' : cur === 'idle' ? 'busy' : cur === 'busy' ? 'error' : 'loading'));
  };
  const retryGoogle = () => {
    setGoogleState('busy');
    window.setTimeout(() => setGoogleState('idle'), 700);
  };
  const [tierItemsClosed, setTierItemsClosed] = useState<readonly PriceTier[]>([
    { value: 'c1', from: 1, to: 4, price: 3 },
    { value: 'c2', from: 5, to: 9, price: 2.75 },
  ]);
  const monthItems: Record<string, number> = {
    '23/11/2026': 1,
    '24/11/2026': 2,
    '25/11/2026': 3,
    '27/11/2026': 3,
    '30/11/2026': 1,
  };
  // 4.15 — the movement sheet's own date field: the chips' «تاريخ آخر»
  // now opens the LIBRARY's real month sheet (the DatePicker composition,
  // ADDENDUM §3.4-2) — the interim host picker is gone.
  const [movementSheetDate, setMovementSheetDate] = useState<string | undefined>('27/11/2026');
  const quickDates = [
    { value: '27/11/2026', label: t('dateWord.today') },
    { value: '26/11/2026', label: t('dateWord.yesterday') },
    { value: '28/11/2026', label: t('dateWord.tomorrow') },
  ];
// MA5 (PLAN-MANAGE §4.1–4.12): the manage composition page's state — every
  // flow runs live (the lab-live contract) and the six MB5 components' places
  // carry the «يُكمَّل بعد الدمج» mark (the MA4 ruling).
  const [mangFormOpen, setMangFormOpen] = useState(false);
  const [mangFormSave, setMangFormSave] = useState<'idle' | 'sending' | 'saved' | 'failed'>('idle');
  const [mangFormLanded, setMangFormLanded] = useState(false);
  const [mangMoreShown, setMangMoreShown] = useState(false);
  const [mangBox, setMangBox] = useState('cash');
  const [mangPaySource, setMangPaySource] = useState('cash');
  const [mangPersonal, setMangPersonal] = useState(false);
  const [mangNewOpOpen, setMangNewOpOpen] = useState(false);
  const [mangConfirmOpen, setMangConfirmOpen] = useState(false);
  const [mangRecon, setMangRecon] = useState<string | undefined>(undefined);
  const [mangReconDone, setMangReconDone] = useState(false);
  const [mangProductsOpen, setMangProductsOpen] = useState(false);
  const [mangArchived, setMangArchived] = useState(false);
  const [mangComponents, setMangComponents] = useState<{ name: string; cost: string }[]>([
    { name: 'قماش ساتان', cost: '8' },
    { name: 'بطانة قطنية', cost: '3.250' },
  ]);
  const [mangLineOpen, setMangLineOpen] = useState(false);
  const [mangQty, setMangQty] = useState(2);
  const [mangDate, setMangDate] = useState('27/11/2026');
  const openMangForm = () => {
    setMangNewOpOpen(false);
    setMangFormOpen(true);
    setMangMoreShown(false);
    setMangFormSave('idle');
    setMangFormLanded(false);
  };

  // Every interactive lab sample stays LIVE (owner note §1 / ds-lab-live):
  // the error and long samples keep their point (the error contract, the
  // long-number drop) while remaining editable.
  const [rejectionDemo, setRejectionDemo] = useState('');
  const [amountErrorDemo, setAmountErrorDemo] = useState('');
  const [amountLongDemo, setAmountLongDemo] = useState('1,250,000.125');
  // MICRO-R8: the empty price field — «اكتب السعر» instead of 0.000.
  const [priceDemo, setPriceDemo] = useState('');
  // MICRO-R8: the «أضف مدة» line instead of the full field.
  const [quickDuration, setQuickDuration] = useState<number | undefined>(undefined);
  // DIAGNOSIS 270: the «أضف وقتاً» quick time line beside the full field.
  const [quickTime, setQuickTime] = useState<number | undefined>(undefined);
  // Catalog samples: the exit motion plays on dismiss, THEN the app
  // (here, the lab) removes the sheet — remounted fresh at once so the
  // sample stays for review and the press scan (23.2) keeps hitting it.
  const [sheetSampleKey, setSheetSampleKey] = useState(0);
  /* MICRO-R7 12 (S01): the choice sheet's own picked fund — the press moves
     the ✓ and the aria-current both ways. */
  const [choiceFund, setChoiceFund] = useState(0);
  // The wrapped-bar sheet specimen (DIAGNOSIS-PHONE #1's evidence): the
  // sim's composition — content AND bar inside one wrapper. Remounts on
  // its own dismiss like the default specimen above it.
  const [wrappedSheetKey, setWrappedSheetKey] = useState(0);
  // The Toast garden's «تراجع» replays the sample so the press always has a
  // visible effect (the enter motion) — the exit+remount loop of 23.12.
  const [toastUndoKey, setToastUndoKey] = useState(0);
  const [confirmSampleKey, setConfirmSampleKey] = useState(0);
  const [toastText, setToastText] = useState<string | null>(null);
  const [pageState, setPageState] = useState<'normal' | 'loading' | 'empty'>('normal');
  const [view, setView] = useState<'compose' | 'catalog' | 'gallery'>(() => viewFromUrl());
  /* 3ب.0 (owner note 2026-11-27): the compose view fills the phone screen as
     a real app and the lab tools fold behind one small button that opens a
     Sheet. ?tools=1 pins the classic strip above the framed screen — the
     documented target of every gate (resolve_page_target appends it). */
  const [toolsPinned] = useState(
    () => typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('tools') === '1',
  );
  const [toolsOpen, setToolsOpen] = useState(false);

  /* أ16 (ACCOUNT-PANEL-1.0): لوحة الحساب الجانبية — the LIVE account
     panel. One entry (the switcher, subject/target per state) opens the
     real fixed SidePanel carrying the full composition (ب4–ب7): the
     header (the lg mark as a «غيّر الصورة» button + the camera badge,
     the name/project/role lines, the close IconButton), «مشاريعي
     وأدواري» with ✓ on the current, the quick pair (the real Toggle
     riding the page's own hidden state + the notifications row), the
     settings trio with the five new icons, the bottom pair, and the
     version line. Android back is the documented app pattern, live: the
     open pushes a history entry and popstate closes the panel — the
     fifth close way, proven by the section's own «رجوع أندرويد» button. */
  /* ج7 (MAIN-SCREENS-1.1 §5.3, the السائق column): the live account
     screen under the driver density — the panel's every motion duration
     rides ×0.75 (the mds-side-panel--driver modifier), both ways by the
     toggle. */
  const [accountDriverDensity, setAccountDriverDensity] = useState(false);
  /* MICRO-R7 13 (أمر الجولة): قائمة طويلة (دليل التمرير تحت الرأس الثابت)
     وإطار الشاشة القصيرة 360×640 — مفتاحا عرض في حديقة اللوحة. */
  const [accountLongList, setAccountLongList] = useState(false);
  /* جولة المكوّنات (أمر المالك، البند 3): layout="list" — الجسم بلا حشوة
     والمحتوى يحمل حشوته (K01). */
  const [accountListLayout, setAccountListLayout] = useState(false);
  const [accountShortFrame, setAccountShortFrame] = useState(false);
  /* ج6 (MAIN-SCREENS-1.1 §4.1/§4.2): the ORDERS strip's own states — the
     month-mode period, the selected day, and the calendar/list view the
     trailing tile flips (a real state change both ways). */
  const [ordersView, setOrdersView] = useState<'calendar' | 'list'>('calendar');
  /* §4.1–4.2's own data, now PINNED to the frozen calendar (الجمعة
     27/11/2026 — #36's today prop) instead of the real clock: the strip's
     own AgendaList rows are already 27/11 and 30/11, so the calendar side
     now matches them on every device date. Today carries the attention
     dot AND the selection (§4.2's own combined state — the ring stays on
     the filled square), the 20th 2 items and the 30th 1 — §4.2's own
     November data. At rest the period IS the pinned month, so the
     compact jump never rides the row. */
  const ordersToday = { year: 2026, month: 11, day: 27 };
  const ordersDate = (offset: number) => formatDateParts(fromEpochDays(epochDays(ordersToday) + offset));
  const [ordersDay, setOrdersDay] = useState(ordersDate(0));
  const [ordersPeriod, setOrdersPeriod] = useState<PeriodValue>({
    size: 'month',
    start: formatDateParts(ordersToday),
  });
  /* The repair round, item 7: the OUTSIDE-month orders strip — the same
     ج6 anatomy but pinned a month BACK (today stays 27/11), so «هذا
     الشهر» rides the row beside the trailing tile. This is the exact
     crowding the 200% starvation defect lived on (the label starved to
     «.1"); the repaired row keeps the label readable and lets the jump
     button and the tile wrap to a second line (flip the 200% key above
     the catalog to see it). Its own live tile toggle — a real flip both
     ways, independent of the strip beside it. */
  const [ordersAwayView, setOrdersAwayView] = useState<'calendar' | 'list'>('calendar');
  const [ordersAwayPeriod, setOrdersAwayPeriod] = useState<PeriodValue>({
    size: 'month',
    start: '01/10/2026',
  });
  /* ج5 (MAIN-SCREENS-1.1 §2.2/§2.3): the status hero garden's own states —
     the driver's reception words (D-13: «تستقبل الطلبات» ⇄ «أوقفت
     الاستقبال», flipped by the line's own link — a real state change) and
     the loading skeleton (on at rest so the garden carries it; the toggle
     flips it back). */
  const [heroReceiving, setHeroReceiving] = useState(true);
  const [heroLoading, setHeroLoading] = useState(true);
  const [accountOpen, setAccountOpen] = useState(false);
  /* K4 (A4): حالة قائمة مشاريع رأس اللوحة في حديقة ProjectSwitcher. */
  const [panelListOpen, setPanelListOpen] = useState(false);
  /* MICRO-R7 13 §4: كل الأدوار تستعمل القائمة نفسها — المالك، والسائق،
     والمورّد، والمراجع. */
  const [accountRole, setAccountRole] = useState<'owner' | 'driver' | 'supplier' | 'reviewer'>('owner');
  const [accountPhoto, setAccountPhoto] = useState(true);
  const [accountProject, setAccountProject] = useState(0);
  /* ج4 (MAIN-SCREENS-1.1 §1.2): the main bar garden's own axes — the
     bell's unread dot (on at rest so the garden carries it) and the
     scrolled hairline signal (the host caption prop — 23.16). */
  const [bellUnread, setBellUnread] = useState(true);
  const [barCaption, setBarCaption] = useState(false);
  /* ج3 (MAIN-SCREENS-1.1 §1.2): the other-interface dot on the account box —
     on at rest so the garden carries it by default (the dot is a state the
     lab proves in both directions: the toggle flips it). */
  const [accountUnread, setAccountUnread] = useState(true);
  /* The project-switcher section's own bar garden dot (its own toggle). */
  const accountRef = useRef<SidePanelHandle | null>(null);
  useEffect(() => {
    if (!accountOpen) return;
    history.pushState({ mdsSidePanel: true }, '');
    const onPop = () => setAccountOpen(false);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [accountOpen]);
  const accountName =
    accountRole === 'owner' ? projects[accountProject] : accountRole === 'driver' ? drivers[0] : parties[0];
  const accountCaption =
    accountRole === 'owner'
      ? t('role.owner')
      : accountRole === 'driver'
        ? t('role.driver')
        : accountRole === 'supplier'
          ? t('role.supplier')
          : t('role.reviewer');
  const accountPhotoSrc = accountRole === 'driver' ? DRIVER_PHOTO : ENTITY_PHOTO_LG;
  const accountTitleId = 'account-panel-title-live';
  const notificationsClosed = accountRole === 'driver';
  /* ج7 (MAIN-SCREENS-1.1 §5.3): the live account screen itself — hoisted
     to a variable so the driver-density provider can wrap the WHOLE
     screen (the bar, the content, and the panel). */
  const accountScreen = (
    <>
              {/* ج4: the live account screen rides the MAIN bar — the menu
                  button opens the panel (K4/A13), the bell and Ask ride the
                  flush pair. */}
              <ContextBar label={t('lab.h.contextBar')} variant="main">
                {/* K4 (A13 حذف مربع الحساب — القرار 47/N4): مدخل اللوحة
                    صار زر القائمة — بلاطة بلمس 48 وhaspopup وexpanded
                    بالنقطة غير المقروءة عليه بالشكل نفسه، والهوية كلها
                    في رأس اللوحة (21.1). */}
                <IconButton
                  variant="secondary"
                  label="القائمة"
                  aria-haspopup="dialog"
                  aria-expanded={accountOpen}
                  onPress={() => setAccountOpen(true)}
                  data-ds-check="side-panel-entry"
                >
                  <MenuIcon />
                  {accountUnread ? <span className="lab-bell-dot" aria-hidden="true" /> : null}
                </IconButton>                <NotificationsBell count={notifUnread} label={t('sr.notifications')} onPress={() => setNotifOpen(true)} />
              </ContextBar>
              {/* 72ب (17/12/2026، البند 145-ب): نمط الشريط الفرعي بعد
                  القرار — زر الرجوع وحده في خانة البداية والاسم يملأ
                  المركز؛ لا مدخل لوحة حساب في الشريط الفرعي لأي دور
                  (البند 81 التاريخي: كان المربع/زر القائمة هنا — سقط
                  بالقرار؛ مدخل اللوحة عرض الشريط الرئيسي أعلاه).
                  probe-81-account-200 التاريخي وثّق نمط المربع الذي
                  أحالته 72ب إلى التقاعد.
                  البند 367 (m23 على webkit): الشريطان هنا متلاصقان في
                  إطار واحد (تركيب حديقة لا يقع في التطبيق)، وhit-test
                  في webkit يردّ زر «رجوع» من الشريط الثاني لنقطة في
                  وسط زر «القائمة» في الأول (‏elementsFromPoint يصيب).
                  غلاف سياق تراكم خاص للشريط الفرعي يفصل الاثنين بلا
                  أثر بصري (قياس webkit: المركز يعود إلى زر القائمة). */}
              <div className="lab-account-subbar">
                <ContextBar label={t('account.settingsApp')} data-ds-check="context-bar-sub-account">
                  <IconButton label={t('sr.back')} onPress={() => setToastText(t('button.back'))}>
                    <ArrowNextIcon /> {/* D9: سهم الرجوع بذيل */}
                  </IconButton>
                </ContextBar>
              </div>
              <div className="lab-account-behind">
                <Surface>
                  <ObjectRow label={parties[0]} caption={t('row.sampleCaption')} value="1,245.750" trailing={t('row.sampleTime')} />
                  {/* القرار 21 (DIAGNOSIS #51): سطر «اليوم» (L6) — كلمة
                      «اليوم» والمجموع بالتراكوتا. والقرار 71: العلامة
                      الثابتة — السطر وحدة إشارة واحدة في الفحص 34. */}
                  <ObjectRow label="طلبات اليوم" highlight="اليوم" caption="الجمعة 27/11" value="12" data-ds-signal-line="l6-today" />
                  <ObjectRow label={t('kv.delivery')} caption={t('row.sampleCaption')} value="980" />
                </Surface>
              </div>
              <div className="lab-account-tools">
                {/* م3: the md text buttons ride the 48 touch floor — a sm
                    row would sit at 44 with no container to grow it. */}
                <Button variant="text" onClick={() => setAccountRole('owner')}>{t('role.owner')}</Button>
                <Button variant="text" onClick={() => setAccountRole('driver')}>{t('role.driver')}</Button>
                <Button variant="text" onClick={() => setAccountRole('supplier')}>{t('role.supplier')}</Button>
                <Button variant="text" onClick={() => setAccountRole('reviewer')}>{t('role.reviewer')}</Button>
                {/* MICRO-R7 13 (أمر الجولة): قائمة طويلة تُمرَّر تحت الرأس
                    الثابت — وعروض 360×640 (الشاشة القصيرة). */}
                <Button variant="text" className={accountLongList ? 'lab-key lab-key--on' : 'lab-key'} onClick={() => setAccountLongList(v => !v)}>قائمة طويلة</Button>
                <Button variant="text" className={accountListLayout ? 'lab-key lab-key--on' : 'lab-key'} onClick={() => setAccountListLayout(v => !v)} data-ds-check="side-panel-layout-list">layout=list</Button>
                <Button variant="text" className={accountShortFrame ? 'lab-key lab-key--on' : 'lab-key'} onClick={() => setAccountShortFrame(v => !v)}>360×640</Button>
                <Button variant="text" onClick={() => setAccountPhoto((v) => !v)}>{t('account.state.noPhoto')}</Button>
                {/* ج3: the other-interface dot's own toggle (§1.2). */}
                <Button variant="text" onClick={() => setAccountUnread((v) => !v)}>{t('account.otherInterface')}</Button>
                {/* ج7: the driver density's own toggle (§5.3 — ×0.75). */}
                <Button variant="text" onClick={() => setAccountDriverDensity((v) => !v)}>{t('role.driver')}</Button>
                <Button
                  variant="text"
                  onClick={() => {
                    if (!accountOpen) return;
                    history.back();
                  }}
                >
                  {t('a.back')}
                </Button>
              </div>
    </>
  );


  const accountPanelChildren = (
    <>
      {/* ب4 — الرأس: الصورة زر «غيّر الصورة» مع شارة الكاميرا عند النهاية،
          ثم الاسم ثم سطر المشروع ثم الدور، وزر الإغلاق في النهاية. */}
      <div className="lab-account-head">
        <div className="lab-account-head-row">
          <button
            type="button"
            className="lab-account-mark"
            aria-label={accountPhoto ? t('account.changePhoto') : t('account.addPhoto')}
            onClick={() => setAccountPhoto((v) => !v)}
          >
            <EntityMark size="lg" src={accountPhoto ? accountPhotoSrc : undefined} value={accountName} />
            <span className="lab-account-camera" aria-hidden="true">
              <CameraIcon size={14} />
            </span>
          </button>
        </div>
        <h2 id={accountTitleId} className="mds-type-title-card lab-account-name" tabIndex={-1}>
          {accountName}
        </h2>
        <div className="mds-type-body lab-account-line">
          {accountRole === 'driver' ? t('account.driverLine', { number: 1042 }) : projects[accountProject]}
        </div>
        <div className="mds-type-caption lab-account-role">{accountCaption}</div>
      </div>
      {/* ب5أ — «مشاريعي وأعمالي» (البند 24): الصف الحالي مع ✓ */}
      <Section label={t('account.myProjects')}>
        <Surface>
          {projects.slice(0, 2).map((name, i) => (
            <ObjectRow
              key={name}
              label={name}
              caption={t('role.owner')}
              leading={<EntityMark size="md" value={name} />}
              selected={i === accountProject}
              trailing={i === accountProject ? <SelectedIcon size={16} /> : undefined}
              onPress={() => {
                setAccountProject(i);
                accountRef.current?.close();
              }}
            />
          ))}
          {accountRole !== 'owner' ? (
            <ObjectRow
              label={drivers[0]}
              caption={t('role.driver')}
              leading={<EntityMark size="md" src={accountPhoto ? DRIVER_PHOTO : undefined} value={drivers[0]} />}
              selected={accountRole === 'driver'}
              trailing={accountRole === 'driver' ? <SelectedIcon size={16} /> : undefined}
              onPress={() => {
                setAccountRole('driver');
                accountRef.current?.close();
              }}
            />
          ) : null}
        </Surface>
      </Section>
      {/* ب5ب — السريعة: إخفاء المبالغ بمفتاحه الحقيقي، والإشعارات سطر
          حالة (السائق: مغلقة — waiting). */}
      <Surface>
        <ObjectRow
          label={t('button.hideAmounts')}
          caption={t('account.hideAmountsHint')}
          leading={<AmountsHiddenIcon size={20} />}
          trailing={<Toggle label={t('button.hideAmounts')} selected={hidden} onChange={setHidden} />}
        />
        <ObjectRow
          label={t('account.notifications')}
          leading={<NotificationsIcon size={20} />}
          trailing={
            notificationsClosed ? (
              <StatusBadge tone="waiting" />
            ) : (
              <span className="mds-type-caption lab-account-notif-on">{t('account.notificationsOn')}</span>
            )
          }
        />
      </Surface>
      {/* ب5ج — الإعدادات: المشروع (مالك فقط) والتطبيق والحساب */}
      {accountRole === 'owner' ? (
        <Surface>
          <ObjectRow
            label={t('account.settingsProject')}
            caption={projects[accountProject]}
            leading={<SettingsProjectIcon />}
          />
        </Surface>
      ) : null}
      <Surface>
        <ObjectRow label={t('account.settingsApp')} leading={<SettingsAppIcon />} />
        <ObjectRow label={t('account.settingsAccount')} leading={<SettingsAccountIcon />} />
      </Surface>
      {/* ب5د — الأسفل: المساعدة والخروج، ثم الإصدار */}
      <Surface>
        <ObjectRow label={t('account.help')} leading={<HelpIcon />} />
        <ObjectRow label={t('account.signOut')} leading={<SignOutIcon />} />
      </Surface>
      <p className="mds-type-caption lab-account-version">{t('account.versionLine', { version: '0.6.0' })}</p>
    </>
  );

  /* ج7: the live panel itself — hoisted so the driver-density provider
     can wrap it (the toggle wraps the screen above and this panel
     together — the panel's every motion ×0.75 under it). */
  /* MICRO-R7 13 §2: the live panel rides the component's OWN fixed head
     («حسابي») — the inner close and the inner name-as-label retired; the
     long list rides the body's scroll under the head. */
  const accountLivePanel = (
    <SidePanel
      ref={(n: SidePanelHandle | null) => {
        accountRef.current = n;
      }}
      open={accountOpen}
      title="حسابي"
      layout={accountListLayout ? 'list' : 'default'}
      onDismiss={() => setAccountOpen(false)}
    >
      {accountPanelChildren}
      {accountLongList ? (
        <Surface>
          {[
            parties[1]!,
            parties[2]!,
            parties[3]!,
            drivers[1]!,
            suppliers[0]!,
            suppliers[1]!,
            projects[1]!,
            projects[2]!,
            projects[3]!,
            areas[0]!,
            areas[1]!,
            areas[2]!,
          ].map((name) => (
            <ObjectRow key={name} label={name} caption="قائمة طويلة تُمرَّر تحت الرأس الثابت" />
          ))}
        </Surface>
      ) : null}
    </SidePanel>
  );

  /* 2.1 demo sheets — the real destinations of every pressable in both
     views: the project switcher sheet (with the 23.22 «إخفاء المبالغ»
     row), the notifications sheet, the Ask panel sample, the amount
     source sheet («كل رقم مجمّع يُظهر مصدره»), the object-sheet pattern
     (10.2 (5)) and the full needs-you list. */
  const demoSheets = (
    <>
      {projectOpen ? (
        <Sheet label={t('sheet.projectTitle')} onDismiss={() => setProjectOpen(false)}>
          <Surface>
            {projects.slice(0, 2).map((name, i) => (
              <ObjectRow
                key={name}
                label={name}
                caption={t('role.owner')}
                trailing={i === 0 ? <SelectedIcon size={20} /> : undefined}
                onPress={() => setProjectOpen(false)}
              />
            ))}
          </Surface>
          <Surface>
            {/* خ14/ت4 (1.7): the settings row — the icon 20 at the start
                (NO entity mark), the FIXED name «إخفاء المبالغ» (23.22), and
                ✓ at the end only while the setting is ON. */}
            <ObjectRow
              label={t('button.hideAmounts')}
              leading={hidden ? <AmountsHiddenIcon size={20} /> : <AmountsShownIcon size={20} />}
              trailing={hidden ? <SelectedIcon size={20} /> : undefined}
              onPress={() => { setHidden(!hidden); setProjectOpen(false); }}
            />
          </Surface>
        </Sheet>
      ) : null}
      {notifOpen ? (
        /* 4.32 — the REAL NotificationCenter (the 2.1أ mock is gone):
            the fixed 92% frame, the pinned groups, the dot that
            extinguishes. A press opens the object as sheet-2 (the
            center stays under it) and marks the item read in the lab's
            own state so the bell's count stays true (ق2). */
        <NotificationCenter
          items={notifItems}
          state={notifState}
          onPress={(item) => {
            setNotifItems((cur) =>
              cur.map((n) => (n.value === item.value ? { ...n, unread: false } : n)),
            );
            openObjectSheet('idle');
          }}
          onDismiss={() => {
            setNotifOpen(false);
            setNotifState('idle');
          }}
        />
      ) : null}
      {askOpen ? (
        <Sheet label={t('sheet.askTitle')} onDismiss={() => setAskOpen(false)}>
          <Surface>
            <div className="lab-row-entity" style={{ alignItems: 'center' }}>
              <AskSymbolIcon size={28} />
              <TextField
                label={t('ask.amountLabel')}
                placeholder={t('ask.placeholder')}
                value={askText}
                onChange={setAskText}
              />
            </div>
            <ActionBar
              label={t('button.askSend')}
              onPress={() => { setAskOpen(false); setAskText(''); setToastText(t('toast.questionSent')); }}
              leading={false}
            />
          </Surface>
        </Sheet>
      ) : null}
      {sourceOpen ? (
        <Sheet label={t('sheet.sourceTitle')} onDismiss={() => setSourceOpen(false)}>
          <Surface>
            <ObjectRow label={parties[0]} caption={t('row.sampleCaption')} value={<Money value="145.750" />} trailing={t('row.sampleTime')} onPress={() => setSourceOpen(false)} />
            <ObjectRow label={parties[2]} caption={t('row.sampleCaption')} value={<Money value="90" />} trailing={t('row.sampleTime')} onPress={() => setSourceOpen(false)} />
            <ObjectRow label={parties[3]} caption={t('row.sampleCaption')} value={<Money value="12.500" />} trailing={t('row.sampleTime')} onPress={() => setSourceOpen(false)} />
          </Surface>
        </Sheet>
      ) : null}
      {objectOpen ? (
        <Sheet label={t('sheet.objectTitle')} onDismiss={() => setObjectOpen(false)}>
          <Surface>
            <div className="lab-row-entity">
              <span className="lab-name">{t('kv.orderTitle')}</span>
              <Money value="45" debt="forYou" />
            </div>
            <ObjectRow label={t('kv.customer')} caption={parties[0]} />
            <ObjectRow label={t('kv.delivery')} caption={t('notif.timeToday')} />
            <ObjectRow label={t('kv.phone')} caption={t('placeholder.phone')} />
          </Surface>
          <Surface>
            {/* خ20 (1.7): an ACTION row carries NO entity letter mark —
                the movement-in icon rides the icon row (3ب.3ب). */}
            <ObjectRow
              leading={<MovementInIcon size={20} />}
              label={t('button.recordPayment')}
              caption={t('row.sampleCaption')}
              onPress={() => setToastText(t('toast.movementSaved'))}
            />
          </Surface>
        </Sheet>
      ) : null}
      {allOpen ? (
        <Sheet label={t('sheet.allTitle')} onDismiss={() => setAllOpen(false)}>
          <Surface>
            {parties.map((name) => (
              <ObjectRow
                key={name}
                label={name}
                caption={t('row.sampleCaption')}
                value={<Money value="45" />}
                trailing={t('row.sampleTime')}
                onPress={() => setAllOpen(false)}
              />
            ))}
          </Surface>
        </Sheet>
      ) : null}
      {sheetOpen ? (
        /* ت6/ت7 (1.7) + 12-sheet-or-page §2 (الجولة 4 البند 6): the
           creation sheet is a WRITING screen — size="full" (the retired
           form variant's writers moved here), titled by the OPENING
           BUTTON'S action, the ActionBar a direct child of the body
           riding the panel's bottom edge. ت11/ت12: the save runs a real
           pending phase (spinner + «يُرسل…» wait out motion.pending-delay;
           response at 600ms), then the sheet closes and the affected row
           LANDS. */
        <Sheet size="full" label={t('button.recordMovement')} onDismiss={() => setSheetOpen(false)}>
          {/* 4.8 — §1.5-1: the type switch is the FIRST element of the
              movement form; a save with nothing chosen shows the line under
              it (§1.5-4) and the save refuses. */}
          <MovementTypeControl
            value={movementSheetType}
            onChange={(next) => {
              setMovementSheetType(next);
              setMovementSheetError(false);
            }}
            state={movementSheetError ? 'error' : 'idle'}
            data-ds-check="movement-type-sheet"
          />
          <TextField id="compose-amount" label={t('field.amount')} placeholder={t('placeholder.amount')} />
          {/* 4.10 — §746's movement-form order: the date chips follow the
              amount (FundPicker and PartyPicker are not built yet). */}
          <DateQuickChips
            label={t('field.saleDate')}
            items={quickDates}
            value={movementSheetDate}
            onChange={setMovementSheetDate}
            data-ds-check="date-quick-sheet"
          />
          <SaveState saveState={saving ? 'sending' : 'draft'} />
          <ActionBar
            label={t('button.saveMovement')}
            onPress={saveMovement}
            loading={saving}
            leading
          />
        </Sheet>
      ) : null}
      {fullSheetOpen ? (
        /* MA3.5 (MANAGE §3.5): the manage form sheet at FULL size — the
           real fixed overlay: 100% of the window, everything outside inert
           (ق2), focus on the title, «رجوع» first in the context-bar header
           (ق3), fields directly on the surface (ت7), and ONE ActionBar as
           the body's direct child — reserved at the bottom (ح12 rides the
           bar's own viewport pin). The save is a real pending phase. */
        <Sheet size="full" label={t('op.expense')} onDismiss={() => setFullSheetOpen(false)}>
          <AmountField label={t('f.amount')} value={fullSheetAmount} onChange={setFullSheetAmount} />
          <TextField label={t('f.note')} value={fullSheetNote} onChange={setFullSheetNote} />
          <DateQuickChips
            label={t('field.saleDate')}
            items={quickDates}
            value={movementSheetDate}
            onChange={setMovementSheetDate}
          />
          <ActionBar label={t('a.save')} onPress={saveFullSheet} loading={fullSheetSaving} leading />
        </Sheet>
      ) : null}
      {toastText ? <Toast data-lab-live-toast="" label={toastText} onDismiss={() => setToastText(null)} /> : null}
      {linkedOpen ? (
        <Sheet label={t('lab.linkedDetail')} onDismiss={() => setLinkedOpen(null)}>
          <div className="lab-note">{linkedOpen.label}</div>
        </Sheet>
      ) : null}
      {objectSheetOpen ? (
        /* 4.29 — §1.19's own anatomy with §1.19-10's data (order 1175 for
            سلمى الحوراني): the structured header, the linked objects, the
            two information surfaces, the activity log, and ONE ActionBar.
            StatusTrack joins at the branch merge (built on design-system-b
            per the plan). The state keys open the loading/error/locked
            forms; the error's retry recovers into this anatomy. */
        <ObjectSheet
          label="طلب 1175 لسلمى الحوراني"
          leading={<EntityMark size="lg" value="سلمى الحوراني" />}
          value={<Money value="45" size="lg" />}
          trailing={<StatusBadge tone="waiting" label="قادم" />}
          state={objectSheetState}
          onRetry={retryObjectSheet}
          headerActions={
            <IconButton label={t('lab.objectSheetMore')} onPress={() => setObjectActionsOpen(true)}>
              <MoreIcon />
            </IconButton>
          }
          onDismiss={() => setObjectSheetOpen(false)}
        >
          <LinkedObjects size="md" items={linkedItems} onPress={(item) => setLinkedOpen(item)} onChange={setLinkedItems} />
          <Surface>
            <KeyValueList
              items={[
                { label: 'الزبون', value: 'سلمى الحوراني' },
                { label: 'التسليم', value: 'اليوم 4:00 م' },
                { label: 'الهاتف', value: '079 123 4567' },
                { label: 'المنطقة', value: 'طبربور' },
              ]}
            />
          </Surface>
          <Surface>
            <KeyValueList
              items={[
                { label: 'الدفعة المقدمة', value: <Money value="10" /> },
                { label: 'طريقة الدفع', value: 'نقد' },
              ]}
            />
          </Surface>
          <ActivityLog
            items={[
              { day: 'اليوم', text: <>عمر الزعبي أرسل عرض سعر <Money value="3" /></>, time: '9:40 ص' },
              { day: 'اليوم', text: 'أنت أنشأت الطلب', time: '9:15 ص' },
              { day: 'أمس', text: 'سلمى الحوراني أكدت الطلب', time: '4:00 م' },
              { day: 'أمس', text: 'أنت عدّلت موعد التسليم', time: '12:30 م' },
              { day: 'الجمعة 27/11/2026', text: 'أنت أضفت بندًا للطلب', time: '11:05 ص' },
            ]}
          />
          <ActionBar
            label={t('lab.objectSheetNext')}
            onPress={() => {
              setObjectSheetOpen(false);
              setToastText(t('toast.orderCompleted'));
            }}
          />
        </ObjectSheet>
      ) : null}
      {objectActionsOpen ? (
        /* 23.24(7) — the more button's actions menu: a content-height
            sheet of 56 rows; the destructive action in status-problem-fg.
            The delete routes through ConfirmSheet (12.أ) after closing
            the object sheet, so the stack never exceeds two. */
        <Sheet label={t('lab.objectSheetMore')} onDismiss={() => setObjectActionsOpen(false)}>
          <div className="lab-object-menu" role="menu">
            <ObjectRow
              leading={<NoteIcon size={20} />}
              label={t('lab.objectSheetEdit')}
              onPress={() => {
                setObjectActionsOpen(false);
                setObjectSheetOpen(false);
                setToastText(t('lab.objectSheetEdit'));
              }}
            />
            <ObjectRow
              leading={<TrashIcon size={20} />}
              label={t('lab.objectSheetDelete')}
              className="lab-object-menu-delete"
              onPress={() => {
                setObjectActionsOpen(false);
                setObjectSheetOpen(false);
                setConfirmOpen(true);
              }}
            />
          </div>
        </Sheet>
      ) : null}
    </>
  );

  const applyScale = (next: 100 | 200) => {
    setScale(next);
    document.documentElement.style.fontSize = next === 200 ? '200%' : '100%';
  };

  // The lab tools strip (3ب.0): pinned classic (?tools=1) or folded behind
  // the fab's Sheet. Same JSX, same classes, same data attributes — the
  // gates' documented targets do not move.
  const toolsStrip = (
    <>

            <Button variant="text" size="sm" data-ds-exempt="view-toggle" onClick={() => setView('catalog')}>{t('button.all')}</Button>
            {/* معرض المكوّنات (ه2): مدخل المعرض من رئيسية المختبر. */}
            <Button variant="text" size="sm" data-ds-exempt="view-toggle" onClick={() => setView('gallery')}>معرض المكوّنات</Button>
            {/* K1.5 (A4): arms the compose bar's invite — the roll plays
                after the page's quiet, then the tip names the symbol. */}
            <Button variant="text" size="sm" data-ds-exempt="view-toggle" onClick={() => setComposeInvite((v) => !v)}>
              {composeInvite ? 'أنزل الدعوة' : 'سلّح الدعوة'}
            </Button>
            <AmountVisibilityToggle data-ds-check="amount-visibility-toggle" onChange={(visible) => setHidden(!visible)} />
            <span className="lab-tabular-pair">
              {/* G2 probes riding the lab strip: the money font's tabular
                  figures (ds-tabular), LTR digit runs inside RTL (ds-bidi),
                  and the hidden shape «•••• د» (ds-hidden-amounts). */}
              <Money value="111.111" data-ds-check="tabular" />
              <Money value="888.888" data-ds-check="tabular" />
              <Money value="1,245.750" data-ds-check="bidi" />
              <Money value="888.888" data-ds-check="bidi" />
              <Money value="1,250" data-ds-check="bidi" />
              {/* G2 compose-view measure probes: the page's own REAL elements
                  carry the ds-measure ids (see measure-spec.json views.compose):
                  a default-size Money (money-md), the master visibility toggle,
                  the header's compact Button, and the row's StatusBadge. */}
              <Money value="312.500" data-ds-check="money-md" />
              <AmountVisibilityProvider hidden>
                <Money value="1,245.750" data-ds-check="amount-hidden" />
              </AmountVisibilityProvider>
            </span>
            <button type="button" className={scale === 100 ? 'lab-key lab-key--on' : 'lab-key'} onClick={() => applyScale(100)}>{t('lab.scale100')}</button>
            <button type="button" className={scale === 200 ? 'lab-key lab-key--on' : 'lab-key'} onClick={() => applyScale(200)}>{t('lab.scale200')}</button>
            <button type="button" className={pageState === 'loading' ? 'lab-key lab-key--on' : 'lab-key'} onClick={() => setPageState('loading')}>{t('state.loading')}</button>
            <button type="button" className={pageState === 'empty' ? 'lab-key lab-key--on' : 'lab-key'} onClick={() => setPageState('empty')}>{t('state.empty')}</button>
            <button type="button" className={pageState === 'normal' ? 'lab-key lab-key--on' : 'lab-key'} onClick={() => setPageState('normal')}>{t('state.normal')}</button>

    </>
  );

  /* R6 (القرار 93): وضع مقارنة حركة الشعار — يُعرض فقط بوجود r6scene
   * في العنوان (?r6scene=...&r6at=...)؛ المختبر وفهرسه لا يتغيران. */
  const microLogoBare = microLogoBareParams();
  if (microLogoBare) return <MicroLogoBareStage {...microLogoBare} />;

  /* مشهد دليل محرف الإرسال/الإيقاف المعزول — لا يظهر إلا بـ?askscene=glyph
   * (نمط r6scene: المختبر وفهرسه لا يتغيران). */
  if (askGlyphParams()) return <AskGlyphStage />;

  return (
    <AmountVisibilityProvider hidden={hidden}>
      {view === 'compose' ? (
        <div className={toolsPinned ? 'lab-compose lab-compose--tools' : 'lab-compose'}>
          {toolsPinned ? (
            <div className="lab-compose-top">{toolsStrip}</div>
          ) : (
            toolsOpen ? (
              <Sheet label={t('lab.toolsTitle')} onDismiss={() => setToolsOpen(false)}>
                <div className="lab-compose-top lab-tools-sheet">{toolsStrip}</div>
              </Sheet>
            ) : null
          )}
          <div className="lab-compose-screen" data-ds-check="compose">
            <ContextBar
              label={t('sr.switchProject')}
              leading={
                <ProjectSwitcher label={projects[0]} caption={t('role.owner')} onPress={() => setProjectOpen(true)} />
              }
              trailing={
                <>
                  <NotificationsBell count={notifUnread} label={t('sr.notifications')} onPress={() => { setNotifState('idle'); setNotifOpen(true); }} />
                  {/* MICRO-R6 §4/§5: the invite plays NOW (the app owns
                      the when); the bubble under the bar is MicroLogoTip
                      in the app — the K1.5 bubble left with the roll. */}
                  <AskButton
                    invite={composeInvite}
                    onInviteEnd={() => setComposeInvite(false)}
                    onPress={() => setAskOpen(true)}
                  />
                </>
              }
            />
            {/* 1.7 ت1/خ1: «مشروع اليوم» carries NO creation button (that
                verb lives in «المالية»'s header) and NO HeroSurface; the
                hide-amounts IconButton rides the header's end. The date
                sits under the title (10.2(1) + the 5.1 table). */}
            <div className="lab-compose-head">
              <PageHeader
                label={t('nav.todayLong')}
                trailing={<AmountVisibilityToggle onChange={(visible) => setHidden(!visible)} />}
              />
              {/* R3 (check 21): the screen's date line («الجمعة 27/11/2026»)
                  — the date isolated LTR, the day word outside. */}
              <p className="lab-compose-date">{IsolatedText({ text: t('today.date') })}</p>
            </div>
            <div className="lab-compose-content" data-ds-check="compose-content">
              {pageState === 'loading' ? (
                <Surface aria-busy="true">
                  <Skeleton variant="hero" />
                  <div className="lab-skeleton-pair">
                    <Skeleton variant="body" />
                    <Skeleton variant="caption" />
                  </div>
                  <Skeleton variant="mark" />
                </Surface>
              ) : pageState === 'empty' ? (
                /* و-1 item 14: this screen's header carries NO creation
                   action, so the EmptyState carries the one secondary
                   button — the movement-sheet entry of the ت11/ت12 demo. */
                <EmptyState
                  label={t('empty.movements')}
                  trailing={<Button variant="secondary" size="sm" onClick={() => setSheetOpen(true)}>{t('button.recordMovement')}</Button>}
                />
              ) : (
              <>
              {/* 10.2(1) + the 5.1 table: «الآن» — the nearest temporal
                  thing (OrderCard is a phase-5 component, so the card
                  rides an ObjectRow until it is built — marked «عند بناء
                  المكوّن» like the 3ب.1 deferrals). */}
              <Section label={t('section.now')}>
                <Surface>
                  <ObjectRow
                    label={parties[0]}
                    caption={t('kv.delivery')}
                    trailing={t('now.in40')}
                    onPress={() => setObjectOpen(true)}
                  />
                </Surface>
              </Section>
              {/* خ2: THREE rows with the count as a waiting number badge. */}
              <Section label={t('title.needsYou')} caption={3} onPress={() => setAllOpen(true)}>
                <Surface>
                  {/* ح26/ح17 (A10): the row the movement sheet's save lands
                      on — the ladder's landing light once, and the affected
                      number swaps (the count-up transitional left with A10). */}
                  <ObjectRow
                    label={parties[0]}
                    caption={t('row.sampleCaption')}
                    value={<Money value={rowValue} />}
                    trailing={t('row.sampleTime')}
                    landed={composeLanded ? 'frequent' : false}
                    onPress={() => setObjectOpen(true)}
                  />
                  <ObjectRow
                    label={parties[1]}
                    caption={t('row.sampleCaption')}
                    value={<Money value="1,250" />}
                    trailing={<StatusBadge tone="waiting" data-ds-check="status-badge-height" />}
                    onPress={() => setConfirmOpen(true)}
                  />
                  <ObjectRow
                    label={parties[2]}
                    caption={t('row.sampleCaption')}
                    value={<Money value="45" />}
                    onPress={() => setObjectOpen(true)}
                  />
                </Surface>
              </Section>
              {/* The 5.1 Bento: المالية (Money + the small line), الطلبات
                  (today/next), التوصيل (attention dot), السوق (offers) —
                  each tile goes to its tab (خ7: tab order ب). */}
              <div className="mds-tile-grid">
                {/* 78ب/79أ: الشبكة قطعة واحدة كالشعار — corner="auto"
                    يقرأ الموضع فيزوّي زوايا المستطيل الخارجية للشبكة
                    (الفحص 50 يقيسها هندسياً) */}
                <Tile corner="auto" label={t('nav.finance')} leading={<NavFinanceIcon size={20} />} draft={[8.2, 7.6, 8.9, 8.1, 9.4]} value={<Money value="595.500" size="lg" />} trailing={t('tile.fundsNow')} onPress={() => setTab(0)} />
                <Tile corner="auto" label={t('nav.orders')} leading={<NavOrdersIcon size={20} />} value="2" trailing={t('tile.todayNext')} onPress={() => setTab(1)} />
                <Tile corner="auto" label={t('nav.delivery')} leading={<NavDeliveryIcon size={20} />} state value="1" trailing={t('tile.running')} onPress={() => setTab(3)} />
                <Tile corner="auto" label={t('nav.market')} leading={<NavMarketIcon size={20} />} value="5" trailing={t('tile.offers')} onPress={() => setTab(4)} />
              </div>
              </>
              )}
            </div>
            {/* Owner fix 2026-11-28: the tools button must cover NO content.
                It rides a reserved dock band between the scrolling content
                and the TabBar — furniture outside the scroll flow, where
                nothing can ever pass beneath it (the old fixed overlay
                covered the finance tile's text at rest and the delivery
                tile scrolled). */}
            {toolsPinned ? null : (
              <div className="lab-tools-dock">
                <button
                  type="button"
                  className="lab-tools-fab"
                  aria-label={t('lab.tools')}
                  onClick={() => setToolsOpen(true)}
                >
                  <SlidersIcon size={20} />
                </button>
              </div>
            )}
            {confirmOpen ? (
              <ConfirmSheet
                label={t('confirm.sampleTitle')}
                caption={t('confirm.sampleSentence')}
                value={t('button.deleteMovement')}
                onPress={() => {
                  setConfirmOpen(false);
                  setToastText(t('toast.movementDeleted'));
                }}
                onDismiss={() => setConfirmOpen(false)}
              />
            ) : null}
            {demoSheets}
            {/* خ7 (1.7): tab order ب — المالية، الطلبات، «مشروع اليوم»
                in the MIDDLE (the default), التوصيل، السوق. */}
            <TabBar value={tab} onChange={setTab}>
              <TabBarTab label={t('nav.finance')} icon={NavFinanceIcon} onPress={() => setTab(0)} />
              <TabBarTab label={t('nav.orders')} icon={NavOrdersIcon} onPress={() => setTab(1)} />
              <TabBarTab label={t('nav.todayLong')} icon={NavTodayIcon} onPress={() => setTab(2)} />
              <TabBarTab label={t('nav.delivery')} icon={NavDeliveryIcon} onPress={() => setTab(3)} />
              <TabBarTab label={t('nav.market')} icon={NavMarketIcon} onPress={() => setTab(4)} />
            </TabBar>
          </div>
        </div>
      ) : (
      <ComponentGallery
        mode={view === 'gallery' ? 'gallery' : 'catalog'}
        scale={scale}
        onScale={applyScale}
        onBack={() => setView('compose')}
        catalogNames={Object.fromEntries(SECTIONS.map((sec) => [sec.id, sec.name]))}
      >
      <div className="lab-page">
        <nav className="lab-index" aria-label={t('lab.index')}>
          <button type="button" className="lab-key" data-ds-exempt="view-toggle" onClick={() => setView('compose')}>{t('button.back')}</button>
          {SECTIONS.map((sec: { id: string; name: string }) => (
            <a key={sec.id} href={`#${sec.id}`}>{sec.name}</a>
          ))}
        </nav>

        <header className="lab-header">
          <p className="lab-stamp">{t('lab.stamp')}</p>
        </header>

        <main className="lab-main">
          {/* ---- Controls: the lab's keys (first in DOM, first viewport) ---- */}
          <section className="lab-section" id="controls">
            <h2 className="lab-title">{t('lab.h.amountToggle')}<span className="lab-tech">{t('title.amountToggle')}</span></h2>
            <div className="lab-row">
              <span className="lab-label">{t('state.default')}</span>
              <AmountVisibilityToggle
                onChange={(visible) => setHidden(!visible)}
                data-ds-check="amount-visibility-toggle"
              />
            </div>
            <div className="lab-row">
              <span className="lab-label">{t('state.driver')}</span>
              <AmountVisibilityToggle density="large" onChange={(visible) => setHidden(!visible)} />
            </div>
            <div className="lab-row">
              <span className="lab-label">{t('lab.fontScale')}</span>
              <button
                type="button"
                className={scale === 100 ? 'lab-key lab-key--on' : 'lab-key'}
                onClick={() => applyScale(100)}
              >
                {t('lab.scale100')}
              </button>
              <button
                type="button"
                className={scale === 200 ? 'lab-key lab-key--on' : 'lab-key'}
                onClick={() => applyScale(200)}
              >
                {t('lab.scale200')}
              </button>
            </div>
          </section>

          {/* ---- 3ج.1: the host-app text override, LIVE — the plan's own
              example: «سجّل حركة» becomes an app word and back. ---- */}
          <section className="lab-section" id="text-override">
            <h2 className="lab-title">{t('lab.h.textOverride')}<span className="lab-tech">overrideTexts</span></h2>
            <div className="lab-row">
              <span className="lab-label">{t('lab.overrideHint')}</span>
              <div className="lab-touch-row">
              <Button
                variant="secondary"
                size="sm"
                data-ds-exempt=""
                onPress={() => {
                  if (textOverridden) {
                    resetTextOverrides();
                    setTextOverridden(false);
                  } else {
                    overrideTexts({ 'button.recordMovement': t('lab.overrideReplacement') });
                    setTextOverridden(true);
                  }
                }}
              >
                {textOverridden ? t('lab.overrideOff') : t('lab.overrideOn')}
              </Button>
              </div>
            </div>
            <div className="lab-row">
              <span className="lab-label">{t('lab.overrideTarget')}</span>
              {/* the live target: the same dictionary key the compose
                  screen's movement entry reads — its word flips on the
                  override, with no other text moving */}
              <Button>{t('button.recordMovement')}</Button>
            </div>
          </section>

        {/* ---- Money (BRIEF 8 + 23.22): the states of Money.states ---- */}
        <section className="lab-section" id="money">
          <h2 className="lab-title">{t('lab.h.money')}<span className="lab-tech">{t('title.money')}</span></h2>
          <div className="lab-row">
            <span className="lab-label">{t('state.default')}</span>
            <span data-ds-check="bidi"><Money value={amounts[1]} data-ds-check="amount" /></span>
          </div>
          <div className="lab-row">
            <span className="lab-label">{t('movement.in')}</span>
            <span data-ds-check="bidi"><Money value={amounts[0]} flow="in" /></span>
          </div>
          <div className="lab-row">
            <span className="lab-label">{t('movement.out')}</span>
            <span data-ds-check="bidi"><Money value={amounts[7]} flow="out" /></span>
          </div>
          <div className="lab-row">
            <span className="lab-label">{t('movement.transfer')}</span>
            <Money value={amounts[4]} flow="transfer" />
          </div>
          <div className="lab-row">
            <span className="lab-label">{t('state.debt')}</span>
            <Money value={amounts[2]} debt="forYou" data-ds-check="money-md" />
            <Money value={amounts[2]} debt="againstYou" />
          </div>
          {/* 79(ز) / ف2 (MICRO-POLISH-R2-1.0): the shape is ONE — every
              amount carries three decimals and the western grouping
              ALWAYS («9.000 د»، «1,472.000 د»، «0.000 د») — the old
              compact/detailed modes are repealed. */}
          <div className="lab-row">
            <span className="lab-label">{t('lab.money79zTitle')}</span>
            <Money value="9" data-ds-check="money-79z-nine" />
            <span className="lab-label">{t('lab.money79zSep')}</span>
            <Money value="1472" data-ds-check="money-79z-grouped" />
            <span className="lab-label">{t('lab.money79zSep')}</span>
            <Money value="0" data-ds-check="money-79z-zero" />
            <span className="lab-label">{t('lab.money79zSep')}</span>
            <Money value={-3} data-ds-check="money-79z-negative" />
          </div>
          <div className="lab-row">
            <span className="lab-label">{t('op.collect')}</span>
            <Money value="350" direction="in" data-ds-check="money-in" />
            <span className="lab-label">{t('op.pay')}</span>
            <Money value="120" direction="out" data-ds-check="money-out" />
            <span className="lab-label">{t('lab.muted')}</span>
            <Money value="350" direction="in" muted />
          </div>
          <div className="lab-row">
            <span className="lab-label">{t('lab.balance')}</span>
            <Money value={null} unknown data-ds-check="money-unknown" />
          </div>
          <div className="lab-row">
            <span className="lab-label">{t('state.hidden')}</span>
            <AmountVisibilityProvider hidden>
              <Money value={amounts[5]} data-ds-check="amount-hidden" />
              <Money value={amounts[2]} debt="forYou" data-ds-check="amount-hidden" />
            </AmountVisibilityProvider>
          </div>
          <div className="lab-row">
            <span className="lab-label">{t('state.missing')}</span>
            <Money value={edgeCases.missingAmount} />
          </div>
          <div className="lab-row">
            <span className="lab-label">{t('state.loading')}</span>
            <Money state="loading" value={amounts[1]} />
          </div>
          <div className="lab-row">
            <span className="lab-label">{t('state.disabled')}</span>
            <Money value={amounts[2]} disabled />
          </div>
          <div className="lab-row">
            <span className="lab-label">{t('state.longest')}</span>
            <Money value={edgeCases.longestAmount} />
          </div>
          <div className="lab-row">
            <span className="lab-label">{t('state.tabular')}</span>
            {/* ds-tabular compares widths pairwise: one size per check id,
                so only the md pair carries the tabular probe. */}
            <Money value="111.111" data-ds-check="tabular" />
            <Money value="888.888" data-ds-check="tabular" />
          </div>
          <div className="lab-row">
            <span className="lab-label">{t('state.sizes')}</span>
            <Money value={amounts[3]} size="lg" data-ds-check="money-lg" />
            <Money value="111.111" size="lg" />
            <Money value="888.888" size="lg" />
          </div>
          {/* القرار 85 (MICRO-MONEY-3.0، §1/§2.2/§5/§7): المعنى الواحد
              direction — الأخضر للداخل والبترولي للخارج والتراكوتا
              للتحويل والأحمر للخسارة ولما تحت الصفر، بلا أي إشارة إلا
              «−» لما تحت الصفر وحده، والصفر عادي دائماً، والفلسات أخف
              للرقم العادي وحده، و«د» لا تتلون أبداً. */}
          <div className="lab-row">
            <span className="lab-label">{t('lab.money85Title')}</span>
            <Money value="275.750" direction="in" data-ds-check="money85-in" />
            <Money value="595.500" direction="out" data-ds-check="money85-out" />
            <Money value="82.500" direction="transfer" data-ds-check="money85-transfer" />
            <span className="lab-label">{t('lab.money85Loss')}</span>
            <Money value="140" direction="loss" data-ds-check="money85-loss" />
            <span className="lab-label">{t('lab.money85Below')}</span>
            <Money value="-3" data-ds-check="money85-below" />
            <span className="lab-label">{t('lab.money85Zero')}</span>
            <Money value="0" direction="out" data-ds-check="money85-zero" />
          </div>
          {/* §3: الدوائر الثلاث — ممتلئة للداخل ومفرّغة للخارج ومركّبة
              للتحويل — مقاساتها 28 و24 و20 ولا تنعكس مع RTL. */}
          <div className="lab-row">
            <span className="lab-label">{t('lab.money85Circles')}</span>
            <MoneyInIcon data-ds-check="circle-money-in" />
            <MoneyOutIcon data-ds-check="circle-money-out" />
            <MoneyBetweenIcon data-ds-check="circle-money-between" />
            <MoneyInIcon size={24} />
            <MoneyOutIcon size={24} />
            <MoneyBetweenIcon size={24} />
            <MoneyInIcon size={20} />
            <MoneyOutIcon size={20} />
            <MoneyBetweenIcon size={20} />
          </div>
          {/* §8: مقاس display-hero 40 لبطاقة «اسأل» (§5.1) والرقم فوق
              7 خانات يصغر درجة ولا يخرج من البلاطة. */}
          <div className="lab-row">
            <span className="lab-label">{t('lab.money85Hero')}</span>
            <Money value="275.750" size="hero" data-ds-check="money-hero" />
            <span className="lab-label">{t('lab.money85Long')}</span>
            <Money value="1472000" size="lg" data-ds-check="money-shrunk" />
            <Money value="10697500" size="hero" data-ds-check="money-hero-shrunk" />
            {/* البند 272 (ب4): مقاس العنوان 28/36/600 لمجموع رأس المبالغ. */}
            <span className="lab-label">{t('lab.moneyTitle')}</span>
            <Money value="275.750" size="title" data-ds-check="money-title" />
          </div>
          {/* البند 191: unit="none" — رأس اليوم في «الحركات»: مجموع دخل
              وخرج بلا «د» (القارئ يسمع الدينار كاملاً من formatMoney). */}
          <div className="lab-row" data-ds-check="money-unit-none-row">
            <span className="lab-label">{t('lab.moneyUnitNone')}</span>
            <Money value="12.500" direction="in" unit="none" data-ds-check="money-unit-none" />
            <Money value="3.250" direction="out" unit="none" />
          </div>
          {/* 276/6 (ROUND-FIX ب1): «د» أصغر في سعر السوق الكبير */}
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('lab.moneyUnitSmall')}</span>
            <Money value="120" size="lg" unit="small" />
            <Money value="1,250.750" size="lg" unit="small" />
          </div>
        </section>

        {/* ---- BeforeAfter (MICRO-R3-2 4-edit-movement §3 — القرار 89):
              جدول «بعد الحفظ» تحت نموذج التعديل ---- */}
        <section className="lab-section" id="before-after">
          <h2 className="lab-title">{t('lab.h.beforeAfter')}<span className="lab-tech">{t('title.beforeAfter')}</span></h2>
          <p className="lab-note">{t('lab.beforeAfterHint')}</p>
          <div className="lab-row lab-row--full" data-ds-check="before-after-changes">
            <span className="lab-label">{t('lab.beforeAfterChanges')}</span>
            {/* تغيير الصندوق: الصندوقان معاً (V03) — الأرقام جاهزة من
                «التطبيق» (المختبر هنا). */}
            <BeforeAfter
              heading="بعد الحفظ"
              items={[
                { label: 'نقد', now: '271.250', after: '226.250' },
                { label: 'حساب', now: '324.250', after: '369.250' },
              ]}
            />
          </div>
          <div className="lab-row lab-row--full" data-ds-check="before-after-below">
            <span className="lab-label">{t('lab.beforeAfterBelow')}</span>
            <BeforeAfter
              heading="بعد الحفظ"
              items={[{ label: 'نقد', now: '3.000', after: '-4.000' }]}
              belowZeroHint="الرصيد سالب، وقد توجد عملية غير مسجّلة."
            />
          </div>
          <div className="lab-row lab-row--full" data-ds-check="before-after-idle">
            <span className="lab-label">{t('lab.beforeAfterIdle')}</span>
            <BeforeAfter heading="بعد الحفظ" items={[]} />
          </div>
          <div className="lab-row lab-row--full" data-ds-check="before-after-hidden">
            <span className="lab-label">{t('lab.beforeAfterHidden')}</span>
            {/* §3: المقادير المعدَّلة تظهر في النموذج والأرصدة وحدها
                تخفى «••••» — المختبر يمثلها بbalancesHidden. */}
            <BeforeAfter
              heading="بعد الحفظ"
              balancesHidden
              items={[{ label: 'نقد', now: '271.250', after: '166.250' }]}
            />
          </div>
{/* البند 37 (micro-r3-2/4-edit-movement V02، المحاكي أ): ورقة
              «عدّل المصروف» تفتح بالضغط على «عدّل» داخل إطار الهاتف —
              النموذج معبأ (المبلغ، جهة الانطلاق، متى؟) و«بعد الحفظ»
              يتبدل مع كل رقم تكتبه، والزر يتعطل حين لا يتغير شيء. */}
          <div className="lab-row lab-row--full" data-ds-check="before-after-edit-sheet">
            <span className="lab-label">ورقة «عدّل المصروف» (V02): تفتح بالضغط على «عدّل» — وتحت الحقل «بعد الحفظ»</span>
            <div className="lab-sheet-stage lab-sheet-stage--full">
              <Button variant="primary" onPress={() => setEditSheetOpen(true)}>عدّل</Button>
              {editSheetOpen ? (
                <Sheet label="عدّل المصروف" size="full" onDismiss={() => setEditSheetOpen(false)}>
                  <AmountField
                    label={t('f.amount')}
                    value={editAmount}
                    onChange={setEditAmount}
                    state={editValid ? 'idle' : 'error'}
                    caption={editValid ? undefined : 'أدخل مبلغاً أكبر من صفر'}
                  />
                  <div>
                    <small>جهة الانطلاق</small>
                    <SegmentedControl
                      label="جهة الانطلاق"
                      equal
                      shape="rounded"
                      leading={[
                        { value: 'cash', label: 'نقد' },
                        { value: 'account', label: 'حساب' },
                      ]}
                      value={editFund}
                      onChange={setEditFund}
                    />
                  </div>
                  <div>
                    <small>متى؟</small>
                    <DateLine value="2026-12-27" today="2026-12-27" onChange={() => setToastText('فتح التقويم')} />
                  </div>
                  <BeforeAfter
                    heading="بعد الحفظ"
                    items={editRows}
                    belowZeroHint="الرصيد سالب، وقد توجد عملية غير مسجّلة."
                  />
                  <ActionBar
                    label="احفظ التعديل"
                    onPress={() => setEditSheetOpen(false)}
                    disabled={!editValid || editUnchanged}
                  />
                </Sheet>
              ) : null}
            </div>
          </div>
          {/* البند 37 (V05 + ترتيب D3): ورقة «تلغي هذه الحركة؟» تفتح
              بالضغط على «ألغِ الحركة» ذا الحد الأحمر — صفها كما في
              القائمة، ثم «بعد الإلغاء»، فالنص الحرفي، ف«رجوع» فوق
              «ألغِ الحركة» الحمراء تحتها بعرض كامل. */}
          <div className="lab-row lab-row--full" data-ds-check="before-after-cancel">
            <span className="lab-label">ورقة «تلغي هذه الحركة؟» (V05): تفتح بالضغط على «ألغِ الحركة»</span>
            <div className="lab-sheet-stage">
              <Button variant="danger" mode="canvas" onPress={() => setCancelSheetOpen(true)}>ألغِ الحركة</Button>
              {cancelSheetOpen ? (
                <Sheet label="تلغي هذه الحركة؟" variant="choice" onDismiss={() => setCancelSheetOpen(false)}>
                  <Surface density="list">
                    <MovementRow
                      label="مواد خام"
                      caption="صادر · نقد"
                      value="7.000"
                      direction="out"
                      onPress={() => setToastText('فتحت الحركة')}
                    />
                  </Surface>
                  <BeforeAfter
                    heading="بعد الإلغاء"
                    items={[
                      { label: 'نقد', now: '271.250', after: '278.250' },
                      { label: 'ربح الشهر', now: '412.000', after: '419.000' },
                    ]}
                  />
                  <p className="lab-note">
                    تبقى ظاهرة في الحركات، وعليها «ملغاة».
                    <br />
                    لا يمكن إرجاعها. إن احتجتها، سجّلها من جديد.
                  </p>
                  <div className="lab-garden">
                    <Button variant="secondary" mode="canvas" stretch onPress={() => setCancelSheetOpen(false)}>رجوع</Button>
                    <Button variant="danger" stretch onPress={() => setToastText('أُلغيت الحركة')}>ألغِ الحركة</Button>
                  </div>
                </Sheet>
              ) : null}
            </div>
          </div>
        </section>

        {/* ---- البند 36: بند في نموذج البيع (ObjectRow + ورقة التعديل) ---- */}
        <section className="lab-section" id="sale-line">
          <h2 className="lab-title">بند في نموذج البيع<span className="lab-tech">ObjectRow + Sheet</span></h2>
          {/* conf94 ب3 + P-62 (البند 36): صف البند ObjectRow قابل للضغط
              يفتح ورقة «تعديل البند» — الوصف والكمية والسعر داخل الورقة،
              لا عدّاد داخل الصف. الضغط يعيد فتح التعديل، والحفظ يحدّث
              الصف (المجموع = الكمية × سعر الوحدة). */}
          <div className="lab-row lab-row--full" data-ds-check="sale-line">
            <span className="lab-label">البند يُضغط فيفتح ورقة «تعديل البند»</span>
            <div className="lab-sheet-stage">
              <Surface>
                <ObjectRow
                  label="طقم شموع معطرة — 3 عطور"
                  caption={<span>{`${saleLineQty} طقم · `}<Money value={saleLineTotal} /></span>}
                  value={<Money value={saleLineTotal} />}
                  leading={false}
                  onPress={() => setSaleLineOpen(true)}
                />
              </Surface>
              {saleLineOpen ? (
                <Sheet label="تعديل البند" size="full" onDismiss={() => setSaleLineOpen(false)}>
                  <p className="lab-note">التعديل لهذا الطلب فقط</p>
                  <TextField label="الوصف" value="طقم شموع معطرة — 3 عطور" onChange={() => setToastText('غيّرت الوصف')} />
                  <QuantityStepper label="الكمية" value={saleLineQty} fractional min={0} unit="طقم" onChange={(n) => { if (n > 0) setSaleLineQty(n); }} />
                  <AmountField label="سعر البيع للوحدة" value={saleLinePrice} onChange={setSaleLinePrice} />
                  <Button variant="text" onPress={() => { setSaleLineOpen(false); setToastText('حُذف البند'); }}>حذف البند</Button>
                  <ActionBar label="حفظ" onPress={() => setSaleLineOpen(false)} />
                </Sheet>
              ) : null}
            </div>
          </div>
        </section>

        {/* ---- StatusBadge (BRIEF 23.6): the five tones + tight space ---- */}
        <section className="lab-section" id="badge">
          <h2 className="lab-title">{t('lab.h.statusBadge')}<span className="lab-tech">{t('title.statusBadge')}</span></h2>
          <div className="lab-row">
            <span className="lab-label">{t('state.tones')}</span>
            <StatusBadge tone="done" />
            <StatusBadge tone="waiting" />
            <StatusBadge tone="problem" />
            <StatusBadge tone="info" data-ds-check="status-badge-height" />
            <StatusBadge tone="neutral" />
          </div>
          <div className="lab-row">
            <span className="lab-label">{t('badge.cancelled')}</span>
            <StatusBadge tone="neutral" label={t('badge.cancelled')} />
          </div>
          <div className="lab-row">
            <span className="lab-label">{t('state.longest')}</span>
            <StatusBadge tone="waiting" label={edgeCases.longestName} />
          </div>
          {/* MA3.7 (MANAGE §3.7): the manage order rows — «مجدول» rides a
              NEUTRAL calendar in EVERY row (outside the 6-badge attention
              limit — the limit never counts the neutral ones) and «متأخر»
              is the waiting clock: the pair distinguished by the grayscale
              (the icon's shape), criterion 2's eye check. */}
          <div className="lab-row lab-row--full" data-ds-check="manage-order-badges">
            <span className="lab-label">{t('lab.orderRows')}</span>
            <div className="lab-badge-garden">
              {['سلمى الحوراني', 'عمر الزعبي', 'خالد المصري'].map((name, i) => (
                <span className="lab-badge-row" key={name}>
                  <span className="lab-badge-name">{name}</span>
                  {i === 1 ? (
                    <StatusBadge tone="waiting" label={t('st.overdue')} />
                  ) : (
                    <StatusBadge tone="neutral" label={t('st.scheduled')} icon={<CalendarIcon size={14} />} />
                  )}
                </span>
              ))}
            </div>
          </div>
          {/* جولة التصليح، عيب 43 (DIAGNOSIS-PHONE): الشارة داخل عمود مرن
              أعرض من سقفها — كانت تُشد إلى 160 حول كلمة قصيرة؛ الآن جذرها
              يحتضن محتواها (width: max-content) في كل حاوية. */}
          <div className="lab-row lab-row--full" data-ds-check="badge-column-hug">
            <span className="lab-label">{t('state.inColumn')}</span>
            <div className="lab-badge-column">
              <StatusBadge tone="done" label={t('st.completed')} />
              <StatusBadge tone="waiting" label={t('st.overdue')} />
            </div>
          </div>
        </section>

        {/* ---- EntityMark (BRIEF 23.5 + 23.24(4)) ---- */}
        <section className="lab-section" id="entity">
          <h2 className="lab-title">{t('lab.h.entityMark')}<span className="lab-tech">{t('title.entityMark')}</span></h2>
          <div className="lab-row">
            <span className="lab-label">{t('state.initial')}</span>
            <EntityMark size="sm" value={parties[0]} data-ds-check="entity-mark-sm" />
            <EntityMark size="md" value={parties[0]} data-ds-check="entity-mark-md" />
            <EntityMark size="lg" value={parties[0]} data-ds-check="entity-mark-lg" />
          </div>
          {/* إصلاح 12 (02/01/2027): مقاسا صفحات الحساب المعتمدة (البند 280،
              MICRO-PANEL-2.0 K05 وK08): md-lg = 56 «صورتك» وxl = 112 بطاقة
              صورة المشروع — بصورة وبحرف أول كنموذجي الحالتين. */}
          <div className="lab-row" data-ds-check="entity-account-sizes">
            <span className="lab-label">{t('state.accountSizes')}</span>
            <span className="lab-entity">
              <EntityMark size="md-lg" src={ENTITY_PHOTO_MD} data-ds-check="entity-mark-56" />
              <span className="lab-name">56 — صورتك</span>
            </span>
            <span className="lab-entity">
              <EntityMark size="md-lg" value={parties[0]} />
              <span className="lab-name">56 — الحرف</span>
            </span>
            <span className="lab-entity">
              <EntityMark size="xl" src={ENTITY_PHOTO_MD} data-ds-check="entity-mark-112" />
              <span className="lab-name">112 — صورة المشروع</span>
            </span>
            <span className="lab-entity">
              <EntityMark size="xl" value={parties[0]} />
              <span className="lab-name">112 — الحرف</span>
            </span>
          </div>
          {/* إصلاح 12: شارة الكاميرا (ACCOUNT-PANEL-1.0 §4.2): على 64 برأس
              اللوحة — «أضف» بلا صورة و«غيّر» مع صورة. الاسم الذي يقرأه
              القارئ على الزر في التطبيق؛ العيّنة شكلية. */}
          <div className="lab-row" data-ds-check="entity-camera">
            <span className="lab-label">{t('state.cameraBadge')}</span>
            <span className="lab-entity">
              <EntityMark size="lg" camera value={parties[0]} data-ds-check="entity-camera-add" />
              <span className="lab-name">أضف — بلا صورة</span>
            </span>
            <span className="lab-entity">
              <EntityMark size="lg" camera src={ENTITY_PHOTO_MD} data-ds-check="entity-camera-change" />
              <span className="lab-name">غيّر — مع صورة</span>
            </span>
          </div>
          <div className="lab-row" data-ds-check="entity-object">
            <span className="lab-label">{t('state.fundTypes')}</span>
            {funds.map((fund) => {
              const Icon = FUND_ICONS[fund.icon];
              return (
                <span className="lab-entity" key={fund.icon}>
                  <EntityMark size="md">
                    <Icon />
                  </EntityMark>
                  <span className="lab-name">{fund.name}</span>
                </span>
              );
            })}
          </div>
          <div className="lab-row">
            <span className="lab-label">{t('state.badged')}</span>
            <span className="lab-entity">
              <EntityMark size="md" value={drivers[0]} tone="done" />
              <span className="lab-name">{drivers[0]}</span>
            </span>
            <span className="lab-entity">
              <EntityMark size="md" value={drivers[1]} tone="waiting" />
              <span className="lab-name">{drivers[1]}</span>
            </span>
          </div>
          <div className="lab-row" data-ds-check="entity-mark-image">
            <span className="lab-label">{t('state.withImage')}</span>
            {/* أ4 (spec 3.1 §2.3.4): the photo mark — a center crop with the
                inner entity-image-edge edge at every size; a broken URL falls
                back to the letter exactly as the spec orders (the second
                specimen's src 404s by design). */}
            <span className="lab-entity">
              <EntityMark size="sm" src={ENTITY_PHOTO_SM} data-ds-check="entity-image-sm" />
              <span className="lab-name">{drivers[0]}</span>
            </span>
            <span className="lab-entity">
              <EntityMark size="md" src={ENTITY_PHOTO_MD} data-ds-check="entity-image-md" />
              <span className="lab-name">{drivers[1]}</span>
            </span>
            <span className="lab-entity">
              <EntityMark size="lg" src={ENTITY_PHOTO_LG} data-ds-check="entity-image-lg" />
              <span className="lab-name">{drivers[1]}</span>
            </span>
          </div>
          <div className="lab-row">
            <span className="lab-label">{t('state.imageFallback')}</span>
            {/* the failed-load letter: the src 404s, the letter rides back */}
            <span className="lab-entity">
              <EntityMark size="md" src="/no-such-photo.jpg" value={drivers[0]} data-ds-check="entity-image-fallback" />
              <span className="lab-name">{drivers[0]}</span>
            </span>
          </div>
        </section>

        {/* ---- Button (BRIEF 9.3, 23.2, 23.3) ---- */}
        <section className="lab-section" id="button">
          <h2 className="lab-title">{t('lab.h.button')}<span className="lab-tech">{t('title.button')}</span></h2>
          <div className="lab-row">
            <span className="lab-label">{t('variant.primary')}</span>
            {/* ف1: السطر المرجعي للضغط — onPress وحده (اللمس والماوس من
                use-press، وEnter/Space من مسار لوحة المفاتيح فيه). */}
            <Button data-ds-check="button-md" data-lab-press-only="" onPress={() => setToastText(t('toast.movementSaved'))}>{t('button.recordMovement')}</Button>
          </div>
          <div className="lab-row">
            <span className="lab-label">{t('variant.secondary')}</span>
            <Button variant="secondary" onClick={() => setToastText(t('toast.quoteAccepted'))}>{t('button.acceptQuote')}</Button>
          </div>
          <div className="lab-row">
            <span className="lab-label">{t('variant.text')}</span>
            <Button variant="text" onClick={() => setToastText(t('button.back'))}>{t('button.back')}</Button>
          </div>
          <div className="lab-row">
            <span className="lab-label">{t('variant.danger')}</span>
            <Button variant="danger" onClick={() => setToastText(t('toast.movementDeleted'))}>{t('button.deleteMovement')}</Button>
          </div>
          <div className="lab-row">
            <span className="lab-label">{t('variant.dangerFilled')}</span>
            {/* DIAGNOSIS 269: tone="filled" — the danger button as the filled
                confirm OUTSIDE ConfirmSheet (a destructive primary in a plain
                sheet asks for it by name). */}
            <Button variant="danger" tone="filled" data-ds-check="button-danger-filled" onClick={() => setToastText(t('toast.movementDeleted'))}>{t('button.deleteMovement')}</Button>
          </div>
          <div className="lab-row">
            <span className="lab-label">{t('variant.onDark')}</span>
            {/* DIAGNOSIS 269: mode="on-dark" — a text button riding a dark
                surface (the saved notice's ink, on-dark-action). */}
            <span className="lab-on-dark">
              <Button variant="text" mode="on-dark" data-ds-check="button-text-on-dark" onClick={() => setToastText(t('button.back'))}>{t('button.back')}</Button>
            </span>
          </div>
          {/* جولة الإصلاح ب5 (البند 272): mode="canvas" على الخطر — الخطر
              المحدَّد لشريط تعديل الحركة (لا ممتلئاً). */}
          <div className="lab-row">
            <span className="lab-label">{t('variant.dangerOutlined')}</span>
            <Button variant="danger" mode="canvas" data-ds-check="button-danger-outlined" onClick={() => setToastText(t('toast.movementDeleted'))}>{t('button.deleteMovement')}</Button>
          </div>
          {/* جولة الإصلاح ب5 (البند 272): tone="anchor" على النصي — فوق سطح
              الإرساء («لاحقاً» في المشروع الأول). */}
          <div className="lab-row">
            <span className="lab-label">{t('variant.onAnchor')}</span>
            <span className="lab-on-anchor">
              <Button variant="text" tone="anchor" data-ds-check="button-text-on-anchor" onClick={() => setToastText(t('button.back'))}>{t('button.back')}</Button>
            </span>
          </div>
          {/* جولة الإصلاح ب5 (البند 276/1): stretch — الزر بعرض حاوينه، والأيقونة
              بمقاس مرسل (22). */}
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.stretch')}</span>
            <Button variant="primary" stretch leading={<NavTodayIcon size={22} />} data-ds-check="button-stretch" onClick={() => setToastText(t('toast.movementSaved'))}>{t('button.recordMovement')}</Button>
          </div>
          <div className="lab-row">
            <span className="lab-label">{t('state.loading')}</span>
            <Button loading>{t('saveState.sending')}</Button>
          </div>
          <div className="lab-row">
            <span className="lab-label">{t('state.sizes')}</span>
            <div className="lab-touch-row">
              <Button size="sm" data-ds-check="button-sm" onClick={() => setToastText(t('button.back'))}>
                {t('button.back')}
              </Button>
              <Button size="sm" variant="secondary" data-ds-exempt="" onClick={() => setToastText(t('button.all'))}>
                {t('button.all')}
              </Button>
            </div>
          </div>
          <div className="lab-row">
            <span className="lab-label">{t('state.withIcon')}</span>
            <Button leading={<RetryIcon />} onClick={() => setToastText(t('button.retry'))}>{t('button.retry')}</Button>
          </div>
          <div className="lab-row lab-row--full" data-ds-check="button-density">
            <span className="lab-label">{t('state.driverDensity')}</span>
            {/* أ2 (spec 2.3.3): the driver density — md+large rides 56
                (size.touch-driver), sm+large rides 48 visual
                (size.control-sm — A13 حذف الاسم القديم — its 56 touch from the row);
                the font never grows. The right half is the same pair under
                the DensityProvider (the screen's context — what the driver
                interface root will carry); every press answers (lab-live).
                Each button sits in an equal-56 lab-density-slot so m24's
                same-type-siblings rule holds at the slot — the sm's 48
                stays visible, centered inside its 56 cell. */}
            <div className="lab-touch-row" style={{ gap: 'var(--mds-layout-touch-gap-driver)' }}>
              <span className="lab-density-slot">
                <Button density="large" onClick={() => setToastText(t('toast.movementSaved'))}>
                  {t('button.recordMovement')}
                </Button>
              </span>
              <span className="lab-density-slot">
                <Button size="sm" density="large" variant="secondary" onClick={() => setToastText(t('button.all'))}>
                  {t('button.all')}
                </Button>
              </span>
            </div>
            <div className="lab-touch-row" style={{ gap: 'var(--mds-layout-touch-gap-driver)' }}>
              <DensityProvider density="large">
                <span className="lab-density-slot">
                  <Button onClick={() => setToastText(t('toast.quoteAccepted'))}>{t('button.acceptQuote')}</Button>
                </span>
                <span className="lab-density-slot">
                  <Button size="sm" variant="secondary" onClick={() => setToastText(t('button.back'))}>
                    {t('button.back')}
                  </Button>
                </span>
              </DensityProvider>
            </div>
          </div>
        </section>

        {/* ---- IconButton (BRIEF 23.2, 23.3): circular 48, named ---- */}
        <section className="lab-section" id="icon-button">
          <h2 className="lab-title">{t('lab.h.iconButton')}<span className="lab-tech">{t('title.iconButton')}</span></h2>
          <div className="lab-row">
            <span className="lab-label">{t('state.default')}</span>
            <IconButton label={t('button.back')} onPress={() => setToastText(t('button.back'))} data-ds-check="icon-button">
              <BackIcon />
            </IconButton>
          </div>
          <div className="lab-row">
            <span className="lab-label">{t('state.driver')}</span>
            <IconButton label={t('button.back')} onPress={() => setToastText(t('button.back'))} density="large">
              <BackIcon />
            </IconButton>
          </div>
          {/* ج2 (MAIN-SCREENS-1.1 §1.1/1.2.2): the bar's tile family — the
              notifications IconButton in the main-screen bar. The same 48
              touch circle carries the 40 surface tile; the bell stays 24
              Regular in text-primary. The measure gate reads the tile's own
              data-ds-check (40×40) and the button keeps the icon-button
              entry's 48. */}
          <div className="lab-row">
            <span className="lab-label">{t('state.barTile')}</span>
            <IconButton label={t('sr.notifications')} variant="secondary" onPress={() => setToastText(t('sr.notifications'))}>
              <NotificationsIcon />
            </IconButton>
          </div>
          {/* إصلاح 75 (02/01/2027): كل أنواع الزر المعتمدة ظاهرة —
              `primary` (زر «+» الممتلئ لصف الشهر في «الطلبات»،
              MICRO-ORDERS-CALENDAR أ4 القرار 5) والحالة المعطّلة،
              مع الأنواع الثلاثة الباقية فوق. */}
          <div className="lab-row">
            <span className="lab-label">ممتلئ — orders</span>
            <IconButton label="طلب جديد" variant="primary" onPress={() => setToastText('طلب جديد')}>
              <PlusIcon size={24} weight="fill" />
            </IconButton>
          </div>
          <div className="lab-row">
            <span className="lab-label">{t('state.disabled')}</span>
            <IconButton label={t('button.back')} disabled>
              <BackIcon />
            </IconButton>
          </div>
          <div className="lab-row lab-row--full" data-ds-check="delivery-icons">
            <span className="lab-label">{t('state.deliveryIcons')}</span>
            {/* أ1 (spec 3.1 §2.4): the four delivery icons at their documented
                weights and sizes — favorite (heart) regular/fill 20 and fill 24
                (the ContextBar size), rating (star) fill/bold 14 and fill 24,
                copy regular 24, route (path) bold 14, and the rating's 32.
                Presentational, no press. Every icon sits in an equal-32
                lab-icon-slot (size.rating-star — the tray's tallest
                specimen), so m24's same-type-siblings rule holds at the
                slot while each icon keeps its own geometry inside it. */}
            <div className="lab-icon-tray">
              <span className="lab-icon-slot"><FavoriteIcon size={20} /></span>
              <span className="lab-icon-slot"><FavoriteIcon size={20} weight="fill" /></span>
              <span className="lab-icon-slot"><FavoriteIcon size={24} weight="fill" /></span>
              <span className="lab-icon-slot"><RatingIcon size={14} /></span>
              <span className="lab-icon-slot"><RatingIcon size={14} weight="bold" /></span>
              <span className="lab-icon-slot"><RatingIcon size={24} /></span>
              <span className="lab-icon-slot"><CopyIcon /></span>
              <span className="lab-icon-slot"><RouteIcon /></span>
              <span className="lab-icon-slot"><RatingIcon size={32} /></span>
            </div>
          </div>
          <div className="lab-row lab-row--full" data-ds-check="main-screens-icons">
            <span className="lab-label">{t('state.mainScreensIcons')}</span>
            {/* ج1 (MAIN-SCREENS-1.1 §7.3): the seven §7.3 icons at their
                documented Regular 24. view-list (Phosphor ListBullets) is
                the ONE added this unit — the view switch in «الطلبات» (4.1).
                The other six already existed as semantic names and are shown
                together as 7.3's own tray: notifications (Bell), more
                (DotsThree), appointment (CalendarBlank), order (Package),
                nav-delivery (Truck), debt (HandCoins). Presentational, no
                press — the same tray discipline as the delivery icons. */}
            <div className="lab-icon-tray">
              <span className="lab-icon-slot"><NotificationsIcon /></span>
              <span className="lab-icon-slot"><MoreIcon /></span>
              <span className="lab-icon-slot" data-ds-check="view-list-icon"><ViewListIcon /></span>
              <span className="lab-icon-slot"><AppointmentIcon /></span>
              <span className="lab-icon-slot"><OrderIcon /></span>
              <span className="lab-icon-slot"><NavDeliveryIcon /></span>
              <span className="lab-icon-slot"><DebtIcon /></span>
            </div>
          </div>
        </section>

        {/* ---- TextField (BRIEF 9.3, 23.24(10)) ---- */}
        <section className="lab-section" id="text-field">
          <h2 className="lab-title">{t('lab.h.textField')}<span className="lab-tech">{t('title.textField')}</span></h2>
          {/* إصلاح 17 (02/01/2027): لكل عينة تسميتها — «اسم المورد» كان
              مكررًا في الستّ. القصة واحدة من نموذج واقعي: الاسم والهاتف
              والمورد والزبون والملاحظة. */}
          <div className="lab-row">
            <TextField id="field-supplier" label={t('manage.fName')} data-ds-check="text-field" />
          </div>
          <div className="lab-row">
            <TextField id="field-phone" label={t('kv.phone')} placeholder={t('placeholder.phone')} />
          </div>
          <div className="lab-row">
            <TextField id="field-hint" label={t('field.supplier')} caption={t('help.supplierName')} />
          </div>
          {/* Rule 67 (lesson sweep): optional fields ALONE carry the «اختياري»
              mark after the label, one uniform shape — required never marked. */}
          <div className="lab-row">
            <TextField id="field-optional" label={t('f.note')} optional />
          </div>
          <div className="lab-row">
            <TextField id="field-error" label={t('manage.fCustomer')} state="error" caption={t('manage.errNameRequired')} />
          </div>
          <div className="lab-row">
            <TextField id="field-disabled" label={t('manage.fSupplier')} disabled />
          </div>
        </section>

        {/* ---- SegmentedControl (BRIEF 9.1): track, white selected, 2–4 parts ---- */}
        <section className="lab-section" id="segmented-control">
          <h2 className="lab-title">{t('lab.h.segmentedControl')}<span className="lab-tech">{t('title.segmentedControl')}</span></h2>
          <div className="lab-row">
            <span className="lab-label">{t('state.twoSegments')}</span>
            <SegmentedControl
              label={t('title.today')}
              leading={[
                { value: 'today', label: t('nav.today') },
                { value: 'agenda', label: t('nav.agenda') },
              ]}
              value={segment}
              onChange={setSegment}
              data-ds-check="segmented-control"
            />
          </div>
          <div className="lab-row">
            <span className="lab-label">{t('state.threeSegments')}</span>
            <SegmentedControl
              label={t('title.today')}
              leading={[
                { value: 'in', label: t('movement.in') },
                { value: 'out', label: t('movement.out') },
                { value: 'transfer', label: t('movement.transfer') },
              ]}
              value={segment3}
              onChange={setSegment3}
            />
          </div>
          {/* MA3.8 (MANAGE §3.8): the manage box pick — the two-box
              segmented control (cash · account), the selection rule's own
              example for short non-revealing choices. */}
          <div className="lab-row" data-ds-check="manage-box-segmented">
            <span className="lab-label">{t('f.box')}</span>
            <SegmentedControl
              label={t('f.box')}
              leading={[
                { value: 'cash', label: t('f.cash') },
                { value: 'account', label: t('f.account') },
              ]}
              value={boxPick}
              onChange={setBoxPick}
            />
          </div>
          <div className="lab-row">
            <span className="lab-label">{t('state.fourSegments')}</span>
            <SegmentedControl
              label={t('title.today')}
              leading={[
                { value: 'in', label: t('movement.in') },
                { value: 'out', label: t('movement.out') },
                { value: 'transfer', label: t('movement.transfer') },
                { value: 'all', label: t('button.all') },
              ]}
              value={segment4}
              onChange={setSegment4}
            />
          </div>
          <div className="lab-row">
            <span className="lab-label">{t('state.withIcon')}</span>
            <SegmentedControl
              label={t('title.today')}
              leading={[
                { value: 'today', label: t('nav.today'), leading: <NavTodayIcon /> },
                { value: 'agenda', label: t('nav.agenda') },
              ]}
              value={segmentIcon}
              onChange={setSegmentIcon}
            />
          </div>
          {/* MICRO-R8 (الدفعة 1): أقسام متساوية — خياران يقتسمان العرض
              بالتساوي داخل جواب المحادثة. */}
          <div className="lab-row lab-row--full">
            <span className="lab-label">MICRO-R8: أقسام متساوية (equal)</span>
            <SegmentedControl
              equal
              label="طريقة الحساب"
              leading={[
                { value: 'cost', label: 'فوق التكلفة' },
                { value: 'price', label: 'من سعر البيع' },
              ]}
              value={segmentEqual}
              onChange={setSegmentEqual}
            />
          </div>
          {/* البند 272 (الوكيل الخامس، 1/1/2027): الشكل المستطيل المدوّر —
              مفتاح «من أين؟» في تعديل الحركة (نموذج design-kit/8-edit-movement
              ‏V02 ‎.sg): المسار 12 والجزء 9 وارتفاع الجزء 44، والخانان
              متساويتان. */}
          <div className="lab-row lab-row--full">
            <span className="lab-label">شكل مستطيل مدوّر — shape=rounded</span>
            {/* معرّف قياس مستقل: المسار 52 (الجزء 44 + الحشوة) لا يُقاس
                على ارتفاع الشكل الافتراضي 48. */}
            <SegmentedControl
              shape="rounded"
              equal
              data-ds-check="segmented-rounded"
              label={t('f.box')}
              leading={[
                { value: 'cash', label: t('f.cash') },
                { value: 'account', label: t('f.account') },
              ]}
              value={segmentRounded}
              onChange={setSegmentRounded}
            />
          </div>
        </section>

        {/* ---- FilterChips (BRIEF 9.1, 23.16): 40-in-48 chips, horizontal scroll ---- */}
        <section className="lab-section" id="filter-chips">
          <h2 className="lab-title">{t('lab.h.filterChips')}<span className="lab-tech">{t('title.filterChips')}</span></h2>
          {/* القسم 5 من ROUND-FIX: الشكلان `cells` و`links` قديمان — بديلهما SearchFilters؛ العينات تبقى بلا إصلاح. */}
          <div className="lab-row lab-row--full"><span className="lab-label">قديم، بديله SearchFilters — عينات cells وlinks في هذا القسم</span></div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.default')}</span>
            <FilterChips
              label={t('title.filterChips')}
              leading={[
                { value: 'in', label: t('movement.in') },
                { value: 'out', label: t('movement.out') },
                { value: 'transfer', label: t('movement.transfer') },
              ]}
              value={chips}
              onChange={setChips}
              data-ds-check="filter-chips"
            />
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.multiSelect')}</span>
            <FilterChips
              label={t('title.filterChips')}
              leading={[
                { value: 'in', label: t('movement.in') },
                { value: 'out', label: t('movement.out') },
                { value: 'transfer', label: t('movement.transfer') },
                { value: 'all', label: t('button.all') },
              ]}
              value={chipsMulti}
              onChange={setChipsMulti}
            />
          </div>
          {/* 79(…) / القسم 3 (MICRO-POLISH-R2-1.0): الأنواع الثلاثة
              بثلاثة أشكال لا رابع — رقاقة القيمة بسهمها في النهاية
              (يفتح قائمة/ورقة وحده — ف12)، ورقاقة التشغيل بلا سهم
              (✓ في البداية حين تُشغّل)، ورقاقة العدّاد «الفلاتر · N»
              بشكل المختار؛ وكلها في السطر الواحد الذي يتمرر (ف20). */}
          <div className="lab-row lab-row--full" data-ds-check="filter-chips-kinds">
            <span className="lab-label">{t('lab.chipsKinds')}</span>
            <FilterChips
              label={t('filter.groupName')}
              leading={[
                { value: 'from', label: t('filter.from'), variant: 'select', selectedLabel: 'عمّان', open: false },
                { value: 'day', label: t('filter.day'), variant: 'select' },
                { value: 'verified', label: 'موثّق' },
                { value: 'all', label: t('button.all') },
              ]}
              value={['verified']}
              onChange={() => {}}
              onChipOpen={() => setToastText(t('filter.from'))}
              counter={{ label: t('lab.filtersCounter') }}
              appliedCount={2}
              onAllFilters={() => setToastText(t('filter.allFilters'))}
            />
          </div>
          {/* 79/ف20: السطر الواحد الذي يتمرر — ثمان رقاقات متنوعة
              الأحجام على سطر واحد بلا لفّ، والحافة الظاهرة ≥ 24؛
              على 320 وعلى خط 200% كذلك (المسبار يقيس الصف نفسه). */}
          <div className="lab-row lab-row--full" data-ds-check="filter-chips-oneline">
            <span className="lab-label">{t('lab.chipsOneLine')}</span>
            <FilterChips
              label={t('filter.groupName')}
              leading={[
                { value: 'from', label: t('filter.from'), variant: 'select', selectedLabel: 'عمّان' },
                { value: 'day', label: t('filter.day'), variant: 'select' },
                { value: 'in', label: t('movement.in') },
                { value: 'out', label: t('movement.out') },
                { value: 'transfer', label: t('movement.transfer') },
                { value: 'all', label: t('button.all') },
                { value: 'in2', label: t('movement.in') },
                { value: 'out2', label: t('movement.out') },
              ]}
              value={['in']}
              onChange={() => {}}
              counter={{ label: t('lab.filtersCounter') }}
              appliedCount={1}
            />
          </div>
          {/* M-08 §2.2.3 — سطر الفلاتر المطبقة/المختار: رقائق «label ✕»
              بضغط يزيلها، والصف يلفّ أسطراً ولا يتمرر. */}
          <div className="lab-row lab-row--full" data-ds-check="filter-chips-applied">
            <span className="lab-label">{t('lab.chipsApplied')}</span>
            <FilterChips
              layout="applied"
              label={t('filter.groupName')}
              leading={[
                { value: 'in', label: t('movement.in') },
                { value: 'out', label: t('movement.out') },
                { value: 'transfer', label: t('movement.transfer') },
              ]}
              value={chipsApplied}
              onChange={setChipsApplied}
            />
          </div>
        </section>

        {/* ---- FilterChips layout="cells" (ADDENDUM-B 1أ/1ج, ب1/ب5/ب6): the
             driver-directory filter row — four content-width cells, no
             horizontal scroll, each opens its own dropdown ---- */}
        <section className="lab-section" id="filter-cells">
          <h2 className="lab-title">{t('lab.h.filterCells')}<span className="lab-tech">{t('title.filterChips')}</span></h2>
          {/* القسم 5 من ROUND-FIX: الشكل `layout="cells"` قديم — بديله SearchFilters؛ العينات تبقى بلا إصلاح. */}
          <div className="lab-row lab-row--full"><span className="lab-label">قديم، بديله SearchFilters — عينات layout="cells" في هذا القسم</span></div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.default')}</span>
            <FilterChips
              layout="cells"
              label={t('filter.groupName')}
              leading={[]}
              cells={[
                {
                  value: 'amman',
                  label: t('filter.from'),
                  menu: { clearLabel: t('filter.clearFrom'), options: GOVERNORATE_OPTIONS, size: 'standard' },
                },
                {
                  value: 'to',
                  label: t('filter.to'),
                  menu: { clearLabel: t('filter.clearTo'), options: GOVERNORATE_OPTIONS, size: 'standard' },
                },
                {
                  value: 'day',
                  label: t('filter.day'),
                  menu: { clearLabel: t('filter.clearDay'), options: DAY_OPTIONS, size: 'standard' },
                },
                {
                  value: 'car',
                  label: t('filter.car'),
                  menu: { clearLabel: t('filter.clearCar'), options: CAR_OPTIONS, size: 'wide' },
                },
              ]}
              value={[]}
              onChange={() => {}}
              allLabel={t('button.all')}
            />
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.selected')}</span>
            <FilterChips
              layout="cells"
              label={t('filter.groupName')}
              leading={[]}
              cells={[
                {
                  value: 'amman',
                  label: t('filter.from'),
                  selectedLabel: 'عمّان',
                  menu: { clearLabel: t('filter.clearFrom'), options: GOVERNORATE_OPTIONS, size: 'standard' },
                },
                {
                  value: 'to',
                  label: t('filter.to'),
                  selectedLabel: 'إربد',
                  menu: { clearLabel: t('filter.clearTo'), options: GOVERNORATE_OPTIONS, size: 'standard' },
                },
                {
                  value: 'day',
                  label: t('filter.day'),
                  selectedLabel: t('filter.todayWord'),
                  menu: { clearLabel: t('filter.clearDay'), options: DAY_OPTIONS, size: 'standard' },
                },
                {
                  value: 'car',
                  label: t('filter.car'),
                  menu: { clearLabel: t('filter.clearCar'), options: CAR_OPTIONS, size: 'wide' },
                },
              ]}
              value={['amman', 'to', 'day']}
              onChange={() => {}}
              allLabel={t('button.all')}
            />
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('filter.provinces')}</span>
            <FilterChips
              layout="cells"
              label={t('filter.groupName')}
              leading={[]}
              cells={[
                {
                  value: 'amman',
                  label: t('filter.from'),
                  selectedLabel: filterFrom.length > 0 ? GOVERNORATE_OPTIONS.find((o) => o.value === filterFrom[0])?.label : undefined,
                  menu: { clearLabel: t('filter.clearFrom'), options: GOVERNORATE_OPTIONS },
                },
              ]}
              value={filterFrom}
              onChange={setFilterFrom}
              allLabel={t('button.all')}
            />
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('filter.days')}</span>
            <FilterChips
              layout="cells"
              label={t('filter.groupName')}
              leading={[]}
              cells={[
                {
                  value: 'day',
                  label: t('filter.day'),
                  selectedLabel: DAY_OPTIONS.find((o) => o.value === filterDay[0])?.label,
                  menu: { clearLabel: t('filter.clearDay'), options: DAY_OPTIONS },
                },
              ]}
              value={filterDay}
              onChange={setFilterDay}
              allLabel={t('button.all')}
            />
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('filter.cars')}</span>
            <FilterChips
              layout="cells"
              label={t('filter.groupName')}
              leading={[]}
              cells={[
                {
                  value: 'car',
                  label: t('filter.car'),
                  selectedLabel: CAR_OPTIONS.find((o) => o.value === filterCar[0])?.label,
                  menu: { clearLabel: t('filter.clearCar'), options: CAR_OPTIONS },
                },
              ]}
              value={filterCar}
              onChange={setFilterCar}
              allLabel={t('button.all')}
            />
          </div>
          {/* MICRO-CARS-1.0 (القرار 90): القائمة العريضة 288 على كل المقاسات،
              الاسم الكامل سطراً كاملاً مع الشرح تحته ولا يُقص، والخلية تعرض
              الاسم القصير بينما يسمع القارئ الاسم الكامل. */}
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('filter.carTypes')}</span>
            <FilterChips
              layout="cells"
              label={t('filter.groupName')}
              leading={[]}
              cells={[
                {
                  // نمط الدليل الحي: قيمة الخلية نفسها تصير قيمة المختار
                  // فتلتقيها مصفوفة الصف (المفتاح = الفهرس لا القيمة).
                  value: CAR_TYPES.find((o) => o.value === filterCarType[0])?.value ?? 'car',
                  label: t('filter.car'),
                  selectedLabel: CAR_TYPES.find((o) => o.value === filterCarType[0])?.label,
                  shortLabel: CAR_TYPES.find((o) => o.value === filterCarType[0])?.shortLabel,
                  menu: { clearLabel: t('filter.clearCar'), options: CAR_TYPES, size: 'wide' },
                },
              ]}
              value={filterCarType}
              onChange={setFilterCarType}
              allLabel={t('button.all')}
            />
          </div>
          {/* §2.2: فلاتر السوق — العرض الثابت 216 والاسم والشرح سطرين. */}
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('filter.marketCells')}</span>
            <FilterChips
              layout="cells"
              label={t('filter.groupName')}
              leading={[]}
              cells={[
                {
                  value: BRANCH_OPTIONS.find((o) => o.value === filterBranch[0])?.value ?? 'branch',
                  label: t('filter.branch'),
                  selectedLabel: BRANCH_OPTIONS.find((o) => o.value === filterBranch[0])?.label,
                  menu: { clearLabel: t('filter.clearBranch'), options: BRANCH_OPTIONS, size: 'standard' },
                },
              ]}
              value={filterBranch}
              onChange={setFilterBranch}
              allLabel={t('button.all')}
            />
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{`${t('filter.allFilters')} · ${t('filter.applied')}`}</span>
            <FilterChips
              layout="cells"
              label={t('filter.groupName')}
              leading={[]}
              cells={[
                { value: 'from', label: t('filter.from'), menu: { clearLabel: t('filter.clearFrom'), options: GOVERNORATE_OPTIONS } },
                { value: 'to', label: t('filter.to'), menu: { clearLabel: t('filter.clearTo'), options: GOVERNORATE_OPTIONS } },
                { value: 'day', label: t('filter.day'), menu: { clearLabel: t('filter.clearDay'), options: DAY_OPTIONS } },
                { value: 'car', label: t('filter.car'), menu: { clearLabel: t('filter.clearCar'), options: CAR_OPTIONS } },
                { value: 'fav', label: 'المفضلون' },
                { value: 'verified', label: 'موثّق' },
              ]}
              value={filterMany}
              onChange={setFilterMany}
              allLabel={t('button.all')}
              allFiltersLabel={t('filter.allFilters')}
              appliedCount={filterMany.length}
              onAllFilters={() => setAllFiltersToast(t('filter.allFilters'))}
            />
          </div>
          {allFiltersToast ? <span className="lab-note">{allFiltersToast}</span> : null}
        </section>

        {/* ---- Surface (BRIEF 9.2, 23.1(5), 23.21): the primary container ---- */}
        <section className="lab-section" id="surface">
          <h2 className="lab-title">{t('lab.h.surface')}<span className="lab-tech">{t('title.surface')}</span></h2>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.default')}</span>
            <Surface data-ds-check="surface">
              <div className="lab-row-entity">
                <span className="lab-name">{parties[0]}</span>
                <Money value={amounts[0]} />
              </div>
              <div className="lab-row-entity">
                <span className="lab-name">{parties[1]}</span>
                <Money value={amounts[1]} />
              </div>
            </Surface>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.withHeader')}</span>
            <Surface label={t('title.needsYou')} trailing={<Button variant="text" size="sm" onClick={() => setToastText(t('button.all'))}>{t('button.all')}</Button>}>
              <div className="lab-row-entity">
                <span className="lab-name">{parties[2]}</span>
                <Money value={amounts[2]} />
              </div>
            </Surface>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.list')}</span>
            <Surface density="list">
              <div className="lab-row-entity">
                <span className="lab-name">{parties[0]}</span>
                <Money value={amounts[0]} />
              </div>
              <div className="lab-row-entity">
                <span className="lab-name">{parties[1]}</span>
                <Money value={amounts[1]} />
              </div>
            </Surface>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.focusSurface')}</span>
            {/* أ14 (ق1/ج2 from VISUAL-REVIEW-1.0): the focus surface — ONE
                per screen, on the top needs-you/now section. Inside it the
                secondary Button rides mode="focus" (surface background +
                hairline surface-edge) and the EntityMark takes
                entity-bg-canvas automatically (its own descendant rule).
                The press works (lab-live contract): a toast answers. */}
            <Surface focus data-ds-check="focus-surface">
              <div className="lab-row-entity">
                <EntityMark value={parties[0]} />
                <span className="lab-name">{t('empty.movements')}</span>
              </div>
              <Button
                variant="secondary"
                size="sm"
                mode="focus"
                data-ds-exempt=""
                onClick={() => setToastText(t('toast.movementSaved'))}
              >
                {t('button.recordPayment')}
              </Button>
            </Surface>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.radiusXl')}</span>
            {/* MICRO-PANEL-2.0 §8 (decision 6): the side panel's and the
                settings pages' card — radius.xl (24) and no border. */}
            <Surface radius="xl" data-ds-check="surface-xl">
              <div className="lab-row-entity">
                <span className="lab-name">{parties[1]}</span>
                <Money value={amounts[1]} />
              </div>
            </Surface>
          </div>
        </section>

        {/* ---- Well (BRIEF 9.2, 23.1(1)): the inset inside a Surface ---- */}
        <section className="lab-section" id="well">
          <h2 className="lab-title">{t('lab.h.well')}<span className="lab-tech">{t('title.well')}</span></h2>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.default')}</span>
            <Surface>
              <Well data-ds-check="well">
                {/* القسم 9ب (الوكيل الرابع): الصفّ بين الاسم والمبلغ مسافة
                    الصف نفسها في عيّنة القسم أدناه — كانا يتلامسان. */}
                <div className="lab-row-entity">
                  <span className="lab-name">{funds[0].name}</span>
                  <Money value={amounts[2]} />
                </div>
              </Well>
            </Surface>
          </div>
        </section>

        {/* ---- Section (BRIEF 9.2, 23.24(16)): the titled group ---- */}
        <section className="lab-section" id="section">
          <h2 className="lab-title">{t('lab.h.section')}<span className="lab-tech">{t('title.section')}</span></h2>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.withCount')}</span>
            <Section label={t('title.needsYou')} caption={3} onPress={() => setAllOpen(true)} data-ds-check="section">
              <Surface>
                <Well>
                  <div className="lab-row-entity">
                    <span className="lab-name">{parties[0]}</span>
                    <Money value={amounts[0]} />
                  </div>
                  <div className="lab-row-entity">
                    <span className="lab-name">{parties[1]}</span>
                    <Money value={amounts[1]} />
                  </div>
                </Well>
              </Surface>
            </Section>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.waitingCount')}</span>
            {/* DIAGNOSIS-PHONE #19 (ر-05/ف-ت6): the count is NEUTRAL by
                default — caption-strong in text-secondary, no badge. The
                waiting tone is OPT-IN where the composition means «يحتاجك»:
                countTone="waiting" restores the badge anatomy, here only. */}
            <Section label={t('title.needsYou')} caption={3} countTone="waiting" onPress={() => setAllOpen(true)}>
              <Surface>
                <Well>
                  <div className="lab-row-entity">
                    <span className="lab-name">{parties[2]}</span>
                    <Money value={amounts[2]} />
                  </div>
                </Well>
              </Surface>
            </Section>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.emptySection')}</span>
            <Section label={t('title.needsYou')} onPress={() => setAllOpen(true)} />
          </div>
          {/* R3 (DIAGNOSIS #106): a DATE label («27/11» — the calendar day
              header, decision 36) — its digits ride the shared LTR
              isolation. */}
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.customRow')}</span>
            <Section label="27/11" caption={2}>
              <Surface>
                <Well>
                  <div className="lab-row-entity">
                    <span className="lab-name">{parties[0]}</span>
                    <Money value={amounts[0]} />
                  </div>
                </Well>
              </Surface>
            </Section>
          </div>
        </section>

        {/* ---- HeroSurface (BRIEF 1.5 + 23.8 + 23.25): the screen's single hero ---- */}
        <section className="lab-section" id="hero">
          <h2 className="lab-title">{t('lab.h.hero')}<span className="lab-tech">{t('title.hero')}</span></h2>
          <div className="lab-row lab-row--full" data-ds-check="bidi">
            <span className="lab-label">{t('state.withCents')}</span>
            <HeroSurface
              label={t('nav.finance')}
              value="1,245.750"
              trailing={t('money.unit')}
              direction={
                <>
                  <DeltaUpIcon />
                  {/* 23.22: hidden amounts keep the arrow and the word, no ratio */}
                  <span>{hidden ? t('metric.deltaHigherHidden') : t('metric.deltaHigher', { percent: '12%' })}</span>
                </>
              }
              debt={t('metric.sourceFrom', { counted: t('movement.counted') })}
              onDismiss={() => setSourceOpen(true)}
              onChange={(visible) => setHidden(!visible)}
            />
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.withSparkline')}</span>
            <HeroSurface
              label={t('nav.finance')}
              value="1,245.750"
              trailing={t('money.unit')}
              draft={[9.1, 8.4, 9.6, 8.8, 10.1, 9.4, 11.2]}
              direction={
                <>
                  <DeltaUpIcon />
                  {/* 23.22: hidden amounts keep the arrow and the word, no ratio */}
                  <span>{hidden ? t('metric.deltaHigherHidden') : t('metric.deltaHigher', { percent: '12%' })}</span>
                </>
              }
              debt={t('metric.sourceFrom', { counted: t('movement.counted') })}
              onDismiss={() => setSourceOpen(true)}
              onChange={(visible) => setHidden(!visible)}
              data-ds-check="hero"
            />
          </div>
          {/* لوحة المؤشرات §4.1 (التمريرة الثانية د2): بطاقة الربح المعتمدة
              (D01): الرقم 44 وسطر مقارنة واحد وخط المساحة الكبير مع الفترة
              الماضية خلفه وتاريخ البداية و«اليوم» والمفتاح، ثم دخل وخرج أسفل
              بنسبة التغيّر بجانب كل رقم. البيانات هي مسار الصورة المعتمدة
              نفسه (المحور من الصفر). العين تخفي المبالغ (D02): تختفي الجملة
              والنسب وتبقى الرسوم. */}
          <div className="lab-row lab-row--full" data-ds-check="hero-profit">
            <span className="lab-label">الربح — بطاقة لوحة المؤشرات المعتمدة (§4.1، D01/D02)</span>
            <HeroSurface
              label="صافي ربحك هذا الشهر"
              value="250"
              trailing={t('money.unit')}
              direction={
                hidden ? undefined : (
                  <>
                    <span>أعلى من الشهر الماضي بـ </span>
                    <Money size="inherit" value="60" whole />
                  </>
                )
              }
              split={{
                in: { value: '890', whole: true, change: <><DeltaUpIcon size={14} />17%</> },
                out: { value: '640', whole: true, change: <><DeltaDownIcon size={14} />12%</> },
              }}
              draft={PROFIT_NOW}
              trend={{ previous: PROFIT_PREVIOUS, label: 'الشهر الماضي' }}
              start="1 آذار"
              onChange={(visible) => setHidden(!visible)}
            />
          </div>
          {/* D03: الخسارة — «خسارتك هذا الشهر» والرقم أبيض بلا إشارة، وخط
              الصفر ظاهر والخط ينزل تحته بلا تعبئة. */}
          <div className="lab-row lab-row--full" data-ds-check="hero-profit-loss">
            <span className="lab-label">الربح — خسارة (§4.1، D03)</span>
            <HeroSurface
              label="خسارتك هذا الشهر"
              value="85"
              trailing={t('money.unit')}
              direction={hidden ? undefined : <span>مصاريفك أكبر من مبيعاتك</span>}
              split={{
                in: { value: '610', whole: true, change: <><DeltaDownIcon size={14} />19%</> },
                out: { value: '695', whole: true, change: <><DeltaUpIcon size={14} />22%</> },
              }}
              draft={[0, 14, 30, 22, 41, 35, 20, 28, 6, -12, -4, -30, -52, -61, -85]}
              trend={{ previous: [0, 10, 6, 30, 48, 44, 70, 86, 82, 104, 118, 140, 151, 170, 190], label: 'الشهر الماضي' }}
              start="1 آذار"
              onChange={(visible) => setHidden(!visible)}
            />
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.longNumber')}</span>
            <HeroSurface
              label={t('nav.finance')}
              value="1,250,000.125"
              trailing={t('money.unit')}
              debt={t('metric.sourceFrom', { counted: t('movement.counted') })}
              onDismiss={() => setSourceOpen(true)}
              onChange={(visible) => setHidden(!visible)}
            />
          </div>
          {/* القرار 85 §2.2/§5 (ف11): الرقم الكلي تحت الصفر — الشارة في
              سطر «رصيدك» قبل زر الإخفاء تلقائياً من القيمة (توضيح 8)،
              والرقم فوق البطاقة الغامقة يبقى أبيض (§2.6) — الشارة تتكلم
              ولا يتلوّن هناك رقم. */}
          <div className="lab-row lab-row--full" data-ds-check="hero-below-zero">
            <span className="lab-label">رصيد سالب (ف11)</span>
            <HeroSurface
              label="رصيدك"
              value="−3.000"
              trailing={t('money.unit')}
              debt={t('metric.sourceFrom', { counted: t('movement.counted') })}
              onDismiss={() => setSourceOpen(true)}
              onChange={(visible) => setHidden(!visible)}
            />
          </div>
          {/* The repair round, item 7c: the MID-LENGTH money — its digits
              FIT at the hero size at 200% (≈280px) while digits+unit do
              NOT (≈300px against the 288px box) — the exact live case
              where the unit dropped ALONE under a full-size number. The
              value (number WITH its unit) now drops to number-lg and
              the whole line fits — flip the 200% key. */}
          <div className="lab-row lab-row--full" data-ds-check="hero-unit">
            <span className="lab-label">{t('hero.midValue')}</span>
            <HeroSurface
              label={t('nav.finance')}
              value="32,500"
              trailing={t('money.unit')}
              debt={t('metric.sourceFrom', { counted: t('movement.counted') })}
              onDismiss={() => setSourceOpen(true)}
              onChange={(visible) => setHidden(!visible)}
            />
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.emptySection')}</span>
            {/* 2.1: even the empty hero's eye is live — the toggle is the
                GLOBAL 23.22 control, wired through HeroSurface's onChange. */}
            <HeroSurface
              label={t('nav.finance')}
              onChange={(visible) => setHidden(!visible)}
            />
          </div>
          {/* لوحة المؤشرات §2.1/§2.3 (البند 1 من 1.2): بطاقة «مبيعات
              اليوم» الجديدة — الاسم (22/600) والفرق في صف، والرقم
              والمصدر، وخط التراكوتا يأخذ ما يبقى من 192، فالفاصل، فزرا
              «المؤشرات» (يُقرأ «لوحة المؤشرات») و«أدواتي» بأيقونتي
              insights وtools. اللمس حي: الزران يفتحان Toast. */}
          <div className="lab-row lab-row--full" data-ds-check="hero-headline">
            <span className="lab-label">مبيعات اليوم — 192 بالزرين (لوحة المؤشرات)</span>
            <HeroSurface
              layout="headline"
              label="مبيعات اليوم"
              value="12.500"
              trailing={t('money.unit')}
              direction={
                <>
                  <DeltaUpIcon />
                  <span>{hidden ? 'أعلى من أمس' : '18% أعلى من أمس'}</span>
                </>
              }
              debt="من 10 حركات"
              draft={[9.1, 8.4, 9.6, 8.8, 10.1, 9.4, 11.2]}
              actions={[
                {
                  label: 'الأرقام',
                  srLabel: 'لوحة المؤشرات',
                  icon: <InsightsIcon size={20} />,
                  onPress: () => setToastText('فتحت لوحة المؤشرات'),
                },
                {
                  label: 'أدواتي',
                  icon: <ToolsIcon size={20} />,
                  onPress: () => setToastText('فتحت أدواتي'),
                },
              ]}
              onDismiss={() => setSourceOpen(true)}
              onChange={(visible) => setHidden(!visible)}
            />
          </div>
          {/* لوحة المؤشرات §2.4: بطاقة «رصيدك» — الصفوف 1–4 نفسها بلا
              زرين: التراكوتا يأخذ مكان الزرين (65) والحشوة السفلى 20
              — البطاقتان بالارتفاع نفسه 192. */}
          <div className="lab-row lab-row--full" data-ds-check="hero-headline-balance">
            <span className="lab-label">رصيدك — 192 بلا زرين (لوحة المؤشرات)</span>
            <HeroSurface
              layout="headline"
              label="رصيدك"
              value="595.500"
              trailing={t('money.unit')}
              direction={
                <>
                  <DeltaUpIcon />
                  <span>{hidden ? 'أعلى من أمس' : '5% أعلى من أمس'}</span>
                </>
              }
              debt="في 3 صناديق"
              draft={[9.1, 9.4, 8.8, 9.2, 9.6, 9.4, 9.8]}
              onDismiss={() => setSourceOpen(true)}
              onChange={(visible) => setHidden(!visible)}
            />
          </div>
          {/* ج5 (MAIN-SCREENS-1.1 §2.2/§2.3 — D-13): the status hero — the
              value is WORDS at title-screen in on-anchor, no toggle
              (§2.2.1: amounts only), and the third line is the fact + the
              action link («أوقف/استأنف الاستقبال») whose press flips the
              words — the surface's own height contract is 132 (the number
              kind's min-height 152 yields for the status variant alone). */}
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('hero.stateLabel')}</span>
            <HeroSurface
              variant="status"
              label={t('hero.stateLabel')}
              value={heroReceiving ? t('hero.stateReceiving') : t('hero.stateStopped')}
              direction={<span>{t('hero.shownInGuide')}</span>}
              debt={heroReceiving ? t('hero.stopReceiving') : t('hero.resumeReceiving')}
              onDismiss={() => setHeroReceiving((v) => !v)}
              data-ds-check="hero-status"
            />
          </div>
          {/* ج5 (§2.2's states — التحميل): the SAME surface with a skeleton
              for the value (size.skeleton-hero) and for one line, the real
              value gone from the page, and aria-busy on the region. The
              toggle below flips the prop back — the app's own fetch
              resolution. */}
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.loading')}</span>
            <HeroSurface
              label={t('nav.finance')}
              value="1,245.750"
              trailing={t('money.unit')}
              loading={heroLoading}
              onChange={(visible) => setHidden(!visible)}
              data-ds-check="hero-loading"
            />
            <Button variant="text" onClick={() => setHeroLoading((v) => !v)}>{t('state.loading')}</Button>
          </div>
          {/* ج5 (§2.2's states — الخطأ): the value «—» and the third line
              «تعذّر التحديث.» with the «حاول مرة أخرى» link — composed from
              the existing contract (the app's own texts through
              direction/debt). */}
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('hero.updateFailed')}</span>
            <HeroSurface
              label={t('nav.finance')}
              direction={<span>{t('hero.updateFailed')}</span>}
              debt={t('hero.retry')}
              onDismiss={() => setSourceOpen(true)}
              onChange={(visible) => setHidden(!visible)}
            />
          </div>
        </section>

        {/* ---- Sheet (BRIEF 23.11 + 23.15): the bottom sheet ---- */}
        <section className="lab-section" id="sheet">
          <h2 className="lab-title">{t('lab.h.sheet')}<span className="lab-tech">{t('title.sheet')}</span></h2>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.default')}</span>
            <div className="lab-sheet-stage" data-ds-check="sheet">
              <Sheet key={sheetSampleKey} label={t('sheet.sampleTitle')} onDismiss={() => setSheetSampleKey(k => k + 1)}>
                <Surface label={t('nav.today')} trailing={<Button variant="text" size="sm" onClick={() => setToastText(t('button.all'))}>{t('button.all')}</Button>}>
                  <ObjectRow
                    label={t('row.sampleTitle')}
                    caption={t('row.sampleCaption')}
                    value="1,245.750"
                    trailing={t('row.sampleTime')}
                    onPress={() => setObjectOpen(true)}
                  />
                  <ObjectRow
                    label={t('row.sampleTitle')}
                    caption={t('row.sampleCaption')}
                    value="980"
                    trailing={<StatusBadge tone="waiting" />}
                    onPress={() => setObjectOpen(true)}
                  />
                </Surface>
              </Sheet>
            </div>
          </div>
          {/* MICRO-R7 12-sheet-or-page §2 (S01): variant="choice" — the
              white short sheet whose rows sit DIRECTLY on it (no inner
              card), the chosen row carries the ✓ at its end and the
              unselected one reserves its place, the height is the
              content's capped at 62% (a long list scrolls inside). A real
              pick: the press moves the ✓ and the state both ways. */}
          <div className="lab-row lab-row--full">
            <span className="lab-label">لوح قصير: اختيار — variant="choice" (MICRO-R7 S01)</span>
            <div className="lab-sheet-stage" data-ds-check="sheet-choice">
              <Sheet variant="choice" label="من أي صندوق؟" onDismiss={() => setSheetSampleKey(k => k + 1)}>
                <ObjectRow
                  label="نقد"
                  caption="صندوق"
                  value="892.750"
                  leading={<FundCashIcon size={20} />}
                  /* البند 362/1 (جولة الإصلاح 31/12/2026): علامة ✓
                     الصف المختار في آخر الصف بجانب المبلغ، في الوسط —
                     لا تحت المبلغ. */
                  trailingBeside
                  selected={choiceFund === 0}
                  trailing={
                    <span className="mds-sheet-check" hidden={choiceFund !== 0} aria-hidden="true">
                      <SelectedIcon size={20} />
                    </span>
                  }
                  onPress={() => setChoiceFund(0)}
                />
                <ObjectRow
                  label="حساب"
                  caption="صندوق"
                  value="1,379.000"
                  leading={<FundWalletIcon size={20} />}
                  trailingBeside
                  selected={choiceFund === 1}
                  trailing={
                    <span className="mds-sheet-check" hidden={choiceFund !== 1} aria-hidden="true">
                      <SelectedIcon size={20} />
                    </span>
                  }
                  onPress={() => setChoiceFund(1)}
                />
              </Sheet>
            </div>
          </div>
          {/* MICRO-ADMIN A: placement="center" — from breakpoint.laptop-min
              (1024) the sheet opens as a window in the middle
              (size.window-width); below it, it is the bottom sheet. */}
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.center')}</span>
            <div className="lab-sheet-stage" data-ds-check="sheet-center">
              <Sheet placement="center" label={t('sheet.sampleTitle')} onDismiss={() => setSheetSampleKey(k => k + 1)}>
                <ObjectRow label={t('row.sampleTitle')} caption={t('row.sampleCaption')} value="980" onPress={() => {}} />
              </Sheet>
            </div>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('lab.sheetNarrow')}</span>
            {/* The overflow proof (VISUAL-REVIEW-B items 1-2): a 240px
                sheet body — narrower than size.surface-min-width — and
                the Surface inside rests AT the container's width
                (min(320, 100%)); the old uncapped floor pushed it 80px
                past the body. */}
            <div className="lab-sheet-stage lab-sheet-stage--narrow">
              <Sheet label={t('sheet.sampleTitle')} onDismiss={() => setSheetSampleKey(k => k + 1)}>
                {/* The proof is the SURFACE's geometry (m25 + the probe),
                    not the row's press: the row rides PASSIVE (no onPress
                    → a div) so the press scan never probes it — the
                    interactive form of the same row is the default
                    specimen right above. */}
                <Surface label={t('nav.today')}>
                  {/* label + value only: the stage is 240px — BELOW the
                      design's own 320 floor on purpose (the Surface cap is
                      the proof) — a caption there would wrap to a letter
                      stack that reads as a defect while proving nothing
                      extra (m25's Surface geometry is the specimen's
                      subject, the row is passive). */}
                  <ObjectRow
                    label={t('nav.today')}
                    value="980"
                  />
                </Surface>
              </Sheet>
            </div>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">ورقة بشريط ملفوف — عقد أي سلف</span>
            {/* DIAGNOSIS-PHONE #1's evidence specimen (the sim's own
                composition): ALL the body's content — the ActionBar
                included — sits inside ONE wrapper. The old
                direct-child-only reservation dropped silently here (the
                sim's .sim-sheet__body story: the last text rode under the
                bar by 37px); the any-descendant rule reserves under the
                wrapper — the verify script measures the body's reserved
                padding and the last row against the bar's top on both
                engines (content sized to rest clear of the bar: m21 reads
                at-rest geometry, and a longer scrollable body would park
                its tail behind the stage bar by design — the scrolled
                clearance rides the reservation itself). The bar presents
                its real pin INSIDE the frame like the --full stage. */}
            <div className="lab-sheet-stage lab-sheet-stage--wrapped" data-ds-check="sheet-wrapped-bar">
              <Sheet key={wrappedSheetKey} label={t('sheet.sampleTitle')} onDismiss={() => setWrappedSheetKey(k => k + 1)}>
                <div className="lab-sheet-wrapped-body">
                  <Surface label={t('nav.today')}>
                    <ObjectRow label={t('row.sampleTitle')} caption={t('row.sampleCaption')} value="980" trailing={t('row.sampleTime')} />
                    <ObjectRow label={t('row.sampleTitle')} caption={t('row.sampleCaption')} value="1,245.750" trailing={t('row.sampleTime')} />
                  </Surface>
                  <ActionBar label={t('a.save')} onPress={() => setToastText(t('toast.movementSaved'))} leading />
                </div>
              </Sheet>
            </div>
          </div>
          {/* MA3.5 (MANAGE §3.5): the fullscreen manage form — the REAL
              overlay, opened by the press: 100% of the window, «رجوع»
              first in the context-bar header, everything else inert,
              focus on the title, the ActionBar direct child reserved at
              the bottom, and a REAL save pending phase that closes it. */}
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('lab.fullSheetOverlay')}</span>
            <Button variant="secondary" onPress={() => setFullSheetOpen(true)} data-ds-check="full-sheet-opener">
              {t('op.expense')}
            </Button>
          </div>
          {/* The same anatomy presented INLINE for measurement (the stage
              hosts the sheet statically: the position guard keeps the page
              interactive — no inert outside a real fixed overlay). The
              back button and the save REALLY work: both close/remount the
              stage's own specimen. */}
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('lab.fullSheetAnatomy')}</span>
            <div className="lab-sheet-stage lab-sheet-stage--full" data-ds-check="full-sheet-stage">
              <Sheet
                key={fullSheetStageKey}
                size="full"
                label={t('op.expense')}
                onDismiss={() => setFullSheetStageKey(k => k + 1)}
              >
                <AmountField label={t('f.amount')} value={fullSheetStageAmount} onChange={setFullSheetStageAmount} />
                <TextField label={t('f.note')} value={fullSheetStageNote} onChange={setFullSheetStageNote} />
                {/* The stage's proof is the ANATOMY (the header, the
                    fields directly on the surface, the reserved bar) —
                    the DateQuickChips are NOT here: their «تاريخ آخر»
                    chip opens an internal sheet INSIDE the stage that
                    the scans' stage-excluded close flow never closes,
                    and it covers the bar below (the narrow-row lesson:
                    a stage specimen's presses must never wreck the
                    specimens after it). The full form with the date
                    chips rides in the REAL overlay above — its internal
                    sheet is page-level and closes the user's way. */}
                {/* The stage's save shows the toast (a synchronous
                    remount of its own sheet races the ds-states :active
                    probe — the REAL save-close behavior rides in the
                    overlay specimen above). */}
                <ActionBar label={t('a.save')} onPress={() => setToastText(t('toast.movementSaved'))} leading />
              </Sheet>
            </div>
          </div>
        </section>

        {/* ---- ActionBar (BRIEF 9.2 + 23.16 + 27.3/27.4): fixed bottom bar ---- */}
        <section className="lab-section" id="action-bar">
          <h2 className="lab-title">{t('lab.h.actionBar')}<span className="lab-tech">{t('title.actionBar')}</span></h2>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.withSecondary')}</span>
            {/* Lab-only presentation (same documented pattern as
                .lab-sheet-stage for the S7 sheets): the FIXED bar would
                swallow every gate press below it on the long lab page, so
                each specimen renders INLINE inside its own mini-frame —
                the component's real fixed+safe-area behavior rides in
                apps. The inline form is position: static via the stage. */}
            <div className="lab-bar-stage" data-ds-check="action-bar">
              <ActionBar
                label={t('button.saveMovement')}
                caption={t('button.recordPayment')}
                onPress={() => setToastText(t('toast.movementSaved'))}
                onRetry={() => setToastText(t('toast.movementSaved'))}
                leading
              />
            </div>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.primaryOnly')}</span>
            <div className="lab-bar-stage">
              <ActionBar label={t('button.saveMovement')} onPress={() => setToastText(t('toast.movementSaved'))} leading />
            </div>
          </div>
          {/* جولة التصليح، عيب 40 (DIAGNOSIS-PHONE، مواصفة التوصيل 3.3 —
              O-05 §الترتيب العام 5): سطر السعر في بداية الشريط — «السعر
              المتوقع» وتحته Money compact «4 د»، يتحدث مع كل تغيير في
              المحافظات أو نوع الطلب (هنا: قيمة حية تتبدل بلمسة الزر —
              دليل أن الخانة معلومات لا زر: ليست في ترتيب التركيز ولا
              تستجيب للمس). */}
          <div className="lab-row lab-row--full" data-ds-check="action-bar-price">
            <span className="lab-label">{t('state.priceLine')}</span>
            <div className="lab-bar-stage">
              <ActionBar
                label={t('next.needsReview')}
                onPress={() => setPriceHint((p) => (p === 4 ? 3.5 : 4))}
                leading
                leadingContent={
                  <>
                    <span className="mds-type-caption">{t('booking.expectedPrice')}</span>
                    <Money value={priceHint} />
                  </>
                }
              />
            </div>
          </div>
          <div className="lab-row lab-row--full" data-ds-check="action-bar-caption-info">
            <span className="lab-label">{t('state.captionInfo')}</span>
            {/* عيب 40 (الوجه الثاني): caption بلا onRetry معلومات لا فعل —
                «يحدد السائق السعر» (O-05: بديل «السعر المتوقع») نص ساكن
                بطلية الزر البصرية، ليس زرًا قابلًا للتركيز بلا فعل. */}
            <div className="lab-bar-stage">
              <ActionBar
                label={t('next.needsReview')}
                onPress={() => setToastText(t('toast.movementSaved'))}
                caption={t('booking.driverSetsPrice')}
                leading
              />
            </div>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.scrolledToEnd')}</span>
            <div className="lab-bar-stage">
              <ActionBar label={t('button.saveMovement')} onPress={() => setToastText(t('toast.movementSaved'))} leading={false} />
            </div>
          </div>
          {/* أدواتي §1.2 البند 1: emphasis="secondary" — زر الشريط الواحد
              بوزن الزر الثانوي (تعبئة brand-selected-bg وحبر brand-anchor)
              لأن النتيجة الحية في الخانة الأمامية هي بطل الشريط، لا
              «احفظ الحساب». لمس حي: الزر يفتح Toast والخانة معلومات. */}
          <div className="lab-row lab-row--full" data-ds-check="action-bar-secondary">
            <span className="lab-label">ثانوي — النتيجة الحية هي البطل (أدواتي)</span>
            <div className="lab-bar-stage">
              <ActionBar
                label="احفظ الحساب"
                emphasis="secondary"
                onPress={() => setToastText(t('toast.movementSaved'))}
                leading
                leadingContent={
                  <>
                    <span className="mds-type-caption">الربح المتوقع</span>
                    <Money value={2.5} />
                  </>
                }
              />
            </div>
          </div>
          {/* MICRO-ADMIN (A، معتمد 31/12/2026): شريط القرار — `choices`
              قرارات أخرى بجانب الأساسي (على الهاتف صف تحت الأساسي بعرضه
              كله)، و`placement="pane"` يثبّته أسفل الجزء الذي يتمرر، و`guardKey`
              يهمل كل ضغطة motion.decision-guard-ms بعد تغيّر العنصر. عدّاد
              القبول يظهر أن كل زر يطلق فعلَه وحده. */}
          <AdminDecisionBarRow />
        </section>












        {/* ---- Skeleton (BRIEF 23.10): the real-content shapes on a surface ---- */}
        <section className="lab-section" id="skeleton">
          <h2 className="lab-title">{t('lab.h.skeleton')}<span className="lab-tech">{t('title.skeleton')}</span></h2>
          <div className="lab-row lab-row--full" data-ds-check="skeleton">
            <span className="lab-label">{t('state.loading')}</span>
            <Surface aria-busy="true">
              <div className="lab-skeleton-pair">
                <Skeleton variant="body" />
                <Skeleton variant="caption" />
              </div>
              <Skeleton variant="hero" />
              <Skeleton variant="mark" />
            </Surface>
          </div>
        </section>

        {/* ---- EmptyState (BRIEF 23.7 + 1.7 t9): no ghost rows, start-aligned ---- */}
        <section className="lab-section" id="empty-state">
          <h2 className="lab-title">{t('lab.h.emptyState')}<span className="lab-tech">{t('title.emptyState')}</span></h2>
          {/* K6 (القرار 48) في كل عينات القسم: علامة دائرة 48 tint
              بأيقونة الكائن — الحركات فراغها fund-wallet (جدول K6 صف 2)،
              والسطر بلا أيقونة (W5) ليس شكل EmptyState الكاملة فلا عينة
              له هنا. */}
          <div className="lab-row lab-row--full" data-ds-check="empty-state">
            <span className="lab-label">{t('state.default')}</span>
            <div className="lab-empty-stage">
              <EmptyState label={t('empty.movements')} icon={<FundWalletIcon size={24} />} />
            </div>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('empty.oneButtonMax')}</span>
            <div className="lab-empty-stage">
              <EmptyState label={t('empty.movements')} icon={<FundWalletIcon size={24} />} trailing={<Button variant="secondary" mode="canvas" data-ds-exempt="" onClick={() => setSheetOpen(true)}>{t('button.recordMovement')}</Button>} />
            </div>
          </div>
          {/* البند 331 (D04 من micro-final/4-dashboard): بطاقة الفراغ الموسّطة —
              الأيقونة عارية رمادية بلا دائرة، والجملة والزر في وسط البطاقة. */}
          <div className="lab-row lab-row--full" data-ds-check="empty-state-center">
            <span className="lab-label">بطاقة الفراغ في وسط البطاقة — شكل لوحة المؤشرات للمشروع الجديد</span>
            <div className="lab-empty-stage">
              <EmptyState
                align="center"
                label="سجّل أول عملية بيع، وستظهر مؤشراتك هنا"
                icon={<ChartIcon />}
                trailing={<Button data-ds-exempt="" onClick={() => setSheetOpen(true)}>سجّل بيعاً</Button>}
              />
            </div>
          </div>
          {/* MICRO-R8 (الدفعة 1، القسم 4): الشاشة الفارغة كلها — رسم
              بارتفاع size.empty-art وعنوان فوق الجملة، والزر بعرض
              البطاقة. */}
          <div className="lab-row lab-row--full">
            <span className="lab-label">MICRO-R8: مع رسم وعنوان — الزر بعرض البطاقة</span>
            <div className="lab-empty-stage">
              <EmptyState
                heading="كل طلب يظهر في يومه"
                label="سجّل أول طلب، ويذكّرك مايكرو بموعده."
                art={<StartArt scene="orders" label="تقويم وطلب" />}
                trailing={<Button variant="secondary" mode="canvas" data-ds-exempt="" onClick={() => setSheetOpen(true)}>سجّل أول طلب</Button>}
              />
            </div>
          </div>
        </section>

        {/* ---- InlineBanner (BRIEF 517 + 658 + 23.23): the three semantics ---- */}
        <section className="lab-section" id="inline-banner">
          <h2 className="lab-title">{t('lab.h.inlineBanner')}<span className="lab-tech">{t('title.inlineBanner')}</span></h2>
          <div className="lab-row lab-row--full" data-ds-check="inline-banner">
            <span className="lab-label">{t('badge.problem')}</span>
            <div className="lab-inline-banner-stage">
              <InlineBanner tone="offline" label={t('banner.offline')} />
            </div>
          </div>
          {/* إصلاح 86 (02/01/2027): نغمة الانتظار الصفراء بشريطها
              الكامل — كما في المحاكي (CommonScreens: «الإشعارات مغلقة.
              قد تفوتك طلبات.» — ساعة Regular يمين النص على الزوج الأصفر
              rgb(138,82,0) على rgb(255,243,214)). كانت غائبة من العينات
              إلا في بطاقات مانج المدمجة. */}
          <div className="lab-row lab-row--full" data-ds-check="inline-banner-waiting">
            <span className="lab-label">{t('badge.waiting')}</span>
            <div className="lab-inline-banner-stage">
              <InlineBanner tone="waiting" label={t('banner.notificationsClosed')} />
            </div>
          </div>
          {/* 276/3: size="sm" — الشريط المدمج في تدفق الصفحة (نموذج J13/J14/J15
              في رحلة الدخول): هامش 8/12 واستدارة radius-md وحشوة 10/12
              وأيقونة 22. */}
          <div className="lab-row lab-row--full" data-ds-check="inline-banner-sm">
            <span className="lab-label">{ar['lab.inlineBanner.sm'].text}</span>
            <div className="lab-inline-banner-stage">
              <InlineBanner size="sm" tone="done" label={t('banner.backOnline')} />
            </div>
          </div>
<div className="lab-row lab-row--full">
            <span className="lab-label">{t('badge.neutral')}</span>
            <div className="lab-inline-banner-stage">
              <InlineBanner tone="locked" label={t('banner.permission')} />
            </div>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('button.reviewAndSave')}</span>
            <div className="lab-inline-banner-stage">
              <InlineBanner tone="info" label={t('banner.backOnline')} trailing={<Button variant="secondary" size="sm" onClick={() => setToastText(t('toast.movementSaved'))}>{t('button.reviewAndSave')}</Button>} />
            </div>
          </div>
          {/* MA3.6 (MANAGE §3.6): the manage alert cards — inline
              placement, the app's own three in their order, with manage
              words and data. The actions REALLY work (the toast is the
              lab's own acknowledgment of the press). */}
          <div className="lab-row lab-row--full" data-ds-check="manage-alert-cards">
            <span className="lab-label">{t('lab.alertCards')}</span>
            <div className="lab-inline-banner-stage">
              {/* العودة بعد الانقطاع — info، و«ابدأ» */}
              <InlineBanner
                tone="info"
                placement="inline"
                label={t('r.absence_intro', { days: 3 })}
                actions={[{ label: t('a.start'), onPress: () => setToastText(t('a.start')) }]}
              />
            </div>
            <div className="lab-inline-banner-stage">
              {/* O-16 (مرجع التوصيل 3.3 §7.3، DIAGNOSIS #55): إيقاف حجز
                  التوصيل — نغمة المشكلة برسمها، لا ساعة الانتظار */}
              <InlineBanner
                tone="problem"
                placement="inline"
                label="حجز التوصيل موقوف لهذا المشروع حتى إشعار آخر. اطلباتك المسجلة تبقى على حالها."
              />
            </div>
            <div className="lab-inline-banner-stage">
              {/* الرصيد السالب — waiting، و«ابدأ المطابقة» */}
              <InlineBanner
                tone="waiting"
                placement="inline"
                label={t('w.negative_box')}
                actions={[{ label: t('a.start_recon'), onPress: () => setToastText(t('a.start_recon')) }]}
              />
            </div>
            <div className="lab-inline-banner-stage">
              {/* تذكير المطابقة — neutral، والمبالغ داخله Money compact،
                  وزرّاه «ابدأ المطابقة» ثم «لاحقاً» */}
              <InlineBanner
                tone="neutral"
                placement="inline"
                label={
                  <>
                    {t('r.prompt_prefix')} <Money value="1,250" /> ({t('f.cash')} <Money value="1,000" /> · {t('f.account')} <Money value="250" />). {t('r.prompt_suffix')}
                  </>
                }
                actions={[
                  { label: t('a.start_recon'), onPress: () => setToastText(t('a.start_recon')) },
                  { label: t('a.later'), onPress: () => setToastText(t('a.later')) },
                ]}
              />
            </div>
          </div>
        </section>

        {/* ---- Toast (BRIEF 23.12 + 23.17): fixed above the bars ---- */}
        <section className="lab-section" id="toast">
          <h2 className="lab-title">{t('lab.h.toast')}<span className="lab-tech">{t('title.toast')}</span></h2>
          <div className="lab-row lab-row--full" data-ds-check="toast">
            <span className="lab-label">{t('state.default')}</span>
            <div className="lab-toast-stage">
              <Toast label={t('toast.movementSaved')} onDismiss={() => {}} />
            </div>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('button.undo')}</span>
            <div className="lab-toast-stage">
              <Toast key={toastUndoKey} label={t('toast.quoteAccepted')} trailing={<Button variant="text" size="sm" onClick={() => setToastUndoKey(k => k + 1)}>{t('button.undo')}</Button>} onDismiss={() => {}} />
            </div>
          </div>
          {/* إصلاح 13 (02/01/2027): الصيغة بفعلين — «عرض» و«تراجع»
              (أمر المالك 29/12/2026، والنموذج المحاكي SavedNotice):
              نص أزرار on-dark في مقعد الأفعال نفسه بفجوة space-4،
              والمدة 5 ثوان كصيغة التراجع. «عرض» بوجهة في التطبيق؛
              العيّنة تعيد تشغيل الإشعار بمفتاح. */}
          <div className="lab-row lab-row--full" data-ds-check="toast-two-actions">
            <span className="lab-label">بفعلين — «عرض» و«تراجع»</span>
            <div className="lab-toast-stage">
              <Toast
                key={toastUndoKey}
                label={t('toast.movementSaved')}
                trailing={
                  <>
                    <Button variant="text" size="sm" mode="on-dark" onClick={() => setToastUndoKey(k => k + 1)}>عرض</Button>
                    <Button variant="text" size="sm" mode="on-dark" onClick={() => setToastUndoKey(k => k + 1)}>{t('button.undo')}</Button>
                  </>
                }
                onDismiss={() => {}}
              />
            </div>
          </div>
          {/* البند 4 (جولة المكوّنات): نص طويل — يلتف على سطرين عند خط
              200% بلا قصّ (رسالتان من القاموس نفسه). */}
          <div className="lab-row lab-row--full" data-ds-check="toast-long">
            <span className="lab-label">نص طويل (يلتف عند خط 200%)</span>
            <div className="lab-toast-stage">
              <Toast label={`${t('toast.quoteAccepted')} ${t('toast.movementSaved')} ${t('toast.quoteAccepted')}`} onDismiss={() => {}} />
            </div>
          </div>
          {/* §6 (دفعة 0.21.0) انتقل إلى مكوّنه الخاص NotificationBanner
              (قسمه أدناه) — خيار top حُذف من Toast معه. */}
        </section>

        {/* ---- SaveState (BRIEF 9.4 + 656 + 23.17): the four save states ---- */}
        <section className="lab-section" id="save-state">
          <h2 className="lab-title">{t('lab.h.saveState')}<span className="lab-tech">{t('title.saveState')}</span></h2>
          <div className="lab-row" data-ds-check="save-state">
            <span className="lab-label">{t('state.draft')}</span>
            <SaveState saveState="draft" />
          </div>
          <div className="lab-row">
            <span className="lab-label">{t('state.sending')}</span>
            <SaveState saveState="sending" />
          </div>
          <div className="lab-row">
            <span className="lab-label">{t('badge.done')}</span>
            <SaveState saveState="saved" />
          </div>
          <div className="lab-row">
            <span className="lab-label">{t('badge.problem')}</span>
            <SaveState saveState="failed" />
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('lab.saveCycle')}</span>
            {/* MA3.4 (§3.4 ح24/ح25): the save lifecycle on the primary
                button — sending (spinner after 300, label's box kept),
                saved (✓ check-draw + «حُفظ» politely + onSaveShown after
                the 200 hold), failed (label back at once). The cycle key
                walks the four states; a real save closes the sheet here. */}
            <Button
              saveState={saveCycle}
              onSaveShown={() => setSaveCycle('idle')}
              onPress={() => {
                setSaveCycle('sending');
                window.setTimeout(() => setSaveCycle('saved'), 450);
              }}
            >
              {t('button.saveMovement')}
            </Button>
            <Button variant="text" size="sm" onPress={() => setSaveCycle('failed')}>{t('state.error')}</Button>
          </div>
        </section>

        {/* ---- PageHeader (BRIEF 9.1): the page title, main + sub + collapsed ---- */}
        <section className="lab-section" id="page-header">
          <h2 className="lab-title">{t('lab.h.pageHeader')}<span className="lab-tech">{t('title.pageHeader')}</span></h2>
          <div className="lab-row lab-row--full">
            <span className="lab-label">الشاشات الفرعية — سهم وعنوان (ج5)</span>
            <div className="lab-bar-stage" data-ds-check="page-header">
              {/* البند 21 (تدقيق 2/1/2027): رأس الصفحة المعتمد سهم وعنوان
                  فقط — لا زر «عملية جديدة» في الرأس؛ الإنشاء عبر ورقة
                  العمليات السريعة (4.2). ج5 (الملحق 1.6): الرجوع IconButton
                  بأيقونة back بذيل السهم، لا رابط نصي. */}
              <PageHeader label={t('title.movements')} leading={<IconButton label={t('button.back')} onPress={() => setToastText(t('button.back'))}><ArrowNextIcon /> {/* D9: سهم الرجوع بذيل */}</IconButton>} />
            </div>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">قديم — زر «عملية جديدة» في الرأس (خيار د1/هـ2 أُلغي بتدقيق 2/1: الإنشاء عبر ورقة العمليات السريعة)</span>
            <div className="lab-bar-stage">
              {/* MA3.13 (MANAGE §3.13): the creation action in the title
                  line's end — the manage «عملية جديدة» button: secondary
                  sm on canvas (ت3: surface fill + hairline edge), the plus
                  icon 20 at the start, the a.new_operation label. It rides
                  every manage section except «مشروعي الآن» and المالية
                  (the app's screen rule); the press is live (a toast) —
                  the 4.2 «عملية جديدة» sheet lands with QuickActions
                  (the second agent's), a documented post-merge interim. */}
              <PageHeader label={t('nav.orders')} trailing={<Button variant="secondary" size="sm" mode="canvas" data-ds-exempt="" onClick={() => setToastText(t('a.new_operation'))}><PlusIcon />{t('a.new_operation')}</Button>} />
            </div>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.todayProject')}</span>
            {/* 1.7 ت1: «مشروع اليوم» carries the hide-amounts IconButton in
                the header's END slot (48, text-secondary) — the conflict
                23.22-vs-10.2(1) resolved: no HeroSurface on that screen, so
                the hide button moves to the header line. Live: it flips the
                global visibility context. */}
            <div className="lab-bar-stage">
              <PageHeader
                label={t('nav.todayLong')}
                trailing={<AmountVisibilityToggle data-ds-exempt="" onChange={(visible) => setHidden(!visible)} />}
              />
            </div>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.subScreens')}</span>
            <div className="lab-bar-stage">
              <PageHeader label={t('title.movements')} leading={<IconButton label={t('button.back')} onPress={() => setToastText(t('button.back'))}><ArrowNextIcon /> {/* D9: سهم الرجوع بذيل */}</IconButton>} />
            </div>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.scrolled')}</span>
            <div className="lab-bar-stage">
              <PageHeader label={t('title.movements')} leading={<IconButton label={t('button.back')} onPress={() => setToastText(t('button.back'))}><ArrowNextIcon /> {/* D9: سهم الرجوع بذيل */}</IconButton>} caption />
            </div>
          </div>
        </section>

        {/* ---- TabBar (BRIEF 9.1 + 23.16): the bottom tabs ---- */}
        <section className="lab-section" id="tab-bar">
          <h2 className="lab-title">{t('lab.h.tabBar')}<span className="lab-tech">{t('title.tabBar')}</span></h2>
          {/* جولة التصليح، البند 7د (ج2/#14 — قرار المالك 2026-12-09): the
              label WRAPS to a second line instead of clipping with «…», and
              the bar GROWS with it (64 is the floor, not a fixed height).
              Flip the 200% key above: the five-tabs row below shows the wrap
              live on both engines — the names stay whole and the bar rides
              the second line; 100% keeps the standing 23.20 one-line story
              («مشروع اليوم» fits at 5 items on 360, the wide row below). */}
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.fiveTabs')}</span>
            <div className="lab-bar-stage" data-ds-check="tab-bar">
              <TabBar value={tab} onChange={setTab}>
                <TabBarTab label={t('nav.todayLong')} icon={NavTodayIcon} onPress={() => setTab(0)} />
                <TabBarTab label={t('nav.finance')} icon={NavFinanceIcon} onPress={() => setTab(1)} />
                <TabBarTab label={t('nav.orders')} icon={NavOrdersIcon} onPress={() => setTab(2)} />
                <TabBarTab label={t('nav.delivery')} icon={NavDeliveryIcon} onPress={() => setTab(3)} />
                <TabBarTab label={t('nav.market')} icon={NavMarketIcon} onPress={() => setTab(4)} />
              </TabBar>
            </div>
          </div>
          {/* البند 7د: the WIDE specimen — the bar at the viewport's own
              width (the 320-capped stage above can't show the 360 one-line
              contract). On the 360 viewport «مشروع اليوم» rides ONE line at
              100% (23.20 stands); at 200% the same row wraps and grows. */}
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.fiveTabsWide')}</span>
            <div className="lab-bar-stage lab-bar-stage--wide" data-ds-check="tab-bar-wide">
              <TabBar value={tab} onChange={setTab}>
                <TabBarTab label={t('nav.todayLong')} icon={NavTodayIcon} onPress={() => setTab(0)} />
                <TabBarTab label={t('nav.finance')} icon={NavFinanceIcon} onPress={() => setTab(1)} />
                <TabBarTab label={t('nav.orders')} icon={NavOrdersIcon} onPress={() => setTab(2)} />
                <TabBarTab label={t('nav.delivery')} icon={NavDeliveryIcon} onPress={() => setTab(3)} />
                <TabBarTab label={t('nav.market')} icon={NavMarketIcon} onPress={() => setTab(4)} />
              </TabBar>
            </div>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.default')}</span>
            <div className="lab-bar-stage">
              <TabBar value={tabDemo} onChange={setTabDemo}>
                <TabBarTab label={t('nav.today')} icon={NavTodayIcon} onPress={() => setTabDemo(0)} />
                <TabBarTab label={t('nav.finance')} icon={NavFinanceIcon} onPress={() => setTabDemo(1)} />
              </TabBar>
            </div>
          </div>
        </section>

        {/* ---- ContextBar (BRIEF 9.1 + 23.16): the top bar composing the three ---- */}
        <section className="lab-section" id="context-bar">
          <h2 className="lab-title">{t('lab.h.contextBar')}<span className="lab-tech">{t('title.contextBar')}</span></h2>
          {/* ج4 (MAIN-SCREENS-1.1 §1.2): the MAIN screens' bar — variant="main":
              the menu button (K4/A13: the panel's entry after the account
              box deletion) starts the row, the touch boxes sit FLUSH, the
              bell rides its ج2 secondary tile with the unread dot on the
              tile's top-START corner (§1.2.2), and NO PageHeader rides the
              main screens (§1.2). The dot's own toggle proves the unread
              axis both ways. */}
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.mainScreens')}</span>
            <div className="lab-bar-stage">
              <ContextBar
                variant="main"
                label={t('lab.h.contextBar')}
                caption={barCaption}
                data-ds-check="context-bar-main"
                leading={
                  <IconButton
                    variant="secondary"
                    label="القائمة"
                    aria-haspopup="dialog"
                    aria-expanded={accountOpen}
                    onPress={() => setAccountOpen(true)}
                    data-ds-check="side-panel-entry"
                  >
                    <MenuIcon />
                    {bellUnread ? <span className="lab-bell-dot" aria-hidden="true" /> : null}
                  </IconButton>
                }
                trailing={
                  <>
                    <IconButton
                      variant="secondary"
                      label={bellUnread ? t('sr.notificationsCount', { counted: pluralAr(notifUnread || 1, pluralNouns.unread) }) : t('sr.notifications')}
                      onPress={() => { setNotifState('idle'); setNotifOpen(true); }}
                    >
                      <NotificationsIcon />
                      {bellUnread ? <span className="lab-bell-dot" aria-hidden="true" data-ds-check="context-bar-bell-dot" /> : null}
                    </IconButton>
                    <AskButton onPress={() => setAskOpen(true)} />
                  </>
                }
              />
              <div className="lab-account-tools">
                <Button variant="text" onClick={() => setBellUnread((v) => !v)}>{t('state.unread')}</Button>
                <Button variant="text" onClick={() => setBarCaption((v) => !v)}>{t('state.scrolled')}</Button>
              </div>
            </div>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.subScreens')}</span>
            <div className="lab-bar-stage">
              <ContextBar
                label={t('title.contextBar')}
                leading={
                  <IconButton label={t('sr.back')} onPress={() => setToastText(t('button.back'))}>
                    <ArrowNextIcon /> {/* D9: سهم الرجوع بذيل */}
                  </IconButton>
                }
                trailing={
                  <>
                    <NotificationsBell count={notifUnread} label={t('sr.notifications')} onPress={() => { setNotifState('idle'); setNotifOpen(true); }} />
                    <AskButton selected onPress={() => setAskOpen(true)} />
                  </>
                }
                caption
              />
            </div>
          </div>
          {/* K1 (DESIGN-STANDARD-4.0, A4): the title+search box and the
              sub bar's «⋯» — live: typing drives the states, submitting
              pins the applied row and grows the recents, the recents and
              the panel all work. */}
          <ContextBarSearchGarden onMenu={() => setAccountOpen(true)} onAsk={() => setAskOpen(true)} />
        </section>

        {/* ---- ProjectSwitcher (BRIEF 9.1 + 23.20): the project trigger ---- */}
        <section className="lab-section" id="project-switcher">
          <h2 className="lab-title">{t('lab.h.projectSwitcher')}<span className="lab-tech">{t('title.projectSwitcher')}</span></h2>
          {/* البند 86 (تدقيق 2/1/2027): الشكل المعتمد أولاً — K12: مشروع
              واحد ودور واحد: لا سهم ولا تبديل (MICRO-PANEL-2.0 §2). */}
          <div className="lab-row lab-row--full">
            <span className="lab-label">المعتمد (K12): مشروع واحد ودور واحد — بلا سهم ولا تبديل</span>
            <ProjectSwitcher label={projects[0]} caption={t('role.owner')} locked onPress={() => {}} data-ds-check="project-switcher-k12" />
          </div>
          {/* K4 (المعيار 4.0، A4): شكل رأس اللوحة — الاسم بtitle-card
              والسهم يدور 180° حين تفتح قائمة المشاريع تحته في مكانها.
              المفتاح يفتح ويغلق القائمة الحية تحت الرأس (P1 بلا عنوان
              والاختيار يغلق اللوحة — سلوك المضيف). */}
          <div className="lab-row lab-row--full">
            <span className="lab-label">رأس اللوحة (K4)</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <ProjectSwitcher
                label={projects[0]}
                caption={t('role.owner')}
                appearance="panel"
                target="panel"
                expanded={panelListOpen}
                onPress={() => setPanelListOpen((v) => !v)}
              />
              {panelListOpen ? (
                <div className="lab-panel-list" data-ds-check="project-switcher-panel-list">
                  {projects.map((prj, i) => (
                    <button
                      key={prj}
                      type="button"
                      className={i === 0 ? 'lab-panel-list__current' : ''}
                      aria-current={i === 0 ? 'true' : undefined}
                      onClick={() => setPanelListOpen(false)}
                      style={{ textAlign: 'start', padding: '10px 12px', border: '1px solid var(--mds-color-surface-edge)', borderRadius: 8, background: i === 0 ? 'var(--mds-color-surface-pressed)' : 'var(--mds-color-surface)' }}
                    >
                      {prj}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
          {/* البند 4 (جولة المكوّنات): مقفول (بلا سهم ولا فتح)، مفتوح
              القائمة (السهم 180°)، واسم وطويل الشرح — الحالات التي تملكها
              خصائص المكوّن. */}
          <div className="lab-row lab-row--full">
            <span className="lab-label">مقفول (locked)</span>
            <ProjectSwitcher label={projects[0]} caption={t('role.owner')} locked onPress={() => {}} data-ds-check="project-switcher-locked" />
          </div>
          {/* البند 5 (جولة المكوّنات): رأس بطاقة الحساب K01/K03 — الصورة
              الكبيرة من المضيف (leading={false}) والمبدّل بلا علامة؛
              والمقفول داخل اللوحة (appearance="panel" locked) بلا سهم. */}
          <div className="lab-row lab-row--full">
            <span className="lab-label">رأس البطاقة K01: صورة المضيف + المبدّل بلا علامة (leading=false)</span>
            <div className="lab-account-head-row" data-ds-check="project-switcher-no-mark" style={{ display: 'flex', alignItems: 'center', gap: 16, padding: 16 }}>
              <EntityMark size="lg" src={ENTITY_PHOTO_LG} value={parties[0]} />
              <ProjectSwitcher appearance="panel" leading={false} style={{ flex: 1, minWidth: 0, textAlign: 'start' }} label={projects[0]} caption={t('role.owner')} onPress={() => setProjectOpen(true)} />
            </div>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">مقفول داخل اللوحة (appearance=panel، locked): بلا سهم</span>
            <ProjectSwitcher appearance="panel" locked label={projects[0]} caption={t('role.owner')} onPress={() => {}} data-ds-check="project-switcher-panel-locked" />
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">مفتوح القائمة (expanded)</span>
            <ProjectSwitcher label={projects[0]} caption={t('role.owner')} expanded onPress={() => {}} data-ds-check="project-switcher-expanded" />
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">اسم طويل وشرح طويل (خط 200% يلفّ)</span>
            <ProjectSwitcher
              label={`${projects[0]} — ${projects[1] ?? projects[0]}`}
              caption={`${t('role.owner')} ${t('role.driver')} ${t('role.supplier')}`}
              onPress={() => {}}
              data-ds-check="project-switcher-long"
            />
          </div>
          <div className="lab-row">
            <span className="lab-label">{t('state.default')}</span>
            <ProjectSwitcher
              label={projects[0]}
              caption={t('role.owner')}
              onPress={() => setProjectOpen(true)}
              data-ds-check="project-switcher"
            />
          </div>
          <div className="lab-row">
            <span className="lab-label">{t('state.singleRole')}</span>
            <ProjectSwitcher
              label={projects[1]}
              caption={t('role.owner')}
              locked
              onPress={() => setProjectOpen(true)}
            />
          </div>
        </section>

        {/* ---- SidePanel (ACCOUNT-PANEL-1.0 §ج + ب1–ب8, unit أ16): the
             account side panel — the live demo, every entry state, the
             role variants as static specimens, and the scrim-strip
             geometry the width formula guarantees. ---- */}
        <section className="lab-section" id="side-panel">
          <h2 className="lab-title">{t('lab.h.sidePanel')}<span className="lab-tech">{t('title.sidePanel')}</span></h2>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.default')}</span>
            {/* The live account screen: a real ContextBar carrying the
                entry (subject/target per state) over a small main screen
                the panel inerts while open. The five close ways: the
                scrim, the header's close button, the drag, Escape, and
                Android back (the history pattern documented in the
                README, live below). */}
            <div className={accountShortFrame ? 'lab-account-screen lab-account-screen--short' : 'lab-account-screen'}>
              {/* ج7 (§5.3): the driver density wraps the WHOLE screen (the
                  bar, the content, and the panel) — the panel's motions
                  ride ×0.75 under it, both ways by the toggle.
                  MICRO-R7 13 (أمر الجولة): المفتاح يقيد الإطار على 360×640
                  (الشاشة القصيرة) فتُرى القائمة كاملة طولها الصغير. */}
              {accountDriverDensity ? (
                <DensityProvider density="large">
                  {accountScreen}
                </DensityProvider>
              ) : accountScreen}
            </div>
          </div>
          {/* The static specimen (the same stage discipline as the
              sheets): the full panel re-hosted inline at the phone
              width — the scrim strip beside it carries the width
              formula's own proof (size.side-panel-gap), the panel itself
              capped at size.side-panel-max-width inside a
              max+gap-wide stage (the probe measures both on the real
              overlay at 360 and 430). */}
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.default')}</span>
            <div className="lab-sheet-stage lab-side-panel-stage" data-ds-check="side-panel-specimen">
              <div className="lab-side-panel-strip" aria-hidden="true" data-ds-check="side-panel-gap" />
              {/* MICRO-R7 13 §2: the specimen rides the component's own
                  fixed head («حسابي») like the live panel — بلا نسختين. */}
              <SidePanel open presentation title="حسابي" onDismiss={() => undefined}>
                {/* MICRO-PANEL-2.0 (معتمد كما هو؛ جولة الإصلاح 31/12/2026،
                    ROUND-FIX القسم 7 البند 3): محتوى اللسان تركيب من
                    ObjectRow وSurface بلا مكوّن جديد — بطاقة المشروع
                    (صورة 64 واسم بسطرين واسمك ودورك)، ثم صفّاها، ثم
                    مجموعات بيضاء باستدارة xl على أرضية رمادية، ودائرة
                    ملوّنة لكل فئة (project/account/app)، والسطر الشارح
                    تحت كل فئة، والكثافة المدمجة (64 بسطرين و56 بسطر). */}
                <div className="lab-panel-groups">
                  <Surface radius="xl" className="lab-panel-card">
                    <div className="lab-panel-project">
                      <span className="lab-account-mark lab-account-mark--static">
                        <EntityMark size="lg" src={ENTITY_PHOTO_LG} value={projects[0]} />
                        <span className="lab-account-camera" aria-hidden="true">
                          <CameraIcon size={14} />
                        </span>
                      </span>
                      <span className="lab-panel-project-text">
                        <span className="mds-type-title-card lab-panel-project-name">{projects[0]}</span>
                        <span className="mds-type-caption">{parties[0]}، {t('role.owner')}</span>
                      </span>
                      <ChevronDownIcon className="lab-panel-project-chevron" />
                    </div>
                    <ObjectRow
                      label={t('account.settingsProject')}
                      density="tight"
                      leadingTone="project"
                      leading={<ProjectsBadgeIcon weight="fill" size={20} />}
                    />
                    <ObjectRow
                      label={t('panel.tools')}
                      density="tight"
                      leadingTone="project"
                      leading={<ProjectsBadgeIcon weight="fill" size={20} />}
                    />
                  </Surface>
                  <Surface radius="xl" className="lab-panel-card">
                    <ObjectRow label={t('panel.myInfo')} caption={t('panel.myInfoLine')} density="tight" leadingTone="account" leading={<ProfileIcon weight="fill" size={20} />} />
                    <ObjectRow label={t('panel.myProjectsRoles')} caption={t('panel.myProjectsRolesLine')} density="tight" leadingTone="account" leading={<UserPlusIcon size={20} />} />
                    <ObjectRow label={t('panel.signInSecurity')} caption={t('panel.signInSecurityLine')} density="tight" leadingTone="account" leading={<SafetyShieldIcon size={20} />} />
                  </Surface>
                  <Surface radius="xl" className="lab-panel-card">
                    <ObjectRow
                      label={t('button.hideAmounts')}
                      caption={hidden ? t('panel.amountsHiddenNow') : t('panel.amountsShownNow')}
                      density="tight"
                      layout="share"
                      leadingTone="app"
                      leading={<AmountsHiddenIcon size={20} />}
                      trailing={<Switch switchLabel={t('button.hideAmounts')} selected={hidden} onChange={setHidden} />}
                    />
                    <ObjectRow label={t('account.notifications')} caption={t('panel.notificationsLine')} density="tight" leadingTone="app" leading={<NotifyFillIcon size={20} />} trailing={<span className="mds-type-caption">{t('panel.notificationsWorks')}</span>} />
                    <ObjectRow label={t('panel.install')} caption={t('panel.installLine')} density="tight" leadingTone="app" leading={<DeviceIcon size={20} />} />
                    <ObjectRow label={t('account.help')} caption={t('panel.helpLine')} density="tight" leadingTone="app" leading={<HelpFillIcon size={20} />} />
                    <ObjectRow label={t('panel.about')} caption={t('panel.aboutLine')} density="tight" leadingTone="app" leading={<InfoIcon size={20} />} />
                  </Surface>
                  <Surface radius="xl" className="lab-panel-card">
                    {/* MICRO-PANEL-2.0 §5 وK01: صفّا الأسفل بأيقونة Regular
                        عارية 24 بلا دائرة، و«سجّل الخروج» بلون problem
                        (عنوانه وأيقونته). كانا بدائرة account في العيّنة. */}
                    <ObjectRow label={t('panel.switchAccount')} density="tight" leading={<UserSwitchIcon size={24} />} />
                    <ObjectRow label={t('account.signOut')} density="tight" danger leading={<SignOutIcon size={24} />} />
                  </Surface>
                  <p className="mds-type-caption lab-account-version">{t('account.versionLine', { version: '0.6.0' })}</p>
                </div>
              </SidePanel>
            </div>
          </div>
        </section>

        {/* ---- NotificationsButton (BRIEF 9.1 + 23.24(2) + micro-r4/1 §2): the bell ---- */}
        {/* ---- صفحات الحساب والإعدادات K04 إلى K10 (MICRO-PANEL-2.0):
             من ObjectRow وSurface — ملف panel-pages.tsx ---- */}
        <PanelPagesSection />

        {/* ---- AdminFrame (MICRO-ADMIN A, owner-approved 31/12/2026): the console's frame ---- */}
        <section className="lab-section" id="admin-frame">
          <h2 className="lab-title">{t('lab.h.adminFrame')}<span className="lab-tech">{t('title.adminFrame')}</span></h2>
          <p className="lab-note">{t('lab.adminFrameHint')}</p>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.default')}</span>
            {/* The approved frame verbatim (micro-admin/A/components): below
                1024 the phone bar — the menu button with the count, the page's
                name, the search button — and the menu opens the same
                navigation inside SidePanel. Open this page at 1024 or wider
                to see the fixed navigation and the top bar with the search. */}
            {/* إصلاح 10 (02/01/2027): حقل البحث المعتمد من A — SearchField
                بكلمتي النموذج «ابحث في اللوحة» و«ابحث: اسم، هاتف، رقم حجز
                أو إعلان» — بلا input خام، ومثال الصفحة من مراجعة الإعلانات
                (ReviewQueueItem بكلمات «إعلان») بلا حجوزات توصيل. */}
            <div className="lab-admin-stage">
              <AdminFrame
                data-ds-check="admin-frame"
                label="إدارة مايكرو"
                brand={<span className="lab-admin-brand">م</span>}
                groups={[
                  [
                    { value: 'home', label: 'نظرة عامة', icon: <InsightsIcon /> },
                    { value: 'queue', label: 'بانتظارك', icon: <NavTodayIcon />, count: '100+' },
                    { value: 'people', label: 'الناس', icon: <SettingsAccountIcon /> },
                    { value: 'projects', label: 'المشاريع', icon: <SettingsProjectIcon /> },
                  ],
                  [
                    { value: 'market', label: 'السوق', icon: <NavMarketIcon /> },
                    { value: 'delivery', label: 'التوصيل', icon: <NavDeliveryIcon /> },
                    { value: 'money', label: 'فلوس التوصيل', icon: <NavFinanceIcon /> },
                    { value: 'faults', label: 'الأعطال', icon: <ToolsIcon />, dot: true },
                  ],
                  [
                    { value: 'log', label: 'السجل', icon: <NavOrdersIcon /> },
                    { value: 'settings', label: 'الإعدادات', icon: <SettingsAppIcon /> },
                  ],
                ]}
                value={adminPage}
                onChange={setAdminPage}
                title={adminPage === 'queue' ? 'بانتظارك' : adminPage === 'faults' ? 'الأعطال' : 'نظرة عامة'}
                search={<SearchField label="ابحث في اللوحة" placeholder="ابحث: اسم، هاتف، رقم حجز أو إعلان" />}
                onSearch={() => setToastText('ابحث في اللوحة')}
                searchLabel="ابحث في اللوحة"
                menuCount="100+"
                end={<span className="lab-admin-end">ق</span>}
              >
                <div className="lab-admin-page">
                  <ReviewQueueItem label="طحين أبيض 50 كغ" caption={'إعلان جديد\u00A0·\u00A0مخبز الأصيل للجملة'} age="3 ساعات" unread onPress={() => {}} />
                  <ReviewQueueItem label="قماش ساتان، لفّة 25 م" caption="تعديل إعلان · مؤسسة الخطيب للأقمشة" age="ساعة" unread onPress={() => {}} />
                  <ReviewQueueItem label="طقم صلاة مخملي" caption="إبلاغ عن إعلان · مخبز الأصيل للجملة" age="منذ 5 ساعات" onPress={() => {}} />
                </div>
              </AdminFrame>
            </div>
          </div>
        </section>

        {/* ---- SplitView (MICRO-ADMIN A): a list, and the open item beside it ---- */}
        <section className="lab-section" id="split-view">
          <h2 className="lab-title">{t('lab.h.splitView')}<span className="lab-tech">{t('title.splitView')}</span></h2>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.default')}</span>
            {/* Each side scrolls alone; below 1024 one side shows at a time
                by `open` (the app owns «رجوع»). */}
            {/* إصلاح 10: العرض المقسوم بمثال إدارة بلا حجوزات توصيل —
                صفوف مراجعة الإعلانات (كلمات «إعلان») كالإطار فوقه. */}
            <div className="lab-admin-stage">
              <SplitView
                data-ds-check="split-view"
                list={
                  <div className="lab-admin-page">
                    <ObjectRow label="طحين أبيض 50 كغ" caption="إعلان جديد · مخبز الأصيل للجملة" />
                    <ObjectRow label="قماش ساتان، لفّة 25 م" caption="تعديل إعلان · مؤسسة الخطيب للأقمشة" />
                  </div>
                }
                listLabel="بانتظارك"
                detailKey={splitOpen ? 'open' : 'closed'}
                detail={
                  <div className="lab-admin-page">
                    <p className="lab-name">طحين أبيض 50 كغ</p>
                    <p className="lab-note">إعلان جديد · مخبز الأصيل للجملة</p>
                  </div>
                }
                detailLabel="طحين أبيض 50 كغ"
                open={splitOpen}
              />
            </div>
            <Button variant="text" size="sm" data-ds-exempt="" onClick={() => setSplitOpen(!splitOpen)}>
              {splitOpen ? 'بانتظارك' : 'طحين أبيض 50 كغ'}
            </Button>
          </div>
        </section>

        {/* ---- RecordTable (MICRO-ADMIN/B، الإصلاح 80): سجل طويل قابل للترتيب ---- */}
        <section className="lab-section" id="record-table">
          <h2 className="lab-title">{t('lab.h.recordTable')}<span className="lab-tech">{t('title.recordTable')}</span></h2>
          <p className="lab-note">{t('lab.recordTableHint')}</p>
          <RecordTableGarden onSay={setToastText} />
        </section>

        <section className="lab-section" id="notifications-button">
          <h2 className="lab-title">{t('lab.h.notificationsButton')}<span className="lab-tech">{t('title.notificationsButton')}</span></h2>
          {/* R1/18 (جولة الإصلاح 31/12/2026): كان الصف «بلا نقطة» يحمل قيمة
              غير المقروء نفسها فيظهر عليه عدد. الآن صفر حقيقة، والعدد من
              1 إلى 9 ثم «9+» (D9). */}
          <div className="lab-row">
            <span className="lab-label">{t('state.noUnread')}</span>
            <NotificationsButton value={0} onPress={() => { setNotifState('idle'); setNotifOpen(true); }} data-ds-check="notifications-button" />
          </div>
          <div className="lab-row">
            <span className="lab-label">{t('state.unread')}</span>
            <NotificationsButton value={notifUnread || 3} onPress={() => { setNotifState('idle'); setNotifOpen(true); }} />
          </div>
          <div className="lab-row">
            <span className="lab-label">{t('state.unread')} · 9+</span>
            <NotificationsButton value={12} onPress={() => { setNotifState('idle'); setNotifOpen(true); }} />
          </div>
          {/* البند 23 (تدقيق 2/1/2027): جرس واحد — NotificationsBell هو
              المعتمد في كل الأشرطة، وهذا المدخل خرج من المعرض
              (LEFT_OUT)؛ العينة باقية في الكود بلا عرض. */}
        </section>

        {/* ---- AskButton (MAIN-SCREENS-1.1 §1.2 + ملحق الحركة 1.1 §2/§3): the Ask Micro bar tile ---- */}
        <section className="lab-section" id="ask-button">
          <h2 className="lab-title">{t('lab.h.askButton')}<span className="lab-tech">{t('title.askButton')}</span></h2>
          <div className="lab-row">
            <span className="lab-label">{t('state.default')}</span>
            <AskButton onPress={() => setAskOpen(true)} data-ds-check="ask-button" />
          </div>
          <div className="lab-row">
            <span className="lab-label">{t('state.unread')}</span>
            <AskButton selected onPress={() => setAskOpen(true)} />
          </div>
          {/* القرار 78(أ) (19/12/2026، بعد مراجعة 0.17.5 على هاتف المالك):
              الشعار وحده بلا مربع ولا خلفية ولا حد، يملأ مربع زر
              الإشعارات المجاور نفسه (size.bar-button 40 ±1px بالمحركين)
              ولمس الجذر 48 كما كان. حديقة القياس تركّب الشريط الرئيسي
              الحي كما تركبه الشاشات: جرس البلاطة (IconButton secondary
              ببلاطة 40) إلى جوار زر «اسأل»، والبحث في مربعه (K1.2) —
              المسبار يقيس الصندوقين وcomputed style للوجه ولمس الجذر
              وعرض مربع البحث، بخطي 100 و200% على المحركين. */}
          <div className="lab-row lab-row--full">
            <span className="lab-label">القرار 78أ — الشعار وحده يملأ مربع الجرس المجاور (شريط رئيسي حي)</span>
            <div className="lab-bar-stage" data-ds-check="ask-bare">
              <ContextBar
                variant="main"
                label="الطلبات"
                leading={<IconButton label="القائمة" onPress={() => {}}><MenuIcon /></IconButton>}
                search={{ onQueryChange: () => {}, onSubmit: () => {}, onCancel: () => {} }}
                trailing={
                  <>
                    <IconButton variant="secondary" label="الإشعارات" onPress={() => {}}><NotificationsIcon /></IconButton>
                    <AskButton onPress={() => setAskOpen(true)} />
                  </>
                }
              />
            </div>
          </div>
          {/* Decision 74(أ) (18/12): the tile rides the SYMBOL ALONE from
              day one — showLabel=false ALWAYS, the K1.5 tip alone
              identifies it — replacing «label until the first open»
              (MOTION-ADDENDUM 1.1 §2). The staged specimen below keeps the
              label's fold MOTION inspectable (a library capability with
              its own states); no host flow arms it anymore. */}
          <div className="lab-row">
            <span className="lab-label">{t('ask.stateLabeled')} — {t('ask.foldAfterOpen')}</span>
            <AskButton
              showLabel={askLabelShown}
              onPress={() => {
                setAskOpen(true);
                setAskLabelShown(false);
              }}
            />
            <Button
              variant="text"
              size="sm"
              onPress={() => setAskLabelShown((v) => !v)}
              data-ds-exempt=""
            >
              {askLabelShown ? t('ask.foldAfterOpen') : t('ask.showLabelAgain')}
            </Button>
          </div>
          {/* MICRO-R6 §3/§4 — the invite plays NOW (the app owns the
              when: the quiet wait is the host's), and the card under
              the bar is MicroLogoTip anchored at the mark's own ref —
              the same wiring the app rides (the flip re-arms a fresh
              round). */}
          <div className="lab-row">
            <span className="lab-label">{t('ask.stateInvite')}</span>
            <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 8, width: 'fit-content' }}>
              <AskButton
                invite={askInviteArmed}
                onInviteEnd={() => setAskInviteArmed(false)}
                markRef={askMarkRef}
                onPress={() => setAskOpen(true)}
              />
              {/* r6 §4: البطاقة تحت الزر — تُوضع في عنصر position:relative
                  بعرض الشاشة؛ تظهر عند 1000 من بدء الدعوة وتبقى 6000، وأي
                  ضغطة على الشاشة تخفيها والضغطة تصل إلى هدفها. */}
              <MicroLogoTip
                open={askInviteArmed}
                anchor={askMarkRef}
                title="اسأل مايكرو عن مشروعك"
                onDismiss={() => setAskTipReasons((list) => [...list, 'dismissed'])}
              >
                اضغط للكتابة، واضغط مطولاً للكلام.
              </MicroLogoTip>
              {/* الشريط الضعيف — الفراغ تحت الشريط الذي تجلس فيه البطاقة
                  (السهم وجسمها). */}
              <div aria-hidden="true" data-ds-exempt="" style={{ height: 40 }} />
              {/* the host's own memory of the card's leaves — the exact
                  contract MicroLogoTip's onDismiss gives it. */}
              <span className="lab-label" data-ds-exempt="">
                {askTipReasons.length ? askTipReasons.slice(-4).join(' · ') : '—'}
              </span>
            </div>
            <Button
              variant="text"
              size="sm"
              onClick={() => {
                setAskTipReasons([]);
                setAskInviteArmed((v) => !v);
              }}
              data-ds-exempt=""
            >
              {askInviteArmed ? t('ask.disarmInvite') : t('ask.armInvite')}
            </Button>
          </div>
        </section>

        {/* ---- MicroLogo (micro-r6، القرار 93): حركة الشعار — كل حركة
            وكل حالة مع at والتقليل وunread، والساكن كما في الملف ---- */}
        <MicroLogoSection />

        {/* ---- MicroLogoFirst (MICRO-R7، 4/01-logo-first): حركة الشعار
            في أول دخول بعد التثبيت — كل حالات §8 بالتثبيت، والحركة الحية،
            وتقليل الحركة، داخل مسرح محصور ---- */}
        <LogoFirstSection />

        {/* ---- ConfirmSheet (BRIEF 9.3 + 23.24): destructive confirm ---- */}
        <section className="lab-section" id="confirm-sheet">
          <h2 className="lab-title">{t('lab.h.confirmSheet')}<span className="lab-tech">{t('title.confirmSheet')}</span></h2>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.default')}</span>
            <div className="lab-sheet-stage" data-ds-check="confirm-sheet">
              <ConfirmSheet
                key={confirmSampleKey}
                label={t('confirm.sampleTitle')}
                caption={t('confirm.sampleSentence')}
                value={t('button.deleteMovement')}
                onPress={() => {
                  setToastText(t('toast.movementDeleted'));
                  setConfirmSampleKey(k => k + 1);
                }}
                onDismiss={() => setConfirmSampleKey(k => k + 1)}
              />
            </div>
          </div>
          {/* MICRO-ADMIN A: placement="center" — a window in the middle of
              the screen from breakpoint.laptop-min (1024) up; below it the
              sheet is exactly the bottom sheet of the default sample. */}
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.center')}</span>
            <div className="lab-sheet-stage" data-ds-check="confirm-sheet-center">
              <ConfirmSheet
                key={`center-${confirmSampleKey}`}
                placement="center"
                label={t('confirm.sampleTitle')}
                caption={t('confirm.sampleSentence')}
                value={t('button.deleteMovement')}
                onPress={() => {
                  setToastText(t('toast.movementDeleted'));
                  setConfirmSampleKey(k => k + 1);
                }}
                onDismiss={() => setConfirmSampleKey(k => k + 1)}
              />
            </div>
          </div>
          {/* #50 (DIAGNOSIS-PHONE, Decision 34/P11): the NON-destructive
              confirmation — «وافق» on a new price binds another party:
              the sheet names the thing and its amount, the action is
              primary (never a status color), and the head carries no
              danger icon. The live press proves both buttons work. */}
          <div className="lab-row lab-row--full">
            <span className="lab-label">التأكييد غير الهدّام (وافق — #50)</span>
            <div className="lab-sheet-stage" data-ds-check="confirm-sheet-nondestructive">
              <ConfirmSheet
                key={`approve-${confirmSampleKey}`}
                label="وافق على السعر الجديد"
                /* البند 186 (conf97 ب1-3): الجملة عقدة — المبلغ
                   عبر Money لا نصاً خاماً (ConfirmSheet يقبل
                   نصاً وعقدة الآن، والنص يبقى مقبولًا). */
                caption={<>سيصبح سعر التوصيلة <Money value={5} size="md" /> بدل <Money value={4} size="md" />.</>}
                value={<>وافق بـ <Money value={5} size="md" /></>}
                destructive={false}
                onPress={() => {
                  setToastText('وافقت على السعر الجديد');
                  setConfirmSampleKey(k => k + 1);
                }}
                onDismiss={() => setConfirmSampleKey(k => k + 1)}
              />
            </div>
          </div>
          {/* أدواتي §1.2 البند 2: dismissLabel — «رجوع» تُقرأ بالمقلوب في
              تأكيد الخروج من نموذج غير محفوظ (U3 بند 4 يطلب «تابع
              التعديل»)؛ كلمات المضيف تحل محل الافتراض بلا تغيير آخر
              (التركيز الأولي على الرفض كما كان). */}
          <div className="lab-row lab-row--full" data-ds-check="confirm-sheet-dismiss-label">
            <span className="lab-label">كلمات رفض المضيف — «تابع التعديل» (أدواتي)</span>
            <div className="lab-sheet-stage">
              <ConfirmSheet
                key={`edit-${confirmSampleKey}`}
                label="الخروج من الحساب؟"
                caption="لم يُحفظ الحساب بعد."
                value="اخرج وأهمل التغييرات"
                dismissLabel="تابع التعديل"
                onPress={() => {
                  setToastText('خرجت وأهملت التغييرات');
                  setConfirmSampleKey(k => k + 1);
                }}
                onDismiss={() => {
                  setToastText('تابعت التعديل');
                  setConfirmSampleKey(k => k + 1);
                }}
              />
            </div>
          </div>
        </section>

        {/* ---- Checkbox (ADDENDUM §3.1): independent tickable items ----
            The control→text gap is 12 (the box, «ثم 12 ثم التسمية»): the
            shared .mds-control-text anatomy in base.css rides
            --mds-space-12 — the 0.18.0 glued text came from a dead
            ‎--mds-space-3 reference that never existed on the ladder.
            ds-measure guards the gap on this page at font 100% and 200%. ---- */}
        <section className="lab-section" id="checkbox">
          <h2 className="lab-title">{t('lab.h.checkbox')}<span className="lab-tech">{t('title.checkbox')}</span></h2>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.default')}</span>
            <Surface>
              <Checkbox label={t('kv.customer')} caption={t('row.sampleCaption')} selected={cbA} onChange={setCbA} />
              <Checkbox label={t('kv.delivery')} selected={cbB} onChange={setCbB} data-ds-check="checkbox" />
            </Surface>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.errorRow')}</span>
            <Surface>
              <Checkbox label={t('kv.phone')} selected={cbC} onChange={setCbC} state="error" />
            </Surface>
          </div>
          {/* MA3.14 (MANAGE §3.14): the manage form rule — inside a form
              saved by a button it is Checkbox, NEVER Toggle. The two
              manage cases on one real form: «إضافة إلى متتبّع الطلبات»
              (f.track, P-60) checked, and «من مالي الشخصي» (C-03's
              single box) unchecked by default; the primary «حفظ» rides
              the MA3.4 lifecycle for the context itself (ActionBar
              carries it in the real form sheet 4.1 — there it is the
              sheet's own fixed bar). */}
          <div className="lab-row lab-row--full" data-ds-check="manage-form-checkbox">
            <span className="lab-label">{t('state.manageForm')}</span>
            <Surface>
              <Checkbox label={t('f.track')} selected={trackPick} onChange={setTrackPick} />
              <Checkbox label={t('f.personal_money')} selected={personalPick} onChange={setPersonalPick} />
              <Button
                className="lab-form-save"
                saveState={formSave}
                onSaveShown={() => setFormSave('idle')}
                onPress={() => {
                  setFormSave('sending');
                  window.setTimeout(() => setFormSave('saved'), 450);
                }}
              >
                {t('a.save')}
              </Button>
            </Surface>
          </div>
        </section>

        {/* ---- Radio (ADDENDUM §3.2): single choice, long labels ----
            The control→text gap is 12 (the circle, «ثم 12 ثم التسمية»):
            the shared .mds-control-text anatomy in base.css rides
            --mds-space-12 — the 0.18.0 glued text came from a dead
            ‎--mds-space-3 reference that never existed on the ladder.
            ds-measure guards the gap on this page at font 100% and 200%. ---- */}
        <section className="lab-section" id="radio">
          <h2 className="lab-title">{t('lab.h.radio')}<span className="lab-tech">{t('title.radio')}</span></h2>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.default')}</span>
            <Radio
              data-ds-check="radio"
              label={t('lab.h.radio')}
              items={[
                { value: 'available', label: t('avail.available') },
                { value: 'onRequest', label: t('avail.onRequest') },
                { value: 'unavailable', label: t('avail.unavailable') },
              ]}
              value={avail}
              onChange={setAvail}
            />
          </div>
          {/* R3 (DIAGNOSIS #106): the group label carrying a date — the
              digits ride the shared LTR isolation (the driver docs review
              shape: «الهوية — تنتهي 01/05/2027»), and the options stay
              plain words as in the review screen. */}
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.driver')}</span>
            <Radio
              label="الهوية — تنتهي 01/05/2027"
              items={[
                { value: 'accepted', label: 'مقبولة' },
                { value: 'rejected', label: 'مرفوضة' },
              ]}
            />
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.errorRow')}</span>
            <Radio
              label={t('kv.customer')}
              items={[
                { value: 'a', label: parties[0] },
                { value: 'b', label: parties[1], disabled: true },
              ]}
              state="error"
            />
          </div>
          {/* MA3.8 (MANAGE §3.8): the manage payment question — a choice
              that REVEALS a field belongs to Radio, not the segments:
              «جزء» reveals AmountField under its row (ن-خ24), really
              wired: choosing it shows the field, choosing anything else
              removes it. */}
          <div className="lab-row lab-row--full" data-ds-check="manage-payment-radio">
            <span className="lab-label">{t('state.fieldReveal')}</span>
            <Radio
              label={t('f.prepayment_q')}
              items={[
                { value: 'full', label: t('f.prepayment_full') },
                { value: 'part', label: t('f.prepayment_part'), reveal: <AmountField label={t('f.amount')} allowZero /> },
              ]}
              value={paymentPick}
              onChange={setPaymentPick}
            />
          </div>
        </section>

        {/* ---- Toggle (ADDENDUM §1.7): the instant setting ---- */}
        <section className="lab-section" id="toggle">
          <h2 className="lab-title">{t('lab.h.toggle')}<span className="lab-tech">{t('title.toggle')}</span></h2>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.default')}</span>
            <Surface>
              {/* إصلاح 17 (02/01/2027): سطر المفتاح المعتمد (MICRO-TOGGLE-1.0
                  §6): «المبالغ ظاهرة الآن / مخفية الآن» يتغير مع المفتاح —
                  لا جملة الصلاحيات (كانت غلطًا منذ الجولة الأولى). */}
              <Toggle
                label={t('button.hideAmounts')}
                caption={toggleDemo ? t('panel.amountsHiddenNow') : t('panel.amountsShownNow')}
                selected={toggleDemo}
                onChange={setToggleDemo}
              />
              <Toggle label={t('avail.available')} selected={toggleDemo2} onChange={setToggleDemo2} data-ds-check="toggle" />
            </Surface>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.disabled')}</span>
            <Surface>
              <Toggle label={t('button.hideAmounts')} caption={t('panel.amountsHiddenNow')} selected disabled />
            </Surface>
          </div>
        </section>

        {/* ---- Switch (design-kit/1-toggle، القرار 91): زر التشغيل والإطفاء ---- */}
        <section className="lab-section" id="switch">
          <h2 className="lab-title">{t('lab.h.switch')}<span className="lab-tech">{t('title.switch')}</span></h2>
          <div className="lab-row lab-row--full" data-ds-check="switch-live">
            <span className="lab-label">اضغط: يطفئ ويشغّل فوراً</span>
            <div style={{ display: 'flex', gap: 16, alignItems: 'center', padding: 16, flexWrap: 'wrap' }}>
              <Switch selected={switchDemo} onChange={setSwitchDemo} switchLabel={t('button.hideAmounts')} />
              <Switch selected={switchDemo2} onChange={setSwitchDemo2} switchLabel={t('avail.available')} />
            </div>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">ينتظر الحفظ</span>
            <div style={{ display: 'flex', gap: 16, alignItems: 'center', padding: 16, flexWrap: 'wrap' }}>
              <Switch busy />
              <Switch selected busy />
            </div>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">معطّل</span>
            <div style={{ display: 'flex', gap: 16, alignItems: 'center', padding: 16, flexWrap: 'wrap' }}>
              <Switch disabled />
              <Switch selected disabled />
            </div>
          </div>
        </section>

        {/* ---- SearchField (ADDENDUM §1.1): the section search ---- */}
        <section className="lab-section" id="search-field">
          <h2 className="lab-title">{t('lab.h.searchField')}<span className="lab-tech">{t('title.searchField')}</span></h2>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.default')}</span>
            <SearchField
              data-ds-check="search-field"
              label={t('search.in', { area: t('title.movements') })}
              placeholder={t('search.in', { area: t('title.movements') })}
              value={searchDemo}
              onChange={setSearchDemo}
            />
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.disabled')}</span>
            <SearchField label={t('search.in', { area: t('title.movements') })} disabled />
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.withText')}</span>
            {/* MICRO-ADMIN A: a value typed — the clear button and the key
                hint («/») are the approved additions. */}
            <SearchField
              data-ds-check="search-field-text"
              label={t('search.in', { area: t('title.movements') })}
              placeholder={t('search.in', { area: t('title.movements') })}
              value={searchResultsQuery}
              onChange={setSearchResultsQuery}
              shortcut="/"
            />
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.results')}</span>
            {/* MICRO-ADMIN A: the results under the field — groups of results
                while the typed text matches one, and the one-line message
                («لا نتائج…») when it does not. The app searches; the field
                shows. A chosen result answers with a toast. */}
            <SearchField
              data-ds-check="search-field-results"
              label={t('search.in', { area: t('title.movements') })}
              placeholder={t('search.in', { area: t('title.movements') })}
              value={searchResultsQuery}
              onChange={setSearchResultsQuery}
              results={
                searchResultsQuery.trim()
                  ? searchResults.some((r) => r.label.includes(searchResultsQuery.trim()))
                    ? {
                        label: 'نتائج البحث',
                        groups: [
                          {
                            label: 'أشخاص',
                            items: searchResults.filter((r) => r.label.includes(searchResultsQuery.trim())),
                          },
                        ],
                        onSelect: (v) => setToastText(v),
                        onDismiss: () => setSearchResultsQuery(''),
                        placement: 'inline',
                      }
                    : {
                        label: 'نتائج البحث',
                        groups: [],
                        message: `لا نتائج لـ«${searchResultsQuery.trim()}».`,
                        onSelect: (v) => setToastText(v),
                        onDismiss: () => setSearchResultsQuery(''),
                        placement: 'inline',
                      }
                  : undefined
              }
            />
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.message')}</span>
            <SearchField
              data-ds-check="search-field-message"
              label={t('search.in', { area: t('title.movements') })}
              value={searchResultsMessage}
              onChange={setSearchResultsMessage}
              results={{
                label: 'نتائج البحث',
                groups: [],
                message: `لا نتائج لـ«${searchResultsMessage.trim()}».`,
                onSelect: (v) => setToastText(v),
                onDismiss: () => setSearchResultsMessage(''),
                placement: 'inline',
              }}
            />
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.drop')}</span>
            {/* البند 304 (m21): the phone page shows the results IN the page
                flow (the two rows above). The admin window's floating panel
                (the default `drop`) is shown here only inside a stage that
                reserves its height, so the catalog's next section is never
                covered. */}
            <div className="lab-drop-stage">
              <SearchField
                data-ds-check="search-field-drop"
                label={t('search.in', { area: t('title.movements') })}
                value={searchDropMessage}
                onChange={(v) => {
                  setSearchDropMessage(v);
                  setSearchDropOpen(true);
                }}
                results={
                  searchDropOpen
                    ? {
                        label: 'نتائج البحث',
                        groups: [],
                        message: `لا نتائج لـ«${searchDropMessage.trim()}».`,
                        onSelect: (v) => setToastText(v),
                        onDismiss: () => setSearchDropOpen(false),
                      }
                    : undefined
                }
              />
            </div>
          </div>
        </section>

        {/* ---- TextArea (ADDENDUM §1.2): free multi-line text ---- */}
        <section className="lab-section" id="text-area">
          <h2 className="lab-title">{t('lab.h.textArea')}<span className="lab-tech">{t('title.textArea')}</span></h2>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.default')}</span>
            <TextArea
              data-ds-check="text-area"
              label="ملاحظة"
              optional
              value={noteDemo}
              onChange={setNoteDemo}
              placeholder="فستان سهرة مقاس 38، التسليم مساءً"
            />
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.errorRow')}</span>
            <TextArea
              label="سبب الرفض"
              state="error"
              caption="اكتب سبب الرفض."
              value={rejectionDemo}
              onChange={setRejectionDemo}
            />
          </div>
        </section>

        {/* ---- AmountField (ADDENDUM §1.3): the amount entry ---- */}
        <section className="lab-section" id="amount-field">
          <h2 className="lab-title">{t('lab.h.amountField')}<span className="lab-tech">{t('title.amountField')}</span></h2>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.default')}</span>
            <AmountField label="المبلغ" value={amountDemo} onChange={setAmountDemo} data-ds-check="amount-field" />
          </div>
          {/* البند 86 (قرار المالك: لوحة أرقام الهاتف): تحت الحقل في
              نموذج البيع سطر «الرقم المكتوب» بالكلمات — الرقم الذي
              كتبته يقرأ كلاماً (منسّق المكتبة نفسه: formatMoney.aria)،
              ويتبدل مع كل كتابة. */}
          <div className="lab-row lab-row--full" data-ds-check="amount-field-written">
            <span className="lab-label">نموذج البيع: سطر «الرقم المكتوب» بالكلمات تحت الحقل</span>
            <AmountField label="المبلغ" value={writtenDemo} onChange={setWrittenDemo} />
            <p className="lab-note">الرقم المكتوب: {formatMoney(writtenDemo, { texts: getMoneyTexts() }).aria}</p>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.errorRow')}</span>
            <AmountField
              label="المبلغ"
              state="error"
              caption="اكتب المبلغ بالأرقام."
              value={amountErrorDemo}
              onChange={setAmountErrorDemo}
            />
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.longNumber')}</span>
            <AmountField label="المبلغ" value={amountLongDemo} onChange={setAmountLongDemo} />
          </div>
          {/* MICRO-R8 (الدفعة 2، القسم 6): كلام لا رقم حين لا يكون السعر
              معروفاً بعد — «اكتب السعر» بلسان الجسم لا بلسان المبلغ. */}
          <div className="lab-row lab-row--full">
            <span className="lab-label">MICRO-R8: الحقل الفارغ بكلام لا رقم</span>
            <AmountField label="السعر" placeholder="اكتب السعر" value={priceDemo} onChange={setPriceDemo} />
          </div>
          {/* جولة المكوّنات (31/12/2026، البند 3): الحقل المعطّل. */}
          {/* البند 272 (ج2): الحقل فوق سطح الإرساء الداكن — التسمية وسطر
              المساعدة بحبر الإرساء، وصندوق الحقل أبيض كما هو. */}
          <div className="lab-row lab-row--full">
            <span className="lab-label">فوق سطح داكن (mode="on-dark")</span>
            <div className="lab-garden lab-garden--anchor">
              <AmountField label="كم معك الآن؟" value={amountDemo} onChange={setAmountDemo} mode="on-dark" caption="الدينار فقط، بلا فلس" />
            </div>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.disabled')}</span>
            <AmountField label={t('field.amount')} value="12.500" onChange={() => {}} disabled />
          </div>
        </section>

        {/* ---- AmountKeypad (ADDENDUM §1.4): the pad under the field ---- */}
        <section className="lab-section" id="amount-keypad">
          <h2 className="lab-title">{t('lab.h.keypad')}<span className="lab-tech">{t('title.keypad')}</span></h2>
          <p className="lab-note">{t('lab.keypadHint')}</p>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.default')}</span>
            <AmountField
              label={t('field.amount')}
              value={keypadValue}
              onChange={setKeypadValue}
              useSystemKeyboard={false}
              data-ds-check="keypad-field"
            />
            {/* MA3.2 (§3.2): the manage field — «−» refused at typing and
                pasting, the fourth fraction digit refused, the blur
                display in the detailed form («25.000»), and zero refused
                (allowZero=false) — the app's error carries the wording. */}
            <AmountField
              label={t('field.amount')}
              value={manageAmount}
              onChange={setManageAmount}
              state={manageAmountError ? 'error' : 'idle'}
              caption={manageAmountError ? t('amount.biggerThanZero') : undefined}
              data-ds-check="manage-amount-field"
            />
            <Button
              variant="text"
              size="sm"
              data-ds-exempt=""
              onPress={() => setManageAmountError((e) => !e)}
            >
              {manageAmountError ? t('state.normal') : t('state.error')}
            </Button>
          </div>
          <div className="lab-row lab-row--full">
            <AmountKeypad
              value={keypadValue}
              onChange={(key) => setKeypadValue((v) => applyKeypadKey(v, key))}
              onLongPress={() => setKeypadValue('')}
              data-ds-check="amount-keypad"
            />
            {/* §1.4-7: after each press the field's new value is announced
                politely (the host integration owns the live region). */}
            <span className="mds-visually-hidden" aria-live="polite">
              {keypadValue}
            </span>
          </div>
          {/* The impossible-key state (a dot + three fraction digits — the
              «.» and the digits go visibly off, §1.4-4) is REACHED by typing
              9.999 through the keys, never pre-rendered: the states gate
              toggles the native disabled attribute and must see a change. */}
        </section>

        {/* ---- MovementTypeControl (§1.5): the in/out/transfer switch ---- */}
        <section className="lab-section" id="movement-type-control">
          <h2 className="lab-title">{t('lab.h.movementTypeControl')}<span className="lab-tech">{t('title.movementTypeControl')}</span></h2>
          <p className="lab-note">{t('lab.movementTypeHint')}</p>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.default')}</span>
            {/* §1.5-10: the lab data — «خارج» selected. The words come from
                the dictionary so the 3ج.1 override flows into them too. */}
            <MovementTypeControl
              value={movementDemoType}
              onChange={setMovementDemoType}
              data-ds-check="movement-type-control"
            />
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.errorRow')}</span>
            {/* §1.5-4: a save with nothing chosen shows the error line under
                the control; choosing clears it. The save is REAL — the
                error appears on press, not pre-rendered (the states gate
                toggles and must see the change). */}
            <div className="lab-garden">
              <MovementTypeControl
                value={movementFormType}
                onChange={(next) => {
                  setMovementFormType(next);
                  setMovementFormError(false);
                }}
                state={movementFormError ? 'error' : 'idle'}
              />
              <Button
                variant="secondary"
                size="sm"
                data-ds-exempt=""
                onPress={() => setMovementFormError(!movementFormType)}
              >
                {t('button.saveMovement')}
              </Button>
            </div>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.disabled')}</span>
            {/* جولة المكوّنات (31/12/2026، البند 3): المبدّل المعطّل. */}
            <MovementTypeControl value="out" onChange={() => {}} disabled />
          </div>
        </section>

        {/* ---- QuantityStepper (§1.6): the integer quantity stepper ---- */}
        <section className="lab-section" id="quantity-stepper">
          <h2 className="lab-title">{t('lab.h.quantityStepper')}<span className="lab-tech">{t('title.quantityStepper')}</span></h2>
          {/* 276/7: size="lg" — عدّاد تفاصيل الإعلان (13-market S12): الرقم
              20/24/500 بخط العرض في خانة 44، والمجموع يرث مقاسه، و«تقريباً» caption. */}
          <div className="lab-row lab-row--full" data-ds-check="quantity-stepper-lg">
            <span className="lab-label">{ar['lab.quantityStepper.lg'].text}</span>
            <div style={{ inlineSize: '100%', maxInlineSize: 360 }}>
              <QuantityStepper
                label="الكمية"
                size="lg"
                variant="face"
                unit={t('lab.kgUnit')}
                value={3}
                min={1}
                onChange={() => setToastText(t('toast.movementSaved'))}
                totalLabel="المجموع تقريباً"
                total={<Money size="inherit" value={210} />}
              />
            </div>
          </div>
          <p className="lab-note">{t('lab.quantityHint')}</p>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('field.quantity')}</span>
            {/* §1.6-10: the lab data — «الكمية» at 2. The group is LTR (the
                number line); the host-owned polite region announces each
                new value (§1.6-7, the §1.4-7 pattern). */}
            <QuantityStepper
              label={t('field.quantity')}
              value={quantityDemo}
              onChange={setQuantityDemo}
              min={0}
              max={10}
              data-ds-check="quantity-stepper"
            />
            <span className="mds-visually-hidden" aria-live="polite">
              {quantityDemo}
            </span>
          </div>
                  <div className="lab-row lab-row--full">
            <span className="lab-label">{t('lab.fractionalQty')}</span>
            {/* MA3.3 (§3.3): the fractional quantity with its unit —
                the value press opens the keypad, the buttons step by 1,
                and «−» rests at min 1. */}
            <QuantityStepper
              label={t('f.quantity')}
              value={qtyValue}
              onChange={setQtyValue}
              fractional
              unit={t('lab.kgUnit')}
            />
          </div>
        </section>

        {/* ---- DateQuickChips (§1.8): the quick-date single-choice chips ---- */}
        <section className="lab-section" id="date-quick-chips">
          <h2 className="lab-title">{t('lab.h.dateQuickChips')}<span className="lab-tech">{t('title.dateQuickChips')}</span></h2>
          <p className="lab-note">{t('lab.dateQuickHint')}</p>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('field.saleDate')}</span>
            {/* §1.8-10: «تاريخ البيع», «اليوم» selected. The «تاريخ آخر»
                press opens the LIBRARY's real month sheet (the DatePicker
                composition, ADDENDUM §3.4-2 — the interim host picker is
                gone). */}
            <DateQuickChips
              label={t('field.saleDate')}
              items={quickDates}
              value={saleDate}
              onChange={(next) => {
                setSaleDate(next);
                setSaleDateError(false);
              }}
              state={saleDateError ? 'error' : 'idle'}
              data-ds-check="date-quick-chips"
            />
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.customRow')}</span>
            {/* a custom date none of the quick chips carries: the trailing
                chip BECOMES the date itself, selected (§1.8-2). */}
            <DateQuickChips
              label={t('field.saleDate')}
              items={quickDates}
              value={customDateDemo}
              onChange={setCustomDateDemo}
            />
          </div>
        </section>

        {/* ---- TimePicker (§1.9 + addendum §2.4): the delivery-moment picker ---- */}
        <section className="lab-section" id="time-picker">
          <h2 className="lab-title">{t('lab.h.timePicker')}<span className="lab-tech">{t('title.timePicker')}</span></h2>
          <p className="lab-note">{t('lab.timePickerHint')}</p>
          <div className="lab-row lab-row--full">
            {/* The field's own label names it (the TextField section's
                pattern — no duplicate lab label); it opens the 92% sheet
                and picks «4:00 م» through its chips, and the save without
                a value shows the error line (§1.9-4). */}
            <div className="lab-garden">
              <TimePicker
                label={t('field.deliveryTime')}
                value={deliveryTime}
                onChange={(next) => {
                  setDeliveryTime(next);
                  setDeliveryTimeError(false);
                }}
                state={deliveryTimeError ? 'error' : 'idle'}
                data-ds-check="time-picker"
              />
              <Button
                variant="secondary"
                size="sm"
                data-ds-exempt=""
                onPress={() => setDeliveryTimeError(deliveryTime === undefined)}
              >
                {t('button.saveMovement')}
              </Button>
              {/* DIAGNOSIS 270: the «أضف وقتاً» quick line beside the full
                  field — empty, then a time with ✕ after a pick; its states
                  enter the ds-states and ds-lab-live slices like
                  DurationPicker quick. */}
              <TimePicker
                quick
                label={t('field.deliveryTime')}
                value={quickTime}
                onChange={setQuickTime}
                data-ds-check="time-picker-quick"
              />
              {/* البند 4 (جولة المكوّنات): خطأ ومعطّل — الحالتان اللتان
                  تملكهما خصائص المكوّن (state وdisabled). */}
              <div className="lab-natural-pair" data-ds-check="time-picker-states">
                <TimePicker
                  label={t('field.deliveryTime')}
                  value={deliveryTime}
                  state="error"
                  onChange={() => {}}
                  data-ds-check="time-picker-error"
                />
                <TimePicker
                  label={t('field.deliveryTime')}
                  value={960}
                  disabled
                  onChange={() => {}}
                  data-ds-check="time-picker-disabled"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ---- DurationPicker (addendum §3.3): the appointment duration ---- */}
        <section className="lab-section" id="duration-picker">
          <h2 className="lab-title">{t('lab.h.durationPicker')}<span className="lab-tech">{t('title.durationPicker')}</span></h2>
          <p className="lab-note">{t('lab.durationPickerHint')}</p>
          <div className="lab-row lab-row--full">
            {/* A REAL mini form: pick the time first, the duration field
                appears only then (criterion 2); its sheet carries the
                common chips and the 15-minute stepper; the value rides
                §3.3-10's data through a common pick. */}
            <div className="lab-garden">
              <TimePicker
                label={t('field.deliveryTime')}
                value={deliveryTime}
                onChange={(next) => {
                  setDeliveryTime(next);
                  setDeliveryTimeError(false);
                }}
              />
              {deliveryTime !== undefined ? (
                <DurationPicker
                  label={t('field.duration')}
                  value={orderDuration}
                  onChange={setOrderDuration}
                  data-ds-check="duration-picker"
                />
              ) : null}
              {/* MICRO-R8 (الدفعة 2، القسم 6): سطر «أضف مدة» بدل الحقل
                  الكامل — الاختياري في النموذج لا يأخذ حجم حقل؛ وبعد
                  الاختيار يصبح الوقت وسطر التفريغ. */}
              <DurationPicker
                quick
                label={t('field.duration')}
                value={quickDuration}
                onChange={setQuickDuration}
              />
              {/* البند 4 (جولة المكوّنات): معطّل، ومدى يُعطّل الرقائق خارجه. */}
              <div className="lab-natural-pair" data-ds-check="duration-picker-states">
                <DurationPicker label={t('field.duration')} value={45} disabled onChange={() => {}} data-ds-check="duration-picker-disabled" />
                <DurationPicker label={t('field.duration')} value={45} min={15} max={120} onChange={() => {}} data-ds-check="duration-picker-range" />
              </div>
              {/* جولة المكوّنات (أمر المالك، البند 3): `naturalWidth` —
                  الحقلان بعرض محتواهما في سطر واحد (نموذج البيع). */}
              <div className="lab-natural-pair" data-ds-check="natural-width-pair">
                <TimePicker quick naturalWidth label={t('field.deliveryTime')} value={quickTime} onChange={setQuickTime} data-ds-check="time-picker-quick-natural" />
                {quickTime !== undefined ? (
                  <DurationPicker quick naturalWidth label={t('field.duration')} value={quickDuration} onChange={setQuickDuration} data-ds-check="duration-picker-quick-natural" />
                ) : null}
              </div>
            </div>
          </div>
        </section>

        {/* ---- PeriodSwitcher (§1.27): the period row over period content ---- */}
        <section className="lab-section" id="period-switcher">
          <h2 className="lab-title">{t('lab.h.periodSwitcher')}<span className="lab-tech">{t('title.periodSwitcher')}</span></h2>
          <p className="lab-note">{t('lab.periodSwitcherHint')}</p>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('nav.finance')}</span>
            {/* §1.27-10's data: the month 11/2026. «السابق» steps to
                10/2026 and the compact «هذا الشهر» appears; the label
                button opens the size sheet (يوم/أسبوع/شهر — the custom
                row arrives with the MonthGrid wiring in 4.15, the same
                documented kh16 interim as 4.10's sheet). */}
            <PeriodSwitcher
              value={financePeriod}
              onChange={setFinancePeriod}
              data-ds-check="period-switcher"
            />
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('nav.orders')}</span>
            {/* the CURRENT week: «السابق» steps back and «هذا الأسبوع»
                appears (criterion 2's outside state), and it jumps back. */}
            <PeriodSwitcher value={weekPeriod} onChange={setWeekPeriod} />
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('lab.periodDayRow')}</span>
            {/* the day size at today: the label reads «اليوم» (§1.27-2's
                day form); «السابق» steps a day and «اليوم» appears. */}
            <PeriodSwitcher value={dayPeriod} onChange={setDayPeriod} />
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('lab.periodMonthOnlyRow')}</span>
            {/* single-size items: the BAR's static middle (the DatePicker
                sheet's month — ADDENDUM §3.4-2's month-only anatomy, now
                the MICRO-R7 §ب card): the middle is NOT a button and no
                size sheet; the arrows switch months. */}
            <PeriodSwitcher value={monthOnlyPeriod} onChange={setMonthOnlyPeriod} items={['month']} />
            {/* البند 4 (جولة المكوّنات): عند الحد الأقصى — «التالي» معطّل. */}
            <PeriodSwitcher value={maxMonthPeriod} onChange={setMaxMonthPeriod} max="31/12/2027" items={['month']} today="27/11/2026" data-ds-check="period-switcher-max" />
          </div>
          {/* MICRO-R7 (2/09-week-and-month §ب): الشريط الحي — M01 الشهر
              الحالي (الوسط زر «اليوم 27» والضغط يرجع إليه، والسهمان
              ينقلان الشهر فتصير M02 حية)، وM02 الشهر البعيد (--away
              و«ارجع لليوم»)، والأسبوع المطوي ج5: البطاقة نفسها والسهمان
              ينقلان أسبوعاً واليمين هو التالي. التقويم المثبت 27/11/2026. */}
          <div className="lab-row lab-row--full" data-ds-check="period-bar-current">
            <span className="lab-label">الشريط: الشهر الحالي (M01)</span>
            <PeriodSwitcher
              value={barMonth}
              onChange={setBarMonth}
              items={['month']}
              today="2026-11-27"
              max="31/12/2027"
              onToday={() => { setBarMonth({ size: 'month', start: '01/11/2026' }); setBarTodayPresses((n) => n + 1); }}
            />
          </div>
          {barTodayPresses ? <div className="lab-row lab-row--full"><span className="lab-label">زر «اليوم» في الشهر الحالي — نُقر {barTodayPresses}</span></div> : null}
          <div className="lab-row lab-row--full" data-ds-check="period-bar-away">
            <span className="lab-label">الشريط: شهر بعيد — الوسط يرجعك (M02)</span>
            <PeriodSwitcher
              value={barAwayMonth}
              onChange={setBarAwayMonth}
              items={['month']}
              today="2026-11-27"
              max="31/12/2027"
              onToday={() => setBarAwayMonth({ size: 'month', start: '01/11/2026' })}
            />
          </div>
          <div className="lab-row lab-row--full" data-ds-check="period-bar-week-fold">
            <span className="lab-label">الشريط: الأسبوع المطوي (ج5)</span>
            <PeriodSwitcher
              value={{ size: 'month', start: '01/11/2026' }}
              items={['month']}
              today="2026-11-27"
              max="31/12/2027"
              weekArrows={{ from: barFoldFrom, onStep: (delta) => setBarFoldFrom(stepIsoWeek(barFoldFrom, delta)) }}
              onToday={() => setBarFoldFrom('2026-11-22')}
            />
            {/* قانون المختبر: الأسبوع المطوي مرئي — سطر يتبع حالة الطي
                فكل ضغطة سهم أو وسط تغيّره (الشهر قد لا يتغير داخل الشهر). */}
            <span className="lab-tech">الأسبوع المطوي: {IsolatedText({ text: barFoldFrom })}</span>
          </div>
          {/* القرار 89 (MICRO-FINANCE-WEEK-1.0 §2.1): placement="card" —
              رأس بطاقة سطران (العنوان والسطر التحتاني) والسهمان في
              النهاية وحدهما. قانون المختبر: السهمان حيّان — العنوان
              والسطر التحتاني يُشتقان من قيمة الأسبوع نفسها (منطق
              WeekBalanceCard الحي: «هذا الأسبوع» والتاريخ في الحالي،
              والتاريخ عنواناً وكلمة البعد تحته في الأبعد)، فكل ضغطة
              تغيّر الرأس. العينة مثبتة على أسبوع نوفمبر 27/11 (تقويم
              المختبر المثبت نفسه) فالـmax نهايته — والتالي معطل فيه. */}
          <div className="lab-row lab-row--full" data-ds-check="period-card-current">
            <span className="lab-label">{t('lab.periodCardRow')}</span>
            <PeriodSwitcher
              placement="card"
              cardTitle={cardHead(cardWeek).title}
              cardSubtitle={cardHead(cardWeek).sub}
              value={cardWeek}
              onChange={setCardWeek}
              max="28/11/2026"
            />
          </div>
          <div className="lab-row lab-row--full" data-ds-check="period-card-far">
            <span className="lab-label">{t('lab.periodCardFarRow')}</span>
            <PeriodSwitcher
              placement="card"
              cardTitle={cardHead(cardFarWeek).title}
              cardSubtitle={cardHead(cardFarWeek).sub}
              value={cardFarWeek}
              onChange={setCardFarWeek}
              max="28/11/2026"
            />
          </div>
        </section>

        {/* ---- MonthGrid (§3.5): the month calendar strip ---- */}
        <section className="lab-section" id="month-grid">
          <h2 className="lab-title">{t('lab.h.monthGrid')}<span className="lab-tech">{t('title.monthGrid')}</span></h2>
          <p className="lab-note">{t('lab.monthGridHint')}</p>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('monthGrid.modeSingle')}</span>
            {/* §3.5-10's data: the month 11/2026, today 27 (the ring),
                selected 30, dots on the items days — the ring rides the
                #36 today prop (the frozen 27/11/2026), so the garden
                keeps its promised state on every device date. NO min at rest — the
                lab never renders a permanently disabled button (the
                documented ds-states convention; the gate itself toggles
                the native property to exercise the disabled look, and the
                min/max disabling is covered by the unit tests). The strip
                runs FULL-BLEED (edge to edge, layout.month-grid-margin =
                0) — the lab's own negative margin undoes the section's
                screen padding, exactly as the phone screen places it. */}
            <MonthGrid
              className="lab-month-full"
              month="11/2026"
              mode="single"
              /* البند 22 (تدقيق 2/1/2027): الشكل المعتمد أولاً — بلاطات
                 (R4/4: خلايا تقويم الطلبات بلاطات لا دوائر)، وتشريح
                 الدوائر يبقى في الأشكال التالية. */
              cellShape="tile"
              value={monthDay}
              items={monthItems}
              today="2026-11-27"
              onChange={(next) => setMonthDay(typeof next === 'string' ? next : undefined)}
              data-ds-check="month-grid"
            />
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('monthGrid.modeRange')}</span>
            {/* the range draft: a COMPLETE range at rest — pressing a day
                restarts it, a second press completes it again. */}
            <MonthGrid
              className="lab-month-full"
              month="11/2026"
              mode="range"
              value={monthRange}
              today="2026-11-27"
              onChange={(next) => setMonthRange(typeof next === 'object' ? next : undefined)}
            />
          </div>
          {/* جولة المكوّنات (أمر المالك، البند 3): `bleed` — الشبكة تخرج
              space-2 من كل جانب داخل صفحة ذات حشوة (كانت قاعدة خارجية في
              شاشة الطلبات). */}
          <div className="lab-row lab-row--full">
            <span className="lab-label">جولة المكوّنات — bleed (حافة space-2 داخل صفحة محشوّة)</span>
            <div className="lab-bleed-host">
              <MonthGrid bleed month="11/2026" mode="view" today="2026-11-27" data-ds-check="month-grid-bleed" />
            </div>
          </div>
          {/* البند 4 (جولة المكوّنات): أيام معطّلة بعد الحد الأقصى —
              المربعات بعد max بلا لمس ولا تغيير. */}
          <div className="lab-row lab-row--full">
            <span className="lab-label">أيام معطّلة بعد الحد الأقصى (max={IsolatedText({ text: '15/11/2026' })})</span>
            <MonthGrid
              className="lab-month-full"
              month="11/2026"
              mode="single"
              value="12/11/2026"
              max="15/11/2026"
              today="2026-11-27"
              onChange={() => {}}
              data-ds-check="month-grid-max"
            />
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('monthGrid.modeView')}</span>
            {/* the plain month view — no buttons at all. */}
            <MonthGrid
              className="lab-month-full"
              month="12/2026"
              mode="view"
              items={{ '05/12/2026': 2, '20/12/2026': 3 }}
            />
          </div>
          {/* ج6 (MAIN-SCREENS-1.1 §4.1/§4.2): the ORDERS strip — the
              month-mode PeriodSwitcher with its trailing view-toggle tile
              (the ج2 secondary IconButton: list-bullets «اعرض كقائمة» in
              the calendar, calendar-blank «اعرض كتقويم» in the list — a
              real flip both ways), and the SQUARE MonthGrid: the today
              ring around the square, the selected fill, the ONE presence
              dot inside the square, and the attention day in
              role.dot-attention (§4.2's own data: 27 attention, 20 and 30
              plain presence). */}
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('monthGrid.squareOrders')}</span>
            <div className="lab-month-orders">
              <PeriodSwitcher
                value={ordersPeriod}
                items={['month']}
                weekStart={0}
                today="2026-11-27"
                onChange={(v) => setOrdersPeriod(v)}
                onToday={() => setOrdersPeriod({ size: 'month', start: formatDateParts(ordersToday) })}
                trailing={
                  <IconButton
                    variant="secondary"
                    label={ordersView === 'calendar' ? t('orders.showAsList') : t('orders.showAsCalendar')}
                    onPress={() => setOrdersView(ordersView === 'calendar' ? 'list' : 'calendar')}
                    data-ds-exempt="view-toggle"
                  >
                    {ordersView === 'calendar' ? <ViewListIcon /> : <AppointmentIcon />}
                  </IconButton>
                }
              />
              {ordersView === 'calendar' ? (
                <MonthGrid
                  className="lab-month-full"
                  month="11/2026"
                  mode="single"
                  /* R4/4 (جولة الإصلاح 31/12/2026): شكل خلايا تقويم الطلبات
                     المعتمد هو «بلاطات» كما في المحاكاة (OrdersScreen:
                     cellShape="tile")، لا المربعات الرمادية القديمة. */
                  cellShape="tile"
                  value={ordersDay}
                  today="2026-11-27"
                  items={{
                    [ordersDate(0)]: { attention: true },
                    [ordersDate(-7)]: 2,
                    [ordersDate(3)]: 1,
                  }}
                  /* البند 305: الشبكة بلاطات (268 = مدخل month-grid-tile)،
                     لا تشريح الدوائر 266 — تحمل مدخلها الخاص لا الافتراضي. */
                  data-ds-check="month-grid-tile"
                  onChange={(next) => setOrdersDay(typeof next === 'string' ? next : ordersDay)}
                />
              ) : (
                <AgendaList
                  items={[
                    {
                      label: t('orders.ordersOfDay', { day: '27/11' }),
                      rows: [
                        // القرار 83 (المنتج أولاً): العنوان المنتج، واسم
                        // المستفيد سطر ثانوي — والعلامة تُبنى من العنوان
                        // لا من اسم الشخص.
                        { label: t('row.sampleProduct'), caption: parties[0], time: t('row.sampleTime'), tone: 'waiting' },
                        { label: t('row.sampleProduct'), caption: parties[2], time: t('row.sampleTime') },
                      ],
                    },
                    {
                      label: t('orders.ordersOfDay', { day: '30/11' }),
                      rows: [
                        { label: t('row.sampleProduct'), caption: parties[3], time: t('row.sampleTime'), tone: 'done' },
                      ],
                    },
                  ]}
                />
              )}
            </div>
          </div>
          {/* MICRO-R7 (2/09 §ب) — the SAME orders strip OUTSIDE the month,
              on the bar now: the middle tells what it does («ارجع لليوم»
              + --away) and pressing it returns to the pinned month — the
              crowded-strip context the 200% starvation defect lived on;
              on the bar the card takes its own line at 200% (M05) and the
              tile stays flush beside it at 100%. */}
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('monthGrid.squareOrdersAway')}</span>
            <div className="lab-month-orders">
              <PeriodSwitcher
                value={ordersAwayPeriod}
                items={['month']}
                weekStart={0}
                today="2026-11-27"
                onChange={(v) => setOrdersAwayPeriod(v)}
                onToday={() => setOrdersAwayPeriod({ size: 'month', start: formatDateParts(ordersToday) })}
                trailing={
                  <IconButton
                    variant="secondary"
                    label={ordersAwayView === 'calendar' ? t('orders.showAsList') : t('orders.showAsCalendar')}
                    onPress={() => setOrdersAwayView(ordersAwayView === 'calendar' ? 'list' : 'calendar')}
                    data-ds-exempt="view-toggle"
                  >
                    {ordersAwayView === 'calendar' ? <ViewListIcon /> : <AppointmentIcon />}
                  </IconButton>
                }
              />
            </div>
          </div>
          {/* MA3.10 (MANAGE §3.10): the month title where it appears —
              the formatPeriod month form «11/2026» (label-strong, the
              month-only switcher's own anatomy: the static label is NOT a
              button), the NAME for the screen reader only (ق1: no month
              name in the visible text). The manage month-review shape: a
              view-mode grid under the title, the arrows really step the
              month and the grid follows — the November dots are the
              section's own payment days. */}
          <div className="lab-row lab-row--full" data-ds-check="month-title">
            <span className="lab-label">{t('state.monthTitle')}</span>
            <PeriodSwitcher
              items={['month']}
              value={monthTitlePeriod}
              onChange={setMonthTitlePeriod}
            />
            <MonthGrid
              className="lab-month-full"
              month={monthTitlePeriod.start.slice(3)}
              mode="view"
              items={monthItems}
              /* البند 305: الشهر هنا هو شهر الساعة (عرف 4.13 أعلاه) فعدد
                 أسابيعه يتبع التاريخ — 5 أسابيع (266) أو 6 (314). قياس
                 التشريح ثابت على الحدائق ذات الشهر المثبّت (month-grid
                 #0–#2)؛ هذه الحديقة تُستثنى من قياس الارتفاع وحده. */
              data-ds-exempt="month-grid-current-month"
            />
          </div>
          {/* K3.1 (A5): the ORDERS calendar's plain cells — no fill and no
              border for any day; the number in its day-mark space; today
              rides the today-ring role; selected fills brand-anchor; the
              dots ONLY on days with items (a day with no items carries no
              dot row at all). Every interactive garden really works. */}
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('monthGrid.plainOrders')}</span>
            {/* البند 172: مدخل قياس خاص بتشريح plain (250) — انظر
                measure-spec.json */}
            <MonthGrid
              className="lab-month-full"
              month="11/2026"
              mode="single"
              cellShape="plain"
              value={plainDay}
              today="2026-11-27"
              items={monthItems}
              data-ds-check="month-grid-plain"
              onChange={(next) => setPlainDay(typeof next === 'string' ? next : plainDay)}
            />
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('monthGrid.plainView')}</span>
            {/* the plain month view — nothing selectable, the anatomy
                alone (the dots by their days, no dot row elsewhere). */}
            <MonthGrid
              className="lab-month-full"
              month="12/2026"
              mode="view"
              cellShape="plain"
              items={{ '05/12/2026': 2, '20/12/2026': 3 }}
              data-ds-check="month-grid-plain"
            />
          </div>
          {/* البند 305: خلايا المربعات (MAIN-SCREENS-1.1 §4.2 — وحدة ج6) —
              الشكل ما زال في المكتبة وفي README، ومدخل القياس
              month-grid-day-square يقيس مربّعه (size.day-square 44). تقويم
              «الطلبات» المعتمد بلاطات (القرار 81، أعلاه)؛ هذه الحديقة تُبقي
              المربعات ظاهرة ومقيسة. */}
          <div className="lab-row lab-row--full">
            <span className="lab-label">خلايا المربعات (MAIN-SCREENS §4.2)</span>
            <MonthGrid
              className="lab-month-full"
              month="11/2026"
              mode="view"
              cellShape="square"
              today="2026-11-27"
              items={{ '05/11/2026': 2, '20/11/2026': 3 }}
              data-ds-check="month-grid-square"
            />
          </div>
          {/* K3.2 (A5): the collapse — the handle under the grid, the
              selected week alone in WeekStrip's own anatomy when
              collapsed, and the HOST-owned state the standard demands
              («الحالة يملكها المضيف ويحفظها، فيجدها المستخدم كما تركها»):
              the lab stores it, so the toggle keeps its side across
              presses. The garden rides data-ds-exempt: the 266 spec is
              the PLAIN month strip WITHOUT a handle; this one carries
              K3.2's own 48-high handle under it (266 + 48 = 314) — an
              intentional deviation, the lab's own documented convention
              (the measure gate skips exempt-marked gardens exactly like
              the other probe gates). */}
          <div className="lab-row lab-row--full" data-ds-check="month-grid-collapse" data-ds-exempt>
            <span className="lab-label">{t('monthGrid.collapsible')}</span>
            <MonthGrid
              className="lab-month-full"
              month="11/2026"
              mode="single"
              cellShape="plain"
              collapsible
              collapsed={monthCollapsed}
              onCollapsedChange={setMonthCollapsed}
              value={plainDay}
              today="2026-11-27"
              items={monthItems}
              onChange={(next) => setPlainDay(typeof next === 'string' ? next : plainDay)}
            />
          </div>
          {/* البند 157 (القرار 73أ — مرجع samsung-calendar): الطي المتتبع
              بالإصبع. Three PINNED rungs of the fold ladder (0 the open
              month, 0.5 the half fold — the far edge rows clipped and
              faded, the selected week growing toward the strip — 1 the
              strip) the probe measures at BOTH font scales, and a LIVE
              sweep garden: the lab owns the progress exactly as the
              orders screen will own the gesture — the grid only draws
              (the component owns no motion; reduced motion on the real
              host jumps 0/1). All exempt: the mid-ladder heights are the
              fold's own geometry, not the at-rest 266 spec the measure
              gate reads (the K3.2 garden's own convention). */}
          <div className="lab-row lab-row--full" data-ds-check="month-grid-collapse-progress" data-ds-exempt>
            <span className="lab-label">{t('monthGrid.collapseP0')}</span>
            <MonthGrid
              className="lab-month-full"
              month="11/2026"
              mode="single"
              cellShape="plain"
              collapsible
              collapseProgress={0}
              value={plainDay}
              today="2026-11-27"
              items={monthItems}
              onChange={(next) => setPlainDay(typeof next === 'string' ? next : plainDay)}
            />
          </div>
          <div className="lab-row lab-row--full" data-ds-check="month-grid-collapse-progress" data-ds-exempt data-progress="0.5">
            <span className="lab-label">{t('monthGrid.collapsePHalf')}</span>
            <MonthGrid
              className="lab-month-full"
              month="11/2026"
              mode="single"
              cellShape="plain"
              collapsible
              collapseProgress={0.5}
              value={plainDay}
              today="2026-11-27"
              items={monthItems}
              onChange={(next) => setPlainDay(typeof next === 'string' ? next : plainDay)}
            />
          </div>
          <div className="lab-row lab-row--full" data-ds-check="month-grid-collapse-progress" data-ds-exempt data-progress="1">
            <span className="lab-label">{t('monthGrid.collapseP1')}</span>
            <MonthGrid
              className="lab-month-full"
              month="11/2026"
              mode="single"
              cellShape="plain"
              collapsible
              collapseProgress={1}
              value={plainDay}
              today="2026-11-27"
              items={monthItems}
              onChange={(next) => setPlainDay(typeof next === 'string' ? next : plainDay)}
            />
          </div>
          <div className="lab-row lab-row--full" data-ds-check="month-grid-collapse-sweep" data-ds-exempt>
            <span className="lab-label">{t('monthGrid.collapseSweep')}</span>
            {/* the LIVE ladder — a native range input (the lab's own
                control, not a library component): dragging it feeds the
                grid the progress the finger will feed it on the phone. */}
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={foldSweep}
              aria-label={t('monthGrid.collapseSweep')}
              onChange={(event) => setFoldSweep(event.currentTarget.valueAsNumber)}
              data-ds-exempt=""
            />
            <MonthGrid
              className="lab-month-full"
              month="11/2026"
              mode="single"
              cellShape="plain"
              collapsible
              collapseProgress={foldSweep}
              value={plainDay}
              today="2026-11-27"
              items={monthItems}
              onChange={(next) => setPlainDay(typeof next === 'string' ? next : plainDay)}
            />
          </div>
        </section>

        {/* ---- MICRO-ORDERS-CALENDAR-1.0: the orders calendar's TILE ---- */}
        <div className="lab-row lab-row--full">
          <span className="lab-label">{t('monthGrid.tileStates')}</span>
          {/* أ2/أ3 — the approved anatomy: the white tile per day (the cell
              minus 2 a side), the number at its top with the ALWAYS-reserved
              dot track, ONE dot whatever the count, the selected day fills
              its tile (29/12), today rides the terracotta ring OUTSIDE its
              tile (22/12), and a late day's dot rides role.dot-attention
              (18/12). Press a tile (state 9) and tab through (state 10) —
              both live. The out-of-month cells render nothing (state 8)
              except the selected week's own adjacent days (state 7 — they
              appear at the fold's opacity, zero at the open month). */}
          <MonthGrid
            className="lab-month-full"
            month="12/2026"
            mode="single"
            cellShape="tile"
            value={tileDay}
            today="2026-12-22"
            items={{
              '18/12/2026': { attention: true },
              '24/12/2026': { count: 2 },
            }}
            data-ds-check="month-grid-tile"
            onChange={(next) => setTileDay(typeof next === 'string' ? next : tileDay)}
          />
        </div>
        <div className="lab-row lab-row--full">
          <span className="lab-label">{t('monthGrid.tileTodaySelected')}</span>
          {/* أ3 state 6 — today AND selected together: the fill and the ring
              both draw (the ring hugs the filled tile from outside). */}
          <MonthGrid
            className="lab-month-full"
            month="12/2026"
            mode="single"
            cellShape="tile"
            value="22/12/2026"
            today="2026-12-22"
            items={{ '24/12/2026': { count: 3 } }}
            data-ds-check="month-grid-tile"
            onChange={(next) => setTileDay(typeof next === 'string' ? next : '22/12/2026')}
          />
        </div>
        <div className="lab-row lab-row--full" data-ds-exempt>
          <span className="lab-label">{t('monthGrid.tileFold')}</span>
          <p className="lab-note">{t('monthGrid.tileFoldHint')}</p>
          {/* Part B LIVE — the page-scroll fold inside a scroller of the
              lab's own: the month folds with the finger, the completion
              rides the last direction, the handle toggles, the horizontal
              swipe steps the month (right = next — decision 6) and the week
              when folded, and the adjacent days of the selected week appear
              at the full fold (م4). The gates' own exemption: the scroller
              is the lab's own composition, not the at-rest anatomy the
              measure spec reads. */}
          <LabTileFoldGarden />
        </div>

        {/* ---- DatePicker (addendum §3.4): the form date, a composition ---- */}
        <section className="lab-section" id="date-picker">
          <h2 className="lab-title">{t('lab.h.datePicker')}<span className="lab-tech">{t('title.datePicker')}</span></h2>
          <p className="lab-note">{t('lab.datePickerHint')}</p>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.default')}</span>
            {/* §3.4-10's data: «30/11/2026» chosen, with a min that keeps
                the sheet's early days disabled. NO optional here — the
                clear button unmounts on its own press (the 4.11 lesson),
                so it never sits at rest in the scan; the empty garden
                below carries the optional pair instead (its clear mounts
                only after a pick). The press opens THE composition sheet:
                PeriodSwitcher month-only + MonthGrid single, no
                ActionBar — picking a day closes it. */}
            <div className="lab-garden">
              <DatePicker
                label={t('field.dueDate')}
                value={dueDate}
                min={formatDateParts({ ...todayParts, day: 20 })}
                onChange={(next) => {
                  setDueDate(next);
                  setDueDateError(false);
                }}
                state={dueDateError ? 'error' : 'idle'}
                data-ds-check="date-picker"
              />
              <Button
                variant="secondary"
                size="sm"
                data-ds-exempt=""
                onPress={() => setDueDateError(dueDate === undefined)}
              >
                {t('button.saveMovement')}
              </Button>
            </div>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.empty')}</span>
            {/* the empty field: no text, the icon stays; its pick demos the
                sheet's default month (the current month, §3.4-4). It is
                OPTIONAL — after a pick the clear button appears (never at
                rest, per the 4.11 lesson). */}
            <DatePicker
              label={t('field.dueDate')}
              value={undefined}
              optional
              onChange={(next) => setDueDate(next)}
            />
          </div>
          {/* MICRO-ADMIN (أ): التاريخ المكتوب — DD/MM/YYYY والشرطات تكتب
              نفسها، والتقويم بضغطة واحدة. للحروف البعيدة (وثيقة تنتهي
              بعد خمس سنوات). */}
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.default')} · typed</span>
            <DatePicker
              typed
              label={t('field.dueDate')}
              value={typedDate}
              onChange={setTypedDate}
            />
          </div>
        </section>

        {/* ---- PartyPicker (§1.10): the form's party chooser ---- */}
        <section className="lab-section" id="party-picker">
          <h2 className="lab-title">{t('lab.h.partyPicker')}<span className="lab-tech">{t('title.partyPicker')}</span></h2>
          <p className="lab-note">{t('lab.partyPickerHint')}</p>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.default')}</span>
            {/* §1.10-10's data: the field starts empty; the sheet opens
                with the focused search, the rows (phone or debt lines),
                and the add row on a non-matching query. A pick chooses
                سلمى (or any row) — the field then shows the mark + name
                and the clear button (never at rest, the 4.11 lesson). */}
            <PartyPicker
              label={t('field.party')}
              value={saleParty}
              items={partyItems}
              onChange={setSaleParty}
              data-ds-check="party-picker"
            />
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.empty')}</span>
            {/* the supplier mode: the role word «مورداً» and the empty
                list's sentence — typing adds a supplier. */}
            <PartyPicker
              label={t('field.supplierParty')}
              mode="supplier"
              items={[]}
              value={undefined}
              onChange={setSaleParty}
            />
          </div>
        </section>

        {/* ---- FundPicker (addendum §3.5): the movement sheet's fund chooser ---- */}
        <section className="lab-section" id="fund-picker">
          <h2 className="lab-title">{t('lab.h.fundPicker')}<span className="lab-tech">{t('title.fundPicker')}</span></h2>
          <p className="lab-note">{t('lab.fundPickerHint')}</p>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('fundLab.chipsFund')}</span>
            {/* القرار المعتمد (المالك 2027-01-02): زران جنب بعضهما — «نقد»
                و«حساب» تحت كل واحد رصيده، كالمحاكي المنشور. أول عيّنة
                (الشكل المعتمد) والمختار «نقد». */}
            <FundPicker
              label={t('fundLab.fromFund')}
              items={fundItems}
              value={movementFund}
              direction="out"
              onChange={setMovementFund}
              data-ds-check="fund-picker"
            />
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('fundLab.oneFund')}</span>
            {/* ONE fund: the plain row «من: نقد» (criterion 1). */}
            <FundPicker
              label={t('fundLab.fromFund')}
              items={[fundItems[0]]}
              value="cash"
              direction="out"
            />
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">صندوق تحت الصفر</span>
            {/* Q08 (micro-r7/2/08 §9): نقد تحت الصفر — رصيد سالب أحمر بلا
                إشارة زائدة، والاختيار يعمل. */}
            <FundPicker
              label={t('fundLab.fromFund')}
              items={fundItems.map((fund) => (fund.value === 'cash' ? { ...fund, balance: '-4.120' } : fund))}
              value={movementFund}
              direction="out"
              onChange={setMovementFund}
            />
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.error')}</span>
            {/* جولة المكوّنات (31/12/2026، البند 3): الخطأ — لا صندوق مختار وسطر
                «اختر الصندوق»؛ والرصيد غير المعروف بلا سطر رصيد. */}
            <FundPicker label={t('fundLab.fromFund')} items={fundItems.map((fund) => ({ ...fund, balance: undefined }))} value={errFund} onChange={setErrFund} state={errFund === undefined ? 'error' : 'idle'} />
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.missing')}</span>
            <FundPicker
              label={t('fundLab.fromFund')}
              items={fundItems.map((fund) => (fund.value === 'bank' ? { ...fund, balance: undefined } : fund))}
              value={manyFund}
              direction="out"
              onChange={setManyFund}
            />
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('fundLab.transferPair')}</span>
            {/* the transfer pair: «من» rides the ONE-fund row (a real
                transfer leaves نقد) and «إلى» the two chips with the
                SOURCE fund disabled (criterion 2 — «هذا صندوق
                المصدر»). The pair stays STATIC during the scan: a live
                from-picker would move the disabled chip onto a chip the
                press scan collected as enabled (an honest no-op press). */}
            <div className="lab-garden">
              <FundPicker
                label={t('fundLab.fromFund')}
                items={[fundItems[0]]}
                value={transferFrom}
                direction="out"
              />
              <FundPicker
                label={t('fundLab.toFund')}
                items={fundItems.map((fund) => (
                  fund.value === 'cash' ? { ...fund, disabled: true } : fund
                ))}
                value={transferTo}
                direction="in"
                onChange={setTransferTo}
              />
            </div>
          </div>
          <div className="lab-row lab-row--full" data-lab-gallery-old="">
            <span className="lab-label">قديم — ثلاثة صناديق</span>
            {/* قديم: عيّنة ما قبل قرار الصندوقين (قرار 89) — صف التمرير
                (3+). تخفيها قاعدة «قديم» في المعرض. */}
            <FundPicker
              label={t('fundLab.fromFund')}
              items={oldFundItems}
              value={movementFund}
              direction="out"
              onChange={setMovementFund}
            />
          </div>
          <div className="lab-row lab-row--full" data-lab-gallery-old="">
            <span className="lab-label">قديم — خمسة صناديق</span>
            {/* قديم: عيّنة ما قبل قرار الصندوقين — حقل 5+. */}
            <FundPicker
              label={t('fundLab.fromFund')}
              items={manyFunds}
              value={manyFund}
              direction="out"
              onChange={setManyFund}
            />
          </div>
        </section>

        {/* ---- PhotoUploader (§1.11 + addendum §2.3): the display photos ---- */}
        <section className="lab-section" id="photo-uploader">
          <h2 className="lab-title">{t('lab.h.photoUploader')}<span className="lab-tech">{t('title.photoUploader')}</span></h2>
          <p className="lab-note">{t('lab.photoUploaderHint')}</p>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.default')}</span>
            {/* §1.11-10's data: 4 photos (the cover first, one failed, one
                uploading); the add tile opens the device picker; the more
                menu carries the reorders and the delete's ConfirmSheet. */}
            <PhotoUploader
              label={t('lab.h.photoUploader')}
              items={photos}
              onChange={setPhotos}
            />
          </div>
          <div className="lab-row lab-row--full" data-ds-check="photo-single">
            <span className="lab-label">{t('state.single')}</span>
            {/* أ4 (spec 3.1 §2.3.5): the driver's single photo — the 4:5 tile
                160 wide. The empty specimen carries the add tile with the two
                buttons under it («صوّر الآن» with capture=user, «اختر من
                الهاتف»); the resting specimen carries the photo with the one
                «غيّر الصورة». The uploading/failed/rejection states ride the
                tests (the 4.11 lesson: a resting retry/ pulse unmounts the
                demo when the scan presses it). */}
            <PhotoUploader
              label={t('photo.srSingle')}
              items={driverPhotos}
              onChange={setDriverPhotos}
              single
              data-ds-check="photo-single-photo"
            />
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.empty')}</span>
            {/* the empty single tile: the add tile + the two buttons */}
            <PhotoUploader
              label={t('photo.srSingle')}
              items={[]}
              onChange={() => undefined}
              single
              data-ds-check="photo-single-empty"
            />
          </div>
        </section>

        {/* ---- VoiceInput (§1.12 + addendum §2.13): Ask's voice input.
             52 (أمر المكتبة 2027-01-02): البوابة تعتمد عيّنة المختبر —
             «اضغط الميكروفون…» يفتح التسجيل فعلاً فتقاس الحالات — فصار
             القسم يركّب حديقة «اسأل» نفسها (المراحل كاملة)، مع فهرس
             القسم في SECTIONS أعلاه. ---- */}
        <section className="lab-section" id="voice-input">
          <h2 className="lab-title">{t('lab.h.voiceInput')}<span className="lab-tech">{t('title.voiceInput')}</span></h2>
          <p className="lab-note">{t('lab.voiceInputHint')}</p>
          <VoiceInputGarden />
        </section>

        {/* ---- SlideToConfirm (§1.13): the driver's confirm-by-slide ---- */}
        <section className="lab-section" id="slide-to-confirm">
          <h2 className="lab-title">{t('lab.h.slideToConfirm')}<span className="lab-tech">{t('title.slideToConfirm')}</span></h2>
          <p className="lab-note">{t('lab.slideToConfirmHint')}</p>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.default')}</span>
            {/* The flow is real: slide/hold/sheet → loading → done → back
                to idle, so the track always rests mounted (4.11 lesson);
                the busy and disabled states ride the tests and shots. */}
            <SlideToConfirm
              label={t('slide.delivered')}
              state={slideState}
              onChange={() => setSlideState('loading')}
              data-ds-check="slide-to-confirm"
            />
          </div>
        </section>

        {/* ---- PriceTierBuilder (§1.14): the market listing editor's tiers ---- */}
        <section className="lab-section" id="price-tier-builder">
          <h2 className="lab-title">{t('lab.h.priceTierBuilder')}<span className="lab-tech">{t('title.priceTierBuilder')}</span></h2>
          <p className="lab-note">{t('lab.priceTierBuilderHint')}</p>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.default')}</span>
            {/* §1.14-10's own data: the open «50 فما فوق» tail means NO add
                button here (criterion 2's consequence) — the row press
                opens the edit sheet with the header's delete. */}
            <PriceTierBuilder
              label={t('title.priceTierBuilder')}
              unit="عبوات"
              items={tierItems}
              onChange={setTierItems}
              data-ds-check="price-tier-builder"
            />
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('lab.h.priceTierBuilder')}</span>
            {/* A closed tail keeps the add button alive — the full flow:
                add → the locked «من» → save → the list normalizes. */}
            <PriceTierBuilder
              label={t('lab.h.priceTierBuilder')}
              unit="عبوات"
              items={tierItemsClosed}
              onChange={setTierItemsClosed}
            />
          </div>
        </section>

        {/* ---- KeyValueList (§1.15): the fixed detail pairs ---- */}
        <section className="lab-section" id="key-value-list">
          <h2 className="lab-title">{t('lab.h.keyValueList')}<span className="lab-tech">{t('title.keyValueList')}</span></h2>
          <p className="lab-note">{t('lab.keyValueListHint')}</p>
          {/* إصلاح 11 (02/01/2027): الشكل المعتمد أولًا — الاسم يمين
              والقيمة يسار (layout=inline، قرار R3/5) قبل الشكل المكدّس. */}
          {/* R3/5 (الوكيل الخامس، 1/1/2027): صف واحد — الاسم في الطرف
              والقيمة في الطرف المقابل وخط شعري بين الصفوف، داخل بطاقة
              Surface (نموذج design-kit/8-edit-movement ‏V01 ‎.sf/.ln:
              تفاصيل الحركة). البطاقة يركّبها التطبيق حول القائمة. */}
          <div className="lab-row lab-row--full" data-ds-check="key-value-inline">
            <span className="lab-label">صف واحد داخل بطاقة — layout=inline</span>
            <Surface>
              <KeyValueList
                layout="inline"
                items={[
                  { label: 'النوع', value: 'مصروف، مواد خام' },
                  { label: 'من', value: 'الكاش' },
                  { label: 'متى', value: '27/11/2026، 12:00 م' },
                  { label: 'ملاحظة', value: 'خيوط وأزرار' },
                ]}
              />
            </Surface>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.default')}</span>
            {/* §1.15-10's data: the phone, the region, the longest name
                (missing → «—»), and an amount through Money — the app
                composes the Well (23.21's allow-list). */}
            <Well>
              <KeyValueList
                items={[
                  { label: 'الهاتف', value: '079 123 4567' },
                  { label: 'المنطقة', value: 'طبربور' },
                  { label: 'أطول اسم' },
                  { label: 'المبلغ', value: <Money value="25" /> },
                ]}
                data-ds-check="key-value-list"
              />
            </Well>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.loading')}</span>
            <Well>
              <KeyValueList items={[]} state="loading" />
            </Well>
          </div>
        </section>

        {/* ---- DataTable (§1.16): the line-table table ---- */}
        <section className="lab-section" id="data-table">
          <h2 className="lab-title">{t('lab.h.dataTable')}<span className="lab-tech">{t('title.dataTable')}</span></h2>
          <p className="lab-note">{t('lab.dataTableHint')}</p>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.default')}</span>
            {/* §1.16-10: the 1.14 tiers — the numbers are the app's cells,
                the prices ride Money (23.22 hides them with the page). */}
            <DataTable
              label="شرائح السعر"
              items={[
                ['من كمية', 'إلى كمية', 'السعر'],
                [1, 9, <Money key="t1" value="2.500" />],
                [10, 49, <Money key="t2" value="2.250" />],
                [50, undefined, <Money key="t3" value="2" />],
              ]}
            />
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.scrollRow')}</span>
            {/* Wider than its container: the first column STICKS (23.16)
                and its END hairline rides the scroll — six real columns in
                a 288 box (320's content width) keep the glimpse visible. */}
            <div style={{ maxWidth: '288px' }}>
              <DataTable
                label="بنود طلب 1175"
                items={[
                  ['الصنف', 'الطرف', 'الكمية', 'الوحدة', 'السعر', 'الإجمالي'],
                  ['طحين أبيض 50 كغ', 'مخبز الأصيل', 12, 'كيس', <Money key="w1" value="27" />, <Money key="w2" value="324" />],
                  ['سكر ناعم', 'مخبز الأصيل', 30, 'كيس', <Money key="w3" value="31.500" />, <Money key="w4" value="945" />],
                  ['زيت دوار الشمس', 'مطعم النخيل', 6, 'كرتونة', <Money key="w5" value="42" />, <Money key="w6" value="252" />],
                ]}
              />
            </div>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.loading')}</span>
            <DataTable
              label="شرائح السعر"
              items={[['من كمية', 'إلى كمية', 'السعر']]}
              state="loading"
            />
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.empty')}</span>
            <DataTable label="شرائح السعر" items={[['من كمية', 'إلى كمية', 'السعر']]} state="empty" />
          </div>
        </section>

        {/* ---- Disclosure (§1.26): the secondary-content expander ---- */}
        <section className="lab-section" id="disclosure">
          <h2 className="lab-title">{t('lab.h.disclosure')}<span className="lab-tech">{t('title.disclosure')}</span></h2>
          <p className="lab-note">{t('lab.disclosureHint')}</p>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.default')}</span>
            {/* §1.26-10: «السجل» with the count 32 — the header a NAME,
                the content readable secondary lines. */}
            <div style={{ maxWidth: '328px' }}>
              <Disclosure
                label="السجل"
                caption="32"
                selected={disclosureOpen}
                onChange={setDisclosureOpen}
              >
                <p className="lab-note">حُذف البند من الطلب.</p>
                <p className="lab-note">وصل عرض سعر جديد من عمر الزعبي.</p>
                <p className="lab-note">ثمّت مهلة التسليم إلى غدًا.</p>
              </Disclosure>
            </div>
          </div>
          {/* R3/7 (الوكيل الخامس، 31/12/2026): بطاقة الأسئلة — الأسئلة في
              Surface density="list" واحدة بينها خطوط شعرية من قواعد السطح. */}
          <div className="lab-row lab-row--full">
            <span className="lab-label">بطاقة الأسئلة — Surface density=list</span>
            <div style={{ maxWidth: '328px', width: '100%' }}>
              <Surface density="list">
                {['كيف أسجّل بيعاً؟', 'زرون لم يدفع بعد، ماذا أفعل؟', 'ما معي ولا يساوي ما في مايكرو'].map((q, i) => (
                  <Disclosure key={q} label={q} selected={helpOpen === i} onChange={() => setHelpOpen(helpOpen === i ? -1 : i)}>
                    <p className="lab-note">اضغط «راجع فلوسك» ثم اختر الحركة، وستُعدَّل ما ملك وما عليك.</p>
                  </Disclosure>
                ))}
              </Surface>
            </div>
          </div>
        </section>

        {/* ---- ActivityLog (§1.18): the object event log ---- */}
        <section className="lab-section" id="activity-log">
          <h2 className="lab-title">{t('lab.h.activityLog')}<span className="lab-tech">{t('title.activityLog')}</span></h2>
          <p className="lab-note">{t('lab.activityLogHint')}</p>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.default')}</span>
            {/* §1.18-10's data: the offer with a real Money amount, the
                creation, the driver's proposal — seven events so the
                «السجل كاملاً» Disclosure carries two. */}
            <div style={{ maxWidth: '328px' }}>
              <ActivityLog
                items={[
                  { day: 'اليوم', text: <>عمر الزعبي أرسل عرض سعر <Money value="3" /></>, time: '9:40 ص' },
                  { day: 'اليوم', text: 'أنت أنشأت الطلب', time: '9:15 ص' },
                  { day: 'أمس', text: 'السائق اقترح إلغاء المهمة', time: '10:42 ص' },
                  { day: 'أمس', text: 'سلمى الحوراني أكدت الطلب', time: '4:00 م' },
                  { day: 'أمس', text: 'أنت عدّلت موعد التسليم', time: '12:30 م' },
                  { day: 'الجمعة 27/11/2026', text: 'أنت أضفت بندًا للطلب', time: '11:05 ص' },
                  { day: 'الجمعة 27/11/2026', text: 'الطلب نُقل إلى قيد التنفيذ', time: '2:00 م' },
                ]}
              />
            </div>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.loading')}</span>
            <div style={{ maxWidth: '328px' }}>
              <ActivityLog items={[]} state="loading" />
            </div>
          </div>
          {/* R3/5 (الوكيل الخامس، 1/1/2027): خط النقاط بالبطاقات — نقطة
              عند كل حدث وبطاقة بيضاء تحته (نموذج design-kit/8-edit-movement
              ‏V08 ‎.tl: النسخ السابقة). الصفوف داخل البطاقة من
              KeyValueList layout=inline. */}
          <div className="lab-row lab-row--full" data-ds-check="activity-cards">
            <span className="lab-label">خط النقاط بالبطاقات — layout=cards</span>
            <div style={{ maxWidth: '328px', width: '100%' }}>
              <ActivityLog
                layout="cards"
                items={[
                  {
                    time: 'الآن',
                    text: (
                      <KeyValueList
                        layout="inline"
                        items={[
                          { label: 'المبلغ', value: <Money value="9.500" direction="out" /> },
                          { label: 'من', value: 'الكاش' },
                        ]}
                      />
                    ),
                  },
                  {
                    time: 'قبل 27/11، 3:05 م',
                    text: (
                      <KeyValueList
                        layout="inline"
                        items={[{ label: 'المبلغ', value: <Money value="8.000" direction="out" /> }]}
                      />
                    ),
                  },
                  {
                    time: 'قبل 27/11، 12:40 م',
                    text: (
                      <KeyValueList
                        layout="inline"
                        items={[
                          { label: 'المبلغ', value: <Money value="7.000" direction="out" /> },
                          { label: 'من', value: 'الحساب' },
                        ]}
                      />
                    ),
                  },
                ]}
              />
            </div>
          </div>
          {/* R3 (DIAGNOSIS #106): dated day headers — the digits ride the
              shared LTR isolation, and every header rides visibly (three
              events, no Disclosure). */}
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.customRow')}</span>
            <div style={{ maxWidth: '328px' }}>
              <ActivityLog
                items={[
                  { day: 'الجمعة 27/11/2026', text: 'السائق استلم الحجز', time: '7:30 ص' },
                  { day: 'الجمعة 27/11/2026', text: 'أنت أكّدت الجلب', time: '9:05 ص' },
                  { day: 'السبت 28/11/2026', text: 'الطلب في الطريق', time: '11:40 ص' },
                ]}
              />
            </div>
          </div>
        </section>
        <section className="lab-section" id="linked-objects">
          <h2 className="lab-title">{t('lab.h.linkedObjects')}<span className="lab-tech">{t('title.linkedObjects')}</span></h2>
          <p className="lab-note">{t('lab.linkedObjectsHint')}</p>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.scrollRow')}</span>
            {/* The card form: the scrolling chips open their objects (the
                lab's mini detail sheet plays layer.sheet-2). */}
            <LinkedObjects items={linkedItems} onPress={(item) => setLinkedOpen(item)} />
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.default')}</span>
            {/* The sheet form: rows with their StatusBadges, the link
                button, and the full link/unlink flows. */}
            <LinkedObjects
              size="md"
              items={linkedItems}
              onPress={(item) => setLinkedOpen(item)}
              onChange={setLinkedItems}
              types={[
                { value: 'movement', label: 'حركة' },
                { value: 'debt', label: 'دين' },
                { value: 'delivery', label: 'توصيل' },
              ]}
              linkable={[
                { value: 'm1', mode: 'movement', leading: <OrderIcon size={16} />, label: 'حركة · دفعة كاش' },
                { value: 'm2', mode: 'movement', leading: <OrderIcon size={16} />, label: 'حركة · تحويل للصندوق' },
                { value: 'debt2', mode: 'debt', leading: <DebtIcon size={16} />, label: 'دين · عليك 20' },
                { value: 'debt3', mode: 'debt', leading: <DebtIcon size={16} />, label: 'دين · لك 15' },
                { value: 'd2', mode: 'delivery', leading: <NavDeliveryIcon size={16} />, label: 'توصيل · طلب مسار' },
                { value: 'd3', mode: 'delivery', leading: <NavDeliveryIcon size={16} />, label: 'توصيل · مهمة ثانية' },
                { value: 'd4', mode: 'delivery', leading: <NavDeliveryIcon size={16} />, label: 'توصيل · مهمة ثالثة' },
              ]}
            />
          </div>
        </section>

        {/* ---- ErrorState (§1.21): the fetch-failure state ---- */}
        <section className="lab-section" id="error-state">
          <h2 className="lab-title">{t('lab.h.errorState')}<span className="lab-tech">{t('title.errorState')}</span></h2>
          <p className="lab-note">{t('lab.errorStateHint')}</p>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.default')}</span>
            <div style={{ maxWidth: '328px' }}>
              {errorRecovered ? (
                <Surface>
                  <ObjectRow
                    label="طلب 1175"
                    caption="سلمى الحوراني"
                    trailing={<Money value="45" />}
                    onPress={() => setErrorRecovered(false)}
                  />
                </Surface>
              ) : (
                <ErrorState
                  label={t('errorState.offline')}
                  leading={errorBusy ? <DangerIcon size={24} /> : undefined}
                  state={errorBusy ? 'loading' : 'idle'}
                  onRetry={retry}
                />
              )}
            </div>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('errorState.updateFailed')}</span>
            {/* With previous data: the row STAYS and the neutral banner
                rides above it (criterion 1). */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: '328px' }}>
              <ErrorState caption={bannerStamp} state={bannerBusy ? 'loading' : 'idle'} onRetry={retryBanner} />
              <Surface>
                <ObjectRow
                  label="طلب 1175"
                  caption="سلمى الحوراني"
                  trailing={<Money value="45" />}
                />
              </Surface>
            </div>
          </div>
        </section>

        {/* ---- PermissionNotice (§1.22): the permission notice ---- */}
        <section className="lab-section" id="permission-notice">
          <h2 className="lab-title">{t('lab.h.permissionNotice')}<span className="lab-tech">{t('title.permissionNotice')}</span></h2>
          <p className="lab-note">{t('lab.permissionNoticeHint')}</p>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.default')}</span>
            {/* The Well of the anatomy rides inside a Surface (23.21) —
                §1.22-10's own data: a driver opening Finance. */}
            <Surface>
              <PermissionNotice />
            </Surface>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('role.driver')}</span>
            <Surface>
              <PermissionNotice label={t('lab.permissionDriver')} />
            </Surface>
          </div>
        </section>

        {/* ---- ObjectSheet (§1.19): the object details sheet ---- */}
        <section className="lab-section" id="object-sheet">
          <h2 className="lab-title">{t('lab.h.objectSheet')}<span className="lab-tech">{t('title.objectSheet')}</span></h2>
          <p className="lab-note">{t('lab.objectSheetHint')}</p>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.default')}</span>
            {/* §1.19-10's data: the row carries its own EntityMark — the
                shared element of the connected morph into the header. */}
            <Surface>
              <ObjectRow
                leading="سلمى الحوراني"
                label="طلب 1175"
                caption="سلمى الحوراني"
                value={<Money value="45" />}
                trailing={<StatusBadge tone="waiting" label="قادم" />}
                onPress={() => openObjectSheet('idle')}
              />
            </Surface>
          </div>
          {/* القسم 9ب (الوكيل الرابع، معرض المكوّنات): الورقة نفسها ساكنة
              داخل مسرح المختبر (إطار بحجم الهاتف، مثل عيّنات Sheet و
              ConfirmSheet) — فالمعرض يُظهر شكلها بلا ضغطة، والحي أعلاه
              يبقى لمَن يفحص الحالات. المحتوى والبيانات نفسها. */}
          <div className="lab-row lab-row--full" data-ds-check="object-sheet-specimen">
            <span className="lab-label">{t('state.default')}</span>
            <div className="lab-sheet-stage">
              <ObjectSheet
                label="طلب 1175 لسلمى الحوراني"
                leading={<EntityMark size="lg" value="سلمى الحوراني" />}
                value={<Money value="45" size="lg" />}
                trailing={<StatusBadge tone="waiting" label="قادم" />}
                onDismiss={() => setToastText(t('button.back'))}
                headerActions={
                  <IconButton label={t('lab.objectSheetMore')} onPress={() => setToastText(t('lab.objectSheetMore'))}>
                    <MoreIcon />
                  </IconButton>
                }
              >
                <LinkedObjects size="md" items={linkedItems} onPress={(item) => setToastText(typeof item.label === 'string' ? item.label : t('lab.linkedDetail'))} onChange={setLinkedItems} />
                <Surface>
                  <KeyValueList
                    items={[
                      { label: 'الزبون', value: 'سلمى الحوراني' },
                      { label: 'التسليم', value: 'اليوم 4:00 م' },
                      { label: 'الهاتف', value: '079 123 4567' },
                      { label: 'المنطقة', value: 'طبربور' },
                    ]}
                  />
                </Surface>
                <Surface>
                  <KeyValueList
                    items={[
                      { label: 'الدفعة المقدمة', value: <Money value="10" /> },
                      { label: 'طريقة الدفع', value: 'نقد' },
                    ]}
                  />
                </Surface>
                <ActivityLog
                  items={[
                    { day: 'اليوم', text: <>عمر الزعبي أرسل عرض سعر <Money value="3" /></>, time: '9:40 ص' },
                    { day: 'اليوم', text: 'أنت أنشأت الطلب', time: '9:15 ص' },
                    { day: 'أمس', text: 'سلمى الحوراني أكدت الطلب', time: '4:00 م' },
                  ]}
                />
                <ActionBar label={t('lab.objectSheetNext')} onPress={() => setToastText(t('toast.orderCompleted'))} />
              </ObjectSheet>
            </div>
          </div>
          <div className="lab-row">
            <span className="lab-label">{t('state.loading')}</span>
            <Button variant="secondary" size="sm" onPress={() => openObjectSheet('loading')}>{t('state.loading')}</Button>
            <span className="lab-label">{t('state.error')}</span>
            <Button variant="secondary" size="sm" onPress={() => openObjectSheet('error')}>{t('state.error')}</Button>
            <span className="lab-label">{t('state.locked')}</span>
            <Button variant="secondary" size="sm" onPress={() => openObjectSheet('locked')}>{t('state.locked')}</Button>
          </div>
        </section>

        {/* ---- GoogleSignInSlot (§1.25): Google's own button container ---- */}
        <section className="lab-section" id="google-sign-in-slot">
          <h2 className="lab-title">{t('lab.h.googleSlot')}<span className="lab-tech">{t('title.googleSlot')}</span></h2>
          <p className="lab-note">{t('lab.googleSlotHint')}</p>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.default')}</span>
            {/* The md (full) form — the state key walks loading → idle →
                busy → error; the retry REALLY runs (busy, then the button
                state returns). The lab has no network, so Google never
                draws — the skeleton is the honest idleless view. */}
            <div style={{ maxWidth: '328px', width: '100%' }}>
              <GoogleSignInSlot state={googleState} onRetry={retryGoogle} />
            </div>
            <Button variant="text" size="sm" onPress={cycleGoogle}>{t('state.loading')}</Button>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('lab.googleSlotBar')}</span>
            {/* The sm (bar) form as GuestShell's top bar will carry it. */}
            <GoogleSignInSlot size="sm" state={googleState} />
          </div>
        </section>


        {/* ---- NotificationCenter (§1.23 + micro-r4/1): the notifications sheet + the page ---- */}
        <section className="lab-section" id="notification-center">
          {/* ROUND-FIX القسم 5: مكوّن غير مستعمل — بديله NotificationsPage. */}
          <p className="lab-note">غير مستعمل في الشاشات المعتمدة — بديله <code>NotificationsPage</code>.</p>
          <h2 className="lab-title">{t('lab.h.notificationCenter')}<span className="lab-tech">{t('title.notificationCenter')}</span></h2>
          <p className="lab-note">{t('lab.notificationCenterHint')}</p>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.default')}</span>
            {/* The bell above opens the real center (its value derives
                from the same items — ق2). The state keys open the
                loading skeletons and the empty sentence; a row press
                opens the object as sheet-2 and marks it read — the dot
                extinguishes and the bell's count drops. */}
            <Surface>
              <ObjectRow
                leading={drivers[0]}
                label={t('notif.quoteArrived')}
                trailing={t('notif.timeAgo')}
                onPress={() => { setNotifState('idle'); setNotifOpen(true); }}
                data-ds-check="notification-row-opener"
              />
            </Surface>
          </div>
          <div className="lab-row">
            <span className="lab-label">{t('state.loading')}</span>
            <Button variant="secondary" size="sm" onPress={() => { setNotifState('loading'); setNotifOpen(true); }}>{t('state.loading')}</Button>
            <span className="lab-label">{t('state.empty')}</span>
            <Button variant="secondary" size="sm" onPress={() => { setNotifState('empty'); setNotifOpen(true); }}>{t('state.empty')}</Button>
          </div>
          {/* micro-r4/1 §1–§7 (دفعة 0.21.0) انتقل إلى مكوّنه الخاص
              NotificationsPage (قسمه أدناه) — خيار page حُذف من
              NotificationCenter معه. */}
        </section>

        {/* ---- NotificationsBell (micro-r5/2 §2.5): جرس العدّ ذو الرنّة ---- */}
        <section className="lab-section" id="notifications-bell">
          <h2 className="lab-title">{t('lab.h.notificationsBell')}<span className="lab-tech">{t('title.notificationsBell')}</span></h2>
          {/* العدد من 1 إلى 9 ثم «9+»، و«وصل إشعار» يزيد العدد فيرنّ
              الجرس مرة (motion.bell-swing من 14° تنازلياً)، والفتح
              يمسح العد. المفتاح arrivalKey: كل تغيير فيه يعيد الرنّة. */}
          <div className="lab-row lab-bar-stage" data-ds-check="notifications-bell">
            <span className="lab-label">{t('state.withCount')}</span>
            <NotificationsBell
              count={bellCount}
              arrivalKey={`a${bellArrival}`}
              label={bellCount > 0 ? t('sr.notificationsCount', { counted: String(bellCount) }) : t('sr.notifications')}
              onPress={() => setBellCount(0)}
            />
            <Button variant="secondary" size="sm" data-ds-exempt="" onClick={() => { setBellCount((v) => Math.min(12, v + 1)); setBellArrival((k) => k + 1); }}>{t('notifications.arrive')}</Button>
          </div>
        </section>

        {/* ---- NotificationBanner (micro-r5/2 §2.4): البطاقة النازلة ---- */}
        <section className="lab-section" id="notification-banner">
          <h2 className="lab-title">{t('lab.h.notificationBanner')}<span className="lab-tech">{t('title.notificationBanner')}</span></h2>
          <p className="lab-note">{t('lab.notificationBannerHint')}</p>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('notify.bannerDemo')}</span>
            <Button variant="secondary" size="sm" onClick={() => { setBannerGone(false); setBannerRound((r) => r + 1); }}>{t('notify.replayBanner')}</Button>
          </div>
          {/* المسرح: طبقة fixed داخل إطار بارتفاع 220 — البطاقة تنزل من
              أعلاه وتصعد بعد 5 ثوانٍ (أو بسحبها لأعلى — المسبار الخاص
              بها يقيس السحب والضغط). */}
          <div className="lab-banner-stage" data-ds-check="notification-banner" key={`banner-${bannerRound}`}>
            <NotificationBanner
              item={bannerItem}
              /* في المعرض تبقى البطاقة حتى يصل إليها المالك بالتمرير. */
              duration={view === 'gallery' ? 600000 : undefined}
              hidden={hidden}
              onOpen={() => setToastText(t('notif.quoteArrived'))}
              onDismiss={() => setBannerGone(true)}
            />
          </div>
          {/* البطاقة بمبلغ (عيب المبلغ — أمر المالك 26/12): مسرح مستقل
              باسم مختلف، كي يبقى مسرح القياس ضد النموذج هو الأول وحده. */}
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('notify.bannerAmountDemo')}</span>
            <Button variant="secondary" size="sm" onClick={() => { setBannerAmountGone(false); setBannerAmountRound((r) => r + 1); }}>{t('notify.replayBanner')}</Button>
          </div>
          <div className="lab-banner-amount-stage" data-ds-check="notification-banner-amount" key={`banner-amount-${bannerAmountRound}`}>
            <NotificationBanner
              item={bannerAmountItem}
              duration={view === 'gallery' ? 600000 : undefined}
              hidden={hidden}
              onOpen={() => setToastText(t('notif.quoteArrived'))}
              onDismiss={() => setBannerAmountGone(true)}
            />
          </div>
        </section>

        {/* ---- NotificationRow (micro-r5/2 §2.2): الصف بمشابهاته ---- */}
        <section className="lab-section" id="notification-row">
          <h2 className="lab-title">{t('lab.h.notificationRow')}<span className="lab-tech">{t('title.notificationRow')}</span></h2>
          <p className="lab-note">{t('lab.notificationRowHint')}</p>
          <div className="lab-row lab-row--full" data-ds-check="notification-row">
            <span className="lab-label">{t('state.waitingYou')}</span>
            <Surface>
              <ul className="lab-notification-rows">
                <NotificationRow
                  item={{
                    id: NOTIF_DEMO_IDS.rowOffer,
                    unread: true,
                    media: { kind: 'photo', src: DRIVER_PHOTO },
                    stamp: 'check',
                    text: ['وافق ', { name: 'عمر الزعبي' }, ' بسعر ', { amount: '4' }],
                    context: 'طحين أبيض 50 كغ · عمّان',
                    time: 'الآن',
                    due: 'ينتهي بعد 50 دقيقة',
                    actions: [
                      { id: NOTIF_DEMO_IDS.approve, text: ['وافق بـ ', { amount: '4' }], tone: 'main' as const },
                      { id: NOTIF_DEMO_IDS.reject, text: [t('notify.reject')], tone: 'quiet' as const },
                    ],
                  }}
                  hidden={hidden}
                  onOpen={() => setToastText(t('notif.quoteArrived'))}
                  onAction={() => setToastText(t('notify.pageApproved'))}
                />
              </ul>
            </Surface>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.decided')}</span>
            <Surface>
              <ul className="lab-notification-rows">
                <NotificationRow
                  item={{
                    id: NOTIF_DEMO_IDS.rowResult,
                    media: { kind: 'photo', src: DRIVER_PHOTO },
                    stamp: 'clock',
                    text: ['سلّم ', { name: 'يزن القضاة' }, ' الغرض'],
                    context: 'طلب 1198 · الرصيفة',
                    time: '1:15 م',
                    result: t('notify.pageAllFine'),
                  }}
                  onOpen={() => setToastText(t('notif.quoteArrived'))}
                />
              </ul>
            </Surface>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.gone')}</span>
            <Surface>
              <ul className="lab-notification-rows">
                <NotificationRow
                  item={{
                    id: NOTIF_DEMO_IDS.rowGone,
                    media: { kind: 'stack', src: [ENTITY_PHOTO_SM, DRIVER_PHOTO] },
                    text: ['وصلت دفعة من ', { name: 'رنا العبادي' }],
                    time: 'أمس 9:30 ص',
                    gone: true,
                  }}
                  onOpen={() => setToastText(t('notify.pageApproved'))}
                />
                <NotificationRow
                  item={{
                    id: NOTIF_DEMO_IDS.rowSystem,
                    media: { kind: 'icon', icon: 'flag' },
                    text: ['انتهت تعطلات الصيانة قبل موعدها'],
                    context: 'من الإدارة',
                    time: '24/11',
                  }}
                  onOpen={() => setToastText(t('notif.quoteArrived'))}
                />
              </ul>
            </Surface>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.returnedRow')}</span>
            <Button variant="secondary" size="sm" onClick={() => setPageReturned('row-gone')}>{t('state.returnedRow')}</Button>
            <Surface>
              <ul className="lab-notification-rows" key={pageReturned}>
                <NotificationRow
                  item={{
                    id: NOTIF_DEMO_IDS.rowGone,
                    media: { kind: 'stack', src: [ENTITY_PHOTO_SM, DRIVER_PHOTO] },
                    text: ['وصلت دفعة من ', { name: 'رنا العبادي' }],
                    time: 'أمس 9:30 ص',
                    gone: true,
                  }}
                  returned={pageReturned === 'row-gone'}
                  onOpen={() => setPageReturned(null)}
                />
              </ul>
            </Surface>
          </div>
        </section>

        {/* ---- NotificationsPage (micro-r5/2 §2.3): الصفحة بحالاتها ---- */}
        <section className="lab-section" id="notifications-page">
          <h2 className="lab-title">{t('lab.h.notificationsPage')}<span className="lab-tech">{t('title.notificationsPage')}</span></h2>
          <p className="lab-note">{t('lab.notificationsPageHint')}</p>
          <div className="lab-row">
            <span className="lab-label">{t('state.loading')}</span>
            <Button variant="secondary" size="sm" onClick={() => setNotifNewState('loading')}>{t('state.loading')}</Button>
            <span className="lab-label">{t('state.empty')}</span>
            <Button variant="secondary" size="sm" onClick={() => setNotifNewState('empty')}>{t('state.empty')}</Button>
            <span className="lab-label">{t('notify.noticeDemo')}</span>
            <Button variant="secondary" size="sm" onClick={() => setPageNotice((v) => !v)}>{t('notify.noticeDemo')}</Button>
            <span className="lab-label">{t('notify.pageReset')}</span>
            <Button variant="secondary" size="sm" onClick={() => { setNotifNewState('ready'); setPageRead({}); setPageReturned(null); setPageNotice(false); setPageRound((r) => r + 1); }}>{t('notify.pageReset')}</Button>
          </div>
          {/* المسرح: هاتف بارتفاع 520 — الصفحة كاملة: شريطها برجوعها
              وزر اسأل، ومجموعاتها الزمنية، وبطاقة الشبكة فوق القائمة،
              والفارغة برسم الجرس، والتحميل خمسة صفوف هيكل. */}
          {/* القرار في المختبر لا يُحسم بالضغط: الحسم يرفع الزرين من
              الصفحة فتفقدهم بوابة ds-states عيّنتهم (المسح قبل فحص
              التعطيل) — والقرار المحسوم مُعرض ساكناً في صف التوصيل
              بسطر نتيجته. الضغط هنا يقرأ الصف ويومض نتيجة في التوست:
              أثر مرئي حقيقي والعيّنة باقية. */}
          <div className="lab-notifications-page-stage" data-ds-check="notifications-page" key={pageRound}>
            <NotificationsPage
              title={t('sheet.notificationsTitle')}
              backLabel={t('button.back')}
              end={<AskButton onPress={() => setAskOpen(true)} />}
              state={notifNewState}
              groups={notifPageGroups}
              notices={pageNotice
                ? [{ id: NOTIF_DEMO_IDS.net, icon: 'wifi-slash', title: 'لا يوجد إنترنت', text: 'هذه آخر نسخة، 3:20 م. الأزرار تعمل حين يعود.', actionText: 'أعد المحاولة' }]
                : []}
              offline={pageNotice}
              hidden={hidden}
              loadingTitle={t('title.today')}
              emptyTitle={t('notify.emptyPage')}
              emptyText={t('notify.emptyDriver')}
              markAllText={t('notify.markAllRead')}
              newItemText={t('notify.newItem')}
              footer={t('notify.footerLine')}
              returnedId={pageReturned ?? undefined}
              onBack={() => setToastText(t('button.back'))}
              /* قانون المختبر: كل ضغطة تُغيّر ما يُرى — الصفوف المقروءة
                 لا تبدّل شيئاً بعد رجوعها فوراء، فالتوست الحي شاهد
                 الضغطة (المقروء وغير المقروء معاً). */
              onOpen={(id) => { setPageRead((r) => ({ ...r, [id]: true })); setPageReturned(id); setToastText(t('notify.pageOpened')); }}
              onAction={(id, actionId) => {
                setPageRead((r) => ({ ...r, [id]: true }));
                setToastText(actionId === NOTIF_DEMO_IDS.approve ? t('notify.pageApproved') : t('notify.reject'));
              }}
              onMarkAllRead={() => setToastText(t('notify.markAllRead'))}
              onNoticeAction={() => setPageNotice(false)}
            />
          </div>
        </section>

        {/* ---- PageSearch (micro-r5/2 §2.6): مربع اسم الصفحة الذي يكبر ---- */}
        <section className="lab-section" id="page-search">
          <h2 className="lab-title">{t('lab.h.pageSearch')}<span className="lab-tech">{t('title.pageSearch')}</span></h2>
          <p className="lab-note">{t('lab.pageSearchHint')}</p>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.default')}</span>
            {/* البند 19 (تدقيق 2/1/2027): المربع المعتمد كما في السوق الحقيقي —
                البحث الحي في السوق وحده: الكتابة تفلتر الإعلانات بجزئها المطابق
                عريضاً، وبلا نتائج «لا يوجد … في السوق» والأقسام تبقى، و«بحثت
                عنه» للسابقة وكل سطر فيه «✕»، وبعد «بحث» يعود المربع إلى اسمه
                وتحت الشريط شارة الكلمة بمعها العدد (§7) والمسح ضغطة عليها.
                زر القائمة يفتح لوحة الحساب المعتمدة (البند 20: لا قائمة
                جانبية غلط). الحقل موجود دائماً (B03)، وapplied يلوّن الحد. */}
            <div className="lab-search-page-stage" data-ds-check="page-search">
              <PageSearch
                title="السوق"
                prefix="ابحث في"
                openLabel="السوق. اضغط للبحث في السوق"
                inputLabel="ابحث في السوق"
                cancelText="إلغاء"
                clearLabel="امسح"
                open={searchOpen}
                value={searchValue}
                applied={searchApplied}
                start={<IconButton label="القائمة" aria-haspopup="dialog" onPress={() => setAccountOpen(true)}><MenuIcon /></IconButton>}
                end={<><NotificationsBell count={bellCount} arrivalKey={`a${bellArrival}`} label={t('sr.notifications')} onPress={() => setBellCount(0)} /><AskButton onPress={() => setAskOpen(true)} /></>}
                results={
                  searchValue.trim() ? (
                    pageSearchMatches.length ? (
                      <div className="lab-search-panel">
                        <p className="lab-search-panel-note">في السوق فقط</p>
                        <Surface>
                          {pageSearchMatches.map((listing) => (
                            <ObjectRow
                              key={listing}
                              label={pageSearchMark(listing)}
                              caption={suppliers[1]}
                              onPress={() => setToastText(listing)}
                            />
                          ))}
                        </Surface>
                      </div>
                    ) : (
                      <div className="lab-search-panel">
                        <p className="lab-search-panel-note">لا يوجد «{searchValue.trim()}» في السوق</p>
                        <p className="lab-search-panel-note">هذا البحث في هذه الصفحة فقط. جرّب كلمة أقصر.</p>
                        <Surface>
                          {guestCategories.map((c) => (
                            <ObjectRow key={c} label={c} onPress={() => setToastText(c)} />
                          ))}
                        </Surface>
                      </div>
                    )
                  ) : (
                    psRecents.length ? (
                      <div className="lab-search-panel">
                        <p className="lab-search-panel-note">بحثت عنه</p>
                        <Surface>
                          {psRecents.map((word) => (
                            <ObjectRow
                              key={word}
                              label={word}
                              trailing={(
                                <button
                                  type="button"
                                  className="lab-key"
                                  aria-label={`امسح ${word}`}
                                  onClick={(event) => { event.stopPropagation(); setPsRecents((list) => list.filter((x) => x !== word)); }}
                                >
                                  ✕
                                </button>
                              )}
                              onPress={() => { setSearchValue(word); }}
                            />
                          ))}
                        </Surface>
                      </div>
                    ) : (
                      <div className="lab-search-panel">
                        <p className="lab-search-panel-note">اكتب للبحث في السوق: المادة، أو المورّد</p>
                        <Surface>
                          {guestCategories.map((c) => (
                            <ObjectRow key={c} label={c} onPress={() => setToastText(c)} />
                          ))}
                        </Surface>
                      </div>
                    )
                  )
                }
                navigation={(
                  <nav className="lab-search-nav" aria-label={t('lab.variant.navigate')}>
                    <button type="button" onClick={() => setToastText(t('nav.market'))}>{t('nav.market')}</button>
                    <button type="button" onClick={() => setToastText(t('nav.finance'))}>{t('nav.finance')}</button>
                    <button type="button" onClick={() => setToastText(t('nav.orders'))}>{t('nav.orders')}</button>
                    <button type="button" onClick={() => setToastText(t('nav.delivery'))}>{t('nav.delivery')}</button>
                    <button type="button" onClick={() => setToastText(t('nav.todayLong'))}>{t('nav.todayLong')}</button>
                  </nav>
                )}
                onOpen={() => setSearchOpen(true)}
                onCancel={() => { setSearchOpen(false); setSearchApplied(false); setSearchValue(''); }}
                onValueChange={setSearchValue}
                onSubmit={(word) => {
                  const clean = word.trim();
                  if (!clean) return;
                  setSearchApplied(true);
                  setPsRecents((list) => [clean, ...list.filter((x) => x !== clean)].slice(0, 5));
                  setSearchOpen(false);
                }}
              >
                <div className="lab-search-page-body">
                  {searchApplied ? (
                    <FilterChips
                      layout="applied"
                      label="كلمة البحث المعتمدة"
                      leading={[{ value: 'word', label: searchValue.trim() }]}
                      value={['word']}
                      onChange={() => { setSearchApplied(false); setSearchValue(''); }}
                    />
                  ) : null}
                  <FilterChips
                    label={t('nav.market')}
                    leading={[
                      { value: 'all', label: t('button.all') },
                      { value: 'dresses', label: 'فساتين' },
                      { value: 'flour', label: 'طحين' },
                    ]}
                    value={pageSearchChips}
                    onChange={setPageSearchChips}
                  />
                  <Surface>
                    {(searchApplied && searchValue.trim() ? pageSearchMatches : marketListings).map((listing) => (
                      <ObjectRow key={listing} label={listing} onPress={() => setToastText(listing)} />
                    ))}
                  </Surface>
                </div>
              </PageSearch>
            </div>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">الزائر بلا حساب (§8): الحقل داخل الصفحة تحت الشريط، مكتوب فيه «ابحث في السوق» من البداية، والفتح صعود 60</span>
            {/* البند 19 (§8): بحث الزائر بالطريقة نفسها — placement="below"
                يضع المربع داخل الصفحة تحت شريط الزائر (الشعار و«ادخل»)،
                ويختفي الشريط عند الفتح، والحركة صعود 60 إلى مكان الشريط
                بالمدة والمنحنى نفسيهما. */}
            <div className="lab-search-page-stage" data-ds-check="page-search-guest">
              <PageSearch
                title="السوق"
                prefix="ابحث في"
                openLabel="السوق. اضغط للبحث في السوق"
                inputLabel="ابحث في السوق"
                cancelText="إلغاء"
                clearLabel="امسح"
                placement="below"
                open={guestSearchOpen}
                value={guestSearchValue}
                start={<IconButton label="القائمة" onPress={() => setToastText('القائمة')}><MenuIcon /></IconButton>}
                guestBar={(
                  <div className="lab-search-guest-bar">
                    <span className="mds-type-title-card">مايكرو</span>
                    <Button variant="text" onClick={() => setToastText('ادخل')}>ادخل</Button>
                  </div>
                )}
                results={guestSearchValue.trim() ? (
                  <div className="lab-search-panel">
                    <Surface>
                      {marketListings
                        .filter((listing) => listing.includes(guestSearchValue.trim()))
                        .map((listing) => (
                          <ObjectRow key={listing} label={listing} caption={suppliers[1]} onPress={() => setToastText(listing)} />
                        ))}
                    </Surface>
                  </div>
                ) : (
                  <div className="lab-search-panel">
                    <p className="lab-search-panel-note">اكتب للبحث في السوق: المادة، أو المورّد</p>
                  </div>
                )}
                onOpen={() => setGuestSearchOpen(true)}
                onCancel={() => { setGuestSearchOpen(false); setGuestSearchValue(''); }}
                onValueChange={setGuestSearchValue}
                onSubmit={(word) => setGuestSearchValue(word)}
              >
                <div className="lab-search-page-body">
                  <Surface>
                    {marketListings.map((listing) => (
                      <ObjectRow key={listing} label={listing} caption={suppliers[1]} onPress={() => setToastText(listing)} />
                    ))}
                  </Surface>
                </div>
              </PageSearch>
            </div>
          </div>
        </section>

        {/* ---- GuestShell (§1.24): the visitor's shell ---- */}
        <section className="lab-section" id="guest-shell">
          <h2 className="lab-title">{t('lab.h.guestShell')}<span className="lab-tech">{t('title.guestShell')}</span></h2>
          <p className="lab-note">{t('lab.guestShellHint')}</p>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.default')}</span>
            {/* The visitor's market screen (10.2(9) = 10.2(8) inside the
                shell): the search, the category chips, and the public
                listing rows — the price shows for the unsigned visitor
                (القرار 41). The bar: the SYMBOL
                alone at 28 (the brand rule — the full lockup is
                forbidden below 144 width) and Google's own bar slot.
                NO TabBar, no Ask, no bell. Scroll the content and the
                bar's hairline appears (23.16). */}
            <div className="lab-guest-stage">
              <GuestShell data-ds-check="guest-shell">
                <div className="lab-guest-gutter">
                  <SearchField label={t('lab.marketSearch')} value={guestQuery} onChange={setGuestQuery} />
                  <FilterChips
                    label={t('lab.marketCategories')}
                    leading={guestCategories.map((c) => ({ value: c, label: c }))}
                    value={guestCategory}
                    onChange={(next) => setGuestCategory(next.slice(-1))}
                  />
                  <Surface>
                    {marketListings.map((listing, i) => (
                      <ObjectRow
                        key={listing}
                        label={listing}
                        caption={suppliers[1]}
                        value={<Money value={marketListingPrices[i]} />}
                        onPress={() => setToastText(t('toast.signInToSee'))}
                      />
                    ))}
                  </Surface>
                </div>
              </GuestShell>
            </div>
          </div>
        </section>

        {/* ---- ObjectRow (BRIEF 23.4): the list row ---- */}
        <section className="lab-section" id="object-row">
          <h2 className="lab-title">{t('lab.h.objectRow')}<span className="lab-tech">{t('title.objectRow')}</span></h2>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.default')}</span>
            <Surface>
              <div data-ds-check="object-row">
                <ObjectRow
                  label={t('row.sampleTitle')}
                  caption={t('row.sampleCaption')}
                  value={<Money value="1,245.750" />}
                  trailing={t('row.sampleTime')}
                  onPress={() => setObjectOpen(true)}
                />
                <ObjectRow
                  label={t('row.sampleTitle')}
                  caption={t('row.sampleCaption')}
                  value={<Money value="1,250" />}
                  trailing={<StatusBadge tone="waiting" />}
                  onPress={() => setObjectOpen(true)}
                />
                <ObjectRow label={t('row.sampleTitle')} value="980" onPress={() => setObjectOpen(true)} />
              </div>
            </Surface>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.markLeadNode')}</span>
            <Surface>
              {/* DIAGNOSIS-PHONE #21 (the roles screen / project switcher):
                  the sim's exact specimen — an EntityMark NODE as `leading`.
                  The icon slot is content-sized (min 20), so the 44 mark
                  keeps layout.row-gap to the name instead of overflowing
                  into the title column. Press opens the same object sheet
                  (the lab-live contract: every interactive works). */}
              <ObjectRow
                label={projects[0] ?? t('row.sampleTitle')}
                caption={t('row.sampleCaption')}
                leading={<EntityMark value={projects[0] ?? t('row.sampleTitle')} />}
                onPress={() => setObjectOpen(true)}
              />
            </Surface>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">الصف الحالي (‏284 — K03) · وصفف بعلامة 64 وسطر واحد (‏280)</span>
            <Surface>
              {/* 284 (MICRO-PANEL-2.0 §2): الصف الحالي بخلفية brand-selected-bg
                  وعلامة ✓ من المضيف؛ والضغط عليه بلون الضغط المختار. */}
              <ObjectRow
                label={projects[0] ?? t('row.sampleTitle')}
                caption={t('row.sampleCaption')}
                leading={<EntityMark value={projects[0] ?? t('row.sampleTitle')} />}
                trailing={<SelectedIcon />}
                selected
                onPress={() => setObjectOpen(true)}
              />
              {/* 280: علامة 64 وسطر واحد — النص في وسط ارتفاع العلامة. */}
              <ObjectRow
                label={t('account.settingsProject')}
                leading={<EntityMark size="lg" value={projects[0] ?? t('row.sampleTitle')} />}
                onPress={() => setObjectOpen(true)}
              />
            </Surface>
          </div>
          {/* القرار 78(ج) (19/12/2026، بعد مراجعة 0.17.5 على هاتف المالك):
              الخط الشعري بين الصفوف في كل قوائم المكتبة — لا في
              Surface density="list" وحده. حديقة القياس قائمة عارية بلا
              سطح أصلاً: صفان بعلامة EntityMark (الخط يبدأ بعد العلامة
              عند بداية النص: 16 + 44 + 12) ثم صف ثالث أجرد (بلا علامة —
              الخط يبدأ عند نصه هو: 16) — لا خط فوق الأول ولا خط بعد
              الأخير. المسبار يقيس ::before محركين بخطي 100/200%. */}
          <div className="lab-row lab-row--full">
            <span className="lab-label">القرار 78ج — الخط الرفيع في قائمة بلا سطح (يبدأ بعد علامة الصف، ولا خط بعد آخر صف)</span>
            <div data-ds-check="list-divider-78">
              <ObjectRow
                label={t('row.sampleTitle')}
                caption={t('row.sampleCaption')}
                leading={<EntityMark value={t('row.sampleTitle')} />}
                value={<Money value="1,245.750" />}
                onPress={() => setObjectOpen(true)}
              />
              <ObjectRow
                label={t('row.sampleTitle')}
                caption={t('row.sampleCaption')}
                leading={<EntityMark value={t('row.sampleTitle')} />}
                value={<Money value="980" />}
                onPress={() => setObjectOpen(true)}
              />
              <ObjectRow
                label={t('row.sampleTitle')}
                caption={t('row.sampleCaption')}
                value="1,250"
                onPress={() => setObjectOpen(true)}
              />
            </div>
          </div>
          {/* (ج) تابع — نمط «القادمة» نفسه: صفوف ObjectRow داخل Surface
              عادية (بلا density="list") كما تلفها AgendaList — القاعدة
              المشتركة الجديدة هي التي ترسم لها الخط، لا قاعدة السطح. */}
          <div className="lab-row lab-row--full">
            <span className="lab-label">القرار 78ج — نفس الصفوف داخل Surface عادية (نمط «القادمة»)</span>
            <Surface data-ds-check="list-divider-78-surface">
              <ObjectRow
                label={t('row.sampleTitle')}
                caption={t('row.sampleCaption')}
                leading={<EntityMark value={t('row.sampleTitle')} />}
                value={<Money value="1,245.750" />}
                onPress={() => setObjectOpen(true)}
              />
              <ObjectRow
                label={t('row.sampleTitle')}
                caption={t('row.sampleCaption')}
                leading={<EntityMark value={t('row.sampleTitle')} />}
                value={<Money value="980" />}
                onPress={() => setObjectOpen(true)}
              />
            </Surface>
          </div>
          {/* القرار 78(د) (19/12/2026، بعد مراجعة 0.17.5 على هاتف
              المالك): صف الحركة يعرض التاريخ وحده — «والوقت يظهر في
              تفاصيل الحركة عند فتحها». حديقة القياس: صف بعلامة
              وتاريخ معزول في خانة الذيل (لا شيء من الوقت في الصف
              أصلاً)، وصف محفوظ بلا خط ذيل (لا خانة فارغة — عمود
              النهاية ينتهي عند المبلغ). المسبار يقيس النص والخانات
              محركين بخطي 100/200%. */}
          <div className="lab-row lab-row--full">
            <span className="lab-label">القرار 78د — صف الحركة بالتاريخ وحده (والوقت في التفاصيل عند الفتح)</span>
            <Surface data-ds-check="movement-row-78d">
              <MovementRow
                label="أبو محمد (بقالة النور)"
                caption="درج النقد"
                value="3.000"
                direction="out"
                time="الخميس 24/12"
                onPress={() => {}}
              />
              <MovementRow
                label="بيع لرنا العبادي"
                caption="حساب"
                value="25.000"
                direction="in"
                onPress={() => {}}
              />
            </Surface>
          </div>
          {/* القرار 85 §8-2 — عينة قياس المنسق (08ccf493، الصف الطويل
              132 والسليمة 72): الاسم الطويل ينكسر إلى سطرين والمبلغ
              والتاريخ يبقيان في عمودهما — لا نزول تحت النص. الصفوف
              الأربعة التي تستعمل القاعدة أو مثلها: الحركة والتحويل
              ورصيد الدين وبطاقة الدين. المسبار محركين بخطي 100/200%
              على عرضي 320 و360 (probe-money-longname-85.py). */}
          <div className="lab-row lab-row--full">
            <span className="lab-label">القرار 85 §8-2 — الاسم الطويل سطران والمبلغ في عموده (فحص المحركين)</span>
            <Surface data-ds-check="money-longname-85">
              <MovementRow
                label="توصيل قماش للمتعاونة — من المحفظة"
                caption="درج النقد"
                value="1,472.000"
                direction="out"
                time="الجمعة 27/11"
                onPress={() => {}}
              />
              <TransferRow
                from="درج النقد"
                to="الحساب البنكي الأردني"
                value="275.750"
                time="أمس 9:15 مساءً"
                onPress={() => {}}
              />
              <BalanceRow
                label="مؤسسة الخطيب للأقمشة والخيوط — فرع عبدون"
                caption="يستحق 25/11 · طلب 1178"
                amount="445.250"
                direction="out"
                onPress={() => {}}
              />
              <DebtCard
                label="مؤسسة الخطيب للأقمشة والخيوط — عمان"
                value="1,472.000"
                debt="you-owe"
                caption="يستحق 25/11/2026"
              />
              {/* البطاقة الواقعية (بيانات المحاكاة نفسها): المبلغ بجانب
                  الاسم دائماً عند 100% — هذا هو الفحص الصارم؛ السابقة
                  (مبلغ فوق 7 خانات) تُطبّق عليها قاعدة §2.4-6 الموثقة:
                  اللف تحت عند ضيق المساحة، بلا قصّ وبلا انهيار عمود الاسم. */}
              <DebtCard
                label="أبو محمد (بقالة النور)"
                value="12.500"
                debt="owed-to-you"
                caption="يستحق 25/11/2026"
                tone="overdue"
              />
            </Surface>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">أطول تعليق — عيّنة 200%</span>
            <Surface>
              {/* DIAGNOSIS-PHONE #13: the caption WRAPS when it cannot fit
                  (200%) instead of pushing the row past the screen — the
                  verify script (scripts/verify-diag13-14.py) proves zero
                  overflow and no clipping on this exact specimen at 200%
                  on both engines. */}
              <ObjectRow
                label={t('row.sampleTitle')}
                caption="توريد مواد ومعدات للمطبخ الرئيسي · طلب 1178 · 9:40 ص"
                trailing={t('row.sampleTime')}
                onPress={() => setObjectOpen(true)}
              />
            </Surface>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">أطول سطر نهاية — عيّنة 200%</span>
            <Surface>
              {/* DIAGNOSIS-PHONE #2's library decision (the #13 precedent
                  extended to the end column's secondary line): a LONG
                  trailing secondary text WRAPS under width pressure (320 /
                  200% font) instead of pushing the row past the viewport —
                  nothing gains an ellipsis (23.4 item 5 preserved), and the
                  money VALUE above keeps its nowrap discipline. The verify
                  script proves zero row overflow on this specimen at 200%
                  on both engines. */}
              <ObjectRow
                label={t('row.sampleTitle')}
                caption={t('row.sampleCaption')}
                value={<Money value="1,245.750" />}
                trailing="قبل التسوية بمصروف النقل المشترك · آخر تحديث 9:40 ص"
                onPress={() => setObjectOpen(true)}
              />
            </Surface>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.landed')}</span>
            <Surface>
              {/* 1.7 ت12: press replays the landing — the save closed its
                  sheet and the affected row settles here. */}
              <ObjectRow
                label={t('row.sampleTitle')}
                caption={t('row.sampleCaption')}
                value={<Money value="1,290.750" />}
                landed={rowLanded ? 'rare' : false}
                onPress={() => {
                  setRowLanded(false);
                  window.setTimeout(() => setRowLanded(true), 60);
                  setToastText(t('toast.movementSaved'));
                }}
              />
              {/* R3/4 + MICRO-PANEL-2.0 §8 (جولة الإصلاح 31/12/2026): دائرة
                  الفئة 36 بأيقونة Fill 20 بيضاء بثلاث نغمات (project وaccount
                  وapp)، مع الكثافة المدمجة density="tight" (64 بسطرين و56
                  بسطر — البند 269). الدوائر بالبكسل فثابتة على خط 200%. */}
              <ObjectRow
                label={t('row.sampleTitle')}
                caption={t('row.sampleCaption')}
                leadingTone="project"
                density="tight"
                leading={<ProjectsBadgeIcon weight="fill" size={20} />}
              />
              <ObjectRow
                label={t('row.sampleTitle')}
                caption={t('row.sampleCaption')}
                leadingTone="account"
                density="tight"
                leading={<ProfileIcon weight="fill" size={20} />}
              />
              <ObjectRow
                label={t('row.sampleTitle')}
                leadingTone="app"
                density="tight"
                leading={<ToolsCalcIcon weight="fill" size={20} />}
              />
              {/* S01 (micro-r7 4/03) والبند 276/5: دائرة neutral 40 والشرح
                  يلتف كاملاً بلا قصّ (سلوك المكتبة الافتراضي). */}
              <ObjectRow
                label={t('row.sampleTitle')}
                caption={t('row.sampleCaption')}
                leadingTone="neutral"
                leading={<InstallFillIcon size={20} />}
              />
              {/* البند 309: صف J03 («ليس عندك حساب Google؟») بالتركيب نفسه —
                  دائرة neutral والعنوان SlideName وسطر شرح. سطر العنوان
                  24 كالصف النصي، لا 31. */}
              <ObjectRow
                label={<SlideName>إن كنت تستعمل Gmail أو YouTube، فعندك حساب</SlideName>}
                caption="جرّب حساب هاتفك"
                leadingTone="neutral"
                leading={<InstallFillIcon size={20} />}
                data-ds-check="object-row-slide-name"
              />
              <ObjectRow
                label={<SlideName>جرّب حساب هاتفك</SlideName>}
                caption="إن كنت تستعمل Gmail أو YouTube، فعندك حساب"
                leadingTone="neutral"
                leading={<InstallFillIcon size={20} />}
                data-ds-check="object-row-slide-name"
              />
            </Surface>
          </div>
        </section>

        {/* ---- ObjectCard (BRIEF 4.1 + 23.24): the card anatomy ---- */}
        <section className="lab-section" id="object-card">
          <h2 className="lab-title">{t('lab.h.objectCard')}<span className="lab-tech">{t('title.objectCard')}</span></h2>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.withButton')}</span>
            <div style={{ display: 'grid', gridTemplateColumns: '280px', gap: 12 }}>
              <ObjectCard
                label="طلب 1175 — سلمى الحوراني"
                caption={t('row.sampleCaption')}
                value={<Money value="1,245.750" />}
                state={<StatusBadge tone="waiting" />}
                onPress={() => setObjectOpen(true)}
                data-ds-check="object-card"
              >
                {/* Rule 61 (و-2 item 21): visible text may repeat across
                    instances, the SR name carries the OBJECT — the exact
                    addendum example «سجّل دفعة، سلمى الحوراني». */}
                <Button
                  variant="secondary"
                  size="sm"
                  data-ds-exempt=""
                  aria-label={`${t('button.recordPayment')}، طلب 1175`}
                  onClick={() => setToastText(t('toast.movementSaved'))}
                >
                  {t('button.recordPayment')}
                </Button>
              </ObjectCard>
            </div>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.default')}</span>
            <div style={{ display: 'grid', gridTemplateColumns: '280px', gap: 12 }}>
              <ObjectCard label="صندوق النقد" value={<Money value="4,820" />} caption={t('row.sampleTime')} />
            </div>
          </div>
        </section>

        {/* ---- MICRO-R7 (الأساس، 06-rows §2): SlideName — الاسم الذي يمشي.
            سطر واحد دائماً: ما اتسع له سطره سكن، وما طال خفّ طرفه ومشى
            إلى آخره ثم رجع، واسم واحد يتحرك في الشاشة كلها (طابور
            lib/slide-name من الأعلى إلى الأسفل). لا أزرار هنا — الأقسام
            بعد لوحة التحكم بلا عناصر تفاعلية (قواعد البنية). ---- */}
        <section className="lab-section" id="slide-name">
          <h2 className="lab-title">{t('lab.h.slideName')}<span className="lab-tech">{t('title.slideName')}</span></h2>
          <p className="lab-note">{t('lab.slideNameHint')}</p>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.slideStatic')}</span>
            <div style={{ display: 'grid', gridTemplateColumns: '240px', gap: 4 }}>
              <SlideName className="mds-type-body-strong">خالد الزعبي</SlideName>
            </div>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.slideWalks')}</span>
            <div style={{ display: 'grid', gridTemplateColumns: '240px', gap: 4 }}>
              <SlideName className="mds-type-body-strong">عطور ومباخر وشموع معطرة بروائح العود والعنبر — إنتاج كانون الأول</SlideName>
            </div>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.slideEnglish')}</span>
            <div style={{ display: 'grid', gridTemplateColumns: '240px', gap: 4 }}>
              <SlideName className="mds-type-body-strong">Industrial and Commercial Glass Supplies Co.</SlideName>
            </div>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.slideQueue')}</span>
            <div style={{ display: 'grid', gridTemplateColumns: '240px', gap: 4 }}>
              <SlideName className="mds-type-body-strong">توزيعات وشموع معطرة بروائح شرقية فاخرة للضيافة</SlideName>
              <SlideName className="mds-type-body-strong">صناديق تغليف هدايا بمقاسات صغيرة ومتوسطة مع الشرائط</SlideName>
            </div>
          </div>
        </section>

        {/* ---- Metric + MetricSmall (BRIEF 9.3 + 23.8 on white) ---- */}
        <section className="lab-section" id="metric">
          <h2 className="lab-title">{t('lab.h.metric')}<span className="lab-tech">{t('title.metric')}</span></h2>
          <div className="lab-row lab-row--full" data-ds-check="bidi">
            <span className="lab-label">{t('state.withCents')}</span>
            <Surface>
              <Metric
                label={t('nav.finance')}
                value="1,245.750"
                trailing={t('money.unit')}
                direction={
                  <span style={{ color: 'var(--mds-color-status-done-fg)' }}>
                    <DeltaUpIcon />
                    <span>{t('metric.deltaHigher', { percent: '12%' })}</span>
                  </span>
                }
                debt={t('metric.sourceFrom', { counted: t('movement.counted') })}
                onDismiss={() => setSourceOpen(true)}
                data-ds-check="metric"
              />
            </Surface>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.loading')}</span>
            <Surface>
              <Metric label={t('nav.finance')} loading />
            </Surface>
          </div>
          {/* البند 191: قيمة عقدة — «المجموع لديه» في مبالغ السائقين:
              Money عقدة تحمل لونها ومعناها وإخفاءها بنفسها. */}
          <div className="lab-row lab-row--full" data-ds-check="metric-money-node">
            <span className="lab-label">{t('lab.metricMoneyNode')}</span>
            <Surface>
              <Metric
                label={t('lab.metricMoneyNodeLabel')}
                value={<Money value="980.000" direction="in" size="lg" />}
                debt={t('metric.sourceFrom', { counted: t('movement.counted') })}
                onDismiss={() => setSourceOpen(true)}
              />
            </Surface>
          </div>
        </section>
        <section className="lab-section" id="metric-small">
          <h2 className="lab-title">{t('lab.h.metricSmall')}<span className="lab-tech">{t('title.metricSmall')}</span></h2>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.default')}</span>
            <Surface>
              <MetricSmall
                label={t('nav.finance')}
                value="4,820"
                trailing={t('money.unit')}
                debt={t('metric.sourceFrom', { counted: t('movement.counted') })}
                onDismiss={() => setSourceOpen(true)}
                data-ds-check="metric-small"
              />
            </Surface>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.hidden')}</span>
            <Surface>
              {/* Batch-2 1.3: the metric reads the hidden context itself —
                  its value element carries data-ds-check="amount-hidden"
                  so ds-hidden-amounts verifies «•••• د» on both views. */}
              <AmountVisibilityProvider hidden>
                <MetricSmall
                  label={t('nav.finance')}
                  value="4,820"
                  trailing={t('money.unit')}
                  debt={t('metric.sourceFrom', { counted: t('movement.counted') })}
                  onDismiss={() => setSourceOpen(true)}
                />
              </AmountVisibilityProvider>
            </Surface>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.hidden')}</span>
            <Surface>
              {/* Batch-2 1.3: the metric reads the hidden context itself —
                  its value element carries data-ds-check="amount-hidden"
                  so ds-hidden-amounts verifies «•••• د» on both views. */}
              <AmountVisibilityProvider hidden>
                <MetricSmall
                  label={t('nav.finance')}
                  value="4,820"
                  trailing={t('money.unit')}
                />
              </AmountVisibilityProvider>
            </Surface>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.emptySection')}</span>
            <Surface>
              <MetricSmall label={t('nav.finance')} />
            </Surface>
          </div>
          {/* إصلاح 80 (02/01/2027): خيارات MICRO-ADMIN/B — الضغط والمقارنة
              والتعطيل وonRetry. البطاقة بلا Surface: هي نفسها الرابط عند
              الضغط (B/README: لا يُستعمل داخل Surface مع onPress). الفرق
              بالعدد لا بالنسبة، واللون للفرق وحده حين يقول التطبيق أي
              اتجاه خبر جيد — «إعلانات موقوفة» بلا لون. */}
          <div className="lab-row lab-row--full" data-ds-check="metric-small-admin">
            <span className="lab-label">ضغط ومقارنة فترتين — MICRO-ADMIN</span>
            <div className="mds-tile-grid">
              <MetricSmall
                label="مسجلون جدد"
                value="6"
                onPress={() => setToastText('قائمة المسجلين الجدد')}
                compare={{ label: 'آخر 7 أيام', value: 34, previousLabel: 'السبعة قبلها', previous: 26, better: 'more' }}
              />
              <MetricSmall
                label="إعلانات جديدة"
                value="11"
                onPress={() => setToastText('قائمة الإعلانات الجديدة')}
                compare={{ label: 'آخر 7 أيام', value: 58, previousLabel: 'السبعة قبلها', previous: 61, better: 'more' }}
              />
              <MetricSmall
                label="إعلانات موقوفة"
                value="2"
                onPress={() => setToastText('قائمة الإعلانات الموقوفة')}
                compare={{ label: 'آخر 7 أيام', value: 9, previousLabel: 'السبعة قبلها', previous: 5 }}
              />
            </div>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">مقارنة مبالغ — variant=money</span>
            <div className="mds-tile-grid">
              <MetricSmall
                label="مجموع أسعار الإعلانات الجديدة"
                value={<Money value="1284.750" size="lg" />}
                onPress={() => setToastText('قائمة الإعلانات الجديدة')}
                compare={{ label: 'آخر 7 أيام', value: '8420.500', previousLabel: 'السبعة قبلها', previous: '7965.250', better: 'more', variant: 'money' }}
              />
            </div>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.disabled')}</span>
            <div className="mds-tile-grid">
              <MetricSmall label="مسجلون جدد" value="0" onPress={() => {}} disabled />
              <MetricSmall label="إعلانات جديدة" value="0" onPress={() => {}} disabled compare={{ label: 'آخر 7 أيام', value: 3, previousLabel: 'السبعة قبلها', previous: 8 }} />
            </div>
          </div>
          <div className="lab-row lab-row--full">
            <span className="lab-label">فشل التحميل — أعد المحاولة</span>
            <div className="mds-tile-grid">
              <MetricSmall label="مسجلون جدد" onRetry={() => setToastText('أعد المحاولة')} />
            </div>
          </div>
        </section>

        {/* ---- Tile (BRIEF 23.9): the 2x2 Bento grid ---- */}
        <section className="lab-section" id="tile">
          <h2 className="lab-title">{t('lab.h.tile')}<span className="lab-tech">{t('title.tile')}</span></h2>
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('state.grid4')}</span>
            <div className="mds-tile-grid" data-ds-check="tile-grid">
              <Tile
                tone="start"
                label={t('nav.finance')}
                leading={<NavFinanceIcon size={20} />}
                draft={[8.2, 7.6, 8.9, 8.1, 9.4]}
                value="1,250"
                trailing={t('movement.in')}
                onPress={() => setToastText(t('nav.finance'))}
              />
              <Tile
                label={t('nav.orders')}
                leading={<NavOrdersIcon size={20} />}
                state
                value="4"
                trailing={t('badge.waiting')}
                onPress={() => setToastText(t('nav.orders'))}
              />
              <Tile
                label={t('nav.delivery')}
                leading={<NavDeliveryIcon size={20} />}
                value="2"
                trailing={t('movement.out')}
                onPress={() => setToastText(t('nav.delivery'))}
              />
              <Tile
                tone="end"
                label={t('nav.market')}
                leading={<NavMarketIcon size={20} />}
                value="72%"
                trailing={t('badge.done')}
                onPress={() => setToastText(t('nav.market'))}
              />
            </div>
          </div>
          {/* القرار 78(ب) (19/12/2026، بعد مراجعة 0.17.5 على هاتف المالك):
              الزاوية المميزة بموضع البلاط من الشبكة نفسها —
              corner="auto" يقرأ الموضع من mds-tile-grid: كل بلاطة
              زاويتها الخارجية فتقرأ الشبكة كلها مربعاً واحداً كبيراً
              بأربع زوايا خارجية مثل الشعار، والزوايا الداخلية عادية؛
              وفي عمود واحد (خط 200% عبر استعلام الحاوية: الأولى أعلى
              اليمين والأخيرة أسفل اليسار وما بينهما بلا زاوية مميزة).
              المسبار يقيس الأربع زوايا محركين على الخطين من هذه
              الحديقة نفسها (100% شبكة 2×2 و200% عمود واحد). */}
          <div className="lab-row lab-row--full">
            <span className="lab-label">القرار 78ب — corner="auto": الزاوية من موضع البلاط (2×2 على 100% وعمود واحد على 200%)</span>
            <div className="mds-tile-grid" data-ds-check="tile-auto-corners">
              <Tile
                corner="auto"
                label={t('nav.finance')}
                leading={<NavFinanceIcon size={20} />}
                draft={[8.2, 7.6, 8.9, 8.1, 9.4]}
                value="1,250"
                trailing={t('movement.in')}
                onPress={() => setToastText(t('nav.finance'))}
              />
              <Tile
                corner="auto"
                label={t('nav.orders')}
                leading={<NavOrdersIcon size={20} />}
                state
                value="4"
                trailing={t('badge.waiting')}
                onPress={() => setToastText(t('nav.orders'))}
              />
              <Tile
                corner="auto"
                label={t('nav.delivery')}
                leading={<NavDeliveryIcon size={20} />}
                value="2"
                trailing={t('movement.out')}
                onPress={() => setToastText(t('nav.delivery'))}
              />
              <Tile
                corner="auto"
                label={t('nav.market')}
                leading={<NavMarketIcon size={20} />}
                value="72%"
                trailing={t('badge.done')}
                onPress={() => setToastText(t('nav.market'))}
              />
            </div>
          </div>
          {/* القرار 79(أ)/ف8 (MICRO-POLISH-R2-1.0 §1): ارتفاع المحتوى —
              contentHeight يسقط الأرضية الثابتة 152 فلا فراغ مفروض،
              ومربعا الصف الواحد يأخذان ارتفاع الأطول (align-items:
              stretch مكتوبة في عقد الشبكة). بلطتان بلا وصف (سطران)
              وبلطتان بسطر وصف (ثلاثة) — كلها ارتفاع واحد في الصف،
              وأقصر من البلاطة الثابتة. القيم بالمبلغ الواحد 79ز. */}
          <div className="lab-row lab-row--full">
            <span className="lab-label">{t('lab.tileContentHeight')}</span>
            <div className="mds-tile-grid" data-ds-check="tile-height-content">
              <Tile
                corner="auto"
                contentHeight
                label={t('f.cash')}
                leading={<FundCashIcon size={20} />}
                value={<Money value="271.250" size="lg" />}
                onPress={() => setToastText(t('f.cash'))}
              />
              <Tile
                corner="auto"
                contentHeight
                label={getMoneyTexts().forYou}
                leading={<ArrowDownLeftIcon size={20} />}
                value={<Money value="82.500" size="lg" />}
                trailing={t('lab.tileAtCustomers')}
                onPress={() => setToastText(getMoneyTexts().forYou)}
              />
              <Tile
                corner="auto"
                contentHeight
                label={t('f.account')}
                leading={<FundBankIcon size={20} />}
                value={<Money value="327.250" size="lg" />}
                onPress={() => setToastText(t('f.account'))}
              />
              <Tile
                corner="auto"
                contentHeight
                label={getMoneyTexts().againstYou}
                leading={<ArrowUpRightIcon size={20} />}
                value={<Money value="1472" size="lg" />}
                trailing={t('lab.tileAtSuppliers')}
                onPress={() => setToastText(getMoneyTexts().againstYou)}
              />
            </div>
          </div>
          {/* القرار 88 (بطاقات «فلوسك» و«رصيدك» — MICRO-MONEY-TILES-1.0،
              اعتمده المالك 24/12 ضمن 0.20.0): حديقة البطاقات بحالات
              القسم 5 كلها. المبلغ عقدة Money بمقاس inherit (الشريط يملك
              الثلاثي §2) وفلس صغير §1، والدائرة من direction §6، وسطر
              الكلمة محجوز دائماً §1. */}
          <div className="lab-row lab-row--full" data-ds-check="money-tiles">
            <span className="lab-label">{t('lab.moneyTilesGrid')}</span>
            <div className="mds-tile-grid">
              <Tile
                align="center"
                amountBand="a"
                label={t('f.cash')}
                leading={<FundCashIcon />}
                value={<Money size="inherit" fils="small" value="271.250" />}
                trailing={t('lab.moneyTilesUnsaved')}
                onPress={() => setToastText(t('f.cash'))}
              />
              <Tile
                align="center"
                amountBand="a"
                label={t('f.account')}
                leading={<FundBankIcon />}
                value={<Money size="inherit" fils="small" value="327.250" />}
                onPress={() => setToastText(t('f.account'))}
              />
              <Tile
                align="center"
                amountBand="a"
                direction="in"
                label={getMoneyTexts().forYou}
                value={<Money size="inherit" fils="small" value="82.500" direction="in" srDebt="forYou" />}
                trailing={t('lab.tileAtCustomers')}
                onPress={() => setToastText(getMoneyTexts().forYou)}
              />
              <Tile
                align="center"
                amountBand="a"
                direction="out"
                label={getMoneyTexts().againstYou}
                value={<Money size="inherit" fils="small" value="1,472.000" direction="out" srDebt="againstYou" />}
                trailing={t('lab.tileAtSuppliers')}
                onPress={() => setToastText(getMoneyTexts().againstYou)}
              />
            </div>
          </div>
          {/* M02 «رصيدك» في «مشروعي الآن»: بلاطتان — «معك الآن» تفتح
              «المالية» و«لك» بشارة «متأخر واحد» مكان الكلمة (§3). */}
          <div className="lab-row lab-row--full" data-ds-check="money-tiles-balance">
            <span className="lab-label">{t('lab.moneyTilesBalance')}</span>
            <div className="mds-tile-grid">
              <Tile
                align="center"
                amountBand="a"
                label={t('balance.withYouNow')}
                leading={<FundWalletIcon />}
                value={<Money size="inherit" fils="small" value="595.500" />}
                trailing={t('balance.inFundsCounted', { counted: 3 })}
                onPress={() => setToastText(t('balance.withYouNow'))}
              />
              <Tile
                align="center"
                amountBand="a"
                direction="in"
                label={getMoneyTexts().forYou}
                value={<Money size="inherit" fils="small" value="82.500" direction="in" srDebt="forYou" />}
                status={<StatusBadge tone="waiting" label={t('debt.oneOverdue')} />}
                onPress={() => setToastText(getMoneyTexts().forYou)}
              />
            </div>
          </div>
          {/* القرار 89 (micro-r3-2/5-funds §2/F02): صندوق واحد — مكان
              الثاني إطار متقطع: البطاقة الشبح «أضف الحساب» بلا خلفية،
              حد 2 متقطع، والأيقونة والكلمة في الوسط، والبطاقة كلها
              الزر (لا زر منفصل للإضافة). */}
          <div className="lab-row lab-row--full" data-ds-check="money-tiles-empty">
            <span className="lab-label">{t('lab.moneyTilesEmpty')}</span>
            <div className="mds-tile-grid">
              <Tile
                align="center"
                corner="none"
                amountBand="a"
                label={t('f.cash')}
                leading={<FundCashIcon />}
                value={<Money size="inherit" fils="small" value="271.250" />}
                onPress={() => setToastText(t('f.cash'))}
              />
              <Tile
                align="center"
                corner="none"
                empty
                label={t('lab.fundsGhostWord')}
                leading={<PlusIcon />}
                trailing={t('lab.fundsGhostSub')}
                onPress={() => setToastText(t('lab.fundsGhostWord'))}
              />
            </div>
          </div>
          {/* M03 تحت الصفر: الرقم أحمر بـ«−» والشارة مكان الكلمة (§5). */}
          <div className="lab-row lab-row--full" data-ds-check="money-tiles-belowzero">
            <span className="lab-label">{t('lab.moneyTilesBelowZero')}</span>
            <div className="mds-tile-grid">
              <Tile
                align="center"
                amountBand="a"
                label={t('f.account')}
                leading={<FundBankIcon />}
                value={<Money size="inherit" fils="small" value="-3.000" />}
                status={<StatusBadge tone="problem" label={t('money.badgeBelowZero')} />}
                onPress={() => setToastText(t('f.account'))}
              />
              <Tile
                align="center"
                amountBand="a"
                direction="out"
                label={getMoneyTexts().againstYou}
                value={<Money size="inherit" fils="small" value="1,472.000" direction="out" srDebt="againstYou" />}
                trailing={t('lab.tileAtSuppliers')}
                onPress={() => setToastText(getMoneyTexts().againstYou)}
              />
            </div>
          </div>
          {/* M04 المبالغ مخفية: «••••»، والدائرتان رماديتان بشكلهما،
              وشارة «تحت الصفر» لا تُمرر أصلاً (§5 — مضيف الشارة يخطئ إن
              مررها مع الإخفاء كما تفعل الشاشات بـ!hidden). */}
          <div className="lab-row lab-row--full" data-ds-check="money-tiles-hidden">
            <span className="lab-label">{t('lab.moneyTilesHidden')}</span>
            <AmountVisibilityProvider hidden>
              <div className="mds-tile-grid">
                <Tile
                  align="center"
                  amountBand="a"
                  direction="in"
                  label={getMoneyTexts().forYou}
                  value={<Money size="inherit" fils="small" value="82.500" direction="in" srDebt="forYou" />}
                  trailing={t('lab.tileAtCustomers')}
                  onPress={() => setToastText(getMoneyTexts().forYou)}
                />
                <Tile
                  align="center"
                  amountBand="a"
                  direction="out"
                  label={getMoneyTexts().againstYou}
                  value={<Money size="inherit" fils="small" value="1,472.000" direction="out" srDebt="againstYou" />}
                  trailing={t('lab.tileAtSuppliers')}
                  onPress={() => setToastText(getMoneyTexts().againstYou)}
                />
              </div>
            </AmountVisibilityProvider>
          </div>
          {/* M05 رصيد غير معروف: «غير معروف» 18 مكان المبلغ و«اكتب رصيدك»
              تحته — لا صفر (§5). */}
          <div className="lab-row lab-row--full" data-ds-check="money-tiles-unknown">
            <span className="lab-label">{t('lab.moneyTilesUnknown')}</span>
            <div className="mds-tile-grid">
              <Tile
                align="center"
                amountBand="a"
                label={t('f.cash')}
                leading={<FundCashIcon />}
                value={<Money size="inherit" value={null} unknown="short" />}
                trailing={t('lab.moneyTilesWriteBalance')}
                onPress={() => setToastText(t('f.cash'))}
              />
              <Tile
                align="center"
                amountBand="a"
                label={t('f.account')}
                leading={<FundBankIcon />}
                value={<Money size="inherit" fils="small" value="327.250" />}
                onPress={() => setToastText(t('f.account'))}
              />
            </div>
          </div>
          {/* صفر معروف عادي، و«لا أحد عليه لك»: «0.000 د» بلا لون (§2.2/§5). */}
          <div className="lab-row lab-row--full" data-ds-check="money-tiles-zero">
            <span className="lab-label">{t('lab.moneyTilesZero')}</span>
            <div className="mds-tile-grid">
              <Tile
                align="center"
                amountBand="a"
                label={t('f.cash')}
                leading={<FundCashIcon />}
                value={<Money size="inherit" fils="small" value="0.000" />}
                onPress={() => setToastText(t('f.cash'))}
              />
              <Tile
                align="center"
                amountBand="a"
                direction="in"
                label={getMoneyTexts().forYou}
                value={<Money size="inherit" fils="small" value="0.000" direction="in" srDebt="forYou" />}
                trailing={t('lab.moneyTilesNoOne')}
                onPress={() => setToastText(getMoneyTexts().forYou)}
              />
            </div>
          </div>
          {/* تحميل: هيكل للمبلغ وحده — الاسم والأيقونة ظاهران (§5). */}
          <div className="lab-row lab-row--full" data-ds-check="money-tiles-loading">
            <span className="lab-label">{t('lab.moneyTilesLoading')}</span>
            <div className="mds-tile-grid">
              <Tile
                align="center"
                amountBand="a"
                label={t('f.cash')}
                leading={<FundCashIcon />}
                value={<Money size="inherit" value={null} state="loading" />}
                onPress={() => setToastText(t('f.cash'))}
              />
            </div>
          </div>
          {/* M07 أرقام كبيرة: الشريط c — الأربعة بحجم واحد يحدده أطولها
              («112,472.000 د» > 99,999)، والقبول «1,472.000 د» و«112,472.000
              د» داخل البطاقة على 360 و320 (§2/§7). */}
          <div className="lab-row lab-row--full" data-ds-check="money-tiles-big">
            <span className="lab-label">{t('lab.moneyTilesBig')}</span>
            <div className="mds-tile-grid">
              <Tile
                align="center"
                amountBand="c"
                label={t('f.cash')}
                leading={<FundCashIcon />}
                value={<Money size="inherit" fils="small" value="12,472.000" />}
                onPress={() => setToastText(t('f.cash'))}
              />
              <Tile
                align="center"
                amountBand="c"
                label={t('f.account')}
                leading={<FundBankIcon />}
                value={<Money size="inherit" fils="small" value="98,327.250" />}
                onPress={() => setToastText(t('f.account'))}
              />
              <Tile
                align="center"
                amountBand="c"
                direction="in"
                label={getMoneyTexts().forYou}
                value={<Money size="inherit" fils="small" value="11,472.000" direction="in" srDebt="forYou" />}
                trailing={t('lab.tileAtCustomers')}
                onPress={() => setToastText(getMoneyTexts().forYou)}
              />
              <Tile
                align="center"
                amountBand="c"
                direction="out"
                label={getMoneyTexts().againstYou}
                value={<Money size="inherit" fils="small" value="112,472.000" direction="out" srDebt="againstYou" />}
                trailing={t('lab.tileAtSuppliers')}
                onPress={() => setToastText(getMoneyTexts().againstYou)}
              />
            </div>
          </div>
          {/* MICRO-R7 (14-delivery §2): مربّعا التوصيل — الشكل الثاني
              layout="action" (V01): الغامق «احجز توصيلاً» بعلامة
              anchor، والمبالغ أبيض بمبلغ title-section وسطر العدد داخل
              المجموعة وسطر المتأخر بعده، والكلمة aria-label للزر.
              المبلغ في سطر المتأخر يمر عبر Money (لا نص مبلغ خام). */}
          <div className="lab-row lab-row--full" data-ds-check="tile-action">
            <span className="lab-label">{t('lab.h.tileAction')}</span>
            <div className="mds-tile-grid">
              <Tile
                layout="action"
                tone="anchor"
                label={t('tile.actionBook')}
                leading={<PickerSteeringIcon size={28} />}
                onPress={() => setToastText(t('tile.actionBook'))}
              />
              <Tile
                layout="action"
                label={t('tile.actionBalances')}
                value={<Money value="18" size="inherit" fils="small" direction="in" />}
                trailing={t('lab.tileActionAt3')}
                status={<>{t('lab.tileActionLate')} <Money value="6" /></>}
                onPress={() => setToastText(t('tile.actionBalances'))}
              />
            </div>
          </div>
          {/* V02: بلا مبالغ — الكلمة ظاهرة والسطر تحتها «لا شيء الآن»،
              وV04: سبع خانات فأكثر — --long يحفره المكوّن من خانات
              الصحيح فتنكسر الشبكة عموداً واحداً والرقم بحجمه. */}
          <div className="lab-row lab-row--full" data-ds-check="tile-action-empty">
            <span className="lab-label">{t('state.default')}</span>
            <div className="mds-tile-grid">
              <Tile
                layout="action"
                label={t('tile.actionBalances')}
                trailing={t('lab.tileActionNothing')}
                onPress={() => setToastText(t('tile.actionBalances'))}
              />
            </div>
            <div className="mds-tile-grid">
              <Tile
                layout="action"
                label={t('tile.actionBalances')}
                value={<Money value="1,892,750.250" size="inherit" fils="small" direction="in" />}
                trailing={t('lab.tileActionAt14')}
                onPress={() => setToastText(t('tile.actionBalances'))}
              />
            </div>
          </div>
          {/* V05: المبالغ مخفية — «•••• د» بعلامة ثابتة العرض فلا long
              مهما كثرت الخانات، والسطر «فيها متأخر» بلا رقم. */}
          <div className="lab-row lab-row--full" data-ds-check="tile-action-hidden">
            <span className="lab-label">{t('lab.moneyTilesHidden')}</span>
            <div className="mds-tile-grid">
              <AmountVisibilityProvider hidden>
                <Tile
                  layout="action"
                  label={t('tile.actionBalances')}
                  value={<Money value="1,892,750" size="inherit" fils="small" direction="in" />}
                  trailing={t('lab.tileActionAt3')}
                  status={t('lab.tileActionLateHidden')}
                  onPress={() => setToastText(t('tile.actionBalances'))}
                />
              </AmountVisibilityProvider>
            </div>
          </div>
        </section>
{/* ---- MA5 (PLAN-MANAGE): تركيب مانج — §4.1–4.12 من مكوّنات المرحلة 0–4 ---- */}
        <section className="lab-section" id="manage-operations">
          <h2 className="lab-title">{t('title.manageCompose')}<span className="lab-tech">MANAGE §4.1–4.12</span></h2>

          {/* 4.1 — ورقة النموذج: الحفظ بدورة ح40 داخل الزر، ثم الإغلاق
              والهبوط على الصف الفاتح (بلا Toast إطلاقًا — ق1). */}
          <div className="lab-row lab-row--full" data-ds-check="manage-form-sheet">
            <span className="lab-label">4.1 ورقة النموذج</span>
            <Surface>
              <ObjectRow
                label={t('op.expense')}
                caption={mangFormLanded ? `${t('saveState.saved')} · ${t('row.sampleTime')}` : t('row.sampleCaption')}
                landed={mangFormLanded ? 'frequent' : false}
                onPress={openMangForm}
              />
            </Surface>
          </div>

          {/* 4.2 — ورقة «عملية جديدة»: الصف بأربعة عناصر — مكان QuickActions
              (الوكيل الثاني) محفوظًا، والضغط على أي عنصر يفتح ورقة النموذج
              فوقها فعليًا (تُزال ورقة الاختيار من تحتها). */}
          <div className="lab-row lab-row--full" data-ds-check="manage-new-operation">
            <span className="lab-label">4.2 ورقة «عملية جديدة»</span>
            <Surface>
              <Button variant="secondary" onPress={() => setMangNewOpOpen(true)}>{t('a.new_operation')}</Button>
            </Surface>
          </div>

          {/* 4.3 — النافذة: ConfirmSheet كما هو — «تأكيد» أساسي ثم «رجوع» نصي. */}
          <div className="lab-row lab-row--full" data-ds-check="manage-confirm-window">
            <span className="lab-label">4.3 النافذة</span>
            <Surface>
              <Button variant="secondary" onPress={() => setMangConfirmOpen(true)}>{t('d.cancel_op')}</Button>
            </Surface>
          </div>

          {/* 4.5 + 4.6 — اختيار الصندوق ومصدر الدفع (صندوقان). */}
          <div className="lab-row lab-row--full" data-ds-check="manage-box-and-source">
            <span className="lab-label">4.5 و4.6 الصندوق ومصدر الدفع</span>
            <Surface>
              <SegmentedControl
                label={t('f.box')}
                leading={[
                  { value: 'cash', label: t('f.cash') },
                  { value: 'account', label: t('f.account') },
                ]}
                value={mangBox}
                onChange={setMangBox}
              />
              <Checkbox label={t('f.personal_money')} selected={mangPersonal} onChange={setMangPersonal} />
              <SegmentedControl
                label="مصدر الدفع"
                leading={[
                  { value: 'cash', label: t('f.cash') },
                  { value: 'account', label: t('f.account') },
                  { value: 'personal', label: t('f.personal_money') },
                ]}
                value={mangPaySource}
                onChange={setMangPaySource}
              />
            </Surface>
          </div>

          {/* 4.7 — رسالة الخطأ للنموذج كله: بانر problem مثبت أعلى المحتوى،
              والمدخلات تبقى (صفوف LedgerRow للحركات المطلوب تعديلها —
              مكانها محفوظ للوكيل الثاني). */}
          <div className="lab-row lab-row--full" data-ds-check="manage-form-error">
            <span className="lab-label">4.7 رسالة الخطأ</span>
            <div className="lab-banner-stage">
              <InlineBanner tone="offline" label={t('banner.offline')} />
              <Surface>
                <ManagePending component="LedgerRow — الحركات المطلوب تعديلها (E-CORRECTION-BREAKS-BALANCES)" />
              </Surface>
            </div>
          </div>

          {/* 4.8 — تاريخ التسليم المخطط: DateQuickChips (اليوم/غداً) بلا حد
              للمستقبل؛ الخيار الثالث يفتح DatePicker عند التطبيق. */}
          <div className="lab-row lab-row--full" data-ds-check="manage-planned-date">
            <span className="lab-label">4.8 تاريخ التسليم المخطط</span>
            <Surface>
              <DateQuickChips
                label={t('f.planned_date')}
                items={[
                  { value: '27/11/2026', label: t('a.today') },
                  { value: '28/11/2026', label: t('a.tomorrow') },
                ]}
                value={mangDate}
                onChange={setMangDate}
              />
            </Surface>
          </div>

          {/* 4.9 — المطابقة: صف الصندوق (المسجَّل + سؤالا مطابق/غير مطابق مع
              كشف «الموجود»)، ورأس الفرق الذي يتبدل بالسؤال، وقائمة الأسئلة،
              و«إنهاء» ثم نافذة النتيجة. */}
          <div className="lab-row lab-row--full" data-ds-check="manage-reconciliation">
            <span className="lab-label">4.9 مطابقة الرصيد</span>
            <Surface>
              <span className="lab-name">{t('f.cash')}</span>
              <Well>
                <KeyValueList items={[{ label: t('r.recorded'), value: <Money value="271.250" /> }]} />
              </Well>
              <Radio
                label={t('f.box')}
                items={[
                  { value: 'match', label: t('r.match') },
                  { value: 'mismatch', label: t('r.mismatch_short'), reveal: <AmountField label={t('r.found')} allowZero /> },
                ]}
                value={mangRecon}
                onChange={setMangRecon}
              />
            </Surface>
            <Surface>
              <span className="lab-name">{t('f.cash')}</span>
              <span className="lab-note">
                {mangRecon === 'mismatch' ? (
                  <>{t('r.diff_less').split('{amount}')[0]}<Money value="3.500" /></>
                ) : (
                  t('r.match')
                )}
              </span>
            </Surface>
            <Surface>
              <ObjectRow label="درج النقد الرئيسي؟" caption={t('row.sampleCaption')} onPress={() => setToastText(t('r.all_places'))} />
              <ObjectRow label="خزنة المنزل؟" caption={t('row.sampleCaption')} onPress={() => setToastText(t('r.all_places'))} />
              <span className="lab-note">{t('r.all_places')}</span>
            </Surface>
            {/* the finish bar rides the lab's bar stage — an ActionBar is
                position: fixed and would float over the whole catalog
                (the lab-bar-stage pattern makes it static in its frame) */}
            <div className="lab-bar-stage">
              <ActionBar label={t('r.finish')} onPress={() => setMangReconDone(true)} leading />
            </div>
          </div>

          {/* 4.10 — المنتجات: القائمة (السطر الثاني سعران عبر Money) والمؤرشفة
              داخل Disclosure، والمحرر ورقة كاملة بمكوّناته (السطر عمودي عند
              200%). */}
          <div className="lab-row lab-row--full" data-ds-check="manage-products">
            <span className="lab-label">4.10 المنتجات</span>
            <Section label={t('s.products')} caption={3}>
              <Surface>
                <ObjectRow
                  label="قميص رسمي"
                  caption={<>{t('f.unit_price')} <Money value="35" /> · {t('f.unit_cost')} <Money value="4" /></>}
                  onPress={() => setMangProductsOpen(true)}
                />
                <ObjectRow
                  label="قماش ساتان، لفّة"
                  caption={<>{t('f.unit_price')} <Money value="12.500" /> · {t('f.unit_cost')} <Money value="8" /></>}
                  onPress={() => setMangProductsOpen(true)}
                />
                <Disclosure label={t('t.archived_section')} caption="1" selected={mangArchived} onChange={setMangArchived}>
                  <ObjectRow
                    label="ستائر محل"
                    caption={<>{t('f.unit_price')} <Money value="4.800" /> · {t('f.unit_cost')} <Money value="3" /></>}
                    onPress={() => setMangProductsOpen(true)}
                  />
                </Disclosure>
              </Surface>
            </Section>
          </div>

          {/* 4.11 — تعديل البند: الوصف (NameField — مكان الوكيل الثاني)،
              والكمية الكسرية بوحدتها، والسعر، والتعديل لهذا الطلب فقط،
              و«حذف البند» الخطر. */}
          <div className="lab-row lab-row--full" data-ds-check="manage-line-editor">
            <span className="lab-label">4.11 تعديل البند</span>
            <Surface>
              <Button variant="secondary" onPress={() => setMangLineOpen(true)}>{t('a.edit')}</Button>
            </Surface>
          </div>

          {/* 4.12 — مؤشر المدفوع (قالب l.paid_of والمبلغان Money) والربح
              المتوقع في KeyValueList. */}
          <div className="lab-row lab-row--full" data-ds-check="manage-paid-gauge">
            <span className="lab-label">4.12 مؤشر المدفوع والربح المتوقع</span>
            <Surface>
              {(() => {
                const [pre, rest] = t('l.paid_of').split('{X}');
                const [mid] = rest.split('{Y}');
                return (
                  <ObjectRow
                    label={parties[0]}
                    caption={<>{pre}<Money value="45" />{mid}<Money value="120" /></>}
                    trailing={t('row.sampleTime')}
                  />
                );
              })()}
              <Well>
                <KeyValueList items={[{ label: t('l.expected_profit'), value: <Money value="75" /> }]} />
              </Well>
            </Surface>
          </div>

          {/* --- الأوراق (4.1 و4.2 و4.11) ونافذتا (4.3 و4.9) --- */}
          {mangFormOpen ? (
            <Sheet size="full" label={t('op.expense')} onDismiss={() => setMangFormOpen(false)}>
              <AmountField label={t('f.amount')} />
              <TextField label={t('f.customer')} placeholder={parties[0]} />
              <SegmentedControl
                label={t('f.box')}
                leading={[
                  { value: 'cash', label: t('f.cash') },
                  { value: 'account', label: t('f.account') },
                ]}
                value={mangBox}
                onChange={setMangBox}
              />
              <ManagePending component="DateLine — تاريخ السطر" />
              {mangMoreShown ? (
                <>
                  <TextField label={t('f.note')} />
                  <TextField label={t('kv.phone')} placeholder={t('placeholder.phone')} />
                </>
              ) : (
                <Button variant="text" onPress={() => setMangMoreShown(true)}>
                  <ExpandIcon size={20} /> {t('a.show_more')}
                </Button>
              )}
              <SaveState saveState={mangFormSave === 'sending' ? 'sending' : mangFormSave === 'saved' ? 'saved' : 'draft'} />
              <ActionBar
                label={t('a.save')}
                saveState={mangFormSave}
                onSaveShown={() => {
                  setMangFormOpen(false);
                  setMangFormLanded(true);
                  setMangFormSave('idle');
                }}
                onPress={() => {
                  setMangFormSave('sending');
                  window.setTimeout(() => setMangFormSave('saved'), 450);
                }}
                leading
              />
            </Sheet>
          ) : null}
          {mangNewOpOpen ? (
            <Sheet size="auto" label={t('a.new_operation')} onDismiss={() => setMangNewOpOpen(false)}>
              {[t('qa.sale'), t('qa.collect_pay'), t('qa.expense'), t('qa.owner')].map((label) => (
                <ManagePending key={label} component={`QuickActions — ${label}`} onPress={openMangForm} />
              ))}
            </Sheet>
          ) : null}
          {mangConfirmOpen ? (
            <ConfirmSheet
              label={t('d.cancel_op')}
              caption={t('d.cancel_op')}
              value={t('a.confirm')}
              onPress={() => setMangConfirmOpen(false)}
              onDismiss={() => setMangConfirmOpen(false)}
            />
          ) : null}
          {mangReconDone ? (
            <ConfirmSheet
              label={t('d.recon_done')}
              caption={t('r.all_places')}
              value={t('a.ok')}
              onPress={() => setMangReconDone(false)}
              onDismiss={() => setMangReconDone(false)}
            />
          ) : null}
          {mangProductsOpen ? (
            <Sheet size="full" label={t('s.products')} onDismiss={() => setMangProductsOpen(false)}>
              <TextField label={t('f.name')} defaultValue="قميص رسمي" />
              <AmountField label={t('f.unit_price')} />
              <TextField label={t('f.unit_label')} defaultValue="قطعة" />
              <span className="lab-name">{t('f.component_name')}</span>
              {mangComponents.map((c, i) => (
                <div key={`${c.name}-${i}`} className="lab-component-row">
                  <TextField label={t('f.component_name')} defaultValue={c.name} />
                  <AmountField label={t('f.component_cost')} className="lab-component-cost" />
                  <IconButton
                    label={`${t('a.delete_line')}، ${c.name}`}
                    onPress={() => setMangComponents((cs) => cs.filter((_, j) => j !== i))}
                  >
                    <TrashIcon size={20} />
                  </IconButton>
                </div>
              ))}
              <Button variant="text" onPress={() => setMangComponents((cs) => [...cs, { name: 'مكوّن جديد', cost: '1' }])}>
                <PlusIcon size={20} /> {t('a.add_component')}
              </Button>
              <ActionBar
                label={t('a.save')}
                caption={t('t.archived_section')}
                onRetry={() => setMangConfirmOpen(true)}
                onPress={() => setMangProductsOpen(false)}
                leading
              />
            </Sheet>
          ) : null}
          {mangLineOpen ? (
            <Sheet size="full" label={t('a.edit')} onDismiss={() => setMangLineOpen(false)}>
              <ManagePending component="NameField — اسم المنتج أو الوصف" note={t('t.line_search')} />
              <QuantityStepper label={t('f.quantity')} value={mangQty} onChange={setMangQty} fractional unit="م" />
              <AmountField label={t('f.unit_price')} />
              <span className="lab-note">{t('l.line_only_this')}</span>
              <Button variant="danger" onPress={() => setMangLineOpen(false)}>{t('a.delete_line')}</Button>
            </Sheet>
          ) : null}
        </section>


        {/* The demo sheets render BEFORE the domains wing in the catalog
             DOM (they are fixed overlays — visual order unchanged): the
             23.2 press scan walks in DOM order, so every sheet's own
             buttons (including its close) are pressed and settled before
             the domain sections, and a sheet one of the earlier specimens
             opened can never swallow the domain presses below it. */}
        {demoSheets}
        {/* أ16: the live side panel rides HERE for the same reason — a
            fixed overlay needs an untransformed containing block (the
            lab sections themselves carry transforms), exactly the demo
            sheets' discipline. Its DOM order keeps its own buttons
            settled before the domains wing too. */}
        {/* ج7 (§5.3): the driver density wraps the PANEL itself too (the
            overlay rides at the page level for its untransformed
            containing block — the a16 discipline — so the provider wrap
            rides here, with the same toggle that wraps the screen
            above): every motion duration ×0.75 under it. */}
        {accountDriverDensity ? (
          <DensityProvider density="large">
            {accountLivePanel}
          </DensityProvider>
        ) : accountLivePanel}
        {/* ---- Domains (plan B, stage 5): one rendering block, the
             sections themselves live in ds/lab/src/domains/ ---- */}
        {domainSections.filter((sec) => sec.id !== 'voice-input').map((sec) => (
          <section className="lab-section" id={sec.id} key={sec.id}>
            {sec.content}
          </section>
        ))}

        </main>
      </div>
      </ComponentGallery>
      )}
    </AmountVisibilityProvider>
  );
}


/**
 * LabTileFoldGarden — MICRO-ORDERS-CALENDAR-1.0 Part B, LIVE (ب1–ب5): the
 * page-scroll fold inside a scroller of the lab's own. The grid stays
 * sticky under the month row; the day title sticks under the folded band;
 * the page's own scroll (the scroller here) drives the fold through the
 * library's useMonthFold engine — the same wiring the orders screen
 * rides. The month step follows ج3 (the 1st of the target month, or today
 * when the target IS the current month), and the week step rides ±7 days.
 */
/* إصلاح 80 (02/01/2027): MICRO-ADMIN/B — صفحة RecordTable في المختبر
 * (ملاحظة التركيب الرابعة في APPROVAL.md). البيانات من أمثلة B نفسها
 * (examples.tsx): جدول الإعلانات (أرقام وترتيب و«حمّل المزيد»)، وجدول
 * الناس (تواريخ وحالات)، والفراغ. المفاتيح تُدار هنا — الترتيب حقيقي
 * باللمس، والفتح يحدد الصف. */
function RecordTableGarden({ onSay }: { onSay: (s: string) => void }) {
  const [sort, setSort] = useState<{ key: string; direction: 'asc' | 'desc' }>({ key: 'views', direction: 'desc' });
  const [open, setOpen] = useState('');
  const [more, setMore] = useState<'idle' | 'loading' | 'error'>('idle');
  const [grown, setGrown] = useState(false);
  const L = (n: number) => <bdi dir="ltr">{n.toLocaleString('en-US')}</bdi>;
  const ok = <StatusBadge tone="done" label="نشط" />;
  const off = <StatusBadge tone="problem" label="موقوف" />;
  const adsCols = [
    { key: 'title', label: 'الإعلان', phone: 'title' },
    { key: 'cat', label: 'القسم', phone: 'detail' },
    { key: 'price', label: 'السعر', variant: 'number', sortable: true, phone: 'value' },
    { key: 'views', label: 'المشاهدات', variant: 'number', sortable: true, phone: 'note', phoneLabel: true },
    { key: 'taps', label: 'ضغطات التواصل', variant: 'number', sortable: true },
  ] as const;
  const ads = [
    { id: '1', cells: { title: 'كراتين شحن مقوّاة', cat: 'التغليف', price: <Money value="0.420" size="md" />, views: L(1284), taps: L(63) } },
    { id: '2', cells: { title: 'أكواب ورقية بغطاء', cat: 'التغليف', price: <Money value="0.045" size="md" />, views: L(912), taps: L(41) } },
    { id: '3', cells: { title: 'قوالب كيك ورقية', cat: 'المطبخ', price: <Money value="2.750" size="md" />, views: L(388), taps: L(12) } },
    { id: '4', cells: { title: 'لفائف تغليف شفافة', cat: 'التغليف', price: <Money value="6.900" size="md" />, views: L(204), taps: L(9) } },
  ];
  const peopleCols = [
    { key: 'name', label: 'الاسم', sortable: true, phone: 'title' },
    { key: 'role', label: 'الدور', phone: 'detail' },
    { key: 'state', label: 'الحالة', phone: 'value' },
    { key: 'login', label: 'آخر تسجيل دخول', variant: 'date', sortable: true, phone: 'note' },
    { key: 'since', label: 'سجّل في', variant: 'date', sortable: true },
  ] as const;
  const people = [
    { id: '1', cells: { name: 'سامر الحسن', role: 'صاحب مشروع ومورّد', state: ok, login: '30/12/2026', since: '14/09/2026' } },
    { id: '2', cells: { name: 'هالة النعيمي', role: 'صاحبة مشروع', state: ok, login: '30/12/2026', since: '02/11/2026' } },
    { id: '3', cells: { name: 'وليد الشريف', role: 'مورّد', state: off, login: '18/12/2026', since: '21/08/2026' } },
    { id: '4', cells: { name: 'رغد الصالح', role: 'صاحبة مشروع', state: ok, login: null, since: '30/12/2026' } },
  ];
  return (
    <div>
      <div className="lab-row lab-row--full" data-ds-check="record-table">
        <span className="lab-label">جدول الإعلانات — ترتيب و«حمّل المزيد»</span>
        <Surface>
          <RecordTable
            label="الإعلانات"
            columns={adsCols}
            items={ads}
            emptyLabel="لا إعلانات تطابق هذا البحث."
            onOpen={(id: string | number) => { setOpen(String(id)); onSay(`سجل: ${String(id)}`); }}
            sort={sort}
            onSort={setSort}
            total="100+"
            more={grown ? undefined : {
              state: more,
              onPress: () => {
                setMore('loading');
                window.setTimeout(() => { setGrown(true); setMore('idle'); }, 900);
              },
            }}
          />
        </Surface>
      </div>
      <div className="lab-row lab-row--full">
        <span className="lab-label">جدول الناس — تواريخ وحالات</span>
        <Surface>
          <RecordTable
            label="الناس"
            columns={peopleCols}
            items={people.map((p) => ({ ...p, selected: p.id === open }))}
            emptyLabel="لا أحد يطابق هذه الفلاتر."
            onOpen={(id: string | number) => { setOpen(String(id)); onSay(`شخص: ${String(id)}`); }}
            sort={{ key: 'login', direction: 'desc' }}
            onSort={setSort}
          />
        </Surface>
      </div>
      <div className="lab-row lab-row--full" data-ds-check="record-table-empty">
        <span className="lab-label">فراغ بلا نتائج</span>
        <Surface>
          <RecordTable
            label="الإعلانات"
            columns={adsCols}
            items={[]}
            onOpen={() => {}}
            emptyLabel="لا إعلانات بعد."
            emptyAction={<Button variant="secondary" onPress={() => onSay('امسح البحث')}>امسح البحث والفلاتر</Button>}
          />
        </Surface>
      </div>
    </div>
  );
}

function LabTileFoldGarden() {
  const gridRef = useRef<MonthGridFoldHandle | null>(null);
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [selected, setSelected] = useState('29/12/2026');
  // a STABLE getter — the engine's scroll listener re-attaches when the
  // identity changes, and this garden re-renders on every pick.
  const scrollerOf = useCallback(() => scrollerRef.current, []);
  const fold = useMonthFold({
    grid: gridRef,
    scroller: scrollerOf,
    onMonthStep: (delta) => {
      setSelected((cur) => {
        const [, m, y] = cur.split('/').map(Number);
        const total = y * 12 + (m - 1) + delta;
        const ny = Math.floor(total / 12);
        const nm = (total % 12) + 1;
        // ج3: the target month's 1st — or TODAY when it IS the current
        // month (the pinned lab clock: 22/12/2026).
        return nm === 12 && ny === 2026 ? '22/12/2026' : `01/${String(nm).padStart(2, '0')}/${ny}`;
      });
    },
    onWeekStep: (delta) => {
      setSelected((cur) => {
        const [d, m, y] = cur.split('/').map(Number);
        return formatDateParts(fromEpochDays(epochDays({ year: y, month: m, day: d }) + delta * 7));
      });
    },
  });
  const month = `${selected.slice(3, 5)}/${selected.slice(6)}`;
  return (
    <div className="lab-tile-fold" ref={scrollerRef}>
      <div className="lab-tile-fold__grid">
        <MonthGrid
          className="lab-month-full lab-tile-fold__month"
          month={month}
          mode="single"
          cellShape="tile"
          data-ds-check="month-grid-tile"
          foldRef={gridRef}
          onToggle={fold.toggle}
          today="2026-12-22"
          value={selected}
          items={{
            '18/12/2026': { attention: true },
            '24/12/2026': { count: 2 },
            [selected]: { count: 2 },
          }}
          onChange={(next) => {
            if (typeof next === 'string') {
              const wasWeek = fold.isWeek;
              setSelected(next);
              // ج3: a pick in the week state snaps to the NEW D in the
              // same frame — no half fold.
              window.requestAnimationFrame(() => {
                if (wasWeek) fold.scrollTo('week');
              });
            }
          }}
        />
      </div>
      {/* بند 180: التاريخ المختار بصيغة العرض المعتمدة — أرقام dd/mm
          داخل عزل LTR كما في كل تاريخ مرئي (13.21)، وكلمة «اليوم»
          خارج العزل كما هي. */}
      <div className="lab-tile-fold__title" role="heading" aria-level={3}>
        {/* جولة 0.20.0 (الفراغ الضائع): العنوان flex — النص في عنصر واحد
            داخله حتى لا يُقصّ فراغ ما بعد bdi لو اجتمع تاريخ وكلمة
            (نفس علة «9:00ص» في SlotPicker). */}
        <span>{selected === '22/12/2026' ? 'اليوم' : IsolatedText({ text: selected })}</span>
      </div>
      <div className="lab-tile-fold__list">
        <Surface>
          <div className="lab-tile-fold__rows">
            <ObjectRow label="سلمى الحوراني" caption="جلسة قياس · طلب 1210" trailing="11:00 ص" />
            <ObjectRow label="رنا العبادي" caption="فستان خطوبة · طلب 1192" trailing="10:00 ص" />
            <ObjectRow label="خالد الزعبي" caption="قميص رسمي · طلب 1195" trailing="12:00 م" />
            <ObjectRow label="ديما القضاة" caption="تقصير بنطال · طلب 1201" />
            <ObjectRow label="نور عبيدات" caption="عباءة كحلي · طلب 1188" trailing="4:00 م" />
          </div>
        </Surface>
      </div>
    </div>
  );
}
