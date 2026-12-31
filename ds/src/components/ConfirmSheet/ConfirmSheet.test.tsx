import { render, fireEvent, cleanup } from '@testing-library/react';
import { describe, expect, it, vi, afterEach } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ar } from '../../i18n/ar';
import { ConfirmSheet } from './ConfirmSheet';
import { ConfirmSheetStates } from './ConfirmSheet.states';

const TITLE = ar['confirm.sampleTitle'].text;
const SENTENCE = ar['confirm.sampleSentence'].text;
const ACTION = ar['button.deleteMovement'].text;
const BACK = ar['button.back'].text;

afterEach(cleanup);

/** MICRO-R7 12 §2: the confirm rides the Sheet's choice anatomy — the
 *  question is the SHEET'S header title, the sentence is
 *  `.mds-sheet-message`, and the two buttons stack in
 *  `.mds-sheet-buttons` (الآمن أولاً). */
describe('ConfirmSheet (BRIEF 9.3, 23.24, 1284, MICRO-R7 12 §2)', () => {
  it('renders the choice sheet: the header question, the message sentence and exactly two buttons (safe first)', () => {
    const { container } = render(
      <ConfirmSheet label={TITLE} caption={SENTENCE} value={ACTION} onPress={() => {}} onDismiss={() => {}} />,
    );
    // MICRO-R7: variant="choice" from inside — white panel, rows directly
    expect(container.querySelector('.mds-sheet--choice')).not.toBeNull();
    // the question IS the sheet's header title (painted once)
    expect(container.querySelector('.mds-sheet-title')?.textContent).toBe(TITLE);
    // the result sentence rides .mds-sheet-message
    expect(container.querySelector('.mds-sheet-message')?.textContent).toBe(SENTENCE);
    // the two stacked buttons in .mds-sheet-buttons: safe (back) first
    const buttons = container.querySelectorAll('.mds-sheet-buttons .mds-button');
    expect(buttons.length).toBe(2);
    expect(buttons[0].textContent).toBe(BACK);
    expect(buttons[1].textContent).toBe(ACTION);
    expect(ConfirmSheetStates).toContain('default');
  });

  it('carries role=alertdialog (1284)', () => {
    const { container } = render(
      <ConfirmSheet label={TITLE} caption={SENTENCE} value={ACTION} onPress={() => {}} onDismiss={() => {}} />,
    );
    expect(container.querySelector('[role="alertdialog"]')).not.toBeNull();
  });

  it('focuses the safe button on mount, never the consequential one (1284)', () => {
    const { container } = render(
      <ConfirmSheet label={TITLE} caption={SENTENCE} value={ACTION} onPress={() => {}} onDismiss={() => {}} />,
    );
    const back = container.querySelector('.mds-confirm-sheet-back') as HTMLButtonElement;
    expect(document.activeElement).toBe(back);
    expect(ConfirmSheetStates).toContain('focused');
  });

  it('fires onPress for the consequential button and onDismiss for the safe one', () => {
    const onPress = vi.fn();
    const onDismiss = vi.fn();
    const { container } = render(
      <ConfirmSheet label={TITLE} caption={SENTENCE} value={ACTION} onPress={onPress} onDismiss={onDismiss} />,
    );
    const confirm = container.querySelector('.mds-confirm-sheet-confirm') as HTMLElement;
    fireEvent.pointerDown(confirm);
    fireEvent.pointerUp(confirm);
    expect(onPress).toHaveBeenCalledTimes(1);
    const back = container.querySelector('.mds-confirm-sheet-back') as HTMLElement;
    fireEvent.pointerDown(back);
    fireEvent.pointerUp(back);
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it('fills the destructive button red inside the sheet only (9.3)', () => {
    // DIAGNOSIS 269: the filled look is Button's own `tone="filled"` — the
    // sheet's confirm carries the tone class, and Button.css holds the rules.
    const { container } = render(
      <ConfirmSheet label="احذف الحساب؟" caption="لا يمكن التراجع." value="احذف" destructive onPress={() => {}} onDismiss={() => {}} />,
    );
    const confirm = container.querySelector('.mds-confirm-sheet-confirm') as HTMLElement;
    expect(confirm.classList.contains('mds-button--danger')).toBe(true);
    expect(confirm.classList.contains('mds-button--tone-filled')).toBe(true);
    const css = readFileSync(join(__dirname, '..', 'Button', 'Button.css'), 'utf8');
    expect(css).toContain('.mds-button--danger.mds-button--tone-filled');
    expect(css).not.toContain('brand-signal-text');
  });

  it('DIAGNOSIS-PHONE #50: destructive={false} — the action is primary, the safe button keeps the focus', () => {
    // Decision 34 (P11: the confirmation that binds another party): the
    // «وافق» sheet names the thing and its amount, the action button is
    // primary (never a status color).
    const onPress = vi.fn();
    const { container } = render(
      <ConfirmSheet
        label="وافق على السعر الجديد"
        caption="سيصبح سعر التوصيلة 5 د بدل 4 د."
        value="وافق بـ 5 د"
        destructive={false}
        onPress={onPress}
        onDismiss={() => {}}
      />,
    );
    // the action button is PRIMARY, never danger
    const confirm = container.querySelector('.mds-confirm-sheet-confirm') as HTMLElement;
    expect(confirm.className).toContain('mds-button--primary');
    expect(confirm.className).not.toContain('mds-button--danger');
    expect(confirm.textContent).toBe('وافق بـ 5 د');
    // both buttons still work
    fireEvent.pointerDown(confirm);
    fireEvent.pointerUp(confirm);
    expect(onPress).toHaveBeenCalledTimes(1);
    // the safe (dismiss) button keeps the initial focus (a confirm sheet
    // never previews its answer — the 1284 rule holds for both shapes)
    const back = container.querySelector('.mds-confirm-sheet-back') as HTMLButtonElement;
    expect(document.activeElement).toBe(back);
  });

  it('DIAGNOSIS-PHONE #50: the default stays the destructive shape (the option is additive)', () => {
    const { container } = render(
      <ConfirmSheet label={TITLE} caption={SENTENCE} value={ACTION} onPress={() => {}} onDismiss={() => {}} />,
    );
    const confirm = container.querySelector('.mds-confirm-sheet-confirm') as HTMLElement;
    expect(confirm.className).toContain('mds-button--danger');
  });

  it("MICRO-R7 12 §2 (#41's contract carried over): the question renders ONCE — the sheet header is the one title", () => {
    // #41's one-question rule survives the new anatomy: the header title
    // IS the question, and nothing paints it twice.
    const { container } = render(
      <ConfirmSheet label={TITLE} caption={SENTENCE} value={ACTION} onPress={() => {}} onDismiss={() => {}} />,
    );
    // the painted title appears EXACTLY once, on the sheet's own header
    const painted = Array.from(container.querySelectorAll('h2'))
      .filter((h) => h.textContent === TITLE);
    expect(painted.length).toBe(1);
    expect(painted[0].className).toContain('mds-sheet-title');
    // the dialog keeps its accessible name (never via a painted title)
    const dialog = container.querySelector('[role="alertdialog"]') as HTMLElement;
    expect(dialog.getAttribute('aria-label')).toBe(TITLE);
    // the sheet's chrome survives: the drag handle and the close button
    expect(container.querySelector('.mds-sheet-handle')).not.toBeNull();
    expect(container.querySelector('.mds-sheet-close button')).not.toBeNull();
  });

  it('أدواتي §1.2-2: dismissLabel names the SAFE button; omitted keeps the default «رجوع»', () => {
    // The host's own words where «رجوع» reads backwards (U3 item 4:
    // «تابع التعديل» on the unsaved-exit confirm — going back INTO the
    // form, not out of it).
    const { container } = render(
      <ConfirmSheet
        label={TITLE}
        caption={SENTENCE}
        value={ACTION}
        dismissLabel="تابع التعديل"
        onPress={() => {}}
        onDismiss={() => {}}
      />,
    );
    const back = container.querySelector('.mds-confirm-sheet-back') as HTMLElement;
    expect(back.textContent).toBe('تابع التعديل');
    // and the initial focus still lands on the safe button (1284 unchanged)
    expect(document.activeElement).toBe(back);

    // omitted = the default «رجوع» — every existing confirm untouched
    cleanup();
    const bare = render(
      <ConfirmSheet label={TITLE} caption={SENTENCE} value={ACTION} onPress={() => {}} onDismiss={() => {}} />,
    );
    expect((bare.container.querySelector('.mds-confirm-sheet-back') as HTMLElement).textContent).toBe(BACK);
  });
});

describe('MICRO-ADMIN: placement', () => {
  it('passes `center` to its sheet, and nothing by default', () => {
    const { container, rerender } = render(<ConfirmSheet label="تتركه؟" caption="ن" value="اتركه" onPress={() => {}} onDismiss={() => {}} />);
    expect(container.querySelector('.mds-sheet--center')).toBeNull();
    rerender(<ConfirmSheet placement="center" label="تتركه؟" caption="ن" value="اتركه" onPress={() => {}} onDismiss={() => {}} />);
    expect(container.querySelector('.mds-sheet--center')).not.toBeNull();
  });
});

describe('ROUND-FIX D3: the irreversible action is a solid red button below «رجوع», in every placement', () => {
  const placements = ['bottom', 'center'] as const;

  it('destructive (the default): «رجوع» first, the filled danger last — on the phone and in the centered window alike', () => {
    for (const placement of placements) {
      const { container, unmount } = render(
        <ConfirmSheet placement={placement} label={TITLE} caption={SENTENCE} value={ACTION} onPress={() => {}} onDismiss={() => {}} />,
      );
      const root = container.querySelector('.mds-confirm-sheet') as HTMLElement;
      // the destructive shape names itself (the CSS stack keys on it)
      expect(root.className).toContain('mds-confirm-sheet--destructive');
      const buttons = Array.from(root.querySelectorAll('.mds-sheet-buttons > .mds-button'));
      expect(buttons).toHaveLength(2);
      // DOM order is painting order in the column: the safe word above…
      expect(buttons[0].className).toContain('mds-confirm-sheet-back');
      expect(buttons[0].textContent).toBe(BACK);
      expect(buttons[0].className).not.toContain('mds-button--danger');
      // …and the consequential one below, solid red: danger + the filled tone
      expect(buttons[1].className).toContain('mds-confirm-sheet-confirm');
      expect(buttons[1].className).toMatch(/\bmds-button--danger\b/);
      expect(buttons[1].className).toContain('mds-button--tone-filled');
      expect(buttons[1].textContent).toBe(ACTION);
      unmount();
    }
  });

  it('destructive={true} said in words is the same shape', () => {
    const { container } = render(
      <ConfirmSheet destructive label={TITLE} caption={SENTENCE} value={ACTION} onPress={() => {}} onDismiss={() => {}} />,
    );
    expect(container.querySelector('.mds-confirm-sheet--destructive .mds-sheet-buttons .mds-button--tone-filled.mds-button--danger')).not.toBeNull();
  });

  it('the stack holds inside the centered admin window too: the destructive confirm overrides Sheet’s side-by-side pair, and only it', () => {
    // The defect: Sheet.css rows the pair in the centered window
    // (MICRO-ADMIN: «الزران جنباً إلى جنب»), so the red action sat BESIDE
    // «رجوع» there. D3 says below, everywhere.
    const css = readFileSync(join(__dirname, 'ConfirmSheet.css'), 'utf8');
    const stack = css.match(/\.mds-confirm-sheet--destructive \.mds-sheet--center \.mds-sheet-buttons \{[^}]*\}/)?.[0] ?? '';
    expect(stack).toContain('flex-direction: column');
    const widths = css.match(/\.mds-confirm-sheet--destructive \.mds-sheet--center \.mds-sheet-buttons \.mds-button \{[^}]*\}/)?.[0] ?? '';
    expect(widths).toContain('inline-size: 100%');
    // Sheet's own row stays for the non-destructive pair (destructive={false})
    const sheet = readFileSync(join(__dirname, '../Sheet/Sheet.css'), 'utf8');
    expect(sheet).toMatch(/\.mds-sheet--center \.mds-sheet-buttons \{\s*flex-direction: row;/);
  });

  it('destructive={false} (the binding confirmation) is not an irreversible action: primary, no destructive class, the window keeps its pair', () => {
    const { container } = render(
      <ConfirmSheet destructive={false} placement="center" label={TITLE} caption={SENTENCE} value="وافق" onPress={() => {}} onDismiss={() => {}} />,
    );
    const root = container.querySelector('.mds-confirm-sheet') as HTMLElement;
    expect(root.className).not.toContain('mds-confirm-sheet--destructive');
    const confirm = root.querySelector('.mds-confirm-sheet-confirm') as HTMLElement;
    expect(confirm.className).toMatch(/\bmds-button--primary\b/);
    expect(confirm.className).not.toContain('mds-button--danger');
  });
});
