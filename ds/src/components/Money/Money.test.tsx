import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { act, cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AmountVisibilityProvider } from '../../lib/amount-visibility';
import { FIT_LADDERS } from '../../lib/fit-amount';
import { getMoneyTexts } from '../../i18n/ar';
import { Money } from './Money';
import { MoneyStates } from './Money.states';

function digitsOf(container: HTMLElement): string {
  return container.querySelector('.mds-money-value')?.textContent ?? '';
}

describe('Money (BRIEF 8)', () => {
  it('renders the grouped amount with the unit and an LTR isolation', () => {
    const { container } = render(<Money value="12450.125" />);
    const value = container.querySelector('.mds-money-value')!;
    expect(value.getAttribute('dir')).toBe('ltr');
    expect(value.textContent).toBe('12,450.125');
    expect(container.querySelector('.mds-money-unit')?.textContent).toBe(getMoneyTexts().unit);
  });

  it('keeps three fils digits ALWAYS — zero fils included (79ز)', () => {
    const withFils = render(<Money value="12.500" />);
    expect(withFils.container.querySelector('.mds-money-fraction')?.textContent).toBe('.500');
    const whole = render(<Money value="150" />);
    expect(whole.container.querySelector('.mds-money-fraction')?.textContent).toBe('.000');
    expect(digitsOf(whole.container)).toBe('150.000');
  });

  it('signs out with the real minus and never colors it (BRIEF 8)', () => {
    const { container } = render(<Money value="-35" />);
    expect(digitsOf(container)).toBe('−35.000');
  });

  it('renders in unsigned — no «+» anywhere (القرار 85 §1 rule 5)', () => {
    const incoming = render(<Money value="35" flow="in" />);
    expect(digitsOf(incoming.container)).toBe('35.000');
    const moved = render(<Money value="1280" flow="transfer" />);
    expect(digitsOf(moved.container)).toBe('1,280.000');
  });

  it('A2: the sign is the FIRST character inside the LTR isolation, adjacent to the integer', () => {
    const out = render(<Money value="-35" />);
    const value = out.container.querySelector('.mds-money-value')!;
    expect(value.getAttribute('dir')).toBe('ltr');
    const integer = value.querySelector('.mds-money-integer')!;
    // Sign + digits form ONE adjacent run inside the isolation, so the
    // sign can never drift to the number's far side («35−» is banned).
    expect(integer.textContent).toBe('−35');
    expect(integer.textContent?.indexOf('−')).toBe(0);
    const incoming = render(<Money value="2250" flow="in" />);
    const int2 = incoming.container.querySelector('.mds-money-integer')!;
    expect(int2.textContent).toBe('2,250');
    expect(int2.textContent?.indexOf('+')).toBe(-1);
  });

  it('renders the debt forms without a sign (BRIEF 8)', () => {
    const forYou = render(<Money value={45} debt="forYou" />);
    expect(forYou.container.querySelector('.mds-money-debt')?.textContent).toBe(getMoneyTexts().forYou);
    expect(digitsOf(forYou.container)).toBe('45.000');
    // Independently assembled from dictionary parts, not from formatMoney.
    expect(screen.getByText(`${getMoneyTexts().forYou} 45 ${getMoneyTexts().dinar}`)).not.toBeNull();
    const againstYou = render(<Money value={20} debt="againstYou" />);
    expect(againstYou.container.querySelector('.mds-money-debt')?.textContent).toBe(getMoneyTexts().againstYou);
  });

  it('announces the amount in full words to the screen reader (23.17)', () => {
    render(<Money value="12.500" />);
    expect(screen.getByText(`12 ${getMoneyTexts().dinar} ${getMoneyTexts().and}500 ${getMoneyTexts().fils}`)).not.toBeNull();
    render(<Money value="-35" />);
    expect(screen.getByText(`${getMoneyTexts().belowZero} 35 ${getMoneyTexts().dinar}`)).not.toBeNull();
  });

  it('hides the visual part from the accessibility tree, with words kept aside', () => {
    const { container } = render(<Money value="45" debt="forYou" />);
    expect(container.querySelector('.mds-money-visual')?.getAttribute('aria-hidden')).toBe('true');
    expect(container.querySelector('.mds-visually-hidden')?.textContent)
      .toBe(`${getMoneyTexts().forYou} 45 ${getMoneyTexts().dinar}`);
  });

  it('shows «—» for a missing value, never a zero (BRIEF 8)', () => {
    const { container } = render(<Money value={null} />);
    expect(container.querySelector('.mds-money-missing')?.textContent).toBe(getMoneyTexts().missingGlyph);
    expect(container.querySelector('.mds-money-value')).toBeNull();
    expect(container.textContent).not.toContain('0');
  });

  it('renders the missing glyph in the NUMBER typography, never a caption (rule 9 / owner decision)', () => {
    const { container } = render(<Money value={null} />);
    const missing = container.querySelector('.mds-money-missing') as HTMLElement;
    // the glyph rides the amount line itself: no caption class anywhere on it
    expect(missing.className).not.toContain('caption');
    expect(missing.closest('.mds-type-caption')).toBeNull();
    // and it sits in the same visual flow the value would occupy (the
    // mds-money-visual line, sibling of where the bdi value renders)
    expect(missing.parentElement?.classList.contains('mds-money-visual')).toBe(true);
    expect(missing.parentElement?.querySelector('.mds-money-value')).toBeNull();
  });

  it('spaces the unit from the number with the amount-unit-gap token (rule 4)', () => {
    const css = readFileSync(join(__dirname, 'Money.css'), 'utf8');
    expect(css).toContain('var(--mds-layout-amount-unit-gap)');
  });

  it('renders the loading skeleton with aria-busy, never a zero (BRIEF 8, 23.17)', () => {
    const { container } = render(<Money state="loading" value="12.500" />);
    expect(container.querySelector('.mds-money-skeleton')).not.toBeNull();
    expect(container.querySelector('[aria-busy="true"]')).not.toBeNull();
    expect(/[0-9]/.test(container.textContent ?? '')).toBe(false);
  });

  it('supports the disabled look (BRIEF 23.2)', () => {
    const { container } = render(<Money value="45" disabled />);
    expect(container.querySelector('.mds-money--disabled')).not.toBeNull();
  });

  it('documents its size subset: md (default) and lg with tracking', () => {
    const md = render(<Money value="45" />);
    expect(md.container.querySelector('.mds-money--md')).not.toBeNull();
    const lg = render(<Money value="45" size="lg" />);
    expect(lg.container.querySelector('.mds-money--lg')).not.toBeNull();
  });

  it('passes data attributes through to the root (the lab check hooks)', () => {
    const { container } = render(<Money value="45" data-ds-check="amount" />);
    expect(container.querySelector('[data-ds-check="amount"]')).not.toBeNull();
  });
});

