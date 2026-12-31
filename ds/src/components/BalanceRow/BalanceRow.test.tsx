import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { AmountVisibilityProvider } from '../../lib/amount-visibility';
import { ArrowDownLeftIcon, HandArrowDownIcon, HandArrowUpIcon } from '../../icons';
import { ageWords, BalanceRow } from './BalanceRow';

/** A press = pointerdown+up (use-press) and click (onClick buttons). */
const press = (el: Element) => {
  fireEvent.pointerDown(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.pointerUp(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.click(el, { button: 0 });
};

/** The trailing slot under the amount (06-rows §3). */
const tailSlot = (container: HTMLElement) => container.querySelector('.mds-object-row-end .mds-object-row-time');

describe('BalanceRow (MANAGE-SPECS 2.8 + MICRO-R7 06-rows)', () => {
  it('renders the row: the name, the caption, and the AGE under the amount (06-rows §3)', () => {
    const { container } = render(
      <BalanceRow label="سلمى الحوراني" caption="متبقٍ على طلب" amount={15} ageDays={5} />,
    );
    expect(screen.getByText('سلمى الحوراني')).not.toBeNull();
    // the caption is the kind's words alone now — the age moved under the amount
    expect(container.querySelector('.mds-object-row-caption')?.textContent).toBe('متبقٍ على طلب');
    expect(tailSlot(container)?.textContent).toContain('منذ 5 أيام');
    expect(container.querySelector('.mds-money')).not.toBeNull();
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
    expect(container.querySelector('.mds-object-row--mark')).toBeNull();
  });

  it('mark: the party\'s EntityMark rides — the 72 row-with-mark anatomy', () => {
    const { container } = render(
      <BalanceRow label="أبو محمد (بقالة النور)" caption="بيع" amount={45} ageDays={3} mark="سلمى الحوراني" />,
    );
    const initial = container.querySelector('.mds-entity-mark-initial');
    expect(initial?.textContent).toBe('س');
    expect(container.querySelector('.mds-object-row--mark')).not.toBeNull();
  });

  it('the sentence layout ignores mark (row-plain)', () => {
    const { container } = render(<BalanceRow label="أبو محمد" amount={45} ageDays={3} layout="sentence" mark="سلمى الحوراني" />);
    expect(container.querySelector('.mds-entity-mark')).toBeNull();
  });
});

describe('06-rows §3: the grid is gone — the ObjectRow anatomy', () => {
  it('the row wears the shared object-row classes, no grid template anywhere', () => {
    const { container } = render(<BalanceRow label="أ" caption="متبقٍ على طلب" amount={15} direction="in" />);
    expect(container.querySelector('.mds-balance-row.mds-object-row')).not.toBeNull();
    expect(container.querySelector('.mds-object-row-text')).not.toBeNull();
    expect(container.querySelector('.mds-object-row-end')).not.toBeNull();
    const css = readFileSync(join(__dirname, 'BalanceRow.css'), 'utf8');
    expect(css).not.toMatch(/grid-template-columns/);
    expect(css).not.toMatch(/mds-truncate/);
  });

  it('the name is ONE line inside SlideName — no clamp (06-rows §1)', () => {
    const { container } = render(
      <BalanceRow label="خالد الزعبي — مستحق طويل جداً للاختبار" amount={12.5} onPress={() => {}} />,
    );
    const title = container.querySelector('.mds-object-row-title') as HTMLElement;
    expect(title.querySelector('.mds-slide-name-text')?.textContent).toBe('خالد الزعبي — مستحق طويل جداً للاختبار');
    expect(title.classList.contains('mds-clamp-2')).toBe(false);
    expect(title.textContent).not.toContain('…');
  });

  it('الاسم الطويل: the long debt name rides complete — the walk is visual, never a cut (R01)', () => {
    const longName = 'أبو محمد (محل النور للهدايا والتغليف والمناسبات)';
    const { container } = render(<BalanceRow label={longName} caption="متبقٍ على طلب 1198" amount="25.000" direction="in" trailing="منذ 3 أيام" />);
    expect(container.querySelector('.mds-slide-name-text')?.textContent).toBe(longName);
    expect(container.querySelector('[data-ds-check="slide-name"]')).not.toBeNull();
  });

  it('a row with NO second line rides --single (R06)', () => {
    const { container } = render(<BalanceRow label="أم جهاد" amount="30.000" direction="out" />);
    expect(container.querySelector('.mds-object-row--single')).not.toBeNull();
    expect(container.querySelector('.mds-object-row-caption')).toBeNull();
    expect(container.querySelector('.mds-object-row-time')).toBeNull();
  });
});

describe('BalanceRow boxes-grid contracts (البند 153 — 75أ.2/أ.3)', () => {
  it('isolates the date runs inside the caption (check 21 — IsolatedText, the ObjectRow contract)', () => {
    const { container } = render(
      <BalanceRow label="مؤسسة الخطيب" caption="يستحق 30/11 · طلب 1175" amount={45} />,
    );
    const bdis = [...container.querySelectorAll('.mds-object-row-caption bdi')];
    // the DATE run isolates (check 21's own shapes); the bare order number
    // «1175» is not a date/time/phone — it stays plain like ObjectRow's
    // own captions (the check's regexes never flag it).
    expect(bdis.map((b) => b.textContent)).toEqual(['30/11']);
    for (const b of bdis) {
      expect(b.getAttribute('dir')).toBe('ltr');
      expect(b.classList.contains('mds-isolated-value')).toBe(true);
    }
    // the Arabic words stay OUTSIDE the isolation (the Money anatomy)
    expect(container.querySelector('.mds-object-row-caption')?.textContent).toContain('يستحق');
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
    expect(container.querySelector('.mds-object-row-caption bdi')).toBeNull();
    expect(container.querySelector('.mds-object-row-caption')?.textContent).toContain('التزام مورد');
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

describe('BalanceRow القرار 85 §2.3 + MICRO-R7 06-rows §1', () => {
  it('direction in: the FILLED green circle 40 leads and the amount rides role.money-in', () => {
    const { container } = render(<BalanceRow label="فستان سهرة" caption="متبقٍ على طلب" amount="45.000" direction="in" />);
    expect(container.querySelector('.mds-row-circle--in')).not.toBeNull();
    expect(container.querySelector('.mds-row-circle svg')?.getAttribute('width')).toBe('20');
    expect(container.querySelector('.mds-money--in')).not.toBeNull();
    // the circle's paint lives in ObjectRow.css (the shape owner)
    const css = readFileSync(join(__dirname, '../ObjectRow/ObjectRow.css'), 'utf8');
    expect(css).toMatch(/\.mds-row-circle--in\s*\{[^}]*--mds-role-money-in/s);
    expect(css).toMatch(/\.mds-object-row--circle\s*\{[^}]*--mds-layout-row-divider-inset-40/s);
  });

  it('direction out: the FILLED petrol circle with a petrol amount', () => {
    const { container } = render(<BalanceRow label="مورد الأقمشة" caption="يستحق 30/11" amount="1,472.000" direction="out" />);
    expect(container.querySelector('.mds-row-circle--out')).not.toBeNull();
    expect(container.querySelector('.mds-money--out')).not.toBeNull();
  });

  it('the reader hears the debt word the visual omits — «لك 45 ديناراً» (§6)', () => {
    const { container } = render(<BalanceRow label="سلمى" amount={45} direction="in" />);
    expect(container.querySelector('.mds-visually-hidden')?.textContent).toContain('لك 45');
  });

  it('the sentence layout ignores the direction — a sentence keeps the text color (§2.6)', () => {
    const { container } = render(<BalanceRow label="سلمى" amount={45} direction="in" layout="sentence" />);
    expect(container.querySelector('.mds-row-circle')).toBeNull();
    expect(container.querySelector('.mds-money--in')).toBeNull();
  });

  it('§6 (البند 192): hidden amounts — the debt circle rests gray, its shape intact', () => {
    const { container } = render(
      <AmountVisibilityProvider hidden>
        <BalanceRow label="سلمى الحوراني" amount={45} direction="in" caption="مصنعية" />
      </AmountVisibilityProvider>,
    );
    // the circle's SHAPE reads on (the svg arrow) but rests gray
    expect(container.querySelector('.mds-row-circle--muted')).not.toBeNull();
    expect(container.querySelector('.mds-row-circle svg')).not.toBeNull();
  });
});

describe('BalanceRow MICRO-R7 06-rows §3 — the trailing slot', () => {
  it('trailing (string) wins over ageDays — the host\'s overdue words ride under the amount', () => {
    const { container } = render(
      <BalanceRow label="سلمى الحوراني" caption="طلب 1172" amount="45.000" direction="in" ageDays={7} trailing="متأخر 5 أيام" />,
    );
    expect(tailSlot(container)?.textContent).toContain('متأخر 5 أيام');
    expect(container.textContent).not.toContain('منذ 7 أيام');
  });

  it('trailing ({ label, tone }) paints the waiting status word (R01)', () => {
    const { container } = render(
      <BalanceRow label="سلمى الحوراني" caption="طلب 1172" amount="45.000" direction="in" trailing={{ label: 'متأخر 5 أيام', tone: 'waiting' }} />,
    );
    const tail = tailSlot(container);
    expect(tail?.textContent).toContain('متأخر 5 أيام');
    expect(tail?.classList.contains('mds-object-row-time--waiting')).toBe(true);
  });

  it('trailing (node) passes through untouched', () => {
    const { container } = render(
      <BalanceRow label="أ" amount={1} direction="in" trailing={<span data-mine="host">منذ 3 أيام</span>} />,
    );
    expect(container.querySelector('.mds-object-row-end [data-mine="host"]')).not.toBeNull();
  });

  it('a row with no trailing and no ageDays renders no empty span', () => {
    const { container } = render(<BalanceRow label="أم جهاد" caption="دين قديم" amount="30.000" direction="out" />);
    expect(container.querySelector('.mds-object-row-time')).toBeNull();
    expect(container.querySelector('.mds-object-row-end')?.children.length).toBe(1);
  });

  it('المبالغ الكبيرة: a seven-khanat amount renders whole with small fils (R06/R13)', () => {
    const { container } = render(
      <BalanceRow label="مؤسسة الخطيب للشمع والفتائل والعطور" caption="مورّد" amount="1,892,750.250" direction="out" trailing="منذ 12 يوماً" />,
    );
    expect(container.querySelector('.mds-money-visual')?.textContent).toContain('1,892,750');
    expect(container.querySelector('.mds-money--fils-small')).not.toBeNull();
  });

  it('المبلغ الأقل من دينار: 0.450 renders all ONE size — no fils-small (06-rows §3)', () => {
    const { container } = render(<BalanceRow label="أ" caption="صندوق" amount="0.450" direction="out" />);
    expect(container.querySelector('.mds-money-visual')?.textContent).toContain('0.450');
    expect(container.querySelector('.mds-money--fils-small')).toBeNull();
  });

  it('تحت الصفر: a negative amount renders red with «−» (the one sign — §1 rule 5)', () => {
    const { container } = render(<BalanceRow label="درج الكاش" caption="صندوق" amount="-120.500" direction="out" trailing={{ label: 'تحت الصفر', tone: 'problem' }} />);
    expect(container.querySelector('.mds-money--below')).not.toBeNull();
    expect(container.querySelector('.mds-money-visual')?.textContent).toContain('−120.500');
    expect(tailSlot(container)?.classList.contains('mds-object-row-time--problem')).toBe(true);
  });
});

describe('BalanceRow — the hand for money still owed or due (ROUND-FIX D2)', () => {
  it('«لك» carries hand-arrow-down and «عليك» hand-arrow-up — never the movement arrow', () => {
    // D2 amends decision 85: an arrow is money that MOVED (MovementRow); a
    // debt row is money still owed or due, so its circle carries the hand.
    const hand = render(<span data-h><HandArrowDownIcon size={20} /></span>);
    const downHtml = hand.container.querySelector('svg')!.outerHTML;
    hand.rerender(<span data-h><HandArrowUpIcon size={20} /></span>);
    const upHtml = hand.container.querySelector('svg')!.outerHTML;
    hand.rerender(<span data-h><ArrowDownLeftIcon size={20} /></span>);
    const arrowHtml = hand.container.querySelector('svg')!.outerHTML;
    hand.unmount();
    const forYou = render(<BalanceRow label="فستان سهرة" amount="45.000" direction="in" />);
    expect(forYou.container.querySelector('.mds-row-circle svg')!.outerHTML.replace(/ style="[^"]*"/, '')).toBe(downHtml.replace(/ style="[^"]*"/, ''));
    expect(forYou.container.querySelector('.mds-row-circle svg')!.outerHTML).not.toBe(arrowHtml);
    forYou.unmount();
    const against = render(<BalanceRow label="فستان سهرة" amount="20.000" direction="out" />);
    expect(against.container.querySelector('.mds-row-circle svg')!.outerHTML.replace(/ style="[^"]*"/, '')).toBe(upHtml.replace(/ style="[^"]*"/, ''));
  });
});
