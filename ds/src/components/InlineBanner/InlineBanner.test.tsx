import { render, cleanup, fireEvent } from '@testing-library/react';
import { describe, expect, it, vi, afterEach } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ar } from '../../i18n/ar';
import { InlineBanner } from './InlineBanner';
import { InlineBannerStates } from './InlineBanner.states';

afterEach(cleanup);

describe('InlineBanner (BRIEF 517, 658, 23.23, 1649)', () => {
  it('renders the three semantics with their icons and tone pairs', () => {
    const css = readFileSync(join(__dirname, 'InlineBanner.css'), 'utf8');
    expect(css).toContain('.mds-inline-banner--offline');
    expect(css).toContain('var(--mds-color-status-problem-bg)');
    expect(css).toContain('.mds-inline-banner--locked');
    expect(css).toContain('var(--mds-color-status-neutral-bg)');
    expect(css).toContain('.mds-inline-banner--info');
    expect(css).toContain('var(--mds-color-status-info-bg)');
    expect(InlineBannerStates).toContain('offline');
  });

  it('never a fully-colored surface: light pair with icon + text (1649)', () => {
    const { container } = render(<InlineBanner tone="offline" label={ar['banner.offline'].text} />);
    const banner = container.querySelector('.mds-inline-banner') as HTMLElement;
    expect(banner.querySelector('svg')).not.toBeNull();
    expect(banner.textContent).toContain(ar['banner.offline'].text);
    expect(banner.getAttribute('role')).toBe('status');
  });

  it('sticks to the top of content in layer.content (517, 1242)', () => {
    const css = readFileSync(join(__dirname, 'InlineBanner.css'), 'utf8');
    expect(css).toContain('position: sticky');
    expect(css).toContain('z-index: var(--mds-layer-content)');
  });

  it('carries an optional action slot (658)', () => {
    const { container } = render(
      <InlineBanner tone="info" label={ar['banner.backOnline'].text} trailing={<button type="button">A</button>} />,
    );
    expect(container.querySelector('.mds-inline-banner-action')).not.toBeNull();
    expect(InlineBannerStates).toContain('withAction');
  });

  it('the problem tone (O-16, DIAGNOSIS #55): the tone-problem drawing with the problem pair — never the waiting clock', () => {
    const { container } = render(<InlineBanner tone="problem" label="حجز التوصيل موقوف لهذا المشروع" />);
    const banner = container.querySelector('.mds-inline-banner') as HTMLElement;
    expect(banner.className).toContain('mds-inline-banner--problem');
    // tone-problem's own drawing (the StatusBadge precedent), not the clock
    expect(banner.querySelector('svg')).not.toBeNull();
    const css = readFileSync(join(__dirname, 'InlineBanner.css'), 'utf8');
    expect(css).toMatch(/\.mds-inline-banner--problem \{[^}]*status-problem-bg/s);
    expect(css).toMatch(/\.mds-inline-banner--problem \{[^}]*status-problem-fg/s);
  });

  it('icon renders at 20 (23.23)', () => {
    const css = readFileSync(join(__dirname, 'InlineBanner.css'), 'utf8');
    expect(css).toContain('var(--mds-size-icon-20)');
  });
});