describe('Money — hidden amounts (BRIEF 23.22)', () => {
  it('renders exactly four bullets plus the unit, with zero digits in the DOM', () => {
    const { container } = render(
      <AmountVisibilityProvider hidden>
        <Money value="12450.125" />
      </AmountVisibilityProvider>,
    );
    const root = container.querySelector('.mds-money')!;
    const text = root.textContent ?? '';
    expect((text.match(/\u2022/g) ?? [])).toHaveLength(4);
    expect(text).toContain(getMoneyTexts().unit);
    expect(/[0-9]/.test(text)).toBe(false);
    expect(root.getAttribute('aria-label')).toBeNull();
  });

  it('keeps the debt word while hidden, with four bullets', () => {
    const { container } = render(
      <AmountVisibilityProvider hidden>
        <Money value={45} debt="forYou" />
      </AmountVisibilityProvider>,
    );
    expect(container.querySelector('.mds-money-debt')?.textContent).toBe(getMoneyTexts().forYou);
    const text = container.textContent ?? '';
    expect((text.match(/\u2022/g) ?? [])).toHaveLength(4);
  });

  it('announces the hidden amount without any digit (23.17, 23.22)', () => {
    render(
      <AmountVisibilityProvider hidden>
        <Money value="12450.125" />
      </AmountVisibilityProvider>,
    );
    expect(screen.getByText(getMoneyTexts().hidden)).not.toBeNull();
  });

  it('still shows «—» for a missing value when amounts are hidden', () => {
    const { container } = render(
      <AmountVisibilityProvider hidden>
        <Money value={null} />
      </AmountVisibilityProvider>,
    );
    expect(container.querySelector('.mds-money-missing')?.textContent).toBe(getMoneyTexts().missingGlyph);
    expect((container.textContent ?? '').match(/\u2022/g) ?? []).toHaveLength(0);
  });

  it('shows the real value again when the provider turns visible', () => {
    const { container, rerender } = render(
      <AmountVisibilityProvider hidden>
        <Money value="45" />
      </AmountVisibilityProvider>,
    );
    expect(/[0-9]/.test(container.textContent ?? '')).toBe(false);
    rerender(
      <AmountVisibilityProvider hidden={false}>
        <Money value="45" />
      </AmountVisibilityProvider>,
    );
    expect(digitsOf(container)).toBe('45.000');
  });
});

describe('Money.states (BRIEF 9.0)', () => {
  it('lists the applicable states the lab must render', () => {
    expect(MoneyStates).toContain('default');
    expect(MoneyStates).toContain('hidden');
    expect(MoneyStates).toContain('missing');
    expect(MoneyStates).toContain('loading');
    expect(MoneyStates).toContain('disabled');
    expect(MoneyStates).toContain('longest');
  });
});

