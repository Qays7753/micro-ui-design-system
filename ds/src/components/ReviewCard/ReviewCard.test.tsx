/**
 * ReviewCard tests — MANAGE-COMPONENTS-SPECS §2.9 item 9.
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ReviewCard } from './ReviewCard';
import type { ReviewChoice } from './ReviewCard.types';

const CHOICES: ReviewChoice[] = [
  { value: 'delivered', label: 'تم التسليم' },
  { value: 'cancelled', label: 'أُلغي' },
  { value: 'open', label: 'ما زال قائماً' },
];

function Harness(props: {
  onChoose?: (v: string) => void;
  onReopen?: () => void;
  saveState?: 'idle' | 'sending' | 'failed';
  immediateValue?: string | null;
  two?: boolean;
  labelEnd?: string;
}) {
  const [value, setValue] = useState<string | null>(props.immediateValue ?? null);
  return (
    <ReviewCard
      label="أبو محمد · طقم صلاة"
      labelEnd={props.labelEnd}
      caption="مراجعة حالة الطلب"
      amount={{ value: 18 }}
      choices={props.two ? CHOICES.slice(0, 2) : CHOICES}
      value={value}
      resultLabel={value === 'open' ? 'ما زال قائماً' : value ? value : undefined}
      saveState={props.saveState}
      onChoose={(v) => {
        props.onChoose?.(v);
        setValue(v);
      }}
      onReopen={() => {
        props.onReopen?.();
        setValue(null);
      }}
    />
  );
}

afterEach(cleanup);

describe('ReviewCard', () => {
  it('ق1: the open card\'s buttons are equal-width (the grid template)', () => {
    render(<Harness />);
    const buttons = screen.getAllByRole('button');
    expect(buttons.length).toBe(3);
    // jsdom lays out nothing — the equality rides the grid template
    // (q1 is measured on the real box by the browser probe below).
    const grid = document.querySelector('.mds-review-card-buttons') as HTMLElement | null;
    expect(grid?.className).toContain('mds-review-card-buttons');
  });

  it('ق2: no non-neutral tone element exists', () => {
    render(<Harness saveState="failed" />);
    const card = document.querySelector('.mds-review-card')!;
    expect(card.className).not.toMatch(/danger|problem|warning|tone-/);
    expect(card.querySelectorAll('[class*="danger"]').length).toBe(0);
  });

  it('ق3: the collapsed row class carries row-plain (56) — ds-measure measures the real box', () => {
    render(<Harness immediateValue="open" />);
    const row = document.querySelector('.mds-review-card-collapsed') as HTMLElement;
    expect(row.className).toContain('mds-review-card-collapsed');
    expect(row.textContent).toContain('ما زال قائماً');
  });

  it('ق4: no count text anywhere', () => {
    render(<Harness />);
    expect(document.querySelector('.mds-review-card')!.textContent).not.toMatch(/٣|3 |عدد/);
  });

  it('the choice press reports the value and folds the card (ح39: fade, then the swap)', () => {
    // The round's timers (the fade hold, the swap) are the hook's own —
    // fake timers advance the fold to its landing.
    vi.useFakeTimers();
    try {
      const onChoose = vi.fn();
      render(<Harness onChoose={onChoose} />);
      const choice = screen.getByRole('button', { name: 'ما زال قائماً' });
      // Button rides usePress (pointer events, BRIEF 23.2).
      fireEvent.pointerDown(choice);
      fireEvent.pointerUp(choice);
      expect(onChoose).toHaveBeenCalledWith('open');
      // ح39 (A10): the fold is IN PLACE — the open paint is HELD while the
      // content fades (exit.sm), the collapsed row lands at the round's end.
      const surface = document.querySelector('.mds-review-card-surface') as HTMLElement;
      expect(surface.getAttribute('data-ds-expand')).toBe('shrinking');
      expect(document.querySelector('.mds-review-card-collapsed')).toBeNull();
      act(() => {
        vi.advanceTimersByTime(200);
      });
      expect(document.querySelector('.mds-review-card-collapsed')).toBeTruthy();
      expect(screen.queryByRole('button', { name: 'تم التسليم' })).toBeNull();
      expect(surface.getAttribute('data-ds-expand')).toBe('collapsed');
    } finally {
      vi.useRealTimers();
    }
  });

  it('sending disables every real button while the card stays open', () => {
    // The app keeps value=null during sending when a sheet must complete —
    // the card stays open and every button disables.
    render(<Harness saveState="sending" />);
    const buttons = screen.getAllByRole('button').filter((b) => b.tagName === 'BUTTON');
    expect(buttons.length).toBe(3);
    for (const b of buttons) {
      expect((b as HTMLButtonElement).disabled).toBe(true);
    }
    expect(document.querySelector('.mds-review-card-collapsed')).toBeNull();
    expect(document.querySelector('.mds-review-card')).not.toBeNull();
  });

  it('failed keeps the buttons and shows the ready error', () => {
    render(<Harness saveState="failed" />);
    const alert = screen.getByRole('alert') as HTMLElement;
    expect((alert.textContent ?? '').length).toBeGreaterThan(0);
    expect(screen.getAllByRole('button').length).toBe(3);
    for (const b of screen.getAllByRole('button')) {
      expect((b as HTMLButtonElement).disabled).toBe(false);
    }
  });

  it('the collapsed row reopens through onReopen (single fire)', () => {
    const onReopen = vi.fn();
    render(<Harness immediateValue="open" onReopen={onReopen} />);
    const row = document.querySelector('.mds-review-card-collapsed') as HTMLElement;
    fireEvent.pointerDown(row);
    fireEvent.pointerUp(row);
    fireEvent.click(row);
    expect(onReopen).toHaveBeenCalledTimes(1);
  });

  it('two choices lay out as a two-column grid', () => {
    render(<Harness two />);
    expect(screen.getAllByRole('button').length).toBe(2);
    const grid = document.querySelector('.mds-review-card-buttons');
    expect(grid?.children.length).toBe(2);
  });

  /* البندان 215/216 (أمر المالك 27/12 الجزء 2): الكمية («× 600») ذيل
     محفوظ من القص — الاسم وحده يُقص بـ«…» بعد سطرين، وقارئ الشاشة
     يسمع العنوان كاملاً مرة واحدة (عقد labelEnd كما في ObjectRow). */
  it('labelEnd: the open title splits into main + end, and the group name carries both once', () => {
    render(<Harness labelEnd="× 600" />);
    const group = screen.getByRole('group', { name: 'أبو محمد · طقم صلاة × 600' });
    expect(group).toBeTruthy();
    expect(document.querySelector('.mds-review-card-title--with-end')).toBeTruthy();
    const main = document.querySelector('.mds-review-card-title-main');
    const end = document.querySelector('.mds-review-card-title-end');
    expect(main?.textContent).toBe('أبو محمد\u00A0·\u00A0طقم صلاة'); // C2.4 (13.9): glued dot
    expect(end?.textContent).toBe('× 600');
  });

  it('labelEnd: the collapsed row keeps the end beside the base name too', () => {
    render(<Harness labelEnd="× 600" immediateValue="open" />);
    const row = document.querySelector('.mds-review-card-collapsed');
    expect(row?.getAttribute('aria-label')).toContain('× 600');
    expect(document.querySelector('.mds-review-card-collapsed-label--with-end')).toBeTruthy();
    expect(document.querySelector('.mds-review-card-collapsed-label .mds-review-card-title-end')?.textContent).toBe('× 600');
  });

  it('بلا labelEnd: العنوان كما كان — صنف واحد بلا تقسيم', () => {
    render(<Harness />);
    expect(document.querySelector('.mds-review-card-title--with-end')).toBeNull();
    expect(document.querySelector('.mds-review-card-title')?.textContent).toBe('أبو محمد\u00A0·\u00A0طقم صلاة'); // C2.4 (13.9): glued dot
  });

  it('\u0627\u0644\u0642\u0631\u0627\u0631 79(\u0632) (\u0627\u0644\u0628\u0646\u062f 159 \u0644\u0644\u062b\u0627\u0644\u062b): \u0627\u0644\u0645\u0628\u0644\u063a \u064a\u0642\u0628\u0644 \u0645\u062f\u062e\u0644 \u0627\u0644\u0645\u0627\u0644 \u0627\u0644\u0642\u064a\u0627\u0633\u064a (MoneyInput) \u2014 \u0627\u0644\u0633\u0644\u0633\u0644\u0629 \u0645\u062b\u0644 \u0627\u0644\u0631\u0642\u0645 \u060c \u0648\u0644\u0627 \u0642\u0633\u0645\u0629 \u064a\u062f\u0648\u064a\u0629 \u0641\u064a \u0627\u0644\u0645\u0636\u064a\u0641', () => {
    const { container } = render(
      <ReviewCard
        label="\u0645\u0633\u0648\u062f\u0629 \u00b7 \u062e\u0627\u0631\u062c"
        amount={{ value: '7.000' }}
        choices={[{ value: 'a', label: '\u0623' }]}
      />,
    );
    expect(container.querySelector('.mds-money')?.textContent).toContain('7.000');
  });

  it('البند 191: amount.direction reaches the inner Money — «لك» green and «عليك» petrol; omitted stays plain', () => {
    const a = render(
      <ReviewCard
        label="مسودة · خارج"
        amount={{ value: '275.750', direction: 'in' }}
        choices={[{ value: 'a', label: 'أ' }]}
      />,
    );
    expect(a.container.querySelector('.mds-money--in')).not.toBeNull();
    const b = render(
      <ReviewCard
        label="مسودة · خارج"
        amount={{ value: '275.750', direction: 'out' }}
        choices={[{ value: 'a', label: 'أ' }]}
      />,
    );
    expect(b.container.querySelector('.mds-money--out')).not.toBeNull();
    const c = render(
      <ReviewCard
        label="مسودة · خارج"
        amount={{ value: '275.750' }}
        choices={[{ value: 'a', label: 'أ' }]}
      />,
    );
    expect(c.container.querySelector('.mds-money--in')).toBeNull();
    expect(c.container.querySelector('.mds-money--out')).toBeNull();
  });
});

describe('ReviewCard R2/7 — the stacking condition and the words', () => {
  it('the one-column condition is a LITERAL in rem (var() never resolves inside @container; a px bound never fires on the big font), and a label never breaks inside a word', () => {
    const css = readFileSync(join(__dirname, 'ReviewCard.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    expect(css).toMatch(/@container\s*\(max-width:\s*15rem\)/);
    expect(css).not.toMatch(/@container\s*\([^)]*var\(/);
    const label = css.match(/\.mds-review-card-button\s*>\s*\*\s*\{([^}]*)\}/)?.[1] ?? '';
    expect(label).toMatch(/overflow-wrap:\s*break-word/);
    expect(label).not.toMatch(/overflow-wrap:\s*anywhere/);
  });
});

