/**
 * ObjectSheet.tsx — the object details sheet (BATCH2-SPECS §1.19,
 * composition pattern 10.2(5)).
 *
 * - Composes Sheet (detail variant) with the structured object header
 *   riding Sheet's additive `header` slot (the plain `<h2>` chrome
 *   title yields to it — no duplicated title): EntityMark 64 at the
 *   start, 12, the `title-section` title clamped to two lines, then
 *   the meta row — the `number-lg` figure (MetricSmall or Money lg)
 *   with the StatusBadge after it — running the full width BELOW the
 *   close/actions corner so nothing ever rides under those buttons.
 * - The parts pass as children in the spec's order: StatusTrack,
 *   LinkedObjects, the information Surfaces, ActivityLog, and ONE
 *   ActionBar (the next step) as the last child — Sheet's own
 *   surface-to-surface rhythm separates them (criterion 1).
 * - States (§1.19-4): loading rests the header skeleton plus two
 *   surface skeletons; error composes ErrorState alone in the
 *   content's place (the fetch failed — nothing to keep); locked keeps
 *   the header and composes PermissionNotice in place of the content
 *   (inside a Surface — the Well needs a Surface ancestor, 23.21).
 * - Motion (§1.19-5 + BRIEF 12): from a row or card the header's mark
 *   FLIPs from the opener row's own mark — a connected shared-element
 *   morph at motion.emphasized, transform-only; the content fades in
 *   at motion.fade (the documented fallback that kills the jump).
 *   Reduced motion, a missing opener mark, or an engine without the
 *   Web Animations API leaves the fade alone. The component owns the
 *   support detection — nothing is left to the screen (BRIEF 12).
 * - Screen reader: the Sheet's own dialog semantics (role=dialog,
 *   aria-label, focus return — 23.17).
 * - 200%: the body scrolls, the ActionBar stays fixed (Sheet + its own
 *   fixed layer). 320: the sheet is full width (Sheet's own rule).
 */
import { useEffect, useRef } from 'react';
import { ErrorState } from '../ErrorState/index';
import { PermissionNotice } from '../PermissionNotice/index';
import { Sheet } from '../Sheet/index';
import { Skeleton } from '../Skeleton/index';
import { Surface } from '../Surface/index';
import type { ObjectSheetProps } from './ObjectSheet.types';
import './ObjectSheet.css';

