import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { RouteLine, mapsHref } from './RouteLine';

/** DELIVERY 3.1 §2.1.2 (أ8) + د1. */
describe('RouteLine', () => {
  const from = { title: 'عمّان، ماركا', address: 'شارع المدارس 4' };
  const to = { title: 'الزرقاء، الرصيفة', address: 'بناية 12' };

  it('full: the column + two stop blocks with titles and addresses', () => {
    const { container } = render(<RouteLine from={from} to={to} />);
    expect(container.querySelectorAll('.mds-route-line-stop').length).toBe(2);
    expect(container.textContent).toContain('عمّان، ماركا');
    expect(container.textContent).toContain('الزرقاء، الرصيفة');
    expect(container.textContent).toContain('شارع المدارس 4');
  });

  it('ق1: the delivery dot is FILLED in every progress except carrying', () => {
    const before = render(<RouteLine from={from} to={to} progress="before" />).container;
    const dots = before.querySelectorAll('.mds-route-line-dot');
    expect(dots[1].className).toContain('ring');
    const delivered = render(<RouteLine from={from} to={to} progress="delivered" />).container;
    const dots2 = delivered.querySelectorAll('.mds-route-line-dot');
    expect(dots2[1].className).toContain('--filled');
    expect(dots2[1].className).not.toContain('ring');
  });

  it('carrying: the pickup filled + the line active + delivery ring', () => {
    const { container } = render(<RouteLine from={from} to={to} progress="carrying" />);
    const dots = container.querySelectorAll('.mds-route-line-dot');
    expect(dots[0].className).toContain('--filled');
    expect(container.querySelector('.mds-route-line-track')!.className).toContain('--active');
    expect(dots[1].className).toContain('ring');
  });

  it('problem tone: the carrying delivery ring turns problem', () => {
    const { container } = render(<RouteLine from={from} to={to} progress="carrying" tone="problem" />);
    const dots = container.querySelectorAll('.mds-route-line-dot');
    expect(dots[1].className).toContain('ring-problem');
  });

  it('ق2: compact is ONE line with the TEXT arrow U+2190', () => {
    const { container } = render(<RouteLine variant="compact" from="ماركا" to="الرصيفة" />);
    const line = container.querySelector('.mds-route-line-compact');
    expect(line!.textContent).toBe('ماركا←الرصيفة');
    expect(container.querySelectorAll('.mds-route-line-dot').length).toBe(0);
  });

  it('provinces: one body line, no dots, no contact', () => {
    const { container } = render(<RouteLine variant="provinces" from="عمّان" to="الزرقاء، المفرق" />);
    expect(container.querySelector('.mds-route-line-provinces')).not.toBeNull();
    expect(container.querySelectorAll('.mds-route-line-dot').length).toBe(0);
    expect(container.textContent).toContain('الزرقاء، المفرق');
  });

  it('fullDay: one filled dot + the label, no second stop', () => {
    const { container } = render(<RouteLine variant="fullDay" from="عمّان" />);
    expect(container.querySelectorAll('.mds-route-line-dot').length).toBe(1);
    expect(container.textContent).toContain('يوم كامل');
  });

  it('د1 both directions: mapLocation opens the POINT; mapQuery the encoded search', () => {
    expect(mapsHref({ title: 'أ', mapLocation: { lat: 31.95, lng: 35.9 } })).toBe(
      'https://www.google.com/maps/search/?api=1&query=31.95,35.9'
    );
    expect(mapsHref({ title: 'أ', mapQuery: 'عمّان، ماركا' })).toBe(
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('عمّان، ماركا')}`
    );
  });

  it('ق3: the maps link rides the driver side only, encoded', () => {
    const driver = render(<RouteLine from={{ ...from, mapQuery: 'عمّان، ماركا' }} to={to} driver />).container;
    const link = driver.querySelector('.mds-route-line-maps');
    expect(link).not.toBeNull();
    expect(link!.getAttribute('href')).toContain('query=' + encodeURIComponent('عمّان، ماركا'));
    expect(link!.getAttribute('target')).toBe('_blank');
    const owner = render(<RouteLine from={{ ...from, mapQuery: 'عمّان، ماركا' }} to={to} />).container;
    expect(owner.querySelector('.mds-route-line-maps')).toBeNull();
  });

  it('the reader line: from/to with the progress word', () => {
    const { container } = render(<RouteLine from={from} to={to} progress="carrying" />);
    const sr = container.querySelector('.mds-visually-hidden')!.textContent!;
    expect(sr).toContain('من:');
    expect(sr).toContain('إلى:');
    expect(sr).toContain('مع السائق');
  });
});
