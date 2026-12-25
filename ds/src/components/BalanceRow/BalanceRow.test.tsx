import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { AmountVisibilityProvider } from '../../lib/amount-visibility';
import { ageWords, BalanceRow } from './BalanceRow';

/** A press = pointerdown+up (use-press) and click (onClick buttons). */
const press = (el: Element) => {
  fireEvent.pointerDown(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.pointerUp(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.click(el, { button: 0 });
};

describe('BalanceRow (MANAGE-SPECS 2.8)', () => {
  it('renders the row: name, kind · age caption, the amount', () => {
    render(
      <BalanceRow label="سلمى الحوراني" caption="متبقٍ على طلب" amount={15} ageDays={5} />,
    );
    expect(screen.getByText('سلمى الحوراني')).not.toBeNull();
    expect(screen.getByText('متبقٍ على طلب · منذ 5 أيام')).not.toBeNull();
    expect(document.querySelector('.mds-money')).not.toBeNull();
  });

  it('ق1: the age words match the shared table for the same inputs', () => {
    expect(ageWords(0)).toBe('اليوم');
    expect(ageWords(1)).toBe('أمس');
    expect(ageWords(2)).toBe('منذ يومين');
    expect(ageWords(5)).toBe('منذ 5 أيام');
    expect(ageWords(11)).toBe('منذ 11 يوماً');
  });

  it('ق2: the amount carries no sign and no direction color', () => {
    const { container } = render(<BalanceRow label="أ" amount={15} />);
    const money = container.querySelector('.mds-money') as HTMLElement;
    expect(money.className).not.toContain('in');
    expect(money.textContent).not.toContain('+');
    expect(money.textContent).not.toContain('−');
  });

  it('the sentence layout composes the template with ONE age word', () => {
    render(<BalanceRow label="سلمى الحوراني" amount={15} ageDays={5} layout="sentence" />);
    const line = screen.getByText(/سلمى الحوراني/).closest('.mds-balance-row-sentence') as HTMLElement;
    expect(line.textContent ?? '').toContain('سلمى الحوراني:');
    expect(line.textContent ?? '').toContain('قبل 5 أيام');
    // ONE «منذ»-equivalent total (the bare form — §5.3's proposal)
    expect(line.textContent?.match(/منذ|قبل/g)?.length ?? 0).toBe(1);
  });

  it('ق3: the sentence row is 56 high at 100% (row-plain)', () => {
    const { container } = render(<BalanceRow label="أ" amount={15} layout="sentence" />);
    expect(container.querySelector('.mds-balance-row--sentence')).not.toBeNull();
  });

  it('the press fires onPress', () => {
    const onPress = vi.fn();
    render(<BalanceRow label="أ" amount={15} onPress={onPress} />);
    press(screen.getByText('أ').closest('.mds-balance-row') as Element);
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});

describe('BalanceRow mark† (A7 — C5)', () => {
  it('default row: NO mark — the text starts the row (C5 operational form)', () => {
    const { container } = render(
      <BalanceRow label="أبو محمد (بقالة النور)" caption="بيع" amount={45} ageDays={3} />,
    );
    expect(container.querySelector('.mds-entity-mark')).toBeNull();
    expect(container.querySelector('.mds-balance-row--with-mark')).toBeNull();
  });

  it('mark: the party\'s EntityMark rides — the 72 row-with-mark anatomy', () => {
    const { container } = render(
      <BalanceRow label="أبو محمد (بقالة النور)" caption="بيع" amount={45} ageDays={3} mark="سلمى الحوراني" />,
    );
    const initial = container.querySelector('.mds-entity-mark-initial');
    expect(initial?.textContent).toBe('س');
    expect(container.querySelector('.mds-balance-row--with-mark')).not.toBeNull();
  });

  it('the sentence layout ignores mark (row-plain)', () => {
    const { container } = render(
      <BalanceRow label="أبو محمد" amount={45} ageDays={3} layout="sentence" mark="سلمى الحوراني" />,
    );
    expect(container.querySelector('.mds-entity-mark')).toBeNull();
  });
});

describe('139 → القرار 85 §8 fix 2: the row name breaks to TWO lines — the shared clamp septet', () => {
  it('the name carries the shared mds-clamp-2 class (the two-line clamp\'s one owner lives in base.css)', () => {
    const { container } = render(
      <BalanceRow label="خالد الزعبي — مستحق طويل جداً للاختبار" amount={12.5} onPress={() => {}} />,
    );
    const name = container.querySelector('.mds-balance-row-name') as HTMLElement;
    // القرار 85 §8 fix 2 supersedes #139's one-line ellipsis for the money
    // rows: the long name breaks to two lines and the amount keeps its
    // column — the clamp pair both engines honor, one owner (ds-dup).
    expect(name.classList.contains('mds-clamp-2')).toBe(true);
    const baseCss = readFileSync(join(__dirname, '../../base.css'), 'utf8');
    expect(baseCss).toMatch(/\.mds-clamp-2\s*\{[^}]*line-clamp:\s*2/s);
  });

  it('the local rule keeps ONLY place and ink — the crop trio moved to the shared owner', () => {
    const css = readFileSync(join(__dirname, 'BalanceRow.css'), 'utf8');
    const rule = css.match(/\.mds-balance-row-name\s*\{[^}]*\}/)?.[0] ?? '';
    expect(rule).not.toContain('white-space');
    expect(rule).not.toContain('overflow:');
    expect(rule).not.toContain('text-overflow');
  });
});

describe('BalanceRow boxes-grid contracts (البند 153 — 75أ.2/أ.3)', () => {
  it('isolates the date runs inside the caption (check 21 — IsolatedText, the ObjectRow contract)', () => {
    const { container } = render(
      <BalanceRow label="مؤسسة الخطيب" caption="يستحق 30/11 · طلب 1175" amount={45} />,
    );
    const bdis = [...container.querySelectorAll('.mds-balance-row-caption bdi')];
    // the DATE run isolates (check 21's own shapes); the bare order number
    // «1175» is not a date/time/phone — it stays plain like ObjectRow's
    // own captions (the check's regexes never flag it).
    expect(bdis.map((b) => b.textContent)).toEqual(['30/11']);
    for (const b of bdis) {
      expect(b.getAttribute('dir')).toBe('ltr');
      expect(b.classList.contains('mds-isolated-value')).toBe(true);
    }
    // the Arabic words stay OUTSIDE the isolation (the Money anatomy)
    expect(container.querySelector('.mds-balance-row-caption')?.textContent)
      .toContain('يستحق');
    // a node caption passes through untouched (the host's own markup)
    const node = render(
      <BalanceRow
        label="أ"
        caption={<span data-mine="host-node">وصف المضيف</span>}
        amount={1}
      />,
    );
    expect(node.container.querySelector('[data-mine="host-node"]')).not.toBeNull();
  });

  it('a caption with no digit run renders plain (no wrapper, no cost)', () => {
    const { container } = render(<BalanceRow label="أ" caption="التزام مورد" amount={40} />);
    expect(container.querySelector('.mds-balance-row-caption bdi')).toBeNull();
    expect(container.querySelector('.mds-balance-row-caption')?.textContent)
      .toContain('التزام مورد');
  });

  it('landed rides data-ds-landed and the ladder timer owns onLandedEnd (ح26 — the rows\' contract)', () => {
    vi.useFakeTimers();
    const onLandedEnd = vi.fn();
    const { container } = render(
      <BalanceRow label="سلمى الحوراني" caption="يستحق 30/11" amount={45} landed="frequent" onLandedEnd={onLandedEnd} />,
    );
    const row = container.querySelector('.mds-balance-row');
    expect(row?.getAttribute('data-ds-landed')).toBe('frequent');
    // the light itself lives in motion.css (the shared ladder — never a copy)
    const motionCss = readFileSync(join(__dirname, '../../motion/motion.css'), 'utf8');
    expect(motionCss).toContain("[data-ds-landed='frequent']");
    expect(motionCss).toContain('var(--mds-motion-landed-frequent-hold)');
    // ق1 (آلي): onLandedEnd at 800 ±32 for frequent (200 hold + 600 fade)
    act(() => { vi.advanceTimersByTime(768); });
    expect(onLandedEnd).not.toHaveBeenCalled();
    act(() => { vi.advanceTimersByTime(64); });
    expect(onLandedEnd).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });
});


describe('BalanceRow القرار 85 (MICRO-MONEY-3.0 §2.3)', () => {
  it('direction in: the FILLED green circle leads and the amount rides role.money-in', () => {
    const { container } = render(<BalanceRow label="فستان سهرة" caption="متبقٍ على طلب" amount="45.000" direction="in" />);
    expect(container.querySelector('.mds-balance-row--with-circle')).not.toBeNull();
    expect(container.querySelector('.mds-balance-row--in')).not.toBeNull();
    expect(container.querySelector('.mds-balance-row-circle svg')?.getAttribute('width')).toBe('28');
    expect(container.querySelector('.mds-money--in')).not.toBeNull();
    const css = readFileSync(join(__dirname, 'BalanceRow.css'), 'utf8');
    expect(css).toMatch(/--in \.mds-balance-row-circle\s*\{[^}]*--mds-role-money-in/s);
    expect(css).toMatch(/--with-circle\s*\{[^}]*--mds-layout-row-divider-inset-28/s);
  });

  it('direction out: the HOLLOW petrol circle with a petrol amount', () => {
    const { container } = render(<BalanceRow label="مورد الأقمشة" caption="يستحق 30/11" amount="1,472.000" direction="out" />);
    expect(container.querySelector('.mds-balance-row--out')).not.toBeNull();
    expect(container.querySelector('.mds-money--out')).not.toBeNull();
  });

  it('the reader hears the debt word the visual omits — «لك 45 ديناراً» (§6)', () => {
    const { container } = render(<BalanceRow label="سلمى" amount={45} direction="in" />);
    expect(container.querySelector('.mds-visually-hidden')?.textContent).toContain('لك 45');
  });

  it('the sentence layout ignores the direction — a sentence keeps the text color (§2.6)', () => {
    const { container } = render(<BalanceRow label="سلمى" amount={45} direction="in" layout="sentence" />);
    expect(container.querySelector('.mds-balance-row--with-circle')).toBeNull();
    expect(container.querySelector('.mds-money--in')).toBeNull();
  });

  it('§6 (البند 192): hidden amounts — the debt circle rests gray, its shape intact', () => {
    const { container } = render(
      <AmountVisibilityProvider hidden>
        <BalanceRow label="سلمى الحوراني" amount={45} direction="in" caption="مصنعية" />
      </AmountVisibilityProvider>,
    );
    expect(container.querySelector('.mds-balance-row--amounts-hidden')).not.toBeNull();
    // the direction class stays — the filled/hollow shape still reads
    expect(container.querySelector('.mds-balance-row--in')).not.toBeNull();
    const css = readFileSync(join(__dirname, 'BalanceRow.css'), 'utf8');
    const inIdx = css.indexOf('.mds-balance-row--in .mds-balance-row-circle');
    const hiddenIdx = css.indexOf('.mds-balance-row--amounts-hidden .mds-balance-row-circle');
    expect(inIdx).toBeGreaterThan(-1);
    expect(hiddenIdx).toBeGreaterThan(inIdx);
    expect(css).toMatch(/\.mds-balance-row--amounts-hidden \.mds-balance-row-circle\s*\{[^}]*--mds-color-text-secondary/s);
  });
});
