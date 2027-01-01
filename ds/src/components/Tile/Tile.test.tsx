import { act, render, screen, fireEvent } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import { ar, getMoneyTexts,} from '../../i18n/ar';
import { AmountVisibilityProvider } from '../../lib/amount-visibility';
import { Money } from '../Money/index';

const LINE = ar['empty.movements'].text;
import { HandArrowDownIcon, HandArrowUpIcon, NavTodayIcon } from '../../icons';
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

  it('القرار 85 (§5): خانات الرقم العشرية بلون text-secondary للرقم العادي وحده — القاعدة انتقلت إلى Money نفسها فلا نسخة مقصورة في البلطة', () => {
    // القرار 79's scoped copy is GONE from Tile.css — a COLORED tile number
    // (the لك/عليك circles) keeps one color for sign+dinars+fils together,
    // and the ordinary number still rests its fils through Money's base rule.
    const css = readFileSync(join(__dirname, 'Tile.css'), 'utf8');
    expect(css).not.toMatch(/\.mds-tile-value[^{]*\.mds-money-fraction\s*\{/s);
    const moneyCss = readFileSync(join(__dirname, '../Money/Money.css'), 'utf8');
    expect(moneyCss).toMatch(/\.mds-money \.mds-money-fraction\s*\{[^}]*--mds-color-text-secondary/s);
  });
});