describe('Money القرار 85 (MICRO-MONEY-3.0 — ألوان المال)', () => {
  it('transfer colors terracotta and reads «تحويل …» (§3/§6)', () => {
    const { container } = render(<Money value="20" direction="transfer" />);
    expect(container.querySelector('.mds-money--transfer')).not.toBeNull();
    expect(digitsOf(container)).toBe('20.000');
    expect(container.querySelector('.mds-visually-hidden')?.textContent).toContain('تحويل 20 دينار');
  });

  it('loss colors red with NO sign — a positive value the label names (توضيح 1)', () => {
    const { container } = render(<Money value="140" direction="loss" />);
    expect(container.querySelector('.mds-money--loss')).not.toBeNull();
    expect(digitsOf(container)).toBe('140.000');
    // the reader text comes from the ADJACENT label — the amount reads bare
    expect(container.querySelector('.mds-visually-hidden')?.textContent).toBe('140 دينار');
  });

  it('below zero without a direction renders «−» red (§2.2)', () => {
    const { container } = render(<Money value="-3" />);
    expect(container.querySelector('.mds-money--below')).not.toBeNull();
    expect(digitsOf(container)).toBe('−3.000');
    expect(container.querySelector('.mds-visually-hidden')?.textContent).toBe('سالب 3 دينار');
  });

  it('a KNOWN ZERO renders ordinary in every case — even with a direction (§2.2)', () => {
    const { container } = render(<Money value="0" direction="out" />);
    expect(container.querySelector('.mds-money--out')).toBeNull();
    expect(container.querySelector('.mds-money--below')).toBeNull();
    expect(digitsOf(container)).toBe('0.000');
  });

  it('hidden amounts lose EVERY color — «•••• د» in text-secondary (§6)', () => {
    const { container } = render(
      <AmountVisibilityProvider hidden>
        <Money value="35" direction="in" />
      </AmountVisibilityProvider>,
    );
    expect(container.querySelector('.mds-money--in')).toBeNull();
    expect(container.querySelector('.mds-money--hidden')).not.toBeNull();
    expect(digitsOf(container)).toBe('••••');
  });

  it('§5: the fils ride text-secondary for the ordinary number ALONE — one color when colored', () => {
    const css = readFileSync(join(__dirname, 'Money.css'), 'utf8');
    expect(css).toMatch(/\.mds-money \.mds-money-fraction\s*\{[^}]*--mds-color-text-secondary/s);
    expect(css).toMatch(/\.mds-money--out \.mds-money-fraction,[^}]*color: inherit/s);
    // the unit «د» is never colored: text-secondary, weight 400 (§5)
    // VALUES.csv (Money.css 203): the regular weight by its token (body-weight = 400 in tokens.css)
    expect(css).toMatch(/\.mds-money-unit\s*\{[^}]*font-weight: var\(--mds-type-body-weight\)/s);
    expect(readFileSync(join(__dirname, '..', '..', 'tokens', 'tokens.css'), 'utf8')).toMatch(/--mds-type-body-weight: 400;/);
  });

  it('§8 fix 1: a number above 7 خانات shrinks ONE step — 1,472.000 at lg', () => {
    const { container } = render(<Money value="1472000" size="lg" />);
    expect(container.querySelector('.mds-money--shrunk')).not.toBeNull();
    const css = readFileSync(join(__dirname, 'Money.css'), 'utf8');
    expect(css).toMatch(/\.mds-money--lg\.mds-money--shrunk\s*\{[^}]*--mds-type-title-section-size/s);
    // 7 خانات exactly (445.250) does NOT shrink — the threshold is > 7
    const short = render(<Money value="445.250" size="lg" />);
    expect(short.container.querySelector('.mds-money--shrunk')).toBeNull();
  });

  it('§8-1 extended (rows/tiles): the md amount above 7 خانats steps to label-strong — «1,472.000 د» never leaves its tile', () => {
    const { container } = render(<Money value="1472000" size="md" />);
    expect(container.querySelector('.mds-money--md.mds-money--shrunk')).not.toBeNull();
    const css = readFileSync(join(__dirname, 'Money.css'), 'utf8');
    expect(css).toMatch(/\.mds-money--md\.mds-money--shrunk\s*\{[^}]*--mds-type-label-strong-size/s);
    // the row's normal amounts (6-7 خانات: 445.250 و595.500) keep amount-row
    const normal = render(<Money value="595.500" size="md" />);
    expect(normal.container.querySelector('.mds-money--shrunk')).toBeNull();
  });

  it('size hero renders display-hero — the «اسأل» card value (MICRO-ASK-CHAT-1.0 §5.1)', () => {
    const { container } = render(<Money value="275.750" size="hero" />);
    expect(container.querySelector('.mds-money--hero')).not.toBeNull();
    const css = readFileSync(join(__dirname, 'Money.css'), 'utf8');
    // DIAGNOSIS #193: the old 0,1,0 rule lost to the base :not(.mds-number-lg)
    // rule (0,2,0) — hero rendered 16. The compound selector reaches the
    // base rule's specificity and sits later in the sheet, so it wins.
    expect(css).toMatch(/\.mds-money\.mds-money--hero\s*\{[^}]*--mds-type-display-hero-size/s);
    // and it must appear AFTER the base rule in the sheet (cascade order)
    const baseIdx = css.indexOf('.mds-money:not(.mds-number-lg)');
    const heroIdx = css.indexOf('.mds-money.mds-money--hero');
    expect(heroIdx).toBeGreaterThan(baseIdx);
    // hero + a long number steps down to number-lg (§8 fix 1)
    const shrunk = render(<Money value="10697500" size="hero" />);
    expect(shrunk.container.querySelector('.mds-money--hero.mds-money--shrunk')).not.toBeNull();
    // the shrunk hero rule sits after the hero rule, so the step-down still wins
    const shrunkIdx = css.indexOf('.mds-money--hero.mds-money--shrunk');
    expect(shrunkIdx).toBeGreaterThan(heroIdx);
  });
});

