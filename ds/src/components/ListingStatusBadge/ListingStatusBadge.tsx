/**
 * ListingStatusBadge — a listing's moderation status (BATCH2-SPECS §5.7).
 *
 * - StatusBadge in the three moderation tones; a rejection always
 *   renders its reason caption under the row/card (ق1).
 * - Screen reader: «مرفوض: الصور غير واضحة» (the group's aria composes
 *   the badge word + reason).
 */
import { t } from '../../i18n/ar';
import {
  ListingDraftIcon, ListingHiddenIcon, ListingInReviewIcon, ListingNeedsAvailabilityIcon,
  ListingNeedsEditsIcon, ListingPausedAdminIcon, ListingPausedIcon, ListingPublishedIcon,
  ListingRejectedIcon,
} from '../../icons';
import { StatusBadge } from '../StatusBadge/index';
import type { ListingStatusBadgeProps, ListingStatus } from './ListingStatusBadge.types';
import './ListingStatusBadge.css';

const WORD: Record<ListingStatus, 'listing.reviewPending' | 'listing.approved' | 'listing.rejected'> = {
  waiting: 'listing.reviewPending',
  done: 'listing.approved',
  rejected: 'listing.rejected',
};

const TONE: Record<ListingStatus, 'waiting' | 'done' | 'problem'> = {
  waiting: 'waiting',
  done: 'done',
  rejected: 'problem',
};

/* Market §2.1.10 (A9): the nine listing states — tone + icon; the app's
   LABEL rides the badge (the state's words live with the app, 3.1). */
const MARKET: Record<string, { tone: 'neutral' | 'info' | 'waiting' | 'problem' | 'done'; icon: typeof ListingDraftIcon }> = {
  draft: { tone: 'neutral', icon: ListingDraftIcon },
  inReview: { tone: 'info', icon: ListingInReviewIcon },
  needsEdits: { tone: 'waiting', icon: ListingNeedsEditsIcon },
  rejected: { tone: 'problem', icon: ListingRejectedIcon },
  published: { tone: 'done', icon: ListingPublishedIcon },
  needsAvailability: { tone: 'waiting', icon: ListingNeedsAvailabilityIcon },
  hiddenUnconfirmed: { tone: 'waiting', icon: ListingHiddenIcon },
  paused: { tone: 'neutral', icon: ListingPausedIcon },
  pausedByAdmin: { tone: 'problem', icon: ListingPausedAdminIcon },
};

/** ق1: the four states whose caption is REQUIRED under the badge. */
const REQUIRES_CAPTION: ReadonlySet<string> = new Set(['needsEdits', 'rejected', 'pausedByAdmin']);

export function ListingStatusBadge({
  tone,
  state,
  label,
  caption,
  className,
  id,
  style,
  ref,
  ...rest
}: ListingStatusBadgeProps) {
  if (!state && !tone) {
    throw new Error('ListingStatusBadge: pass tone or state (one of the two is required)');
  }
  // ق1: a rejection without its reason is a caller bug — the test
  // asserts the guard; keep it env-free so no node types leak in.
  if (state ? (REQUIRES_CAPTION.has(state) && !caption) : (tone === 'rejected' && !caption)) {
    throw new Error('ListingStatusBadge: this state requires its reason caption (rule Q1)');
  }
  const word = state ? (label ?? '') : t(WORD[tone!]);
  const badgeTone = state ? MARKET[state]!.tone : TONE[tone!];
  const reason = state ? caption : (tone === 'rejected' ? caption : undefined);
  return (
    <div
      ref={ref}
      id={id}
      style={style}
      role="status"
      aria-label={[word, reason ?? '']
        .filter(Boolean)
        .join(t('sr.listSeparator'))}
      className={['mds-listing-status', className].filter(Boolean).join(' ')}
      data-ds-check="listing-status-badge"
      {...rest}
    >
      {state ? (
        <StatusBadge tone={badgeTone} label={word} icon={(() => { const I = MARKET[state]!.icon; return <I />; })()} />
      ) : (
        <StatusBadge tone={badgeTone} label={word} />
      )}
      {reason ? (
        <span className="mds-listing-status-reason mds-type-caption">{reason}</span>
      ) : null}
    </div>
  );
}
