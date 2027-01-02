import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ar } from '../../i18n/ar';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { EntityMark } from './EntityMark';
import { EntityMarkStates } from './EntityMark.states';

// Test names are composed from dictionary words (no Arabic literals here —
// ds-copy): «سجّل حركة» starts with س like the first word of the two-word
// name («سالب تمّ» — MICRO-UI-TEXTS-2026-12-31 gives money.badgeBelowZero
// «سالب»), «عليك» with ع — exactly what 23.5 requires: the letter logic
// only needs A word.
const SINGLE = ar['button.recordMovement'].text;
const TWO_WORDS = `${ar['money.badgeBelowZero'].text} ${ar['badge.done'].text}`;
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

  it('280: the two sizes of the approved account pages — md-lg 56 (radius 14) and xl 112 (radius 24), from tokens', () => {
    const css = readFileSync(join(__dirname, 'EntityMark.css'), 'utf8');
    const tokens = readFileSync(join(__dirname, '../../tokens/tokens.css'), 'utf8');
    expect(tokens).toContain('--mds-size-entity-56: 56px');
    expect(tokens).toContain('--mds-size-entity-112: 112px');
    expect(tokens).toContain('--mds-radius-entity-56: 14px');
    expect(tokens).toContain('--mds-radius-entity-112: 24px');
    /* the letter of the 56 mark is measured on the model (K05: 24 on 56) */
    expect(tokens).toContain('--mds-type-entity-initial-size-by-mark-56: 1.5rem');
    expect(css).toMatch(/\.mds-entity-mark--md-lg \.mds-entity-mark-initial\s*\{[^}]*42\.857cqi/);
    for (const [size, px, radius] of [['md-lg', '56', '56'], ['xl', '112', '112']] as const) {
      const { container, unmount } = render(<EntityMark size={size} value={PERSON} />);
      const mark = container.querySelector(`.mds-entity-mark--${size}`) as HTMLElement;
      expect(mark).not.toBeNull();
      expect(container.querySelector('.mds-entity-mark')).toBe(mark);
      expect(mark.querySelector('.mds-entity-mark-initial')?.textContent).toBe(Array.from(PERSON)[0]);
      const block = css.slice(css.indexOf(`.mds-entity-mark--${size} {`));
      expect(block).toContain(`width: var(--mds-size-entity-${px})`);
      expect(block).toContain(`height: var(--mds-size-entity-${px})`);
      expect(block).toContain(`border-radius: var(--mds-radius-entity-${radius})`);
      unmount();
    }
    /* the photo rides at the new sizes too (K05 and K08 are photos in the model) */
    const { container } = render(<EntityMark size="xl" src="data:image/svg+xml,x" value={PERSON} />);
    const image = container.querySelector('.mds-entity-mark--xl .mds-entity-mark-image') as HTMLElement;
    expect(image).not.toBeNull();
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

  // ---- أ4 (spec 3.1 §2.3.4): the src photo ----

  it('src rides an img with the center crop + inner edge (أ4, 2.3.4)', () => {
    const css = readFileSync(join(__dirname, 'EntityMark.css'), 'utf8');
    const block = css.split('.mds-entity-mark-image')[1]?.split('}')[0] ?? '';
    expect(block).toContain('object-fit: cover');
    expect(block).toContain('object-position: center');
    expect(block).toContain('var(--mds-border-hairline) solid var(--mds-color-entity-image-edge)');
    const { container } = render(<EntityMark value={PERSON} src="https://example.test/p.jpg" />);
    const img = container.querySelector<HTMLImageElement>('.mds-entity-mark-image');
    expect(img).not.toBeNull();
    expect(img?.getAttribute('src')).toBe('https://example.test/p.jpg');
    // presentational: the mark stays aria-hidden, the img carries no alt text
    expect(img?.getAttribute('alt')).toBe('');
    // while the photo rides, the letter does NOT
    expect(container.querySelector('.mds-entity-mark-initial')).toBeNull();
  });

  it('a failed load drops the img and the letter rides exactly as before (أ4)', () => {
    const { container } = render(<EntityMark value={PERSON} src="https://example.test/missing.jpg" />);
    const img = container.querySelector<HTMLImageElement>('.mds-entity-mark-image');
    expect(img).not.toBeNull();
    fireEvent(img!, new Event('error'));
    expect(container.querySelector('.mds-entity-mark-image')).toBeNull();
    expect(container.querySelector('.mds-entity-mark-initial')?.textContent).toBe(
      Array.from(PERSON)[0],
    );
  });

  it('a load settles the photo and a src change restarts as loading (أ4)', () => {
    const { container, rerender } = render(
      <EntityMark value={PERSON} src="https://example.test/a.jpg" />,
    );
    fireEvent(container.querySelector('.mds-entity-mark-image')!, new Event('load'));
    // a new src resets to loading — the img swaps its own source
    rerender(<EntityMark value={PERSON} src="https://example.test/b.jpg" />);
    expect(container.querySelector('.mds-entity-mark-image')?.getAttribute('src')).toBe(
      'https://example.test/b.jpg',
    );
    expect(container.querySelector('.mds-entity-mark-initial')).toBeNull();
  });

  it('the badge still rides over a photo mark (أ4 — the badge paints above)', () => {
    const { container } = render(
      <EntityMark value={PERSON} src="https://example.test/p.jpg" tone="done" />,
    );
    expect(container.querySelector('.mds-entity-mark-image')).not.toBeNull();
    expect(container.querySelector('.mds-entity-mark-badge')).not.toBeNull();
    // the failed photo keeps the badge too — the letter and the badge together
    const failed = render(<EntityMark value={PERSON} src="bad" tone="waiting" />);
    fireEvent(failed.container.querySelector('.mds-entity-mark-image')!, new Event('error'));
    expect(failed.container.querySelector('.mds-entity-mark-badge')).not.toBeNull();
    expect(failed.container.querySelector('.mds-entity-mark-initial')).not.toBeNull();
  });

  it('children (the object icon) rest hidden while a photo rides (أ4 priority: src)', () => {
    const { container } = render(
      <EntityMark value={PERSON} src="https://example.test/p.jpg">
        <svg data-testid="fund-icon" />
      </EntityMark>,
    );
    expect(container.querySelector('.mds-entity-mark-image')).not.toBeNull();
    expect(container.querySelector('[data-testid="fund-icon"]')).toBeNull();
  });

  it('withImage joined the states list (أ4)', () => {
    expect(EntityMarkStates).toContain('withImage');
    expect(EntityMarkStates).not.toContain('withImageRule');
  });

  it('R3/11: الحرف ثابت مع مربعه — نسبة من المربع (cqi) لا رمز rem يكبر مع الخط', () => {
    const css = readFileSync(join(__dirname, 'EntityMark.css'), 'utf8');
    const root = css.split('.mds-entity-mark {')[1]?.split('\n}')[0] ?? '';
    expect(root).toMatch(/container-type:\s*size/);
    for (const size of ['sm', 'md', 'lg']) {
      const block = css.split(`.mds-entity-mark--${size} .mds-entity-mark-initial {`)[1]?.split('}')[0] ?? '';
      expect(block).toMatch(/font-size:\s*[\d.]+cqi/);
      expect(block).not.toContain('rem');
    }
  });

  it('إصلاح 12: شارة الكاميرا تُرسم مع camera فقط — Camera Bold 14 (ACCOUNT-PANEL-1.0 §4.2)', () => {
    const { container } = render(<EntityMark value={PERSON} size="lg" camera />);
    const badge = container.querySelector('.mds-entity-mark-camera') as HTMLElement | null;
    expect(badge).not.toBeNull();
    // Camera Bold 14 rides the badge (the approved model's path weight).
    expect(badge?.querySelector('svg[width="14"]')).not.toBeNull();
    // Without the flag nothing renders.
    const plain = render(<EntityMark value={PERSON} size="lg" />);
    expect(plain.container.querySelector('.mds-entity-mark-camera')).toBeNull();
  });

  it('إصلاح 12: الشارة بزاوية النهاية السفلى، بارزة بقدر التداخل فقط — والحجم من الرموز بلا px خام', () => {
    const css = readFileSync(join(__dirname, 'EntityMark.css'), 'utf8');
    const block = css.split('.mds-entity-mark-camera')[1]?.split('\n}')[0] ?? '';
    // The END corner (the start corner is the verification badge's).
    expect(block).toContain('inset-inline-end');
    // Pokes OUT by exactly the overlap token — a negative calc, not raw px.
    expect(block).toMatch(/bottom:\s*calc\(-1 \* var\(--mds-size-entity-badge-overlap\)\)/);
    expect(block).toMatch(/inset-inline-end:\s*calc\(-1 \* var\(--mds-size-entity-badge-overlap\)\)/);
    // 26 composed from tokens (entity-badge + 2×overlap), never written raw.
    expect(block).toMatch(/width:\s*calc\(var\(--mds-size-entity-badge\) \+ 2 \* var\(--mds-size-entity-badge-overlap\)\)/);
    expect(block).toContain('border: var(--mds-border-hairline) solid var(--mds-color-surface-edge)');
    expect(block).toContain('background-color: var(--mds-color-surface)');
    expect(block).toContain('color: var(--mds-color-text-primary)');
  });
});

