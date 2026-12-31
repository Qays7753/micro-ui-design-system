/**
 * InlineBanner.types.ts — props of the inline banner (BRIEF 517, 658,
 * 23.23, 23.17, 1649 + MANAGE §3.6).
 *
 * The three brief-named banner semantics, each with its 23.23 icon and
 * its 5.2 tone pair (icon + text, NO fully-colored surface — 1649):
 *   offline → WifiSlash Regular 20, problem pair (network loss)
 *   locked  → LockSimple Regular 20, neutral pair (permissions)
 *   info    → Info Regular 20, info pair (information)
 * MANAGE §3.6 adds the manage tone vocabulary:
 *   waiting → Clock Regular 20, waiting pair (the waiting tone's own
 *             drawing per 23.23's tone-waiting, at the banner's Regular
 *             20 register — the negative-balance alert card)
 *   neutral → no icon (23.23's tone-neutral carries none — the
 *             StatusBadge precedent), neutral pair (the reconciliation
 *             reminder card: the pair without the permissions icon)
 * The delivery reference (3.3 §7.3, O-16 — DIAGNOSIS-PHONE #55) adds:
 *   problem → WarningCircle — the tone-problem drawing — at the banner's
 *             Regular 20 register (the waiting-clock precedent; Bold 14
 *             is the badges' F8), problem pair (the suspended-delivery
 *             banner: never the waiting clock)
 * Fixed at the top of the content (517); layer.content (1242). The
 * screen reader gets the banner text politely (23.17: «الاتصال
 * انقطع»). An optional trailing action slot carries e.g. «راجع
 * واحفظ» (658). Free design-value props banned (23.18).
 */
import type { ReactNode, Ref } from 'react';

export type InlineBannerTone =
  | 'offline'
  | 'locked'
  | 'info'
  | 'waiting'
  | 'neutral'
  | 'problem'
  /* conf98 رحلة الدخول (جولة التطابق): نغمة done للشريط
   * الأخضر «خرجت. لا يظهر شيء من حسابك هنا.» (J13) — خيار
   * إضافي، والافتراضي في كل الاستعمالات القائمة لا يتغير. */
  | 'done';

/** MANAGE §3.6 (ن-خ22): one action under the banner's text — the FIRST is
 *  a secondary sm button, every one after it a text button. */
export interface InlineBannerAction {
  /** The button word (≤ 2 words, the button copy rule). */
  label: string;
  /** The press (the Button's own 23.2 press). */
  onPress?: () => void;
}

export interface InlineBannerProps {
  /** The banner semantics — selects icon + tone pair (23.23 + MANAGE §3.6). */
  tone: InlineBannerTone;
  /** The message text. A plain string always; a ReactNode rides it only
   *  for a line whose AMOUNTS hide with the page (MANAGE §3.6: the
   *  reconciliation reminder carries Money compact inside — the
   *  ActivityLog text / ObjectRow label precedent; a string stays a
   *  string for every other banner). */
  label: string | ReactNode;
  /** 276/2 (نموذج J13/J14/J15 في micro-final/2-start): `md` (الافتراضي —
   *  حشوة الشريط 12/16 وأيقونة 20) · `sm` — الشريط المدمج في تدفق الصفحة:
   *  هامش 8 فوق و12 تحت، واستدارة radius-md، وحشوة 10/12، وأيقونة 22،
   *  والفجوة 10. موضعه (pinned/inline) كما يمرره المضيف. */
  size?: 'md' | 'sm';
  /** MANAGE §3.6 (ن-خ21): `pinned` (default) is the current behavior —
   *  sticky at the top of the content (517); `inline` makes the banner a
   *  SURFACE in the page flow (the alert cards of «مشروعي الآن»): never
   *  sticky, the Surface anatomy (surface background, hairline
   *  surface-edge border, radius, the surface padding), the tone carried
   *  by its 20 icon at the start, and the text in body. Purely additive:
   *  without it the banner behaves exactly as before. */
  placement?: 'pinned' | 'inline';
  /** MANAGE §3.6 (ن-خ22): up to TWO actions under the text, from the
   *  start, a layout.row-gap below it — the first a Button
   *  variant="secondary" size="sm", the second (and any beyond, which
   *  warns in development and is cut) a Button variant="text". The
   *  manage alert cards' «ابدأ» / «ابدأ المطابقة» + «لاحقاً». */
  actions?: InlineBannerAction[];
  /** Optional action slot (658: «راجع واحفظ») — rides the text's end in
   *  the pinned banner. */
  /** البند 349 (R1/14): أيقونة بداية الشريط بدل أيقونة النغمة — عقدة
   *  من التطبيق (مثل OfflineIcon مع tone="locked"). غيابها: أيقونة النغمة. */
  leading?: ReactNode;
  trailing?: ReactNode;
  /** React 19 ref-as-prop on the root element. */
  ref?: Ref<HTMLDivElement>;
  /** Standard pass-throughs. */
  className?: string;
  id?: string;
  style?: React.CSSProperties;
}
