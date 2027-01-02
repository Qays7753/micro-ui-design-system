/**
 * دمج ملفات المعرض الخمسة (FIX-LIBRARY §3، المهمة 4.1).
 *
 * كل ملف منطقة يحمل عيّنات مكوّنات صاحبها وحده: `ask.ts` و`market.ts` و
 * `money.ts` و`navigation.ts` و`basics.ts`. هذا الملف يدمجها إلى `GROUPS`
 * و`LEFT_OUT` و`LOOK` التي يعمل بها `component-gallery.tsx`.
 *
 * الترتيب: «ما يُرى لا يتغيّر» — خريطة `SEQ` تحفظ موضع كل مدخل كما كان في
 * الجدول الواحد قبل التقسيم، فيخرج الدمج بالترتيب نفسه بندًا بندًا. المدخل
 * الجديد بلا موضع يقع آخر مجموعته، والمجموعة الجديدة آخر المعرض — بلا
 * تعديل في هذا الملف. معرّف في ملفين يفشل اختبار `ds/src/gallery-merge.test.ts`.
 */
import { GROUPS as ASK_GROUPS, LEFT_OUT as ASK_LEFT_OUT, LOOK as ASK_LOOK } from './ask';
import { GROUPS as MARKET_GROUPS, LEFT_OUT as MARKET_LEFT_OUT, LOOK as MARKET_LOOK } from './market';
import { GROUPS as MONEY_GROUPS, LEFT_OUT as MONEY_LEFT_OUT, LOOK as MONEY_LOOK } from './money';
import { GROUPS as NAV_GROUPS, LEFT_OUT as NAV_LEFT_OUT, LOOK as NAV_LOOK } from './navigation';
import { GROUPS as BASICS_GROUPS, LEFT_OUT as BASICS_LEFT_OUT, LOOK as BASICS_LOOK } from './basics';

export interface GalleryItem { id: string; name: string }
export interface GalleryGroup { id: string; name: string; items: GalleryItem[] }
/** كتلة الشكل: `pick` محدّدات كتل تُظهر معًا مطويًا، و`hide` ما يُخفى مطويًا */
export interface LookRule { pick?: string[]; hide?: string[] }
/** مدخل منطقة: [المعرّف، الاسم] */
export type AreaItem = readonly [id: string, name: string];
/** مجموعة داخل ملف منطقة: العيّنات التي يملكها صاحب الملف في هذه المجموعة */
export interface AreaGroupDef { id: string; name: string; items: readonly AreaItem[] }
/** ملف منطقة: ثلاثة جداول، لا شيء آخر */
export interface AreaModule {
  GROUPS: AreaGroupDef[];
  LEFT_OUT: Record<string, string>;
  LOOK: Record<string, LookRule>;
}

/* أزرار الاختبار التي يخفيها المدخل المطوي (كما كانت في الملف الواحد) */
export const FORM_TEST_BUTTON = ':scope > .mds-button, :scope > .lab-garden > .mds-button';

/* ملفات المناطق بالترتيب: هو مرجع التعادل حين يتساوى الموضع فقط */
const AREAS: AreaModule[] = [
  { GROUPS: ASK_GROUPS, LEFT_OUT: ASK_LEFT_OUT, LOOK: ASK_LOOK },
  { GROUPS: MARKET_GROUPS, LEFT_OUT: MARKET_LEFT_OUT, LOOK: MARKET_LOOK },
  { GROUPS: MONEY_GROUPS, LEFT_OUT: MONEY_LEFT_OUT, LOOK: MONEY_LOOK },
  { GROUPS: NAV_GROUPS, LEFT_OUT: NAV_LEFT_OUT, LOOK: NAV_LOOK },
  { GROUPS: BASICS_GROUPS, LEFT_OUT: BASICS_LEFT_OUT, LOOK: BASICS_LOOK },
];

