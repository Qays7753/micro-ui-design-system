import { render, screen, fireEvent } from '@testing-library/react';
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
