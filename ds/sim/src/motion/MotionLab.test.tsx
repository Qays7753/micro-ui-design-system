/** نمط الضغط المعتمد (App.test): كل fireEvent يُصفّى بنفسه بين النزول والرفع. */
async function press(el: Element) {
  const target = el as HTMLElement;
  fireEvent.pointerDown(target, { pointerId: 1 });
  await act(async () => {});
  fireEvent.pointerUp(target, { pointerId: 1 });
  await act(async () => {});
}

/**
 * اختبارات مختبر الحركة وتفضيلاته — PLAN-MOTION M1:
 *  - التفضيلات: وضع المقارنة (الملحق/بدون/خفيف)، والإبطاء، والذكرى §4.2.
 *  - المختبر: البنية §10 (السرعة، مفاتيح الفرض، صف المرجع بعدّاد الإطارات)،
 *    وصف الورقة التجريبية يفتح ورقة حقيقية.
 */
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { MotionLab } from './lab/MotionLab';
import {
  getMotionPrefs,
  readSavedLight,
  saveTierLight,
  setMotionPrefs,
  useMotionPrefs,
} from './motionPrefs';

function PrefsProbe() {
  const prefs = useMotionPrefs();
  return (
    <span data-testid="mode">{prefs.mode}</span>
  );
}

function LabOpenProbe() {
  const prefs = useMotionPrefs();
  return <span data-testid="lab-open">{String(prefs.labOpen)}</span>;
}

describe('تفضيلات الحركة', () => {
  beforeEach(() => {
    setMotionPrefs({ mode: 'addendum', reducedSim: false, labScale: 1, forcedPaused: false, labOpen: false });
    window.sessionStorage.clear();
  });
  afterEach(() => {
    window.sessionStorage.clear();
  });

  it('الافتراضي: الملحق، بلا إبطاء، والمختبر مغلق', () => {
    expect(getMotionPrefs()).toEqual({
      mode: 'addendum',
      reducedSim: false,
      labScale: 1,
      forcedPaused: false,
      labOpen: false,
    });
  });

  it('التبديل يشعر المشتركين فورًا', () => {
    const { getByTestId } = render(<PrefsProbe />);
    expect(getByTestId('mode').textContent).toBe('addendum');
    act(() => setMotionPrefs({ mode: 'off' }));
    expect(getByTestId('mode').textContent).toBe('off');
    act(() => setMotionPrefs({ mode: 'addendum' }));
  });

  it('ذكرى light بين الجلسات (§4.2): تُقرأ للإصدار نفسه، وتسقط لإصدار آخر', () => {
    expect(readSavedLight()).toBe(false);
    saveTierLight();
    expect(readSavedLight()).toBe(true);
    // إصدار آخر يمسح الذكرى: نكتب يدويًا بإصدار مغاير.
    window.sessionStorage.setItem('ds-motion-tier-light', JSON.stringify({ version: '0.0.1 · 1/1/2025', light: true }));
    expect(readSavedLight()).toBe(false);
  });
});