describe('Money MANAGE options (MANAGE-COMPONENTS-SPECS §3.1, PLAN-MANAGE MA3)', () => {
  afterEach(() => cleanup());

  it('criterion 3 (79ز): 0 renders as «0.000 د» — the ONE shape (ق3)', () => {
    const { container } = render(<Money value="0" />);
    expect(container.querySelector('.mds-money-integer')?.textContent).toBe('0');
    expect(container.querySelector('.mds-money-fraction')?.textContent).toBe('.000');
    expect(container.querySelector('.mds-money-unit')?.textContent).toBe('د');
  });

  it('79ز repeals the old compact: whole amounts carry their .000 now', () => {
    const { container } = render(<Money value="4" />);
    expect(container.querySelector('.mds-money-fraction')?.textContent).toBe('.000');
    const { container: c2 } = render(<Money value="12.35" />);
    expect(c2.querySelector('.mds-money-fraction')?.textContent).toBe('.350');
  });

  it('the fraction rides as stored (A13) and the reader keeps the full words', () => {
    const { container } = render(<Money value="12.35" />);
    expect(container.querySelector('.mds-money-fraction')?.textContent).toBe('.350');
    // وقارئ الشاشة يحتفظ بالكلمات الكاملة
    const { container: c6 } = render(<Money value="3.500" />);
    expect(c6.querySelector('.mds-visually-hidden')?.textContent).toBe('3 دينار و500 فلس');
  });

  it('direction: in colors green, out petrol — both unsigned (القرار 85 §8)', () => {
    const { container: cIn } = render(<Money value="35" direction="in" />);
    expect(cIn.querySelector('.mds-money-integer')?.textContent).toBe('35');
    expect(cIn.querySelector('.mds-money--in')).not.toBeNull();
    const { container: cOut } = render(<Money value="35" direction="out" />);
    expect(cOut.querySelector('.mds-money-integer')?.textContent).toBe('35');
    expect(cOut.querySelector('.mds-money--out')).not.toBeNull();
    expect(cOut.querySelector('.mds-money--in')).toBeNull();
    // The screen reader says وارد/صادر (§6; MICRO-UI-TEXTS-2026-12-31).
    expect(cIn.querySelector('.mds-visually-hidden')?.textContent).toContain('وارد');
    expect(cOut.querySelector('.mds-visually-hidden')?.textContent).toContain('صادر');
  });

  it('a negative value with a direction renders WITHOUT it (the ≥0 constraint)', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const { container } = render(<Money value="-35" direction="in" />);
    expect(container.querySelector('.mds-money-integer')?.textContent).toBe('−35');
    expect(container.querySelector('.mds-money--in')).toBeNull();
    expect(warn).toHaveBeenCalled();
    warn.mockRestore();
  });

  it('muted rests the color on the unsigned direction form (ن-خ14 + القرار 85)', () => {
    const { container } = render(<Money value="35" direction="in" muted />);
    expect(container.querySelector('.mds-money-integer')?.textContent).toBe('35');
    expect(container.querySelector('.mds-money--muted')).not.toBeNull();
    const css = readFileSync(join(__dirname, 'Money.css'), 'utf8');
    expect(css).toContain('.mds-money--muted {\n  color: var(--mds-color-text-secondary)');
  });

  it('criterion 1: the priority table — hidden > unknown > missing > value', () => {
    // unknown beats missing: value={null} unknown renders the sentence.
    const { container: cUnknown } = render(<Money value={null} unknown />);
    expect(cUnknown.querySelector('.mds-money-unknown-text')?.textContent).toBe('غير معروف حتى المطابقة');
    expect(cUnknown.querySelector('.mds-money-missing')).toBeNull();
    // a value with unknown renders the sentence, not the number.
    const { container: cValue } = render(<Money value="45" unknown />);
    expect(cValue.querySelector('.mds-money-unknown-text')).not.toBeNull();
    // 'short' (القرار 88 M05): the tile band's own word alone — the
    // MANAGE sentence never rides the reserved band line.
    const { container: cShort } = render(<Money value={null} unknown="short" />);
    expect(cShort.querySelector('.mds-money-unknown-text')?.textContent).toBe('غير معروف');
    expect(cShort.querySelector('.mds-money-unknown-text')?.textContent).not.toContain('راجع');
    expect(cShort.querySelector('.mds-visually-hidden')?.textContent).toBe('غير معروف');
    expect(cValue.querySelector('.mds-money-value')).toBeNull();
    // hidden beats unknown: under the hidden context the bullets own the slot.
    const { container: cHidden } = render(
      <AmountVisibilityProvider hidden>
        <Money value="45" unknown />
      </AmountVisibilityProvider>,
    );
    expect(cHidden.querySelector('.mds-money-unknown-text')).toBeNull();
    expect(cHidden.textContent).toContain('••••');
    // plain missing stays «—».
    const { container: cMissing } = render(<Money value={null} />);
    expect(cMissing.querySelector('.mds-money-missing')).not.toBeNull();
  });

  it('criterion 2: NO direction color ever rides the hero (القرار 85 §2.6) — scoped away in CSS', () => {
    const css = readFileSync(join(__dirname, 'Money.css'), 'utf8');
    // The number is ALWAYS white on the dark card — every color yields.
    expect(css).toContain('.mds-hero-surface .mds-money {');
    expect(css).toContain('color: inherit');
    expect(css).toContain('.mds-hero-surface .mds-money-unknown-text {');
    expect(css).toContain('var(--mds-color-on-anchor-secondary)');
    // The token itself exists (§7: role.money-in = status-done-fg #0E7550).
    const tokens = readFileSync(join(__dirname, '../../tokens/tokens.css'), 'utf8');
    expect(tokens).toContain('--mds-role-money-in: var(--mds-color-status-done-fg)');
  });
});

