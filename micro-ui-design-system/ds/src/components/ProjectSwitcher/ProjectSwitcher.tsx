/**
 * ProjectSwitcher — the project/role switcher trigger (BRIEF 9.1, 23.20)
 * + the account entry (ACCOUNT-PANEL-1.0 §ج, unit أ16)
 * + the main screens' account box (MAIN-SCREENS-1.1 §1.2/§1.5, unit ج3).
 *
 * default appearance (بقاؤه كما هو):
 * - EntityMark 32 + name `body-strong` + role `micro` in text-secondary
 *   + the expand caret (CaretDown Bold 16, 23.23).
 * - ONE project AND one role => no caret at all (9.1: «من له مشروع
 *   ودور واحد لا يرى السهم») — `locked` — UNLESS target="panel": the
 *   account panel opens for every user, so its caret shows always (ب1).
 * - subject="person": the mark carries the person's photo (`src`) or
 *   their name's letter — the personal roles' entry (ب1/ب9.3).
 * - target="panel": aria-haspopup="dialog" (ب8) + aria-expanded through
 *   `expanded`; no visible open state (ب1: «لا تغيير مرئي، فاللوحة
 *   تغطيه»).
 * - The name ellipsizes and NEVER pushes the bar's buttons: the 23.20
 *   row fixes min 120 / max bar-width − 3×48 − 16.
 * - Press/focus through the shared use-press treatment (23.2).
 *
 * appearance="bar" (ج3, MAIN-SCREENS-1.1 §1.2 — the account box):
 * - The bar's tile family (§1.1): a flexible tile 40 visible
 *   (size.bar-button, surface + hairline surface-edge + radius.md)
 *   riding the 48 touch, EntityMark 32 (radius.entity-32), space-8, the
 *   two-line column (label-strong name / micro role), space-4 start /
 *   space-12 end padding — NO caret (§1.2: «بلا سهم»).
 * - Opens the account panel: aria-haspopup="dialog" + aria-expanded
 *   (§1.5), the name «{line1}، {line2}. الحساب والإعدادات» and, with
 *   `unread`, «، فيه جديد في واجهة أخرى» (§1.5's reader contract).
 * - `unread` (§1.2): the other-interface dot — size.dot-unread in
 *   role.dot-unread with a size.dot-unread-ring ring of surface, on the
 *   mark's top-END corner.
 * - Font 200% (§1.5): the role line yields by MEASURED fit (the hero
 *   measurer's own discipline — the transient measurer never settles in
 *   the DOM, and the decision never loops) so the box stays 40 visible
 *   and the name stays one ellipsized line. Pressed: the tile fills
 *   surface-pressed with press-scale.surface (§1.1's wide square row).
 */
import { useLayoutEffect, useRef, useState } from 'react';
import { usePress } from '../../lib/use-press';
import { EntityMark } from '../EntityMark/index';
import { ExpandIcon } from '../../icons';
import { t } from '../../i18n/ar';
import { getToken } from '../../tokens/tokens';
import type { ProjectSwitcherProps } from './ProjectSwitcher.types';
import './ProjectSwitcher.css';

/** The tile's own height budget — size.bar-button from tokens.json by
 *  name through getToken, no raw value (ج3, §1.1). */
const BAR_BUTTON: number = getToken('size.bar-button');