/* موضع كل مدخل في الجدول الواحد قبل التقسيم — لا يُعدَّل، والجديد بلا موضع */
const SEQ: Readonly<Record<string, number>> = {
  button: 0, 'icon-button': 1, 'action-bar': 2, 'quick-actions': 3, 'quantity-stepper': 4,
  'ask-button': 5, 'text-field': 6, 'name-field': 7, 'text-area': 8, 'search-field': 9,
  'amount-field': 10, 'amount-keypad': 11, 'voice-input': 12, 'photo-uploader': 13,
  'photo-crop': 14, 'party-picker': 15, 'fund-picker': 16, 'price-tier-builder': 17,
  'price-tier-table': 18, 'choice-grid': 19, checkbox: 20, radio: 21, toggle: 22, switch: 23,
  'segmented-control': 24, 'filter-chips': 25, 'search-filters': 26, 'date-quick-chips': 27,
  'time-picker': 28, 'duration-picker': 29, 'movement-type-control': 30, 'object-row': 31,
  'line-item-row': 32, 'order-row': 33, 'movement-row': 34, 'transfer-row': 35,
  'balance-row': 36, 'notification-row': 37, 'tool-row': 38, 'date-line': 39,
  'key-value-list': 40, 'data-table': 41, 'activity-log': 42, 'linked-objects': 43,
  disclosure: 44, surface: 45, well: 46, section: 47, hero: 48, tile: 49, 'object-card': 50,
  'next-action-card': 51, metric: 52, 'metric-small': 53, 'before-after': 54, badge: 55,
  entity: 56, 'slide-name': 57, skeleton: 58, 'empty-state': 59, 'error-state': 60,
  'inline-banner': 61, toast: 62, 'save-state': 63, 'permission-notice': 64, 'start-card': 65,
  'start-art': 66, 'step-list': 67, 'google-sign-in-slot': 68, controls: 69, money: 70,
  'money-quad': 71, 'payment-progress': 72, 'needs-you': 73, statement: 74, 'chart-bars': 75,
  'chart-ranked': 76, 'chart-stacked': 77, 'chart-balance': 78, 'chart-quad': 79,
  'chart-ring': 80, 'chart-tanks': 81, 'orders-calendar': 81.5, 'month-grid': 82, 'week-strip': 83, 'agenda-list': 84,
  'date-picker': 85, 'period-switcher': 86, 'slot-picker': 87, 'listing-card': 88,
  'categories-grid': 89, gallery: 90, 'market-kit-tiers': 91, 'market-kit-stepper': 92,
  'contact-bar': 93, 'market-kit-contact': 94, 'listing-header': 95, 'place-line': 96,
  'seller-line': 97, 'result-line': 98, 'ask-panel': 99, 'ask-user-message': 100,
  'ask-thinking': 101, 'ask-answer': 102, 'ask-computed-result': 103, 'ask-nav-result': 104,
  'ask-replies': 105, 'ask-context-chip': 106, 'ask-draft-card': 107, 'ask-trial': 108,
  'ask-consent': 109, 'ask-limit': 110, 'ask-about-this': 111, 'ask-points': 112,
  'ask-section': 113, 'admin-frame': 114, 'split-view': 115, 'review-queue-item': 116,
  'review-card': 117, 'report-item': 118, 'report-sheet': 119, 'notifications-button': 120,
  'notifications-bell': 121, 'notification-banner': 122, 'notifications-page': 123,
  'tab-bar': 124, 'page-header': 125, 'context-bar': 126, 'project-switcher': 127,
  'side-panel': 128, 'page-search': 129, sheet: 130, 'confirm-sheet': 131,
  'object-sheet': 132, 'micro-logo': 133, 'micro-logo-first': 134, 'guest-shell': 135,
};

const LAST = Number.POSITIVE_INFINITY;

function mergeGroups(areas: AreaModule[]): GalleryGroup[] {
  const groups = new Map<string, { name: string; items: { id: string; name: string; seq: number; tie: number }[] }>();
  areas.forEach((area, areaIdx) => {
    area.GROUPS.forEach((def) => {
      let group = groups.get(def.id);
      if (!group) {
        group = { name: def.name, items: [] };
        groups.set(def.id, group);
      }
      def.items.forEach(([id, name], itemIdx) => {
        group.items.push({ id, name, seq: SEQ[id] ?? LAST, tie: areaIdx * 100000 + itemIdx });
      });
    });
  });
  const merged = [...groups.entries()].map(([id, group]) => {
    const items = [...group.items].sort((a, b) => (a.seq - b.seq) || (a.tie - b.tie))
      .map(({ id: itemId, name }) => ({ id: itemId, name }));
    const first = items.length > 0 ? SEQ[items[0].id] ?? LAST : LAST;
    return { id, name: group.name, first, items };
  });
  merged.sort((a, b) => (a.first - b.first) || a.id.localeCompare(b.id));
  return merged.map(({ id, name, items }) => ({ id, name, items }));
}

function mergeRecords<V>(areas: AreaModule[], pick: (area: AreaModule) => Record<string, V>): Record<string, V> {
  return Object.assign({}, ...areas.map((area) => pick(area)));
}

/** المجموعات بالترتيب الذي يراه المالك — نفس ترتيب الجدول الواحد قبل التقسيم */
export const GALLERY_GROUPS: GalleryGroup[] = mergeGroups(AREAS);
/** ما لا يظهر في المعرض وسببه */
export const GALLERY_LEFT_OUT: Record<string, string> = mergeRecords(AREAS, (area) => area.LEFT_OUT);
/** كتلة الشكل لكل مكوّن يحتاج غير أول كتلة صالحة */
export const GALLERY_LOOK: Record<string, LookRule> = mergeRecords(AREAS, (area) => area.LOOK);
