import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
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

  it('إصلاح 13: مقعد الأفعال يقبل الفعلين «عرض» و«تراجع» بفجوة space-4 (أمر المالك 29/12/2026)', () => {
    const css = readFileSync(join(__dirname, 'Toast.css'), 'utf8');
    const block = css.split('.mds-toast-action')[1]?.split('\n}')[0] ?? '';
    expect(block).toContain('display: inline-flex');
    expect(block).toContain('gap: var(--mds-space-4)');
    // مع فعل واحد لا تتغير الصورة: الفجوة بين الأبناء فقط.
    expect(block).not.toContain('margin');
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

describe('micro-r4/1 §6 top — the deleted placement (moved to NotificationBanner)', () => {
  it('no top classes or states remain in the component', () => {
    const css = readFileSync(join(__dirname, 'Toast.css'), 'utf8');
    expect(css).not.toContain('.mds-toast--top');
    expect(css).not.toContain('.mds-toast-media');
    expect(css).not.toContain('.mds-toast-caption');
    expect(ToastStates).not.toContain('topCard');
    expect(ToastStates).not.toContain('topCardWithMedia');
  });
});

