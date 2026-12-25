/**
 * TabBar — the bottom tab bar (K7, Decision 49).
 *
 * - The bar: 64 (size.tab-bar) with the safe area OUTSIDE it (L11 —
 *   padding-block-end on the bar, never inside the tab's height), the
 *   permanent surface-edge top hairline (23.16), layer.bars (23.15).
 * - The tab (64 anatomy, K7): 6 tab-padding-top, the 56×32 capsule
 *   (size.tab-indicator), 2 tab-label-gap, the label, 8
 *   tab-padding-bottom. Active: capsule in brand-selected-bg, Fill icon
 *   in brand-logo, label micro text-primary. Inactive: Regular icon in
 *   text-secondary, label type.tab-label (500). Press: the capsule
 *   alone fills (surface-pressed under the normal tab,
 *   brand-selected-pressed under the active one) — «لا يُلوَّن
 *   مستطيل التبويب كله».
 * - The capsule widens 24→56 over motion.quick; reduced motion shows
 *   it instantly (K7).
 * - The badge (K7): number → the 16-high pill in brand-anchor (99+
 *   from 100), true → the 8×8 dot, on the icon's top END corner (the
 *   left corner in Arabic), with badgeLabel for the screen reader.
 * - The component picks the icon weight from `selected` itself
 *   («والمكوّن يختار الوزن من selected»); icon is required.
 * - The active tab carries aria-current="page" (23.17); the app owns
 *   the order — the component forces no tab position.
 */
import { Children, type ReactElement } from 'react';
import { usePress } from '../../lib/use-press';
import type { TabBarProps, TabBarTabProps } from './TabBar.types';
import './TabBar.css';

function TabBadge({ value }: { value: number | boolean }) {
  const numeric = typeof value === 'number' ? value : null;
  const text = numeric === null ? null : numeric >= 100 ? '99+' : String(numeric);
  return (
    <span className="mds-tab-badge" aria-hidden="true">
      {text === null ? null : <span className="mds-tab-badge-text">{text}</span>}
    </span>
  );
}

function TabBarTab({
  label,
  selected = false,
  icon: Icon,
  badge,
  badgeLabel,
  onPress,
  className,
  ref,
  ...rest
}: TabBarTabProps) {
  const { isPressed, pressProps } = usePress({ onPress });

  const classes = [
    'mds-tab',
    selected ? 'mds-tab--active' : '',
    isPressed ? 'mds-tab--pressed' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      ref={ref}
      type="button"
      role="tab"
      className={classes}
      aria-selected={selected}
      aria-current={selected ? 'page' : undefined}
      aria-label={badge !== undefined && badge !== false && badgeLabel ? badgeLabel : undefined}
      tabIndex={selected ? 0 : -1}
      data-badge={badge !== undefined && badge !== false ? (typeof badge === 'number' ? 'number' : 'dot') : undefined}
      {...rest}
      {...pressProps}
    >
      <span className="mds-tab-capsule" aria-hidden="true">
        {badge !== undefined && badge !== false ? <TabBadge value={badge} /> : null}
        <span className="mds-tab-icon">
          <Icon size={24} weight={selected ? 'fill' : 'regular'} />
        </span>
      </span>
      <span className="mds-tab-label">{label}</span>
    </button>
  );
}

export function TabBar({
  children,
  value,
  onChange,
  className,
  id,
  style,
  ref,
  ...rest
}: TabBarProps) {
  // value drives the roving tabindex even for uncontrolled usage; the
  // TabBarTab itself carries the visual selected state. If ANY child
  // carries an explicit `selected`, the app owns the selection fully
  // and the positional default never applies.
  const childrenArray = Children.toArray(children) as ReactElement[];
  const explicit = childrenArray.some(
    (c) => c && typeof c === 'object' && 'props' in c
      && (c.props as Partial<TabBarTabProps>).selected !== undefined,
  );
  const activeIndex = value ?? 0;

  return (
    <div
      ref={ref}
      id={id}
      style={style}
      className={['mds-tab-bar', className].filter(Boolean).join(' ')}
      role="tablist"
      data-ds-check="tab-bar"
      {...rest}
    >
      {childrenArray.map((child, index) => {
        if (child && typeof child === 'object' && 'props' in child) {
          const childProps = child.props as Partial<TabBarTabProps>;
          const selected = explicit
            ? childProps.selected === true
            : index === activeIndex;
          // The bar also reports the index to onChange (23.18), while
          // the tab's own onPress stays the app's handler.
          const tabOnPress = () => {
            childProps.onPress?.();
            onChange?.(index);
          };
          return {
            ...child,
            props: { ...childProps, selected, onPress: tabOnPress },
          } as ReactElement;
        }
        return child;
      })}
    </div>
  );
}

export { TabBarTab };
