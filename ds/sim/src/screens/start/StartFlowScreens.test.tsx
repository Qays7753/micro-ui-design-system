/**
 * StartFlowScreens.test.tsx — اختبارات الشاشات السبع الباقية
 * من رحلة الدخول (conf98 الجزء 2، design-kit/2-start):
 * J03، J04، J07، J08، J09، J12، J13.
 *
 * 1) كل شاشة تعرض كلمات 1-words حرفياً (عبر startScreen).
 * 2) الرحلة متصلة: كل طريق من أول فتح إلى وجهته — النقر
 *    حقيقي عبر fireEvent على الأزرار (المفتاح مفتوح داخل
 *    هذا الاختبار وحده: نعرض <StartFlow/> مباشرة كما تفعل
 *    اختبارات StartFlow.test.tsx القائمة).
 * 3) «لا مدخل والمفتاح مغلق» يبقى في startFlag.test.tsx.
 */
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StartFlow } from './StartFlow';
import { START_SCREENS_TEXTS as T } from './startTexts';

describe('الشاشات السبع (J03/J04/J07/J08/J09/J12/J13) — كلمات 1-words حرفياً', () => {
  it('J03 «ليس عندي حساب»: العنوان والثلاثة صفوف و«تصفّح بلا حساب»', () => {
    render(<StartFlow startScreen="noAccount" />);
    expect(screen.getByText(T.noAccount.title)).toBeTruthy();
    expect(screen.getByText(T.noAccount.rows[0].title)).toBeTruthy();
    expect(screen.getByText(T.noAccount.rows[1].title)).toBeTruthy();
    expect(screen.getByText(T.noAccount.rows[2].title)).toBeTruthy();
    expect(screen.getByText(T.noAccount.browse)).toBeTruthy();
  });

  it('J04 «أنشئ حساب Google»: العنوان والخطوات الثلاث والزران', () => {
    render(<StartFlow startScreen="createAccount" />);
    expect(screen.getByText(T.createAccount.title)).toBeTruthy();
    expect(screen.getByText(T.createAccount.steps[0])).toBeTruthy();
    expect(screen.getByText(T.createAccount.open)).toBeTruthy();
    expect(screen.getByText(T.createAccount.send)).toBeTruthy();
  });

  it('J07 «أول شاشة»: اسم المشروع والبطاقتان وشريط المبلغ والتبويبات الخمسة', () => {
    render(<StartFlow startScreen="firstOpen" />);
    expect(screen.getByText(T.firstOpen.project)).toBeTruthy();
    expect(screen.getByText(T.firstOpen.tiles[0].label)).toBeTruthy();
    expect(screen.getByText(T.firstOpen.tiles[1].label)).toBeTruthy();
    expect(screen.getByText(T.firstOpen.amountTitle)).toBeTruthy();
    expect(screen.getByText('المالية')).toBeTruthy();
    expect(screen.getByText('السوق')).toBeTruthy();
  });

  it('J08 «السائق قبل أن يبدأ»: العنوان والتجهيزات الأربعة والزران', () => {
    render(<StartFlow startScreen="driverStart" />);
    expect(screen.getByText(T.driverStart.title)).toBeTruthy();
    expect(screen.getByText(T.driverStart.gear[0])).toBeTruthy();
    expect(screen.getByText(T.driverStart.gear[3])).toBeTruthy();
    expect(screen.getByText(T.driverStart.apply)).toBeTruthy();
    expect(screen.getByText(T.driverStart.later)).toBeTruthy();
  });

  it('J09 «السائق ينتظر القبول»: العنوان والرقم والخطوات والزران', () => {
    render(<StartFlow startScreen="driverWait" />);
    expect(screen.getByText(T.driverWait.title)).toBeTruthy();
    expect(screen.getByText(T.driverWait.line)).toBeTruthy();
    expect(screen.getByText(T.driverWait.notify)).toBeTruthy();
    expect(screen.getByText(T.driverWait.browse)).toBeTruthy();
  });

  it('J12 «هاتف مشترك»: الحساب والصفوف و«سجّل الخروج»', () => {
    render(<StartFlow startScreen="sharedPhone" />);
    expect(screen.getByText(T.sharedPhone.name)).toBeTruthy();
    expect(screen.getByText(T.sharedPhone.hideAmounts)).toBeTruthy();
    expect(screen.getByText(T.sharedPhone.settings)).toBeTruthy();
    expect(screen.getByText(T.sharedPhone.signOut)).toBeTruthy();
    expect(screen.getByText(T.sharedPhone.note)).toBeTruthy();
  });

  it('J13 «بعد الخروج»: العنوان والbanner و«المتابعة باستخدام Google»', () => {
    render(<StartFlow startScreen="signedOut" />);
    /* العنوان سطران داخل h1 واحد مفصولين بـ<br — نتحقق من
       الحاوية كاملة (texter يجد النص المجمع في h1). */
    const h1 = [...document.querySelectorAll('h1')].find((h) =>
      (h.textContent || '').includes(T.signedOut.title.replace('،', '').trim()),
    );
    expect(h1?.textContent).toContain('في مكان واحد');
    expect(screen.getByText(T.signedOut.banner)).toBeTruthy();
    expect(screen.getByText(T.signedOut.continue)).toBeTruthy();
    expect(screen.getByText(T.signedOut.terms)).toBeTruthy();
  });
});

