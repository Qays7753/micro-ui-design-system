/**
 * اختبارات ح12 — ActionBar فوق لوحة المفاتيح (useKeyboardOffset):
 *  - الإزاحة بقاعدة الملحق: −(النافذة − المنظور − إزاحته) ولا سالب.
 *  - الصفات: translateY بالسالب وtransition بمدة keyboard من الرموز.
 *  - المصدر الوهمي يُشعر الخطاف فورًا (resize/scroll)، وإلغاء الاستماع
 *    يوقف التحديث.
 *  - المصدر الافتراضي في jsdom (بلا visualViewport) يصفر الإزاحة.
 */
import { act, render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import {
  defaultViewportSource,
  fakeViewportSource,
  keyboardOffsetOf,
  useKeyboardOffset,
  visualViewportSource,
} from './useKeyboardOffset';

function Bar({ source }: { source?: ReturnType<typeof fakeViewportSource> }) {
  const kb = useKeyboardOffset(source);
  return (
    <div
      data-testid="kb-bar"
      style={kb.style}
      data-offset={kb.offsetPx}
    >
      {kb.offsetPx}
    </div>
  );
}

describe('ح12 — useKeyboardOffset', () => {
  it('القاعدة بالأرقام: 800 نافذة و500 منظور → 300، وقراءة مباشرة للحالة', () => {
    const src = fakeViewportSource({ windowH: 800, height: 500 });
    expect(keyboardOffsetOf(src)).toBe(300);
    src.offsetTop = 40;
    expect(keyboardOffsetOf(src)).toBe(260);
    src.height = 900; // أكبر من النافذة — لا سالب
    expect(keyboardOffsetOf(src)).toBe(0);
  });

  it('المصدر الوهمي يُشعر الخطاف: الشريط يصعد translateY(-300) بمدة keyboard', () => {
    const src = fakeViewportSource({ windowH: 800, height: 800 });
    const { getByTestId } = render(<Bar source={src} />);
    const bar = getByTestId('kb-bar');
    expect(bar.getAttribute('data-offset')).toBe('0');
    expect(bar.style.transform).toBe('');
    act(() => {
      src.set({ height: 500 });
    });
    expect(bar.getAttribute('data-offset')).toBe('300');
    expect(bar.style.transform).toBe('translateY(-300px)');
    // المدة والمنحنى من متغيرات الرموز (لا قيمة خام في style).
    expect(bar.style.transition).toContain('var(--ds-motion-keyboard)');
    expect(bar.style.transition).toContain('var(--ds-motion-ease-micro)');
  });

  it('المنظور يصير أكبر من النافذة: التحويل يزول والإزاحة صفر', () => {
    const src = fakeViewportSource({ windowH: 800, height: 500 });
    const { getByTestId } = render(<Bar source={src} />);
    const bar = getByTestId('kb-bar');
    act(() => {
      src.set({ height: 820, offsetTop: 0 });
    });
    expect(bar.getAttribute('data-offset')).toBe('0');
    expect(bar.style.transform).toBe('');
  });

  it('إلغاء الاستماع يوقف التحديث', () => {
    const src = fakeViewportSource({ windowH: 800, height: 800 });
    const { getByTestId, unmount } = render(<Bar source={src} />);
    const bar = getByTestId('kb-bar');
    unmount();
    act(() => {
      src.set({ height: 500 });
    });
    expect(bar.getAttribute('data-offset')).toBe('0');
  });

  it('المصدر الافتراضي في jsdom بلا visualViewport يصفر الإزاحة', () => {
    expect(window.visualViewport).toBeUndefined();
    const src = defaultViewportSource();
    expect(keyboardOffsetOf(src)).toBe(0);
    const { getByTestId } = render(<Bar />);
    expect(getByTestId('kb-bar').getAttribute('data-offset')).toBe('0');
  });

  it('المصدر الحقيقي بلا visualViewport: onChange لا يرمي ويقرأ النافذة', () => {
    const src = visualViewportSource();
    expect(src.windowH).toBe(window.innerHeight);
    let fired = 0;
    const off = src.onChange(() => {
      fired += 1;
    });
    off();
    // بلا visualViewport لا مستمعات أصلًا — الإلغاء أمر لا يرمي.
    expect(fired).toBe(0);
  });
});
