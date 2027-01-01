import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { render, fireEvent } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ar, getMoneyTexts,} from '../../i18n/ar';
import { AmountVisibilityProvider } from '../../lib/amount-visibility';
import { tokens } from '../../tokens/tokens';
import { HeroSurface } from './HeroSurface';
import type { HeroSurfaceProps } from './HeroSurface.types';
import { FIT_LADDERS } from '../../lib/fit-amount';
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

  it('missing value: the «—» glyph is hidden from the reader and a meaning sentence is announced instead (DIAGNOSIS 265)', () => {
    const { container } = render(<HeroSurface label={LABEL} />);
    const glyph = container.querySelector('.mds-hero-value-glyph') as HTMLElement;
    expect(glyph.getAttribute('aria-hidden')).toBe('true');
    const announced = container.querySelector('.mds-hero-value > .mds-visually-hidden');
    expect(announced?.textContent).toBe(ar['money.ariaMissing'].text);
    // A present value carries neither an aria-hidden glyph nor the sentence.
    const present = render(<HeroSurface label={LABEL} value="1,245.750" />);
    expect(present.container.querySelector('.mds-hero-value-glyph')).toBeNull();
    expect(present.container.querySelector('.mds-hero-value > .mds-visually-hidden')).toBeNull();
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
    const lineRule = css.match(/^\.mds-hero-sparkline-line\s*\{[^}]*\}/m)?.[0] ?? '';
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
    // 265: the only hidden text is the missing-value sentence — never a
    // «hidden amounts» announcement (missing wins over hidden, like Money).
    expect(
      Array.from(hiddenRender.container.querySelectorAll('.mds-visually-hidden')).map((n) => n.textContent),
    ).toEqual([ar['money.ariaMissing'].text]);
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
  // ROUND-FIX A1: the one-step measurer became the shared fit rule
  // (lib/fit-amount — measured WIDTH down the type scale, R3/1); the unit
  // still rides every measurement, now through the hook's unit resolver.
  it('the fit reads the unit beside the digits (the source contract)', () => {
    const source = readFileSync(join(__dirname, 'HeroSurface.tsx'), 'utf8');
    const fit = source.slice(source.indexOf('useFitAmount({'));
    expect(fit.slice(0, 600)).toContain("querySelector(':scope > .mds-hero-unit')");
    expect(fit.slice(0, 600)).toContain('FIT_LADDERS.hero');
    expect(fit.slice(0, 600)).toContain("closest('.mds-hero-amount')");
    expect(source).not.toContain('mds-hero-value-measure');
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

describe('HeroSurface layout="headline" + actions (لوحة المؤشرات §2.1–§2.4, البند 1 من 1.2)', () => {
  const ACTIONS = [
    {
      label: 'المؤشرات',
      srLabel: 'لوحة المؤشرات',
      icon: <span className="mds-icon" aria-hidden="true" />,
      onPress: () => {},
    },
    { label: 'أدواتي', icon: <span className="mds-icon" aria-hidden="true" />, onPress: () => {} },
  ];

  it('renders the §2.1 order: name (22/600) + diff in one row, number + source row, sparkline, divider', () => {
    const { container } = render(
      <HeroSurface
        layout="headline"
        label="مبيعات اليوم"
        value="12.500"
        trailing={UNIT}
        direction="↑ أعلى من أمس"
        debt="من 10 حركات"
        draft={[1, 2, 3]}
      />,
    );
    const root = container.querySelector('.mds-hero-surface') as HTMLElement;
    expect(root.className).toContain('mds-hero-surface--headline');
    // الصف 1: الاسم والفرق والعين
    const row = container.querySelector('.mds-hero-headline') as HTMLElement;
    expect(row).not.toBeNull();
    const name = row.querySelector('.mds-hero-headline-name') as HTMLElement;
    expect(name.textContent).toBe('مبيعات اليوم');
    expect(name.className).toContain('mds-type-title-section');
    expect((row.querySelector('.mds-hero-headline-diff') as HTMLElement).textContent).toBe('↑ أعلى من أمس');
    expect(row.querySelector('.mds-amount-visibility-toggle')).not.toBeNull();
    // الصف 2: الرقم والمصدر معاً
    const amount = container.querySelector('.mds-hero-amount--headline') as HTMLElement;
    expect(amount).not.toBeNull();
    expect((amount.querySelector('.mds-hero-value-whole') as HTMLElement).textContent).toBe('12');
    expect((amount.querySelector('.mds-hero-source') as HTMLElement).textContent).toBe('من 10 حركات');
    // الصف 3: التراكوتا المرن، الصف 4: الفاصل — وبلا زرين: الحشوة السفلى لخط
    expect(container.querySelector('.mds-hero-headline-spark')).not.toBeNull();
    expect(container.querySelector('.mds-hero-divider')).not.toBeNull();
    expect(container.querySelector('.mds-hero-actions')).toBeNull();
    expect(root.className).toContain('mds-hero-surface--no-actions');
  });

  it('renders AT MOST two action buttons with their sr names in a group named «اختصارات»', () => {
    const onPress = vi.fn();
    const { container } = render(
      <HeroSurface
        layout="headline"
        label="مبيعات اليوم"
        value="12.500"
        trailing={UNIT}
        actions={[...ACTIONS, { label: 'ثالث', icon: <span />, onPress: () => {} }]}
      />,
    );
    const group = container.querySelector('.mds-hero-actions') as HTMLElement;
    expect(group.getAttribute('role')).toBe('group');
    expect(group.getAttribute('aria-label')).toBe('اختصارات');
    const buttons = group.querySelectorAll('.mds-hero-action');
    expect(buttons.length).toBe(2); // زران كحد أقصى (§2.3)
    expect(buttons[0].getAttribute('aria-label')).toBe('لوحة المؤشرات'); // srLabel حين يختلف
    expect(buttons[1].getAttribute('aria-label')).toBe('أدواتي');
    fireEvent.pointerDown(buttons[0]);
    fireEvent.pointerUp(buttons[0]);
    fireEvent.click(buttons[0]);
    expect(onPress).not.toHaveBeenCalled(); // الزر الأول في ACTIONS يضغط onPress الخاص به
    // البطاقة نفسها لا تُضغط: لا data-pressed على السطح
    expect((container.querySelector('.mds-hero-surface') as HTMLElement).hasAttribute('data-pressed')).toBe(false);
  });

  it('the action button presses fire their own handlers (ح02 + role.pressed-on-anchor)', () => {
    const first = vi.fn();
    const { container } = render(
      <HeroSurface
        layout="headline"
        label="مبيعات اليوم"
        value="12.500"
        actions={[{ label: 'المؤشرات', icon: <span />, onPress: first }, ACTIONS[1]]}
      />,
    );
    const button = container.querySelector('.mds-hero-action') as HTMLButtonElement;
    fireEvent.pointerDown(button);
    expect(button.className).toContain('mds-hero-action--pressed');
    fireEvent.pointerUp(button);
    fireEvent.click(button);
    expect(first).toHaveBeenCalledTimes(1);
  });

  it('loading (§2.2): the name shows, the diff and source are absent, the sparkline slot is reserved, the divider and BOTH buttons stay', () => {
    const { container } = render(
      <HeroSurface
        layout="headline"
        loading
        label="مبيعات اليوم"
        direction="↑ أعلى من أمس"
        debt="من 10 حركات"
        actions={ACTIONS}
      />,
    );
    expect((container.querySelector('.mds-hero-headline-name') as HTMLElement).textContent).toBe('مبيعات اليوم');
    expect(container.querySelector('.mds-hero-headline-diff')).toBeNull();
    expect(container.querySelector('.mds-hero-source')).toBeNull();
    expect(container.querySelector('.mds-hero-headline-spark')).not.toBeNull(); // المكان محجوز
    expect(container.querySelector('.mds-hero-divider')).not.toBeNull();
    expect(container.querySelectorAll('.mds-hero-action').length).toBe(2);
  });

  it('hidden amounts (§2.2): «••••» with the unit, the diff keeps its words, the sparkline slot stays', () => {
    const { container } = render(
      <AmountVisibilityProvider hidden>
        <HeroSurface
          layout="headline"
          label="مبيعات اليوم"
          value="12.500"
          trailing={UNIT}
          direction="↑ أعلى من أمس"
          draft={[1, 2, 3]}
        />
      </AmountVisibilityProvider>,
    );
    expect((container.querySelector('.mds-hero-value-glyph') as HTMLElement).textContent).toBe(
      getMoneyTexts().hiddenGlyph,
    );
    expect((container.querySelector('.mds-hero-unit') as HTMLElement).textContent).toBe(UNIT);
    expect((container.querySelector('.mds-hero-headline-diff') as HTMLElement).textContent).toBe('↑ أعلى من أمس');
    expect(container.querySelector('.mds-hero-headline-spark')).not.toBeNull();
  });

  it('draftScale (§2.1/§2.4): zero يُمرَّر للخط — نقطة الصفر تلامس القاعدة، وperiod (الافتراضي) يبقى أدنى الفترة', () => {
    const { container: zero } = render(
      <HeroSurface
        layout="headline"
        label="مبيعات اليوم"
        value="12.500"
        draft={[0, 10, 6, 0]}
        draftScale="zero"
      />,
    );
    const { container: period } = render(
      <HeroSurface
        layout="headline"
        label="رصيدك"
        value="595.500"
        draft={[10, 11, 10.5, 12]}
      />,
    );
    const h = 32; // size.hero-sparkline-height في jsdom قبل القياس الحي
    const pad = 3 + 1; // dot-signal 6/2 + signal-line 2/2
    const yOf = (root: HTMLElement, i: number) =>
      Number(
        (root.querySelector('.mds-hero-sparkline-line') as SVGPolylineElement)
          .getAttribute('points')!
          .split(' ')[i]
          .split(',')[1],
      );
    // zero: أول نقطة (قيمتها 0) على القاعدة
    expect(yOf(zero as unknown as HTMLElement, 0)).toBeCloseTo(h - pad, 1);
    // period: أدنى الفترة (10) هو الذي يلامس القاعدة، لا الصفر — والمحور
    // معكوس (y يكبر نزولاً)، فالقاعدة أكبر y لا أصغره، والقمة أصغره.
    const ys = [0, 1, 2, 3].map((i) => yOf(period as unknown as HTMLElement, i));
    expect(Math.max(...ys)).toBeCloseTo(h - pad, 1);
    expect(Math.min(...ys)).toBeCloseTo(pad, 1); // القمة (12) عند الحشوة العليا
  });

  it('the CSS contracts: 192 min-height, the divider role token, the action fill, and the 48 touch extension', () => {
    const css = readFileSync(join(__dirname, 'HeroSurface.css'), 'utf8');
    expect(css).toContain('min-height: var(--mds-size-hero-headline-min-height)');
    expect(css).toContain('var(--mds-role-hero-divider)');
    expect(css).toContain('background-color: var(--mds-role-hero-action-bg)');
    expect(css).toContain('background-color: var(--mds-role-hero-pressed)');
    expect(css).toContain('min-height: var(--mds-size-control-xs)');
    // 48 = 40 مرئي + 4 فوق و4 تحت بامتداد غير مرئي
    expect(css).toMatch(/\.mds-hero-action::before[\s\S]*?inset-block: calc\(-1 \* var\(--mds-space-4\)\)/);
    // 320 مع نسبة: الاسم ينزل إلى title-card — والحاوية تقيس صندوق محتوى
    // البطاقة (288 على 360 و248 على 320) فكانت 20rem تطال 360 أيضاً؛
    // 16rem=256 هي التي تفصل (248 يطابق و288 لا).
    expect(css).toContain('@container (max-width: 16rem)');
    // الخط الكبير: الفرق سطراً كاملاً والعين مع الاسم
    expect(css).toContain("data-diff-below='on']");
  });

  it('item 12: size.hero-headline-min-height is 192 in the tokens', () => {
    expect(tokens.size['hero-headline-min-height']).toBe(192);
    expect(tokens.role['hero-action-bg']).toBe('value-flash-on-anchor');
    expect(tokens.role['hero-divider']).toBe('value-flash-on-anchor');
  });

  it('stack (the default) keeps every existing hero untouched: no headline classes, no actions rendered', () => {
    const { container } = render(
      <HeroSurface label={LABEL} value="1,245.750" trailing={UNIT} debt={DEBT} actions={ACTIONS} />,
    );
    const root = container.querySelector('.mds-hero-surface') as HTMLElement;
    expect(root.className).not.toContain('mds-hero-surface--headline');
    expect(container.querySelector('.mds-hero-actions')).toBeNull(); // §2.3: الزران للبطاقة الجديدة وحدها
    expect(container.querySelector('.mds-hero-header')).not.toBeNull();
  });
});


describe('HeroSurface القرار 85 (§2.6/§5/ف11)', () => {
  it('a below-zero total shows «تحت الصفر» in the label line before the toggle — the digits stay white', () => {
    const { container } = render(
      <HeroSurface label="رصيدك" value="−3.000" trailing="د" />,
    );
    const header = container.querySelector('.mds-hero-header');
    expect(header?.querySelector('.mds-status-badge--problem')?.textContent).toContain(ar['money.badgeBelowZero'].text);
    // the always-white rule lives in Money.css (§2.6); the badge's place
    // in the header lives here.
    const moneyCss = readFileSync(join(__dirname, '../Money/Money.css'), 'utf8');
    expect(moneyCss).toMatch(/\.mds-hero-surface \.mds-money\s*\{[^}]*color: inherit/s);
    const css = readFileSync(join(__dirname, 'HeroSurface.css'), 'utf8');
    expect(css).toMatch(/\.mds-hero-header \.mds-status-badge\s*\{[^}]*margin-inline-start/s);
  });
  it('a positive total carries no badge; hidden drops it with the color', () => {
    const { container } = render(<HeroSurface label="رصيدك" value="595.500" trailing="د" />);
    expect(container.querySelector('.mds-status-badge--problem')).toBeNull();
    const { container: hidden } = render(
      <AmountVisibilityProvider hidden>
        <HeroSurface label="رصيدك" value="−3.000" trailing="د" />
      </AmountVisibilityProvider>,
    );
    expect(hidden.querySelector('.mds-status-badge--problem')).toBeNull();
  });
});

describe("HeroSurface — split «دخل وخرج» (ROUND-FIX B4, design-kit/4-dashboard §4.1)", () => {
  it("renders the period's IN and OUT under the diff line: the money texts' words, a number and a white ratio", () => {
    const { container } = render(
      <HeroSurface label="صافي ربحك هذا الشهر" value="440.000" split={{ in: { value: '1280.000', change: '↑ 18%' }, out: { value: '840.000', change: '↑ 9%' } }} />,
    );
    const root = container.querySelector('.mds-hero-surface') as HTMLElement;
    expect(root.classList.contains('mds-hero-surface--split')).toBe(true);
    const cells = Array.from(container.querySelectorAll('.mds-hero-split-cell'));
    expect(cells).toHaveLength(2);
    expect(cells[0].querySelector('.mds-hero-split-label')?.textContent).toBe(getMoneyTexts().inWord);
    expect(cells[0].textContent).toContain('1,280.000');
    expect(cells[0].textContent).toContain('↑ 18%');
    expect(cells[0].querySelector('.mds-money')?.className).toContain('mds-money--section');
    expect(cells[1].querySelector('.mds-hero-split-label')?.textContent).toBe(getMoneyTexts().outWord);
    expect(cells[1].textContent).toContain('840.000');
    // the ratio takes the anchor's own ink — never a status colour
    const css = readFileSync(join(__dirname, 'HeroSurface.css'), 'utf8');
    const rule = css.slice(css.indexOf('.mds-hero-split-change {'));
    expect(rule.slice(0, rule.indexOf('}'))).toContain('color: var(--mds-color-on-anchor)');
    expect(rule.slice(0, rule.indexOf('}'))).not.toMatch(/status|money-in|money-out/);
    // the approved shape: two columns edge to edge, the divider in the anchor's own flash
    const split = css.slice(css.indexOf('.mds-hero-split {'));
    expect(split.slice(0, split.indexOf('}'))).toContain('grid-template-columns: 1fr 1fr');
    expect(css).toContain('@container (max-width: 16rem)');
    expect(css).toContain('solid var(--mds-color-value-flash-on-anchor)');
  });

  it('without a split nothing extra renders', () => {
    const { container } = render(<HeroSurface label="رصيدك" value="100" />);
    expect(container.querySelector('.mds-hero-split')).toBeNull();
  });
});

describe('HeroSurface trend — the previous period behind the line (ROUND-FIX B4, 4-dashboard §4.1)', () => {
  it('draws a second faint polyline behind the draft line and turns the draft white', () => {
    const { container } = render(
      <HeroSurface label="صافي ربحك هذا الشهر" value="440.000" draft={[3, 5, 4, 7]} trend={{ previous: [2, 3, 3, 4, null] }} />,
    );
    const wrap = container.querySelector('.mds-hero-sparkline') as HTMLElement;
    expect(wrap.classList.contains('mds-hero-sparkline--trend')).toBe(true);
    const svgs = wrap.querySelectorAll('svg');
    expect(svgs).toHaveLength(2);
    const previous = wrap.querySelector('.mds-hero-sparkline-previous') as SVGPolylineElement;
    expect(previous.getAttribute('points')?.split(' ')).toHaveLength(4);
    expect(wrap.querySelector('.mds-hero-sparkline-line')).not.toBeNull();
    const css = readFileSync(join(__dirname, 'HeroSurface.css'), 'utf8');
    expect(css).toContain('stroke-width: var(--mds-size-hero-trend-previous-stroke)');
    expect(css).toContain('stroke-width: var(--mds-size-hero-trend-stroke)');
  });

  it('without trend the sparkline is one svg as before', () => {
    const { container } = render(<HeroSurface label="رصيدك" value="100" draft={[1, 2, 3]} />);
    const wrap = container.querySelector('.mds-hero-sparkline') as HTMLElement;
    expect(wrap.classList.contains('mds-hero-sparkline--trend')).toBe(false);
    expect(wrap.querySelectorAll('svg')).toHaveLength(1);
  });
});

describe('HeroSurface time direction (4-dashboard §3, ROUND-FIX د1)', () => {
  it('the small line is NOT mirrored in RTL: the svg\'s own order (oldest left, the «now» dot right) stands in both directions', () => {
    const css = readFileSync(join(__dirname, 'HeroSurface.css'), 'utf8');
    expect(css).not.toMatch(/scaleX\(-1\)/);
    expect(css).not.toMatch(/:root\[dir='rtl'\] \.mds-hero-sparkline/);
  });

  it('the polyline runs left to right: the FIRST value is the leftmost point and the «now» dot sits at the LAST value, on the right', () => {
    const { container } = render(
      <AmountVisibilityProvider>
        <HeroSurface label="رصيدك" value="5" trailing="د" draft={[9.1, 8.4, 9.6, 8.8, 10.1]} onChange={() => {}} />
      </AmountVisibilityProvider>,
    );
    const points = (container.querySelector('.mds-hero-sparkline-line') as SVGPolylineElement)
      .getAttribute('points')!
      .split(' ')
      .map((p) => p.split(',').map(Number));
    const xs = points.map((p) => p[0]);
    xs.forEach((x, i) => { if (i) expect(x).toBeGreaterThan(xs[i - 1]); });
    const dot = container.querySelector('.mds-hero-sparkline-dot') as SVGPathElement;
    const m = /M ([\d.]+) ([\d.]+)/.exec(dot.getAttribute('d')!)!;
    // The dot is on the LAST point (the right end), at its height.
    expect(Number(m[1])).toBe(xs[xs.length - 1]);
    expect(Number(m[2])).toBeCloseTo(points[points.length - 1][1], 2);
  });
});

describe('HeroSurface profit card (4-dashboard §4.1, ROUND-FIX د2 — D01/D02/D03)', () => {
  const NOW = [43.4, 38, 46.9, 55.3, 53.5, 63.1, 70.8, 69.6, 79.5, 88.2, 94.7, 93.5, 104.6, 111.5, 118];
  const PREV = [46.3, 46.3, 45.1, 52.3, 57.7, 56.5, 64.3, 69, 67.8, 74.4, 78.6, 85.2, 88.5, 94.1, 100.1];
  const card = (extra: Partial<HeroSurfaceProps> = {}) => (
    <AmountVisibilityProvider>
      <HeroSurface
        label="صافي ربحك هذا الشهر"
        value="250"
        trailing="د"
        direction={<span>أعلى من الشهر الماضي بـ 60 د</span>}
        split={{ in: { value: '890', whole: true, change: <>17%</> }, out: { value: '640', change: <>12%</> } }}
        draft={NOW}
        trend={{ previous: PREV, label: 'الشهر الماضي' }}
        start="1 آذار"
        onChange={() => {}}
        {...extra}
      />
    </AmountVisibilityProvider>
  );

  it('the approved order: name and eye, the number (44, its unit inside the run), the comparison line, the large line, «اليوم» · the key · the start date, then «دخل» and «خرج»', () => {
    const { container } = render(card());
    const root = container.querySelector('.mds-hero-surface') as HTMLElement;
    expect(root.classList.contains('mds-hero-surface--profit')).toBe(true);
    const order = ['.mds-hero-header', '.mds-hero-amount', '.mds-hero-line', '.mds-hero-profit-chart', '.mds-hero-profit-axis', '.mds-hero-split']
      .map((sel) => Array.from(root.children).indexOf(root.querySelector(':scope > ' + sel) as Element));
    expect(order.every((i) => i >= 0)).toBe(true);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
    // The unit is INSIDE the value run (it follows the fitted number), none outside.
    const value = root.querySelector('.mds-hero-value') as HTMLElement;
    expect(value.classList.contains('mds-hero-value--profit')).toBe(true);
    expect(value.querySelector('.mds-hero-unit--profit')?.textContent).toBe('د');
    expect(root.querySelector('.mds-hero-visual > .mds-hero-unit')).toBeNull();
    // The axis row: «اليوم» first (the right in RTL), the key with its label between, the start date last.
    const axis = root.querySelector('.mds-hero-profit-axis') as HTMLElement;
    const words = Array.from(axis.children).map((c) => c.textContent);
    expect(words[0]).toBe(ar['dateWord.today'].text);
    expect(words[1]).toContain('الشهر الماضي');
    expect(words[2]).toBe('1 آذار');
  });

  it('the large line: the area filled from zero (no value below zero), the previous line behind it, the white line and the «now» point at the LAST value on the right', () => {
    const { container } = render(card());
    const svg = container.querySelector('.mds-hero-profit-svg') as SVGSVGElement;
    expect(svg.getAttribute('viewBox')).toBe('0 0 358 132');
    const line = svg.querySelector('.mds-hero-profit-line') as SVGPolylineElement;
    const pts = line.getAttribute('points')!.split(' ').map((p) => p.split(',').map(Number));
    expect(pts.length).toBe(NOW.length);
    // x grows to the right (د1), the first point at the approved inset 16 and the last at 342.
    expect(pts[0][0]).toBe(16);
    expect(pts[pts.length - 1][0]).toBe(342);
    // The scale runs from zero at the base (132) to the top value at the pad (14).
    expect(pts[NOW.length - 1][1]).toBe(14);
    const lowest = Math.min(...NOW);
    expect(pts[NOW.indexOf(lowest)][1]).toBeCloseTo(132 - (lowest / 118) * 118, 1);
    expect(container.querySelector('.mds-hero-profit-area')).not.toBeNull();
    expect(container.querySelector('.mds-hero-profit-zero')).toBeNull();
    const prev = svg.querySelectorAll('.mds-hero-profit-previous');
    expect(prev.length).toBe(1);
    expect((prev[0] as SVGPolylineElement).getAttribute('points')!.split(' ').length).toBe(PREV.length);
    const dot = svg.querySelector('.mds-hero-sparkline-dot') as SVGPathElement;
    expect(dot.getAttribute('d')).toMatch(/^M 342\.00 14\.00 L 342\.00 14\.00$/);
    expect(dot.getAttribute('stroke-width')).toBe('12');
    const ring = svg.querySelector('.mds-hero-profit-dot-ring') as SVGPathElement;
    expect(ring.getAttribute('stroke-width')).toBe('18');
  });

  it('D03 — a value below zero: the ZERO line at its true place, no area, the line and the point below it', () => {
    const { container } = render(card({ draft: [0, 41, 20, -12, -85], trend: { previous: [0, 48, 86, 118, 190] } }));
    const svg = container.querySelector('.mds-hero-profit-svg') as SVGSVGElement;
    expect(container.querySelector('.mds-hero-profit-area')).toBeNull();
    const zero = svg.querySelector('.mds-hero-profit-zero') as SVGLineElement;
    // Scale [-85, 190] over [118, 14]: zero at 14 + (190 / 275) × 104.
    expect(Number(zero.getAttribute('y1'))).toBeCloseTo(14 + (190 / 275) * 104, 1);
    const pts = (svg.querySelector('.mds-hero-profit-line') as SVGPolylineElement).getAttribute('points')!.split(' ').map((p) => p.split(',').map(Number));
    expect(pts[4][1]).toBeCloseTo(118, 1);
    expect(pts[1][1]).toBeCloseTo(14 + ((190 - 41) / 275) * 104, 1);
    const dot = svg.querySelector('.mds-hero-sparkline-dot') as SVGPathElement;
    expect(Number(/M [\d.]+ ([\d.]+)/.exec(dot.getAttribute('d')!)![1])).toBeCloseTo(118, 1);
  });

  it('a null previous point breaks its line at its place (two polylines, no shifted points)', () => {
    const { container } = render(card({ trend: { previous: [1, 2, null, 4, 5, ...PREV.slice(5)] } }));
    const runs = container.querySelectorAll('.mds-hero-profit-previous');
    expect(runs.length).toBe(2);
    const second = (runs[1] as SVGPolylineElement).getAttribute('points')!.split(' ')[0].split(',').map(Number);
    // The run after the gap starts at index 3's x: 16 + 3/14 × 326.
    expect(second[0]).toBeCloseTo(16 + (3 / 14) * 326, 1);
  });

  it('no previous period (5.2): no faint line and no key — «اليوم» and the start date stay', () => {
    const { container } = render(card({ trend: undefined }));
    expect(container.querySelector('.mds-hero-profit-previous')).toBeNull();
    expect(container.querySelector('.mds-hero-profit-key')).toBeNull();
    expect(container.querySelector('.mds-hero-profit-start')?.textContent).toBe('1 آذار');
  });

  it('D02 — hidden amounts: the number and the amounts show «••••», the ratios leave, the comparison line keeps its place, the drawing and the axis row stay', () => {
    const { container } = render(
      <AmountVisibilityProvider hidden>
        <HeroSurface
          label="صافي ربحك هذا الشهر"
          value="250"
          trailing="د"
          split={{ in: { value: '890', change: <>17%</> }, out: { value: '640', change: <>12%</> } }}
          draft={NOW}
          trend={{ previous: PREV, label: 'الشهر الماضي' }}
          start="1 آذار"
          onChange={() => {}}
        />
      </AmountVisibilityProvider>,
    );
    const root = container.querySelector('.mds-hero-surface') as HTMLElement;
    expect(root.querySelector('.mds-hero-value')?.textContent).toContain(getMoneyTexts().hiddenGlyph);
    expect(root.querySelector('.mds-hero-value')?.textContent).not.toContain('250');
    expect(root.querySelectorAll('.mds-hero-split-change')).toHaveLength(0);
    expect(root.querySelectorAll('.mds-hero-split .mds-money--hidden')).toHaveLength(2);
    expect(root.querySelector('.mds-hero-line')).not.toBeNull();
    expect(root.querySelector('.mds-hero-profit-line')).not.toBeNull();
    expect(root.querySelector('.mds-hero-profit-previous')).not.toBeNull();
    expect(root.querySelector('.mds-hero-sparkline-dot')).not.toBeNull();
    expect(root.querySelector('.mds-hero-profit-axis')?.textContent).toContain('1 آذار');
    expect(root.textContent).not.toContain('890');
    expect(root.textContent).not.toContain('640');
  });

  it('`whole` reaches the amounts (the dashboard draws whole dinars, §5.2)', () => {
    const { container } = render(card());
    const amounts = Array.from(container.querySelectorAll('.mds-hero-split .mds-money')).map((m) => m.textContent);
    expect(amounts[0]).toContain('890');
    expect(amounts[0]).toContain('دينار'); // the whole-dinar reader word, not «890.000 ديناراً»
    expect(amounts[0]).not.toContain('.000');
    // Without `whole` the second cell keeps the three decimals.
    expect(amounts[1]).toContain('640.000');
  });

  it('the 44 number has its own fit ladder and type; the card\'s rules live under --profit (every other hero untouched)', () => {
    const css = readFileSync(join(__dirname, 'HeroSurface.css'), 'utf8');
    expect(css).toMatch(/\.mds-hero-value--profit\s*\{[^}]*font-size:\s*var\(--mds-fit-size,\s*var\(--mds-type-display-profit-size\)\)/);
    expect(css).toMatch(/\.mds-hero-surface--profit\s*\{[^}]*padding:\s*var\(--mds-space-20\) var\(--mds-space-16\) 0/);
    expect(css).toMatch(/\.mds-hero-profit-chart\s*\{[^}]*block-size:\s*var\(--mds-size-hero-profit-height\)/);
    expect(css).toMatch(/\.mds-hero-profit-previous\s*\{[^}]*stroke-opacity:\s*0\.55/);
    expect(FIT_LADDERS.profit[0]).toMatchObject({ size: 'var(--mds-type-display-profit-size)' });
  });

  it('a hero without `split` keeps its look: no profit class, the small line, the unit outside the run', () => {
    const { container } = render(
      <AmountVisibilityProvider>
        <HeroSurface label="المالية" value="1,245.750" trailing="د" draft={[9.1, 8.4, 9.6]} onChange={() => {}} />
      </AmountVisibilityProvider>,
    );
    const root = container.querySelector('.mds-hero-surface') as HTMLElement;
    expect(root.classList.contains('mds-hero-surface--profit')).toBe(false);
    expect(root.querySelector('.mds-hero-sparkline-line')).not.toBeNull();
    expect(root.querySelector('.mds-hero-profit-chart')).toBeNull();
    expect(root.querySelector('.mds-hero-visual > .mds-hero-unit')?.textContent).toBe('د');
  });
});
