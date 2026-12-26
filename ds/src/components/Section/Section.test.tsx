import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ar } from '../../i18n/ar';
import { Section } from './Section';
import { SectionStates } from './Section.states';

const TITLE = ar['title.needsYou'].text;
const ALL = ar['button.all'].text;
const BODY = ar['empty.movements'].text;

describe('Section (BRIEF 9.2, 23.24(16), owner decision 2026-11-25)', () => {
  it('renders the title-section header with a body', () => {
    const { container } = render(
      <Section label={TITLE}>
        <p>{BODY}</p>
      </Section>,
    );
    expect(screen.getByRole('heading', { level: 2 }).textContent).toBe(TITLE);
    expect(container.querySelector('.mds-section-see-all')).toBeNull();
    expect(SectionStates).toContain('default');
  });

  it('renders the count after the title (caption-strong, 8 away)', () => {
    const { container } = render(
      <Section label={TITLE} caption={12}>
        <p>{BODY}</p>
      </Section>,
    );
    const count = container.querySelector('.mds-section-count');
    expect(count?.textContent).toBe('12');
    // NEUTRAL by default (ر-05/ف-ت6, DIAGNOSIS-PHONE #19): the caption-strong
    // number carries no badge anatomy class at rest.
    expect(count?.className).toBe('mds-section-count');
    expect(SectionStates).toContain('withCount');
  });

  it('the count is NEUTRAL by default — caption-strong in text-secondary, no badge anatomy (ر-05/ف-ت6, DIAGNOSIS-PHONE #19)', () => {
    const css = readFileSync(join(__dirname, 'Section.css'), 'utf8');
    // the neutral rule: the caption-strong quartet + text-secondary, and NO
    // background-color / padding / border-radius on the base class
    expect(css).toContain('.mds-section-count {');
    expect(css).toMatch(/\.mds-section-count\s*\{[^}]*--mds-type-caption-strong-font/);
    expect(css).toMatch(/\.mds-section-count\s*\{[^}]*--mds-color-text-secondary/);
    const base = css.match(/\.mds-section-count\s*\{[^}]*\}/)?.[0] ?? '';
    expect(base).not.toContain('background-color');
    expect(base).not.toContain('min-height');
    expect(base).not.toContain('border-radius');
    // the waiting anatomy is OPT-IN — it lives on the modifier, not the base
    expect(css).toContain('.mds-section-count--waiting');
    expect(css).toMatch(/\.mds-section-count--waiting\s*\{[^}]*--mds-color-status-waiting-bg/);
  });

  it('countTone="waiting" opts into the waiting badge anatomy where the composition means «يحتاجك»', () => {
    const { container } = render(
      <Section label={TITLE} caption={3} countTone="waiting">
        <p>{BODY}</p>
      </Section>,
    );
    const count = container.querySelector('.mds-section-count');
    expect(count?.className).toBe('mds-section-count mds-section-count--waiting');
    expect(SectionStates).toContain('waitingCount');
  });

  it('keeps the count a SEPARATE sibling the component decorates with nothing (rule 14: no brackets, no separator dot)', () => {
    const { container } = render(
      <Section label={TITLE} caption={3}>
        <p>{BODY}</p>
      </Section>,
    );
    const title = screen.getByRole('heading', { level: 2 });
    const count = container.querySelector('.mds-section-count') as HTMLElement;
    const text = count.textContent ?? '';
    // separate element, outside the heading, verbatim value
    expect(title.contains(count)).toBe(false);
    expect(text).toBe('3');
    // the component adds no punctuation of its own
    expect(text.startsWith('(')).toBe(false);
    expect(text.includes('·')).toBe(false);
  });

  it('renders the see-all link with the forward icon in a 48 zone (23.24(16))', () => {
    const onSeeAll = vi.fn();
    const { container } = render(
      <Section label={TITLE} caption={3} onPress={onSeeAll}>
        <p>{BODY}</p>
      </Section>,
    );
    const link = screen.getByRole('button', { name: ALL });
    expect(link).not.toBeNull();
    expect(container.querySelector('.mds-section-see-all-icon')).not.toBeNull();
    fireEvent.pointerDown(link);
    fireEvent.pointerUp(link);
    expect(onSeeAll).toHaveBeenCalledTimes(1);
    expect(SectionStates).toContain('withSeeAll');
  });

  it('hides the see-all link for an empty section (owner decision)', () => {
    const onSeeAll = vi.fn();
    render(<Section label={TITLE} onPress={onSeeAll} />);
    expect(screen.queryByRole('button', { name: ALL })).toBeNull();
    expect(SectionStates).toContain('empty');
  });

  it('keeps the three header texts on one baseline (23.24(16))', () => {
    const { container } = render(
      <Section label={TITLE} caption={3} onPress={() => {}}>
        <p>{BODY}</p>
      </Section>,
    );
    const header = container.querySelector('.mds-section-header');
    expect(header).not.toBeNull();
    // Baseline alignment is asserted in CSS (align-items: baseline); the
    // structural assertion here is that all three live in the same header.
    expect(header?.querySelectorAll('.mds-section-title, .mds-section-count, .mds-section-see-all').length).toBe(3);
  });

  it('passes data attributes through (lab hooks)', () => {
    const { container } = render(
      <Section label={TITLE} data-ds-check="section">
        <p>{BODY}</p>
      </Section>,
    );
    expect(container.querySelector('[data-ds-check="section"]')).not.toBeNull();
  });

  it('R3 (DIAGNOSIS #106): a date label («27/11» — a calendar day header, decision 36) isolates its digits LTR', () => {
    const { container } = render(
      <Section label="27/11">
        <p>{BODY}</p>
      </Section>,
    );
    const title = container.querySelector('.mds-section-title');
    const bdi = title?.querySelector('bdi.mds-isolated-value');
    expect(bdi?.getAttribute('dir')).toBe('ltr');
    expect(bdi?.textContent).toBe('27/11');
    expect(title?.textContent).toBe('27/11');
    // a word-only label rides no bdi at all
    const plain = render(
      <Section label={TITLE}>
        <p>{BODY}</p>
      </Section>,
    );
    expect(plain.container.querySelector('.mds-section-title bdi')).toBeNull();
  });
});