describe('InlineBanner placement + actions (MANAGE §3.6 — PLAN-MANAGE MA3.6)', () => {
  it('ق1: inline is NOT position: sticky — a surface in the page flow', () => {
    const css = readFileSync(join(__dirname, 'InlineBanner.css'), 'utf8');
    expect(css).toContain('.mds-inline-banner--inline');
    expect(css).toMatch(/\.mds-inline-banner--inline\s*\{[^}]*position: static/s);
    // the Surface anatomy: white surface + hairline surface-edge border
    expect(css).toContain('border: var(--mds-border-hairline) solid var(--mds-color-surface-edge)');
    expect(css).toContain('border-radius: var(--mds-radius-lg)');
    expect(css).toContain('padding: var(--mds-layout-surface-padding-phone)');
    // the inline text rides body (§3.6: «والنص body»)
    expect(css).toContain('.mds-inline-banner--inline .mds-inline-banner-text');
    expect(css).toContain('var(--mds-type-body-size)');
  });

  it('ق2: no more than two action buttons, however many pass', () => {
    const spy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const { container } = render(
      <InlineBanner
        tone="info"
        label="نص"
        placement="inline"
        actions={[
          { label: 'ابدأ' },
          { label: 'لاحقاً' },
          { label: 'ثالث' },
        ]}
      />,
    );
    const buttons = container.querySelectorAll('.mds-inline-banner-actions button');
    expect(buttons.length).toBe(2);
    expect(spy).toHaveBeenCalledTimes(1);
    spy.mockRestore();
  });

  it('ق3: the first action is secondary sm, the second is ALWAYS text', () => {
    const { container } = render(
      <InlineBanner
        tone="waiting"
        label="نص"
        placement="inline"
        actions={[{ label: 'ابدأ المطابقة', onPress: () => {} }, { label: 'لاحقاً' }]}
      />,
    );
    const buttons = container.querySelectorAll('.mds-inline-banner-actions button');
    expect(buttons[0].className).toContain('mds-button--secondary');
    expect(buttons[0].className).toContain('mds-button--sm');
    expect(buttons[1].className).toContain('mds-button--text');
    expect(buttons[1].className).not.toContain('mds-button--secondary');
  });

  it('the actions ride under the text, from the start, a row-gap below (ن-خ22)', () => {
    const css = readFileSync(join(__dirname, 'InlineBanner.css'), 'utf8');
    expect(css).toContain('.mds-inline-banner-actions');
    expect(css).toContain('gap: var(--mds-layout-row-gap)');
    expect(css).toContain('.mds-inline-banner-row');
  });

  it('the action press really fires', () => {
    const onPress = vi.fn();
    const { container } = render(
      <InlineBanner tone="info" label="نص" actions={[{ label: 'ابدأ', onPress }]} />,
    );
    const button = container.querySelector('.mds-inline-banner-actions button') as HTMLElement;
    fireEvent.pointerDown(button);
    fireEvent.pointerUp(button);
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('the waiting tone: the Clock icon (the waiting tone own drawing) + the waiting pair', () => {
    const { container } = render(<InlineBanner tone="waiting" label="نص" />);
    expect(container.querySelector('.mds-inline-banner--waiting')).not.toBeNull();
    expect(container.querySelector('svg')).not.toBeNull();
    const css = readFileSync(join(__dirname, 'InlineBanner.css'), 'utf8');
    expect(css).toContain('.mds-inline-banner--waiting');
    expect(css).toContain('var(--mds-color-status-waiting-bg)');
  });

  it('the neutral tone carries NO icon (23.23 tone-neutral — the StatusBadge precedent)', () => {
    const { container } = render(<InlineBanner tone="neutral" label="نص" />);
    expect(container.querySelector('.mds-inline-banner--neutral')).not.toBeNull();
    expect(container.querySelector('svg')).toBeNull();
    expect(container.querySelector('.mds-inline-banner-text')?.textContent).toBe('نص');
  });

  it('the inline tone icon carries the tone on the white surface', () => {
    const css = readFileSync(join(__dirname, 'InlineBanner.css'), 'utf8');
    expect(css).toContain('.mds-inline-banner--inline.mds-inline-banner--info svg');
    expect(css).toContain('var(--mds-color-status-info-fg)');
    expect(css).toContain('.mds-inline-banner--inline.mds-inline-banner--waiting svg');
    expect(css).toContain('var(--mds-color-status-waiting-fg)');
  });

  it('without the new options the DOM is exactly the pre-§3.6 shape', () => {
    const { container } = render(<InlineBanner tone="offline" label="نص" />);
    const banner = container.querySelector('.mds-inline-banner') as HTMLElement;
    expect(banner.className).not.toContain('mds-inline-banner--inline');
    expect(banner.className).not.toContain('mds-inline-banner--actions');
    expect(banner.children.length).toBe(2); // icon + text, no row/actions wrappers
    expect(banner.firstElementChild?.tagName).toBe('svg');
    expect(InlineBannerStates).toContain('inline');
    expect(InlineBannerStates).toContain('withActions');
  });
});

describe('276/3: size="sm" — الشريط المدمج في تدفق الصفحة (J13/J14/J15)', () => {
  const css = readFileSync(join(__dirname, 'InlineBanner.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  it('default is md and sm rides its own class', () => {
    const { container, rerender } = render(<InlineBanner tone="done" label="تم" />);
    expect(container.querySelector('.mds-inline-banner')!.className).not.toContain('mds-inline-banner--sm');
    rerender(<InlineBanner size="sm" tone="done" label="تم" />);
    expect(container.querySelector('.mds-inline-banner')!.className).toContain('mds-inline-banner--sm');
  });
  it('the sm rules carry the start-journey numbers', () => {
    const block = css.slice(css.indexOf('.mds-inline-banner--sm {'));
    const body = block.slice(block.indexOf('{') + 1, block.indexOf('}'));
    expect(body).toContain('margin-block: var(--mds-space-8) var(--mds-space-12);');
    expect(body).toContain('padding-block: var(--mds-space-10);');
    expect(body).toContain('padding-inline: var(--mds-space-12);');
    expect(body).toContain('gap: var(--mds-space-10);');
    expect(body).toContain('border-radius: var(--mds-radius-md);');
    expect(css).toMatch(/\.mds-inline-banner--sm svg \{[^}]*width: var\(--mds-size-icon-22\)/);
  });
});

describe('البند 349: leading — أيقونة مستقلة عن النغمة', () => {
  it('replaces the tone icon when given, and leaves it otherwise', () => {
    const { container, rerender } = render(<InlineBanner tone="locked" label="تعذّر التحديث" />);
    const toneIcon = container.querySelector('.mds-inline-banner svg')!;
    expect(toneIcon).toBeTruthy();
    rerender(<InlineBanner tone="locked" label="تعذّر التحديث" leading={<svg data-testid="own" viewBox="0 0 1 1" />} />);
    expect(container.querySelector('[data-testid="own"]')).toBeTruthy();
    expect(container.querySelectorAll('.mds-inline-banner svg')).toHaveLength(1);
  });
});
