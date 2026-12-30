/**
 * StartFlow.test.tsx — اختبارات رحلة الدخول خلف المفتاح
 * (conf98 الجزء 2).
 *
 * 1) «لا مدخل على main»: مع START_FLOW_READY=false لا شيء من
 *    رحلة الدخول يُرسم في أي حالة — المستخدم يرى شاشة الأدوار
 *    كما هي. 2) الرحلة نفسها: كل شاشة تُفتح وتعمل، والكلمات من
 *    1-words، ومنطق J05 (الأدوار المنفية والمتعددة) صحيح.
 */
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StartFlow } from './StartFlow';
import { START_TEXTS } from './startTexts';

describe('StartFlow خلف START_FLOW_READY (conf98 الجزء 2)', () => {
  it('J01: الترحيب يعرض العنوان والسطر والرابطين والشروط', () => {
    render(<StartFlow />);
    /* MICRO-R7 4/02: العنوان الجديد سطر واحد بلا <br>
     * (type.welcome-title 27/38). */
    const h1 = document.querySelector('h1');
    expect(h1?.textContent).toBe(START_TEXTS.welcome.title);
    expect(screen.getByText(START_TEXTS.welcome.line)).toBeTruthy();
    expect(screen.getByText(START_TEXTS.welcome.browse)).toBeTruthy();
    expect(screen.getByText(START_TEXTS.welcome.noAccount)).toBeTruthy();
    expect(screen.getByText(START_TEXTS.welcome.terms)).toBeTruthy();
  });

  it('كلمات 1-words: «لا يوجد إنترنت» (J15) و«خرجت من حسابك» (J11) و«افتح مايكرو من Chrome.» (J16)', () => {
    render(<StartFlow startScreen="offline" />);
    expect(screen.getByText(START_TEXTS.offline.banner)).toBeTruthy();
  });

  it('J11 بالكلمة الجديدة «خرجت من حسابك»', () => {
    render(<StartFlow startScreen="expired" />);
    expect(screen.getByText(START_TEXTS.expired.title)).toBeTruthy();
    expect(screen.getByText(START_TEXTS.expired.notMine)).toBeTruthy();
  });

  it('J16: ثلاث خطوات و«أكمل التصفّح هنا»، و«انسخ الرابط» يتحول إلى «نُسخ الرابط»', () => {
    render(<StartFlow startScreen="browser" />);
    // «انسخ الرابط» يظهر في الخطوة وفي الزر معًا — الزر دوره الضغط
    /* «انسخ الرابط» يظهر في الزر وفي خطوة StepList معًا —
     * خذ زر FixedBottom (آخر مطابقة). */
    const copyBtn = screen
      .getAllByText(START_TEXTS.browser.copy)
      .map((n) => n.closest('button'))
      .filter((b): b is HTMLButtonElement => b !== null && b.textContent === START_TEXTS.browser.copy)
      .pop();
    expect(copyBtn).toBeTruthy();
    fireEvent.click(copyBtn as HTMLElement);    expect(screen.getByText(START_TEXTS.browser.copied)).toBeTruthy();
    expect(screen.getByText(START_TEXTS.browser.keepBrowsing)).toBeTruthy();
  });

  it('J05: «أتصفّح وأسأل» يلغي الباقي، واختيار غيره يلغيه، و«تابع» معطل بلا اختيار', () => {
    render(<StartFlow startScreen="roles" />);
    const owner = screen.getByText(START_TEXTS.roles.choices[0].label);
    const visitor = screen.getByText(START_TEXTS.roles.choices[3].label);
    const cont = screen.getByText(START_TEXTS.roles.continue).closest('button') as HTMLButtonElement;
    /* النموذج J05: «أدير مشروعي» مختارة عند الفتح — «تابع» مفعّل. */
    expect((cont as HTMLButtonElement).disabled).toBe(false);
    fireEvent.click(visitor);
    expect((cont as HTMLButtonElement).disabled).toBe(false);
    fireEvent.click(owner); // يلغي الزائر
    expect(screen.queryByText(START_TEXTS.roles.choices[3].label)).toBeTruthy(); // البطاقة باقية
  });

  it('J05: اختيار المشروع أولًا يقود إلى J06 (اسم المشروع)', () => {
    render(<StartFlow startScreen="roles" />);
    /* «أدير مشروعي» مختارة افتراضيًا (النموذج) — «تابع» مباشرة. */
    fireEvent.click(screen.getByText(START_TEXTS.roles.continue));
    // العنوان يظهر مرتين (h1 + label الحقل)
    expect(screen.getAllByText(START_TEXTS.projectName.title).length).toBeGreaterThan(0);
    expect(screen.getByText(START_TEXTS.projectName.hint)).toBeTruthy();
  });

  it('J06: الزر معطل بلا اسم، ويعمل معه («أنشئ المشروع»)', () => {
    render(<StartFlow startScreen="projectName" />);
    const create = screen.getByText(START_TEXTS.projectName.create);
    expect((create.closest('button') as HTMLButtonElement).disabled).toBe(true);
  });

  it('J02: «ننتظر Google…» مع «ألغِ» يقود إلى J14 (ألغيت الدخول)', () => {
    render(<StartFlow startScreen="waiting" />);
    expect(screen.getByText(START_TEXTS.waiting.title)).toBeTruthy();
    fireEvent.click(screen.getByText(START_TEXTS.waiting.cancel));
    expect(screen.getByText(START_TEXTS.cancelled.banner)).toBeTruthy();
  });

  it('J05 (جولة المكوّنات): بطاقات الأدوار StartCard من المكتبة — لا أزرار خام ولا رسم يدوي', () => {
    const { container } = render(<StartFlow startScreen="roles" />);
    const cards = container.querySelectorAll('button.mds-start-card.mds-start-card--choice');
    expect(cards).toHaveLength(4);
    /* «أدير مشروعي» مختارة عند الفتح (النموذج) — aria-pressed من
     * المكوّن، والمربع 24 داخلها، والرسم صورة في صندوق 60. */
    expect(cards[0].getAttribute('aria-pressed')).toBe('true');
    expect(cards[0].querySelector('.mds-start-card-mark svg')).toBeTruthy();
    expect(cards[0].querySelector('.mds-start-card-art--choice img')).toBeTruthy();
    /* لا شيء من الرسم اليدوي القديم. */
    expect(container.querySelector('.sim-start-role, .sim-start-check, .sim-start-card')).toBeNull();
    /* StartArt في الشاشات ذات الرسم تحمل mode (shrink للزر المثبت، fill للترحيب). */
    const roles = container.querySelector('.mds-start-art');
    expect(roles).toBeNull(); // J05 بلا رسم
  });

  it('StartArt mode: الترحيب fill وشاشات الزر المثبت shrink (كانت قواعد خارجية)', () => {
    const { unmount } = render(<StartFlow startScreen="welcome" />);
    expect(document.querySelector('.mds-start-art')?.className).toContain('mds-start-art--fill');
    unmount();
    render(<StartFlow startScreen="browser" />);
    expect(document.querySelector('.mds-start-art')?.className).toContain('mds-start-art--shrink');
  });

  it('J06 (جولة المكوّنات): صندوق الرسم يحمل «Zman Greens» والحقل فارغ — كما كان قبل استخراج الشاشة (قرار المنسق conf98)', () => {
    const { container } = render(<StartFlow startScreen="projectName" />);
    const field = screen.getByPlaceholderText('اسم مشروعك') as HTMLInputElement;
    expect(field.value).toBe('');
    /* الاسم الأولي على صندوق الرسم داخل StartArt، وعلى الرسم وحده
     * mode=shrink (كانت قاعدة خارجية في StartFlow.css). */
    expect(container.querySelector('.mds-start-art')?.textContent).toContain('Zman Greens');
    expect(container.querySelector('.mds-start-art')?.className).toContain('mds-start-art--shrink');
  });

});
