import { render, fireEvent, cleanup } from '@testing-library/react';
import { describe, expect, it, vi, afterEach } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ar } from '../../i18n/ar';
import { NavTodayIcon, NavFinanceIcon, NavOrdersIcon } from '../../icons';
import { TabBar, TabBarTab } from './TabBar';
import { TabBarStates } from './TabBar.states';

const L1 = ar['nav.todayLong'].text;
const L2 = ar['nav.finance'].text;

afterEach(cleanup);

describe('TabBar (K7, Decision 49)', () => {
  it('renders 2-5 TabBarTab children as role=tablist with role=tab buttons', () => {
    const { container } = render(
      <TabBar>
        <TabBarTab label={L1} icon={NavTodayIcon} onPress={() => {}} />
        <TabBarTab label={L2} icon={NavFinanceIcon} onPress={() => {}} />
      </TabBar>,
    );
    expect(container.querySelector('.mds-tab-bar')?.getAttribute('role')).toBe('tablist');
    expect(container.querySelectorAll('.mds-tab').length).toBe(2);
    expect(container.querySelector('.mds-tab-icon svg')).not.toBeNull();
    expect(TabBarStates).toContain('twoTabs');
  });

  it('the selected tab carries aria-current=page and aria-selected (23.17)', () => {
    const { container } = render(
      <TabBar>
        <TabBarTab label={L1} icon={NavTodayIcon} onPress={() => {}} />
        <TabBarTab label={L2} icon={NavFinanceIcon} selected onPress={() => {}} />
      </TabBar>,
    );
    const tabs = container.querySelectorAll('.mds-tab');
    expect((tabs[1] as HTMLElement).getAttribute('aria-current')).toBe('page');
    expect((tabs[0] as HTMLElement).getAttribute('aria-current')).toBeNull();
    expect((tabs[1] as HTMLElement).getAttribute('aria-selected')).toBe('true');
  });

  it('K7: the component picks the icon weight from selected itself', () => {
    const { container } = render(
      <TabBar>
        <TabBarTab label={L1} icon={NavTodayIcon} onPress={() => {}} />
        <TabBarTab label={L2} icon={NavFinanceIcon} selected onPress={() => {}} />
      </TabBar>,
    );
    const icons = Array.from(container.querySelectorAll('.mds-tab-icon svg'));
    // The active icon renders the FILL path branch, the inactive the
    // Regular one — the component picks the weight from `selected`
    // (K7), and the two Phosphor branches differ in `d`.
    expect(icons.length).toBe(2);
    expect(icons[0].innerHTML).not.toBe(icons[1].innerHTML);
  });

  it('K7: the badge renders the pill, 99+ from 100, and the dot for true', () => {
    const { container } = render(
      <TabBar>
        <TabBarTab label={L1} icon={NavTodayIcon} badge={3} badgeLabel="اليوم، 3 تحتاج تحديثاً" onPress={() => {}} />
        <TabBarTab label={L2} icon={NavFinanceIcon} badge={150} badgeLabel="المالية، 150" onPress={() => {}} />
        <TabBarTab label="الطلبات" icon={NavOrdersIcon} badge badgeLabel="الطلبات، جديد" onPress={() => {}} />
      </TabBar>,
    );
    const texts = container.querySelectorAll('.mds-tab-badge-text');
    expect(texts[0]?.textContent).toBe('3');
    expect(texts[1]?.textContent).toBe('99+');
    // badge=true renders the dot form: no text child, data-badge="dot".
    expect(texts.length).toBe(2);
    const tabs = container.querySelectorAll('.mds-tab');
    expect((tabs[2] as HTMLElement).getAttribute('data-badge')).toBe('dot');
    expect((tabs[0] as HTMLElement).getAttribute('data-badge')).toBe('number');
    // badgeLabel rides aria-label on the tab for the screen reader.
    expect((tabs[0] as HTMLElement).getAttribute('aria-label')).toContain('3 تحتاج تحديثاً');
  });

  it('value drives the default selected tab', () => {
    const { container } = render(
      <TabBar value={1}>
        <TabBarTab label={L1} icon={NavTodayIcon} onPress={() => {}} />
        <TabBarTab label={L2} icon={NavFinanceIcon} onPress={() => {}} />
      </TabBar>,
    );
    expect(container.querySelectorAll('.mds-tab--active').length).toBe(1);
    expect((container.querySelectorAll('.mds-tab')[1] as HTMLElement).getAttribute('aria-current')).toBe('page');
  });

  it('the top hairline is permanent (23.16, unlike ContextBar)', () => {
    const css = readFileSync(join(__dirname, 'TabBar.css'), 'utf8');
    expect(css).toContain('border-top: var(--mds-border-hairline) solid var(--mds-color-surface-edge)');
  });

  it('K7: the active capsule carries brand-selected-bg, the tab root stays transparent', () => {
    const css = readFileSync(join(__dirname, 'TabBar.css'), 'utf8');
    expect(css).toContain('.mds-tab--active .mds-tab-capsule {\n  background-color: var(--mds-color-brand-selected-bg);');
    expect(css).toContain('.mds-tab--active {\n  color: var(--mds-color-text-primary);\n  background-color: transparent;');
  });

  it('K7 + L11: the safe area rides the BAR outside the 64, never inside a tab', () => {
    // Decision 49: padding-block-end: env(safe-area-inset-bottom) ON
    // .mds-tab-bar, REMOVED from .mds-tab — the tab is 64 always. The
    // library var is --mds-safe-bottom (L11) so checks can force insets.
    const css = readFileSync(join(__dirname, 'TabBar.css'), 'utf8');
    expect(css).toContain('padding-block-end: var(--mds-safe-bottom)');
    const tabBlock = css.split('.mds-tab {')[1]?.split('}')[0] ?? '';
    expect(tabBlock).not.toContain('safe-area-inset-bottom');
    expect(tabBlock).not.toContain('safe-bottom');
    expect(tabBlock).toContain('min-height: var(--mds-size-tab-bar)');
  });

  it('64 height + max item width 120 (23.20)', () => {
    const css = readFileSync(join(__dirname, 'TabBar.css'), 'utf8');
    expect(css).toContain('min-height: var(--mds-size-tab-bar)');
    expect(css).toContain('max-width: var(--mds-size-tab-item-max-width)');
  });

  it('DIAGNOSIS-PHONE #14: the bar carries its own width immunity (max-width 100vw)', () => {
    const css = readFileSync(join(__dirname, 'TabBar.css'), 'utf8');
    expect(css).toContain('max-width: 100vw');
  });

  it('ج2/#14 — the label WRAPS, never the ellipsis; the bar grows with it', () => {
    const css = readFileSync(join(__dirname, 'TabBar.css'), 'utf8');
    const labelBlock = css.split('.mds-tab-label {')[1]?.split('}')[0] ?? '';
    expect(labelBlock).not.toContain('white-space: nowrap');
    expect(labelBlock).not.toContain('text-overflow: ellipsis');
    expect(labelBlock).not.toContain('overflow: hidden');
    expect(labelBlock).toContain('text-align: center');
    expect(labelBlock).toContain('max-width: 100%');
    expect(labelBlock).toContain('overflow-wrap: anywhere');
    expect(css).toContain('min-height: var(--mds-size-tab-bar)');
    expect(css).not.toMatch(/^\s*height:\s*64px\s*;/m);
    expect(css).not.toMatch(/^\s*height:\s*var\(--mds-size-tab-bar\)\s*;/m);
  });

  it('tabs are equal width (flex 1 1 0) per 23.20', () => {
    const css = readFileSync(join(__dirname, 'TabBar.css'), 'utf8');
    expect(css).toContain('flex: 1 1 0');
  });

  it('selects a tab on tap', () => {
    const onPress = vi.fn();
    const { container } = render(
      <TabBar>
        <TabBarTab label={L1} icon={NavTodayIcon} onPress={() => {}} />
        <TabBarTab label={L2} icon={NavFinanceIcon} onPress={onPress} />
      </TabBar>,
    );
    const tabs = container.querySelectorAll('.mds-tab');
    fireEvent.pointerDown(tabs[1], { pointerId: 1, clientX: 5, clientY: 5 });
    fireEvent.pointerUp(tabs[1], { pointerId: 1 });
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});

describe('TabBar على خط كبير (MICRO-R8-3)', () => {
  it('مقاس الكلمة محدود بعرض التبويب، فلا تنكسر', async () => {
    const { readFileSync } = await import('node:fs');
    const { join } = await import('node:path');
    const css = readFileSync(join(__dirname, 'TabBar.css'), 'utf8');
    const label = css.match(/\n\.mds-tab-label \{[^}]*\}/s)?.[0] ?? '';
    expect(label).toMatch(/font-size:\s*min\(var\(--mds-type-tab-label-size\), 26\.5cqi\)/);
  });
});
