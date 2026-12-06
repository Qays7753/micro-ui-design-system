/**
 * ProjectSwitcher — the project/role switcher trigger (BRIEF 9.1, 23.20)
 * + the account entry (ACCOUNT-PANEL-1.0 §ج, unit أ16).
 *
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
 */
import { usePress } from '../../lib/use-press';
import { EntityMark } from '../EntityMark/index';
import { ExpandIcon } from '../../icons';
import type { ProjectSwitcherProps } from './ProjectSwitcher.types';
import './ProjectSwitcher.css';

export function ProjectSwitcher({
  label,
  caption,
  locked = false,
  subject = 'project',
  src,
  target = 'sheet',
  expanded,
  onPress,
  className,
  id,
  style,
  ref,
  ...rest
}: ProjectSwitcherProps) {
  const { isPressed, pressProps } = usePress({ onPress });

  const classes = [
    'mds-project-switcher',
    isPressed ? 'mds-project-switcher--pressed' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const showCaret = target === 'panel' ? true : !locked;

  return (
    <button
      ref={ref}
      id={id}
      style={style}
      type="button"
      className={classes}
      data-ds-check="project-switcher"
      aria-haspopup={target === 'panel' ? 'dialog' : undefined}
      aria-expanded={expanded}
      {...rest}
      {...pressProps}
    >
      <EntityMark
        size="sm"
        variant="canvas"
        value={label}
        src={subject === 'person' ? src : undefined}
      />
      <span className="mds-project-switcher-text">
        <span className="mds-project-switcher-name mds-type-body-strong">{label}</span>
        {caption ? (
          <span className="mds-project-switcher-role">{caption}</span>
        ) : null}
      </span>
      {showCaret ? <ExpandIcon className="mds-project-switcher-caret" /> : null}
    </button>
  );
}
