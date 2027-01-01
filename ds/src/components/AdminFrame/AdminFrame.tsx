/**
 * AdminFrame.tsx — MICRO-ADMIN: the console's frame.
 *
 * One navigation, two homes: beside the page on the laptop, inside
 * SidePanel on the phone. CSS alone chooses (64rem), so nothing jumps when
 * the first frame paints. No routing, no storage, no network here.
 */
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { MenuIcon, ArrowBackIcon, SearchIcon } from '../../icons';
import { t } from '../../i18n/ar';
import { keyPlace } from '../../lib/key-place';
import { IconButton } from '../IconButton/index';
import { SidePanel } from '../SidePanel/index';
import type { AdminFrameItem, AdminFrameProps } from './AdminFrame.types';
import './AdminFrame.css';

export function AdminFrame({
  label,
  brand,
  groups,
  value,
  onChange,
  title,
  back,
  search,
  onSearch,
  searchLabel,
  end,
  banner,
  menuCount,
  layout = 'page',
  children,
  className,
  ref,
  ...rest
}: AdminFrameProps) {
  const [menu, setMenu] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLElement>(null);
  const phoneRef = useRef<HTMLSpanElement>(null);
  const menuRef = useRef<HTMLSpanElement>(null);

  /* D10 (جولة 9ب): شارة العدد تجلس على زاوية زرّ القائمة وتكبر مع الخط؛
     بعد عرض الزرّ كانت تمدّد فوق اسم الصفحة (مقيس 12px على 360 وخط 200%).
     الاسم يبدأ الآن بعد الجزء من الشارة الذي يجاوز الزرّ — صفر على خط 100%
     فلا يتغيّر الشكل المعتمد. */
  useLayoutEffect(() => {
    const phone = phoneRef.current;
    const menu = menuRef.current;
    const badge = menu?.querySelector<HTMLElement>('.mds-admin-frame-count');
    const title = phone?.querySelector<HTMLElement>('.mds-admin-frame-title');
    if (!phone || !menu || !badge || !title) return;
    const measure = () => {
      const m = menu.getBoundingClientRect();
      const b = badge.getBoundingClientRect();
      const t = title.getBoundingClientRect();
      /* الجهة التي يقف عليها الاسم من الزرّ هي الجهة التي تعلوها الشارة */
      const over = t.left < m.left ? m.left - b.left : b.right - m.right;
      phone.style.setProperty('--mds-admin-frame-badge-over', `${Math.max(0, Math.round(over))}px`);
    };
    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(measure);
    observer.observe(badge);
    observer.observe(menu);
    return () => observer.disconnect();
  }, [menuCount]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (keyPlace(e) !== 'Slash') return;
      const input = searchRef.current?.querySelector('input');
      if (!input) return;
      e.preventDefault();
      input.focus();
      input.select();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const go = (next: string) => {
    setMenu(false);
    onChange(next);
  };

  return (
    <div
      ref={ref}
      className={['mds-admin-frame', layout === 'pane' ? 'mds-admin-frame--pane' : '', className].filter(Boolean).join(' ')}
      data-ds-check="admin-frame"
      {...rest}
    >
      <button type="button" className="mds-admin-frame-skip mds-type-button" onClick={() => mainRef.current?.focus()}>
        {t('frame.skip')}
      </button>
      <div className="mds-admin-frame-side">
        <div className="mds-admin-frame-brand">{brand}</div>
        <Nav label={label} groups={groups} value={value} onChange={go} />
      </div>
      <header className="mds-admin-frame-bar">
        <span className="mds-admin-frame-phone" ref={phoneRef}>
          {back ? (
            <IconButton label={back.label} onPress={back.onPress}>
              <ArrowBackIcon />
            </IconButton>
          ) : (
            <span className="mds-admin-frame-menu" ref={menuRef}>
              <IconButton
                label={menuCount ? t('frame.menuCount', { count: menuCount }) : t('frame.menu')}
                aria-expanded={menu}
                onPress={() => setMenu(true)}
              >
                <MenuIcon />
              </IconButton>
              {menuCount ? <span className="mds-admin-frame-count mds-type-micro" dir="ltr" aria-hidden="true">{menuCount}</span> : null}
            </span>
          )}
          <span className="mds-admin-frame-title mds-type-title-card">{title}</span>
          <IconButton label={searchLabel} onPress={onSearch}>
            <SearchIcon />
          </IconButton>
        </span>
        <div className="mds-admin-frame-search" ref={searchRef}>{search}</div>
        {end ? <div className="mds-admin-frame-end">{end}</div> : null}
      </header>
      {banner ? <div className="mds-admin-frame-banner">{banner}</div> : null}
      <main className="mds-admin-frame-main" ref={mainRef} tabIndex={-1}>{children}</main>
      <SidePanel open={menu} title={label} closeLabel={t('sheet.close')} onDismiss={() => setMenu(false)}>
        <Nav label={label} groups={groups} value={value} onChange={go} />
        {end ? (
          <div className="mds-admin-frame-panel-end" onClick={() => setMenu(false)}>{end}</div>
        ) : null}
      </SidePanel>
    </div>
  );
}

function Nav({ label, groups, value, onChange }: Pick<AdminFrameProps, 'label' | 'groups' | 'value' | 'onChange'>) {
  return (
    <nav className="mds-admin-nav" aria-label={label}>
      {groups.map((group) => (
        <ul key={group[0]?.value} className="mds-admin-nav-group">
          {group.map((item) => (
            <li key={item.value}>
              <NavItem item={item} current={item.value === value} onPress={() => onChange(item.value)} />
            </li>
          ))}
        </ul>
      ))}
    </nav>
  );
}

function NavItem({ item, current, onPress }: { item: AdminFrameItem; current: boolean; onPress: () => void }) {
  return (
    <button
      type="button"
      className={current ? 'mds-admin-nav-item mds-admin-nav-item--current' : 'mds-admin-nav-item'}
      aria-current={current ? 'page' : undefined}
      onClick={onPress}
    >
      {item.icon}
      <span className="mds-admin-nav-label mds-type-body-strong">{item.label}</span>
      {item.count ? <span className="mds-admin-frame-count mds-type-micro" dir="ltr">{item.count}</span> : null}
      {item.dot ? (
        <span className="mds-admin-nav-dot">
          <span className="mds-visually-hidden">{t('frame.new')}</span>
        </span>
      ) : null}
    </button>
  );
}