describe('Money ح17 — the value swap (A10, the addendum §5-ب)', () => {
  it('arms no swap on the first paint (ق3: no motion on mount)', () => {
    const { container } = render(<Money value="35.5" />);
    const visual = container.querySelector('.mds-money-visual')!;
    expect(visual.getAttribute('data-ds-value-swap')).toBeNull();
    expect(container.querySelector('.mds-value-swap-old')).toBeNull();
    expect(container.querySelector('.mds-value-swap-flash')).toBeNull();
  });

  it('swaps on a real increase: the old layer paints the PREVIOUS value, the direction reads up (ق2)', () => {
    const { container, rerender } = render(<Money value="35.5" />);
    rerender(<Money value="40.25" />);
    const visual = container.querySelector('.mds-money-visual')!;
    expect(visual.getAttribute('data-ds-value-swap')).toBe('up');
    const old = container.querySelector('.mds-value-swap-old')!;
    const now = container.querySelector('.mds-value-swap-new')!;
    expect(old.querySelector('.mds-money-value')?.textContent).toBe('35.500');
    expect(now.querySelector('.mds-money-value')?.textContent).toBe('40.250');
    expect(container.querySelector('.mds-value-swap-flash')).not.toBeNull();
  });

  it('swaps down on a decrease (ق2: the decrease comes from above)', () => {
    const { container, rerender } = render(<Money value="40" />);
    rerender(<Money value="30" />);
    expect(container.querySelector('.mds-money-visual')!.getAttribute('data-ds-value-swap')).toBe('down');
  });

  it('never re-arms on an equal value (ق1: the text records the old and the new only)', () => {
    const { container, rerender } = render(<Money value="40" />);
    rerender(<Money value="40" />);
    expect(container.querySelector('.mds-money-visual')!.getAttribute('data-ds-value-swap')).toBeNull();
  });

  it('keeps the previous FORMATTED value in the old layer — never the comparable number', () => {
    const { container, rerender } = render(<Money value="12450.125" />);
    rerender(<Money value="13000" />);
    const old = container.querySelector('.mds-value-swap-old')!;
    expect(old.querySelector('.mds-money-value')?.textContent).toBe('12,450.125');
  });

  it('does not swap while the amounts are hidden — ح18 owns that round (the trigger: «والمبالغ ظاهرة»)', () => {
    const { container, rerender } = render(
      <AmountVisibilityProvider hidden>
        <Money value="40" />
      </AmountVisibilityProvider>,
    );
    rerender(
      <AmountVisibilityProvider hidden>
        <Money value="55" />
      </AmountVisibilityProvider>,
    );
    expect(container.querySelector('.mds-money-visual')!.getAttribute('data-ds-value-swap')).toBeNull();
  });

  it('a value that changed while hidden swaps from the CURRENT shown value, not the stale one', () => {
    const { container, rerender } = render(
      <AmountVisibilityProvider hidden>
        <Money value="40" />
      </AmountVisibilityProvider>,
    );
    rerender(
      <AmountVisibilityProvider hidden>
        <Money value="55" />
      </AmountVisibilityProvider>,
    );
    rerender(
      <AmountVisibilityProvider hidden={false}>
        <Money value="55" />
      </AmountVisibilityProvider>,
    );
    // the shown round paints 55 with no swap — the hidden change tracked silently.
    expect(container.querySelector('.mds-money-visual')!.getAttribute('data-ds-value-swap')).toBeNull();
    expect(container.querySelector('.mds-value-swap-old')).toBeNull();
  });

  it('clears the layers after the flash window — no old number stays in the DOM', () => {
    vi.useFakeTimers();
    try {
      const { container, rerender } = render(<Money value="40" />);
      rerender(<Money value="41" />);
      act(() => {
        vi.advanceTimersByTime(1040);
      });
      expect(container.querySelector('.mds-value-swap-old')).toBeNull();
      expect(container.querySelector('.mds-value-swap-flash')).toBeNull();
    } finally {
      vi.useRealTimers();
    }
  });
});

describe('Money 79(ز)/ف2 — three decimals and grouping ALWAYS (MICRO-POLISH-R2-1.0)', () => {
  afterEach(() => cleanup());

  it('the default renders «9.000 د» — the fraction exists even at zero fils', () => {
    const { container } = render(<Money value="9" />);
    expect(container.querySelector('.mds-money-fraction')?.textContent).toBe('.000');
    expect(container.querySelector('.mds-money-value')?.textContent).toBe('9.000');
    expect(container.querySelector('.mds-money-unit')?.textContent).toBe('د');
  });

  it('«1,472.000 د»: grouping and three decimals together (عليك التي رآها المالك)', () => {
    const { container } = render(<Money value="1472" />);
    expect(container.querySelector('.mds-money-value')?.textContent).toBe('1,472.000');
  });

  it('«0.000 د» — the zero balance is a real balance with full digits', () => {
    const { container } = render(<Money value="0" />);
    expect(container.querySelector('.mds-money-fraction')?.textContent).toBe('.000');
  });

  it('a stored fraction keeps exactly three digits («12.500» stays, «12.35» → «.350»)', () => {
    const a = render(<Money value="12.500" />);
    expect(a.container.querySelector('.mds-money-fraction')?.textContent).toBe('.500');
    const b = render(<Money value="12.35" />);
    expect(b.container.querySelector('.mds-money-fraction')?.textContent).toBe('.350');
  });

  it('the negative keeps the real minus with the full digits («−3.000 د»)', () => {
    const { container } = render(<Money value={-3} />);
    expect(container.querySelector('.mds-money-value')?.textContent).toBe('−3.000');
  });
});

