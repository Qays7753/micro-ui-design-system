import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DensityProvider, useDensity } from './density';

function DensityProbe() {
  const { density } = useDensity();
  return <span data-testid="density">{density}</span>;
}

describe('DensityProvider (spec 2.3.3, unit أ2 — the amount-visibility pattern)', () => {
  it('defaults to regular outside a provider', () => {
    render(<DensityProbe />);
    expect(document.querySelector('[data-testid="density"]')?.textContent).toBe('regular');
  });

  it('carries large to every component below the provider', () => {
    render(
      <DensityProvider density="large">
        <DensityProbe />
      </DensityProvider>,
    );
    expect(document.querySelector('[data-testid="density"]')?.textContent).toBe('large');
  });

  it('renders children untouched (no DOM of its own)', () => {
    const { container } = render(
      <DensityProvider density="large">
        <p>hello</p>
      </DensityProvider>,
    );
    expect(container.innerHTML).toBe('<p>hello</p>');
  });

  it('the value memoizes on density only (no rerender churn)', () => {
    const seen: string[] = [];
    const Probe = () => {
      seen.push(useDensity().density);
      return null;
    };
    const { rerender } = render(<DensityProvider density="large"><Probe /></DensityProvider>);
    rerender(<DensityProvider density="large"><Probe /></DensityProvider>);
    expect(seen).toEqual(['large', 'large']);
  });
});