describe('Tile 79(أ)/ف8 — height by content, logical corners only (MICRO-POLISH-R2-1.0 §1)', () => {
  it('contentHeight drops the fixed 152 floor — the height follows the content', () => {
    const { container } = render(
      <div className="mds-tile-grid">
        <Tile {...base()} contentHeight />
        <Tile {...base()} contentHeight />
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

describe('Tile — القرار 88 (بطاقات المال، MICRO-MONEY-TILES-1.0 §6)', () => {
  const FOR_YOU = getMoneyTexts().forYou;
/* D2: the debt hands' real paths, read from the icons themselves. */
const HAND_ARROW_DOWN_PATH = render(<HandArrowDownIcon />).container.querySelector('svg path')?.getAttribute('d');
const HAND_ARROW_UP_PATH = render(<HandArrowUpIcon />).container.querySelector('svg path')?.getAttribute('d');

  it('align="center" carries the variant class and the RESERVED word line (§1)', () => {
    const { container } = render(
      <Tile align="center" label={LABEL} value={<Money size="inherit" value="327.250" />} />,
    );
    const tile = container.querySelector('.mds-tile')!;
    expect(tile.classList.contains('mds-tile--center')).toBe(true);
    // the word line exists with NOTHING in it — its 24-high box is reserved
    const line = tile.querySelector('.mds-tile-line');
    expect(line).not.toBeNull();
    expect(line!.textContent).toBe('');
    expect(TileStates).toContain('moneyCenter');
  });

  it('the start mode keeps today\'s behavior — no reserved line without a word', () => {
    const { container } = render(<Tile {...base()} />);
    expect(container.querySelector('.mds-tile-line')).toBeNull();
    expect(container.querySelector('.mds-tile')!.classList.contains('mds-tile--center')).toBe(false);
  });

  it('direction="in"/"out" draws the money mark with the debt hands (D2, item 328): «لك» hand-arrow-down, «عليك» hand-arrow-up', () => {
    const { container } = render(
      <Tile align="center" direction="in" label={FOR_YOU} value={<Money size="inherit" value="82.500" />} />,
    );
    const circle = container.querySelector('.mds-tile-money-circle')!;
    expect(circle).not.toBeNull();
    expect(circle.className).toContain('mds-tile-money-circle--in');
    // D2: «لك» is money still owed — the HAND (hand-arrow-down), never the movement arrow
    const handPath = circle.querySelector('svg path')?.getAttribute('d');
    expect(handPath).toBe(HAND_ARROW_DOWN_PATH);
    expect(handPath).not.toContain('232,128');
    // a passed leading icon wins — the circle never wraps a box icon
    const withIcon = render(
      <Tile align="center" direction="in" label={LABEL} leading={<NavTodayIcon />} value="1" />,
    ).container;
    expect(withIcon.querySelector('.mds-tile-money-circle')).toBeNull();
    expect(withIcon.querySelector('.mds-tile-header-icon svg')).not.toBeNull();
  });

  it('the circle turns text-secondary gray with hidden amounts — the SHAPE stays (§5/البند 192)', () => {
    const { container } = render(
      <AmountVisibilityProvider hidden>
        <Tile align="center" direction="out" label={FOR_YOU} value={<Money size="inherit" value="1,472.000" />} />
      </AmountVisibilityProvider>,
    );
    const circle = container.querySelector('.mds-tile-money-circle')!;
    expect(circle.className).toContain('mds-tile-money-circle--hidden');
    expect(circle.className).toContain('mds-tile-money-circle--out');
    // «عليك» is money due — the hand pointing away (hand-arrow-up)
    expect(circle.querySelector('svg path')?.getAttribute('d')).toBe(HAND_ARROW_UP_PATH);
  });

  it('status renders the StatusBadge inside the reserved line and wins over the word (§6)', () => {
    const { container } = render(
      <Tile
        align="center"
        direction="in"
        label={FOR_YOU}
        value={<Money size="inherit" value="82.500" />}
        trailing="كلمة"
        status={<span className="mds-status-badge">متأخر واحد</span>}
      />,
    );
    const line = container.querySelector('.mds-tile-line')!;
    expect(line.querySelector('.mds-status-badge')?.textContent).toBe('متأخر واحد');
    expect(line.textContent).not.toContain('كلمة');
    expect(TileStates).toContain('moneyWithStatus');
  });

  it('amountBand rides its own class — one size for the whole row (§2)', () => {
    const css = readFileSync(join(__dirname, 'Tile.css'), 'utf8');
    for (const band of ['a', 'b', 'c'] as const) {
      const { container } = render(
        <Tile align="center" amountBand={band} label={LABEL} value={<Money size="inherit" value="1.000" />} />,
      );
      expect(container.querySelector('.mds-tile')!.classList.contains(`mds-tile--amount-${band}`)).toBe(true);
      // the band's own trio token rides the value slot
      expect(css).toContain(`var(--mds-type-money-tile-amount-${band}-size)`);
      // and its compact twin exists for the ≤310px container query
      expect(css).toContain(`var(--mds-type-money-tile-amount-${band}-compact-size)`);
    }
  });

  it('§1 anatomy from the tokens: height 136, padding 14, radius 20 on all four corners', () => {
    const css = readFileSync(join(__dirname, 'Tile.css'), 'utf8');
    const root = css.match(/\.mds-tile\.mds-tile--center \{[^}]*\}/s)?.[0] ?? '';
    expect(root).toContain('var(--mds-size-money-tile-height)');
    expect(root).toContain('var(--mds-layout-money-tile-padding)');
    expect(root).toContain('border-radius: var(--mds-radius-money-tile)');
  });

  it('§5/خط 200%: the single-column stack drops the 136 floor (height from content)', () => {
    const css = readFileSync(join(__dirname, 'Tile.css'), 'utf8');
    const stack = css.match(/@container \(max-width: 13rem\) \{[\s\S]*?\.mds-tile-grid > \.mds-tile\.mds-tile--center \{[^}]*\}/)?.[0] ?? '';
    expect(stack).toContain('min-height: 0');
  });

  it('القرار 89 §2: empty draws the dashed ghost — the icon and the word centered, the sub-line under, no value slot and no name row', () => {
    const onPress = vi.fn();
    const { container } = render(
      <Tile
        align="center"
        corner="none"
        empty
        label="أضف الحساب"
        leading={<NavTodayIcon />}
        trailing="بنك أو محفظة"
        onPress={onPress}
      />,
    );
    const tile = container.querySelector('.mds-tile')!;
    expect(tile.classList.contains('mds-tile--empty')).toBe(true);
    // the ghost anatomy: icon + word on one row, the sub-line under it
    expect(container.querySelector('.mds-tile-ghost-word')?.textContent).toBe('أضف الحساب');
    expect(container.querySelector('.mds-tile-ghost-icon svg')).toBeTruthy();
    expect(container.querySelector('.mds-tile-ghost-sub')?.textContent).toContain('بنك أو محفظة');
    // no name row, no value slot, no reserved word line — the ghost reads nothing
    expect(container.querySelector('.mds-tile-header')).toBeNull();
    expect(container.querySelector('.mds-tile-value')).toBeNull();
    expect(container.querySelector('.mds-tile-line')).toBeNull();
    // pressable — the ghost IS the action (no separate add/split button)
    fireEvent.click(tile);
    expect(onPress).toHaveBeenCalled();
    expect(TileStates).toContain('moneyEmpty');
  });

  it('القرار 89 §2: the ghost frame from the tokens — 2 dashed on-anchor-secondary with no background', () => {
    const css = readFileSync(join(__dirname, 'Tile.css'), 'utf8');
    const root = css.match(/\.mds-tile\.mds-tile--empty \{[^}]*\}/s)?.[0] ?? '';
    expect(root).toContain('background: none');
    expect(root).toContain('var(--mds-border-money-tile-empty) dashed var(--mds-color-on-anchor-secondary)');
    // the word's own trio rides the ghost word (brand-text in CSS)
    const word = css.match(/\.mds-tile--empty \.mds-tile-ghost-word \{[^}]*\}/s)?.[0] ?? '';
    expect(word).toContain('var(--mds-type-money-tile-ghost-size)');
    expect(word).toContain('var(--mds-color-brand-text)');
  });
});

describe('Tile layout="action" (MICRO-R7 14-delivery §2 — مربّعا التوصيل)', () => {
  it('V01 anchor: bare icon + title-card word, the anchor tone rides, no header/number anatomy', () => {
    const { container } = render(
      <Tile layout="action" tone="anchor" label="احجز توصيلاً" leading={<NavTodayIcon size={28} />} onPress={() => {}} />,
    );
    const tile = container.querySelector('.mds-tile');
    expect(tile?.className).toContain('mds-tile--action');
    expect(tile?.className).toContain('mds-tile--anchor');
    // الشكل الثاني لا يحمل زوايا الموضع (زواياه money-tile الأربع)
    expect(tile?.className).not.toMatch(/mds-tile--start\b/);
    expect(container.querySelector('.mds-tile-action-label')?.textContent).toBe('احجز توصيلاً');
    expect(container.querySelector('.mds-tile-header')).toBeNull();
    expect(container.querySelector('.mds-tile-value')).toBeNull();
    // الأيقونة عارية بلا إطار رأس (V01: svg مباشرة)
    expect(tile?.querySelector(':scope > svg')).not.toBeNull();
  });

  it('V01 money: the Money node + the count line inside the group, the late line after it, and the word becomes aria-label', () => {
    const { container } = render(
      <Tile
        layout="action"
        label="مبالغ عند السائقين"
        value={<Money value="18" size="inherit" fils="small" direction="in" />}
        trailing="عند 3 سائقين"
        status="متأخر 6 د"
        onPress={() => {}}
      />,
    );
    const tile = container.querySelector('.mds-tile');
    // الكلمة لا تُرى — اسم الزر accessibility منها (V01: aria-label)
    expect(tile?.getAttribute('aria-label')).toBe('مبالغ عند السائقين');
    expect(container.querySelector('.mds-tile-action-label')).toBeNull();
    const money = container.querySelector('.mds-tile-action-money');
    expect(money).not.toBeNull();
    expect(money?.querySelector('.mds-money')).not.toBeNull();
    expect(money?.querySelector('.mds-tile-action-line')?.textContent).toBe('عند 3 سائقين');
    // سطر المتأخر بعد المجموعة بلونه (waiting) ووزنه القوي
    const late = container.querySelector('.mds-tile-action-line--late');
    expect(late?.textContent).toBe('متأخر 6 د');
    expect(money?.contains(late as Node)).toBe(false);
  });

  it('V02 no money: the word stays visible with the line under it (لا شيء الآن)', () => {
    const { container } = render(
      <Tile layout="action" label="مبالغ عند السائقين" trailing="لا شيء الآن" onPress={() => {}} />,
    );
    expect(container.querySelector('.mds-tile-action-label')?.textContent).toBe('مبالغ عند السائقين');
    expect(container.querySelector('.mds-tile-action-line')?.textContent).toBe('لا شيء الآن');
    expect(container.querySelector('.mds-tile-action-line--late')).toBeNull();
    expect(container.querySelector('.mds-tile-action-money')).toBeNull();
  });

  it('V04 seven integer digits: the --long class rides (the grid collapses to one column), the fils never counts', () => {
    const { container } = render(
      <Tile
        layout="action"
        label="مبالغ عند السائقين"
        value={<Money value="1,892,750.250" size="inherit" fils="small" direction="in" />}
        trailing="عند 14 سائقاً"
        onPress={() => {}}
      />,
    );
    expect(container.querySelector('.mds-tile-action-money')?.className).toContain('mds-tile-action-money--long');
    // ست خانات لا تكفي (V01: 18 → ليس long)
    const six = render(
      <Tile
        layout="action"
        label="مبالغ عند السائقين"
        value={<Money value="18" size="inherit" fils="small" direction="in" />}
        onPress={() => {}}
      />,
    );
    expect(six.container.querySelector('.mds-tile-action-money')?.className).not.toContain('--long');
  });

  it('V05 hidden amounts: •••• never rides --long however many digits the value carries', () => {
    const { container } = render(
      <AmountVisibilityProvider hidden>
        <Tile
          layout="action"
          label="مبالغ عند السائقين"
          value={<Money value="1,892,750" size="inherit" fils="small" direction="in" />}
          trailing="عند 3 سائقين"
          status="فيها متأخر"
          onPress={() => {}}
        />
      </AmountVisibilityProvider>,
    );
    expect(container.querySelector('.mds-tile-action-money')?.className).not.toContain('--long');
    expect(container.querySelector('.mds-tile-action-money')?.textContent).toContain('••••');
    expect(container.querySelector('.mds-tile-action-line--late')?.textContent).toBe('فيها متأخر');
  });

  it('V07 stopped booking: disabled on the anchor tile — the dimmed styles from the reference CSS', () => {
    const css = readFileSync(join(__dirname, 'Tile.css'), 'utf8');
    const rule = css.match(/\.mds-tile--anchor:disabled \{[^}]*\}/s)?.[0] ?? '';
    expect(rule).toContain('var(--mds-color-disabled-bg)');
    expect(rule).toContain('var(--mds-color-disabled-fg)');
    const { container } = render(
      <Tile layout="action" tone="anchor" label="احجز توصيلاً" leading={<NavTodayIcon size={28} />} disabled onPress={() => {}} />,
    );
    expect(container.querySelector('.mds-tile')?.hasAttribute('disabled')).toBe(true);
  });

  it('the action shape rides the reference tokens — tile-action floor, money-tile radius, title-card word (قواعد المرجع حرفياً)', () => {
    const css = readFileSync(join(__dirname, 'Tile.css'), 'utf8');
    const root = css.match(/\.mds-tile\.mds-tile--action \{[^}]*\}/s)?.[0] ?? '';
    expect(root).toContain('min-block-size: var(--mds-size-tile-action)');
    expect(root).toContain('border-radius: var(--mds-radius-money-tile)');
    const label = css.match(/\.mds-tile--action \.mds-tile-action-label \{[^}]*\}/s)?.[0] ?? '';
    expect(label).toContain('var(--mds-type-title-card-size)');
    const money = css.match(/\.mds-tile-action-money \.mds-money\.mds-money \{[^}]*\}/s)?.[0] ?? '';
    expect(money).toContain('var(--mds-type-title-section-size)');
    // الشبكة تنكسر عموداً واحداً مع --long (V04)
    expect(css).toContain('.mds-tile-grid:has(.mds-tile-action-money--long)');
  });
});

describe('R3/10: the empty ghost stacks the icon above the word (F02)', () => {
  it('the ghost main is a centred column, not a row', () => {
    const css = readFileSync(join(__dirname, 'Tile.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    const block = css.slice(css.indexOf('.mds-tile--empty .mds-tile-ghost-main {'));
    const body = block.slice(block.indexOf('{') + 1, block.indexOf('}'));
    expect(body).toContain('display: grid;');
    expect(body).toContain('justify-items: center;');
    expect(body).not.toContain('inline-flex');
  });
});

describe('Tile time direction (4-dashboard §3, ROUND-FIX د1 — agent 2 for this rule alone)', () => {
  it('the small line is NOT mirrored in RTL: oldest left, the endpoint dot right, as in the hero', () => {
    const css = readFileSync(join(__dirname, 'Tile.css'), 'utf8');
    expect(css).not.toMatch(/scaleX\(-1\)/);
    expect(css).not.toMatch(/:root\[dir='rtl'\] \.mds-tile-sparkline/);
  });
});
