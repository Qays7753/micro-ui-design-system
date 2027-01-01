import { render, cleanup } from '@testing-library/react';
import { describe, expect, it, afterEach } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ar } from '../../i18n/ar';
import { EmptyState } from './EmptyState';
import { EmptyStateStates } from './EmptyState.states';

afterEach(cleanup);

describe('EmptyState (BRIEF 23.7 + 1.7 ت9)', () => {
  it('NO ghost rows — the skeleton preview is gone (ت9: it read as a frozen loading)', () => {
    const { container } = render(<EmptyState label={ar['empty.movements'].text} />);
    expect(container.querySelector('.mds-empty-state-ghosts')).toBeNull();
    expect(container.querySelector('.mds-empty-state-ghost')).toBeNull();
    const css = readFileSync(join(__dirname, 'EmptyState.css'), 'utf8');
    expect(css).not.toContain('mds-empty-state-ghost');
    expect(css).not.toContain('var(--mds-color-skeleton)');
    expect(css).not.toContain('animation');
    expect(EmptyStateStates).toContain('default');
  });

  it('r-lg symmetric surface with content aligned from the START (ت9, out of the 23.1(4) centering list)', () => {
    const css = readFileSync(join(__dirname, 'EmptyState.css'), 'utf8');
    expect(css).toContain('border-radius: var(--mds-radius-lg)');
    const rootBlock = css.slice(css.indexOf('.mds-empty-state {'), css.indexOf('.mds-empty-state-mark'));
    expect(rootBlock).toContain('align-items: flex-start');
    expect(rootBlock).toContain('gap: var(--mds-layout-empty-state-gap)');
    expect(css).toContain('text-align: start');
    /* توسيط الأيقونة داخل دائرة العلامة نفسها (K6) ليس توسيط المحتوى.
       التوسيط الوحيد في الملف هو خيار D04 (align="center")، وليس الافتراضي:
       كل قاعدة توسيط تخصّ صنف الخيار وحده. */
    const rules = css.match(/[^{}]+\{[^{}]*\}/g) ?? [];
    for (const rule of rules) {
      if (!rule.includes('text-align: center')) continue;
      expect(rule.slice(0, rule.indexOf('{'))).toContain('.mds-empty-state--center');
    }
    const { container } = render(<EmptyState label={ar['empty.movements'].text} icon={<span className="fake-icon" />} />);
    expect(container.querySelector('.mds-empty-state--center')).toBeNull();
    expect(container.querySelector('.mds-empty-state-sentence')?.className).toBe('mds-empty-state-sentence');
  });

  it('331 (D04): align="center" — the dashboard centred card: bare grey icon, no mark circle, strong sentence, centred text', () => {
    const { container } = render(
      <EmptyState
        align="center"
        label="سجّل أول عملية بيع، وستظهر مؤشراتك هنا"
        icon={<span className="fake-icon" />}
        trailing={<button type="button">سجّل بيعاً</button>}
      />,
    );
    const root = container.querySelector('.mds-empty-state') as HTMLElement;
    expect(root.classList.contains('mds-empty-state--center')).toBe(true);
    expect(root.classList.contains('mds-empty-state--art')).toBe(false);
    /* الأيقونة عارية بلا دائرة العلامة */
    expect(container.querySelector('.mds-empty-state-mark')).toBeNull();
    const bare = container.querySelector('.mds-empty-state-icon');
    expect(bare).not.toBeNull();
    expect(bare?.getAttribute('aria-hidden')).toBe('true');
    expect(bare?.classList.contains('mds-mark-circle')).toBe(false);
    expect(container.querySelector('.mds-empty-state > *')).toBe(bare);
    /* ترتيب الأجزاء: الأيقونة، ثم الجملة، ثم الزر */
    const parts = [...container.querySelectorAll('.mds-empty-state > *')].map((el) => el.className);
    expect(parts).toEqual(['mds-empty-state-icon', 'mds-empty-state-sentence', 'mds-empty-state-action']);
    const css = readFileSync(join(__dirname, 'EmptyState.css'), 'utf8');
    const block = css.slice(css.indexOf('.mds-empty-state--center {'), css.indexOf('.mds-empty-state-icon {'));
    expect(block).toContain('align-items: center');
    expect(block).toContain('gap: var(--mds-space-12)');
    expect(block).toContain('padding: var(--mds-space-28) var(--mds-space-24)');
    expect(block).toContain('border-radius: var(--mds-radius-money-tile)');
    expect(css).toContain('.mds-empty-state-icon svg');
    expect(css).toContain('var(--mds-size-category-icon)');
    expect(css).toContain('color: var(--mds-color-text-secondary)');
    const sentence = css.slice(css.indexOf('.mds-empty-state--center .mds-empty-state-sentence'));
    expect(sentence).toContain('var(--mds-type-body-strong-size)');
    expect(sentence).toContain('var(--mds-type-body-strong-line)');
    expect(sentence).toContain('var(--mds-type-body-strong-weight)');
    expect(sentence).toContain('text-align: center');
    expect(EmptyStateStates).toContain('center');
    /* الافتراضي يبقى start */
    const plain = render(<EmptyState label="أ" icon={<span className="fake-icon" />} />);
    expect(plain.container.querySelector('.mds-empty-state--center')).toBeNull();
    expect(plain.container.querySelector('.mds-empty-state-mark')).not.toBeNull();
    plain.unmount();
    /* مع art لا أثر للخيار: الشاشة الفارغة كلها شكلها المعتمد */
    const withArt = render(<EmptyState align="center" art={<span />} heading="أ" label="ب" />);
    expect(withArt.container.querySelector('.mds-empty-state--center')).toBeNull();
    expect(withArt.container.querySelector('.mds-empty-state--art')).not.toBeNull();
  });

  it('the ONE sentence rides text-primary (ت9: it is the content, not a caption)', () => {
    const css = readFileSync(join(__dirname, 'EmptyState.css'), 'utf8');
    expect(css).toContain('color: var(--mds-color-text-primary)');
  });

  it('content ≤ 280 (size.empty-state-content-max — ش7: انتقل الاسم إلى size)', () => {
    const css = readFileSync(join(__dirname, 'EmptyState.css'), 'utf8');
    expect(css).toContain('var(--mds-size-empty-state-content-max)');
  });

  it('ONE sentence + ONE optional secondary action', () => {
    const first = render(<EmptyState label={ar['empty.movements'].text} />);
    expect(first.container.querySelectorAll('.mds-empty-state-sentence').length).toBe(1);
    expect(first.container.querySelector('.mds-empty-state-action')).toBeNull();
    first.unmount();
    const second = render(
      <EmptyState label={ar['empty.movements'].text} trailing={<button type="button">A</button>} />,
    );
    expect(second.container.querySelector('.mds-empty-state-action')).not.toBeNull();
    expect(EmptyStateStates).toContain('withAction');
  });

  it('K6 (Decision 48/ت6): the mark — size.empty-mark circle in brand-signal-tint, first element, aria-hidden, icon enforced 24', () => {
    // القرار 48 يحل محل منع «أيقونة في دائرة» (ت9) — العلامة الآن واجبة.
    // ds-dup: تشريح الدائرة نفسه مرة واحدة في base.css (.mds-mark-circle —
    // دائرة القرار 55 نفسها للأقسام)، والعلامة تركبها من صنفيها معًا.
    const baseCss = readFileSync(join(__dirname, '../../base.css'), 'utf8');
    const circle = baseCss.slice(baseCss.indexOf('.mds-mark-circle {'));
    expect(circle).toContain('border-radius: var(--mds-radius-full)');
    expect(circle).toContain('background-color: var(--mds-color-brand-signal-tint)');
    expect(circle).toContain('width: var(--mds-size-empty-mark)');
    expect(circle).toContain('height: var(--mds-size-empty-mark)');
    expect(circle).toContain('color: var(--mds-color-brand-signal-text)');
    const css = readFileSync(join(__dirname, 'EmptyState.css'), 'utf8');
    expect(css).toContain('.mds-empty-state-mark svg');
    expect(css).toContain('var(--mds-size-icon-24)');
    const { container } = render(
      <EmptyState label={ar['empty.movements'].text} icon={<span className="fake-icon" />} />,
    );
    const mark = container.querySelector('.mds-empty-state-mark');
    expect(mark).not.toBeNull();
    expect(mark?.classList.contains('mds-mark-circle')).toBe(true);
    expect(mark?.getAttribute('aria-hidden')).toBe('true');
    const first = container.querySelector('.mds-empty-state > *');
    expect(first).toBe(mark);
    expect(container.querySelector('.mds-empty-state-sentence')).toBeTruthy();
    expect(EmptyStateStates).toContain('withIcon');
  });

  it('K6: بلا icon لا علامة (السطر داخل قسم فيه غيره — W5)', () => {
    const { container } = render(<EmptyState label={ar['empty.movements'].text} />);
    expect(container.querySelector('.mds-empty-state-mark')).toBeNull();
  });
});