describe('142 (مراجعة الهاتف): the section header wraps only on a real deficit', () => {
  it('the header rule carries flex-wrap: wrap — «الكل» drops a line instead of escaping the edge', () => {
    const css = readFileSync(join(__dirname, 'Section.css'), 'utf8');
    // before #142, on 320@200% the latest-ads head's minimum sizes summed
    // to 293 > 288 content (title 150 + count 26 + «الكل» 101 with its
    // touch padding + the two gaps) and the see-all escaped to −5 past
    // the document edge on both engines.
    expect(css).toMatch(/\.mds-section-header\s*\{[^}]*flex-wrap:\s*wrap/s);
  });
});

describe('القرار 79 (MICRO-POLISH-R2 §1): the header end action («حوّل»)', () => {
  it('renders the action button with its own label and icon, riding the see-all anatomy, and fires on press', () => {
    const onAction = vi.fn();
    render(
      <Section
        label="فلوسك"
        action={{ label: 'حوّل', icon: <span data-testid="swap-icon" />, onPress: onAction }}
      >
        <p>{BODY}</p>
      </Section>,
    );
    const btn = screen.getByRole('button', { name: 'حوّل' });
    expect(btn.className).toContain('mds-section-see-all');
    // the action's own icon rides in the icon slot (the «الكل» forward
    // caret is the fallback only)
    expect(btn.querySelector('[data-testid="swap-icon"]')).not.toBeNull();
    expect(btn.querySelector('.mds-section-see-all-icon')?.contains(screen.getByTestId('swap-icon'))).toBe(true);
    fireEvent.pointerDown(btn);
    fireEvent.pointerUp(btn);
    expect(onAction).toHaveBeenCalledTimes(1);
    expect(SectionStates).toContain('withAction');
  });

  it('the action REPLACES «الكل» — one end action per header line, even with onPress also passed', () => {
    const onAction = vi.fn();
    const onSeeAll = vi.fn();
    render(
      <Section
        label="فلوسك"
        caption={3}
        onPress={onSeeAll}
        action={{ label: 'حوّل', onPress: onAction }}
      >
        <p>{BODY}</p>
      </Section>,
    );
    expect(screen.queryByRole('button', { name: ALL })).toBeNull();
    expect(screen.getByRole('button', { name: 'حوّل' })).not.toBeNull();
  });

  it('without an icon the action keeps the see-all forward caret (the slot\'s own default)', () => {
    render(
      <Section label="فلوسك" action={{ label: 'حوّل', onPress: () => {} }}>
        <p>{BODY}</p>
      </Section>,
    );
    const btn = screen.getByRole('button', { name: 'حوّل' });
    expect(btn.querySelector('.mds-section-see-all-icon svg')).not.toBeNull();
  });

  it('the action button stays inside the header on the title\'s line (the anatomy pin: margin-inline-start auto)', () => {
    const css = readFileSync(join(__dirname, 'Section.css'), 'utf8');
    expect(css).toMatch(/\.mds-section-see-all\s*\{[^}]*margin-inline-start:\s*auto/s);
  });
});
