import { render, cleanup, fireEvent, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { EntityMark } from '../EntityMark/index';
import { Money } from '../Money/index';
import { StatusBadge } from '../StatusBadge/index';
import { MoreIcon } from '../../icons';
import { IconButton } from '../IconButton/index';
import { ActionBar } from '../ActionBar/index';
import { ObjectSheet } from './ObjectSheet';
import { ObjectSheetStates } from './ObjectSheet.states';

describe('ObjectSheet (BATCH2-SPECS §1.19)', () => {
  /* conf92 (صفحة الطلب والعنوان): accessibilityLabel اختياري —
   * الاسم المقروء حين يختلف عن العنوان الظاهر. السلوك الافتراضي
   * (بدونه) بلا تغيير: الاسم المقروء هو العنوان نفسه. */
  it('بلا accessibilityLabel: الاسم المقروء هو العنوان (الافتراضي بلا تغيير)', async () => {
    const onDismiss = vi.fn();
    render(<ObjectSheet label="جلسة قياس" value="طلب 1210" onDismiss={onDismiss} />);
    const sheet = document.querySelector('.mds-sheet') as HTMLElement;
    expect(sheet.getAttribute('aria-label')).toBe('جلسة قياس');
    // العنوان الظاهر أيضًا «جلسة قياس» وحده
    expect(document.body.textContent).toContain('جلسة قياس');
  });

  it('مع accessibilityLabel: الاسم المقروء يغلب والعنوان الظاهر كما هو', async () => {
    const onDismiss = vi.fn();
    render(
      <ObjectSheet
        label="جلسة قياس"
        accessibilityLabel="جلسة قياس، طلب 1210"
        value="طلب 1210"
        onDismiss={onDismiss}
      />,
    );
    const sheet = document.querySelector('.mds-sheet') as HTMLElement;
    expect(sheet.getAttribute('aria-label')).toBe('جلسة قياس، طلب 1210');
    // العنوان الظاهر بلا الرقم المكرر
    expect(document.body.textContent).toContain('جلسة قياس');
  });

  afterEach(() => cleanup());

  it('composes Sheet with the structured object header (§1.19-2 part 1)', () => {
    const { container } = render(
      <ObjectSheet
        label="طلب 1175 لسلمى الحوراني"
        leading={<EntityMark size="lg" value="سلمى الحوراني" />}
        value={<Money value="45" size="lg" />}
        trailing={<StatusBadge tone="waiting" label="مجدول" />}
        onDismiss={() => {}}
      >
        <div>body</div>
      </ObjectSheet>,
    );
    const root = container.querySelector('.mds-object-sheet');
    expect(root).not.toBeNull();
    expect(root?.getAttribute('role')).toBe('dialog');
    expect(root?.getAttribute('aria-label')).toBe('طلب 1175 لسلمى الحوراني');
    // The structured header rides the grab zone INSTEAD of the plain
    // chrome title — no duplicated title (the additive Sheet slot).
    expect(container.querySelectorAll('.mds-sheet-title').length).toBe(0);
    const header = container.querySelector('.mds-object-header');
    expect(header).not.toBeNull();
    expect(container.querySelector('.mds-object-header-title')?.textContent).toBe(
      'طلب 1175 لسلمى الحوراني',
    );
    expect(header?.querySelector('.mds-entity-mark')).not.toBeNull();
    expect(header?.querySelector('.mds-money')).not.toBeNull();
    expect(header?.querySelector('.mds-status-badge')).not.toBeNull();
    // The spec's column sequence: the mark, then the title, then the
    // meta row (the figure with the badge after it).
    const seq = Array.from(header?.children ?? []).map((c) =>
      (c as HTMLElement).className,
    );
    expect(seq[0]).toContain('mds-object-header-mark');
    expect(seq[1]).toContain('mds-object-header-title');
    expect(seq[2]).toContain('mds-object-header-meta');
    expect(ObjectSheetStates).toContain('default');
  });

  it('the parts pass as children inside the sheet body (§1.19-2/3)', () => {
    const { container } = render(
      <ObjectSheet label="طلب 1175" onDismiss={() => {}}>
        <div data-testid="track" />
        <ActionBar label="أكمل الطلب" onPress={() => {}} />
      </ObjectSheet>,
    );
    const body = container.querySelector('.mds-sheet-body');
    expect(body?.contains(screen.getByTestId('track'))).toBe(true);
    // Criterion 2: ONE ActionBar, ONE primary button inside it.
    expect(container.querySelectorAll('.mds-action-bar').length).toBe(1);
    expect(container.querySelectorAll('.mds-action-bar .mds-button--primary').length).toBe(1);
  });

  it('criterion 3: NO HeroSurface inside (the CSS/JSX carry none)', () => {
    const css = readFileSync(join(__dirname, 'ObjectSheet.css'), 'utf8');
    const code = readFileSync(join(__dirname, 'ObjectSheet.tsx'), 'utf8');
    expect(css).not.toContain('hero');
    expect(code).not.toContain('HeroSurface');
  });

  it('headerActions forwards to Sheet beside the close (the more button)', () => {
    const { container } = render(
      <ObjectSheet
        label="طلب 1175"
        headerActions={
          <IconButton label="خيارات" onPress={() => {}}>
            <MoreIcon />
          </IconButton>
        }
        onDismiss={() => {}}
      >
        <div>body</div>
      </ObjectSheet>,
    );
    // The actions ride Sheet's own corner slot; the title stays
    // full-width below that corner (the spec's column sequence).
    expect(container.querySelector('.mds-sheet-actions .mds-icon-button')).not.toBeNull();
    const css = readFileSync(join(__dirname, 'ObjectSheet.css'), 'utf8');
    expect(css).not.toContain('mds-object-header-row');
    expect(css).toContain('align-self: stretch');
  });

  it('loading: the header skeleton and two surface skeletons (§1.19-4)', () => {
    const { container } = render(
      <ObjectSheet label="طلب 1175" state="loading" onDismiss={() => {}}>
        <div data-testid="never" />
      </ObjectSheet>,
    );
    const header = container.querySelector('.mds-object-header--loading');
    expect(header?.getAttribute('aria-busy')).toBe('true');
    expect(header?.querySelectorAll('.mds-skeleton').length).toBe(3);
    // Two skeleton surfaces — and the children do not render.
    const surfaces = container.querySelectorAll('.mds-sheet-body .mds-surface');
    expect(surfaces.length).toBe(2);
    surfaces.forEach((s) => expect(s.getAttribute('aria-busy')).toBe('true'));
    expect(screen.queryByTestId('never')).toBeNull();
  });

  it('error: ErrorState alone in the content\'s place (§1.19-4)', () => {
    const onRetry = vi.fn();
    const { container } = render(
      <ObjectSheet label="طلب 1175" state="error" onRetry={onRetry} onDismiss={() => {}}>
        <div data-testid="never" />
      </ObjectSheet>,
    );
    expect(container.querySelector('.mds-error')).not.toBeNull();
    expect(container.querySelector('.mds-object-header')).toBeNull();
    expect(screen.queryByTestId('never')).toBeNull();
    const retry = container.querySelector('button.mds-button');
    expect(retry?.textContent).toContain('أعد المحاولة');
    fireEvent.pointerDown(retry!);
    fireEvent.pointerUp(retry!);
    expect(onRetry).toHaveBeenCalled();
  });

  it('locked: the header STAYS and PermissionNotice replaces the content (§1.19-4)', () => {
    const { container } = render(
      <ObjectSheet label="حركة 440" state="locked" onDismiss={() => {}}>
        <div data-testid="never" />
      </ObjectSheet>,
    );
    expect(container.querySelector('.mds-object-header-title')?.textContent).toBe('حركة 440');
    // Inside a Surface (the Well's composition rule, 23.21).
    const notice = container.querySelector('.mds-permission');
    expect(notice).not.toBeNull();
    expect(notice?.closest('.mds-surface')).not.toBeNull();
    expect(screen.queryByTestId('never')).toBeNull();
  });

  it('the entry fade rides the panel at duration.xs and stops under reduced motion (§1.19-5, A8/F5.6)', () => {
    const css = readFileSync(join(__dirname, 'ObjectSheet.css'), 'utf8');
    expect(css).toContain('animation: mds-object-fade var(--mds-motion-duration-xs)');
    expect(css).toContain('prefers-reduced-motion: reduce');
  });

  it('Escape dismisses through the sheet (the onDismiss contract)', async () => {
    const onDismiss = vi.fn();
    render(<ObjectSheet label="طلب 1175" onDismiss={onDismiss} />);
    fireEvent.keyDown(window, { key: 'Escape' });
    // The exit motion runs first; jsdom has no transitions so the
    // dismiss fires on the scheduler tick.
    await waitFor(() => expect(onDismiss).toHaveBeenCalled());
  });

  it('DIAGNOSIS #15: onClosed is declared on the host and rides the sheet\'s exit — onDismiss first, then onClosed (TypeScript accepts it on ObjectSheet, not only on Sheet)', async () => {
    const onDismiss = vi.fn();
    const onClosed = vi.fn();
    render(
      <ObjectSheet label="طلب 1175" onDismiss={onDismiss} onClosed={onClosed} />,
    );
    fireEvent.keyDown(window, { key: 'Escape' });
    await waitFor(() => {
      expect(onDismiss).toHaveBeenCalledTimes(1);
      expect(onClosed).toHaveBeenCalledTimes(1);
    });
    expect(onDismiss.mock.invocationCallOrder[0]).toBeLessThan(
      onClosed.mock.invocationCallOrder[0],
    );
  });

  it('the meta row and the title clamp are token-styled (سطران)', () => {
    const css = readFileSync(join(__dirname, 'ObjectSheet.css'), 'utf8');
    expect(css).toContain('-webkit-line-clamp: 2');
    expect(css).toContain('gap: var(--mds-space-8)');
    expect(css).toContain('gap: var(--mds-space-12)');
  });
});
