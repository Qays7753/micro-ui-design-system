import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ar } from '../../i18n/ar';
import { AskAboutThis } from './AskAboutThis';

/** A press = pointerdown+up (use-press) and click (onClick buttons). */
const press = (el: Element) => {
  fireEvent.pointerDown(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.pointerUp(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.click(el, { button: 0 });
};

describe('AskAboutThis (BATCH2-SPECS §7.10)', () => {
  it('names itself «اسأل مايكرو عن <label>» (§7.10 item 7, Decision 22)', () => {
    render(<AskAboutThis label="مبيعات الأسبوع" />);
    expect(
      screen.getByRole('button', { name: ar['sr.askAbout'].text.replace('{label}', 'مبيعات الأسبوع') }),
    ).not.toBeNull();
  });

  it('ق1: the press opens only — no auto-send on mount', () => {
    const onPress = vi.fn();
    render(<AskAboutThis label="مبيعات الأسبوع" value="ما الذي غيّر مبيعات هذا الأسبوع؟" onPress={onPress} />);
    expect(onPress).not.toHaveBeenCalled();
    press(screen.getByRole('button'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('the symbol rides the 48 icon button (the touch target)', () => {
    const { container } = render(<AskAboutThis label="مبيعات الأسبوع" />);
    expect(container.querySelector('.mds-icon-button')).not.toBeNull();
    expect(container.querySelector('svg')).not.toBeNull();
  });
});
