import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StartArt } from './StartArt';

const ART = <svg viewBox="0 0 260 250"><rect width="260" height="250" /></svg>;

describe('StartArt (micro-final/2-start §11.1/11.3)', () => {
  it('renders the art once inside the frame', () => {
    const { container } = render(<StartArt art={ART} label="لوحة الترحيب" />);
    expect(container.querySelectorAll('svg')).toHaveLength(1);
    expect(container.querySelector('.mds-start-art-frame')).toBeTruthy();
  });

  it('carries the one short screen-reader label (11.4)', () => {
    render(<StartArt art={ART} label="لوحة الترحيب" />);
    expect(screen.getByRole('img', { name: 'لوحة الترحيب' })).toBeTruthy();
  });

  it('variant rides the height class and short variants ride their own', () => {
    const { container } = render(<StartArt variant="welcome" art={ART} label="لوحة" />);
    expect(container.querySelector('.mds-start-art--welcome')).toBeTruthy();
  });

  it('paused freezes the cycle (data-paused)', () => {
    const { container } = render(<StartArt art={ART} label="لوحة" paused />);
    expect(container.querySelector('.mds-start-art')?.getAttribute('data-paused')).toBe('true');
  });

  it('conf98: the short-screen media query uses a bare 699px value (var() is invalid in media)', () => {
    // الخلل الذي وجده القياس: var() داخل شرط media يجعل الشرط كله غير مطابق
    // فلا تنطبق قيم الشاشة القصيرة أبدًا. القيمة المجردة إلزام.
    const css = readFileSync(join(__dirname, 'StartArt.css'), 'utf8');
    expect(css).toContain('@media (max-height: 699px)');
    expect(css).not.toContain('max-height: calc(var(');
  });

  it('conf98: reduce cancels the cycle with an equal-strength selector', () => {
    const css = readFileSync(join(__dirname, 'StartArt.css'), 'utf8');
    expect(css).toContain('@media (prefers-reduced-motion: reduce)');
    // القاعدة داخل media بنفس تحديد قاعدة الدورة كي تلغيها
    expect(css).toMatch(/@media \(prefers-reduced-motion: reduce\) \{[\s\S]*\.mds-start-art--welcome \.mds-start-art-frame[\s\S]*animation: none/);
  });

  it('not paused by default', () => {
    const { container } = render(<StartArt art={ART} label="لوحة" />);
    expect(container.querySelector('.mds-start-art')?.getAttribute('data-paused')).toBe('false');
  });
});
