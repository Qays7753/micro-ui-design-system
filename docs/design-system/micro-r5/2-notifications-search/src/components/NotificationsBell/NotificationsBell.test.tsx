import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { NotificationsBell } from './NotificationsBell';

describe('NotificationsBell', () => {
  it('حتى 9، ثم 9+، والاهتزاز مع الوصول وحده', () => {
    const { container, rerender } = render(<NotificationsBell count={9} arrivalKey="a" label="الإشعارات، 9 جديدة" onPress={vi.fn()} />);
    const swinging = () => container.querySelector('.mds-notifications-bell-swing--on');
    expect(screen.getByText('9')).toBeTruthy();
    expect(swinging()).toBeNull();
    rerender(<NotificationsBell count={10} arrivalKey="b" label="الإشعارات، 10 جديدة" onPress={vi.fn()} />);
    expect(screen.getByText('9+')).toBeTruthy();
    expect(swinging()).not.toBeNull();
    rerender(<NotificationsBell count={0} arrivalKey="b" label="الإشعارات" onPress={vi.fn()} />);
    expect(container.querySelector('.mds-notifications-bell--new')).toBeNull();
  });
});
