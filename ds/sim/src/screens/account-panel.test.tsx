/**
 * account-panel.test — المجموعة 3 (MAIN-SCREENS-1.1 §5): لوحة الحساب
 * الجانبية الحقيقية — رجوع أندرويد يغلقها، وورقة الصورة من العلامة
 * (المالك يرفع، والسائق وجهته D-16 الصادقة)، والخروج يعيد شاشة الأدوار
 * والبيانات تبقى، ومربع الحساب وحده المدخل (5.1).
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { App } from '../App';
import { SimProvider } from '../state/store';

afterEach(cleanup);
beforeEach(async () => {
  window.localStorage.clear();
  window.history.replaceState({}, '');
  await new Promise((r) => setTimeout(r, 25));
});

async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1 });
  fireEvent.pointerUp(target, { pointerId: 1 });
  fireEvent.click(target);
  await act(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
}

/** المالك أولًا ثم يفتح اللوحة من مربع الحساب. */
async function ownerPanel() {
  render(
    <SimProvider>
      <App />
    </SimProvider>,
  );
  await press(screen.getByText('ورشة الياسمين للخياطة'));
  await press(document.querySelector('.mds-project-switcher')!);
  await screen.findByText('مشاريعي');
}

describe('المجموعة 3 — لوحة الحساب (MAIN-SCREENS §5)', () => {
  test('رجوع أندرويد (popstate) يغلق اللوحة', async () => {
    await ownerPanel();
    expect(document.querySelector('.mds-side-panel')).toBeTruthy();
    await act(async () => {
      window.history.pushState({ t: 1 }, '');
      window.dispatchEvent(new PopStateEvent('popstate'));
      await new Promise((r) => setTimeout(r, 60));
    });
    // اللوحة تسقط بعد حركة خروجها (بلا AnimationEvent حقيقي في jsdom
    // تسقط فورًا بالمؤقت الاحتياطي).
    await act(async () => {
      await new Promise((r) => setTimeout(r, 400));
    });
    expect(document.querySelector('.mds-side-panel')).toBeNull();
  });

  test('علامة المالك تفتح ورقة الصورة (صوّر الآن/اختر من الهاتف/احذف الصورة)، وعلامة السائق وجهتها الصادقة D-16', async () => {
    await ownerPanel();
    await press(document.querySelector('.sim-account-mark')!);
    expect(screen.getByText('صوّر الآن')).toBeTruthy();
    expect(screen.getByText('اختر من الهاتف')).toBeTruthy();
    // بلا صورة محفوظة: لا صف حذف
    expect(screen.queryByText('احذف الصورة')).toBeNull();
    // «اختر من الهاتف» يضع الصورة وتظهر ورقة الحذف في الفتح التالي
    await press(screen.getByText('اختر من الهاتف'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 150));
    });
    await press(document.querySelector('.mds-project-switcher')!);
    await screen.findByText('مشاريعي');
    await press(document.querySelector('.sim-account-mark')!);
    expect(screen.getByText('احذف الصورة')).toBeTruthy();
    // السائق: صورته جزء من ملفه — D-16 علامة صادقة لا ورقة رفع
    cleanup();
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('عمر الزعبي'));
    await press(document.querySelector('.mds-project-switcher')!);
    await screen.findByText('سجّل الخروج');
    await press(document.querySelector('.sim-account-mark')!);
    expect(screen.getByText(/D-16/)).toBeTruthy();
    expect(screen.queryByText('صوّر الآن')).toBeNull();
  });

  test('سجّل الخروج يعيد شاشة الأدوار والبيانات تبقى (غيّر الدور يعيدها)', async () => {
    await ownerPanel();
    await press(screen.getByText('سجّل الخروج'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 250));
    });
    // شاشة الأدوار عادت
    expect(screen.getByText('عمر الزعبي')).toBeTruthy();
    // البيانات باقية: العودة للمالك تدخل شاشته الرئيسية نفسها
    await press(screen.getByText('ورشة الياسمين للخياطة'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 250));
    });
    expect(document.querySelector('[data-sim-screen-body="today"]')).toBeTruthy();
  });

  test('الإشعارات في السريعة تقود إلى إعدادات التطبيق (G-05 يسكنها) وتغلق اللوحة مع دخول الصفحة معًا', async () => {
    await ownerPanel();
    await press(screen.getByText('الإشعارات'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 300));
    });
    // صفحة إعدادات التطبيق دخلت (قسم الإشعارات G-05 فيها) واللوحة أُغلقت
    expect(screen.getAllByText('الإشعارات').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('ثبّت Micro على هاتفك')).toBeTruthy();
    expect(document.querySelector('.mds-side-panel')).toBeNull();
    // الرجوع من الصفحة (زر الرجوع الحقيقي) يعود إلى الشاشة الرئيسية لا
    // إلى اللوحة (5.5) — رجعة أندرويد تُفحص في جسر التاريخ بمفرده.
    await press(screen.getByRole('button', { name: 'رجوع إلى مشروعي الآن' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 350));
    });
    expect(document.querySelector('.mds-side-panel')).toBeNull();
    expect(screen.queryByText('ثبّت Micro على هاتفك')).toBeNull();
    expect(document.querySelector('[data-sim-screen-body="today"], [data-sim-screen-body="finance"]')).toBeTruthy();
  });

  test('مربع الحساب يعلن اللوحة (haspopup=dialog) وحالته expanded أثناء فتحها', async () => {
    await ownerPanel();
    const square = document.querySelector('.mds-project-switcher')!;
    expect(square.getAttribute('aria-haspopup')).toBe('dialog');
    expect(square.getAttribute('aria-expanded')).toBe('true');
  });
});