export function ProjectSwitcher({
  label,
  caption,
  locked = false,
  subject = 'project',
  src,
  target = 'sheet',
  appearance = 'default',
  unread = false,
  expanded,
  onPress,
  className,
  id,
  style,
  ref,
  ...rest
}: ProjectSwitcherProps) {
  const { isPressed, pressProps } = usePress({ onPress });

  const bar = appearance === 'bar';
  /* K4 (A4): the panel-header form — title-card name, the caret always,
   * rotating 180° while expanded. */
  const panel = appearance === 'panel';

  // §1.5 (ج3): the role line yields at font 200% by MEASURED fit — the
  // transient measurer (both lines at their own sizes, out of the flow)
  // lives only inside the layout effect's tick: attached, read, removed
  // synchronously. The settled DOM never carries it, and the decision
  // never loops: the compact modifier rides the ROLE element itself (not
  // an ancestor rule) so the measurer's own role line is never hidden by
  // the class its measurement produces.
  const [barCompact, setBarCompact] = useState(false);
  const columnRef = useRef<HTMLSpanElement | null>(null);
  useLayoutEffect(() => {
    if (!bar) return;
    const host = columnRef.current;
    if (!host) return;
    const m = document.createElement('span');
    m.className = 'mds-project-switcher-measure mds-project-switcher-text';
    m.setAttribute('aria-hidden', 'true');
    const name = document.createElement('span');
    name.className = 'mds-project-switcher-name mds-type-label-strong';
    name.textContent = label;
    const role = document.createElement('span');
    role.className = 'mds-project-switcher-role';
    role.textContent = caption ?? '';
    m.append(name, role);
    host.appendChild(m);
    const doesNotFit = m.offsetHeight > BAR_BUTTON + 1;
    m.remove();
    setBarCompact((was) => (was === doesNotFit ? was : doesNotFit));
  });

  const classes = [
    'mds-project-switcher',
    bar ? 'mds-project-switcher--bar' : '',
    panel ? 'mds-project-switcher--panel' : '',
    isPressed ? 'mds-project-switcher--pressed' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  // §1.2 (ج3): the bar carries NO caret — the box IS the whole entry.
  // The default appearance keeps 9.1's caret rule (target="panel" keeps
  // it always — ب1).
  const showCaret = bar ? false : target === 'panel' || panel ? true : !locked;

  // §1.5 (ج3): the account box names itself — «{line1}، {line2}.
  // الحساب والإعدادات» (+ the other-interface phrase with the dot).
  // The default appearance keeps its content name (9.1).
  const ariaName = bar
    ? unread
      ? t('account.entryNameUnread', {
        name: t('account.entryName', { line1: label, line2: caption ?? '' }),
      })
      : t('account.entryName', { line1: label, line2: caption ?? '' })
    : undefined;

  return (
    <button
      ref={ref}
      id={id}
      style={style}
      type="button"
      className={classes}
      data-ds-check="project-switcher"
      aria-label={ariaName}
      aria-haspopup={bar || target === 'panel' ? 'dialog' : undefined}
      aria-expanded={expanded}
      {...rest}
      {...pressProps}
    >
      {bar ? (
        <span className="mds-project-switcher-tile" aria-hidden="true" data-ds-check="project-switcher-bar" />
      ) : null}
      <span className="mds-project-switcher-mark">
        <EntityMark
          size="sm"
          variant={bar ? 'surface' : 'canvas'}
          value={label}
          src={subject === 'person' ? src : undefined}
        />
        {bar && unread ? (
          <span className="mds-project-switcher-dot" aria-hidden="true" data-ds-check="project-switcher-bar-dot" />
        ) : null}
      </span>
      <span className="mds-project-switcher-text" ref={bar ? columnRef : undefined}>
        <span
          className={[
            'mds-project-switcher-name',
            bar ? 'mds-type-label-strong' : panel ? 'mds-type-title-card' : 'mds-type-body-strong',
          ].join(' ')}
        >
          {label}
        </span>
        {caption ? (
          <span
            className={[
              'mds-project-switcher-role',
              bar && barCompact ? 'mds-project-switcher-role--bar-compact' : '',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            {caption}
          </span>
        ) : null}
      </span>
      {showCaret ? (
        <ExpandIcon
          className={[
            'mds-project-switcher-caret',
            /* K4: the caret rotates 180° while the list under the panel
             * header is open (motion.duration.xs — the quick token today;
             * A8's ladder renames it). */
            panel && expanded ? 'mds-project-switcher-caret--open' : '',
          ]
            .filter(Boolean)
            .join(' ')}
        />
      ) : null}
    </button>
  );
}
