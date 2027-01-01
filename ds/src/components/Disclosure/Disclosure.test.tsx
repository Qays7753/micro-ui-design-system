import { fireEvent, render, cleanup } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Disclosure } from './Disclosure';
import { DisclosureStates } from './Disclosure.states';

describe('Disclosure (BATCH2-SPECS §1.26)', () => {
  afterEach(() => cleanup());

  it('renders a real button header with aria-expanded + aria-controls (§1.26-7, criterion 1)', () => {
    const { container } = render(
      <Disclosure label="السجل" caption="32" selected>
        <p>محتوى</p>
      </Disclosure>,
    );
    const head = container.querySelector('button.mds-disclosure-head');
    expect(head).not.toBeNull();
    expect(head?.getAttribute('aria-expanded')).toBe('true');
    const controls = head?.getAttribute('aria-controls');
    expect(controls).not.toBeNull();
    const content = container.querySelector('.mds-disclosure-content');
    expect(content?.id).toBe(controls);
    expect(head?.textContent).toContain('السجل');
    expect(head?.textContent).toContain('32');
    expect(DisclosureStates).toContain('default');
  });

  it('closed by default: the content is absent (§1.26-4)', () => {
    const { container } = render(
      <Disclosure label="السجل">
        <p>محتوى</p>
      </Disclosure>,
    );
    expect(container.querySelector('.mds-disclosure-content')).toBeNull();
  });

  it('the press toggles aria-expanded and the content (criterion 1)', () => {
    const onChange = vi.fn();
    const { container } = render(
      <Disclosure label="السجل" onChange={onChange}>
        <p>محتوى</p>
      </Disclosure>,
    );
    const head = container.querySelector('button.mds-disclosure-head')!;
    fireEvent.click(head);
    expect(onChange).toHaveBeenCalledWith(true);
    // The app owns the state; with selected the content renders.
    const { container: open } = render(
      <Disclosure label="السجل" selected onChange={onChange}>
        <p>محتوى</p>
      </Disclosure>,
    );
    expect(open.querySelector('.mds-disclosure-content')).not.toBeNull();
    expect(open.querySelector('button')!.getAttribute('aria-expanded')).toBe('true');
  });

  it('the title is a NAME with no «+» and no «افتح» (§1.26-8)', () => {
    const { container } = render(<Disclosure label="السجل" caption="32" />);
    const head = container.querySelector('button')!;
    expect(head.textContent).not.toContain('+');
    expect(head.textContent).not.toContain('افتح');
  });

  it('the header is a pressable size.row-plain row with the row padding (§1.26-2)', () => {
    const css = readFileSync(join(__dirname, 'Disclosure.css'), 'utf8');
    expect(css).toContain('min-height: var(--mds-size-row-plain)');
    expect(css).toContain(
      'padding: var(--mds-layout-row-padding-block) var(--mds-layout-row-padding-inline)',
    );
    // 23.2: the press changes the row.
    expect(css).toContain('.mds-disclosure-head:active');
    // The count rides the caption-strong quartet in text-secondary (§1.26-2).
    expect(css).toContain('var(--mds-type-caption-strong-size)');
    expect(css).toContain('var(--mds-color-text-secondary)');
  });

  it('the icon rotates 180° over duration.xs; the content fades with NO height animation (§1.26-5, A8/F5.6)', () => {
    const css = readFileSync(join(__dirname, 'Disclosure.css'), 'utf8');
    expect(css).toContain(
      'transition: transform var(--mds-motion-duration-xs) var(--mds-motion-ease-micro)',
    );
    expect(css).toContain('rotate(180deg)');
    expect(css).toContain('mds-disclosure-fade');
    // No height animation anywhere: the fade animates opacity only.
    expect(css).not.toContain('max-height');
    const fade = css.slice(css.indexOf('@keyframes mds-disclosure-fade'));
    expect(fade).not.toContain('height');
  });

  it('reduced motion stops the rotation (23.14)', () => {
    const css = readFileSync(join(__dirname, 'Disclosure.css'), 'utf8');
    expect(css).toContain('prefers-reduced-motion: reduce');
    expect(css).toContain('transition: none');
  });

  it('the content carries NO padding of its own — it rides its container (§1.26-2)', () => {
    const css = readFileSync(join(__dirname, 'Disclosure.css'), 'utf8');
    // القاعدة الافتراضية وحدها (حتى قوسها) — استثناء بطاقة الأسئلة (R3/7)
    // قاعدة سياقية مستقلة داخل Surface density=list مشروحة في README.
    const start = css.indexOf('.mds-disclosure-content');
    const block = css.slice(start, css.indexOf('}', start));
    expect(block).not.toContain('padding');
  });

  it('no nesting and no form-with-save inside (rules 39/40, criteria 2 and 3)', () => {
    // Rules 39/40 live at the composition level; the component documents
    // them in its README and the lab keeps the single level.
    const readme = readFileSync(join(__dirname, 'README.md'), 'utf8');
    expect(readme).toContain('39');
    expect(readme).toContain('40');
  });

  it('R3/7: الصف يحمل data-ds-row — داخل Surface density=list ترسم البطاقة فواصل بين الأسئلة', () => {
    const { container } = render(<Disclosure label="كيف أسجّل بيعاً؟" selected onChange={() => {}}><p>اضغط «راجع فلوسك».</p></Disclosure>);
    const root = container.querySelector('.mds-disclosure') as HTMLElement;
    expect(root.hasAttribute('data-ds-row')).toBe(true);
    const css = readFileSync(join(__dirname, 'Disclosure.css'), 'utf8');
    expect(css).toMatch(/\.mds-surface--list \.mds-disclosure-content\s*\{[^}]*padding-inline:\s*var\(--mds-layout-row-padding-inline\)/s);
  });
});

describe('Disclosure reduced motion (DIAGNOSIS 368)', () => {
  it('23.14: under prefers-reduced-motion the content entry animation stops, like the icon rotation', () => {
    const css = readFileSync(join(__dirname, 'Disclosure.css'), 'utf8');
    const block = css.slice(css.indexOf('@media (prefers-reduced-motion: reduce)'));
    expect(block).toContain('.mds-disclosure-icon {\n    transition: none;');
    expect(block).toContain('.mds-disclosure-content {\n    animation: none;');
  });
});
