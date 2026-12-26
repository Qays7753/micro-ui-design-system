import { render, fireEvent, act, cleanup } from '@testing-library/react';
import { describe, expect, it, vi, afterEach } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { t, pluralNouns } from '../../i18n/ar';
import { pluralAr } from '../../i18n/plural';
import { NotificationsButton } from './NotificationsButton';
import { getToken } from '../../tokens/tokens';
import { NotificationsButtonStates } from './NotificationsButton.states';

afterEach(cleanup);

describe('NotificationsButton (BRIEF 9.1, 23.24(2))', () => {
  it('renders the bell inside a 48 zone with no dot at 0', () => {
    const { container } = render(<NotificationsButton onPress={() => {}} />);
    const btn = container.querySelector('.mds-notifications-button') as HTMLElement;
    expect(btn.querySelector('svg')).not.toBeNull();
    expect(container.querySelector('.mds-notifications-dot')).toBeNull();
    const css = readFileSync(join(__dirname, 'NotificationsButton.css'), 'utf8');
    expect(css).toContain('width: var(--mds-size-touch-min)');
    expect(NotificationsButtonStates).toContain('default');
  });

  it('shows the dot when unread (23.24(2))', () => {
    const { container } = render(<NotificationsButton value={3} onPress={() => {}} />);
    expect(container.querySelector('.mds-notifications-dot')).not.toBeNull();
    expect(NotificationsButtonStates).toContain('unreadDot');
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

  it('the dot is dot-unread brand-anchor with a canvas ring', () => {
    const css = readFileSync(join(__dirname, 'NotificationsButton.css'), 'utf8');
    expect(css).toContain('var(--mds-size-dot-unread)');
    expect(css).toContain('inset-inline-end');
    expect(css).toContain('var(--mds-color-brand-anchor)');
    expect(css).toContain('var(--mds-color-canvas)');
  });
});

describe('NotificationsButton variant="count" (micro-r4/1-notifications §2)', () => {
  it('renders the tile 40 with the bell 22 and the count circle with the number', () => {
    const { container } = render(<NotificationsButton variant="count" value={3} onPress={() => {}} />);
    const btn = container.querySelector('.mds-notifications-button--count') as HTMLElement;
    expect(btn).not.toBeNull();
    expect(btn.querySelector('.mds-notifications-tile')).not.toBeNull();
    expect(btn.querySelector('.mds-notifications-bell')).not.toBeNull();
    const count = btn.querySelector('.mds-notifications-count') as HTMLElement;
    expect(count.textContent).toBe('3');
    expect(count.getAttribute('aria-hidden')).toBe('true');
  });

  it('shows «9+» above nine (§2)', () => {
    const { container } = render(<NotificationsButton variant="count" value={12} onPress={() => {}} />);
    expect(container.querySelector('.mds-notifications-count')?.textContent).toBe('9+');
  });

  it('at zero the circle hides and the name stays plain', () => {
    const { container } = render(<NotificationsButton variant="count" onPress={() => {}} />);
    const btn = container.querySelector('.mds-notifications-button--count') as HTMLElement;
    expect(btn.querySelector('.mds-notifications-count')).toBeNull();
    expect(btn.getAttribute('aria-label')).toBe(t('sr.notifications'));
  });

  it('the reader hears the NEW count: «الإشعارات، 3 جديدة» (§2)', () => {
    const { container } = render(<NotificationsButton variant="count" value={3} onPress={() => {}} />);
    const btn = container.querySelector('.mds-notifications-button--count') as HTMLElement;
    expect(btn.getAttribute('aria-label')).toBe(
      t('sr.notificationsCount', { counted: pluralAr(3, pluralNouns.newNotifications) }),
    );
  });

  it('a notification ARRIVING swings the bell once (motion.bell-swing)', async () => {
    const { container, rerender } = render(<NotificationsButton variant="count" value={2} onPress={() => {}} />);
    expect(container.querySelector('.mds-notifications-bell--swing')).toBeNull();
    await act(async () => {
      rerender(<NotificationsButton variant="count" value={3} onPress={() => {}} />);
      // the swing arms on the arrival tick (the one-shot class restarts
      // through the state so a re-arrival re-arms it)
      await new Promise((r) => setTimeout(r, 30));
    });
    expect(container.querySelector('.mds-notifications-bell--swing')).not.toBeNull();
    // the swing drops after the token's own duration — one swing, re-armed
    const ms = getToken('motion.bell-swing.ms');
    await act(async () => {
      await new Promise((r) => setTimeout(r, ms + 120));
    });
    expect(container.querySelector('.mds-notifications-bell--swing')).toBeNull();
  });

  it('the swing rides the token and reduced motion never starts it (§2)', async () => {
    const css = readFileSync(join(__dirname, 'NotificationsButton.css'), 'utf8');
    expect(css).toContain('var(--mds-motion-bell-swing-ms)');
    expect(css).toContain('var(--mds-motion-bell-swing-from-deg)');
    expect(css).toContain('@media (prefers-reduced-motion: reduce)');
    expect(NotificationsButtonStates).toContain('countVariant');
  });
});
