/**
 * ObjectRow.types.ts — props of the object row (BRIEF 23.4, 23.18).
 *
 * The list row: EntityMark 44 → 12 → the text column (body-strong title
 * one line ellipsized + 4 + caption 13/20 one line, min-width: 0) → 12 →
 * the end column (amount-row 16/24/600 tabular, + 4 + second line 13/20:
 * the time or a StatusBadge; never truncated). Baselines: title with the
 * value, second line with the time. The amount NEVER truncates — the
 * title does when space runs out. No trailing «›». The badge appears
 * only when the state differs from the expected (23.6). Heights (و-1
 * هـ1): 72 for every row — the mark starts it — one line or two, the
 * one-line row centers vertically. Free design-value props banned.
 * Values (batch-2 1.2): a FINANCIAL value arrives as a <Money> node (md
 * size — 23.4 fixes the size, not the shape) so the sign and the unit «د»
 * ride on Money and the hidden-amounts context applies (23.22); a plain
 * string stays text (non-financial numbers). A raw «45 د» text value
 * FAILS the ds-money gate (rule 1: every amount through Money).
 */
import type { ReactNode, Ref } from 'react';
import type { RowMotionProps } from '../../motion/row-motion';

export interface ObjectRowProps extends RowMotionProps {
  /** The EntityMark content: pass a fund icon, or a name for the letter
   *  mark — rendered at 44 (23.4 item 1). `false` renders NO mark at all
   *  (A7/C5: the operational rows' mark-free form — the text starts the
   *  row at row-plain height). */
  leading?: ReactNode | false;
  /** The mark's verification tone when it carries one (23.24(4)). */
  tone?: 'done' | 'waiting';
  /** MICRO-PANEL-2.0 §8 + R3/4 (جولة الإصلاح 31/12/2026): the leading
   *  ICON drawn inside a tinted circle instead of the bare icon slot.
   *  `project` / `account` / `app` — the panel's category circle 36
   *  (`size.row-circle-category`) with a white Fill icon 20, tones
   *  brand-signal / brand-anchor / brand-data; `neutral` — the choice
   *  sheet's circle 40 (`size.row-circle`, brand-selected-bg with the
   *  icon in brand-anchor; micro-r7 S01). Pass the icon as `leading`.
   *  The circles are px tokens: fixed at font 200% (§8 «الدوائر ثابتة»). */
  leadingTone?: 'project' | 'account' | 'app' | 'neutral';
  /** `density="tight"` (البند 269 — مشترك مع OrderRow): صف التقويم
   *  والقائمة — الحد الأدنى 64 (`size.row-compact`) وحشوة 10
   *  (`layout.row-compact-padding-block`)، وسطرا النص بلا فجوة. كان
   *  قاعدة خارجية في شاشات المحاكاة. */
  density?: 'regular' | 'tight';
  /** البند 362/1 (جولة الإصلاح): الـtrailing بجانب القيمة في آخر
   *  الصف، في الوسط عمودياً — علامة ✓ الصف المختار في لوح الاختيار
   *  (micro-r7 12-sheet-or-page component.css: «flex: none;
   *  align-self: center»). الافتراضي يبقي الـtrailing تحت القيمة. */
  trailingBeside?: boolean;
  /** ع5 (COMPONENTS-AUDIT-20261225): صف تدميري («سجّل الخروج»،
   * «احذف الحساب») — العنوان بلون status-problem-fg، كما كان
   * يرسم في المحاكاة عبر قواعد جانبية (نُقلت إلى المكتبة).
   * الشكل وحده؛ السلوك يبقى للعينة/التطبيق. */
  danger?: boolean;
  /** The title: body-strong 16/24 text-primary, one line, ellipsized. A
   *  plain string always; a ReactNode rides it only for a line whose
   *  AMOUNTS hide with the page (batch-2 §1.23: the notification line —
   *  Money nodes inside, the ActivityLog text precedent; a string stays
   *  a string for every other row). */
  label: string | ReactNode;
  /** البندان 215 و216 (فحص المنسق): نهاية العنوان التي لا تُقص —
   * الكمية مثل «× 150». الاسم (label) وحده يُقص بـ«…»، وهذه
   * النهاية تبقى ظاهرة دائمًا على السطر نفسه، وسطر واحد
   * وارتفاع الصف كما هو. قارئ الشاشة يسمع العنوان كاملًا مرة
   * واحدة (النهاية تُرى بصريًا منفصلة لكنها داخل النص المسموع
   * نفسه). نص عادي أو عقدة، بلا افتراضي — الصف كما كان دونها. */
  labelEnd?: string | ReactNode;