export function ObjectSheet({
  label,
  accessibilityLabel,
  leading,
  value,
  trailing,
  state = 'idle',
  onRetry,
  headerActions,
  onDismiss,
  onClosed,
  children,
  className,
  id,
  style,
  ref,
  ...rest
}: ObjectSheetProps) {
  // Sheet owns the root element — the pass-throughs ride it (the ref
  // lands on the dialog root, where the app expects it).
  // The header mark — the FLIP's target (the shared element).
  const markRef = useRef<HTMLSpanElement | null>(null);

  // §1.19-5 + BRIEF 12: the connected shared-element morph. The opener
  // is the pressed row (Sheet grabs the same node at close time for the
  // focus return); its own .mds-entity-mark is the shared element. Runs
  // once per mount, transform-only, at the emphasized token duration —
  // and never under reduced motion, without an opener mark, or in an
  // engine without the Web Animations API (the fade alone remains).
  useEffect(() => {
    if (state !== 'idle') return;
    const target = markRef.current;
    if (!target || typeof document === 'undefined') return;
    if (typeof (target as Element & { animate?: unknown }).animate !== 'function') return;
    const reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    // The opener row: the focused press target at mount time.
    const opener = document.activeElement as HTMLElement | null;
    const origin = opener?.querySelector('.mds-entity-mark') as HTMLElement | null;
    if (!origin || origin === target) return;
    const o = origin.getBoundingClientRect();
    const t = target.getBoundingClientRect();
    if (o.width < 1 || o.height < 1 || t.width < 1 || t.height < 1) return;
    const dx = o.left + o.width / 2 - (t.left + t.width / 2);
    const dy = o.top + o.height / 2 - (t.top + t.height / 2);
    const sx = o.width / t.width;
    const sy = o.height / t.height;
    if (Math.abs(dx) < 1 && Math.abs(dy) < 1 && Math.abs(sx - 1) < 0.02) return;
    // The token duration/ease read from the computed style — never a
    // raw value in the source (ds-raw-values).
    const rootStyle = getComputedStyle(document.documentElement);
    // A8/F5.6: the open transition reads the ladder's duration-lg (the
    // old emphasized 360 kept its value under the lg name).
    const ms = parseFloat(rootStyle.getPropertyValue('--mds-motion-duration-lg')) || 360;
    const ease = rootStyle.getPropertyValue('--mds-motion-ease-micro').trim() || 'ease';
    target.animate(
      [
        { transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})` },
        { transform: 'translate(0, 0) scale(1, 1)' },
      ],
      { duration: ms, easing: ease, fill: 'backwards' },
    );
  }, [state]);

  const classes = ['mds-object-sheet', className].filter(Boolean).join(' ');

  // §1.19-4, error: ErrorState alone in the content's place — the fetch
  // failed on open, there is nothing to keep above a banner.
  if (state === 'error') {
    return (
      <Sheet
        label={label}
        onDismiss={onDismiss}
        onClosed={onClosed}
        className={classes}
        id={id}
        style={style}
        ref={ref}
        data-ds-check="object-sheet"
        {...(rest as Record<string, unknown>)}
      >
        <ErrorState onRetry={onRetry} />
      </Sheet>
    );
  }

  // §1.19-4, loading: the header skeleton and two surface skeletons.
  if (state === 'loading') {
    return (
      <Sheet
        label={label}
        onDismiss={onDismiss}
        onClosed={onClosed}
        className={classes}
        id={id}
        style={style}
        ref={ref}
        data-ds-check="object-sheet"
        {...(rest as Record<string, unknown>)}
      >
        <div className="mds-object-header mds-object-header--loading" aria-busy="true">
          <Skeleton variant="mark" />
          <div className="mds-object-header-main">
            <Skeleton variant="body" />
            <Skeleton variant="caption" />
          </div>
        </div>
        <Surface aria-busy="true">
          <div className="mds-object-skeleton-lines">
            <Skeleton variant="body" />
            <Skeleton variant="body" />
            <Skeleton variant="caption" />
          </div>
        </Surface>
        <Surface aria-busy="true">
          <div className="mds-object-skeleton-lines">
            <Skeleton variant="body" />
            <Skeleton variant="caption" />
          </div>
        </Surface>
      </Sheet>
    );
  }

  // §1.19-2 part 1: the object header in the spec's own sequence —
  // the mark 64 at the start of its row, 12, the full-width two-line
  // title (below the close/actions corner, so it never squeezes beside
  // it), then the meta row (the figure and the badge). In the locked
  // state the header stays — the object is known; only its content is
  // outside the role's permission.
  const header = (
    <div className="mds-object-header">
      <span className="mds-object-header-mark" ref={markRef}>
        {leading}
      </span>
      <h2 className="mds-object-header-title mds-type-title-section">{label}</h2>
      <div className="mds-object-header-meta">
        {value}
        {trailing}
      </div>
    </div>
  );

  return (
    <Sheet
      label={label}
      accessibilityLabel={accessibilityLabel ?? label}
      header={header}
      headerActions={headerActions}
      onDismiss={onDismiss}
      onClosed={onClosed}
      className={classes}
      id={id}
      style={style}
      ref={ref}
      data-ds-check="object-sheet"
      {...(rest as Record<string, unknown>)}
    >
      {state === 'locked' ? (
        // §1.19-4: PermissionNotice in place of the content — inside a
        // Surface (the Well's composition rule, 23.21).
        <Surface>
          <PermissionNotice />
        </Surface>
      ) : (
        children
      )}
    </Sheet>
  );
}
