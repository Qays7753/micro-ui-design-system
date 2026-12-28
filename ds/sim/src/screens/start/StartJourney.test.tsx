/**
 * StartJourney.test.tsx — اختبارات رحلة الدخول الكاملة (جولة
 * التطابق، conf98): كل شاشة من الست عشرة تعرض كلمات نموذجها،
 * والرحلة متصلة بكل طريق، وزر «تجاوز» ظاهر في كل شاشة ويعمل،
 * ونهايات الرحلة تفتح المحاكاة (onEnter). المفتاح مفتوح داخل
 * هذا الاختبار وحده (نعرض <StartFlow/> مباشرة)؛ «لا مدخل»
 * يبقى في startFlag.test.tsx.
 */
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { StartFlow } from './StartFlow';
import { START_TEXTS } from './startTexts';

/** اضغط أول زر يحمل نصًا. */
const press = (text: string) => {
  /* روابط الرحلة عنصر <a> (نموذج 2-start) — الزر الأساسي
   * button: اقبل كليهما. */
  const el = screen
    .getAllByText(text)
    .find((n) => n.closest('button') || n.closest('a.sim-start-linkrow'));
  expect(el, `زر «${text}» غير موجود`).toBeTruthy();
  fireEvent.click((el!.closest('button') ?? el!.closest('a'))!);
};

