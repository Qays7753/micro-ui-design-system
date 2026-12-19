import { act, render, screen, fireEvent } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import { ar, getMoneyTexts,} from '../../i18n/ar';
import { AmountVisibilityProvider } from '../../lib/amount-visibility';
import { Money } from '../Money/index';

const LINE = ar['empty.movements'].text;
import { NavTodayIcon } from '../../icons';
import { Tile } from './Tile';
import { TileStates } from './Tile.states';

const LABEL = ar['nav.today'].text;

function base() {
  return { label: LABEL, value: '1,250' };
}

describe('Tile (BRIEF 23.9)', () => {
  it('renders header label and the bottom-anchored number', () => {
    const { container } = render(<Tile {...base()} trailing={LINE} />);
    expect(container.querySelector('.mds-tile-header-label')?.textContent).toBe(LABEL);
    expect(container.querySelector('.mds-tile-value')?.textContent).toBe('1,250');
    expect(container.querySelector('.mds-tile-line')?.textContent).toBe(LINE);
    expect(TileStates).toContain('default');
  });

  it('shows «—» in the SAME number typography when the value is missing (owner decision)', () => {
    const { container } = render(<Tile label={LABEL} />);
    const value = container.querySelector('.mds-tile-value');
    expect(value?.textContent).toBe('—');
    expect(value?.className).toBe('mds-tile-value');
  });

  it('renders the attention dot with its screen-reader label (23.9, 23.17)', () => {
    const { container } = render(<Tile {...base()} state caption={ar['title.needsYou'].text} />);
    const dot = container.querySelector('.mds-tile-dot');
    expect(dot).not.toBeNull();
    expect(dot?.getAttribute('role')).toBe('img');
    expect(dot?.getAttribute('aria-label')).toBe(ar['title.needsYou'].text);
    expect(TileStates).toContain('withDot');
  });

  it('renders the sparkline above the number when provided (23.25: line + endpoint dot)', () => {
    const { container } = render(<Tile {...base()} draft={[8.2, 7.6, 8.9, 8.1, 9.4]} trailing={LINE} />);
    const sparkline = container.querySelector('.mds-tile-sparkline');
    expect(sparkline).not.toBeNull();
    expect(sparkline?.querySelector('polyline')).not.toBeNull();
    expect(sparkline?.querySelector('circle')).not.toBeNull();
    // the sparkline sits ABOVE the number (23.9)
    const value = container.querySelector('.mds-tile-value') as HTMLElement;
    expect(
      sparkline!.compareDocumentPosition(value) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(TileStates).toContain('withSparkline');
  });

  it('draws the endpoint dot ALONE for a single value (no line)', () => {
    const { container } = render(<Tile {...base()} draft={[9.4]} />);
    expect(container.querySelector('.mds-tile-sparkline circle')).not.toBeNull();
    expect(container.querySelector('.mds-tile-sparkline polyline')).toBeNull();
  });

  it('hides the number but keeps the sparkline slot WITHOUT values when amounts are hidden (23.22)', () => {
    const { container } = render(
      <AmountVisibilityProvider hidden>
        <Tile {...base()} draft={[8.2, 7.6, 8.9, 8.1]} trailing={LINE} />
      </AmountVisibilityProvider>,
    );
    const sparkline = container.querySelector('.mds-tile-sparkline');
    expect(sparkline).not.toBeNull();
    expect(sparkline?.querySelector('polyline')).toBeNull();
    expect(sparkline?.querySelector('circle')).toBeNull();
    expect(container.querySelector('.mds-tile-value')?.textContent).toBe(getMoneyTexts().hiddenGlyph);
    expect(container.textContent).not.toContain('1,250');
    expect(container.querySelector('.mds-tile-line')?.textContent).toBe(LINE);
  });

  it('a Money-node value renders itself with its unit and hides through Money (5.1 finance tile)', () => {
    const { container } = render(
      <Tile label={LABEL} value={<Money value="595.500" size="lg" />} trailing={ar['nav.finance'].text} />,
    );
    expect(container.querySelector('.mds-tile-value .mds-money')).not.toBeNull();
    expect(container.querySelector('.mds-tile-value .mds-money-unit')?.textContent).toBe(ar['money.unit'].text);
    // hidden: Money renders its own «••••» + unit — the tile does not swap it
    const hiddenRender = render(
      <AmountVisibilityProvider hidden>
        <Tile label={LABEL} value={<Money value="595.500" size="lg" />} />,
      </AmountVisibilityProvider>,
    );
    expect(hiddenRender.container.querySelector('.mds-money-value')?.textContent).toContain(getMoneyTexts().hiddenGlyph);
    expect(hiddenRender.container.textContent).not.toContain('595.500');
  });

  it('keeps the missing em dash over hidden (like Money and the hero)', () => {
    const { container } = render(
      <AmountVisibilityProvider hidden>
        <Tile label={LABEL} trailing={LINE} />
      </AmountVisibilityProvider>,
    );
    expect(container.querySelector('.mds-tile-value')?.textContent).toBe(getMoneyTexts().missingGlyph);
  });

  it('keeps a NON-financial counter visible while amounts are hidden (23.22)', () => {
    const { container } = render(
      <AmountVisibilityProvider hidden>
        <Tile label={LABEL} value="4" trailing={LINE} />
      </AmountVisibilityProvider>,
    );
    expect(container.querySelector('.mds-tile-value')?.textContent).toBe('4');
  });

  it('applies the outer-corner tone classes (28 outer / 8 rest)', () => {
    const { container } = render(<Tile {...base()} tone="end" />);
    expect(container.querySelector('.mds-tile--end')).not.toBeNull();
  });

  it('fires onPress through the press model (opens the filtered domain)', () => {
    const onPress = vi.fn();
    render(<Tile {...base()} onPress={onPress} />);
    const tile = screen.getByRole('button');
    fireEvent.pointerDown(tile);
    fireEvent.pointerUp(tile);
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('ignores presses when disabled (23.24(15))', () => {
    const onPress = vi.fn();
    render(<Tile {...base()} onPress={onPress} disabled />);
    const tile = screen.getByRole('button') as HTMLButtonElement;
    expect(tile.disabled).toBe(true);
    fireEvent.pointerDown(tile);
    fireEvent.pointerUp(tile);
    expect(onPress).not.toHaveBeenCalled();
  });

  it('carries the leading icon without a container (23.9)', () => {
    const { container } = render(<Tile {...base()} leading={<NavTodayIcon />} />);
    expect(container.querySelector('.mds-tile-header-icon')).not.toBeNull();
  });

  it('renders the non-interactive leading icon BESIDE the label text, never alone (rule 27: icon with sibling text, size owned by the app <= 20)', () => {
    const { container } = render(<Tile {...base()} leading={<NavTodayIcon size={20} />} />);
    const header = container.querySelector('.mds-tile-header') as HTMLElement;
    const icon = header.querySelector('.mds-tile-header-icon') as HTMLElement;
    // adjacency: the icon and the label share the header row
    expect(header.contains(icon)).toBe(true);
    expect((header.textContent ?? '').includes(LABEL)).toBe(true);
    // the app keeps the icon at the 20 cap from size.icon (rule 27)
    expect(icon.querySelector('svg')).not.toBeNull();
  });
});

describe('Tile fund-balance option (القرار 75ج)', () => {
  it('valueVariant="amount-row" rides the Money line quartet class (16/24/600)', () => {
    const { container } = render(
      <Tile label="درج الكاش" value={<Money value={412500} />} valueVariant="amount-row" />,
    );
    const value = container.querySelector('.mds-tile-value');
    expect(value?.classList.contains('mds-tile-value--amount-row')).toBe(true);
    // The Money node renders its own line inside the slot.
    expect(value?.querySelector('.mds-money-visual') ?? value?.textContent).toBeTruthy();
  });

  it('valueTone="problem" paints the negative balance text with NO background', () => {
    const { container } = render(
      <Tile label="المحفظة" value={<Money value={-27000} />} valueVariant="amount-row" valueTone="problem" />,
    );
    const value = container.querySelector('.mds-tile-value');
    expect(value?.classList.contains('mds-tile-value--problem')).toBe(true);
    expect(container.querySelector('.mds-tile-value--problem')?.getAttribute('style')).toBeNull();
    const css = readFileSync(join(__dirname, 'Tile.css'), 'utf8');
    const tone = css.match(/\.mds-tile-value--problem \{[^}]*\}/s)?.[0] ?? '';
    expect(tone).toContain('color: var(--mds-color-status-problem-fg)');
    expect(tone).not.toContain('background');
    const variant = css.match(/\.mds-tile-value--amount-row \{[^}]*\}/s)?.[0] ?? '';
    expect(variant).toContain('font-size: var(--mds-type-amount-row-size)');
    expect(variant).toContain('font-weight: var(--mds-type-amount-row-weight)');
  });

  it('the default tile stays untouched (no variant classes)', () => {
    const { container } = render(<Tile {...base()} />);
    const value = container.querySelector('.mds-tile-value');
    expect(value?.classList.contains('mds-tile-value--amount-row')).toBe(false);
    expect(value?.classList.contains('mds-tile-value--problem')).toBe(false);
  });
});

describe('Tile boxes-grid contracts (البند 152 — 75ج أ.1)', () => {
  it('valueSlot="none" draws NO value slot — an action cell reads nothing, not «—»', () => {
    const { container } = render(
      <Tile label="تحويل" valueSlot="none" trailing="بين الصناديق" onPress={() => {}} />,
    );
    expect(container.querySelector('.mds-tile-value')).toBeNull();
    expect(container.textContent).not.toContain(getMoneyTexts().missingGlyph);
    expect(container.querySelector('.mds-tile-line')?.textContent).toBe('بين الصناديق');
    // the default keeps 23.9's number anatomy untouched
    const def = render(<Tile label={LABEL} />);
    expect(def.container.querySelector('.mds-tile-value')?.textContent).toBe(
      getMoneyTexts().missingGlyph,
    );
  });

  it('the 2×2 block carries FOUR outer corners — tone start/start-end/end-start/end (23.9)', () => {
    const { container } = render(
      <div className="mds-tile-grid">
        <Tile {...base()} tone="start" />
        <Tile {...base()} tone="start-end" />
        <Tile {...base()} tone="end-start" />
        <Tile {...base()} tone="end" />
      </div>,
    );
    const tones = [...container.querySelectorAll('.mds-tile')].map((tile) =>
      [...tile.classList].find((c) => /^mds-tile--(start|end)/.test(c)),
    );
    expect(tones).toEqual([
      'mds-tile--start',
      'mds-tile--start-end',
      'mds-tile--end-start',
      'mds-tile--end',
    ]);
    const css = readFileSync(join(__dirname, 'Tile.css'), 'utf8');
    const se = css.match(/\.mds-tile--start-end \{[^}]*\}/s)?.[0] ?? '';
    expect(se).toContain('border-start-end-radius: var(--mds-radius-signature-outer)');
    const es = css.match(/\.mds-tile--end-start \{[^}]*\}/s)?.[0] ?? '';
    expect(es).toContain('border-end-start-radius: var(--mds-radius-signature-outer)');
  });

  it('القرار 78ب — corner="auto" overrides the manual tone and rides the grid position rules', () => {
    // The breaking contract: a corner passed rides data-ds-corner and the
    // manual tone class NEVER rides with it — the position rules of the
    // library grid own the radius alone.
    const { container } = render(
      <div className="mds-tile-grid">
        <Tile {...base()} corner="auto" />
        <Tile {...base()} corner="auto" />
        <Tile {...base()} corner="auto" />
        <Tile {...base()} corner="auto" />
      </div>,
    );
    const tiles = [...container.querySelectorAll('.mds-tile')];
    expect(tiles).toHaveLength(4);
    for (const tile of tiles) {
      expect(tile.getAttribute('data-ds-corner')).toBe('auto');
      expect([...tile.classList].some((c) => /^mds-tile--(start|end)/.test(c))).toBe(false);
    }
    const css = readFileSync(join(__dirname, 'Tile.css'), 'utf8');
    // the wide 2-column position rules: first top-start, second top-end,
    // the last row by parity
    expect(css).toContain(".mds-tile-grid > .mds-tile[data-ds-corner='auto']:first-child");
    expect(css).toContain(".mds-tile-grid > .mds-tile[data-ds-corner='auto']:nth-child(2):not(:last-child)");
    expect(css).toContain(".mds-tile-grid > .mds-tile[data-ds-corner='auto']:last-child:nth-child(even):not(:first-child)");
    expect(css).toContain(".mds-tile-grid > .mds-tile[data-ds-corner='auto']:last-child:nth-child(odd):not(:first-child)");
    expect(css).toContain(".mds-tile-grid > .mds-tile[data-ds-corner='auto']:nth-last-child(2):nth-child(odd):not(:first-child)");
  });

  it('القرار 79(أ) §1 — the single column reads the approved letter: الأول زاويتاه العلويتان، والأخير زاويتاه السفليتان، وما بينهما كل زواياه 8', () => {
    // 78ب's own letter («أعلى اليمين» واحدة للإولى) refined by the
    // approved R2 §1 table: the stack reads as ONE tall square with
    // FOUR outer corners — both top corners on the first, both bottom
    // corners on the last, no parity in one column. The stack overrides
    // live INSIDE the container query and AFTER the wide rules in
    // source order (equal specificity — order decides).
    const css = readFileSync(join(__dirname, 'Tile.css'), 'utf8');
    const autoWide = css.indexOf(".mds-tile-grid > .mds-tile[data-ds-corner='auto']:first-child");
    expect(autoWide).toBeGreaterThan(-1);
    const stackAt = css.indexOf('@container (max-width: 13rem)', autoWide);
    expect(stackAt).toBeGreaterThan(autoWide);
    const stackTail = css.slice(stackAt);
    // middle tiles: NO distinctive corner at all
    expect(stackTail).toContain(":nth-child(n + 2):not(:last-child):not(:first-child)");
    // الأول: زاويتاه العلويتان — start-start rides the wide first-child
    // rule, its top-end corner joins inside the stack
    const firstRule = stackTail.match(/\:first-child \{[^}]*\}/s)?.[0] ?? '';
    expect(firstRule).toContain('border-start-end-radius: var(--mds-radius-signature-outer)');
    // الأخير: زاويتاه السفليتان معاً (بلا شرط زوجية — العمود واحد)
    const lastRule = stackTail.match(/\:last-child \{[^}]*\}/s)?.[0] ?? '';
    expect(lastRule).toContain('border-end-start-radius: var(--mds-radius-signature-outer)');
    expect(lastRule).toContain('border-end-end-radius: var(--mds-radius-signature-outer)');
    expect(lastRule).not.toContain('nth-child');
  });

  it('القرار 78ب — the explicit corner values carry the physical corner alone, and none drops it', () => {
    const { container } = render(
      <div className="mds-tile-grid">
        <Tile {...base()} corner="end" />
        <Tile {...base()} corner="none" />
      </div>,
    );
    const [explicit, none] = [...container.querySelectorAll('.mds-tile')];
    expect(explicit.getAttribute('data-ds-corner')).toBe('end');
    expect(explicit.className.includes('mds-tile--end')).toBe(false);
    expect(none.getAttribute('data-ds-corner')).toBe('none');
    expect([...none.classList].some((c) => /^mds-tile--(start|end)/.test(c))).toBe(false);
    const css = readFileSync(join(__dirname, 'Tile.css'), 'utf8');
    for (const value of ['start', 'start-end', 'end-start', 'end']) {
      const rule = css.match(new RegExp(`\\.mds-tile\\[data-ds-corner='${value}'\\] \\{[^}]*\\}`, 's'))?.[0] ?? '';
      expect(rule).toContain('var(--mds-radius-signature-outer)');
    }
    // 'none' owns no explicit rule — the base radius alone
    expect(css).not.toContain("[data-ds-corner='none']");
    expect(none.getAttribute('data-ds-corner')).toBe('none');
  });

  it('the grid clamps its tracks and owns the big-font stack (no host accommodation)', () => {
    const css = readFileSync(join(__dirname, 'Tile.css'), 'utf8');
    const grid = css.match(/\.mds-tile-grid \{[^}]*\}/s)?.[0] ?? '';
    expect(grid).toContain('repeat(2, minmax(0, 1fr))');
    expect(grid).toContain('container-type: inline-size');
    // engine-measured (البند 152): var() لا يُحل داخل شرط @container على
    // المحركين — فالعتبة حرفية والرمز يوثقها (نمط ListingCard).
    expect(css).toContain('@container (max-width: 13rem)');
    expect(css).toContain('grid-column: 1 / -1');
    const tokens = readFileSync(join(__dirname, '../../tokens/tokens.css'), 'utf8');
    expect(tokens).toContain('--mds-size-tile-grid-stack-max: 13rem');
  });

  it('landed rides data-ds-landed and the ladder timer owns onLandedEnd (ح26)', () => {
    vi.useFakeTimers();
    const onLandedEnd = vi.fn();
    const { container } = render(
      <Tile {...base()} landed="frequent" onLandedEnd={onLandedEnd} />,
    );
    const tile = container.querySelector('.mds-tile');
    expect(tile?.getAttribute('data-ds-landed')).toBe('frequent');
    // the light itself lives in motion.css (the shared ladder — never a copy)
    const motionCss = readFileSync(join(__dirname, '../../motion/motion.css'), 'utf8');
    expect(motionCss).toContain("[data-ds-landed='frequent']");
    expect(motionCss).toContain('var(--mds-motion-landed-frequent-hold)');
    expect(motionCss).toContain('var(--mds-motion-landed-frequent-fade)');
    // ق1 (آلي): onLandedEnd at 800 ±32 for frequent (200 hold + 600 fade)
    act(() => {
      vi.advanceTimersByTime(768);
    });
    expect(onLandedEnd).not.toHaveBeenCalled();
    act(() => {
      vi.advanceTimersByTime(64);
    });
    expect(onLandedEnd).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });

  it('القرار 79 (§1): خانات الرقم العشرية في بلطات «فلوسك» بلون text-secondary — كما سطر الميتريك اليوم (23.8)', () => {
    const css = readFileSync(join(__dirname, 'Tile.css'), 'utf8');
    expect(css).toMatch(/\.mds-tile-value[^{]*\.mds-money-fraction\s*\{[^}]*--mds-color-text-secondary/s);
  });

  it('\u0627\u0644\u0642\u0631\u0627\u0631 79 (\u00a71): height="content" \u2014 \u0628\u0644\u0627 size.tile-height: \u0627\u0644\u0627\u0631\u062a\u0641\u0627\u0639 \u0628\u062d\u0633\u0628 \u0627\u0644\u0645\u062d\u062a\u0648\u0649 \u0648\u0627\u0644\u0645\u0633\u0627\u0641\u0629 \u0628\u064a\u0646 \u0627\u0644\u0627\u0633\u0645 \u0648\u0627\u0644\u0631\u0642\u0645 space.8 (\u0627\u0644\u0631\u0645\u0632 \u064a\u0628\u0642\u0649 \u0644\u063a\u064a\u0631\u0647)', () => {
    const css = readFileSync(join(__dirname, 'Tile.css'), 'utf8');
    // \u0627\u0644\u0623\u0633\u0627\u0633 \u064a\u0628\u0642\u0649 \u0639\u0644\u0649 \u0623\u0631\u0636\u064a\u062a\u0629 152 (\u0627\u0644\u0631\u0645\u0632 \u0644\u063a\u064a\u0631 \u0647\u0630\u0627 \u0627\u0644\u0627\u0633\u062a\u0639\u0645\u0627\u0644)
    expect(css).toMatch(/\.mds-tile\s*\{[^}]*min-height:\s*var\(--mds-size-tile-height\)/s);
    // \u0627\u0644\u0645\u0639\u062f\u0651\u0644 \u064a\u0633\u0642\u0637 \u0627\u0644\u0623\u0631\u0636\u064a\u0629 \u0648\u064a\u0645\u062f \u0627\u0644\u0645\u0633\u0627\u0641\u0629 space.8
    expect(css).toMatch(/\.mds-tile--content\s*\{[^}]*min-height:\s*0/s);
    expect(css).toMatch(/\.mds-tile--content \u002e?\s*\.mds-tile-content\s*\{[^}]*--mds-space-8/s);
    const { container } = render(
      <Tile label="\u0644\u0643" value={<Money value="82.500" size="lg" />} trailing="\u0639\u0646\u062f 3 \u0639\u0645\u0644\u0627\u0621" height="content" />,
    );
    expect(container.querySelector('.mds-tile--content')).toBeTruthy();
    const plain = render(<Tile label="\u062f\u0631\u062c \u0627\u0644\u0643\u0627\u0634" value="271.250" />);
    expect(plain.container.querySelector('.mds-tile--content')).toBeNull();
  });
});

