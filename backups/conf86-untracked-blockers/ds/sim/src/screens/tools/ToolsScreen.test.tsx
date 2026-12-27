/**
 * شاشة «أدواتي» ومدخلاها (MICRO-TOOLS-1.0 §2 + قرارات المالك: الاسم
 * «أدواتي» في كل مكان): معيار 1 (صف اللوحة للمالك وحده — لا سائق ولا
 * مورد ولا مراجع)، ومعيار 2 (خمسة صفوف في سطح واحد بترتيب 2.3 ونصوصه
 * حرفياً، بلا TabBar)، ومعيار 3 (الرجوع يعيد إلى الشاشة التي فُتحت منها
 * اللوحة واللوحة مغلقة)، وفتح كل صف أداته والرجوع منه إلى «أدواتي».
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { App } from '../../App';
import { SimProvider } from '../../state/store';

afterEach(cleanup);
beforeEach(async () => {
  window.localStorage.clear();
  window.history.replaceState({}, '');
  await new Promise((r) => setTimeout(r, 25));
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

/** المالك أولاً ثم يفتح لوحة الحساب من زر القائمة. */
async function ownerPanel() {
  renderApp();
  await press(screen.getByText('ورشة الياسمين للخياطة'));
  await press(screen.getByRole('button', { name: 'القائمة' }));
  await screen.findByText('مشاريعي');
}

/** الدخول من صف اللوحة إلى شاشة «أدواتي» — الصف داخل اللوحة تحديداً
 *  (زر البطاقة «أدواتي» ظاهر خلفها على «مشروعي الآن»). */
async function openToolsFromPanel() {
  await ownerPanel();
  await press(document.querySelector('[data-sim-account-tools] .mds-object-row')!);
  await act(async () => {
    await new Promise((r) => setTimeout(r, 200));
  });
  expect(document.querySelector('[data-sim-screen-body="tools"]')).toBeTruthy();
}

/** صفوف 2.3 بترتيبها ونصوصها حرفياً. */
const ROWS: Array<[name: string, caption: string, body: string]> = [
  ['التكلفة والسعر', 'كم يكلفك، وبكم تبيعه', 'pricingTool'],
  ['كم أحتاج أن أبيع؟', 'العدد الذي يغطي مصاريفك', 'quantityTool'],
  ['قيمة ساعة عملك', 'مقابل وقتك في الساعة', 'hourTool'],
  ['نصيب المشروع من فاتورة', 'حين تكون الفاتورة مشتركة', 'shareTool'],
  ['راجع فكرتك', 'خمسة أسئلة قبل البدء', 'ideaTool'],
];

