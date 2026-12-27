/**
 * PageHeader — the page title block (BRIEF 9.1, 23.16, 23.20, 27.3).
 *
 * - `title-screen` 28/36 on `canvas`, TWO lines max; content follows the
 *   screen margins (16 phone / 24 tablet, 23.20).
 * - Sub screens: the app's back IconButton (23.2) rides `leading`; with
 *   the host's `caption` scroll signal the title collapses to the
 *   compact `label-strong` form beside that button (9.1) — no hairline
 *   of its own (the bar carries the scrolled hairline, 23.16).
 * - Main screens never collapse (9.1: the ProjectSwitcher owns the bar).
 */
import type { PageHeaderProps } from './PageHeader.types';
import './PageHeader.css';

export function PageHeader({
  label,
  leading,
  caption = false,
  trailing,
  className,
  id,
  style,
  ref,
  ...rest
}: PageHeaderProps) {
  const classes = [
    'mds-page-header',
    caption && leading ? 'mds-page-header--collapsed' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <header ref={ref} id={id} style={style} className={classes} data-ds-check="page-header" {...rest}>
      {leading}
      {/* القرار 28 (DESIGN-STANDARD-4.0): العنوان h2 — h1
          الوحيد في الشاشة صار مربع العنوان والبحث في ContextBar (K1.2)،
          وPageHeader يبقى لما ليس اسم الشاشة (اسم الخطوة، وسطر تحت
          العنوان). */}
      <h2 className="mds-page-header-title">{label}</h2>
      {trailing ? <div className="mds-page-header-end">{trailing}</div> : null}
    </header>
  );
}
