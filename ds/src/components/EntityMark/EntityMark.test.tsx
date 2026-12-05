import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ar } from '../../i18n/ar';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { EntityMark } from './EntityMark';
import { EntityMarkStates } from './EntityMark.states';

// Test names are composed from dictionary words (no Arabic literals here —
// ds-copy): «سالب» starts with س, «عليك» with ع, and a two-word name keeps
// the FIRST word's letter — exactly what 23.5 requires.
const SINGLE = ar['money.ariaMinus'].text;
const TWO_WORDS = `${ar['money.ariaMinus'].text} ${ar['badge.done'].text}`;
const PERSON = ar['money.againstYou'].text;

describe('EntityMark (BRIEF 23.5, 23.24(4))', () => {
  it('renders the isolated first letter of the first name (23.5)', () => {
    const { container } = render(<EntityMark value={SINGLE} />);
    const initial = container.querySelector('.mds-entity-mark-initial')!;
    expect(initial.textContent).toBe(SINGLE.slice(0, 1));
  });

  it('drops the leading «ال» before taking the letter (ت4, 1.7)', () => {
    // «لك •••• د»-style dictionary words: build a name that STARTS with the
    // article «ال» and assert the letter AFTER it.
    const withArticle = `ال${TWO_WORDS}`;
    const { container } = render(<EntityMark value={withArticle} />);
    expect(container.querySelector('.mds-entity-mark-initial')?.textContent).toBe(
      Array.from(TWO_WORDS)[0],
    );
  });

  it('variant=canvas rides entity-bg-canvas (1.7 §3.1)', () => {
    const css = readFileSync(join(__dirname, 'EntityMark.css'), 'utf8');
    expect(css).toContain('var(--mds-color-entity-bg-canvas)');
    const { container } = render(<EntityMark variant="canvas" value={SINGLE} />);
    expect(container.querySelector('.mds-entity-mark--canvas')).not.toBeNull();
  });

  it('a mark inside a FOCUS surface takes entity-bg-canvas automatically (أ14, ق1/ج2)', () => {
    const css = readFileSync(join(__dirname, 'EntityMark.css'), 'utf8');
    // entity-bg is ~1:1 against brand-selected-bg (role.surface-focus) — the
    // descendant rule carries the mark on ANY depth inside the focus surface.
    expect(css).toMatch(/\.mds-surface--focus \.mds-entity-mark\s*\{[^}]*--mds-color-entity-bg-canvas/);
  });

  it('keeps the first word letter for a multi-word name', () => {
    const { container } = render(<EntityMark value={TWO_WORDS} />);
    expect(container.querySelector('.mds-entity-mark-initial')?.textContent).toBe(SINGLE.slice(0, 1));
  });

  it('sizes exactly sm 32 / md 44 / lg 64 with one class each (23.18)', () => {
    for (const size of ['sm', 'md', 'lg'] as const) {
      const { container, unmount } = render(<EntityMark size={size} value={PERSON} />);
      expect(container.querySelector(`.mds-entity-mark--${size}`)).not.toBeNull();
      unmount();
    }
    expect(EntityMarkStates).toContain('sizes');
  });

  it('renders an object mark from children (fund type icon, 23.5)', () => {
    const { container } = render(
      <EntityMark value={PERSON}>
        <svg data-testid="fund-icon" />
      </EntityMark>,
    );
    expect(container.querySelector('[data-testid="fund-icon"]')).not.toBeNull();
    expect(container.querySelector('.mds-entity-mark-initial')).toBeNull();
  });

  it('the badge is CONTAINED inside the mark — never past its edge (owner order 2026-11-30)', () => {
    const css = readFileSync(join(__dirname, 'EntityMark.css'), 'utf8');
    const block = css.split('.mds-entity-mark-badge')[1]?.split('}')[0] ?? '';
    // Positioned INSIDE the corner: zero offsets, no negative hang.
    expect(block).toContain('bottom: 0');
    expect(block).toContain('inset-inline-start: 0');
    expect(block).not.toContain('calc(-1');
  });

  it('the separator thread: a hairline surface ring around the badge (owner decision 2026-11-30)', () => {
    const css = readFileSync(join(__dirname, 'EntityMark.css'), 'utf8');
    const block = css.split('.mds-entity-mark-badge')[1]?.split('}')[0] ?? '';
    expect(block).toContain('box-shadow: 0 0 0 var(--mds-border-hairline) var(--mds-color-surface)');
  });

  it('adds the approved badge only for done and waiting tones (23.24(4))', () => {
    const approved = render(<EntityMark value={PERSON} tone="done" />);
    expect(approved.container.querySelector('.mds-entity-mark-badge')).not.toBeNull();
    expect(approved.container.querySelector('svg[width="14"]')).not.toBeNull();
    const pending = render(<EntityMark value={PERSON} tone="waiting" />);
    expect(pending.container.querySelector('.mds-entity-mark-badge')).not.toBeNull();
    const plain = render(<EntityMark value={PERSON} />);
    expect(plain.container.querySelector('.mds-entity-mark-badge')).toBeNull();
    const neutral = render(<EntityMark value={PERSON} tone="neutral" />);
    expect(neutral.container.querySelector('.mds-entity-mark-badge')).toBeNull();
  });

  it('is presentational: aria-hidden, the name is read beside it', () => {
    const { container } = render(<EntityMark value={SINGLE} />);
    expect(container.querySelector('.mds-entity-mark')?.getAttribute('aria-hidden')).toBe('true');
    expect(screen.queryByText(SINGLE)).toBeNull();
  });

  it('passes data attributes through to the root (the lab check hooks)', () => {
    const { container } = render(<EntityMark value={SINGLE} data-ds-check="entity-mark-md" />);
    expect(container.querySelector('[data-ds-check="entity-mark-md"]')).not.toBeNull();
  });

  it('falls back to no letter when the name is empty', () => {
    const { container } = render(<EntityMark value="" />);
    expect(container.querySelector('.mds-entity-mark-initial')).toBeNull();
  });
});