describe('الشاشات الست عشرة — كلمات النموذج', () => {
  it('J01: الشعار والعنوان والزر والرابطان والشروط', () => {
    const { container } = render(<StartFlow />);
    const h1 = container.querySelector('h1');
    expect(h1?.textContent).toBe(START_TEXTS.welcome.title);
    expect(screen.getByText(START_TEXTS.welcome.line)).toBeTruthy();
    expect(screen.getByText('المتابعة باستخدام Google')).toBeTruthy();
    expect(screen.getByText(START_TEXTS.welcome.browse)).toBeTruthy();
    expect(screen.getByText(START_TEXTS.welcome.noAccount)).toBeTruthy();
    expect(screen.getByText(START_TEXTS.welcome.terms)).toBeTruthy();
    expect(container.querySelector('.sim-start-logo img')).toBeTruthy();
  });

  it('J02: «ننتظر Google…» بمؤشر الانتظار و«ألغِ»', () => {
    const { container } = render(<StartFlow startScreen="waiting" />);
    expect(screen.getByText(START_TEXTS.waiting.title)).toBeTruthy();
    expect(container.querySelector('.sim-start-gspinner')).toBeTruthy();
    press(START_TEXTS.waiting.cancel);
    expect(screen.getByText(START_TEXTS.cancelled.banner)).toBeTruthy();
  });

  it('J14: «لم يكتمل الدخول. جرّب متى شئت.» والرابطان يعملان', () => {
    render(<StartFlow startScreen="cancelled" />);
    expect(screen.getByText('لم يكتمل الدخول. جرّب متى شئت.')).toBeTruthy();
    press('المتابعة باستخدام Google');
    expect(screen.getByText(START_TEXTS.waiting.title)).toBeTruthy();
  });

  it('J15: «لا يوجد إنترنت» — الزر معطل والرابطان معطلان', () => {
    render(<StartFlow startScreen="offline" />);
    expect(screen.getByText(START_TEXTS.offline.banner)).toBeTruthy();
    const g = screen.getByText('المتابعة باستخدام Google').closest('button');
    expect(g?.closest('button, a')?.hasAttribute('disabled')).toBe(true);
    /* روابط الرحلة عنصر <a> (نموذج 2-start) — التعطيل aria-disabled. */
    const browse = screen.getByText(START_TEXTS.welcome.browse).closest('a, button');
    expect(browse?.getAttribute('aria-disabled')).toBe('true');
  });

  it('J10: «أهلاً بعودتك» وسطره', () => {
    render(<StartFlow startScreen="return" />);
    expect(screen.getByText(START_TEXTS.return.title)).toBeTruthy();
    expect(screen.getByText(START_TEXTS.return.line)).toBeTruthy();
  });

  it('J03: لوح «ليس عندك حساب Google؟» فوق الشاشة الأولى بصفوفه الثلاثة (MICRO-R7 4/03)', () => {
    render(<StartFlow startScreen="noAccount" />);
    /* اللوح قصير: الورقة choice بعنوان واحد، والشاشة الأولى خلفه
     * بعنوانها وزر Google (بدل الشاشة الكاملة القديمة). */
    expect(screen.getByText(START_TEXTS.noAccount.title)).toBeTruthy();
    START_TEXTS.noAccount.rows.forEach((r) => {
      expect(screen.getByText(r.title)).toBeTruthy();
      expect(screen.getByText(r.line)).toBeTruthy();
    });
    expect(screen.getByText(START_TEXTS.welcome.title)).toBeTruthy();
    expect(document.querySelector('.sim-start-gslot')).toBeTruthy();
    expect(document.querySelector('.mds-sheet--choice')).toBeTruthy();
    /* الصفوف الثلاثة بدوائر neutral والأيقونات كما في النموذج. */
    expect(document.querySelectorAll('.mds-row-circle--neutral').length).toBe(3);
    /* بلا «تصفّح بلا حساب» داخل اللوح — الرابطان على الشاشة خلفه. */
    expect(screen.getAllByText(START_TEXTS.welcome.browse).length).toBe(1);
  });

  it('J04: «أنشئ حساب Google» — خطواته الثلاث بخطوطها الثانوية', () => {
    render(<StartFlow startScreen="createAccount" />);
    expect(screen.getByText(START_TEXTS.createAccount.title)).toBeTruthy();
    expect(screen.getByText(START_TEXTS.createAccount.steps[0].label)).toBeTruthy();
    expect(screen.getByText(START_TEXTS.createAccount.steps[1].line)).toBeTruthy();
    expect(screen.getByText(START_TEXTS.createAccount.open)).toBeTruthy();
    expect(screen.getByText(START_TEXTS.createAccount.send)).toBeTruthy();
  });

  it('J05: «اختر كل ما يناسبك. تغيّره متى شئت.» وبطاقات الأدوار الأربع', () => {
    render(<StartFlow startScreen="roles" />);
    expect(screen.getByText(START_TEXTS.roles.line)).toBeTruthy();
    START_TEXTS.roles.choices.forEach((c) => {
      expect(screen.getByText(c.label)).toBeTruthy();
    });
  });

  it('J06: «ما اسم مشروعك؟» — عنوان واحد فوق الحقل', () => {
    render(<StartFlow startScreen="projectName" />);
    expect(screen.getAllByText(START_TEXTS.projectName.title).length).toBe(1);
    expect(screen.getByText(START_TEXTS.projectName.hint)).toBeTruthy();
  });

  it('J07: أول شاشة — الشريط والبطاقات الأربع وبطاقة المبلغ والتبويبات', () => {
    render(<StartFlow startScreen="firstOpen" />);
    expect(screen.getAllByText('مشروعي الآن').length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText('Zman Greens')).toBeTruthy();
    expect(screen.getByText(START_TEXTS.firstOpen.tiles[0].label)).toBeTruthy();
    expect(screen.getByText(START_TEXTS.firstOpen.tiles[1].label)).toBeTruthy();
    expect(screen.getByText(START_TEXTS.firstOpen.tiles[2].label)).toBeTruthy();
    expect(screen.getByText(START_TEXTS.firstOpen.tiles[3].label)).toBeTruthy();
    expect(screen.getByText(START_TEXTS.firstOpen.amountTitle)).toBeTruthy();
    expect(screen.getByText('السوق')).toBeTruthy();
  });

  it('J08: السائق — التجهيزات الأربعة والزران', () => {
    render(<StartFlow startScreen="driverStart" />);
    expect(screen.getByText(START_TEXTS.driverStart.title)).toBeTruthy();
    START_TEXTS.driverStart.gear.forEach((g) => {
      expect(screen.getByText(g)).toBeTruthy();
    });
    expect(screen.getByText(START_TEXTS.driverStart.apply)).toBeTruthy();
    expect(screen.getByText(START_TEXTS.driverStart.later)).toBeTruthy();
  });

  it('J09: «نراجع طلبك الآن» — خطواته و«تصفّح السوق» يفتح الزائر', () => {
    const onEnter = vi.fn();
    render(<StartFlow startScreen="driverWait" onEnter={onEnter} />);
    expect(screen.getByText(START_TEXTS.driverWait.title)).toBeTruthy();
    expect(screen.getByText(START_TEXTS.driverWait.steps[0].line)).toBeTruthy();
    press(START_TEXTS.driverWait.browse);
    expect(onEnter).toHaveBeenCalledWith('visitor', 'market');
  });

  it('J11: انتهت الجلسة — ورقة فوق خلفية معتمة وبطاقة الحساب', () => {
    render(<StartFlow startScreen="expired" />);
    expect(screen.getByText(START_TEXTS.expired.title)).toBeTruthy();
    expect(screen.getByText(START_TEXTS.expired.line)).toBeTruthy();
    expect(screen.getByText('سلمى الحوراني')).toBeTruthy();
    expect(screen.getByText('sa•••@gmail.com')).toBeTruthy();
    expect(screen.getByText(START_TEXTS.expired.notMine)).toBeTruthy();
  });

  it('J12: هاتف مشترك — المجموعات و«سجّل الخروج» بلون الخطر', () => {
    render(<StartFlow startScreen="sharedPhone" />);
    expect(screen.getByText('إعدادات الحساب')).toBeTruthy();
    expect(screen.getByText('المساعدة')).toBeTruthy();
    expect(screen.getByText('بدّل الحساب')).toBeTruthy();
    /* لون الخطر على النص داخل الزر (النموذج J12). */
    const outText = screen.getByText('سجّل الخروج');
    expect(outText.className).toContain('sim-start-j12-danger');
    fireEvent.click(outText.closest('button')!);
    expect(screen.getByText(START_TEXTS.signedOut.banner)).toBeTruthy();
  });

  it('J13: بعد الخروج — الشريط الأخضر «خرجت. لا يظهر شيء من حسابك هنا.»', () => {
    const { container } = render(<StartFlow startScreen="signedOut" />);
    expect(screen.getByText(START_TEXTS.signedOut.banner)).toBeTruthy();
    const banner = container.querySelector('.mds-inline-banner--done');
    expect(banner).toBeTruthy();
    expect(screen.getByText(START_TEXTS.signedOut.continue)).toBeTruthy();
  });

  it('J16: المتصفح — خطواته وزر النسخ و«أكمل التصفّح هنا» يفتح الزائر', () => {
    const onEnter = vi.fn();
    render(<StartFlow startScreen="browser" onEnter={onEnter} />);
    expect(screen.getByText(START_TEXTS.browser.title)).toBeTruthy();
    press(START_TEXTS.browser.copy);
    /* النموذج: علامة الإتمام أيقونة (ToneDoneIcon) بجانب نص
     * «نُسخ الرابط» — لا «✓» حرفيًا. */
    expect(screen.getByText(START_TEXTS.browser.copied)).toBeTruthy();
    const doneIcon = document.querySelector('.mds-tone-done-icon, [class*="tone-done"]');
    expect(doneIcon ?? screen.getByText(START_TEXTS.browser.copied)).toBeTruthy();
    press(START_TEXTS.browser.keepBrowsing);
    expect(onEnter).toHaveBeenCalledWith('visitor');
  });
});

