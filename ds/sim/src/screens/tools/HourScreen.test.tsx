/**
 * أدواتي-2 «قيمة ساعة عملك» — الشاشة الحية على قالب §3: معيار 37
 * (300 و20 و5 ⇒ «3.000 د» و«100 ساعة»، والأيام 32 والساعات 0 مرفوضتان)
 * ومعه قواعد القالب: 4 (الحقول تبدأ فارغة)، 5 (الإلزامي الفارغ يمنع
 * النتيجة)، 6 (لا نتيجة قبل «احسب»)، 7 (التركيز على اسم النتيجة بعده)،
 * 8 («نتيجة قديمة» وإعادتها تزيلها)، 9 («ابدأ من جديد» و«تراجع»)،
 * 11 («٧٫٥» ⇒ 7.5)، 12 (ثلاث خانات عبر دالة المكتبة)، 15 (لا
 * SegmentedControl ولا PeriodSwitcher)، وذاكرة الجلسة (بند 6: الخروج
 * والعودة يجد ما كُتب، ولا شيء في تخزين الجهاز).
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { App } from '../../App';
import { SimProvider } from '../../state/store';
import { resetToolMemory } from '../../tools/toolsMemory';
import { DATA_VERSION } from '../../state/storage';

afterEach(cleanup);
beforeEach(() => {
  window.localStorage.clear();
  resetToolMemory();
});

async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1, pointerType: 'touch' });
  fireEvent.pointerUp(target, { pointerId: 1, pointerType: 'touch' });
  fireEvent.click(target);
  await act(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
}

function renderApp() {
  return render(
    <SimProvider>
      <App />
    </SimProvider>,
  );
}

/** الدخول من لوحة المطوّر (لا مدخل ظاهر قبل شاشة «أدواتي»). */
async function openHourTool() {
  cleanup();
  renderApp();
  await act(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
  const badge = document.querySelector('[data-sim-version]')!;
  await act(async () => {
    fireEvent.pointerDown(badge, { pointerId: 1 });
    await new Promise((r) => setTimeout(r, 600));
    fireEvent.pointerUp(badge, { pointerId: 1 });
  });
  const key = screen.getByRole('switch', { name: 'إظهار شريط المطوّر' }) as HTMLInputElement;
  await act(async () => {
    fireEvent.pointerDown(key, { pointerId: 1 });
    fireEvent.pointerUp(key, { pointerId: 1 });
    fireEvent.click(key);
  });
  await act(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
  fireEvent.pointerDown(document.querySelector('.mds-sheet-scrim') ?? document.querySelector('.mds-sheet')!, { pointerId: 2 });
  await act(async () => {
    await new Promise((r) => setTimeout(r, 300));
  });
  await press(screen.getByText('ورشة الياسمين للخياطة'));
  const barBadge = document.querySelector('[data-sim-bar] [data-sim-version]')!;
  await act(async () => {
    fireEvent.pointerDown(barBadge, { pointerId: 1 });
    await new Promise((r) => setTimeout(r, 600));
    fireEvent.pointerUp(barBadge, { pointerId: 1 });
  });
  await press(document.querySelector('[data-sim-open-hour-tool]')!);
  await act(async () => {
    await new Promise((r) => setTimeout(r, 120));
  });
  expect(document.querySelector('[data-sim-screen-body="hourTool"]')).toBeTruthy();
}

function field(label: string): HTMLInputElement {
  return screen.getByLabelText(label) as HTMLInputElement;
}

async function type(label: string, text: string) {
  fireEvent.change(field(label), { target: { value: text } });
  await act(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
}

describe('أدواتي-2 «قيمة ساعة عملك»', () => {
  test('معيار 37: 300 و20 و5 ⇒ «3.000 د» و«100 ساعة» — والأيام 32 والساعات 0 مرفوضتان برسائلهما', async () => {
    await openHourTool();
    // 4: الحقول تبدأ فارغة.
    expect(field('كم تريد مقابل عملك في الشهر؟').value).toBe('');
    expect(field('أيام العمل في الشهر').value).toBe('');
    expect(field('الساعات المنتجة في اليوم').value).toBe('');
    // 6: لا نتيجة ولا «—» قبل «احسب».
    expect(document.querySelector('[data-sim-tool-result]')).toBeNull();
    // 5: الإلزامي الفارغ يمنع النتيجة.
    await press(screen.getByRole('button', { name: 'احسب' }));
    expect(document.querySelector('[data-sim-tool-result]')).toBeNull();
    await type('كم تريد مقابل عملك في الشهر؟', '300');
    await type('أيام العمل في الشهر', '20');
    await type('الساعات المنتجة في اليوم', '5');
    await press(screen.getByRole('button', { name: 'احسب' }));
    const result = document.querySelector('[data-sim-tool-result]')!;
    expect(result.textContent).toContain('قيمة ساعتك التقديرية');
    expect(result.textContent).toContain('3.000');
    expect(result.textContent).toContain('100 ساعة');
    expect(result.textContent).toContain('وقتك فقط، بلا مواد ولا مصاريف');
    // 7: التركيز انتقل إلى اسم النتيجة بعد الحساب.
    expect(document.activeElement?.closest('[data-sim-tool-result-name]')).toBeTruthy();
    // الرفض برسائله: 32 يوماً و0 ساعة — والرقم القديم باقٍ بشارة (3.4).
    await type('أيام العمل في الشهر', '32');
    expect(screen.getByText('اكتب عدداً من 1 إلى 31.')).toBeTruthy();
    await press(screen.getByRole('button', { name: 'احسب' }));
    expect(screen.getByText('نتيجة قديمة')).toBeTruthy();
    expect(document.querySelector('[data-sim-tool-result]')!.textContent).toContain('3.000');
    await type('أيام العمل في الشهر', '20');
    await type('الساعات المنتجة في اليوم', '0');
    await press(screen.getByRole('button', { name: 'احسب' }));
    expect(screen.getByText('اكتب عدداً أكبر من 0 وحتى 24.')).toBeTruthy();
  }, 20000);

  test('معيار 8: تغيير مدخل يُظهر «نتيجة قديمة» والرقم باقٍ — وإعادة القيمة تزيل الشارة', async () => {
    await openHourTool();
    await type('كم تريد مقابل عملك في الشهر؟', '300');
    await type('أيام العمل في الشهر', '20');
    await type('الساعات المنتجة في اليوم', '5');
    await press(screen.getByRole('button', { name: 'احسب' }));
    expect(document.querySelector('[data-sim-tool-result]')!.textContent).toContain('3.000');
    // تغيير مدخل: النتيجة القديمة باقية بشارتها.
    await type('كم تريد مقابل عملك في الشهر؟', '400');
    expect(screen.getByText('نتيجة قديمة')).toBeTruthy();
    expect(document.querySelector('[data-sim-tool-result]')!.textContent).toContain('3.000');
    // إعادة القيمة كما كانت: تعود حديثة بلا شارة.
    await type('كم تريد مقابل عملك في الشهر؟', '300');
    expect(screen.queryByText('نتيجة قديمة')).toBeNull();
    // «احسب» يحدّث الرقم ويزيل الشارة.
    await type('كم تريد مقابل عملك في الشهر؟', '400');
    expect(screen.getByText('نتيجة قديمة')).toBeTruthy();
    await press(screen.getByRole('button', { name: 'احسب' }));
    expect(screen.queryByText('نتيجة قديمة')).toBeNull();
    expect(document.querySelector('[data-sim-tool-result]')!.textContent).toContain('4.000');
  }, 20000);

  test('معيار 9: «ابدأ من جديد» يفرّغ بلا سؤال و«تراجع» يعيد الحقول والنتيجة', async () => {
    await openHourTool();
    await type('كم تريد مقابل عملك في الشهر؟', '300');
    await type('أيام العمل في الشهر', '20');
    await type('الساعات المنتجة في اليوم', '5');
    await press(screen.getByRole('button', { name: 'احسب' }));
    await press(screen.getByText('ابدأ من جديد'));
    expect(field('كم تريد مقابل عملك في الشهر؟').value).toBe('');
    expect(document.querySelector('[data-sim-tool-result]')).toBeNull();
    expect(screen.getByText('فُرّغت الحقول.')).toBeTruthy();
    await press(screen.getByText('تراجع'));
    expect(field('كم تريد مقابل عملك في الشهر؟').value).toBe('300.000');
    expect(document.querySelector('[data-sim-tool-result]')!.textContent).toContain('3.000');
  }, 20000);

  test('معيار 11: «٧٫٥» في الساعات تصير 7.5 — و15: لا SegmentedControl ولا PeriodSwitcher، و12: ثلاث خانات', async () => {
    await openHourTool();
    await type('كم تريد مقابل عملك في الشهر؟', '300');
    await type('أيام العمل في الشهر', '20');
    fireEvent.change(field('الساعات المنتجة في اليوم'), { target: { value: '٧٫٥' } });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 60));
    });
    expect(field('الساعات المنتجة في اليوم').value).toBe('7.5');
    await press(screen.getByRole('button', { name: 'احسب' }));
    // 300 ÷ (20 × 7.5) = 2.000 — بثلاث خانات.
    expect(document.querySelector('[data-sim-tool-result]')!.textContent).toContain('2.000');
    expect(document.querySelector('[data-sim-tool-result]')!.textContent).toContain('150 ساعة');
    expect(document.querySelector('.mds-segmented')).toBeNull();
    expect(document.querySelector('.mds-period-switcher')).toBeNull();
  }, 20000);

  test('بند 6: ما يُكتب يبقى في ذاكرة الجلسة وحدها — الخروج والعودة يجده، ولا شيء في تخزين الجهاز', async () => {
    await openHourTool();
    await type('كم تريد مقابل عملك في الشهر؟', '300');
    await type('أيام العمل في الشهر', '20');
    await type('الساعات المنتجة في اليوم', '5');
    await press(screen.getByRole('button', { name: 'احسب' }));
    // لا شيء من مدخلات الأداة في تخزين الجهاز (المفاتيح المحفوظة كلها
    // للمحاكاة العامة — الشريحة لا تعرف الأداة أصلاً).
    const snapshot = window.localStorage.getItem(`micro-sim:v${DATA_VERSION}`);
    expect(snapshot).not.toContain('"tool-hour"');
    // الخروج والعودة: المدخلات والنتيجة كما تُركا (ذاكرة الجلسة).
    await press(screen.getByRole('button', { name: 'رجوع إلى أدواتي' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 150));
    });
    await openHourTool();
    expect(field('كم تريد مقابل عملك في الشهر؟').value).toBe('300.000');
    expect(field('أيام العمل في الشهر').value).toBe('20');
    expect(document.querySelector('[data-sim-tool-result]')!.textContent).toContain('3.000');
  }, 20000);
});
