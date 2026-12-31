import { render, fireEvent, cleanup } from '@testing-library/react';
import { describe, expect, it, vi, afterEach } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { t, pluralNouns } from '../../i18n/ar';
import { pluralAr } from '../../i18n/plural';
import { NotificationsButton } from './NotificationsButton';
import { NotificationsButtonStates } from './NotificationsButton.states';

afterEach(cleanup);

describe('NotificationsButton (D9: عدد على مربع أبيض — micro-r4/1 §2)', () => {
  it('renders the bell on a 40 white tile inside the 48 touch zone, with no count at 0', () => {
    const { container } = render(<NotificationsButton onPress={() => {}} />);
    const btn = container.querySelector('.mds-notifications-button') as HTMLElement;
    expect(btn.querySelector('svg')).not.toBeNull();
    expect(container.querySelector('.mds-notifications-button-tile')).not.toBeNull();
    expect(container.querySelector('.mds-notifications-button-count')).toBeNull();
    const css = readFileSync(join(__dirname, 'NotificationsButton.css'), 'utf8');
    expect(css).toContain('width: var(--mds-size-touch-min)');
    expect(css).toContain('inline-size: var(--mds-size-control-xs)');
    expect(css).toContain('block-size: var(--mds-size-control-xs)');
    expect(NotificationsButtonStates).toContain('default');
    expect(NotificationsButtonStates).toContain('noCount');
  });

  it('shows the count 1 to 9 as it is, then «9+» (D9)', () => {
    const three = render(<NotificationsButton value={3} onPress={() => {}} />);
    expect(three.container.querySelector('.mds-notifications-button-count')?.textContent).toBe('3');
    expect(three.container.querySelector('.mds-notifications-button--unread')).not.toBeNull();
    three.unmount();
    const nine = render(<NotificationsButton value={9} onPress={() => {}} />);
    expect(nine.container.querySelector('.mds-notifications-button-count')?.textContent).toBe('9');
    nine.unmount();
    const ten = render(<NotificationsButton value={10} onPress={() => {}} />);
    expect(ten.container.querySelector('.mds-notifications-button-count')?.textContent).toBe('9+');
    expect(NotificationsButtonStates).toContain('count');
    expect(NotificationsButtonStates).toContain('countNinePlus');
  });

  it('the count is ltr (its digits) and sits on the tile top-left like the model (N01)', () => {
    const { container } = render(<NotificationsButton value={3} onPress={() => {}} />);
    const count = container.querySelector('.mds-notifications-button-count') as HTMLElement;
    expect(count.getAttribute('dir')).toBe('ltr');
    // the count is inside the tile (positioned against it), and the tile is
    // hidden from assistive tech — the number rides the name only.
    expect(count.closest('.mds-notifications-button-tile')?.getAttribute('aria-hidden')).toBe('true');
    const css = readFileSync(join(__dirname, 'NotificationsButton.css'), 'utf8');
    expect(css).toContain('inset-block-start: -5px');
    expect(css).toContain('inset-inline-start: -5px');
  });

  it('the count is a fixed 18px circle: every size is a px token, so it never grows with the font', () => {
    const css = readFileSync(join(__dirname, 'NotificationsButton.css'), 'utf8');
    const rule = css.split('.mds-notifications-button-count {')[1]?.split('}')[0] ?? '';
    expect(rule).toContain('block-size: var(--mds-size-notification-count)');
    expect(rule).toContain('min-inline-size: var(--mds-size-notification-count)');
    expect(rule).toContain('font-size: var(--mds-size-notification-count-text)');
    expect(rule).toContain('line-height: var(--mds-size-notification-count)');
    expect(rule).not.toMatch(/rem;/);
    expect(rule).toContain('background-color: var(--mds-color-brand-anchor)');
    expect(rule).toContain('color: var(--mds-color-on-anchor)');
  });

  it('the tile is the white surface with a hairline edge and the bell is 22 (§2 «مربع 40، وجرس 22»)', () => {
    const css = readFileSync(join(__dirname, 'NotificationsButton.css'), 'utf8');
    const tile = css.split('.mds-notifications-button-tile {')[1]?.split('}')[0] ?? '';
    expect(tile).toContain('background-color: var(--mds-color-surface)');
    expect(tile).toContain('border: var(--mds-border-hairline) solid var(--mds-color-surface-edge)');
    expect(css).toContain('width: var(--mds-size-icon-22)');
  });

  it('carries the count in the accessible name (23.17)', () => {
    const { container } = render(<NotificationsButton value={3} onPress={() => {}} />);
    const btn = container.querySelector('.mds-notifications-button') as HTMLElement;
    // The expected name is built by the same plural the component uses —
    // pluralAr(3, unread) — so the test never hardcodes Arabic copy.
    expect(btn.getAttribute('aria-label')).toBe(
      t('sr.notificationsCount', { counted: pluralAr(3, pluralNouns.unread) }),
    );
  });

  it('the label prop overrides the name (the simulator passes its own)', () => {
    const { container } = render(<NotificationsButton value={4} label="الإشعارات، 4 غير مقروءة" onPress={() => {}} />);
    const btn = container.querySelector('.mds-notifications-button') as HTMLElement;
    expect(btn.getAttribute('aria-label')).toBe('الإشعارات، 4 غير مقروءة');
  });

  it('A-critic: at zero the name stays plain — no count rides it (23.17)', () => {
    const { container } = render(<NotificationsButton onPress={() => {}} />);
    const btn = container.querySelector('.mds-notifications-button') as HTMLElement;
    expect(btn.getAttribute('aria-label')).toBe(t('sr.notifications'));
  });

  it('fires onPress on tap', () => {
    const onPress = vi.fn();
    const { container } = render(<NotificationsButton onPress={onPress} />);
    const btn = container.querySelector('.mds-notifications-button') as HTMLElement;
    fireEvent.pointerDown(btn, { pointerId: 1, clientX: 5, clientY: 5 });
    fireEvent.pointerUp(btn, { pointerId: 1 });
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('the hand-made unread dot is gone (D9 replaced it with the count)', () => {
    const { container } = render(<NotificationsButton value={3} onPress={() => {}} />);
    expect(container.querySelector('.mds-notifications-dot')).toBeNull();
    const css = readFileSync(join(__dirname, 'NotificationsButton.css'), 'utf8');
    expect(css).not.toContain('.mds-notifications-dot');
  });
});
