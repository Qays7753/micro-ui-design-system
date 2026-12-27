/**
 * StatusBadge — the 24px status chip (BRIEF 9.3, 23.6).
 *
 * - Height 24, radius 6 (never a full capsule), horizontal padding 8, a Bold
 *   14 icon then the 12/16/600 word with the 4 token gap. The neutral tone
 *   carries the calm Minus in Regular 14 — the owner decision 2026-12-13
 *   (C6 literally: every tone badge with its tone's icon).
 * - Colors are the status pairs of 5.2: light bg + dark fg, no border and no
 *   colored dot (23.6).
 * - The word defaults to the copy dictionary for the tone; no Arabic text in
 *   this file (BRIEF 16.20, 24). R2-D1 (العين الجديدة): a badge shows
 *   its REAL text — hosts passing plain-string `children` instead of
 *   `label` (seven market spots measured «محايد» on M-09) now read the
 *   same as `label`; the tone word stays the LAST resort, never a
 *   replacement for passed text.
 * - A tone change replays the quick cross-fade of 23.14 (content remount).
 */
import { Children, isValidElement } from 'react';
import type { ReactNode } from 'react';
import { t } from '../../i18n/ar';
import type { ArKey } from '../../i18n/ar';
import { ToneDoneIcon } from '../../icons';
import { ToneInfoIcon } from '../../icons';
import { ToneNeutralIcon } from '../../icons';
import { ToneProblemIcon } from '../../icons';
import { ToneWaitingIcon } from '../../icons';
import type { IconSize, Tone } from '../../tokens/tokens';
import type { StatusBadgeProps } from './StatusBadge.types';
import './StatusBadge.css';

// Every tone icon takes the same size ladder; the weight unions differ
// per icon (Bold tones, the Regular Minus), so the map types the COMMON
// shape it actually renders with — size only.
const TONE_ICONS: Partial<Record<Tone, (props: { size?: IconSize }) => ReactNode>> = {
  done: ToneDoneIcon,
  waiting: ToneWaitingIcon,
  problem: ToneProblemIcon,
  info: ToneInfoIcon,
  // The owner decision 2026-12-13: the neutral tone's own icon — the calm
  // Minus, Regular 14 in the tone's color (C6 literally; it replaced the
  // old «بلا أيقونة» exception of BRIEF 23.23/23.6).
  neutral: ToneNeutralIcon,
};

// 3ج.1: the tone's default word is a KEY, resolved at render time, so the
// host app's overrideTexts flows into the badge labels too.
const DEFAULT_LABEL_KEYS: Record<Tone, ArKey> = {
  done: 'badge.done',
  waiting: 'badge.waiting',
  problem: 'badge.problem',
  info: 'badge.info',
  neutral: 'badge.neutral',
};

export function StatusBadge({
  tone,
  label,
  icon,
  className,
  id,
  style,
  ref,
  children,
  ...rest
}: StatusBadgeProps) {
  // MANAGE §3.7 (ن-خ23): a passed icon rides INSTEAD of the tone's own —
  // for every tone alike (criterion 1). The neutral tone draws its own
  // Minus by default like the rest since the owner decision 2026-12-13.
  const ToneIcon = TONE_ICONS[tone];
  const classes = ['mds-status-badge', `mds-status-badge--${tone}`, className]
    .filter(Boolean)
    .join(' ');
  /* R2-D1 (العين الجديدة): the badge reads its REAL text. Before, hosts
   * writing <StatusBadge tone="neutral">صنع في الأردن</StatusBadge> had
   * their word silently DROPPED (explicit JSX children win over the
   * children arriving through {...rest}, and the render never looked at
   * them), so the badge printed the tone's dictionary word instead —
   * measured three «— محايد» badges above the listing's title on M-09.
   * The contract stays `label` (≤ 2 words); children now read as an
   * implicit label: their string parts become the word, and (the mixed
   * «متاح الآن» case) a single element child rides as the icon. Only
   * when neither label nor children carry text does the tone's own word
   * ride — the true default, never a replacement for passed text. */
  let childrenText: string | undefined;
  let childrenIcon: ReactNode;
  if (label === undefined && children !== null && children !== undefined) {
    const parts: Array<string> = [];
    let elIcon: ReactNode;
    Children.forEach(children, (child) => {
      if (typeof child === 'string' || typeof child === 'number') {
        const s = String(child).trim();
        if (s) parts.push(s);
      } else if (elIcon === undefined && isValidElement(child)) {
        elIcon = child;
      }
    });
    if (parts.length) {
      childrenText = parts.join(' ');
      childrenIcon = elIcon;
    }
  }
  const word = label ?? childrenText ?? t(DEFAULT_LABEL_KEYS[tone]);
  const iconNode =
    icon !== undefined ? icon : childrenIcon !== undefined ? childrenIcon : ToneIcon ? <ToneIcon size={14} /> : null;

  return (
    <span ref={ref} id={id} style={style} className={classes} data-ds-check="status-badge" {...rest}>
      {/* key remounts the content on a tone change so the quick cross-fade
          of 23.14 replays (BRIEF: تغيّر حالة الشارة — تلاشٍ متقاطع). */}
      <span className="mds-status-badge-content" key={tone}>
        {iconNode}
        <span className="mds-status-badge-label">{word}</span>
      </span>
    </span>
  );
}
