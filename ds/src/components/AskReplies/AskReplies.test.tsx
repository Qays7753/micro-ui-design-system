import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ar } from '../../i18n/ar';
import { AskReplies } from './AskReplies';

afterEach(() => {
  cleanup();
});

/** A press = pointerdown+up (use-press) and click (onClick buttons). */
const press = (el: Element) => {
  fireEvent.pointerDown(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.pointerUp(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.click(el, { button: 0 });
};

describe('AskReplies (MICRO-ASK-CHAT-1.0 §4.1, القرار 84)', () => {
  it('§4.1 SHORT: every option plain and ≤16 chars → the adjacent-button row that wraps', () => {
    const { container } = render(
      <AskReplies options={['درج الكاش', 'الحساب', 'المخزنة']} onPress={() => {}} />,
    );
    const root = container.querySelector('.mds-ask-replies') as HTMLElement;
    expect(root.className).toContain('mds-ask-replies--short');
    const css = readFileSync(join(__dirname, 'AskReplies.css'), 'utf8');
    expect(css).toMatch(/\.mds-ask-replies--short\s*\{[^}]*flex-wrap:\s*wrap/s);
    expect(screen.getByRole('group', { name: ar['askReplies.group'].text })).not.toBeNull();
  });

  it('البند 300(3): تسمية الخيار تاريخ («31/12») تُعزل كقيمة في bdi(dir=ltr)؛ والكلمة العربية تبقى نصاً', () => {
    const { container } = render(<AskReplies options={['31/12', 'الحساب']} onPress={() => {}} />);
    const labels = [...container.querySelectorAll('.mds-ask-reply-label')];
    const dateLabel = labels.find((l) => l.textContent === '31/12') as HTMLElement;
    expect(dateLabel.querySelector('bdi[dir="ltr"]')?.textContent).toBe('31/12');
    const wordLabel = labels.find((l) => l.textContent === 'الحساب') as HTMLElement;
    expect(wordLabel.querySelector('bdi')).toBeNull();
  });

  it('§4.1 LONG: one longer option — or ANY caption — takes the whole group to the list shape', () => {
    const { container, rerender } = render(
      <AskReplies
        options={[
          { label: 'فستان سهرة', caption: 'طلب 1175 · بقي 40.000 د' },
          { label: 'تفصيل بنطال', caption: 'طلب 1168 · بقي 5.000 د' },
        ]}
        onPress={() => {}}
      />,
    );
    let root = container.querySelector('.mds-ask-replies') as HTMLElement;
    expect(root.className).toContain('mds-ask-replies--long');
    expect(screen.getByText('طلب 1175 · بقي 40.000 د')).not.toBeNull();

    rerender(
      <AskReplies options={['درج الكاش', 'دفعة عامة بلا طلب تُقضي من كل ما عليك']} onPress={() => {}} />,
    );
    root = container.querySelector('.mds-ask-replies') as HTMLElement;
    expect(root.className).toContain('mds-ask-replies--long');
  });

  it('§4.1: two to five options — fewer renders nothing, more folds to five', () => {
    const { container } = render(<AskReplies options={['واحد']} onPress={() => {}} />);
    expect(container.querySelector('.mds-ask-replies')).toBeNull();
    const more = render(
      <AskReplies options={['أ', 'ب', 'ج', 'د', 'هـ', 'و']} onPress={() => {}} />,
    );
    expect(more.container.querySelectorAll('.mds-ask-reply')).toHaveLength(5);
  });

  it('§4.1 states: the press reports ONCE and paints the picked row; the rest exit — no dead buttons', () => {
    const onPress = vi.fn();
    const { container } = render(
      <AskReplies options={['درج الكاش', 'الحساب']} onPress={onPress} />,
    );
    const first = screen.getByRole('button', { name: 'درج الكاش' });
    press(first);
    expect(onPress).toHaveBeenCalledWith('درج الكاش');
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(container.querySelector('.mds-ask-reply--picked')).not.toBeNull();
    expect(container.querySelectorAll('.mds-ask-reply--gone')).toHaveLength(1);
    // a second press never fires (the group is spent)
    press(first);
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('§4.1: no option carries a special color before the choice — the likelier one simply comes first', () => {
    const { container } = render(
      <AskReplies options={['غداً', 'الخميس 31/12', 'تاريخ آخر']} onPress={() => {}} />,
    );
    const rows = container.querySelectorAll('.mds-ask-reply');
    rows.forEach((row) => {
      expect(row.className).not.toContain('picked');
      expect(row.className).not.toContain('gone');
    });
    // the CSS keeps the selected paint for the pressed moment alone
    const css = readFileSync(join(__dirname, 'AskReplies.css'), 'utf8');
    expect(css).toContain('.mds-ask-reply--picked');
    expect(css).toContain('var(--mds-color-brand-selected-bg)');
    expect(css).toContain('var(--mds-color-brand-anchor)');
  });

  it('§4.1 المقاس: the short button is 48 EXACT (the vertical padding from the tokens — the model .rp button: min-height 48), and the long row is 56 with the 12 padding', () => {
    render(<AskReplies options={['درج الكاش', 'الحساب']} onPress={() => {}} />);
    const css = readFileSync(join(__dirname, 'AskReplies.css'), 'utf8');
    // the short shape: (48 − the two hairlines − the body-strong line)/2
    // of block padding keeps the 48 floor exact — never the 16 that
    // measured 58 against the model.
    expect(css).toMatch(
      /\.mds-ask-reply\s*\{[^}]*padding-inline:\s*var\(--mds-space-16\)[^}]*padding-block:\s*calc\(\s*\(var\(--mds-size-touch-min\) - 2 \* var\(--mds-border-field\) - var\(--mds-type-body-strong-line\)\) \/ 2/s,
    );
    expect(css).toMatch(
      /\.mds-ask-replies--long \.mds-ask-reply\s*\{[^}]*padding-block:\s*var\(--mds-space-12\)/s,
    );
  });
});
