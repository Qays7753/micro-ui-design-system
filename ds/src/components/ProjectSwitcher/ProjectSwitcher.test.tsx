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

describe('ProjectSwitcher after A13 (the bar box deleted — K4: the panel entry is the menu button)', () => {
  it('the default form carries NO own aria-label and the deleted box leaves no traces', () => {
    const { container } = render(
      <ProjectSwitcher label={NAME} caption={ROLE} locked onPress={() => {}} />,
    );
    const btn = container.querySelector('.mds-project-switcher') as HTMLElement;
    expect(btn.getAttribute('aria-label')).toBeNull();
    expect(container.querySelector('.mds-project-switcher-tile')).toBeNull();
    expect(container.querySelector('.mds-project-switcher-dot')).toBeNull();
    expect(container.querySelector('.mds-project-switcher-caret')).toBeNull();
    const css = readFileSync(join(__dirname, 'ProjectSwitcher.css'), 'utf8');
    expect(css).not.toContain('--bar');
    expect(css).not.toContain('switcher-tile');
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
    expect(sheet).toMatch(/\.mds-project-switcher-caret \{[^}]*transition: transform var\(--mds-motion-duration-xs\)/s);
    expect(sheet).toMatch(/\.mds-project-switcher-caret--open \{[^}]*rotate\(180deg\)/s);
    expect(sheet).toContain('@media (prefers-reduced-motion: reduce)');
  });
});

describe('ProjectSwitcher — جولة المكوّنات (أمر المالك، البند 5): رأس بطاقة الحساب K01/K03', () => {
  it('leading={false}: no mark inside the button (the host draws the 64 photo beside it)', () => {
    const { container } = render(<ProjectSwitcher appearance="panel" leading={false} label="Zman Greens" caption="مها الفايز، مالك" onPress={() => {}} />);
    expect(container.querySelector('.mds-project-switcher-mark')).toBeNull();
    expect(container.querySelector('.mds-project-switcher--no-mark')).not.toBeNull();
    expect(container.querySelector('.mds-project-switcher-name')?.textContent).toBe('Zman Greens');
  });
  it('locked inside the panel form: no caret (nothing opens under the header); target="panel" without the form keeps its caret', () => {
    const { container, rerender } = render(<ProjectSwitcher appearance="panel" locked label="Zman Greens" onPress={() => {}} />);
    expect(container.querySelector('.mds-project-switcher-caret')).toBeNull();
    rerender(<ProjectSwitcher target="panel" locked label="Zman Greens" onPress={() => {}} />);
    expect(container.querySelector('.mds-project-switcher-caret')).not.toBeNull();
    rerender(<ProjectSwitcher appearance="panel" label="Zman Greens" expanded onPress={() => {}} />);
    expect(container.querySelector('.mds-project-switcher-caret--open')).not.toBeNull();
  });
});

describe('R2/14 (جولة الإصلاح 31/12/2026): اسم المشروع في رأس اللسان بسطرين كحد أقصى', () => {
  it('the panel form clamps the name at two lines (MICRO-PANEL-2.0 §2) instead of one ellipsized line', async () => {
    const { readFileSync } = await import('node:fs');
    const { join } = await import('node:path');
    const css = readFileSync(join(__dirname, 'ProjectSwitcher.css'), 'utf8');
    const block = css.split('\n.mds-project-switcher--panel .mds-project-switcher-name {')[1]?.split('}')[0] ?? '';
    expect(block).toContain('-webkit-line-clamp: 2');
    expect(block).toContain('white-space: normal');
  });
});