describe('Money unit option (البند 191 — §2.1 MICRO-MONEY-3.0)', () => {
  afterEach(() => cleanup());

  it('unit="none" drops the «د» span alone — the number and the reader keep their shape', () => {
    const { container } = render(<Money value="275.750" unit="none" />);
    expect(container.querySelector('.mds-money-integer')?.textContent).toBe('275');
    expect(container.querySelector('.mds-money-fraction')?.textContent).toBe('.750');
    expect(container.querySelector('.mds-money-unit')).toBeNull();
    // the reader keeps the FULL words with the currency
    expect(container.querySelector('.mds-visually-hidden')?.textContent).toContain('دينار');
  });

  it('the default still renders the unit («275.750 د»)', () => {
    const { container } = render(<Money value="275.750" />);
    expect(container.querySelector('.mds-money-unit')?.textContent).toBe('د');
  });

  it('unit="none" drops the unit in the hidden state too — «••••» alone (the day-header form)', () => {
    const { container } = render(
      <AmountVisibilityProvider hidden>
        <Money value="275.750" unit="none" />
      </AmountVisibilityProvider>,
    );
    expect(container.querySelector('.mds-money-visual')?.textContent).toBe('••••');
    expect(container.querySelector('.mds-money-unit')).toBeNull();
  });

  it('unit="none" with a direction keeps the meaning\'s color — the header totals may be colored', () => {
    const { container } = render(<Money value="275.750" direction="in" unit="none" />);
    expect(container.querySelector('.mds-money--in')).not.toBeNull();
    expect(container.querySelector('.mds-money-unit')).toBeNull();
  });
});

describe('Money — القرار 88 (بطاقات المال §6: fils="small" وsize="inherit")', () => {
  it('fils="small" rides its own class on the fraction alone (§1: 68%، وزن 500، شفافية 90%)', () => {
    const { container } = render(<Money value="271.250" fils="small" />);
    expect(container.querySelector('.mds-money--fils-small')).not.toBeNull();
    const css = readFileSync(join(__dirname, 'Money.css'), 'utf8');
    const rule = css.match(/\.mds-money--fils-small \.mds-money-fraction \{[^}]*\}/s)?.[0] ?? '';
    expect(rule).toContain('var(--mds-type-money-fils-small-size)');
    expect(rule).toContain('var(--mds-type-money-fils-small-weight)');
    expect(rule).toContain('var(--mds-type-money-fils-small-opacity)');
    expect(rule).toContain('color: inherit');
  });

  it('the default keeps decision 85 §5 — the ordinary number\'s fils rest at text-secondary', () => {
    const { container } = render(<Money value="271.250" />);
    expect(container.querySelector('.mds-money--fils-small')).toBeNull();
    expect(container.querySelector('.mds-money .mds-money-fraction')).not.toBeNull();
  });

  it('size="inherit" carries NO trio of its own — the host slot owns it (§6)', () => {
    const { container } = render(<Money size="inherit" value="82.500" direction="in" />);
    const money = container.querySelector('.mds-money')!;
    expect(money.classList.contains('mds-money--inherit')).toBe(true);
    // the colors still apply on top: in stays green
    expect(money.classList.contains('mds-money--in')).toBe(true);
    const css = readFileSync(join(__dirname, 'Money.css'), 'utf8');
    const rule = css.match(/\.mds-money\.mds-money--inherit \{[^}]*\}/s)?.[0] ?? '';
    expect(rule).toContain('font-size: inherit');
    expect(rule).toContain('font-weight: inherit');
  });

  it('size="inherit" NEVER auto-shrinks — the tile BAND owns the fit (§2)', () => {
    const { container } = render(<Money size="inherit" value="112,472.000" />);
    expect(container.querySelector('.mds-money--shrunk')).toBeNull();
    // the ladder sizes still shrink as before (§8-1 untouched)
    const lg = render(<Money size="lg" value="112,472.000" />).container;
    expect(lg.querySelector('.mds-money--shrunk')).not.toBeNull();
  });
});

