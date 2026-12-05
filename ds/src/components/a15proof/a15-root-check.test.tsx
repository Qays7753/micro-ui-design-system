import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Button } from '../Button/index';
import { Checkbox } from '../Checkbox/index';
import { ContextBar } from '../ContextBar/index';
import { Money } from '../Money/index';
import { Section } from '../Section/index';
import { StatusBadge } from '../StatusBadge/index';
import { Surface } from '../Surface/index';
import { Tile } from '../Tile/index';
import { Well } from '../Well/index';

/**
 * أ15 (VISUAL-REVIEW أ «قبل الفحص» 1): every component root carries its
 * data-ds-check attribute — the review's stable selector. This is the
 * post-fix proof after the stray-text round: the mark must be an
 * ATTRIBUTE ON THE ROOT (never a text child), and a caller-passed value
 * still wins over the component's default (literal before {...rest}).
 */
describe('أ15: data-ds-check rides the root (post-fix proof)', () => {
  it('the component default rides the root', () => {
    const b = render(<Button>موافق</Button>).container;
    expect(b.querySelector('[data-ds-check="button"]')).not.toBeNull();

    const c = render(<Checkbox label="م" />).container;
    expect(c.querySelector('[data-ds-check="checkbox"]')).not.toBeNull();

    const s = render(<Surface>نص</Surface>).container;
    expect(s.querySelector('[data-ds-check="surface"]')).not.toBeNull();

    const w = render(<Well>نص</Well>).container;
    expect(w.querySelector('[data-ds-check="well"]')).not.toBeNull();

    const m = render(<Money value="45" />).container;
    expect(m.querySelector('[data-ds-check="money"]')).not.toBeNull();
  });

  it('the caller value still wins (literal before {...rest})', () => {
    // Button's own test suite proved pass-through historically; re-prove the
    // order here: a custom value replaces the default, not the other way.
    const { container } = render(<Button data-ds-check="button-md">موافق</Button>);
    expect(container.querySelector('[data-ds-check="button-md"]')).not.toBeNull();
    expect(container.querySelector('[data-ds-check="button"]')).toBeNull();
  });

  it('representative roots across the library (the mark is on the ROOT element, not a child)', () => {
    const roots: Array<[string, string]> = [
      ['context-bar', render(<ContextBar label="الرئيسية" />).container.innerHTML],
      ['money', render(<Money value="45" />).container.innerHTML],
      ['section', render(<Section label="ب" />).container.innerHTML],
      ['status-badge', render(<StatusBadge tone="done" />).container.innerHTML],
      ['surface', render(<Surface>نص</Surface>).container.innerHTML],
      ['tile', render(<Tile label="ب" />).container.innerHTML],
    ];
    for (const [check, html] of roots) {
      // mark must be ON the root element itself (first element in the DOM)
      expect(html.startsWith(`<`)).toBe(true);
      const rootTag = html.slice(0, html.indexOf('>'));
      expect(rootTag).toContain(`data-ds-check="${check}"`);
      // and never rendered as a text child
      expect(html).not.toContain('>data-ds-check');
    }
  });
});
