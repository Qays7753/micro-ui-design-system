import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AmountVisibilityProvider } from '../../lib/amount-visibility';
import { ar } from '../../i18n/ar';
import { Button } from '../Button/index';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { getMoneyTexts } from '../../i18n/ar';
import { DebtCard } from './DebtCard';

describe('DebtCard (BATCH2-SPECS §2.4)', () => {
  it('renders the remaining amount in the debt form «لك 45 د»', () => {
    const { container } = render(
      <DebtCard label="سلمى الحوراني" value={45} debt="owed-to-you" caption="يستحق 30/11/2026" paid={35} total={80} />,
    );
    const visual = container.querySelector('.mds-money-visual');
    expect(visual?.textContent).toContain('لك');
    expect(visual?.textContent).toContain('45');
  });

  it('you-owe renders «عليك»', () => {
    const { container } = render(
      <DebtCard label="مؤسسة الخطيب للأقمشة" value={1280} debt="you-owe" />,
    );
    expect(container.querySelector('.mds-money-visual')?.textContent).toContain('عليك');
  });

  it('the overdue badge appears only with tone="overdue" (ق3)', () => {
    const open = render(<DebtCard label="أ" value={5} debt="owed-to-you" />);
    expect(open.container.querySelector('.mds-status-badge')).toBeNull();
    open.unmount();
    const overdue = render(<DebtCard label="أ" value={5} debt="owed-to-you" tone="overdue" />);
    expect(overdue.container.querySelector('.mds-status-badge')?.textContent).toContain(ar['debt.overdue'].text);
  });

  it('settled: the done badge shows and the button is gone (ق1-compatible)', () => {
    const { container } = render(
      <DebtCard label="رنا العبادي" value={0} debt="owed-to-you" tone="done"
        action={<Button variant="secondary" size="sm">{ar['button.recordPayment'].text}</Button>} />,
    );
    expect(container.querySelector('.mds-status-badge')?.textContent).toContain(ar['debt.settled'].text);
    expect(container.querySelector('.mds-debt-card-action')).toBeNull();
    expect(container.querySelector('.mds-debt-card-progress')).toBeNull();
  });

  it('at most one button: the action renders once (ق1)', () => {
    const { container } = render(
      <DebtCard label="أ" value={5} debt="owed-to-you" paid={1} total={5}
        action={<Button variant="secondary" size="sm">{ar['button.recordPayment'].text}</Button>} />,
    );
    expect(container.querySelectorAll('button.mds-button').length).toBe(1);
  });

  it('no «قرض» anywhere (ق2)', () => {
    const { container } = render(
      <DebtCard label="أ" value={5} debt="owed-to-you" paid={1} total={5}
        action={<Button variant="secondary" size="sm">{ar['button.recordPayment'].text}</Button>} />,
    );
    expect(container.textContent).not.toContain('قرض');
  });

  it('hidden amounts hide the remaining AND the progress (§2.4 item 6)', () => {
    const { container } = render(
      <AmountVisibilityProvider hidden>
        <DebtCard label="أ" value={5} debt="owed-to-you" paid={1} total={5} />
      </AmountVisibilityProvider>,
    );
    expect(container.querySelector('.mds-money-visual')?.textContent).toContain('••••');
    expect(container.querySelector('.mds-debt-card-progress')).toBeNull();
  });

  it('the aria label carries the debt words and progress', () => {
    render(
      <DebtCard label="سلمى الحوراني" value={45} debt="owed-to-you" caption="يستحق 30/11/2026" paid={35} total={80} />,
    );
    const label = screen.getByRole('button').getAttribute('aria-label') ?? '';
    expect(label).toContain('لك');
    expect(label).toContain('دُفع');
  });
});

describe('DebtCard mark† (A7 — C5)', () => {
  it('default: the party\'s EntityMark rides (today\'s exact anatomy)', () => {
    const { container } = render(
      <DebtCard label="سلمى الحوراني" value={45} debt="owed-to-you" caption="يستحق 30/11/2026" />,
    );
    expect(container.querySelector('.mds-entity-mark')).not.toBeNull();
  });

  it('mark=false: the mark hides — the name starts the head', () => {
    const { container } = render(
      <DebtCard label="سلمى الحوراني" value={45} debt="owed-to-you" caption="يستحق 30/11/2026" mark={false} />,
    );
    expect(container.querySelector('.mds-entity-mark')).toBeNull();
    expect(screen.getByText('سلمى الحوراني')).not.toBeNull();
  });
});


describe('DebtCard القرار 85 (§2.3/§3)', () => {
  it('owed-to-you: the FILLED green circle beside «لك …» and a green amount', () => {
    const { container } = render(<DebtCard label="سلمى الحوراني" value={45} debt="owed-to-you" caption="يستحق 30/11/2026" />);
    expect(container.querySelector('.mds-debt-card-circle--in')).not.toBeNull();
    expect(container.querySelector('.mds-money--in')).not.toBeNull();
    expect(container.querySelector('.mds-money-debt')?.textContent).toBe(getMoneyTexts().forYou);
    const css = readFileSync(join(__dirname, 'DebtCard.css'), 'utf8');
    expect(css).toMatch(/--in\s*\{[^}]*--mds-role-money-in/s);
  });

  it('you-owe: the HOLLOW petrol circle beside «عليك …» and a petrol amount', () => {
    const { container } = render(<DebtCard label="مورد الأقمشة" value={60} debt="you-owe" />);
    expect(container.querySelector('.mds-debt-card-circle--out')).not.toBeNull();
    expect(container.querySelector('.mds-money--out')).not.toBeNull();
  });
});


describe('DebtCard §8-2 (القرار 85)', () => {
  it('the long name breaks to TWO lines through the shared mds-clamp-2', () => {
    const { container } = render(
      <DebtCard label="مؤسسة الخطيب للأقمشة والخيوط — عمان" value="1,472.000" debt="you-owe" caption="يستحق 25/11/2026" />,
    );
    const name = container.querySelector('.mds-debt-card-id .mds-clamp-2');
    expect(name).not.toBeNull();
    expect(name?.textContent).toContain('مؤسسة الخطيب');
    const baseCss = readFileSync(join(__dirname, '../../base.css'), 'utf8');
    expect(baseCss).toMatch(/\.mds-clamp-2\s*\{[^}]*line-clamp:\s*2/s);
  });

  it('§6 (البند 192): hidden amounts — the debt circle beside the amount rests gray, its shape intact', () => {
    const { container } = render(
      <AmountVisibilityProvider hidden>
        <DebtCard label="أ" value={5} debt="owed-to-you" paid={1} total={5} />
      </AmountVisibilityProvider>,
    );
    expect(container.querySelector('.mds-debt-card--amounts-hidden')).not.toBeNull();
    // the circle's own modifier stays — the filled shape still reads
    expect(container.querySelector('.mds-debt-card-circle--in')).not.toBeNull();
    const css = readFileSync(join(__dirname, 'DebtCard.css'), 'utf8');
    const inIdx = css.indexOf('.mds-debt-card-circle--in');
    const hiddenIdx = css.indexOf('.mds-debt-card--amounts-hidden .mds-debt-card-circle');
    expect(inIdx).toBeGreaterThan(-1);
    expect(hiddenIdx).toBeGreaterThan(inIdx);
    expect(css).toMatch(/\.mds-debt-card--amounts-hidden \.mds-debt-card-circle\s*\{[^}]*--mds-color-text-secondary/s);
  });
});