describe('Money — the shared fit rule (ROUND-FIX A1, R1/2 · R2/2 · R3/1)', () => {
  // jsdom has no layout: the rects below stand for a measured case (probe
  // a1, 2026-12-31): on the 200% font an md run of «45.000 د» in a needs-you
  // row was 124px wide; here it sticks 12px out of a 320px line, so one
  // step (label-strong, 108.5px) brings it back whole.
  const realCss = window.getComputedStyle.bind(window);
  const TOKENS: Record<string, string> = {
    '--mds-type-amount-row-size': '1rem',
    '--mds-type-label-strong-size': '0.875rem',
    '--mds-type-caption-strong-size': '0.8125rem',
    '--mds-type-number-lg-size': '1.75rem',
    '--mds-type-title-section-size': '1.375rem',
    '--mds-type-title-card-size': '1.125rem',
    '--mds-type-display-hero-size': '2.5rem',
    '--mds-type-title-screen-size': '1.75rem',
  };
  // `rootBox` stands for a host row that shrank the root below its run
  // (`min-width: 0` on a flex item): the root's own rect then differs from
  // the run's (the visual's).
  const stubLayout = (
    root: HTMLElement,
    width: number,
    left: number,
    font: string,
    rootBox?: { left: number; width: number },
    viewport = 320,
  ) => {
    const parent = root.parentElement;
    const visual = root.querySelector('.mds-money-visual') as HTMLElement | null;
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (this: HTMLElement) {
      // the run itself, its row (the full 320 line) and nothing else
      const box = this === visual
        ? { left, right: left + width, width }
        : this === root
          ? rootBox ? { left: rootBox.left, right: rootBox.left + rootBox.width, width: rootBox.width } : { left, right: left + width, width }
          : this === parent ? { left: 0, right: viewport, width: viewport } : { left: 0, right: 0, width: 0 };
      return { ...box, height: 24, top: 0, bottom: 24, x: box.left, y: 0 } as DOMRect;
    });
    const copy = (real: CSSStyleDeclaration, fontSize: string, tokens: boolean): CSSStyleDeclaration => ({
      fontSize,
      paddingLeft: real.paddingLeft,
      paddingRight: real.paddingRight,
      borderLeftWidth: real.borderLeftWidth,
      borderRightWidth: real.borderRightWidth,
      overflowX: real.overflowX,
      marginInlineStart: real.marginInlineStart,
      columnGap: real.columnGap,
      getPropertyValue: (name: string) => (tokens ? TOKENS[name] : undefined) ?? real.getPropertyValue(name),
    } as unknown as CSSStyleDeclaration);
    vi.stubGlobal('getComputedStyle', (el: Element) => {
      const real = realCss(el);
      if (el === root) return copy(real, font, true);
      if (el === document.documentElement) return copy(real, '32px', false);
      return real;
    });
    Object.defineProperty(document.documentElement, 'clientWidth', { value: viewport, configurable: true });
  };
  const settle = () => {
    act(() => {
      window.dispatchEvent(new Event('resize'));
    });
  };

  it('an md run that sticks out of its box steps down to the next token (label-strong) as token names', () => {
    const { container } = render(<Money value="45000" />);
    const root = container.querySelector('.mds-money') as HTMLElement;
    stubLayout(root, 124, -12, '32px');
    settle();
    expect(root.style.getPropertyValue('--mds-fit-size')).toBe('var(--mds-type-label-strong-size)');
    expect(root.style.getPropertyValue('--mds-fit-line')).toBe('var(--mds-type-label-strong-line)');
    // the digits are all there and unchanged
    expect(root.querySelector('.mds-money-integer')?.textContent).toBe('45,000');
  });

  it('a run that fits keeps no fit property — the CSS alone decides its size', () => {
    const { container } = render(<Money value="45000" />);
    const root = container.querySelector('.mds-money') as HTMLElement;
    stubLayout(root, 124, 100, '32px');
    settle();
    expect(root.style.getPropertyValue('--mds-fit-size')).toBe('');
  });

  it('the step-down floor holds: a «shrunk» lg run measured at its floor keeps it', () => {
    const { container } = render(<Money value="1472000" size="lg" />);
    const root = container.querySelector('.mds-money') as HTMLElement;
    expect(root.classList.contains('mds-money--shrunk')).toBe(true);
    // measured at the shrunk floor (title-section 22px at 100%) in a wide box
    stubLayout(root, 100, 100, '22px');
    settle();
    expect(root.style.getPropertyValue('--mds-fit-size')).toBe('');
  });

  it('a host row that shrinks the root (min-width: 0) does not hide the run: the visual is the measured extent', () => {
    // The sweep's measured case (lab, chromium, 360/200%): the money-hero
    // sample's root sat in the lab row at 16..344 (328) while its visual
    // «275.750 د» ran from −18 to 344 (362) — 18px off the screen, and the
    // root's own rect said "fits". The run is measured, not the box.
    const { container } = render(<Money value="275.750" size="hero" />);
    const root = container.querySelector('.mds-money') as HTMLElement;
    stubLayout(root, 362, -18, '80px', { left: 16, width: 328 }, 360);
    settle();
    expect(root.style.getPropertyValue('--mds-fit-size')).toBe('var(--mds-type-number-lg-size)');
    expect(root.style.getPropertyValue('--mds-fit-line')).toBe('var(--mds-type-number-lg-line)');
    expect(root.querySelector('.mds-money-integer')?.textContent).toBe('275');
  });

  it('size="title" fits on its own ladder: title-screen 56px at 200% over a 360px line steps to title-section', () => {
    const { container } = render(<Money value="1,379.000" size="title" />);
    const root = container.querySelector('.mds-money') as HTMLElement;
    stubLayout(root, 362, -1, '56px', undefined, 360);
    settle();
    expect(root.style.getPropertyValue('--mds-fit-size')).toBe('var(--mds-type-title-section-size)');
  });

  it('size="inherit" is exempt — the tile band owns its fit (القرار 88 §6)', () => {
    const { container } = render(<Money value="1892750.250" size="inherit" />);
    const root = container.querySelector('.mds-money') as HTMLElement;
    stubLayout(root, 400, -100, '20.736px');
    settle();
    expect(root.style.getPropertyValue('--mds-fit-size')).toBe('');
  });
});

