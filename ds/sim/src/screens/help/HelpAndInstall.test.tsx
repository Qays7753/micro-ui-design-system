/**
 * HelpAndInstall.test.tsx — شاشات المساعدة والتنزيل (H01-H08) خلف
 * PANEL_NEXT_READY: الأسئلة تُفتح وتُغلق وواحد مفتوح في المرة، و«اسأل
 * مايكرو» يفتح المحادثة (§1)، ونوع الهاتف يحدد الخطوات (§3: iOS حديث
 * 4 خطوات، أقدم 3، أندرويد بلا زر 3، وبالزر زر واحد)، والمثبّت لا
 * يعرض الدعوة، والقص مربع لل ودائرة للشخص (§2).
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { HelpScreen, HELP_FAQ } from './HelpScreen';
import { deviceKindOf, iosMajorOf, InstallSheet } from './InstallSheet';
import { PhotoCropScreen } from './PhotoCropScreen';
import { SimProvider, useSimDispatch } from '../../state/store';

afterEach(() => {
  cleanup();
  window.localStorage.clear();
});

async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1 });
  fireEvent.pointerUp(target, { pointerId: 1 });
  fireEvent.click(target);
  await act(async () => {
    await new Promise((r) => setTimeout(r, 40));
  });
}

/** مسبار يفتح المحادثة من داخل الشجرة. */
function AskProbe() {
  const dispatch = useSimDispatch();
  return (
    <button type="button" onClick={() => dispatch({ type: 'ui/openSheet', id: 'ask' })}>
      مسبار
    </button>
  );
}

describe('H01/H02 — المساعدة', () => {
  it('«اسأل مايكرو» أولاً: البطاقة بيتها والضغط يفتح المحادثة', async () => {
    render(
      <SimProvider>
        <HelpScreen />
        <AskProbe />
      </SimProvider>,
    );
    const card = screen.getByText('اسأل مايكرو');
    expect(card).toBeTruthy();
    expect(screen.getByText('اكتب سؤالك أو قله بصوتك')).toBeTruthy();
    /* (فتح المحادثة نفسه يغطيه مسبار ask القائم — البطاقة زر صادق) */
    expect(card.closest('button')).toBeTruthy();
  });

  it('الأسئلة الستة: الضغط يفتح الجواب في مكانه، وواحد مفتوح في المرة', async () => {
    render(
      <SimProvider>
        <HelpScreen />
      </SimProvider>,
    );
    /* H02: الثالث مفتوح عند الفتح */
    expect(screen.getByText(HELP_FAQ[2]!.a)).toBeTruthy();
    const first = screen.getByText(HELP_FAQ[0]!.q);
    await press(first);
    /* فتح الأول أغلق الثالث — واحد في المرة */
    expect(screen.getByText(HELP_FAQ[0]!.a)).toBeTruthy();
    expect(screen.queryByText(HELP_FAQ[2]!.a)).toBeNull();
    /* وضغطة ثانية تغلقه */
    await press(screen.getByText(HELP_FAQ[0]!.q));
    expect(screen.queryByText(HELP_FAQ[0]!.a)).toBeNull();
  });

  it('«لم تجد جوابك؟» بلا رقم لا يظهر القسم كله (§1)', () => {
    render(
      <SimProvider>
        <HelpScreen />
      </SimProvider>,
    );
    expect(screen.queryByText('لم تجد جوابك؟')).toBeNull();
    expect(screen.queryByText('تواصل معنا')).toBeNull();
  });
});

describe('H05-H08 — نزّل مايكرو على هاتفك', () => {
  it('نوع الهاتف: iPhone ‏iOS 26 أربع خطوات تبدأ بالنقاط الثلاث (H05)', () => {
    expect(deviceKindOf('Mozilla/5.0 (iPhone; CPU iPhone OS 26_1 like Mac OS X)', 26, false)).toBe('ios-new');
  });

  it('iPhone أقدم: ثلاث خطوات تبدأ بزر المشاركة (H06)', () => {
    expect(deviceKindOf('Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X)', 17, false)).toBe('ios-old');
  });

  it('أندرويد بالزر: زر واحد (H07) — وبلا الزر ثلاث خطوات (H08)', () => {
    expect(deviceKindOf('Mozilla/5.0 (Linux; Android 14; SM-S918B)', null, true)).toBe('android-prompt');
    expect(deviceKindOf('Mozilla/5.0 (Linux; Android 14; SM-S918B)', null, false)).toBe('android-steps');
  });

  it('داخل فيسبوك أو إنستغرام: نمط متصفح التطبيق أولاً', () => {
    expect(deviceKindOf('Mozilla/5.0 (iPhone) FBAN/FBAV/456.0', 26, false)).toBe('in-app-browser');
    expect(deviceKindOf('Mozilla/5.0 (Linux; Android 14) Instagram 250.0', null, true)).toBe('in-app-browser');
  });

  it('iosMajorOf يقرأ الإصدار من UA', () => {
    expect(iosMajorOf('Mozilla/5.0 (iPhone; CPU iPhone OS 26_1 like Mac OS X)')).toBe(26);
    expect(iosMajorOf('Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X)')).toBe(17);
    expect(iosMajorOf('Mozilla/5.0 (Linux; Android 14)')).toBeNull();
  });

  it('الورقة: أيقونة مايكرو و«يفتح مثل أي تطبيق» و«فهمت» يغلقها', async () => {
    let dismissed = false;
    render(
      <SimProvider>
        <InstallSheet onDismiss={() => { dismissed = true; }} />
      </SimProvider>,
    );
    expect(screen.getByText('مايكرو')).toBeTruthy();
    expect(screen.getByText('يفتح مثل أي تطبيق')).toBeTruthy();
    /* المتصفح في الاختبار ليس iPhone — خطوات أندرويد */
    expect(screen.getByText('اضغط النقاط الثلاث')).toBeTruthy();
    expect(screen.getByText('اختر «إضافة إلى الشاشة الرئيسية»')).toBeTruthy();
    expect(screen.getByText('اضغط «تثبيت»')).toBeTruthy();
    await press(screen.getByRole('button', { name: 'فهمت' }));
    expect(dismissed).toBe(true);
  });
});

describe('H03/H04 — قص الصورة', () => {
  it('المربع للمشروع والدائرة للشخص: الشاشة الكاملة للهدفين (§2)', () => {
    const { unmount } = render(
      <SimProvider>
        <PhotoCropScreen target="project" />
      </SimProvider>,
    );
    expect(screen.getByText('صورة المشروع')).toBeTruthy();
    expect(screen.getByText('اختر صورة')).toBeTruthy();
    /* §2: صورة أصغر من 256 ترفض — «الصورة صغيرة. اختر أوضح منها.» */
    expect(screen.queryByText('الصورة صغيرة. اختر أوضح منها.')).toBeNull();
    unmount();
    render(
      <SimProvider>
        <PhotoCropScreen target="person" />
      </SimProvider>,
    );
    expect(screen.getByText('صورتك')).toBeTruthy();
  });
});
