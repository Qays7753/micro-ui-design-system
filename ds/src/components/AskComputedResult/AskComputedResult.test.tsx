import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ar } from '../../i18n/ar';
import { MovementRow } from '../MovementRow/index';
import { AskComputedResult } from './AskComputedResult';

const SOURCE = {
  caption: 'مجموع حركات «داخل» من 23/11 إلى 29/11',
  rows: [
    <MovementRow key="1" label="طحين أبيض 50 كغ" caption="مبيعات" direction="in" value="320" />,
    <MovementRow key="2" label="قماش ساتان" caption="مبيعات" direction="in" value="960" />,
  ],
};

/** A press = pointerdown+up (use-press) and click (onClick buttons). */
const press = (el: Element) => {
  fireEvent.pointerDown(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.pointerUp(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.click(el, { button: 0 });
};

describe('AskComputedResult (BATCH2-SPECS §7.5)', () => {
  it('ق1: no source → nothing renders at all', () => {
    const { container } = render(
      <AskComputedResult label="مبيعات الأسبوع" value="1,280" items={undefined as never} />,
    );
    expect(container.querySelector('.mds-ask-computed')).toBeNull();
  });

  it('the metric + the source link ride inside the bordered surface', () => {
    render(<AskComputedResult label="مبيعات الأسبوع" value="1,280" items={SOURCE} trailing="د" />);
    expect(screen.getByText('مبيعات الأسبوع')).not.toBeNull();
    expect(screen.getByRole('button', { name: ar['sr.howCalculated'].text.replace('{label}', 'مبيعات الأسبوع') })).not.toBeNull();
  });

  it('the link opens the source sheet: the way line + the rows', () => {
    const { container } = render(
      <AskComputedResult label="مبيعات الأسبوع" value="1,280" items={SOURCE} />,
    );
    press(screen.getByRole('button', { name: ar['sr.howCalculated'].text.replace('{label}', 'مبيعات الأسبوع') }));
    expect(screen.getByText(ar['ask.numberSource'].text)).not.toBeNull();
    expect(screen.getByText(SOURCE.caption)).not.toBeNull();
    expect(container.querySelectorAll('.mds-movement-row').length).toBe(2);
  });

  it('the value renders through the Metric anatomy (number-lg)', () => {
    const { container } = render(<AskComputedResult label="مبيعات الأسبوع" value="1,280" items={SOURCE} />);
    expect(container.querySelector('.mds-metric')).not.toBeNull();
    expect(screen.getByText('1,280')).not.toBeNull();
  });
});