  /** The second line: caption 13/20 text-secondary; must NOT repeat the
   *  title (23.4). A string, or a node when the line carries amounts:
   *  و-2 item 8 lets an amount ride Money inside a sentence (the products
   *  row's «سعر البيع للوحدة <Money> · تكلفة الوحدة <Money>», 4.10). At
   *  100% it fits one line; at 200% it WRAPS (DIAGNOSIS-PHONE #13). Omit
   *  for a one-line row (still 72 — the mark starts it — text centered
   *  vertically, و-1 هـ1). */
  caption?: string | ReactNode;
  /** MICRO-PANEL-2.0 §8 (صفحات الحساب K05/K08): القيمة القابلة للتعديل
   *  — سطر الوصف بلون brand-text بدل text-secondary («الاسم» فوق
   *  «سلمى الحوراني»، «اسم المشروع» فوق «ورشة الياسمين»). القيم
   *  للقراءة فقط (البريد) تبقى بلون الوصف العادي. الشكل وحده. */
  editable?: boolean;
  /** القسم 9ب/3 (ROUND-FIX، لوحة الحساب المعتمدة K07 من MICRO-PANEL-2.0):
   *  صف الإضافة «أنشئ مشروعاً جديداً» — العنوان والأيقونة العارية بلون
   *  brand-text بدل text-primary وtext-secondary (مقيس على النموذج: العنوان
   *  16/24/500 والأيقونة 24 وكلتاهما rgb(11,106,117)). الشكل وحده؛ الشكل
   *  الحالي يبقى الافتراضي. */
  brandText?: boolean;
  /** The end value: amount-row 16/24/600 tabular; never truncated. A
   *  FINANCIAL value arrives as a <Money> node (md size, batch-2 1.2);
   *  a plain string stays text (non-financial numbers). */
  value?: ReactNode;
  /** القرار 21 (DESIGN-STANDARD-4.0، DIAGNOSIS #51): the accent word —
   *  when the plain-string label contains it, the word paints
   *  brand-signal-text (L6's «طلبات اليوم»: كلمة «اليوم» بالتراكوتا),
   *  and the row's PLAIN-TEXT value paints the same accent
   *  («والمجموع بلونه»). A ReactNode label owns its own spans — the
   *  word paints only in a plain string. */
  highlight?: string;
  /** The second line of the end column: the time text or a StatusBadge
   *  node — only when the state differs from the expected (23.6). */
  trailing?: ReactNode;
  /** The CURRENT row of its group (A14, Decision 49 — the panel's
   *  project list): aria-current="true" + the current class. The ✓
   *  trailing itself stays the caller's (ACCOUNT-PANEL 1.0: «selected
   *  (Check Bold 16) بلون brand-anchor على الحالي»). */
  selected?: boolean;
  /** The row's arrangement under width pressure (C2.2 #104 stays the
   *  default): `wrap` — the end column keeps its content width and the
   *  ROW wraps it below the text («تنزل النهاية تحت النص»); `share` —
   *  the end column SHARES the first line: the text column yields
   *  (basis 0) so the title ellipsizes and the caption wraps INSIDE the
   *  column, and the end's first line (the time) never falls under the
   *  text — MICRO-ORDERS-CALENDAR أ6's day rows: «السطر الأول: اسم
   *  الزبون، وفي نهايته الوقت». Default `wrap` keeps every existing
   *  host exactly as before. */
  layout?: 'wrap' | 'share';
  /** Fires when the row is pressed. */
  onPress?: () => void;
  /** Disables the row (23.24(15)). */
  disabled?: boolean;
  /* ح26 and ح14/ح15 (A10, the addendum §2.2) ride the shared RowMotionProps:
   * `landed` (frequent/rare — the ladder light in motion.landed.color with
   * `onLandedEnd` at hold+fade) and `presence` (entering/leaving with
   * `onPresenceEnd` on the root's own animation). Documented in
   * motion/row-motion.ts. */
  /** React 19 ref-as-prop on the root element. */
  ref?: Ref<HTMLElement>;
  /** Standard pass-throughs. */
  className?: string;
  id?: string;
  style?: React.CSSProperties;
}
