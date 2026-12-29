/**
 * panelSwitchFlag.test.tsx — الجولة 3 البند 10: PROJECT_SWITCH_READY
 * مطفأ على main — بطاقة الحساب في K01 عرضٌ فقط (بلا شيفرون تبديل
 * وبلا ضغط يفتح قائمة المشاريع)، و«أنشئ مشروعاً جديداً» في K03
 * وK07 مخفية. الشاشات لا تُحذف: مسار القياس ‎?panel يرسمها كما هي
 * والاختبار يثبت الحجب بflag مطفأ (لا مدخل مستخدم).
 */
import { render, act, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SimProvider } from '../../state/store';
import { PanelScreen } from './PanelScreens';

describe('PROJECT_SWITCH_READY=false (الجولة 3 البند 10)', () => {
  it('K01: بطاقة الحساب div عرضي بلا شيفرون — والضغط لا يفتح قائمة التبديل', async () => {
    await act(async () => {
      render(<SimProvider><PanelScreen id="k01" /></SimProvider>);
      await new Promise((r) => setTimeout(r, 120));
    });
    const card = document.querySelector('.sim-apanel-account');
    expect(card).toBeTruthy();
    expect(card!.tagName).toBe('DIV');
    expect(card!.querySelector('.sim-apanel-account-arrow')).toBeNull();
    fireEvent.click(card as HTMLElement);
    await act(async () => { await new Promise((r) => setTimeout(r, 60)); });
    expect(document.querySelector('.sim-apanel-picker')).toBeNull();
    expect(screen.queryByText('أنشئ مشروعاً جديداً')).toBeNull();
  });

  it('K03 القياسية: «أنشئ مشروعاً جديداً» مخفية خلف المفتاح المطفي', async () => {
    await act(async () => {
      render(<SimProvider><PanelScreen id="k03" /></SimProvider>);
      await new Promise((r) => setTimeout(r, 120));
    });
    expect(screen.queryByText('أنشئ مشروعاً جديداً')).toBeNull();
    /* وK07 كذلك */
  });

  it('K07 القياسية: «أنشئ مشروعاً جديداً» مخفية خلف المفتاح المطفي', async () => {
    await act(async () => {
      render(<SimProvider><PanelScreen id="k07" /></SimProvider>);
      await new Promise((r) => setTimeout(r, 120));
    });
    expect(screen.queryByText('أنشئ مشروعاً جديداً')).toBeNull();
  });
});