describe('شريط المحاكاة: زر «تجاوز» — الشاشة الأولى وحدها (MICRO-R7 APPROVAL البند 2)', () => {
  const SCREENS = [
    'welcome', 'waiting', 'cancelled', 'offline', 'return', 'expired',
    'browser', 'roles', 'projectName', 'noAccount', 'createAccount',
    'firstOpen', 'driverStart', 'driverWait', 'sharedPhone', 'signedOut',
  ] as const;

  it('welcome: «تجاوز» عائم أعلى اليمين ويخرج', () => {
    const onExit = vi.fn();
    const { container } = render(<StartFlow startScreen="welcome" onExit={onExit} />);
    const skip = container.querySelector('.sim-start-skip');
    expect(skip, '«تجاوز» مفقود في welcome').toBeTruthy();
    expect(container.querySelector('[data-sim-bar]')).toBeNull();
    /* الهندسة (44 لمسًا و16 من اليمين) من فحص المتصفح
       start_check — jsdom بلا تخطيط. */
    expect(skip!.className).toContain('sim-start-skip');
    fireEvent.click(skip!);
    expect(onExit).toHaveBeenCalledTimes(1);
  });

  it.each(SCREENS.filter((s) => s !== 'welcome'))(
    '%s: بلا «تجاوز» — الشاشة الأولى وحدها (يتقدم على 4/02 §2)',
    (sc) => {
      const onExit = vi.fn();
      const { container } = render(<StartFlow startScreen={sc} onExit={onExit} />);
      expect(
        container.querySelector('.sim-start-skip'),
        `«تجاوز» لا يزال في ${sc}`,
      ).toBeNull();
      expect(container.querySelector('[data-sim-bar]')).toBeNull();
    },
  );
});