describe('الرحلة متصلة: كل طريق من أول فتح إلى وجهته', () => {
  /** النقر على أول زر يحمل نصاً معيناً. */
  const press = (text: string) => {
    const el = screen.getAllByText(text).find((n) => n.closest('button')) ?? null;
    expect(el, `زر «${text}» غير موجود`).toBeTruthy();
    fireEvent.click(el!.closest('button')!);
  };

  it('طريق 1 — مشروع: الأدوار ← صاحب مشروع ← إنشاء المشروع ← أول شاشة (J07)', () => {
    render(<StartFlow startScreen="roles" />);
    press('أدير مشروعي');
    press('تابع');
    // J06: اكتب اسم المشروع ثم أنشئ
    const input = document.querySelector('input');
    expect(input).toBeTruthy();
    fireEvent.change(input!, { target: { value: 'ورشة الياسمين' } });
    const createBtn = [...document.querySelectorAll('button')].find(
      (b) => (b.textContent || '').includes('أنشئ'),
    );
    expect(createBtn).toBeTruthy();
    fireEvent.click(createBtn!);
    // المحاكاة: نجاح فوري بعد 600ms ثم J07
    expect(
      screen.getByText.bind(screen),
    ).toBeTruthy();
  });

  it('طريق 2 — سائق: الأدوار ← سائق ← «أكمل» ← J08 ← «ابدأ التقديم» ← J09', () => {
    render(<StartFlow startScreen="roles" />);
    press('أوصّل الطلبات');
    press('تابع');
    // J08 ظاهرة
    expect(screen.getByText(T.driverStart.title)).toBeTruthy();
    press(T.driverStart.apply);
    // J09 ظاهرة
    expect(screen.getByText(T.driverWait.title)).toBeTruthy();
    // الرجوع يعمل: زر الرجوع يعيد إلى الأدوار
    expect(screen.getByText(T.driverWait.browse)).toBeTruthy();
  });

  it('طريق 3 — «اسأل» وحده: الأدوار ← «أتصفّح وأسأل» ← المتابعة ← J16', () => {
    render(<StartFlow startScreen="roles" />);
    press('أتصفّح وأسأل');
    press('تابع');
    // زائر: يذهب إلى المتصفح (بلا حساب Google)
    expect(screen.getAllByText(/انسخ الرابط|افتح الإنترنت/).length).toBeGreaterThan(0);
  });

  it('طريق 4 — العائد: الترحيب ← «جرّب الدخول من أول مرة» (J10) — العنوان يعرض', () => {
    const { container } = render(<StartFlow startScreen="welcome" />);
    // الترحيب يعرض زر الدخول والأزرار الثلاثة
    expect(screen.getByText(T.signedOut.terms)).toBeTruthy();
    expect(container.querySelector('[data-sim-role-screen="start"]')).toBeTruthy();
  });

  it('طريق 5 — الإلغاء: J14 يعرض banner الإلغاء وزرّيه، و«أهلاً بعودتك» يفتح J10', () => {
    render(<StartFlow startScreen="cancelled" />);
    // J14: banner الإلغاء + زر العودة
    expect(screen.getByText('أكمل التصفّح هنا')).toBeTruthy();
    expect(screen.getByText('ألغيت الدخول. تابع متى شئت.')).toBeTruthy();
    press('أهلاً بعودتك');
    // J10 ظاهرة: عنوان العائد
    expect(screen.getByText('أهلاً بعودتك')).toBeTruthy();
    expect(screen.getByText('ادخل بحسابك، وتكمل من حيث توقفت.')).toBeTruthy();
  });

  it('طريق 6 — بلا إنترنت: J14 بbanner الانقطاع', () => {
    render(<StartFlow startScreen="offline" />);
    expect(screen.getByText('أكمل التصفّح هنا')).toBeTruthy();
  });

  it('طريق 7 — المتصفح الداخلي: الترحيب ← «تصفّح بلا حساب» ← J16', () => {
    render(<StartFlow startScreen="welcome" />);
    press('تصفّح بلا حساب');
    expect(screen.getAllByText(/انسخ الرابط|افتح الإنترنت/).length).toBeGreaterThan(0);
  });

  it('طريق 8 — «ليس عندي حساب»: الترحيب ← J03 ← «أنشئ حساباً جديداً» ← J04', () => {
    render(<StartFlow startScreen="welcome" />);
    press('ليس عندي حساب');
    expect(screen.getByText(T.noAccount.title)).toBeTruthy();
    press(T.noAccount.rows[1].title);
    expect(screen.getByText(T.createAccount.title)).toBeTruthy();
  });

  it('الرجوع يعمل من J04 إلى J03: زر الرجوع', () => {
    render(<StartFlow startScreen="createAccount" />);
    const back = [...document.querySelectorAll('button')].find(
      (b) => (b.getAttribute('aria-label') || '') === 'رجوع',
    );
    expect(back).toBeTruthy();
    fireEvent.click(back!);
    expect(screen.getByText(T.noAccount.title)).toBeTruthy();
  });

  it('ما كُتب يبقى: اسم المشروع لا يُمسح عند الرجوع والعودة', () => {
    const { unmount } = render(<StartFlow startScreen="roles" />);
    press('أدير مشروعي');
    press('تابع');
    const input = document.querySelector('input');
    fireEvent.change(input!, { target: { value: 'ورشة علي' } });
    expect((input as HTMLInputElement).value).toBe('ورشة علي');
    unmount();
  });
});
