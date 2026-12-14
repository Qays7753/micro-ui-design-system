import { render, cleanup } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { PermissionNotice } from './PermissionNotice';
import { PermissionNoticeStates } from './PermissionNotice.states';

describe('PermissionNotice (BATCH2-SPECS §1.22)', () => {
  afterEach(() => cleanup());

  it('renders the Well with the locked icon 20 and the sentence (§1.22-2)', () => {
    const { container } = render(<PermissionNotice />);
    const root = container.querySelector('.mds-permission');
    expect(root).not.toBeNull();
    // The Well of the anatomy: well fill + padding + the nested radius.
    expect(root?.className).not.toContain('mds-well');
    const css = readFileSync(join(__dirname, 'PermissionNotice.css'), 'utf8');
    expect(css).toContain('var(--mds-color-surface-well)');
    expect(css).toContain('var(--mds-layout-well-padding)');
    expect(css).toContain('var(--mds-radius-sm)');
    // The icon and the sentence.
    expect(container.querySelector('.mds-permission-icon svg')).not.toBeNull();
    expect(container.querySelector('.mds-permission-sentence')?.textContent).toBe(
      'هذا خارج صلاحياتك في هذا المشروع.',
    );
    expect(PermissionNoticeStates).toContain('default');
  });

  it('the sentence comes from the dictionary (§1.22-8)', () => {
    const { container } = render(<PermissionNotice />);
    expect(container.querySelector('.mds-permission-sentence')?.textContent).toBe(
      'هذا خارج صلاحياتك في هذا المشروع.',
    );
  });

  it('the app overrides the sentence through label (the domain names what is blocked)', () => {
    const { container } = render(<PermissionNotice label="المالية خارج صلاحيات دورك." />);
    expect(container.querySelector('.mds-permission-sentence')?.textContent).toBe(
      'المالية خارج صلاحيات دورك.',
    );
  });

  it('NO button and no interactive element (§1.22-2: بلا زر)', () => {
    const { container } = render(<PermissionNotice />);
    expect(container.querySelector('button')).toBeNull();
    expect(container.querySelector('[role="button"]')).toBeNull();
    expect(container.querySelector('a')).toBeNull();
  });

  it('NO danger color anywhere (criterion 1)', () => {
    const css = readFileSync(join(__dirname, 'PermissionNotice.css'), 'utf8');
    expect(css).not.toContain('status-problem');
    expect(css).not.toContain('danger');
    expect(css).toContain('color: var(--mds-color-text-secondary)');
  });

  it('the sentence is plain text — no announcement (§1.22-7)', () => {
    const { container } = render(<PermissionNotice />);
    const root = container.querySelector('.mds-permission')!;
    expect(root.getAttribute('role')).toBeNull();
    expect(root.getAttribute('aria-live')).toBeNull();
    const sentence = container.querySelector('.mds-permission-sentence')!;
    expect(sentence.tagName).toBe('P');
    expect(sentence.getAttribute('role')).toBeNull();
    expect(sentence.getAttribute('aria-live')).toBeNull();
  });

  it('NO motion at all (§1.22-5)', () => {
    const css = readFileSync(join(__dirname, 'PermissionNotice.css'), 'utf8');
    expect(css).not.toContain('animation');
    expect(css).not.toContain('transition');
    expect(css).not.toContain('@keyframes');
  });

  it('the icon and the sentence both ride text-secondary; the icon can be replaced', () => {
    const css = readFileSync(join(__dirname, 'PermissionNotice.css'), 'utf8');
    const iconBlock = css.split('.mds-permission-icon')[1]?.split('}')[0] ?? '';
    expect(iconBlock).toContain('var(--mds-color-text-secondary)');
    const { container } = render(
      <PermissionNotice leading={<span data-testid="mark">◆</span>} />,
    );
    expect(container.querySelector('[data-testid="mark"]')).not.toBeNull();
  });

  it('the icon-to-sentence gap is the 8 token (§1.22-2: ثم 8)', () => {
    const css = readFileSync(join(__dirname, 'PermissionNotice.css'), 'utf8');
    expect(css).toContain('gap: var(--mds-space-8)');
  });

  it('the sentence breaks at 200% instead of overflowing (§1.22-6)', () => {
    const css = readFileSync(join(__dirname, 'PermissionNotice.css'), 'utf8');
    expect(css).toContain('overflow-wrap: break-word');
  });
});