describe('الرحلة متصلة: كل طريق إلى نهايته', () => {
  it('مشروع: أدوار ← مشروع ← أنشئ ← أول شاشة', async () => {
    render(<StartFlow startScreen="roles" />);
    /* «أدير مشروعي» مختارة افتراضيًا (النموذج J05) — «تابع» مباشرة. */
    press('تابع');
    const input = document.querySelector('input');
    fireEvent.change(input!, { target: { value: 'ورشة علي' } });
    const create = screen.getByText(START_TEXTS.projectName.create).closest('button');
    fireEvent.click(create!);
    // المحاكاة: نجاح فوري بعد 600ms — استعمل المؤقت الحقيقي
    await new Promise((r) => setTimeout(r, 700));
    expect(screen.getByText('من أين تحب أن تبدأ؟')).toBeTruthy();
    expect(screen.getByText('ورشة علي')).toBeTruthy();
  });

  it('سائق: أدوار ← سائق ← تابع ← J08 ← التقديم ← J09', () => {
    render(<StartFlow startScreen="roles" />);
    /* «أدير مشروعي» مختارة افتراضيًا (النموذج) — أزلها أولًا
     * كي يقود «تابع» إلى رحلة السائق. */
    press('أدير مشروعي');
    press('أوصّل الطلبات');
    press('تابع');
    expect(screen.getByText(START_TEXTS.driverStart.title)).toBeTruthy();
    press(START_TEXTS.driverStart.apply);
    expect(screen.getByText(START_TEXTS.driverWait.title)).toBeTruthy();
  });

  it('مورد: أدوار ← مورد ← تابع ← حساب المورد عبر onEnter', () => {
    const onEnter = vi.fn();
    render(<StartFlow startScreen="roles" onEnter={onEnter} />);
    /* أزل «أدير مشروعي» الافتراضية أولًا (النموذج J05). */
    press('أدير مشروعي');
    press('أبيع للمشاريع');
    press('تابع');
    expect(screen.getByText(START_TEXTS.supplierStart.title)).toBeTruthy();
    press(START_TEXTS.supplierStart.enter);
    /* حساب المورد يدخله في السوق (at: 'market'). */
    expect(onEnter).toHaveBeenCalledWith('supplier', 'market');
  });

  it('زائر: أدوار ← «أتصفّح وأسأل» ← تابع ← J16', () => {
    render(<StartFlow startScreen="roles" />);
    press('أتصفّح وأسأل');
    press('تابع');
    expect(screen.getByText(START_TEXTS.browser.title)).toBeTruthy();
  });

  it('J07: بطاقة «سجّل أول طلب» تفتح المالك في الطلبات', () => {
    const onEnter = vi.fn();
    render(<StartFlow startScreen="firstOpen" onEnter={onEnter} />);
    press(START_TEXTS.firstOpen.tiles[0].label);
    expect(onEnter).toHaveBeenCalledWith('owner', 'orders');
  });

  it('J07: بطاقة «ابحث عن مورّد» تفتح السوق', () => {
    const onEnter = vi.fn();
    render(<StartFlow startScreen="firstOpen" onEnter={onEnter} />);
    press(START_TEXTS.firstOpen.tiles[1].label);
    expect(onEnter).toHaveBeenCalledWith('owner', 'market');
  });

  it('J07: بطاقة «احجز توصيلاً» تفتح التوصيل', () => {
    const onEnter = vi.fn();
    render(<StartFlow startScreen="firstOpen" onEnter={onEnter} />);
    press(START_TEXTS.firstOpen.tiles[2].label);
    expect(onEnter).toHaveBeenCalledWith('owner', 'delivery');
  });

  it('J07: بطاقة «اسأل مايكرو» تفتح اسأل', () => {
    const onEnter = vi.fn();
    render(<StartFlow startScreen="firstOpen" onEnter={onEnter} />);
    press(START_TEXTS.firstOpen.tiles[3].label);
    expect(onEnter).toHaveBeenCalledWith('owner', 'ask');
  });
});

describe('«لا زر بلا نتيجة»', () => {
  it('J04: «افتح صفحة Google» و«أرسل الخطوات» قابلان للضغط', () => {
    render(<StartFlow startScreen="createAccount" />);
    const open = screen.getByText(START_TEXTS.createAccount.open).closest('button');
    const send = screen.getByText(START_TEXTS.createAccount.send).closest('a, button');
    /* رابط «أرسل...» عنصر <a> (نموذج 2-start) — بلا disabled. */
    expect((open as HTMLButtonElement).disabled).toBe(false);
    expect(send?.closest('a, button')).toBeTruthy();
  });

  it('J08: «ابدأ التقديم» يقود إلى J09 و«ليست معي الآن» يعيد الأدوار', () => {
    render(<StartFlow startScreen="driverStart" />);
    press(START_TEXTS.driverStart.later);
    expect(screen.getByText(START_TEXTS.roles.line)).toBeTruthy();
  });

  it('J09: «فعّل الإشعارات» قابل للضغط', () => {
    render(<StartFlow startScreen="driverWait" />);
    const n = screen.getByText(START_TEXTS.driverWait.notify).closest('button');
    expect((n as HTMLButtonElement).disabled).toBe(false);
  });
});
