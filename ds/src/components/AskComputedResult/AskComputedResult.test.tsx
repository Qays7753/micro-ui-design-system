import { fireEvent, render, screen } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { ar } from '../../i18n/ar';
import { MovementRow } from '../MovementRow/index';
import { AskComputedResult } from './AskComputedResult';

const SOURCE = {
  caption: 'مجموع حركات «داخل» من 23/11 إلى 29/11',
  rows: [
    <MovementRow key="1" label="طحين أبيض 50 كغ" caption="مبيعات" direction="in" value="320" />,
    <MovementRow key="2" label="قماش ساتان" caption="مبيعات" direction="in" value="960" />,
  ],
};

/** A press = pointerdown+up (use-press) and click (onClick buttons). */
const press = (el: Element) => {
  fireEvent.pointerDown(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.pointerUp(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.click(el, { button: 0 });
};

describe('AskComputedResult (BATCH2-SPECS §7.5)', () => {
  it('ق1: no source → nothing renders at all', () => {
    const { container } = render(
      <AskComputedResult label="مبيعات الأسبوع" value="1,280" items={undefined as never} />,
    );
    expect(container.querySelector('.mds-ask-computed')).toBeNull();
  });

    it('79 (§6 ف3/ف7): NO box and NO «النتيجة» label — the number alone first, the link with no underline', () => {
    const { container } = render(
      <AskComputedResult label="مبيعات الأسبوع" value="1,280" items={SOURCE} trailing="د" />,
    );
    /* ف3/ف7: لا صندوق ولا عنوان «النتيجة» — الرقم أولًا بلا Surface.
       الجملة (label) لم تعد تُرسم إطلاقاً؛ جملة السياق caption تحتها. */
    expect(container.querySelector('.mds-surface')).toBeNull();
    expect(container.querySelector('.mds-metric')).toBeNull();
    expect(screen.queryByText('النتيجة')).toBeNull();
    expect(screen.queryByText('مبيعات الأسبوع')).toBeNull();
    expect(container.querySelector('.mds-ask-computed-value')?.textContent).toContain('1,280');
    expect(screen.getByRole('button', { name: ar['sr.howCalculated'].text.replace('{label}', 'مبيعات الأسبوع') })).not.toBeNull();
    /* ف21: «كيف حُسبت؟» بلا خط تحت — brand-text نصي، وبنموذج
       الرحلة (.lnk) label-strong 14/600: لا `font: inherit` في CSS
       يلغي صنف النوع (قياس سابق: جسم 16/400). */
    const link = container.querySelector('.mds-ask-computed-link') as HTMLElement;
    expect(link.textContent).toBe(ar['ask.howCalculated'].text);
    expect(link.className).toContain('mds-type-label-strong');
    const css = readFileSync(join(__dirname, 'AskComputedResult.css'), 'utf8');
    expect(css).not.toMatch(/\.mds-ask-computed-link\s*\{[^}]*font:\s*inherit/s);
  });

  it('the link opens the source sheet: the way line + the rows', () => {
    const { container } = render(
      <AskComputedResult label="مبيعات الأسبوع" value="1,280" items={SOURCE} />,
    );
    press(screen.getByRole('button', { name: ar['sr.howCalculated'].text.replace('{label}', 'مبيعات الأسبوع') }));
    expect(screen.getByText(ar['ask.numberSource'].text)).not.toBeNull();
    /* 167: caption صار معزول المقاطع (bdi للتواريخ) فالمطابقة
       تقرأ نص سطر الطريقة كاملًا بدل getByText المجزأ. */
    const ways = [...container.querySelectorAll('.mds-ask-computed-way')]
      .map((el) => el.textContent);
    expect(ways.some((w) => w === SOURCE.caption)).toBe(true);
    expect(container.querySelectorAll('.mds-movement-row').length).toBe(2);
  });

    it('79 (§6): the value paints in type.number-lg, the context caption under it', () => {
    const { container } = render(<AskComputedResult label="مبيعات الأسبوع" value="1,280" items={SOURCE} />);
    /* ع5 (التصليح 0.20.0): الصنف الحقيقي للنوع هو mds-number-lg (القاعد
       الأساس) — «mds-type-number-lg» لم يكن له تعريف في المكتبة فرسم
       الرقم بمقاس النص الموروث بدل number-lg. */
    expect(container.querySelector('.mds-ask-computed-value.mds-number-lg')).not.toBeNull();
    expect(screen.getByText('1,280')).not.toBeNull();
    expect(container.querySelector('.mds-ask-computed-context')).not.toBeNull();
  });

  it('ع5: العزل LTR للرقم وحده، والوحدة أخت خارج العزل يسار الرقم', () => {
    /* ع5: «د 1,280» بدل «1,280 د» — سبب العيب أن العزل ltr كان يحيط
       بالرقم ومعه الوحدة فتقلب جهتها في العرض. البنية الصحيحة (كما في
       Money): الأرقام وحدها داخل bdi dir="ltr"، والوحدة عنصر أخ
       خارج العزل فتضعها اتجاه السطر يسار الرقم. القياس البصري
       (موضع «د» يسار الرقم) في مسبار المتصفح scripts-local
       /a5-probe-ask-unit-order.py — هذا الاختبار يثبت البنية. */
    const { container } = render(
      <AskComputedResult label="مبيعات الأسبوع" value="1,280" items={SOURCE} trailing="د" />,
    );
    const cluster = container.querySelector('.mds-ask-computed-value')!;
    const bdi = cluster.querySelector('bdi');
    expect(bdi).not.toBeNull();
    expect(bdi!.getAttribute('dir')).toBe('ltr');
    /* الرقم وحده داخل العزل — الوحدة ليست جزءًا من نصه. */
    expect(bdi!.textContent).toBe('1,280');
    const unit = cluster.querySelector('.mds-ask-computed-unit');
    expect(unit).not.toBeNull();
    expect(unit!.textContent).toBe('د');
    /* الوحدة أخت العزل بعده في الشجرة، لا ابنه. */
    expect(bdi!.nextElementSibling).toBe(unit);
    /* بلا وحدة (trailing محذوف) لا يُرسم عنصر الوحدة أصلًا. */
    const { container: bare } = render(
      <AskComputedResult label="مبيعات الأسبوع" value="1,280" items={SOURCE} />,
    );
    expect(bare.querySelector('.mds-ask-computed-unit')).toBeNull();
  });
});

describe('AskComputedResult البند 167 (ف21 — عزل التاريخ في سطر السياق)', () => {
  /* 167: سطر السياق caption نص عار — التاريخ «23/11» يبثوث في RTL
   * بلا عزل فيفشل 13.21 في كتالوج المختبر (والمحاكاة تمرر النص
   * نفسه). المكوّن يعزل مقاطع التاريخ تلقائيًا بbdi dir="ltr" —
   * عزل بيانات أي مضيف مستقبلي لا إصلاح عرض واحد. */
  it('ف21/167: التاريخ داخل caption يُعرض داخل bdi dir=ltr', () => {
    const { container } = render(
      <AskComputedResult
        label="مبيعات الأسبوع"
        value="1,280"
        items={{ caption: 'مجموع حركات «داخل» من 23/11 إلى 29/11', rows: [] }}
      />,
    );
    const ctx = container.querySelector('.mds-ask-computed-context');
    expect(ctx).not.toBeNull();
    const dates = ctx!.querySelectorAll('bdi[dir="ltr"]');
    expect(dates.length).toBe(2);
    expect(dates[0]!.textContent).toBe('23/11');
    expect(dates[1]!.textContent).toBe('29/11');
    /* النص العربي حول العزل يبقى كما هو */
    expect(ctx!.textContent).toBe('مجموع حركات «داخل» من 23/11 إلى 29/11');
  });

  it('ف21/167: caption بلا تاريخ يبقى نصًّا واحدًا بلا bdi', () => {
    const { container } = render(
      <AskComputedResult
        label="مبيعات الأسبوع"
        value="1,280"
        items={{ caption: 'مجموع حركات «داخل» هذا الشهر', rows: [] }}
      />,
    );
    const ctx = container.querySelector('.mds-ask-computed-context');
    expect(ctx!.querySelectorAll('bdi').length).toBe(0);
  });
});


describe('AskComputedResult القرار 85 (§2.6/§8)', () => {
  it('direction colors the result number through the role tokens; omitted stays ordinary', () => {
    const { container: cIn } = render(
      <AskComputedResult label="مبيعات الأسبوع" value="1,472.000" direction="in" trailing="د" items={{ caption: 'كذا', rows: [] }} />,
    );
    /* ع5: لون المعنى يركب الرقم داخل العزل — والوحدة خارج العزل فلا
       تلوّن أبدًا (نمط Money §5). */
    expect(cIn.querySelector('.mds-ask-computed-value bdi.mds-ask-computed-value--in')).not.toBeNull();
    const inUnit = cIn.querySelector('.mds-ask-computed-unit');
    expect(inUnit!.className).not.toContain('mds-ask-computed-value--in');
    const { container: cLoss } = render(
      <AskComputedResult label="خسارتك" value="140.000" direction="loss" items={{ caption: 'كذا', rows: [] }} />,
    );
    expect(cLoss.querySelector('.mds-ask-computed-value bdi.mds-ask-computed-value--loss')).not.toBeNull();
  });
});

describe('AskComputedResult — كيف حُسب؟ (ASK-2)', () => {
  const items = {
    caption: 'من 01/11 إلى 27/11',
    lines: [{ rows: [{ mode: 'item', label: 'المبيعات', amount: { value: '434.750' } }, { mode: 'total', label: 'الربح', amount: { value: '254.750' } }] }] as const,
    rows: [<span key="1">عملية</span>],
    count: 36,
    onMore: () => {},
    incomplete: [{ label: 'فاتورة الكهرباء' }],
  };
  const name = ar['sr.howCalculated'].text.replace('{label}', 'ربحك هذا الشهر');

  it('link: الزر وحده في المحادثة، والرقم وحسابه وعملياته في الورقة', () => {
    const { container } = render(<AskComputedResult variant="link" label="ربحك هذا الشهر" value="254.750" trailing="د" items={items} />);
    expect(container.querySelector('.mds-ask-computed-value')).toBeNull();
    press(screen.getByRole('button', { name }));
    const sheet = container.querySelector('.mds-sheet') as HTMLElement;
    expect(sheet.querySelector('.mds-ask-computed-value')?.textContent).toContain('254.750');
    expect(sheet.querySelectorAll('.mds-statement-row').length).toBe(2);
    expect(sheet.textContent).toContain('عملية');
    expect(sheet.textContent).toContain(ar['ask.operationsCount'].text.replace('{count}', '36'));
    expect(sheet.textContent).toContain('فاتورة الكهرباء');
  });

  it('open: كل شيء ظاهر في المحادثة، بلا زر «كيف حُسب؟»', () => {
    const { container } = render(<AskComputedResult variant="open" label="ربحك هذا الشهر" value="254.750" items={items} />);
    expect(screen.queryByRole('button', { name })).toBeNull();
    expect(container.querySelector('.mds-ask-computed-value')).not.toBeNull();
    expect(container.querySelectorAll('.mds-statement-row').length).toBe(2);
    expect(screen.getByText('فاتورة الكهرباء')).not.toBeNull();
  });

  it('بلا عمليات ولا ناقص: لا عناوين فارغة', () => {
    const { container } = render(<AskComputedResult variant="open" label="التقدير" value="241.167" items={{ caption: 'متوسط 6 أشهر', rows: [] }} />);
    expect(container.querySelector('.mds-ask-section')).toBeNull();
    expect(container.querySelector('.mds-statement')).toBeNull();
  });
});
