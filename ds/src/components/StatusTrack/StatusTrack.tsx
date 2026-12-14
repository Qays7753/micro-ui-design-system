/**
 * StatusTrack — a horizontal multi-step status (BATCH2-SPECS §1.17).
 *
 * - One row of equal steps: a dot per stage CONNECTED BY LINES (the
 *   anatomy the types always promised — rendered here for ح21); done
 *   stages fill brand-data with their labels micro in text-secondary;
 *   the CURRENT stage's dot grows to dot-attention in the done color
 *   with its label under it in label-strong (ق1: exactly one current).
 * - A «تعذّر» current stage carries tone="problem": its dot and label go
 *   problem-fg (§4.3 item 2).
 * - ح21 (A10, the addendum §5-د — Decision 43): when `value` advances,
 *   the segment(s) between the old and the new step fill
 *   scaleX(0 → 1) from the line's start (transform-origin: right in
 *   RTL) in track.fill 280 micro, the new current dot scales
 *   (0.6 → 1) into the done color after track.dot-delay 200, and its
 *   label crossfades after track.text-delay 280 — the whole advance
 *   settles at 440 (ق1). A previous state, «ملغى» or «تعذّر» (a value
 *   regression or a current-tone change) crossfades the WHOLE
 *   component in sm 200 — the previous paint rides an absolute
 *   overlay fading out while the new one fades in — with NO reverse
 *   fill. First paint carries no motion. Reduced motion (§3.9, both
 *   channels): the final state lands at once behind an xs fade — no
 *   fill growth, no dot scale.
 * - Screen reader: «مراحل التوصيل: المرحلة 4 من 6، قيد التنفيذ» — an
 *   aria-label composed from value/items, the row itself aria-hidden.
 */
import { useEffect, useState } from 'react';
import { t } from '../../i18n/ar';
import { MOTION } from '../../motion/tokens';
import type { StatusTrackProps, StatusTrackStep } from './StatusTrack.types';
import './StatusTrack.css';

/** ح21 ق1: the whole advance ends with the label crossfade —
 * max(fill 280, dot-delay 200 + dot 160, text-delay 280 + text 160). */
const TRACK_ADVANCE_TOTAL_MS = Math.max(
  MOTION.track.fill,
  MOTION.track['dot-delay'] + MOTION.track.dot,
  MOTION.track['text-delay'] + MOTION.track.text,
);
/** The settle crossfade: sm 200 (the ladder's own row for ح21). */
const TRACK_SETTLE_MS = MOTION.duration.sm;

/** The ح21 phase the root carries (data-ds-track) — `null` when the
 * paint is calm (first paint included). */
type TrackAnim =
  | { kind: 'advance'; from: number; key: number }
  | { kind: 'settle'; from: number; items: readonly StatusTrackStep[]; key: number }
  | null;

/** The visual row — shared by the live paint and the settling overlay
 * (the previous paint), so the crossfade draws the SAME anatomy.
 *
 * The connector lives INSIDE each step's dot row: an absolute segment
 * from THIS step's dot center to the NEXT one (equal step boxes make the
 * next box's half exactly this one's half, so the span is precisely
 * 50% + the row gap + 50%). It takes NO layout space — the steps keep
 * their equal flex shares (m24) and their one-line labels; rendering the
 * connector as a row sibling squeezed every step to a seventh of the
 * row and the labels reflowed (the ds-layout catch of this round). */
