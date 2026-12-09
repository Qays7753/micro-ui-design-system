import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { render, fireEvent } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ar, getMoneyTexts,} from '../../i18n/ar';
import { AmountVisibilityProvider } from '../../lib/amount-visibility';
import { tokens } from '../../tokens/tokens';
import { HeroSurface } from './HeroSurface';
import { HeroSurfaceStates } from './HeroSurface.states';

const LABEL = ar['nav.finance'].text;
const UNIT = ar['money.unit'].text;
const WORDS = ar['hero.stateReceiving'].text;
const DEBT = ar['metric.sourceFrom'].text.replace('{counted}', ar['movement.counted'].text);
const SOURCE = DEBT;

describe('HeroSurface (BRIEF 1.5, 23.8 + 1.7 ت2)', () => {
  it('renders label, value, unit, diff and source link in order', () => {
    const { container } = render(
      <HeroSurface
        label={LABEL}
        value="1,245.750"
        trailing={UNIT}
        direction={<span>↑ 12% أعلى من أمس</span>}
        debt={DEBT}
      />,
    );
    expect(container.querySelector('.mds-hero-label')?.textContent).toBe(LABEL);
    expect(container.querySelector('.mds-hero-value-whole')?.textContent).toBe('1,245');
    expect(container.querySelector('.mds-hero-value-cents')?.textContent).toBe('.750');
    expect(container.querySelector('.mds-hero-unit')?.textContent).toBe(UNIT);
    expect(container.querySelector('.mds-hero-diff')).not.toBeNull();
    expect(container.querySelector('.mds-hero-source')?.textContent).toBe(SOURCE);
    expect(HeroSurfaceStates).toContain('withCents');
  });

  it('renders «—» in the SAME display-hero typography when missing (owner decision)', () => {
    const { container } = render(<HeroSurface label={LABEL} />);
    const value = container.querySelector('.mds-hero-value') as HTMLElement;
    expect(value.textContent).toContain('—');
    expect(value.className).toContain('mds-hero-value--hero');
    expect(HeroSurfaceStates).toContain('missing');
  });

  it('drops a long number to number-lg in ONE step (23.8)', () => {
    const { container } = render(<HeroSurface label={LABEL} value="1,250,000.125" trailing={UNIT} />);
    expect(container.querySelector('.mds-hero-value--lg')).not.toBeNull();
    expect(HeroSurfaceStates).toContain('longNumber');
  });

  it('omits the one line entirely when there is neither diff nor source', () => {
    const { container } = render(<HeroSurface label={LABEL} value="1,245" />);
    expect(container.querySelector('.mds-hero-line')).toBeNull();
    expect(HeroSurfaceStates).toContain('noDiff');
  });

  it('merges the diff and the source into ONE line with « · » between them (1.7 ت2.3)', () => {
    const { container } = render(
      <HeroSurface label={LABEL} value="1,245" direction={<span>↑ أعلى</span>} debt={DEBT} />,
    );
    const line = container.querySelector('.mds-hero-line') as HTMLElement;
    expect(line).not.toBeNull();
    expect(line.querySelector('.mds-hero-diff')).not.toBeNull();
    expect(line.querySelector('.mds-hero-line-sep')?.textContent).toBe('·');
    expect(line.querySelector('.mds-hero-source')).not.toBeNull();
  });

  it('renders the line with the source ALONE when there is no diff', () => {
    const { container } = render(<HeroSurface label={LABEL} value="1,245" debt={DEBT} />);
    const line = container.querySelector('.mds-hero-line') as HTMLElement;
    expect(line).not.toBeNull();
    expect(line.querySelector('.mds-hero-diff')).toBeNull();
    expect(line.querySelector('.mds-hero-line-sep')).toBeNull();
    expect(line.querySelector('.mds-hero-source')).not.toBeNull();
  });

  it('fires onDismiss when the source link is pressed', () => {
    const onDismiss = vi.fn();
    const { container } = render(<HeroSurface label={LABEL} value="1,245" debt={DEBT} onDismiss={onDismiss} />);
    const link = container.querySelector('.mds-hero-source') as HTMLElement;
    fireEvent.pointerDown(link);
    fireEvent.pointerUp(link);
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it('carries the AmountVisibilityToggle in the label line (23.8 item 1)', () => {
    const { container } = render(<HeroSurface label={LABEL} value="1,245" />);
    expect(
      container.querySelector('.mds-hero-header .mds-amount-visibility-toggle'),
    ).not.toBeNull();
  });

  it('uses no brand-signal-text anywhere (owner terracotta decision)', () => {
    const css = readFileSync(join(__dirname, 'HeroSurface.css'), 'utf8');
    expect(css).not.toContain('brand-signal-text');
  });

  it('the small line is on-anchor-secondary and the ONE now point is brand-signal at size.chart-now-point (ق4, أ14)', () => {
    const css = readFileSync(join(__dirname, 'HeroSurface.css'), 'utf8');
    // the line: role.hero-sparkline (its token value resolved on-anchor-secondary)
    const lineRule = css.match(/\.mds-hero-sparkline-line\s*\{[^}]*\}/)?.[0] ?? '';
    expect(lineRule).toContain('stroke: var(--mds-role-hero-sparkline)');
    // the dot: role.chart-now-point (brand-signal) — NOT the line's role
    const dotRule = css.match(/\.mds-hero-sparkline-dot\s*\{[^}]*\}/)?.[0] ?? '';
    expect(dotRule).toContain('stroke: var(--mds-role-chart-now-point)');
    expect(dotRule).not.toContain('var(--mds-role-hero-sparkline)');
    // the dot's diameter rides size.chart-now-point through the svg strokeWidth
    const { container } = render(
      <HeroSurface label={LABEL} value="1,245.750" draft={[9.1, 8.4, 9.6, 8.8, 10.1, 9.4, 11.2]} />,
    );
    const dot = container.querySelector('path.mds-hero-sparkline-dot') as SVGPathElement;
    expect(dot.getAttribute('stroke-width')).toBe(String(tokens.size['chart-now-point']));
  });

  it('renders the small line LAST, full width, at hero-sparkline-height (1.7 ت2.4)', () => {
    const { container } = render(
      <HeroSurface
        label={LABEL}
        value="1,245.750"
        trailing={UNIT}
        draft={[9.1, 8.4, 9.6, 8.8, 10.1, 9.4, 11.2]}
        direction={<span>↑ أعلى</span>}
        debt={DEBT}
      />,
    );
    const sparkline = container.querySelector('.mds-hero-sparkline');
    expect(sparkline).not.toBeNull();
    expect(sparkline?.querySelector('polyline')).not.toBeNull();
    expect(HeroSurfaceStates).toContain('withSparkline');
    // order (1.7 ت2): label line → value → ONE line (diff + source) → sparkline
    const order = ['.mds-hero-header', '.mds-hero-amount', '.mds-hero-line', '.mds-hero-sparkline'].map(
      (sel) => container.querySelector(sel),
    );
    for (const el of order) expect(el).not.toBeNull();
    for (let i = 0; i + 1 < order.length; i += 1) {
      expect(order[i]!.compareDocumentPosition(order[i + 1]!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    }
    // the line carries BOTH the diff and the source, in that order
    const line = container.querySelector('.mds-hero-line') as HTMLElement;
    const diff = line.querySelector('.mds-hero-diff') as HTMLElement;
    const source = line.querySelector('.mds-hero-source') as HTMLElement;
    expect(diff.compareDocumentPosition(source) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    // the stretched svg rides the content's full width (preserveAspectRatio none)
    const svg = sparkline?.querySelector('svg');
    expect(svg?.getAttribute('width')).toBe('100%');
    expect(svg?.getAttribute('preserveAspectRatio')).toBe('none');
  });

  it('draws the endpoint dot ALONE for a single value (no line)', () => {
    const { container } = render(
      <HeroSurface label={LABEL} value="1,245" draft={[11.2]} />,
    );
    // full-width mode: the dot is a zero-length round-capped path, not a circle
    expect(container.querySelector('.mds-hero-sparkline path.mds-hero-sparkline-dot')).not.toBeNull();
    expect(container.querySelector('.mds-hero-sparkline polyline')).toBeNull();
  });

  it('omits the small line entirely when draft is not given', () => {
    const { container } = render(<HeroSurface label={LABEL} value="1,245" />);
    expect(container.querySelector('.mds-hero-sparkline')).toBeNull();
  });

  it('keeps the small line slot WITHOUT values when amounts are hidden (23.22 + 1.7 ت10: stays, value-less)', () => {
    const { container } = render(
      <AmountVisibilityProvider hidden>
        <HeroSurface label={LABEL} value="1,245" trailing={UNIT} draft={[9.1, 8.4, 9.6, 8.8]} />
      </AmountVisibilityProvider>,
    );
    const sparkline = container.querySelector('.mds-hero-sparkline');
    expect(sparkline).not.toBeNull();
    expect(sparkline?.querySelector('polyline')).toBeNull();
    expect(sparkline?.querySelector('path')).toBeNull();
  });

  it('renders «••••» + the unit and NO real value when amounts are hidden (23.22)', () => {
    const { container } = render(
      <AmountVisibilityProvider hidden>
        <HeroSurface label={LABEL} value="1,245.750" trailing={UNIT} />
      </AmountVisibilityProvider>,
    );
    expect(container.querySelector('.mds-hero-value-glyph')?.textContent).toBe(getMoneyTexts().hiddenGlyph);
    expect(container.querySelector('.mds-hero-unit')?.textContent).toBe(UNIT);
    expect(container.textContent).not.toContain('1,245.750');
    expect(container.querySelector('.mds-visually-hidden')?.textContent).toBe(getMoneyTexts().hidden);
  });

  it('renders the missing em dash ALONE, without the unit (addendum 1.6 w-2 item 9)', () => {
    const { container } = render(<HeroSurface label={LABEL} trailing={UNIT} />);
    expect(container.querySelector('.mds-hero-value-glyph')?.textContent).toBe(getMoneyTexts().missingGlyph);
    expect(container.querySelector('.mds-hero-unit')).toBeNull();
    // and «—» survives hidden (missing wins over hidden, like Money)
    const hiddenRender = render(
      <AmountVisibilityProvider hidden>
        <HeroSurface label={LABEL} trailing={UNIT} />
      </AmountVisibilityProvider>,
    );
    expect(hiddenRender.container.querySelector('.mds-hero-value-glyph')?.textContent).toBe(getMoneyTexts().missingGlyph);
    expect(hiddenRender.container.querySelector('.mds-visually-hidden')).toBeNull();
  });
});

describe('HeroSurface source link touch region (DIAGNOSIS-PHONE #26 — أ17)', () => {
  it('the drawn line stays caption-strong while the hit region rides the ::before to touch-min', () => {
    const css = readFileSync(join(__dirname, 'HeroSurface.css'), 'utf8');
    expect(css).toContain('line-height: var(--mds-type-caption-strong-line)');
    expect(css).toContain('.mds-hero-source::before');
    expect(css).toContain('inset-block: calc((var(--mds-type-caption-strong-line) - var(--mds-size-touch-min)) / 2)');
    const rule = css.slice(css.indexOf('.mds-hero-source::before'));
    expect(rule.slice(0, 320)).not.toMatch(/background-color[^;]*;/);
  });
});

describe('HeroSurface transient fit measurer (the closure round)', () => {
  it('the settled DOM never carries the measurer — the row\'s logical text keeps the real value alone', () => {
    const render1 = render(
      <HeroSurface label={LABEL} value="1,245.750" trailing={UNIT} debt={DEBT} />,
    );
    // the transient measurer exists only inside the layout effect's tick:
    // created, read, removed synchronously — nothing settles in the DOM.
    expect(render1.container.querySelector('.mds-hero-value-measure')).toBeNull();
    // the real value still renders in its LTR isolation
    expect(render1.container.querySelector('.mds-hero-value-whole')?.textContent).toBe('1,245');
    expect(render1.container.querySelector('.mds-hero-value-cents')?.textContent).toBe('.750');
  });

  it('the fit decision itself is untouched — a >9-char value still drops by the length rule', () => {
    const { container } = render(
      <HeroSurface label={LABEL} value="1,250,000.125" trailing={UNIT} debt={DEBT} />,
    );
    const value = container.querySelector('.mds-hero-value');
    expect(value?.className).toContain('mds-number-lg');
    expect(container.querySelector('.mds-hero-value-measure')).toBeNull();
  });
});

describe('HeroSurface variant="status" + states (MAIN-SCREENS-1.1 §2.2/§2.6, unit ج5)', () => {
  it('variant="status": the value is WORDS at title-screen in on-anchor, and NO toggle (§2.2/§2.2.1)', () => {
    const { container } = render(
      <HeroSurface label={LABEL} value={WORDS} variant="status" direction={<span>fact</span>} debt={DEBT} />,
    );
    const value = container.querySelector('.mds-hero-value--status');
    expect(value?.textContent).toBe(WORDS);
    expect(value?.className).toContain('mds-hero-value--status');
    expect(container.querySelector('.mds-amount-visibility-toggle')).toBeNull();
    expect(HeroSurfaceStates).toContain('statusWords');
  });

  it('variant="status": hidden amounts never touch the words (no swap, no bullets)', () => {
    const { container } = render(
      <AmountVisibilityProvider hidden>
        <HeroSurface label={LABEL} value={WORDS} variant="status" debt={DEBT} />
      </AmountVisibilityProvider>,
    );
    expect(container.querySelector('.mds-hero-value--status')?.textContent).toBe(WORDS);
    expect(container.querySelector('.mds-hero-value-glyph')).toBeNull();
    expect(container.textContent).not.toContain('••••');
  });

  it('loading: the value and the line are skeletons, the real value leaves the page, aria-busy rides the region', () => {
    const { container } = render(
      <HeroSurface label={LABEL} value="1,245.750" trailing={UNIT} loading direction={<span>d</span>} debt={DEBT} draft={[1, 2]} />,
    );
    const root = container.querySelector('.mds-hero-surface') as HTMLElement;
    expect(root.getAttribute('aria-busy')).toBe('true');
    expect(container.querySelector('.mds-skeleton--hero')).not.toBeNull();
    expect(container.querySelector('.mds-skeleton--caption')).not.toBeNull();
    expect(container.querySelector('.mds-hero-value-whole')).toBeNull();
    expect(container.querySelector('.mds-hero-source')).toBeNull();
    expect(container.querySelector('.mds-hero-sparkline')).toBeNull();
    expect(HeroSurfaceStates).toContain('loading');
  });

  it('loading resolves back to the real value (the app flips the prop)', () => {
    const { container, rerender } = render(
      <HeroSurface label={LABEL} value="1,245.750" trailing={UNIT} loading debt={DEBT} />,
    );
    rerender(<HeroSurface label={LABEL} value="1,245.750" trailing={UNIT} debt={DEBT} />);
    const root = container.querySelector('.mds-hero-surface') as HTMLElement;
    expect(root.getAttribute('aria-busy')).toBeNull();
    expect(container.querySelector('.mds-hero-value-whole')?.textContent).toBe('1,245');
  });

  it('the error third line composes from the existing contract: the «—» value + the retry link (§2.2)', () => {
    const onDismiss = vi.fn();
    const { container } = render(
      <HeroSurface label={LABEL} direction={<span>{ar['hero.updateFailed'].text}</span>} debt={ar['hero.retry'].text} onDismiss={onDismiss} />,
    );
    expect(container.querySelector('.mds-hero-value-glyph')?.textContent).toBe(getMoneyTexts().missingGlyph);
    const link = container.querySelector('.mds-hero-source') as HTMLElement;
    expect(link.textContent).toBe(ar['hero.retry'].text);
    fireEvent.pointerDown(link, { pointerId: 1, clientX: 5, clientY: 5 });
    fireEvent.pointerUp(link, { pointerId: 1 });
    expect(onDismiss).toHaveBeenCalledTimes(1);
    expect(HeroSurfaceStates).toContain('errorLine');
  });

  it('the third line rides caption (13/20/400) and the link caption-strong (13/20/600) — §2.2.3', () => {
    const css = readFileSync(join(__dirname, 'HeroSurface.css'), 'utf8');
    expect(css).toMatch(/\.mds-hero-diff \{[^}]*var\(--mds-type-caption-weight\)/s);
    expect(css).toMatch(/\.mds-hero-line-sep \{[^}]*var\(--mds-type-caption-weight\)/s);
    expect(css).toMatch(/\.mds-hero-source \{[^}]*var\(--mds-type-caption-strong-weight\)/s);
  });

  it('the status variant carries its OWN height contract (§2.2: 132) — the number kind keeps min-height', () => {
    const css = readFileSync(join(__dirname, 'HeroSurface.css'), 'utf8');
    expect(css).toMatch(/\.mds-hero-surface--status \{[^}]*min-height: 0/s);
    expect(css).toContain('min-height: var(--mds-size-hero-min-height)');
  });

  it('variant="number" (the default) keeps the toggle and the amount behavior exactly as it is', () => {
    const { container } = render(
      <HeroSurface label={LABEL} value="1,245.750" trailing={UNIT} debt={DEBT} />,
    );
    expect(container.querySelector('.mds-amount-visibility-toggle')).not.toBeNull();
    expect(container.querySelector('.mds-hero-value--status')).toBeNull();
    expect(container.querySelector('.mds-skeleton')).toBeNull();
  });
});

describe('HeroSurface 200% unit ride (the repair round, item 7c)', () => {
  // The live defect (probe-hero-unit-200, both engines): the fit
  // measurer judged the DIGITS alone, so a value whose digits fit at
  // display-hero while digits+unit did not kept the huge hero size and
  // the unit «د» dropped ALONE under it (measured: «32,500» — 271px
  // digits fit the 288px box, +20px unit did not). 2.2's «القيمة» is
  // the number WITH its unit: the drop to number-lg now engages when
  // the whole LINE does not fit. The behavioral proof rides
  // probe-hero-unit-200.py on both engines; these lock the contract.
  it('the measurer reads the unit beside the digits (the source contract)', () => {
    const source = readFileSync(join(__dirname, 'HeroSurface.tsx'), 'utf8');
    const effect = source.slice(source.indexOf('useLayoutEffect(() => {'));
    expect(effect.slice(0, 2400)).toContain("querySelector(':scope > .mds-hero-unit')");
    expect(effect.slice(0, 2400)).toContain('unit.cloneNode(true)');
  });

  it('the settled DOM never carries the measurer NOR a cloned unit — the real unit stays the visual\'s own child', () => {
    const { container } = render(
      <HeroSurface label={LABEL} value="1,245.750" trailing={UNIT} debt={DEBT} />,
    );
    expect(container.querySelector('.mds-hero-value-measure')).toBeNull();
    const visual = container.querySelector('.mds-hero-visual') as HTMLElement;
    expect(visual).not.toBeNull();
    const unit = visual.querySelector(':scope > .mds-hero-unit') as HTMLElement;
    expect(unit).not.toBeNull();
    expect(unit.textContent).toBe(UNIT);
  });
});
