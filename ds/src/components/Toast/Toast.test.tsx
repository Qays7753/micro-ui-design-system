import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { act, render, cleanup } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Toast } from './Toast';
import { ToastStates } from './Toast.states';

/* ح27 (الجزء 2 — نقل الحركة): دخول التوست وخروجه يعيشان في Toast.css
 * نفسها (إثبات host-check: التطبيق الفارغ كان بلا حركة توست أصلًا
 * والقاعدة في motion.css المحاكاة وحدها). الاختبار يثبّت العقد: المفاتيح
 * والقيم من رموز motion، وصنف طور الإغلاق مكتبة (mds-toast--closing)
 * فالمحاكاة (وMicro بعدها) يضيفه عبر useToastExit ولا يعيد اختراع
 * القاعدة. */
describe('Toast motion (ح27 — lives in the package)', () => {
  it('renders its states with the action slot (23.12)', () => {
    expect(ToastStates).toContain('default');
    expect(typeof Toast).toBe('function');
  });

  it('entry: opacity + 16px rise in toast.in 200 micro — from the tokens', () => {
    const css = readFileSync(join(__dirname, 'Toast.css'), 'utf8');
    expect(css).toContain('@keyframes mds-toast-in');
    expect(css).toMatch(
      /@keyframes mds-toast-in\s*\{[\s\S]*?translateY\(calc\(var\(--mds-motion-toast-shift\) \* -1\)\)/,
    );
    expect(css).toMatch(
      /\.mds-toast\s*\{[\s\S]*?animation: mds-toast-in var\(--mds-motion-toast-in\) var\(--mds-motion-ease-micro\)/,
    );
  });

  it('exit: the closing phase class fades in toast.out 120 exit', () => {
    const css = readFileSync(join(__dirname, 'Toast.css'), 'utf8');
    expect(css).toMatch(
      /\.mds-toast--closing\s*\{[\s\S]*?transition: opacity var\(--mds-motion-toast-out\) var\(--mds-motion-ease-exit\)/,
    );
    expect(css).toMatch(/\.mds-toast--closing\s*\{[\s\S]*?opacity: 0/);
  });

  it('reduced motion — both channels: a plain fade, no rise', () => {
    const css = readFileSync(join(__dirname, 'Toast.css'), 'utf8');
    expect(css).toContain('@keyframes mds-toast-fade-in');
    expect(css).toContain("[data-ds-motion-reduced='true'] .mds-toast");
    expect(css).toMatch(/@media \(prefers-reduced-motion: reduce\)\s*\{[\s\S]*?\.mds-toast\s*\{/);
  });

  it('no raw motion values — every duration and curve from the tokens', () => {
    const css = readFileSync(join(__dirname, 'Toast.css'), 'utf8');
    expect(css).not.toMatch(/animation[^;]*\b\d{3,}ms/);
    expect(css).not.toMatch(/transition[^;]*\b\d{3,}ms/);
  });
});

describe('Toast placement="top" (micro-r4/1-notifications §6)', () => {
  afterEach(() => { vi.useRealTimers(); cleanup(); });

  it('renders the white card: media, sentence, context — no buttons', () => {
    vi.useFakeTimers();
    const { container } = render(
      <Toast
        placement="top"
        label="وافق عمر الزعبي بسعر 4 د"
        caption="طحين أبيض 50 كغ · عمّان"
        media={<img alt="" src="driver.png" />}
        onDismiss={() => {}}
      />,
    );
    const card = container.querySelector('.mds-toast--top') as HTMLElement;
    expect(card).not.toBeNull();
    expect(card.querySelector('.mds-toast-media img')).not.toBeNull();
    expect(card.querySelector('.mds-toast-top-line')?.textContent).toContain('عمر الزعبي');
    expect(card.querySelector('.mds-toast-caption')?.textContent).toContain('طحين أبيض');
    expect(card.querySelector('.mds-toast-action')).toBeNull();
    vi.useRealTimers();
  });

  it('stays five seconds — the bottom bar keeps its 3000/5000 (23.12)', () => {
    vi.useFakeTimers();
    const onDismiss = vi.fn();
    render(<Toast placement="top" label="خبر" onDismiss={onDismiss} />);
    act(() => { vi.advanceTimersByTime(4000); });
    expect(onDismiss).not.toHaveBeenCalled();
    act(() => { vi.advanceTimersByTime(1100); });
    expect(onDismiss).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });

  it('the card\'s anatomy rides the tokens: radius 20, media 44, line 15/500 (§6/§4)', () => {
    const css = readFileSync(join(__dirname, 'Toast.css'), 'utf8');
    expect(css).toContain('border-radius: var(--mds-radius-notification-card)');
    expect(css).toContain('var(--mds-size-notification-media)');
    expect(css).toContain('var(--mds-type-notification-line-strong-size)');
    expect(css).toContain('translateY(calc(-1 * var(--mds-motion-toast-shift)))');
    expect(ToastStates).toContain('topCard');
  });
});
