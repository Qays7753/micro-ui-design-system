/**
 * اختبارات M12 بعد MICRO-R6 (القرار 93) — تقليل الحركة والخفيف عبر
 * نسخ المكتبة الحرفية:
 *  - تقليل الحركة (قناة الجهاز — reducedSim يوجه الاستعلام): الدعوة
 *    والساكنات هادئة — invite ساكن في مكانه وonEnd بعد 120 (xs)،
 *    وشاشة الأدوار بلا إطار واحد أصلاً، والفتح open-* ساكن 500 ثم
 *    يتلاشى إلى الصفحة في 300 (r6 §10 جدول البدائل).
 *  - الخفيف (tier=light): نمط الوصول نفسه على السطح الحقيقي — بلا
 *    تحويل قلب FLIP (كما كان).
 *  - موجة VoiceInput: رمزها (motion.brand.listen.update) باقٍ — لم
 *    نتفق على حذفها (r6 §7).
 */
import { act, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { MicroLogo, Surface } from '@micro/ds';
import { MOTION } from './tokens';
import { LogoGate } from './logoGate';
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

/** قناة الجهاز مضبوطة: matchMedia يقول matches=true (كما يفعل reducedSim). */
function setReducedDevice(on: boolean): void {
  const mql = {
    matches: on,
    media: '(prefers-reduced-motion: reduce)',
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    onchange: null,
    dispatchEvent: () => false,
  };
  vi.stubGlobal('matchMedia', () => mql);
}

beforeEach(() => {
  vi.useFakeTimers();
  frames = new Map();
  now = 0;
  frameId = 0;
  vi.stubGlobal('requestAnimationFrame', (f: FrameRequestCallback) => {
    frames.set(++frameId, f);
    return frameId;
  });
  vi.stubGlobal('cancelAnimationFrame', (n: number) => frames.delete(n));
  document.documentElement.removeAttribute('data-ds-motion-reduced');
  document.documentElement.removeAttribute('data-ds-motion-tier');
  window.localStorage.clear();
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
  document.documentElement.removeAttribute('data-ds-motion-reduced');
  document.documentElement.removeAttribute('data-ds-motion-tier');
  window.localStorage.clear();
});

describe('تقليل الحركة — شعار r6 (§10: جدول البدائل)', () => {
  it('invite: ساكن في مكانه وonEnd بعد 120 (xs) — الشكل كالملف', () => {
    setReducedDevice(true);
    const onEnd = vi.fn();
    const a = render(<MicroLogo motion="invite" onEnd={onEnd} />);
    run(60);
    expect(onEnd).not.toHaveBeenCalled();
    run(200);
    expect(onEnd).toHaveBeenCalledTimes(1);
    expect(onEnd).toHaveBeenCalledWith('invite');
    a.unmount();
  });

  it('listen: الخط ثابت حوله والقطع كلها تفتح لونها مع الصوت — لا نبضة حركة', () => {
    setReducedDevice(true);
    const a = render(<MicroLogo motion="listen" level={1} />);
    run(700);
    const ring = a.container.querySelector('.mds-micro-logo-ring') as HTMLElement;
    expect(ring).not.toBeNull();
    // الخط ثابت: شكل مستقر بعد دورة كاملة (لا إطار إضافي يتراكم).
    const before = (a.container.querySelector('[data-piece="0"]') as HTMLElement).getAttribute('d');
    run(700);
    const after = (a.container.querySelector('[data-piece="0"]') as HTMLElement).getAttribute('d');
    expect(after).toBe(before);
    a.unmount();
  });

  it('شاشة الأدوار ساكنة أصلاً: بلا إطار واحد تحت تقليل الحركة', () => {
    setReducedDevice(true);
    const a = render(
      <SimProvider>
        <RoleScreen onOpenPanel={() => {}} />
      </SimProvider>,
    );
    const mark = a.container.querySelector('.sim-role__mark .mds-micro-logo') as HTMLElement;
    expect(mark.getAttribute('data-motion')).toBe('none');
    expect(frames.size).toBe(0);
    a.unmount();
  });

  it('الفتح open-daily: ساكن 500 ثم يتلاشى إلى الصفحة في 300 — بلا طيران', () => {
    setReducedDevice(true);
    window.localStorage.setItem('micro-sim:arrived', '1');
    const a = render(
      <SimProvider>
        <LogoGate evaluationOverride={false} />
      </SimProvider>,
    );
    run(300);
    // ساكن حتى الآن: الطبقة ما زالت ظاهرة بشعارها الثابت.
    expect(a.container.querySelector('.mds-micro-logo-opening')).not.toBeNull();
    run(700);
    // بعد 500+300: انتهى وتلاشى.
    expect(a.container.querySelector('.mds-micro-logo-opening')).toBeNull();
    a.unmount();
  });
});

describe('الخفيف/تقليل الحركة — لا قلب FLIP (§3.9)', () => {
  it('under light: Surface flip لا يكتب تحويلات قلب على الصفوف المتحركة', () => {
    // S-نقل: الغلاف المحلي flipRows حُذف — القاعدة نفسها في سطح
    // المكتبة (ds/src/motion/use-flip-rows: الخفيف وتقليل الحركة
    // تلاشٍ فقط). الاختبار يبقى من المحاكاة على السطح الحقيقي.
    document.documentElement.setAttribute('data-ds-motion-tier', 'light');
    function Rows({ gen }: { gen: string }) {
      return (
        <Surface flip density="list" data-gen={gen}>
          {gen === 'a'
            ? ['x1', 'x2', 'x3'].map((k) => <div key={k} data-flip-key={k}>{k}</div>)
            : ['x1', 'x3'].map((k) => <div key={k} data-flip-key={k}>{k}</div>)}
        </Surface>
      );
    }
    const a = render(<Rows gen="a" />);
    act(() => {
      a.rerender(<Rows gen="b" />);
    });
    const moved = a.container.querySelector('[data-flip-key="x3"]') as HTMLElement;
    // تحت الخفيف: بلا تحويل قلب inline (التلاشٍ يكفي).
    expect(moved.style.transform).toBe('');
    expect(moved.style.transition).toBe('');
    a.unmount();
  });
});

describe('موجة VoiceInput — باقية (r6 §7: «ليست من الشعار، ولم نتفق على حذفها»)', () => {
  it('رمزها motion.brand.listen.update باقٍ في القيم المولدة', () => {
    // دليل القيم: المولَّد من tokens.json — الأسرة كلها كما كانت.
    expect(MOTION.brand.listen.update).toBe(80);
    expect(MOTION.brand.listen.attack).toBe(50);
    expect(MOTION.brand.listen.release).toBe(200);
  });

  it('قناة CSS للموجة تشير إلى الرمز نفسه (52: الشعار نفسه صار الموجة — listen من محرك الشعار)', () => {
    // 52 (أمر المكتبة 2027-01-02): موجة الأعمدة زالت والشعار نفسه صار
    // الموجة — قناة CSS واحدة تبقى: قيم micro-r6 في tokens.css (المصدر
    // الذي يقرأه محرك الشعار)، وVoiceInput.css لم يعد فيه موجة خاصة.
    const css = readFileSync(join(__dirname, '../../../src/tokens/tokens.css'), 'utf8');
    expect(css).toContain('--mds-motion-brand-listen-update: 80ms');
    const voice = readFileSync(join(__dirname, '../../../src/components/VoiceInput/VoiceInput.css'), 'utf8');
    expect(voice).not.toContain('mds-voice-wave');
  });
});