describe('مختبر الحركة (§10)', () => {
  beforeEach(() => {
    setMotionPrefs({ mode: 'addendum', reducedSim: false, labScale: 1, forcedPaused: false, labOpen: false });
  });

  it('البنية: السرعة الأربع، ومفاتيح الفرض، وصفوف M4 (ح05–ح07، ح12)', () => {
    render(<MotionLab />);
    expect(document.querySelector('[data-sim-motion-lab="open"]')).toBeTruthy();
    expect(screen.getByText('مختبر الحركة')).toBeTruthy();
    expect(document.querySelector('[data-sim-lab-speed="1"]')).toBeTruthy();
    expect(screen.getByText('تقليل الحركة')).toBeTruthy();
    expect(screen.getByText('خفيف (tier=light)')).toBeTruthy();
    expect(screen.getByText('إيقاف مؤقت (paused)')).toBeTruthy();
    expect(document.querySelector('[data-lab-motion="ref-sheet-open"]')).toBeTruthy();
    expect(document.querySelector('[data-lab-motion="sheet-close"]')).toBeTruthy();
    expect(document.querySelector('[data-lab-motion="sheet-drag"]')).toBeTruthy();
    expect(document.querySelector('[data-lab-motion="keyboard-offset"]')).toBeTruthy();
    expect(document.querySelector('[data-lab-motion="value-swap"]')).toBeTruthy();
    expect(document.querySelector('[data-lab-motion="amounts-visibility"]')).toBeTruthy();
    expect(screen.getAllByText('زد').length).toBe(1);
    expect(screen.getAllByText('أنقص').length).toBe(1);
    expect(screen.getAllByText('شغّل').length).toBe(3);
    expect(screen.getByText('لوحة مفاتيح وهمية')).toBeTruthy();
    expect(document.querySelector('[data-lab-kb-bar="rest"]')).toBeTruthy();
  });

  it('صف المرجع يفتح ورقة حقيقية، وزر إغلاق المختبر يعيد labOpen إلى false', async () => {
    setMotionPrefs({ labOpen: true });
    render(
      <>
        <MotionLab />
        <LabOpenProbe />
      </>,
    );
    fireEvent.click(document.querySelector('[data-lab-motion="ref-sheet-open"] .sim-motion-lab__run') as HTMLElement); // زر خام للضغط (onClick)
    await waitFor(() => expect(document.querySelector('.mds-sheet-panel')).toBeTruthy());
    // الإغلاق بزر X الذي يحمل اسم الورقة نفسه (واجهة المكتبة)
    await press(document.querySelector('.mds-sheet .mds-sheet-close button') as HTMLElement);
    await waitFor(() => expect(document.querySelector('.mds-sheet-panel')).toBeFalsy());
    // زر إغلاق المختبر يقلب العلم — الـApp هو من يفرغ الصفحة على الحقيقة.
    await press(screen.getByRole('button', { name: 'إغلاق مختبر الحركة' }));
    await waitFor(() => expect(screen.getByTestId('lab-open').textContent).toBe('false'));
    setMotionPrefs({ labOpen: false });
  });

  it('السرعة تُحدَّث من المقاطع', async () => {
    render(<MotionLab />);
    await press(screen.getByRole('button', { name: '0.5' }));
    await waitFor(() => expect(document.querySelector('[data-sim-lab-speed="0.5"]')).toBeTruthy());
    setMotionPrefs({ labScale: 1 });
  });

  it('ح12 — لوحة المفاتيح الوهمية تنكس المنظور فيصعد الشريط بمدة الخطاف', async () => {
    render(<MotionLab />);
    const bar = document.querySelector('[data-lab-kb-bar]') as HTMLElement;
    expect(bar.getAttribute('data-lab-kb-bar')).toBe('rest');
    expect(bar.style.transform).toBe('');
    // Toggle = role="switch" input — لمسته عبر click (المفتاح input
    // يستجيب للتغيير لا لمس المؤشر).
    fireEvent.click(screen.getByRole('switch', { name: 'لوحة مفاتيح وهمية' }));
    expect(bar.getAttribute('data-lab-kb-bar')).toBe('up');
    expect(bar.style.transform).toBe('translateY(-300px)');
    expect(bar.style.transition).toContain('var(--ds-motion-keyboard)');
    const offset = document.querySelector('[data-lab-kb-offset]');
    expect(offset?.getAttribute('data-lab-kb-offset')).toBe('300');
    fireEvent.click(screen.getByRole('switch', { name: 'لوحة مفاتيح وهمية' }));
    expect(bar.style.transform).toBe('');
  });

  it('ح06 — شغّل الإغلاق يفتح الورقة ثم يغلقها تلقائيًا بعد دخولها', async () => {
    render(<MotionLab />);
    fireEvent.click(document.querySelector('[data-lab-motion="sheet-close"] .sim-motion-lab__run') as HTMLElement);
    await waitFor(() => expect(document.querySelector('.mds-sheet-panel')).toBeTruthy());
    // بعد نافذة الدخول + الهامش (مؤقّت حقيقي ≈520ms): الورقة تُغلق —
    // والمسار الحقيقي عبر transitionend مقاس على المحركين في الفحوص.
    await waitFor(() => expect(document.querySelector('.mds-sheet-panel')).toBeFalsy(), { timeout: 2500 });
  });
});
