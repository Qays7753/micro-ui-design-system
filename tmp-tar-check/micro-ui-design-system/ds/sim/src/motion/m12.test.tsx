/**
 * اختبارات M12 — المرور على المستويات (الملحق §3.9):
 *  - تقليل الحركة يتقدم على كل مستوى: الاستماع انفصال ثابت 8 وحدات بلا
 *    تحويل حي، والتجمّع بلا حركة أركان (التلاشٍ sm من CSS)، وطبقة
 *    الوصول تحت الخفيف تلاشٍ xs فقط (لا انفصال ولا طيران).
 *  - flipRows تحت الخفيف/تقليل الحركة لا يقلب (تلاشٍ فقط — §3.9).
 */
import { act, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MicroSymbol } from './MicroSymbol';
import { SymbolArrivalGate, arrivalKindForLaunch } from './arrivalGate';
import { SimProvider } from '../state/store';
import { Surface } from '@micro/ds';

beforeEach(() => {
  vi.useFakeTimers();
  document.documentElement.removeAttribute('data-ds-motion-reduced');
  document.documentElement.removeAttribute('data-ds-motion-tier');
  window.localStorage.clear();
});

afterEach(() => {
  vi.useRealTimers();
  document.documentElement.removeAttribute('data-ds-motion-reduced');
  document.documentElement.removeAttribute('data-ds-motion-tier');
  window.localStorage.clear();
});

describe('تقليل الحركة — الرمز (§3.9)', () => {
  it('الاستماع: انفصال ثابت 8 وحدات بلا transition — والمستوى لا يغيّره', () => {
    document.documentElement.setAttribute('data-ds-motion-reduced', 'true');
    const a = render(<MicroSymbol size={96} motion="listen" level={1} />);
    const mod = a.container.querySelector('.ds-m') as HTMLElement;
    expect(mod.style.transform).toBe('translateY(-8px)');
    expect(mod.style.transition).toBe('');
    // المستوى يصفَر: الثبات نفسه (لا تنعيم تحت تقليل الحركة).
    const b = render(<MicroSymbol size={96} motion="listen" level={0} />);
    const mod2 = b.container.querySelector('.ds-m') as HTMLElement;
    expect(mod2.style.transform).toBe('translateY(-8px)');
    a.unmount();
    b.unmount();
  });

  it('التجمّع: الأركان بلا حركة inline — والرمز كامل من أول إطار', () => {
    document.documentElement.setAttribute('data-ds-motion-reduced', 'true');
    const a = render(<MicroSymbol size={96} motion="assemble" />);
    const mods = a.container.querySelectorAll('.ds-m');
    expect(mods.length).toBe(4);
    mods.forEach((m) => {
      const el = m as HTMLElement;
      expect(el.style.animation).toBe('');
      expect(el.style.opacity).toBe('');
    });
    a.unmount();
  });

  it('الاستماع الكامل: إزاحة حية بتحويل خطي (المرجع المقابل)', () => {
    const a = render(<MicroSymbol size={96} motion="listen" level={0} />);
    const mod = a.container.querySelector('.ds-m') as HTMLElement;
    expect(mod.style.transition).toContain('linear');
    a.unmount();
  });
});

describe('الخفيف — طبقة الوصول (§3.9)', () => {
  it('tier=light: الطبقة تلاشٍ xs فقط وتنتهي عند ~140 بلا طيران', () => {
    window.localStorage.setItem('micro-sim:arrived', '1'); // handoff
    document.documentElement.setAttribute('data-ds-motion-tier', 'light');
    const a = render(
      <SimProvider>
        <SymbolArrivalGate />
      </SimProvider>,
    );
    act(() => {
      vi.advanceTimersByTime(10);
    });
    const layer = a.container.querySelector('[data-sim-arrival]');
    expect(layer).not.toBeNull();
    // اللمس يمر (الطبقة fade فقط) — والانتهاء عند xs+20.
    act(() => {
      vi.advanceTimersByTime(150);
    });
    expect(a.container.querySelector('[data-sim-arrival]')).toBeNull();
    a.unmount();
  });

  it('الإقلاع بعد light محفوظ: handoff كما هو — والعلم لا يتأثر بالمستوى', () => {
    expect(arrivalKindForLaunch(false)).toBe('first-launch');
    document.documentElement.setAttribute('data-ds-motion-tier', 'light');
    expect(arrivalKindForLaunch(false)).toBe('handoff');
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