function TrackRow({
  items,
  current,
  fillFrom,
}: {
  items: readonly StatusTrackStep[];
  current: number;
  /** ح21: during an advance, the segments the fill just completed
   * (from the old current up to the new one) carry data-ds-fill="new". */
  fillFrom?: number;
}) {
  return (
    <div className="mds-status-track-row" aria-hidden="true">
      {items.map((step, i) => {
        const state = i === current ? 'current' : i < current ? 'done' : '';
        const problem = i === current && step.tone === 'problem';
        return (
          <div
            key={`${step.label}-${i}`}
            className={[
              'mds-status-track-step',
              state ? `mds-status-track-step--${state}` : '',
              problem ? 'mds-status-track-step--problem' : '',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            <span className="mds-status-track-dot-row">
              {i < items.length - 1 ? (
                <span
                  className={[
                    'mds-status-track-line',
                    i < current ? 'mds-status-track-line--done' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  data-ds-fill={
                    fillFrom !== undefined && i >= fillFrom && i < current ? 'new' : undefined
                  }
                />
              ) : null}
              <span className="mds-status-track-dot" />
            </span>
            <span className="mds-status-track-label mds-type-micro">{step.label}</span>
          </div>
        );
      })}
    </div>
  );
}

export function StatusTrack({
  items,
  value,
  className,
  id,
  style,
  ref,
  ...rest
}: StatusTrackProps) {
  const current = Math.max(0, Math.min(value, items.length - 1));
  const currentLabel = items[current]?.label ?? '';
  const ariaLabel = [
    t('sr.statusTrackStages'),
    t('sr.statusTrackStep', { n: current + 1, m: items.length }),
    currentLabel,
  ].join(t('sr.listSeparator'));

  // ح21 — the phase machine. The snapshot («adjust state during render»,
  // guarded — the same pattern as usePresence) signs the clamped current,
  // its tone and the steps' own content (NOT the array identity: a parent
  // re-rendering with inline arrays must never wake the track). A
  // strictly-forward move into a non-problem, non-neutral step plays the
  // fill+dot+text ladder; anything else that visibly changed (a
  // regression, a tone flip to «تعذّر»/«ملغى», new content) crossfades
  // the whole component. The very first paint only records — no motion
  // (the addendum's rule: لا حركة في أول عرض).
  const [snap, setSnap] = useState<{
    sig: string;
    value: number;
    tone: StatusTrackStep['tone'];
    items: readonly StatusTrackStep[];
  } | null>(null);
  const [anim, setAnim] = useState<TrackAnim>(null);
  const tone = items[current]?.tone;
  const sig = `${current}|${tone ?? ''}|${items
    .map((s) => `${s.label}|${s.tone ?? ''}`)
    .join('§')}`;
  const change = snap === null || snap.sig !== sig;
  if (change) {
    const key = (anim?.key ?? 0) + 1;
    const advance =
      snap !== null && current > snap.value && tone !== 'problem' && tone !== 'neutral';
    const next: TrackAnim =
      snap === null
        ? null
        : advance
          ? { kind: 'advance', from: snap.value, key }
          : // the settle keeps the previous paint for the crossfade's
            // out-half: the old current on the items it was painted with.
            { kind: 'settle', from: snap.value, items: snap.items, key };
    setSnap({ sig, value: current, tone, items });
    if (next !== null) setAnim(next);
    else if (anim !== null) setAnim(null);
  }

  // The phase clears after the ladder's own total (ق1's 440, or the
  // settle's sm) plus a margin — the CSS end states equal the static
  // paint, so the drop is invisible.
  useEffect(() => {
    if (!anim) return undefined;
    const total = anim.kind === 'advance' ? TRACK_ADVANCE_TOTAL_MS : TRACK_SETTLE_MS;
    const timer = window.setTimeout(() => setAnim(null), total + 80);
    return () => window.clearTimeout(timer);
  }, [anim]);

  return (
    <div
      ref={ref}
      id={id}
      style={style}
      role="group"
      aria-label={ariaLabel}
      className={['mds-status-track', className].filter(Boolean).join(' ')}
      data-ds-check="status-track"
      data-ds-track={anim ? (anim.kind === 'advance' ? 'advancing' : 'settling') : undefined}
      {...rest}
    >
      {anim?.kind === 'settle' ? (
        <div className="mds-status-track-settle-old" aria-hidden="true">
          <TrackRow items={anim.items} current={anim.from} />
        </div>
      ) : null}
      <TrackRow
        items={items}
        current={current}
        fillFrom={anim?.kind === 'advance' ? anim.from : undefined}
      />
    </div>
  );
}
