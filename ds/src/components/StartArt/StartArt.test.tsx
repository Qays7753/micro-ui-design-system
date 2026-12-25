import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StartArt } from './StartArt';

const ART = <svg viewBox="0 0 260 250"><rect width="260" height="250" /></svg>;

describe('StartArt (micro-final/2-start §11.1/11.3)', () => {
  it('renders the art once inside the frame', () => {
    const { container } = render(<StartArt art={ART} label="لوحة الترحيب" />);
    expect(container.querySelectorAll('svg')).toHaveLength(1);
    expect(container.querySelector('.mds-start-art__frame')).toBeTruthy();
  });

  it('carries the one short screen-reader label (11.4)', () => {
    render(<StartArt art={ART} label="لوحة الترحيب" />);
    expect(screen.getByRole('img', { name: 'لوحة الترحيب' })).toBeTruthy();
  });

  it('kind rides the height class and short kinds ride their own', () => {
    const { container } = render(<StartArt kind="welcome" art={ART} label="لوحة" />);
    expect(container.querySelector('.mds-start-art--welcome')).toBeTruthy();
  });

  it('paused freezes the cycle (data-paused)', () => {
    const { container } = render(<StartArt art={ART} label="لوحة" paused />);
    expect(container.querySelector('.mds-start-art')?.getAttribute('data-paused')).toBe('true');
  });

  it('not paused by default', () => {
    const { container } = render(<StartArt art={ART} label="لوحة" />);
    expect(container.querySelector('.mds-start-art')?.getAttribute('data-paused')).toBe('false');
  });
});