describe('شاشة «أدواتي» ومدخلاها (MICRO-TOOLS-1.0 §2)', () => {
  test('معيار 2: خمسة صفوف في سطح واحد بترتيب 2.3 ونصوصه حرفياً، بلا TabBar — والاسم «أدواتي» لا «أدوات المشروع»', async () => {
    await openToolsFromPanel();
    const list = document.querySelector('[data-sim-tools-list]')!;
    expect(list).toBeTruthy();
    const rows = [...list.querySelectorAll('.mds-object-row')];
    expect(rows.length).toBe(5);
    ROWS.forEach(([name, caption], i) => {
      expect(rows[i]!.textContent).toContain(name);
      expect(rows[i]!.textContent).toContain(caption);
    });
    // بلا TabBar تحتها (معيار 2) — شاشة فرعية.
    expect(document.querySelector('[data-sim-tabbar]')).toBeNull();
    // الاسم المعتمد «أدواتي» في كل مكان: الشريط والصف — لا الاسم القديم.
    expect(screen.getAllByText('أدواتي').length).toBeGreaterThanOrEqual(1);
    expect(document.querySelector('.sim-screen')!.textContent).not.toContain('أدوات المشروع');
  }, 20000);

  test('معيار 3: الرجوع يعيد إلى الشاشة التي فُتحت منها اللوحة، واللوحة مغلقة', async () => {
    await openToolsFromPanel();
    // اللوحة أغلقت مع دخول الشاشة (§2.1: تُغلق اللوحة وتدخل الشاشة معاً).
    expect(document.querySelector('.mds-side-panel')).toBeNull();
    // الرجوع إلى «مشروعي الآن» (الشاشة التي فُتحت منها اللوحة لا اللوحة).
    await press(screen.getByRole('button', { name: 'رجوع إلى مشروعي الآن' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 200));
    });
    expect(document.querySelector('[data-sim-screen-body="today"]')).toBeTruthy();
    expect(document.querySelector('.mds-side-panel')).toBeNull();
  }, 20000);

  test('كل صف يفتح أداته، والرجوع من الأداة يعيد إلى «أدواتي»', async () => {
    await openToolsFromPanel();
    for (const [name, , body] of ROWS) {
      await press(screen.getByText(name));
      await act(async () => {
        await new Promise((r) => setTimeout(r, 200));
      });
      expect(document.querySelector(`[data-sim-screen-body="${body}"]`)).toBeTruthy();
      await press(screen.getByRole('button', { name: 'رجوع إلى أدواتي' }));
      await act(async () => {
        await new Promise((r) => setTimeout(r, 200));
      });
      expect(document.querySelector('[data-sim-screen-body="tools"]')).toBeTruthy();
    }
  }, 20000);

  test('معيار 1: صف «أدواتي» في لوحة المالك وحده — لا سائق ولا مورد ولا مراجع', async () => {
    for (const who of ['عمر الزعبي', 'مخبز الأصيل للجملة', 'مراجعة المنصة']) {
      cleanup();
      renderApp();
      await press(screen.getByText(who));
      await press(screen.getByRole('button', { name: 'القائمة' }));
      await act(async () => {
        await new Promise((r) => setTimeout(r, 200));
      });
      expect(screen.queryByText('أدواتي')).toBeNull();
      cleanup();
    }
  }, 20000);

  test('زرا بطاقة «مبيعات اليوم»: «أدواتي» يفتح الشاشة و«المؤشرات» يفتح اللوحة — والرجوع من كليهما يعيد إلى «مشروعي الآن»', async () => {
    renderApp();
    await press(screen.getByText('ورشة الياسمين للخياطة'));
    // الزران يظهران معاً بعد وصول الشاشتين معاً (قرار المالك في الصورة)
    // — زر البطاقة تحديداً (بلا التباس: لا صف لوحة مفتوحاً هنا).
    const cardBtn = [...document.querySelectorAll('[data-section-kind="now"] button')].find((b) => b.textContent?.includes('أدواتي'))!;
    await press(cardBtn);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 200));
    });
    expect(document.querySelector('[data-sim-screen-body="tools"]')).toBeTruthy();
    await press(screen.getByRole('button', { name: 'رجوع إلى مشروعي الآن' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 200));
    });
    expect(document.querySelector('[data-sim-screen-body="today"]')).toBeTruthy();
    // زر «المؤشرات» يُقرأ للقارئ باسم اللوحة (srLabel في TodayScreen).
    await press(screen.getByRole('button', { name: 'لوحة المؤشرات' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 200));
    });
    // المسار الثاني يفتح اللوحة — رجوعها الظاهر على شاشة الأول حين
    // يصل مدخلها عنده (شريطها بلا backTo بعد — ج4 وصلت بلا مدخل).
    expect(document.querySelector('[data-sim-screen-body="indicators"]')).toBeTruthy();
    // ورجوع النظام يعود إلى «مشروعي الآن» (ui/back يخرج سلسلة الدخول).
    await act(async () => {
      window.history.pushState({ t: 2 }, '');
      window.dispatchEvent(new PopStateEvent('popstate'));
      await new Promise((r) => setTimeout(r, 300));
    });
    expect(document.querySelector('[data-sim-screen-body="today"]')).toBeTruthy();
  }, 20000);
});
