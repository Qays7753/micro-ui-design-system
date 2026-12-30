/**
 * ask-placement.test.tsx — مواضع «اسأل مايكرو» للأدوار (بند 8 — أمر
 * المالك 30/12/2026): المالك زره التفاعلي في كل صفحاته؛ والسائق
 * والمورد والمراجع شعار ساكن (BarLogo — بلا ضغط ولا دعوة ولا فقاعة)؛
 * والزائر كما اليوم بلا شيء أصلاً (البند 127).
 *
 * المسح بضغطة حقيقية: كل دور يدخل من شاشة الأدوار ثم يطوف تبويباته
 * واحداً واحداً (المالك خمسة، والسائق أربعة، والمورد ثلاثة، والمراجع
 * أربعة) — والزائر سوقه. وجولة السوق الجديدة (خلف المفتاح): المالك
 * زره، والمورد الشعار الساكن في شريط شاشاتها الفرعية، والزائر بلا شيء.
 *
 * المالك بلا مشروع: حالة لا توجد في المحاكاة (project دائماً مثبت في
 * البذرة reef/yasmine) فلا مسار يستحق اختباراً — مسجل في تقرير الجولة.
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { App } from '../App';

vi.mock('../state/featureFlags', async (importOriginal) => ({
  ...(await importOriginal<Record<string, unknown>>()),
  // جولة السوق الجديدة وحدها مقلوبة هنا (نمط marketNextJourney.test):
  // مواضع «اسأل» في شاشاتها الفرعية (MarketNextTopBar) هي المفحوصة.
  MARKET_NEXT_READY: true,
}));

afterEach(cleanup);
beforeEach(() => {
  window.localStorage.clear();
  window.history.replaceState({}, '');
});

const askCount = () => document.querySelectorAll('[data-ds-check="ask-button"]').length;
const logoCount = () => document.querySelectorAll('[data-ds-check="bar-logo"]').length;

/** ضغط النمط القائم (App.test) وبلاطات QuickActions تحمل التفعيل في
 *  click الأصلي (نمط marketNextJourney.test) — فالضغطة الثلاثة معاً. */
async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1 });
  fireEvent.pointerUp(target, { pointerId: 1 });
  fireEvent.click(target);
  await act(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
}

async function settle(ms = 420) {
  await act(async () => {
    await new Promise((r) => setTimeout(r, ms));
  });
}

/** دخول الدور من شاشة الأدوار — التطبيق يدخل تبويبه الأول. */
async function enterRole(name: string) {
  render(<App />);
  await press(screen.getByText(name));
  await settle();
}

/** ضغط تبويب من شريط الدور — النص يتسع للشارة (بادئة رقمها). */
async function pressTab(label: string) {
  await press(screen.getAllByRole('tab').find((b) => (b.textContent ?? '').includes(label))!);
  await settle();
}

