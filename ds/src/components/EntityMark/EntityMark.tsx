/**
 * EntityMark — the rounded entity square (BRIEF 9.3, 23.5, 23.24(4)).
 *
 * - Sizes 32/44/64, radii 8/10/14 (1.7), one neutral pair: entity-bg behind
 *   entity-fg (7.45:1). No circular avatars, no per-name colors (23.5).
 * - Person/project without a photo: ONE letter — the first letter of the
 *   first name in its isolated form, at entity-initial 14/18/26 (23.5 bans
 *   two letters).
 * - An object (fund, movement, order) takes its type icon as children; the
 *   icon renders at 24 in text-primary on entity-bg (23.5).
 * - tone="done"/"waiting" add the small verification badge of 23.24(4): an
 *   18 white circle with the Fill 14 icon, at the bottom-start corner —
 *   CONTAINED inside the mark's corner (the owner's order 2026-11-30,
 *   VISUAL-REVIEW-B item 12: the badge never exits the avatar's edge, so
 *   never its container's) with a hairline surface separator thread
 *   around it (the owner's decision 2026-11-30: the badge reads as a
 *   badge, never a dark dot merging with the avatar's content).
 * - variant="canvas" (1.7 §3.1): the mark riding the canvas (ContextBar's
 *   switcher) takes entity-bg-canvas — the sheet-gray entity-bg would read
 *   1.02:1 against the canvas floor.
 * - The mark is presentational (aria-hidden): the app renders the name
 *   beside it, which is what the screen reader reads.
 */
import { useState } from 'react';
import { CameraIcon } from '../../icons';
import { EntityApprovedIcon } from '../../icons';
import { EntityPendingIcon } from '../../icons';
import type { EntityMarkProps } from './EntityMark.types';
import './EntityMark.css';

const BADGE_ICONS = {
  done: EntityApprovedIcon,
  waiting: EntityPendingIcon,
} as const;

/**
 * First letter of the first word, codepoint-safe, isolated by its own
 * element — AFTER dropping a leading «ال» (1.7 ت4: «أول حرف بعد حذف ال من
 * بداية الاسم»): «العمر الزعبي» carries ع, not ا. A name that is nothing
 * BUT the article falls back to its first letter.
 */
function initialOf(value: string): string | undefined {
  let firstWord = value.trim().split(/\s+/)[0];
  // the definite article «ال» as code points (U+0627 U+0644) — parsing data
  // for the letter rule, not UI copy (ds-copy: copy lives in ar.ts).
  const article = String.fromCodePoint(0x0627, 0x0644);
  if (firstWord.length > article.length && firstWord.startsWith(article)) {
    firstWord = firstWord.slice(article.length);
  }
  return firstWord ? Array.from(firstWord)[0] : undefined;
}

export function EntityMark({
  size = 'md',
  variant = 'surface',
  value,
  src,
  camera,
  tone,
  children,
  className,
  id,
  style,
  ref,
  ...rest
}: EntityMarkProps) {
  const BadgeIcon = tone === 'done' || tone === 'waiting' ? BADGE_ICONS[tone] : null;
  // Spec 3.1 §2.3.4 (unit أ4): the photo rides until it FAILS — then the
  // letter comes back exactly as it was. While the photo loads the mark
  // keeps entity-bg (the variant's own bg on canvas). A src change resets
  // to loading DURING render (React's own adjust-state-on-prop-change
  // pattern — no effect, no cascading render).
  const [photoState, setPhotoState] = useState<'loading' | 'loaded' | 'failed'>(
    src ? 'loading' : 'loaded',
  );
  const [lastSrc, setLastSrc] = useState(src);
  if (lastSrc !== src) {
    setLastSrc(src);
    setPhotoState(src ? 'loading' : 'loaded');
  }
  const showPhoto = Boolean(src) && photoState !== 'failed';
  const initial = children ? undefined : value ? initialOf(value) : undefined;
  const classes = ['mds-entity-mark', `mds-entity-mark--${size}`,
    variant === 'canvas' ? 'mds-entity-mark--canvas' : '', className]
    .filter(Boolean)
    .join(' ');

  return (
    <span ref={ref} id={id} style={style} className={classes} aria-hidden="true" data-ds-check="entity-mark" {...rest}>
      {showPhoto ? (
        <img
          src={src}
          alt=""
          draggable={false}
          className="mds-entity-mark-image"
          onLoad={() => setPhotoState('loaded')}
          onError={() => setPhotoState('failed')}
        />
      ) : (
        children ?? (initial ? <span className="mds-entity-mark-initial">{initial}</span> : null)
      )}
      {BadgeIcon ? (
        <span className="mds-entity-mark-badge">
          <BadgeIcon size={14} />
        </span>
      ) : null}
      {/* إصلاح 12: شارة الكاميرا — دائرة سطح بحد شعري وأيقونة كاميرا
          Bold 14، بزاوية النهاية السفلى، بارزة بقدار التداخل (4).
          زاوية البداية محجوزة لشارة التحقق فوقها. */}
      {camera ? (
        <span className="mds-entity-mark-camera" aria-hidden="true">
          <CameraIcon size={14} weight="bold" />
        </span>
      ) : null}
    </span>
  );
}
