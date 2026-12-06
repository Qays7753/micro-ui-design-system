import { render, fireEvent } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { NextActionCard, SuggestionWell } from './NextActionCard';

/** DELIVERY 3.1 §2.1.3 (أ10) + §2.2.6. */
describe('NextActionCard', () => {
  it('the anatomy: badge, sentence, explanation, one primary, deadline', () => {
    const { container } = render(
      <NextActionCard
        status={{ label: 'مؤكد', tone: 'waiting' }}
        sentence="ركّب الحجز للتوصيل غداً"
        explanation="يبدأ الرد خلال ساعتين"
        primary={{ label: 'أكّد الجلب', onPress: () => {} }}
        deadline="ينتهي الرد بعد ساعتين"
      />
    );
    expect(container.textContent).toContain('مؤكد');
    expect(container.textContent).toContain('ركّب الحجز');
    expect(container.textContent).toContain('يبدأ الرد');
    expect(container.textContent).toContain('أكّد الجلب');
    expect(container.textContent).toContain('ينتهي الرد');
  });

  it('ق1: ONE primary button at most; ق3: no buttons — the sentence still exists', () => {
    const one = render(
      <NextActionCard status={{ label: 'مؤكد', tone: 'waiting' }} sentence="أ"
        primary={{ label: 'أ', onPress: () => {} }} secondary={{ label: 'ب', onPress: () => {} }} />
    ).container;
    expect(one.querySelectorAll('.mds-next-action-buttons button').length).toBe(2);
    const none = render(<NextActionCard status={{ label: 'بانتظار', tone: 'waiting' }} sentence="لا مطلوب منك الآن" />).container;
    expect(none.querySelector('button')).toBeNull();
    expect(none.textContent).toContain('لا مطلوب منك الآن');
  });

  it('ق2: no colored border-inline-start, no tone background on the card', () => {
    const { container } = render(
      <NextActionCard status={{ label: 'أ', tone: 'problem' }} sentence="ب" primary={{ label: 'س', onPress: () => {} }} />
    );
    expect(container.querySelector('.mds-next-action-card')!.className).not.toContain('--problem');
  });

  it('ق4: the sentence is title-section', () => {
    const { container } = render(<NextActionCard status={{ label: 'أ', tone: 'done' }} sentence="ب" />);
    expect(container.querySelector('.mds-next-action-sentence')!.className).toContain('mds-type-title-section');
  });

  it('the primary fires; the saving state rides saveState', () => {
    const fires: string[] = [];
    const { container } = render(
      <NextActionCard status={{ label: 'أ', tone: 'done' }} sentence="ب"
        primary={{ label: 'أكّد', onPress: () => fires.push('p') }} />
    );
    const btn = container.querySelector('.mds-next-action-buttons button')!;
    fireEvent.pointerDown(btn);
    fireEvent.pointerUp(btn);
    expect(fires).toEqual(['p']);
    // and the saving state rides saveState on the primary:
    const saving = render(
      <NextActionCard status={{ label: 'أ', tone: 'done' }} sentence="ب"
        primary={{ label: 'أكّد', onPress: () => {} }} saving />
    ).container;
    expect(saving.querySelector('.mds-next-action-button')!.className).toContain('--saving');
  });

  it('skeleton: the busy region with the skeleton boxes, no buttons', () => {
    const { container } = render(<NextActionCard status={{ label: 'أ', tone: 'done' }} sentence="ب" loading />);
    expect(container.querySelector('[aria-busy="true"]')).not.toBeNull();
    expect(container.querySelectorAll('.mds-next-action-skeleton-line').length).toBe(2);
    expect(container.querySelector('button')).toBeNull();
  });

  it('§2.2.6: the suggestion Well — sentence, the two rows, the approve button', () => {
    const { container } = render(
      <SuggestionWell
        section={{
          sentence: 'اقترح السائق تغيير الموعد.',
          rows: [
            { label: 'الحالي', value: '4 د' },
            { label: 'المقترح', value: '5 د' },
          ],
          approve: { label: 'وافق', variant: 'secondary', onPress: () => {} },
        }}
      />
    );
    expect(container.querySelector('.mds-well')).not.toBeNull();
    expect(container.textContent).toContain('اقترح السائق تغيير الموعد.');
    expect(container.textContent).toContain('الحالي');
    expect(container.textContent).toContain('المقترح');
    expect(container.textContent).toContain('وافق');
  });

  it('§2.2.6 (the suggesting side): the own sentence instead of the approve', () => {
    const { container } = render(
      <SuggestionWell section={{ sentence: 'اقترحت 5 د بدل 4 د.', ownSentence: 'بانتظار رد المالك' }} />
    );
    expect(container.textContent).toContain('اقترحت 5 د بدل 4 د.');
    expect(container.querySelector('button')).toBeNull();
  });

  it('the card is a named region («الخطوة التالية»)', () => {
    const { container } = render(<NextActionCard status={{ label: 'أ', tone: 'done' }} sentence="ب" />);
    expect(container.querySelector('[role="region"]')!.getAttribute('aria-label')).toBe('الخطوة التالية');
  });
});