describe('Tile 79(أ)/ف8 — height by content, logical corners only (MICRO-POLISH-R2-1.0 §1)', () => {
  it('height="content" drops the fixed 152 floor — the height follows the content', () => {
    const { container } = render(
      <div className="mds-tile-grid">
        <Tile {...base()} height="content" />
        <Tile {...base()} height="content" />
      </div>,
    );
    const tiles = [...container.querySelectorAll('.mds-tile')];
    expect(tiles).toHaveLength(2);
    for (const tile of tiles) {
      expect(tile.classList.contains('mds-tile--height-content')).toBe(true);
    }
    // The CSS contract: the floor dies under the content class, and the
    // DEFAULT keeps the fixed floor untouched (backward compatible).
    const css = readFileSync(join(__dirname, 'Tile.css'), 'utf8');
    const content = css.match(/\.mds-tile--height-content \{[^}]*\}/s)?.[0] ?? '';
    expect(content).toContain('min-height: 0');
    // The newline anchor picks the tile's OWN rule — the container
    // block's '.mds-tile-grid > .mds-tile {' would match first otherwise.
    const base_rule = css.match(/\n\.mds-tile \{[^}]*\}/s)?.[0] ?? '';
    expect(base_rule).toContain('min-height: var(--mds-size-tile-height)');
  });

  it('the default height stays fixed — no class, no change (23.9 untouched)', () => {
    const { container } = render(<Tile {...base()} />);
    const tile = container.querySelector('.mds-tile')!;
    expect(tile.classList.contains('mds-tile--height-content')).toBe(false);
  });

  it('the grid row squares stretch to the tallest (align-items: stretch written in the grid contract)', () => {
    const css = readFileSync(join(__dirname, 'Tile.css'), 'utf8');
    const grid = css.match(/\.mds-tile-grid \{[^}]*\}/s)?.[0] ?? '';
    expect(grid).toContain('align-items: stretch');
  });

  it('ف9 — Tile.css carries NO physical corner property at all (logical only)', () => {
    const css = readFileSync(join(__dirname, 'Tile.css'), 'utf8');
    const physical = css.match(/-(left|right)-[a-z]*-?radius/g) ?? [];
    expect(physical).toEqual([]);
    // and the seam (inner) corners ride radius.sm — 8, not 12: the cross
    // between tiles reads sharp and the grid reads as ONE piece (§1).
    const base_rule = css.match(/\n\.mds-tile \{[^}]*\}/s)?.[0] ?? '';
    expect(base_rule).toContain('border-radius: var(--mds-radius-sm)');
    expect(base_rule).not.toContain('radius-md');
  });
});
