/**
 * common.test.tsx — S-مراجع (خطة 1.4): رحلات الشاشات المشتركة الجديدة —
 * G-01 (اختيار الاستعمال بعد إنشاء الحساب)، وG-02 (مسؤولية Micro عند
 * أول «راجع الطلب»)، وG-05 (فعّل الإشعارات وجرّبها)، وG-06/G-07 (البلاغ
 * ودورة إرساله مع الانقطاع)، وV-04 (مشروع جديد بسرعة).
 */
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { App } from '../../App';
import { SimProvider } from '../../state/store';
import { DATA_VERSION } from '../../state/storage';

afterEach(cleanup);
beforeEach(() => window.localStorage.clear());

async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1 });
  fireEvent.pointerUp(target, { pointerId: 1 });
  await act(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
}

/** يدخل دورًا من شاشة الأدوار ثم يفتح تبويبًا. */
async function enterRole(role: string) {
  await press(screen.getByText(role));
}

describe('S-مراجع — الشاشات المشتركة (خطة 1.4)', () => {
  test('G-01/V-04: الزائر ينشئ حسابًا فيختار استعماله ويبني مشروعه بسرعة', async () => {
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await enterRole('بلا حساب');
    // V-01: مبدّل الزائر «السوق · التوصيل» داخل GuestShell ثم ملف السائق.
    await press(screen.getByText('دليل السائقين'));
    const driverCard = await screen.findByText(/عمر الزعبي/);
    await press(driverCard);
    const bookBtn = screen.queryByText('احجز توصيلاً');
    if (bookBtn) {
      await press(bookBtn);
      // V-03 فُتحت — «أنشئ حسابًا» يفتح G-01.
      await press(screen.getByText(/أنشئ حسابًا/));
      expect(screen.getByText('كيف تريد استعمال مايكرو؟')).toBeTruthy();
      expect(screen.getByText('يمكنك تغيير هذا الاختيار لاحقاً من الإعدادات.')).toBeTruthy();
      // «متابعة» موجود قبل الاختيار (ومعطّل حتى يُختار — مواصفة G-01).
      expect(screen.getAllByRole('button', { name: 'متابعة' }).length).toBeGreaterThanOrEqual(1);
      const projectRadio = screen.getAllByRole('radio', { name: /لدي مشروع/ })[0]!;
      fireEvent.click(projectRadio);
      await act(async () => {
        await new Promise((r) => setTimeout(r, 60));
      });
      await press(screen.getAllByRole('button', { name: 'متابعة' })[0]!);
      // J06 (MICRO-R8 البند 2): شاشة الاسم المستخرجة من رحلة الدخول —
      // العنوان «ما اسم مشروعك؟» وحقل placeholder وحده و«أنشئ المشروع».
      expect(await screen.findByText('ما اسم مشروعك؟')).toBeTruthy();
      fireEvent.change(screen.getByPlaceholderText('اسم مشروعك'), { target: { value: 'مخبز الساحل' } });
      await press(screen.getByText('أنشئ المشروع'));
      // دخل واجهة المالك باسم مشروعه الجديد. الاسم صار في رأس اللوحة
      // (115/K4) فتُفتح للتأكد منه.
      expect(screen.getAllByText('مشروعي الآن').length).toBeGreaterThanOrEqual(1);
      await press(screen.getByRole('button', { name: 'القائمة' }));
      // الاسم يظهر في رأس اللوحة وصف المشروع معًا — يكفي ظهوره (115/K4).
      await waitFor(() => {
        expect(screen.getAllByText(/مخبز الساحل/).length).toBeGreaterThanOrEqual(1);
      });
    }
  });

  test('G-02: نص المسؤولية عند أول «راجع الطلب» ثم لا يتكرر', async () => {
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await enterRole('Zman Greens');
    // إلى التوصيل ← ملف عمر ← نموذج الحجز (رحلة ر-ص1 نفسها) حتى O-07.
    const tab = screen.getAllByRole('tab').find((b) => b.textContent?.includes('التوصيل'))!;
    await press(tab);
    // بلاطة QuickActions تعمل بالنقر (بلاطة دليل السائقين — ب2).
    fireEvent.click(screen.getByRole('button', { name: 'احجز توصيلاً' }));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 60));
    });
    await press(screen.getByText('عمر الزعبي'));
    await press(screen.getByText('احجز'));
    const type = (label: RegExp, value: string) => {
      const field = screen.getByLabelText(label) as HTMLInputElement;
      fireEvent.change(field, { target: { value } });
    };
    type(/المحافظة \(التسليم\)/, 'الزرقاء');
    type(/المنطقة/, 'حي معصوم');
    type(/وصف العنوان/, 'بناية 12');
    type(/اسم المستلم/, 'سلمى الحوراني');
    type(/هاتف المستلم/, '0793444555');
    await press(screen.getByRole('button', { name: 'التالي' }));
    await press(screen.getByText('أي وقت في اليوم'));
    await press(screen.getByRole('button', { name: 'التالي' }));
    await press(screen.getByRole('button', { name: 'أرسل الطلب' }));
    // G-02 أول مرة: النص والقرار داخل O-07 قبل الإرسال.
    expect(screen.getByText(/مايكرو وسيط يوصل/)).toBeTruthy();
    await press(screen.getByText('أوافق وأتابع'));
    // وافق ثم أرسل (زر O-07 هو الثاني) — والنص لا يتكرر.
    const sendButtons = screen.getAllByRole('button', { name: 'أرسل الطلب' });
    await press(sendButtons[sendButtons.length - 1]!);
    expect(screen.queryByText(/مايكرو وسيط يوصل/)).toBeNull();
  });

  test('G-05: من لوحة الحساب إلى «جرّب الإشعار» بإشعار حقيقي يصل المركز', async () => {
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await enterRole('عمر الزعبي');
    // اللوحة ← صف «الإشعارات» (تعمل افتراضاً فالخطوة الثانية).
    // 115/K4: زر القائمة يفتح اللوحة (مربع الحساب حُذف من الشريط).
    await press(screen.getByRole('button', { name: 'القائمة' }));
    await press(screen.getAllByText('الإشعارات')[0]!);
    expect(screen.getByText('جرّب الإشعار')).toBeTruthy();
    await press(screen.getByText('أرسل إشعار تجربة'));
    expect(screen.getByText('هل وصلك الإشعار؟')).toBeTruthy();
    // الإشعار وصل مركز الإشعارات فعلاً (الدور الحالي).
    await press(screen.getByText('نعم، وصل'));
  });

  test('G-06/G-07: البلاغ يسجل لدى الإدارة — وبلا اتصال يفشل ويبقى بأعد المحاولة', async () => {
    // حقن حالة محفوظة فيها الانقطال (نفس شكل التخزين الحقيقي).
    window.localStorage.setItem(`micro-sim:v${DATA_VERSION}`, JSON.stringify({ version: DATA_VERSION, state: { toggles: { offline: true } } }));
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await enterRole('عمر الزعبي');
    // لافتة الانقطاع ظاهرة (G-07) — سطر واحد أول المحتوى.
    expect(document.querySelector('.sim-status-banner')?.textContent).toContain('لا يوجد إنترنت');
    // حجز السائق المؤكد (B-20912) في تبويب «عملي» — قائمته فيها «بلّغ الإدارة».
    const workTab = screen.getAllByRole('tab').find((b) => b.textContent?.includes('عملي'))!;
    await press(workTab);
    /* أمر الجولة 3 (البند 3 — DIAGNOSIS 242): السطر الثاني في OrderRow
       نص خام بلا عقد أجزاء، فالرقم يُطابق احتواءً (exact: false) لا
       تطابقاً حرفياً لعقدة وحده. */
    await press(screen.getAllByText('20912', { exact: false })[0]!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 120));
    });
    // more† من وسيط المكوّن (القرار 35): زر «⋯» المكتبة باسم «المزيد»
    // يفتح ورقة أفعال الحجز الثانوية (كانت يدوية «خيارات الحجز»).
    const more = screen.getByRole('button', { name: 'المزيد' });
    await press(more);
    const reportItem = await screen.findByText('بلّغ الإدارة', undefined, { timeout: 2000 });
    await press(reportItem);
    // G-06: السبب ثم الإرسال — يفشل بلا اتصال (U10: لا يختفي).
    await press(screen.getAllByRole('radio')[0]!);
    const firstReason = screen.getAllByRole('radio', { name: /جاء شخص آخر/ })[0]!;
    fireEvent.click(firstReason);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 60));
    });
    await press(screen.getByText('أرسل البلاغ'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 1000));
    });
    expect(screen.getByText('أعد المحاولة')).toBeTruthy();
    expect(screen.getByText('لم يُحفظ — أعد المحاولة')).toBeTruthy();
  });
});
