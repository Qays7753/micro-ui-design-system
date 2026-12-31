import { render, fireEvent, cleanup, screen } from '@testing-library/react';
import { describe, expect, it, vi, afterEach } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ar } from '../../i18n/ar';
import { ActionBar } from './ActionBar';
import { ActionBarStates } from './ActionBar.states';

const PRIMARY = ar['button.saveMovement'].text;
const SECONDARY = ar['button.recordPayment'].text;

afterEach(cleanup);

describe('ActionBar (BRIEF 9.2, 23.16, 27.3/27.4)', () => {
  it('renders one primary button and an optional secondary text action', () => {
    const { container } = render(
      <ActionBar label={PRIMARY} onPress={() => {}} caption={SECONDARY} onRetry={() => {}} />,
    );
    const buttons = container.querySelectorAll('.mds-button');
    expect(buttons.length).toBe(2);
    expect(buttons[0].className).toContain('mds-button--text');
    expect(buttons[1].className).toContain('mds-button--primary');
    expect(buttons[1].textContent).toBe(PRIMARY);
    expect(ActionBarStates).toContain('default');
  });

  it('renders exactly ONE primary button and no secondary when caption is absent', () => {
    const { container } = render(<ActionBar label={PRIMARY} onPress={() => {}} />);
    const primaries = container.querySelectorAll('.mds-button--primary');
    expect(primaries.length).toBe(1);
    expect(container.querySelectorAll('.mds-button').length).toBe(1);
  });

  it('shows the top hairline only while content remains (23.16)', () => {
    const css = readFileSync(join(__dirname, 'ActionBar.css'), 'utf8');
    // The hairline is bound to the --more modifier ONLY: the base class
    // block carries no border-top declaration.
    expect(css).toContain('.mds-action-bar--more');
    const baseBlock = css.slice(css.indexOf('.mds-action-bar {'), css.indexOf('/* 23.16'));
    expect(baseBlock.includes('border-top')).toBe(false);
    expect(ActionBarStates).toContain('contentMore');
    expect(ActionBarStates).toContain('scrolledToEnd');
  });

  it('uses the bars layer and the safe-area padding (23.15, 27.3)', () => {
    const css = readFileSync(join(__dirname, 'ActionBar.css'), 'utf8');
    expect(css).toContain('z-index: var(--mds-layer-bars)');
    expect(css).toContain('env(safe-area-inset-bottom)');
  });

  it('the primary fills the remaining width and the secondary does not (23.20)', () => {
    const css = readFileSync(join(__dirname, 'ActionBar.css'), 'utf8');
    expect(css).toContain('flex: 1 1 auto');
    expect(css).toContain('flex: 0 0 auto');
  });

  it('presses route to their handlers', () => {
    const onPress = vi.fn();
    const onRetry = vi.fn();
    const { container } = render(
      <ActionBar label={PRIMARY} onPress={onPress} caption={SECONDARY} onRetry={onRetry} />,
    );
    const buttons = container.querySelectorAll('.mds-button');
    fireEvent.pointerDown(buttons[0]);
    fireEvent.pointerUp(buttons[0]);
    fireEvent.pointerDown(buttons[1]);
    fireEvent.pointerUp(buttons[1]);
    expect(onRetry).toHaveBeenCalledTimes(1);
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('carries role=group with the primary label as its name', () => {
    const { container } = render(<ActionBar label={PRIMARY} onPress={() => {}} />);
    const bar = container.querySelector('.mds-action-bar') as HTMLElement;
    expect(bar.getAttribute('role')).toBe('group');
    expect(bar.getAttribute('aria-label')).toBe(PRIMARY);
  });

  it('DIAGNOSIS-PHONE #40: leadingContent renders an info block at the bar\'s start — never a button, never focusable', () => {
    // The booking form's price line (DELIVERY 3.3 O-05: caption then
    // Money compact under it) rides the bar's start as PLAIN content: the
    // only focusable element in the bar stays the primary button — the
    // info block is not in the tab order and paints no pointer targets.
    // Browser proof on both engines: probe-bar-info.py.
    const { container } = render(
      <ActionBar
        label={PRIMARY}
        onPress={() => {}}
        leadingContent={
          <>
            <span className="mds-type-caption">السعر المتوقع</span>
            <span className="mds-type-amount-row">4 د</span>
          </>
        }
      />,
    );
    const bar = container.querySelector('.mds-action-bar') as HTMLElement;
    const info = bar.querySelector('.mds-action-bar-info');
    expect(info).not.toBeNull();
    expect(info!.textContent).toContain('السعر المتوقع');
    expect(info!.textContent).toContain('4 د');
    // the info block rides BEFORE the primary (RTL start)…
    expect(bar.firstElementChild).toBe(info);
    // …and carries zero interactive elements
    expect(info!.querySelectorAll('button, [tabindex], a, input').length).toBe(0);
    expect(bar.querySelectorAll('button').length).toBe(1);
    // the O-05 two-line story: caption over amount-row
    const css = readFileSync(join(__dirname, 'ActionBar.css'), 'utf8');
    const infoBlock = css.split('.mds-action-bar-info {')[1]?.split('}')[0] ?? '';
    expect(infoBlock).toContain('flex-direction: column');
    expect(infoBlock).toContain('min-width: 0');
  });

  it('#40: caption without onRetry renders as NON-interactive text — never a focusable dead button', () => {
    // The #39 trap on this bar: any informational caption used to become
    // a text Button — focusable, press-responsive, doing nothing. The
    // same text now renders as a plain span with the button's own look.
    const { container } = render(
      <ActionBar label={PRIMARY} onPress={() => {}} caption={SECONDARY} />,
    );
    expect(container.querySelector('.mds-action-bar-secondary')).toBeNull();
    const caption = container.querySelector('.mds-action-bar-caption') as HTMLElement;
    expect(caption).not.toBeNull();
    expect(caption.tagName).toBe('SPAN');
    expect(caption.textContent).toBe(SECONDARY);
    // exactly ONE button remains — the primary
    expect(container.querySelectorAll('button').length).toBe(1);
    const css = readFileSync(join(__dirname, 'ActionBar.css'), 'utf8');
    const captionBlock = css.split('.mds-action-bar-caption {')[1]?.split('}')[0] ?? '';
    expect(captionBlock).toContain('var(--mds-type-button-size)');
    expect(captionBlock).toContain('var(--mds-color-brand-text)');
  });

  it('passes loading and disabled through to the primary button', () => {
    const { container } = render(
      <ActionBar label={PRIMARY} onPress={() => {}} loading disabled />,
    );
    const primary = container.querySelector('.mds-action-bar-primary') as HTMLElement;
    expect(primary).not.toBeNull();
    expect(primary.getAttribute('aria-busy')).toBe('true');
    expect((primary as HTMLButtonElement).disabled).toBe(true);
    expect(ActionBarStates).toContain('loading');
    expect(ActionBarStates).toContain('disabled');
  });

  it('أدواتي §1.2-1: emphasis=secondary swaps the ONE action button to the secondary variant, everything else unchanged', () => {
    const { container } = render(
      <ActionBar label={PRIMARY} onPress={() => {}} emphasis="secondary" />,
    );
    // exactly ONE action button — no primary variant anywhere, the
    // secondary variant instead (brand-selected-bg + brand-anchor ink:
    // the live profit line above it is the bar's hero, «احفظ الحساب»
    // recedes).
    expect(container.querySelectorAll('button').length).toBe(1);
    expect(container.querySelector('.mds-button--primary')).toBeNull();
    const action = container.querySelector('.mds-action-bar-primary') as HTMLElement;
    expect(action.className).toContain('mds-button--secondary');
    // the 23.20 fill rule still applies to the SAME class
    const css = readFileSync(join(__dirname, 'ActionBar.css'), 'utf8');
    expect(css).toContain('.mds-action-bar-primary');
  });

  it('emphasis defaults to primary — the default bar stays untouched', () => {
    const { container } = render(<ActionBar label={PRIMARY} onPress={() => {}} />);
    const action = container.querySelector('.mds-action-bar-primary') as HTMLElement;
    expect(action.className).toContain('mds-button--primary');
  });
});

describe('MICRO-ADMIN: the decision bar', () => {
  const tap = (el: Element) => fireEvent.click(el, { detail: 0 });
  it('without the new props the bar is the one it was', () => {
    const { container } = render(<ActionBar label="احفظ" onPress={() => {}} />);
    expect(container.querySelector('.mds-action-bar')!.className).toBe('mds-action-bar mds-action-bar--more');
    expect(container.querySelectorAll('button')).toHaveLength(1);
  });
  it('shows up to three decisions, and each fires its own', () => {
    const accept = vi.fn();
    const edit = vi.fn();
    const reject = vi.fn();
    render(<ActionBar placement="pane" label="اقبل" onPress={accept} choices={[{ label: 'يحتاج تعديلاً', onPress: edit }, { label: 'ارفض', tone: 'problem', onPress: reject }]} />);
    tap(screen.getByRole('button', { name: 'ارفض' }));
    expect([accept, edit, reject].map((f) => f.mock.calls.length)).toEqual([0, 0, 1]);
  });
  it('ignores a press right after the item changed, then answers', () => {
    const accept = vi.fn();
    const clock = vi.spyOn(performance, 'now').mockReturnValue(1000);
    const { rerender } = render(<ActionBar label="اقبل" onPress={accept} guardKey="a" />);
    tap(screen.getByRole('button'));
    expect(accept).toHaveBeenCalledTimes(1);
    rerender(<ActionBar label="اقبل" onPress={accept} guardKey="b" />);
    clock.mockReturnValue(1500);
    tap(screen.getByRole('button'));
    expect(accept).toHaveBeenCalledTimes(1);
    clock.mockReturnValue(1700);
    tap(screen.getByRole('button'));
    expect(accept).toHaveBeenCalledTimes(2);
    clock.mockRestore();
  });
  it('ROUND-FIX §9 (owner 31/12/2026): buttons sharing a row are equal in height at 200% — the bar\'s direct buttons stretch to their line', () => {
    // Every button is a DIRECT child of the bar's flex row, so the
    // stretch rule reaches each one wherever it lands when the row wraps.
    const { container } = render(
      <ActionBar placement="pane" label="اقبل" onPress={() => {}} caption="رجوع" onRetry={() => {}} choices={[{ label: 'يحتاج تعديلاً', onPress: () => {} }, { label: 'ارفض', tone: 'problem', onPress: () => {} }]} />,
    );
    expect(container.querySelectorAll('.mds-action-bar > .mds-button')).toHaveLength(4);
    const css = readFileSync(join(__dirname, 'ActionBar.css'), 'utf8');
    const stretch = css.split('.mds-action-bar > .mds-button {')[1]?.split('}')[0] ?? '';
    expect(stretch).toContain('align-self: stretch');
    // The bar itself keeps centring: the information never stretches.
    const baseBlock = css.slice(css.indexOf('.mds-action-bar {'), css.indexOf('/* 23.16'));
    expect(baseBlock).toContain('align-items: center');
    // A LONE button beside the taller price line keeps its own height —
    // the tools' bar (a badge, a caption and Money lg above size.button
    // at 100%) is pixel-identical.
    const lone = css.split('.mds-action-bar:has(> .mds-action-bar-info) > .mds-button {')[1]?.split('}')[0] ?? '';
    expect(lone).toContain('align-self: center');
  });
});