describe('بند 8 — مواضع «اسأل» للأدوار (أمر المالك 30/12/2026)', () => {
  test('المالك: زره التفاعلي في تبويباته الخمسة — لا شعار ساكن', async () => {
    await enterRole('Zman Greens');
    // التبويب الأول (اليوم/مشروعي الآن)
    expect(askCount()).toBeGreaterThanOrEqual(1);
    expect(logoCount()).toBe(0);
    for (const label of ['المالية', 'الطلبات', 'التوصيل', 'السوق']) {
      await pressTab(label);
      expect(askCount(), `المالك على ${label}`).toBeGreaterThanOrEqual(1);
      expect(logoCount(), `المالك على ${label}`).toBe(0);
    }
  });

  test('السائق: الشعار الساكن في تبويباته الأربعة — لا زر اسأل', async () => {
    await enterRole('عمر الزعبي');
    expect(logoCount()).toBeGreaterThanOrEqual(1);
    expect(askCount()).toBe(0);
    for (const label of ['عملي', 'سجلّي', 'ملفي']) {
      await pressTab(label);
      expect(logoCount(), `السائق على ${label}`).toBeGreaterThanOrEqual(1);
      expect(askCount(), `السائق على ${label}`).toBe(0);
    }
  });

  test('المورد: الشعار الساكن في شاشاته الثلاث — لا زر اسأل', async () => {
    await enterRole('مخبز الأصيل للجملة');
    expect(logoCount()).toBeGreaterThanOrEqual(1);
    expect(askCount()).toBe(0);
    // «المحفوظة» (M-11) شاشة تصفح بشريطها؛ «إعلاناتي» (S-01) شاشة
    // فرعية برأسها — كلاهما بالشعار الساكن.
    await pressTab('المحفوظة');
    expect(logoCount(), 'المورد على المحفوظة').toBeGreaterThanOrEqual(1);
    expect(askCount(), 'المورد على المحفوظة').toBe(0);
    await pressTab('إعلاناتي');
    expect(logoCount(), 'المورد على إعلاناتي').toBeGreaterThanOrEqual(1);
    expect(askCount(), 'المورد على إعلاناتي').toBe(0);
  });

  test('المراجع: الشعار الساكن في تبويباته الأربعة — لا زر اسأل', async () => {
    await enterRole('مراجعة المنصة');
    expect(logoCount()).toBeGreaterThanOrEqual(1);
    expect(askCount()).toBe(0);
    for (const label of ['البلاغات', 'السائقون', 'التوصيل']) {
      await pressTab(label);
      expect(logoCount(), `المراجع على ${label}`).toBeGreaterThanOrEqual(1);
      expect(askCount(), `المراجع على ${label}`).toBe(0);
    }
  });

  test('الزائر كما اليوم: سوقه بلا زر اسأل ولا شعار ساكن', async () => {
    await enterRole('بلا حساب');
    expect(askCount()).toBe(0);
    expect(logoCount()).toBe(0);
    expect(document.querySelector('[data-sim-screen-body="market"]')).not.toBeNull();
  });
});

describe('بند 8 — جولة السوق الجديدة (خلف المفتاح): مواضع شاشاتها الفرعية', () => {
  test('المالك يدخل قسماً: زره التفاعلي في شريط الشاشة الفرعية', async () => {
    await enterRole('Zman Greens');
    await pressTab('السوق');
    await press(screen.getByRole('button', { name: 'التغليف' }));
    await settle();
    // شريط الشاشة الفرعية (MarketNextTopBar): المالك زره التفاعلي
    expect(document.querySelector('.sim-next-topbar [data-ds-check="ask-button"]')).not.toBeNull();
    expect(document.querySelector('.sim-next-topbar [data-ds-check="bar-logo"]')).toBeNull();
  });

  test('المورد يتصفح السوق ويدخل قسماً: الشعار الساكن لا زر اسأل', async () => {
    await enterRole('مخبز الأصيل للجملة');
    await pressTab('السوق');
    await press(screen.getByRole('button', { name: 'التغليف' }));
    await settle();
    // المورد في شاشة قسم من جولة السوق: شعار ساكن — كان زراً تفاعلياً
    // قبل البند 8 (role !== 'guest' وحده)
    expect(document.querySelector('.sim-next-topbar [data-ds-check="bar-logo"]')).not.toBeNull();
    expect(document.querySelector('.sim-next-topbar [data-ds-check="ask-button"]')).toBeNull();
  });

  test('الزائر يدخل قسماً من سوقه: شريطه الفرعي بلا شيء أصلاً', async () => {
    await enterRole('بلا حساب');
    // رئيسية الزائر فيها أقسام السوق — قسم منها يفتح الشاشة الفرعية
    await press(screen.getByRole('button', { name: 'التغليف' }));
    await settle();
    expect(document.querySelector('.sim-next-topbar')).not.toBeNull();
    expect(document.querySelector('.sim-next-topbar [data-ds-check="ask-button"]')).toBeNull();
    expect(document.querySelector('.sim-next-topbar [data-ds-check="bar-logo"]')).toBeNull();
  });
});
