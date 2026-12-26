/**
 * اختبارات M11-ج بعد MICRO-R6 (القرار 93) — الفتح وشاشة الأدوار والعرض
 * الحي:
 *  - ت4: بوابة الفتح — open-first عند أول إقلاع (العلم يُسجَّل)،
 *    open-daily بعده، وopen-return بعد 3 أيام من آخر استعمال؛ الطبقة
 *    تُحذف عند onEnd؛ شاشة الأدوار ساكنة تحت الفتح (لا تجمّع — ح34
 *    أُلغيت بما يذكره README micro-r6 القسم 7).
 *  - ت18/ح23: شارة العرض الحية على البطاقة — plenty بلا شارة، قريباً
 *    عند ≤60 دقيقة، انتهى بعدها — بلا عدّاد (كما كانت).
 */
import { act, render } from '@testing-library/react';
import { createRef } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MicroLogo } from '@micro/ds';
import { LogoGate, LONG_ABSENCE_DAYS, openingKindForLaunch } from './logoGate';
import { QuoteExpiry } from '../screens/parts';
import { RoleScreen } from '../shell/RoleScreen';
import { SimProvider } from '../state/store';

/* ── ساعة MicroLogo: إطار كل 16 (نمط اختبار المكوّن نفسه) ────────────── */
let now = 0;
let frames: Map<number, FrameRequestCallback>;
let frameId = 0;

function run(ms: number): void {
  const end = now + ms;
  while (now < end) {
    now += 16;
    const due = [...frames.values()];
    frames.clear();
    act(() => due.forEach((f) => f(now)));
  }
}

beforeEach(() => {
  // الساعة المصطنعة أولاً (تزييف rAF بيدنا بعدها — sinon كان سيبتلعه)،
  // ثم ساعة MicroLogo: إطار كل 16 كما في اختبار المكوّن نفسه.
  vi.useFakeTimers();
  frames = new Map();
  now = 0;
  frameId = 0;
  vi.stubGlobal('requestAnimationFrame', (f: FrameRequestCallback) => {
    frames.set(++frameId, f);
    return frameId;
  });
  vi.stubGlobal('cancelAnimationFrame', (n: number) => frames.delete(n));
  window.localStorage.clear();
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
  window.localStorage.clear();
});

describe('ت4 — بوابة الفتح بعد MICRO-R6', () => {
  it('أول إقلاع: open-first والعلم يُسجَّل — والنوع يومي بعده', () => {
    expect(openingKindForLaunch(false)).toBe('open-first');
    expect(window.localStorage.getItem('micro-sim:arrived')).toBe('1');
    expect(openingKindForLaunch(false)).toBe('open-daily');
    expect(openingKindForLaunch(false)).toBe('open-daily');
  });

  it('«غياب طويل» = 3 أيام من آخر استعمال (لا آخر فتح): الرقم واحد في مكان واحد', () => {
    expect(LONG_ABSENCE_DAYS).toBe(3);
    window.localStorage.setItem('micro-sim:arrived', '1');
    window.localStorage.setItem('micro-sim:last-use-day', '2026-11-27');
    vi.setSystemTime(new Date('2026-11-30T12:00:00'));
    // 3 أيام من آخر استعمال → العودة.
    expect(openingKindForLaunch(false)).toBe('open-return');
    // فتح بارد بلا استعمال: الغياب يبقى (تسجيل الاستعمال من اللمس لا الفتح).
    expect(openingKindForLaunch(false)).toBe('open-return');
  });

  it('الطبقة تُركَّب بحمولتها وتُحذف عند onEnd (open-daily: 635 + الطيران)', () => {
    window.localStorage.setItem('micro-sim:arrived', '1');
    const a = render(
      <SimProvider>
        <LogoGate evaluationOverride={false} />
      </SimProvider>,
    );
    const layer = a.container.querySelector('.mds-micro-logo-opening');
    expect(layer).not.toBeNull();
    // الساكن يظهر مباشرة (صفحة under it تعمل من أول لحظة — الطبقة لا
    // تمسك اللمس: r6 §5).
    expect(layer?.getAttribute('aria-hidden')).toBe('true');
    // open-daily: 635 ثم يطير إلى الهدف — بعد ~1200 إطار منتهية.
    run(200);
    expect(a.container.querySelector('.mds-micro-logo-opening')).not.toBeNull();
    run(1500);
    expect(a.container.querySelector('.mds-micro-logo-opening')).toBeNull();
    a.unmount();
  });

  it('شاشة الأدوار ساكنة: MicroLogo بلا حركة تحت الفتح (لا تجمّع ح34)', () => {
    const a = render(
      <SimProvider>
        <RoleScreen onOpenPanel={() => {}} />
      </SimProvider>,
    );
    const mark = a.container.querySelector('.sim-role__mark .mds-micro-logo') as HTMLElement;
    expect(mark).not.toBeNull();
    expect(mark.getAttribute('data-motion')).toBe('none');
    // لا إطار حركة إطلاقاً: الرمز ساكن من أول لحظة.
    expect(frames.size).toBe(0);
    a.unmount();
  });

  it('حركات الفتح نفسها من المكوّن: مع هدف تنتهي وحدها وتترك الهدف مرئياً', () => {
    for (const motion of ['open-first', 'open-daily', 'open-return'] as const) {
      const target = createRef<HTMLSpanElement>();
      const onEnd = vi.fn();
      const b = render(
        <>
          <span ref={target} />
          <MicroLogo shape="lockup" motion={motion} to={target} onEnd={onEnd} />
        </>,
      );
      run(48);
      // الهدف يُخفى راسمه حتى يصل الرمز إليه (المحرك)، وزره يعمل.
      expect(target.current?.classList.contains('mds-micro-logo--away')).toBe(true);
      run(3200);
      expect(onEnd).toHaveBeenCalledTimes(1);
      expect(onEnd).toHaveBeenCalledWith(motion);
      expect(b.container.querySelector('.mds-micro-logo-opening')).toBeNull();
      expect(target.current?.classList.contains('mds-micro-logo--away')).toBe(false);
      b.unmount();
    }
  });
});

describe('ت18/ح23 — شارة العرض الحية (كما كانت)', () => {
  it('plenty بلا شارة، وقريباً عند ≤60 دقيقة، وانتهى بعدها — بلا عدّاد', () => {
    const a = render(<QuoteExpiry expiresInMinutes={120} />);
    expect(a.container.querySelector('[data-sim-expiry]')).toBeNull();
    // بعد 62 دقيقة: متبقٍ 58 — قريباً.
    act(() => {
      vi.advanceTimersByTime(62 * 60 * 1000);
    });
    const wrap = a.container.querySelector('[data-sim-expiry]');
    expect(wrap?.getAttribute('data-sim-expiry')).toBe('soon-in');
    expect(a.container.querySelector('.sim-expiry__badge')?.textContent).toBe('ينتهي قريباً');
    // بعد 121 دقيقة: انتهى.
    act(() => {
      vi.advanceTimersByTime(59 * 60 * 1000);
    });
    expect(a.container.querySelector('[data-sim-expiry]')?.getAttribute('data-sim-expiry')).toBe('expired-in');
    a.unmount();
  });
});
