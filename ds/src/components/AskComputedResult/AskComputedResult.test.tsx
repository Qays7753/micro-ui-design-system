import { fireEvent, render, screen } from '@testing-library/react';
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
    /* ف21: «كيف حُسبت؟» بلا خط تحت — brand-text نصي. */
    const link = container.querySelector('.mds-ask-computed-link') as HTMLElement;
    expect(link.textContent).toBe(ar['ask.howCalculated'].text);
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
    expect(container.querySelector('.mds-ask-computed-value.mds-type-number-lg')).not.toBeNull();
    expect(screen.getByText('1,280')).not.toBeNull();
    expect(container.querySelector('.mds-ask-computed-context')).not.toBeNull();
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
      <AskComputedResult label="مبيعات الأسبوع" value="1,472.000" direction="in" items={{ caption: 'كذا', rows: [] }} />,
    );
    expect(cIn.querySelector('.mds-ask-computed-value--in')).not.toBeNull();
    const { container: cLoss } = render(
      <AskComputedResult label="خسارتك" value="140.000" direction="loss" items={{ caption: 'كذا', rows: [] }} />,
    );
    expect(cLoss.querySelector('.mds-ask-computed-value--loss')).not.toBeNull();
  });
});
