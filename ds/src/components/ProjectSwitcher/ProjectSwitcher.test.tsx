import { render, fireEvent, cleanup } from '@testing-library/react';
import { describe, expect, it, vi, afterEach } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ar } from '../../i18n/ar';
import { ProjectSwitcher } from './ProjectSwitcher';
import { ProjectSwitcherStates } from './ProjectSwitcher.states';

// Lab data words (BRIEF 25) would trip ds-copy's hardcoded-Arabic scan
// in tests; the switcher itself takes any string — non-Arabic ids here.
const NAME = 'P1';
const ROLE = ar['role.owner'].text;

afterEach(cleanup);

describe('ProjectSwitcher (BRIEF 9.1, 23.20)', () => {
  it('renders mark + name + role + caret', () => {
    const { container } = render(
      <ProjectSwitcher label={NAME} caption={ROLE} onPress={() => {}} />,
    );
    expect(container.querySelector('.mds-entity-mark')).not.toBeNull();
    expect(container.querySelector('.mds-project-switcher-name')?.textContent).toBe(NAME);
    expect(container.querySelector('.mds-project-switcher-role')?.textContent).toBe(ROLE);
    expect(container.querySelector('.mds-project-switcher-caret')).not.toBeNull();
    expect(ProjectSwitcherStates).toContain('withCaret');
  });

  it('hides the caret for a single project and role (9.1)', () => {
    const { container } = render(
      <ProjectSwitcher label={NAME} caption={ROLE} locked onPress={() => {}} />,
    );
    expect(container.querySelector('.mds-project-switcher-caret')).toBeNull();
    expect(ProjectSwitcherStates).toContain('singleRoleNoCaret');
  });

  it('the name ellipsizes and never pushes (23.20)', () => {
    const css = readFileSync(join(__dirname, 'ProjectSwitcher.css'), 'utf8');
    expect(css).toContain('text-overflow: ellipsis');
    expect(css).toContain('min-width: 0');
    expect(css).toContain('min-width: var(--mds-size-switcher-min-width)');
  });

  it('the touch target is 48 high (ds-small-screen floor)', () => {
    const css = readFileSync(join(__dirname, 'ProjectSwitcher.css'), 'utf8');
    expect(css).toContain('min-height: var(--mds-size-touch-min)');
  });

  it('fires onPress on tap', () => {
    const onPress = vi.fn();
    const { container } = render(<ProjectSwitcher label={NAME} onPress={onPress} />);
    const btn = container.querySelector('.mds-project-switcher') as HTMLElement;
    fireEvent.pointerDown(btn, { pointerId: 1, clientX: 5, clientY: 5 });
    fireEvent.pointerUp(btn, { pointerId: 1 });
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});

describe('ProjectSwitcher subject and target (ACCOUNT-PANEL-1.0 §ج, أ16)', () => {
  it('subject="person" forwards the photo src to the mark; without it the letter rides', () => {
    const { container, rerender } = render(
      <ProjectSwitcher label={NAME} caption={ROLE} subject="person" src="data:image/svg+xml,p" onPress={() => {}} />,
    );
    const mark = container.querySelector('.mds-entity-mark') as HTMLElement;
    expect(mark.querySelector('img')?.getAttribute('src')).toBe('data:image/svg+xml,p');
    rerender(<ProjectSwitcher label={NAME} caption={ROLE} subject="person" onPress={() => {}} />);
    const mark2 = container.querySelector('.mds-entity-mark') as HTMLElement;
    expect(mark2.querySelector('img')).toBeNull();
    expect(mark2.querySelector('.mds-entity-mark-initial')).not.toBeNull();
    expect(ProjectSwitcherStates).toContain('subjectPerson');
  });

  it('subject="project" (default) never forwards a src — the current behavior exactly', () => {
    const { container } = render(
      <ProjectSwitcher label={NAME} caption={ROLE} src="data:image/svg+xml,x" onPress={() => {}} />,
    );
    expect(container.querySelector('.mds-entity-mark img')).toBeNull();
    expect(container.querySelector('.mds-entity-mark-initial')).not.toBeNull();
  });

  it('target="panel": the caret shows even when locked, with dialog semantics', () => {
    const { container } = render(
      <ProjectSwitcher label={NAME} caption={ROLE} locked target="panel" expanded onPress={() => {}} />,
    );
    const btn = container.querySelector('.mds-project-switcher') as HTMLElement;
    expect(container.querySelector('.mds-project-switcher-caret')).not.toBeNull();
    expect(btn.getAttribute('aria-haspopup')).toBe('dialog');
    expect(btn.getAttribute('aria-expanded')).toBe('true');
    expect(ProjectSwitcherStates).toContain('targetPanel');
  });

  it('target="sheet" (default): locked keeps the caret hidden and no dialog semantics', () => {
    const { container } = render(
      <ProjectSwitcher label={NAME} caption={ROLE} locked onPress={() => {}} />,
    );
    const btn = container.querySelector('.mds-project-switcher') as HTMLElement;
    expect(container.querySelector('.mds-project-switcher-caret')).toBeNull();
    expect(btn.getAttribute('aria-haspopup')).toBeNull();
    expect(btn.getAttribute('aria-expanded')).toBeNull();
  });
});

describe('ProjectSwitcher appearance="bar" (MAIN-SCREENS-1.1 §1.2/§1.5, unit ج3)', () => {
  it('renders the bar tile + mark + two lines, and NO caret (§1.2: «بلا سهم»)', () => {
    const { container } = render(
      <ProjectSwitcher label={NAME} caption={ROLE} appearance="bar" onPress={() => {}} />,
    );
    expect(container.querySelector('.mds-project-switcher-tile')).not.toBeNull();
    expect(container.querySelector('.mds-entity-mark')).not.toBeNull();
    expect(container.querySelector('.mds-project-switcher-name')?.textContent).toBe(NAME);
    expect(container.querySelector('.mds-project-switcher-role')?.textContent).toBe(ROLE);
    expect(container.querySelector('.mds-project-switcher-caret')).toBeNull();
    expect(ProjectSwitcherStates).toContain('barAppearance');
  });

  it('carries the panel-entry aria contract (§1.5) — haspopup dialog + expanded', () => {
    const { container, rerender } = render(
      <ProjectSwitcher label={NAME} caption={ROLE} appearance="bar" onPress={() => {}} />,
    );
    const btn = container.querySelector('.mds-project-switcher') as HTMLElement;
    expect(btn.getAttribute('aria-haspopup')).toBe('dialog');
    expect(btn.getAttribute('aria-expanded')).toBeNull();
    rerender(
      <ProjectSwitcher label={NAME} caption={ROLE} appearance="bar" expanded onPress={() => {}} />,
    );
    expect((btn as HTMLElement).getAttribute('aria-expanded')).toBe('true');
  });

  it('names itself «{line1}، {line2}. الحساب والإعدادات» and the dot adds the other-interface phrase (§1.5)', () => {
    const { container, rerender } = render(
      <ProjectSwitcher label={NAME} caption={ROLE} appearance="bar" onPress={() => {}} />,
    );
    const btn = container.querySelector('.mds-project-switcher') as HTMLElement;
    const plain = ar['account.entryName'].text
      .replaceAll('{line1}', NAME)
      .replaceAll('{line2}', ROLE);
    expect(btn.getAttribute('aria-label')).toBe(plain);
    // without the dot: no dot element at all (§1.2)
    expect(container.querySelector('.mds-project-switcher-dot')).toBeNull();
    rerender(
      <ProjectSwitcher label={NAME} caption={ROLE} appearance="bar" unread onPress={() => {}} />,
    );
    const withDot = ar['account.entryNameUnread'].text.replaceAll('{name}', plain);
    expect((btn as HTMLElement).getAttribute('aria-label')).toBe(withDot);
    expect(container.querySelector('.mds-project-switcher-dot')).not.toBeNull();
    expect(ProjectSwitcherStates).toContain('barUnread');
  });

  it('the default appearance is untouched: no tile, no aria-label, the caret rule intact', () => {
    const { container } = render(
      <ProjectSwitcher label={NAME} caption={ROLE} locked onPress={() => {}} />,
    );
    const btn = container.querySelector('.mds-project-switcher') as HTMLElement;
    expect(container.querySelector('.mds-project-switcher-tile')).toBeNull();
    expect(container.querySelector('.mds-project-switcher-dot')).toBeNull();
    expect(btn.getAttribute('aria-label')).toBeNull();
    expect(btn.getAttribute('aria-haspopup')).toBeNull();
    expect(container.querySelector('.mds-project-switcher-caret')).toBeNull();
  });

  it('the tile is a drawn 40 box inside the 48 touch (§1.1/§1.5): geometry by tokens in the CSS', () => {
    const css = readFileSync(join(__dirname, 'ProjectSwitcher.css'), 'utf8');
    expect(css).toContain('height: var(--mds-size-bar-button)');
    expect(css).toContain('inset-inline: calc((var(--mds-size-touch-min) - var(--mds-size-bar-button)) / 2)');
    expect(css).toContain('box-sizing: border-box');
    expect(css).toContain('border: var(--mds-border-hairline) solid var(--mds-color-surface-edge)');
    expect(css).toContain('border-radius: var(--mds-radius-md)');
    expect(css).toContain('background-color: var(--mds-color-surface-pressed)');
    expect(css).toContain('scale(var(--mds-motion-press-in-scale-surface))');
    expect(css).toContain('min-height: var(--mds-size-touch-min)');
  });

  it('the other-interface dot is drawn from its own tokens (§1.2): size, role, ring, position', () => {
    const css = readFileSync(join(__dirname, 'ProjectSwitcher.css'), 'utf8');
    expect(css).toContain('width: var(--mds-size-dot-unread)');
    expect(css).toContain('background-color: var(--mds-role-dot-unread)');
    expect(css).toContain('box-shadow: 0 0 0 var(--mds-size-dot-unread-ring) var(--mds-color-surface)');
    expect(css).toContain('inset-inline-end: calc(-1 * var(--mds-size-dot-unread-ring))');
  });

  it('the settled DOM never carries the fit measurer — the 200% yield decides out of the flow', () => {
    const { container } = render(
      <ProjectSwitcher label={NAME} caption={ROLE} appearance="bar" onPress={() => {}} />,
    );
    expect(container.querySelector('.mds-project-switcher-measure')).toBeNull();
    expect(container.querySelector('.mds-project-switcher-role')).not.toBeNull();
    expect(ProjectSwitcherStates).toContain('barFont200');
  });

  it('the bar presses on the tile with the wide square\'s own scale (§1.1)', () => {
    const onPress = vi.fn();
    const { container } = render(
      <ProjectSwitcher label={NAME} caption={ROLE} appearance="bar" onPress={onPress} />,
    );
    const btn = container.querySelector('.mds-project-switcher') as HTMLElement;
    fireEvent.pointerDown(btn, { pointerId: 1, clientX: 5, clientY: 5 });
    fireEvent.pointerUp(btn, { pointerId: 1 });
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('the bar\'s text paints ABOVE the positioned tile — never an empty account box (the repair round)', () => {
    const css = readFileSync(join(__dirname, 'ProjectSwitcher.css'), 'utf8');
    // the tile is a positioned layer with a surface fill; a STATIC text
    // column painted under it (the account box rendered empty — no name,
    // no role). IconButton's own discipline (ج2) applies verbatim: the
    // tile is the FIRST positioned child, so positioning the text
    // (a later sibling) wins the paint by tree order.
    const textRule = css.match(
      /\.mds-project-switcher--bar \.mds-project-switcher-text \{[^}]*\}/s,
    )?.[0] ?? '';
    expect(textRule).toContain('position: relative');
    // the tile keeps its own discipline: no z-index of its own, still
    // transparent to pointer events (the box, not the tile, is the hit)
    const tileRule = css.match(/\.mds-project-switcher-tile \{[^}]*\}/s)?.[0] ?? '';
    expect(tileRule).not.toMatch(/z-index/);
    expect(tileRule).toContain('pointer-events: none');
  });
});


describe('ProjectSwitcher K4 — the panel header form (DESIGN-STANDARD-4.0 K4, A4)', () => {
  const css = () => readFileSync(join(__dirname, 'ProjectSwitcher.css'), 'utf8');

  it('the panel form: title-card name, the caret ALWAYS, and the panel-entry aria contract', () => {
    const { container } = render(
      <ProjectSwitcher label="ورشة الياسمين للخياطة" caption="مالك" appearance="panel" target="panel" onPress={() => {}} />,
    );
    const btn = container.querySelector('[data-ds-check="project-switcher"]') as HTMLElement;
    expect(btn.className).toContain('mds-project-switcher--panel');
    const name = btn.querySelector('.mds-project-switcher-name') as HTMLElement;
    expect(name.className).toContain('mds-type-title-card');
    const caret = btn.querySelector('.mds-project-switcher-caret');
    expect(caret).not.toBeNull();
    expect(btn.getAttribute('aria-haspopup')).toBe('dialog');
  });

  it('the caret rotates 180° while the list under the header is open — the xs step', () => {
    const { container, rerender } = render(
      <ProjectSwitcher label="ورشة الياسمين للخياطة" appearance="panel" target="panel" expanded={false} onPress={() => {}} />,
    );
    const caret = container.querySelector('.mds-project-switcher-caret') as SVGElement;
    expect(caret.getAttribute('class')).not.toContain('mds-project-switcher-caret--open');
    rerender(
      <ProjectSwitcher label="ورشة الياسمين للخياطة" appearance="panel" target="panel" expanded onPress={() => {}} />,
    );
    // re-query: the rerender rebuilt the caret node
    const caretOpen = container.querySelector('.mds-project-switcher-caret') as SVGElement;
    expect(caretOpen.getAttribute('class')).toContain('mds-project-switcher-caret--open');
    const sheet = css();
    expect(sheet).toMatch(/\.mds-project-switcher-caret \{[^}]*transition: transform var\(--mds-motion-quick-ms\)/s);
    expect(sheet).toMatch(/\.mds-project-switcher-caret--open \{[^}]*rotate\(180deg\)/s);
    expect(sheet).toContain('@media (prefers-reduced-motion: reduce)');
  });
});
