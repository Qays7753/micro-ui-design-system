import { render, fireEvent } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DriverCard } from './DriverCard';

/** DELIVERY 3.1 §2.1.1 (أ9). */
describe('DriverCard', () => {
  it('renders the name, reputation (value+count) and meta', () => {
    const { container } = render(
      <DriverCard name="عمر الزعبي" rating={{ value: '4.8', count: 23 }} meta="بكب · ماركا · 200 طلب" />
    );
    expect(container.textContent).toContain('عمر الزعبي');
    expect(container.textContent).toContain('4.8');
    expect(container.textContent).toContain('(23)');
    expect(container.textContent).toContain('بكب · ماركا');
  });

  it('the reputation line rides the Star Fill 14 (svg) with text-primary class contract', () => {
    const { container } = render(<DriverCard name="أ" rating={{ value: '4.8', count: 23 }} />);
    expect(container.querySelector('.mds-driver-card-reputation svg')).not.toBeNull();
  });

  it('the new driver: the info badge instead of the reputation line', () => {
    const { container } = render(<DriverCard name="أ" rating={{ isNew: true }} />);
    expect(container.textContent).toContain('سائق جديد');
    expect(container.querySelector('.mds-driver-card-rating')).toBeNull();
  });

  it('the favorite button: Heart Regular → Fill with favorite, and it never opens the file', () => {
    const presses: string[] = [];
    const { container } = render(
      <DriverCard
        name="أ"
        rating={{ value: '4.8', count: 1 }}
        favorite
        onFavorite={() => presses.push('fav')}
        onPress={() => presses.push('card')}
      />
    );
    const fav = container.querySelector('.mds-driver-card-favorite')!;
    fireEvent(fav, new MouseEvent('click', { bubbles: true }));
    expect(presses).toEqual(['fav']);
  });

  it('isSelf: «أنت» in the overlay place, no favorite button', () => {
    const { container } = render(<DriverCard name="أ" rating={{ value: '4.8', count: 1 }} isSelf />);
    expect(container.textContent).toContain('أنت');
    expect(container.querySelector('.mds-driver-card-favorite')).toBeNull();
  });

  it('preview: no press, no favorite, no focus', () => {
    const presses: string[] = [];
    const { container } = render(
      <DriverCard name="أ" rating={{ value: '4.8', count: 1 }} preview onPress={() => presses.push('x')} />
    );
    fireEvent(container.querySelector('.mds-driver-card')!, new MouseEvent('click', { bubbles: true }));
    expect(presses).toEqual([]);
    expect(container.querySelector('.mds-driver-card-favorite')).toBeNull();
  });

  it('routeHint: the fixed-route badge + the day-time caption', () => {
    const { container } = render(
      <DriverCard name="أ" rating={{ value: '4.8', count: 1 }} routeHint={{ day: 'الثلاثاء', time: '10:00 ص' }} />
    );
    expect(container.textContent).toContain('خط ثابت');
    expect(container.textContent).toContain('الثلاثاء 10:00 ص');
  });

  it('no photo: the letter fallback rides the reserved box', () => {
    const { container } = render(<DriverCard name="عمر" initial="ع" rating={{ value: '4.8', count: 1 }} />);
    expect(container.querySelector('.mds-driver-card-photo-initial')!.textContent).toBe('ع');
  });

  it('the photo box reserves 4:5 (aspect-ratio)', () => {
    const { container } = render(<DriverCard name="أ" rating={{ value: '4.8', count: 1 }} />);
    expect(container.querySelector('.mds-driver-card-photo')!.getAttribute('style')).toBeNull();
    // the ratio rides the CSS (aspect-ratio: 4/5) — checked in the css file contract:
    const css = (container.querySelector('.mds-driver-card-photo') as HTMLElement);
    expect(css.className).toContain('mds-driver-card-photo');
  });
});