describe('Money — under one dinar keeps its colour; size="title" (ROUND-FIX B4: R3/2 · item 272)', () => {
  it('R3/2: «0.450» is an amount, not a zero — it takes its direction colour like any other', () => {
    // The review's picture (lib-review/3 §2): 0.450 rendered black and grey
    // because every amount whose dinars part starts with 0 counted as zero.
    const under = render(<Money value="0.450" direction="in" />);
    expect(under.container.querySelector('.mds-money--in')).not.toBeNull();
    expect(digitsOf(under.container)).toBe('0.450');
    under.unmount();
    const underOut = render(<Money value="0.450" direction="out" />);
    expect(underOut.container.querySelector('.mds-money--out')).not.toBeNull();
    underOut.unmount();
  });

  it('a KNOWN zero stays ordinary: «0.000», «0» and a whole «0» take no direction colour', () => {
    for (const props of [{ value: '0.000' as const }, { value: '0' as const }, { value: '0' as const, whole: true }]) {
      const { container } = render(<Money {...props} direction="in" />);
      expect(container.querySelector('.mds-money--in')).toBeNull();
      expect(container.querySelector('.mds-money--out')).toBeNull();
    }
  });

  it('size="title" renders the title-screen trio class and the §8-1 step-down class for a long number', () => {
    const { container } = render(<Money value="1379000" size="title" />);
    const root = container.querySelector('.mds-money') as HTMLElement;
    expect(root.classList.contains('mds-money--title')).toBe(true);
    expect(root.classList.contains('mds-number-lg')).toBe(false);
    expect(root.classList.contains('mds-money--shrunk')).toBe(true);
    const css = readFileSync(join(__dirname, 'Money.css'), 'utf8');
    const title = css.slice(css.indexOf('.mds-money.mds-money--title {'));
    expect(title.slice(0, title.indexOf('}'))).toContain('var(--mds-type-title-screen-size)');
    expect(title.slice(0, title.indexOf('}'))).toContain('var(--mds-type-title-screen-weight)');
    const shrunk = css.slice(css.indexOf('.mds-money--title.mds-money--shrunk {'));
    expect(shrunk.slice(0, shrunk.indexOf('}'))).toContain('var(--mds-type-title-section-size)');
  });

  it('the unit takes its regular weight from a token (VALUES.csv Money.css 203)', () => {
    const css = readFileSync(join(__dirname, 'Money.css'), 'utf8');
    const unit = css.slice(css.indexOf('\n.mds-money-unit {'));
    expect(unit.slice(0, unit.indexOf('}'))).toContain('font-weight: var(--mds-type-body-weight)');
  });
});

describe('Money unit="small" — the market\'s big price (276/6, ROUND-FIX B1)', () => {
  it('keeps the unit and draws it at type.money-unit-small-size', () => {
    const { container } = render(<Money value="120" size="lg" unit="small" />);
    const root = container.querySelector('.mds-money') as HTMLElement;
    expect(root.classList.contains('mds-money--unit-small')).toBe(true);
    expect(container.querySelector('.mds-money-unit')?.textContent).toBe(getMoneyTexts().unit);
    const css = readFileSync(join(__dirname, 'Money.css'), 'utf8');
    const rule = css.slice(css.indexOf('.mds-money--unit-small .mds-money-unit {'));
    expect(rule.slice(0, rule.indexOf('}'))).toContain('font-size: var(--mds-type-money-unit-small-size)');
  });

  it('the default and "none" carry no small-unit class', () => {
    const { container, rerender } = render(<Money value="120" />);
    expect(container.querySelector('.mds-money--unit-small')).toBeNull();
    rerender(<Money value="120" unit="none" />);
    expect(container.querySelector('.mds-money--unit-small')).toBeNull();
    expect(container.querySelector('.mds-money-unit')).toBeNull();
  });
});

describe('Money size="section" — the hero split amounts (ROUND-FIX B4, 4-dashboard §4.1)', () => {
  it('rides the title-section trio and steps down its own ladder', () => {
    const { container } = render(<Money value="1,280.000" size="section" />);
    expect(container.querySelector('.mds-money')?.className).toContain('mds-money--section');
    const css = readFileSync(join(__dirname, 'Money.css'), 'utf8');
    const rule = css.slice(css.indexOf('.mds-money.mds-money--section {'));
    const body = rule.slice(0, rule.indexOf('}'));
    expect(body).toContain('font-size: var(--mds-fit-size, var(--mds-type-title-section-size))');
    expect(body).toContain('font-weight: var(--mds-type-title-section-weight)');
    expect(FIT_LADDERS.section[0].size).toContain('title-section');
  });
});

