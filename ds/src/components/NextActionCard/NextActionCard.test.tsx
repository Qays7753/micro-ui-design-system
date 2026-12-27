import { render, fireEvent } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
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

/** B3 — ت8 (القرار 23): the card's label line in brand-signal-text. */
describe('NextActionCard label line (ت8, B3)', () => {
  it('label renders caption-strong in brand-signal-text ABOVE the badge', () => {
    const { container } = render(
      <NextActionCard
        status={{ label: 'بانتظار السائق', tone: 'waiting' }}
        label="بانتظار قرارك"
        sentence="اقترح السائق تغيير الموعد."
      />,
    );
    const labelLine = container.querySelector('.mds-next-action-label') as HTMLElement;
    expect(labelLine).not.toBeNull();
    expect(labelLine.textContent).toBe('بانتظار قرارك');
    expect(labelLine.className).toContain('mds-type-caption-strong');
    // above the badge: the label precedes it in the DOM
    const badge = container.querySelector('.mds-status-badge')!;
    expect(badge.compareDocumentPosition(labelLine) & Node.DOCUMENT_POSITION_PRECEDING).toBeTruthy();
    // CSS contract: brand-signal-text (ت8's own rule)
    const css = readFileSync(join(__dirname, 'NextActionCard.css'), 'utf8');
    expect(css).toMatch(/\.mds-next-action-label\s*\{[^}]*--mds-color-brand-signal-text/);
  });

  it('no label — no line: the card keeps its old head', () => {
    const { container } = render(
      <NextActionCard status={{ label: 'أ', tone: 'done' }} sentence="ب" />,
    );
    expect(container.querySelector('.mds-next-action-label')).toBeNull();
    // the badge is the card's first child (the old anatomy stands)
    const card = container.querySelector('.mds-next-action-card')!;
    expect(card.firstElementChild!.className).toContain('mds-status-badge');
  });

  it('R3 (DIAGNOSIS #106): the sentence isolates its date/time digits LTR («الجلب 27/11/2026 الساعة 7:30 ص»)', () => {
    const { container } = render(
      <NextActionCard
        status={{ label: 'مؤكد', tone: 'waiting' }}
        sentence="الجلب 27/11/2026 الساعة 7:30 ص"
      />,
    );
    const h3 = container.querySelector('.mds-next-action-sentence');
    const bdis = h3?.querySelectorAll('bdi.mds-isolated-value');
    expect(bdis?.length).toBe(2);
    expect(bdis?.[0].getAttribute('dir')).toBe('ltr');
    expect(bdis?.[0].textContent).toBe('27/11/2026');
    expect(bdis?.[1].textContent).toBe('7:30');
    expect(h3?.textContent).toContain('الجلب ');
    expect(h3?.textContent).toContain('الساعة ');
  });
});
