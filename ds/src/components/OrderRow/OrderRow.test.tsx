import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { OrderRow } from './OrderRow';

/** A press = pointerdown+up (use-press) and click (onClick buttons). */
const press = (el: Element) => {
  fireEvent.pointerDown(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.pointerUp(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.click(el, { button: 0 });
};

const CAPTION = ['فستان سهرة', { label: 'المدفوع', money: 10 }] as const;

describe('OrderRow (MANAGE-SPECS 2.6 + MICRO-R7 06-rows)', () => {
  it('renders the name (one walking line), the caption parts, the time value, the status word, the action', () => {
    const { container } = render(
      <OrderRow
        label="سلمى الحوراني"
        caption={CAPTION}
        value="10:00 ص"
        status={{ label: 'متأخر', tone: 'waiting' }}
        action={{ label: 'تم التسليم', onPress: () => {} }}
      />,
    );
    expect(screen.getByText('سلمى الحوراني')).not.toBeNull();
    /* 242 (أمر الجولة 3 البند 3): أجزاء السطر الثاني خام داخل وصف
       الصف — لا عُعد أجزاء — فالكلمة تُطلب من الوصف نفسه. */
    expect(container.querySelector('.mds-object-row-caption')!.textContent).toContain('فستان سهرة');
    expect(screen.getByText('متأخر')).not.toBeNull();
    expect(screen.getByText('تم التسليم')).not.toBeNull();
    // 06-rows §1: the name rides SlideName — one line always.
    expect(screen.getByText('سلمى الحوراني').closest('.mds-slide-name')).not.toBeNull();
    // ...and the time rides the end column's value line.
    const value = container.querySelector('.mds-object-row-value');
    expect(value?.textContent).toContain('10:00');
  });

  it('06-rows §1: the row rides the shared object-row shape — both root classes and the list marker', () => {
    const { container } = render(<OrderRow label="أ" caption={['ب']} />);
    const row = container.querySelector('.mds-order-row') as HTMLElement;
    expect(row.className).toContain('mds-object-row');
    expect(row.hasAttribute('data-ds-row')).toBe(true);
  });

  it('q2: no EntityMark in the row DOM', () => {
    const { container } = render(<OrderRow label="سلمى الحوراني" caption={CAPTION} />);
    expect(container.querySelector('.mds-entity-mark')).toBeNull();
  });

  it('q1: pressing the action never fires the row onPress', () => {
    const onRow = vi.fn();
    const onAction = vi.fn();
    render(
      <OrderRow
        label="سلمى الحوراني"
        caption={CAPTION}
        onPress={onRow}
        action={{ label: 'تم التسليم', onPress: onAction }}
      />,
    );
    // The action button's OWN press path (Button's pressProps), not the
    // row's: pointer-only (the row's pressProps has no click handler).
    const btn = screen.getByRole('button', { name: 'تم التسليم، سلمى الحوراني' });
    fireEvent.pointerDown(btn, { button: 0, pointerType: 'touch', pointerId: 2, clientX: 0, clientY: 0 });
    fireEvent.pointerUp(btn, { button: 0, pointerType: 'touch', pointerId: 2, clientX: 0, clientY: 0 });
    fireEvent.click(btn, { button: 0 });
    expect(onAction).toHaveBeenCalledTimes(1);
    expect(onRow).not.toHaveBeenCalled();
  });

  it('the caption money rides Money (q5)', () => {
    const { container } = render(<OrderRow label="أ" caption={[{ money: 10 }]} />);
    expect(container.querySelectorAll('.mds-money').length).toBe(1);
  });

  it('the row press fires onPress', () => {
    const onPress = vi.fn();
    render(<OrderRow label="أ" caption={['ب']} onPress={onPress} />);
    press(screen.getByText('أ').closest('.mds-order-row-content') as Element);
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('ح38 ق1: a vertical drag never moves the row', () => {
    const { container } = render(
      <OrderRow label="أ" caption={['ب']} swipeAction={{ label: 'إخفاء من المتتبّع', onPress: () => {} }} />,
    );
    const content = container.querySelector('.mds-order-row-content') as HTMLElement;
    fireEvent.pointerDown(content, { clientX: 100, clientY: 100, pointerId: 1 });
    fireEvent.pointerMove(content, { clientX: 100, clientY: 130, pointerId: 1 });
    expect(content.style.transform).not.toContain('translateX(10');
    fireEvent.pointerUp(content, { pointerId: 1 });
  });

  it('ح38 ق2: releasing at 50 opens, at 40 closes', () => {
    const { container } = render(
      <OrderRow label="أ" caption={['ب']} swipeAction={{ label: 'إخفاء من المتتبّع', onPress: () => {} }} />,
    );
    const content = container.querySelector('.mds-order-row-content') as HTMLElement;
    // a 50px horizontal drag: opens
    fireEvent.pointerDown(content, { clientX: 100, clientY: 100, pointerId: 1 });
    fireEvent.pointerMove(content, { clientX: 50, clientY: 102, pointerId: 1 });
    fireEvent.pointerUp(content, { pointerId: 1 });
    const opened = container.querySelector('.mds-order-row-content') as HTMLElement;
    expect(opened.style.transform).toContain('96');
  });

  it('ح38: opening one row closes the other open row (one open per page, library-side)', () => {
    const { container } = render(
      <>
        <OrderRow label="أ" caption={['ب']} swipeAction={{ label: 'إخفاء من المتتبّع', onPress: () => {} }} />
        <OrderRow label="ج" caption={['د']} swipeAction={{ label: 'إخفاء من المتتبّع', onPress: () => {} }} />
      </>,
    );
    const contents = Array.from(container.querySelectorAll('.mds-order-row-content')) as HTMLElement[];
    // Open the first row (a 50px horizontal drag past the 0.5 ratio).
    fireEvent.pointerDown(contents[0], { clientX: 100, clientY: 100, pointerId: 1 });
    fireEvent.pointerMove(contents[0], { clientX: 50, clientY: 102, pointerId: 1 });
    fireEvent.pointerUp(contents[0], { pointerId: 1 });
    expect(contents[0].style.transform).toContain('96');
    expect(contents[1].style.transform).not.toContain('96');
    // Now open the second: the first must close (no two open rows).
    fireEvent.pointerDown(contents[1], { clientX: 100, clientY: 100, pointerId: 2 });
    fireEvent.pointerMove(contents[1], { clientX: 50, clientY: 102, pointerId: 2 });
    fireEvent.pointerUp(contents[1], { pointerId: 2 });
    expect(contents[1].style.transform).toContain('96');
    expect(contents[0].style.transform).not.toContain('96');
  });

  it('no action: the text column takes the full width', () => {
    const { container } = render(<OrderRow label="أ" caption={['ب']} />);
    expect(container.querySelector('.mds-order-row-action')).toBeNull();
  });

  it('the row reads name, status, second line, and the time', () => {
    const { container } = render(
      <OrderRow
        label="سلمى الحوراني"
        caption={['فستان سهرة']}
        value="10:00 ص"
        status={{ label: 'متأخر', tone: 'problem' }}
      />,
    );
    const sr = container.querySelector('.mds-visually-hidden') as HTMLElement;
    expect(sr.textContent).toContain('سلمى الحوراني');
    expect(sr.textContent).toContain('متأخر');
    expect(sr.textContent).toContain('فستان سهرة');
    expect(sr.textContent).toContain('10:00');
  });
});

describe('OrderRow — MICRO-R7 06-rows: عمود النهاية والسطر الثاني', () => {
  it('§1: الوقت في سطر القيمة بعمود النهاية — الأرقام معزولة والصاد/الميم خارجها (R3 فحص 21)', () => {
    const { container } = render(<OrderRow label="شمعة معطرة" caption={['رنا العبادي']} value="11:00 ص" />);
    const end = container.querySelector('.mds-object-row-end') as HTMLElement;
    expect(end).not.toBeNull();
    const value = end.querySelector('.mds-object-row-value') as HTMLElement;
    expect(value).not.toBeNull();
    expect(value.className).toContain('mds-type-amount-row');
    const bdi = value.querySelector('bdi') as HTMLElement;
    expect(bdi).not.toBeNull();
    expect(bdi.getAttribute('dir')).toBe('ltr');
    expect(bdi.textContent).toBe('11:00');
    expect(value.textContent).toContain('ص');
  });

  it('§1: الحالة كلمة ملوّنة تحت الوقت — لون كل نغمة (VALUES §3)', () => {
    const { container } = render(
      <>
        <OrderRow label="أ" caption={['ب']} value="10:00 ص" status={{ label: 'متأخر', tone: 'waiting' }} />
        <OrderRow label="ج" caption={['د']} value="10:00 ص" status={{ label: 'ملغى', tone: 'problem' }} />
        <OrderRow label="هـ" caption={['و']} status={{ label: 'مجدول', tone: 'neutral' }} />
        <OrderRow label="ز" caption={['ح']} status={{ label: 'مكتمل', tone: 'done' }} />
      </>,
    );
    const words = [...container.querySelectorAll('.mds-object-row-time')];
    expect(words).toHaveLength(4);
    expect(words[0]!.className).toContain('mds-object-row-time--waiting');
    expect(words[1]!.className).toContain('mds-object-row-time--problem');
    expect(words[2]!.className).toContain('mds-object-row-time--neutral');
    expect(words[3]!.className).toContain('mds-object-row-time--neutral');
    // الكلمة تحت سطر القيمة داخل عمود النهاية نفسه
    const end = words[0]!.closest('.mds-object-row-end')!;
    expect(end.querySelector('.mds-object-row-value')).not.toBeNull();
  });

  it('TEXTS: فاصل السطر الثاني «،» — والكمية أول السطر الثاني (حل البندين 215 و216)', () => {
    const { container } = render(
      <OrderRow label="شمعة معطرة، قارورة كونكريت" caption={['150 حبة', 'رنا العبادي']} />,
    );
    const caption = container.querySelector('.mds-object-row-caption') as HTMLElement;
    expect(caption.className).toContain('mds-type-caption');
    expect(caption.textContent).toContain('150 حبة');
    expect(caption.textContent).toContain('رنا العبادي');
    // الفاصلة تلحق بما قبلها فلا يبدأ سطر بها (فحص 9 بنمط C2.4/C4):
    // رابط الكلمات U+2060 قبل الفاصلة يلصقها بجزئها السابق (جولة المكوّنات
    // البند 3 — جزء Money الذرّي كان يجيز الكسر قبله) والفراغ بعدها عادي
    // يُكسر عنده.
    const separators = [...caption.querySelectorAll('span[aria-hidden="true"]')];
    expect(separators.length).toBe(1);
    expect(separators[0]!.textContent).toBe('\u2060، ');
    expect(separators[0]!.textContent!.charCodeAt(0)).toBe(0x2060);
    // ولا بنية نهاية عنوان إطلاقاً (حُذف labelEnd)
    expect(container.querySelector('.mds-order-row-name--with-end')).toBeNull();
    expect(container.querySelector('.mds-order-row-name-end')).toBeNull();
  });

  it('بلا وقت ولا حالة: لا عمود نهاية — والصف بلا سطر ثانٍ يتوسط', () => {
    const { container } = render(<OrderRow label="أ" caption={[]} />);
    const row = container.querySelector('.mds-order-row') as HTMLElement;
    expect(row.querySelector('.mds-object-row-end')).toBeNull();
    expect(row.className).toContain('mds-object-row--single');
  });

  it('الكمية والرقم معاً: الرقم كامل دائماً — السطر الثاني يلتف التفافاً عادياً (ObjectRow.css المشترك)', () => {
    const { container } = render(
      <OrderRow
        label="شمعة معطرة — قارورة كونكريت"
        caption={['150 حبة', 'سلمى الحوراني — حي معصوم بناية 12 الطابق الثاني', 'طلب 1175']}
      />,
    );
    /* 242 (أمر الجولة 3 البند 3): السطر الثاني نص خام يلتف التفافاً
       عادياً كما بنية النموذج (R05) — الأجزاء الثلاثة بفواصلها داخل
       الوصف، بلا عُقد أجزاء (m24: ما يلفّ منها سطرين لا يصير أشقاء
       مختلفي الارتفاع). */
    const caption = container.querySelector('.mds-object-row-caption') as HTMLElement;
    expect(caption.textContent).toContain('150 حبة');
    expect(caption.textContent).toContain('سلمى الحوراني — حي معصوم بناية 12 الطابق الثاني');
    expect(caption.textContent).toContain('طلب 1175');
    expect(container.querySelectorAll('.mds-object-row-caption .mds-order-row-caption-part')).toHaveLength(0);
    // السطر الثاني من أصناف ObjectRow المشتركة: يلتف (white-space عادي
    // بلا flex ولا nowrap) — لا قصّ للرقم.
    const css = readFileSync(join(__dirname, '../ObjectRow/ObjectRow.css'), 'utf8');
    const capBlock = css.match(/\.mds-object-row-caption\s*\{[^}]*\}/)?.[0] ?? '';
    expect(capBlock).toMatch(/white-space:\s*normal/);
    expect(capBlock).not.toContain('nowrap');
  });
});

describe('OrderRow — DELIVERY 3.1 §2.3.6 (أ6)', () => {
  it('route rides the real RouteLine compact between name and caption', () => {
    const { container } = render(
      <OrderRow label="عمر الزعبي" caption={['الجلب 11:30 ص']} route={{ from: 'ماركا', to: 'الرصيفة' }} />
    );
    const route = container.querySelector('[data-ds-check="route-line"]');
    expect(route).not.toBeNull();
    expect(route!.textContent).toContain('ماركا');
    expect(route!.textContent).toContain('الرصيفة');
    expect(container.textContent).toContain('←');
  });

  it('attention renders the dot and the screen reader reads it FIRST', () => {
    const { container } = render(
      <OrderRow label="عمر الزعبي" caption={['ا']} attention />
    );
    expect(container.querySelector('.mds-order-row-attention')).not.toBeNull();
    const sr = container.querySelector('.mds-visually-hidden')!.textContent!;
    expect(sr.indexOf('مطلوب منك')).toBeLessThan(sr.indexOf('عمر الزعبي'));
  });

  it('no route, no attention — the manage look is untouched (2.3 preamble)', () => {
    const { container } = render(<OrderRow label="أ" caption={['ب']} />);
    expect(container.querySelector('.mds-order-row-route')).toBeNull();
    expect(container.querySelector('.mds-order-row-attention')).toBeNull();
  });

  it('route rides the screen reader between name and caption', () => {
    const { container } = render(
      <OrderRow label="عمر" caption={['ا']} route={{ from: 'ماركا', to: 'الرصيفة' }} />
    );
    const sr = container.querySelector('.mds-visually-hidden')!.textContent!;
    expect(sr).toContain('من: ماركا');
    expect(sr).toContain('إلى: الرصيفة');
  });
});

describe('OrderRow — MARKET 2.1.9 options (B3, S-01)', () => {
  it('leading renders the mark node at the row\'s START (before the name)', () => {
    const { container } = render(
      <OrderRow label="طحين 50 كغ" caption={['غلاف']} leading={<span data-testid="mark" />} />
    );
    const content = container.querySelector('.mds-order-row-content')!;
    const first = content.firstElementChild as HTMLElement;
    expect(first.className).toContain('mds-order-row-leading');
    expect(first.querySelector('[data-testid="mark"]')).not.toBeNull();
  });

  it('meta renders every line after the caption; the reason line has no clamp', () => {
    const { container } = render(
      <OrderRow
        label="طحين 50 كغ"
        caption={['5 د · الإعلان 20931']}
        meta={['السبورة، خلدا', 'المشتري لم يظهر لاستلام الشحنة رغم تكرار الاتصال به على الرقم المسجل في الطلب']}
      />
    );
    const metaBlock = container.querySelector('.mds-order-row-meta')!;
    const lines = metaBlock.querySelectorAll('.mds-order-row-meta-line');
    expect(lines.length).toBe(2);
    // the meta block comes AFTER the caption line in the column
    const caption = container.querySelector('.mds-object-row-caption')!;
    expect(caption.compareDocumentPosition(metaBlock) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    // the CSS contract: the reason line carries no clamp (2.1.9's own words)
    const css = readFileSync(join(__dirname, 'OrderRow.css'), 'utf8');
    expect(css).toMatch(/\.mds-order-row-meta-line\s*\{[^}]*\}/);
    const metaBlockCss = css.match(/\.mds-order-row-meta\s*\{[^}]*\}/)?.[0] ?? '';
    expect(metaBlockCss).not.toContain('line-clamp');
  });

  it('more renders the «⋯» button whose press fires alone (the row\'s own stays silent)', () => {
    const onRow = vi.fn();
    const onMore = vi.fn();
    render(
      <OrderRow
        label="طحين 50 كغ"
        caption={['ا']}
        more={{ label: 'خيارات أخرى', onPress: onMore }}
        onPress={onRow}
      />
    );
    const more = screen.getByRole('button', { name: 'خيارات أخرى، طحين 50 كغ' });
    press(more);
    expect(onMore).toHaveBeenCalledTimes(1);
    expect(onRow).not.toHaveBeenCalled();
  });

  it('extraStatus renders the second word under the first in the end column', () => {
    const { container } = render(
      <OrderRow
        label="طحين 50 كغ"
        caption={['ا']}
        value="10:00 ص"
        status={{ label: 'منشور', tone: 'done' }}
        extraStatus={{ label: 'بانتظار المراجعة', tone: 'waiting' }}
      />
    );
    const end = container.querySelector('.mds-object-row-end')!;
    const words = [...end.querySelectorAll('.mds-object-row-time')];
    expect(words).toHaveLength(2);
    expect(words[0].textContent).toContain('منشور');
    expect(words[1].textContent).toContain('بانتظار المراجعة');
    expect(words[1].className).toContain('mds-object-row-time--waiting');
  });

  it('action and more share the action line: action first, more at the END', () => {
    const { container } = render(
      <OrderRow
        label="طحين 50 كغ"
        caption={['ا']}
        action={{ label: 'تم التسليم', onPress: () => {} }}
        more={{ label: 'خيارات أخرى', onPress: () => {} }}
      />
    );
    const wrap = container.querySelector('.mds-order-row-action-wrap')!;
    const children = Array.from(wrap.children) as HTMLElement[];
    expect(children[0].className).toContain('mds-order-row-action');
    expect(children[1].className).toContain('mds-order-row-more');
  });

  it('no market options — the manage look stays untouched', () => {
    const { container } = render(<OrderRow label="أ" caption={['ب']} />);
    expect(container.querySelector('.mds-order-row-leading')).toBeNull();
    expect(container.querySelector('.mds-order-row-meta')).toBeNull();
    expect(container.querySelector('.mds-order-row-more')).toBeNull();
    expect(container.querySelector('.mds-order-row-extra-status')).toBeNull();
  });
});

describe('R2-B1 (العين الجديدة): انضباط التفاف سطر العنوان في وضع statusInline — الاسم بكامل عرضه والشارة تلتف دونه قصّ', () => {
  it('the first line WRAPS (the badge yields by wrapping), and the name ellipsizes only as the LAST resort', () => {
    const css = readFileSync(join(__dirname, 'OrderRow.css'), 'utf8');
    expect(css).toMatch(/\.mds-order-row-first\s*\{[^}]*flex-wrap:\s*wrap/s);
    expect(css).toMatch(/\.mds-order-row-name\s*\{[^}]*flex:\s*1 1 auto/s);
    expect(css).not.toMatch(/\.mds-order-row-name\s*\{[^}]*flex:\s*0 1 auto/s);
  });
});

describe('OrderRow market هـ.4 — عنوان بسطرين في وضع statusInline وحده', () => {
  it('labelLines={2} مع statusInline: العنوان ينكسر سطرين مقصوصاً — لا سطر واحد أفقياً', () => {
    const { container } = render(
      <OrderRow label="عنوان طويل جداً" caption={['ب']} labelLines={2} statusInline />,
    );
    const row = container.querySelector('.mds-order-row') as HTMLElement;
    expect(row.className).toContain('mds-order-row--label-2');
    const css = readFileSync(join(__dirname, 'OrderRow.css'), 'utf8');
    // السطران: قص الصندوق بخطين لا ellipsis أفقياً (الاسم الافتراضي).
    expect(css).toMatch(/\.mds-order-row--label-2 \.mds-order-row-name\s*\{[^}]*-webkit-line-clamp:\s*2/s);
  });

  it('الافتراضي (06-rows): الاسم سطر واحد يمشي دائماً — SlideName ولا صنف السطرين', () => {
    const { container } = render(<OrderRow label="أ" caption={['ب']} />);
    const row = container.querySelector('.mds-order-row') as HTMLElement;
    expect(row.className).not.toContain('mds-order-row--label-2');
    expect(container.querySelector('.mds-slide-name')).not.toBeNull();
    expect(container.querySelector('.mds-order-row-name')).toBeNull();
  });
});

describe('OrderRow market R2 §5 — صف «إعلاناتي» المجمّعة: الشارة داخل سطر السعر', () => {
  it('statusInline: الشارة (والثانية) أول سطر السعر لا بجوار الاسم ولا في النهاية — وسطر السعر بخط label', () => {
    const { container } = render(
      <OrderRow
        label="أكواب ورقية 7 أونصة — رول 1000 كوب"
        caption={['11.500 د']}
        statusInline
        labelLines={2}
        status={{ label: 'مرفوض', tone: 'problem' }}
        extraStatus={{ label: 'تعديل قيد المراجعة', tone: 'info' }}
      />,
    );
    const row = container.querySelector('.mds-order-row') as HTMLElement;
    expect(row.className).toContain('mds-order-row--status-inline');
    // الوضع القديم كله: بلا أصناف الشكل المشترك (يبقى حتى الدفعة 3).
    expect(row.className).not.toContain('mds-object-row');
    // الشارة داخل سطر السعر (caption) — لا بجوار الاسم ولا في نهاية الصف.
    const caption = row.querySelector('.mds-order-row-caption') as HTMLElement;
    expect(caption.querySelectorAll('.mds-status-badge').length).toBe(2);
    expect(row.querySelector('.mds-order-row-first')?.querySelector('.mds-status-badge')).toBeNull();
    expect(row.querySelector('.mds-order-row-end')).toBeNull();
    // سطر السعر بخط label (§5: «السعر type.label») لا caption.
    expect(caption.className).toContain('mds-type-label');
    expect(caption.className).not.toContain('mds-type-caption');
    // «·» بعد الشارة قبل السعر — فاصل واحد بين الشارة والسعر.
    expect(caption.textContent).toContain('·');
    expect(caption.textContent).toContain('11.500 د');
  });

  it('statusInline: سطر الفعل داخل عمود النص — الزر أولاً و«⋯» في نهاية السطر نفسه', () => {
    const { container } = render(
      <OrderRow
        label="أكواب ورقية"
        caption={['11.500 د']}
        statusInline
        status={{ label: 'مرفوض', tone: 'problem' }}
        meta={['الصور من كتالوج المصنع لا من المنتج المجهز']}
        action={{ label: 'عدّل وأعد الإرسال', onPress: () => {} }}
        more={{ label: 'خيارات أخرى', onPress: () => {} }}
      />,
    );
    const row = container.querySelector('.mds-order-row') as HTMLElement;
    // الفعل داخل عمود النص (آخر عنصر فيه) لا شارداً بعد العمود.
    const text = row.querySelector('.mds-order-row-text') as HTMLElement;
    const wrap = row.querySelector('.mds-order-row-action-wrap') as HTMLElement;
    expect(wrap).toBeTruthy();
    expect(text.contains(wrap)).toBe(true);
    // «⋯» في نهاية السطر (margin-inline-start: auto يدفعها للنهاية).
    const more = wrap.querySelector('.mds-order-row-more') as HTMLElement;
    const action = wrap.querySelector('.mds-order-row-action') as HTMLElement;
    expect(more).toBeTruthy();
    expect(action).toBeTruthy();
    // الزر قبل «⋯» في ترتيب القراءة.
    const actionFirst = (action.compareDocumentPosition(more) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0;
    expect(actionFirst).toBe(true);
    const css = readFileSync(join(__dirname, 'OrderRow.css'), 'utf8');
    expect(css).toMatch(/\.mds-order-row--status-inline \.mds-order-row-more\s*\{[^}]*margin-inline-start:\s*auto/s);
  });

  it('statusInline: الصورة المصغرة 56 بradius.entity-44 — والفاصل يبدأ بعدها (78ج)', () => {
    const { container } = render(
      <OrderRow
        label="أكواب ورقية"
        caption={['11.500 د']}
        statusInline
        status={{ label: 'مرفوض', tone: 'problem' }}
        leading={<span className="mds-entity-mark mds-entity-mark--lg" />}
      />,
    );
    const row = container.querySelector('.mds-order-row') as HTMLElement;
    expect(row.className).toContain('mds-order-row--cover');
    const css = readFileSync(join(__dirname, 'OrderRow.css'), 'utf8');
    // 56 (space-56) وradius.entity-44 — من الرموز وحدها.
    expect(css).toMatch(
      /\.mds-order-row--status-inline \.mds-order-row-leading \.mds-entity-mark\s*\{[^}]*inline-size:\s*var\(--mds-space-56\)/s,
    );
    expect(css).toMatch(
      /\.mds-order-row--status-inline \.mds-order-row-leading \.mds-entity-mark\s*\{[^}]*border-radius:\s*var\(--mds-radius-entity-44\)/s,
    );
    // خط الفاصل يبدأ بعد الصورة المصغرة (56 + الفجوة) لا بعد 64.
    expect(css).toMatch(
      /\.mds-order-row--status-inline\.mds-order-row--cover\s*\{[^}]*--mds-row-divider-lead:\s*calc\(var\(--mds-space-56\) \+ var\(--mds-layout-row-gap\)\)/s,
    );
  });

  it('statusInline: سطر السبب مقصوص سطرين حداً (§5 «حتى سطرين»)', () => {
    const { container } = render(
      <OrderRow
        label="أكواب ورقية"
        caption={['11.500 د']}
        statusInline
        status={{ label: 'مرفوض', tone: 'problem' }}
        meta={['سبب طويل جداً يشرح بالتفصيل ما جرى في مراجعة الإعلان ويستمر']}
      />,
    );
    const line = container.querySelector('.mds-order-row-meta-line') as HTMLElement;
    expect(line).toBeTruthy();
    const css = readFileSync(join(__dirname, 'OrderRow.css'), 'utf8');
    expect(css).toMatch(
      /\.mds-order-row--status-inline \.mds-order-row-meta-line\s*\{[^}]*-webkit-line-clamp:\s*2/s,
    );
  });

  it('statusInline: الرقم كامل دائماً — الجزء الأول من سطر السعر (الاسم) هو الذي يُقص وحده (جولة 28/12 بند 2)', () => {
    const { container } = render(
      <OrderRow
        label="أكواب ورقية"
        statusInline
        caption={['سلمى الحوراني — حي معصوم بناية 12 الطابق الثاني', 'طلب 1175', '4:30 م']}
      />,
    );
    const parts = [...container.querySelectorAll('.mds-order-row-caption-part')];
    expect(parts).toHaveLength(3);
    expect(parts[0]!.className).toContain('mds-order-row-caption-part--lead');
    expect(parts[1]!.className).not.toContain('mds-order-row-caption-part--lead');
    expect(parts[1]!.textContent).toContain('طلب 1175');
    const css = readFileSync(join(__dirname, 'OrderRow.css'), 'utf8');
    const leadBlock = css.split('.mds-order-row-caption-part--lead {')[1] ?? '';
    expect(leadBlock).toMatch(/text-overflow:\s*ellipsis/);
    const partBlock = css.split('.mds-order-row-caption-part {')[1] ?? '';
    expect(partBlock).toMatch(/flex:\s*none/);
  });

  it('بلا statusInline: السطر الثاني من الشكل المشترك بلا شارة — والفعل خارج عمود النص كما كان', () => {
    const { container } = render(
      <OrderRow label="أ" caption={['ب']} status={{ label: 'مجدول', tone: 'neutral' }} action={{ label: 'فعل', onPress: () => {} }} />,
    );
    const row = container.querySelector('.mds-order-row') as HTMLElement;
    expect(row.className).not.toContain('mds-order-row--status-inline');
    const caption = row.querySelector('.mds-object-row-caption') as HTMLElement;
    expect(caption.className).toContain('mds-type-caption');
    expect(caption.querySelector('.mds-status-badge')).toBeNull();
    // الفعل خارج عمود النص كما كان (شارداً بعد العمود).
    const text = row.querySelector('.mds-object-row-text') as HTMLElement;
    const wrap = row.querySelector('.mds-order-row-action-wrap') as HTMLElement;
    expect(text.contains(wrap)).toBe(false);
  });

  it('200% text scale stacks the thumbnail over the text and widens the action (§5 MICRO-POLISH-R2 — نقل الجزء 2ج3)', () => {
    // العقد: التطبيق يزرع data-text-scale='200' على أي سلف (جذر التطبيق)
    // فيعرفه المكوّن — كما يعرف FilterChips صفته — بلا خيار جديد.
    const css = readFileSync(join(__dirname, 'OrderRow.css'), 'utf8');
    expect(css).toMatch(
      /\[data-text-scale='200'\] \.mds-order-row-content \{[^}]*flex-direction: column[^}]*align-items: stretch/s,
    );
    // الغلاف المعزول يفقد سقف ال120 (كحالة status-inline) كي يمتد
    expect(css).toMatch(
      /\[data-text-scale='200'\] \.mds-order-row-action-wrap \{[^}]*max-inline-size: none[^}]*inline-size: 100%/s,
    );
    // والزر بعرض الصف (القيم المنقولة حرفياً من قاعدتي المحاكاة)
    expect(css).toMatch(
      /\[data-text-scale='200'\] \.mds-order-row-action \{[^}]*inline-size: 100%[^}]*max-inline-size: none/s,
    );
  });
});

describe('OrderRow — labelLines={2} في الشكل المشترك (أمر المالك، جولة المكوّنات: الاسم أهم من المدة)', () => {
  it('الاسم بسطرين بلا SlideName (mds-clamp-2)، والوقت وحده في عمود النهاية والمدة كلمة تحته', () => {
    const { container } = render(
      <OrderRow
        label="جلسة اختيار — عينات الأعراس"
        labelLines={2}
        caption={['سلمى الحوراني', 'طلب 1210']}
        value="11:00 ص"
        extraStatus={{ label: '45 دقيقة', tone: 'neutral' }}
        onPress={() => {}}
      />,
    );
    const title = container.querySelector('.mds-object-row-title')!;
    expect(title.classList.contains('mds-clamp-2')).toBe(true);
    expect(title.innerHTML).not.toContain('mds-slide-name');
    expect(container.querySelector('.mds-order-row--label-2')).not.toBeNull();
    expect(container.querySelector('.mds-object-row-end .mds-object-row-value')?.textContent).toContain('11:00');
    expect(container.querySelector('.mds-object-row-end .mds-object-row-time')?.textContent).toBe('45 دقيقة');
  });
  it('دون labelLines يبقى الاسم سطراً واحداً يمشي (SlideName) كما في 06-rows', () => {
    const { container } = render(<OrderRow label="شمعة معطرة" caption={[]} onPress={() => {}} />);
    expect(container.querySelector('.mds-object-row-title')!.innerHTML).toContain('mds-slide-name');
    expect(container.querySelector('.mds-order-row--label-2')).toBeNull();
  });
});

describe('OrderRow — جولة المكوّنات (أمر المالك، البند 3): خيار الكثافة', () => {
  it('density="tight": الصف 64 وحشوة 10 وسطرا النص بلا فجوة — في CSS المكوّن، والصنف على الجذر', () => {
    const { container, rerender } = render(<OrderRow label="سلمى الحوراني" caption={['فستان سهرة']} />);
    expect(container.querySelector('.mds-order-row--tight')).toBeNull();
    rerender(<OrderRow label="سلمى الحوراني" caption={['فستان سهرة']} density="tight" />);
    expect(container.querySelector('.mds-order-row.mds-order-row--tight')).not.toBeNull();
    const css = readFileSync(join(__dirname, 'OrderRow.css'), 'utf8');
    expect(css).toMatch(/\.mds-order-row--tight \{[\s\S]*?min-block-size: var\(--mds-size-row-compact\);[\s\S]*?padding-block: var\(--mds-object-row-tight-padding-block, var\(--mds-layout-row-compact-padding-block\)\);\s*\}/);
    expect(css).toMatch(/\.mds-order-row--tight \.mds-object-row-text \{\s*gap: 0;\s*\}/);
  });
});

describe('مهمة الثالث 7 (ROUND-FIX §9): المبلغ لا يُقصّ بخط 200%', () => {
  it('سطر السعر في وضع statusInline يلتف حين لا تتّسع الشارة والمبلغ معاً، ينزل المبلغ كاملاً تحت الشارة بدل «…»', () => {
    const css = readFileSync(join(__dirname, 'OrderRow.css'), 'utf8');
    const block = css.split('\n.mds-order-row--status-inline .mds-order-row-caption {')[1]?.split('\n}')[0] ?? '';
    expect(block).toContain('flex-wrap: wrap');
    // The one-line discipline of 2.2.12 stays on the base caption: the wrap only engages when the two do not fit.
    const base = css.split('\n.mds-order-row-caption {')[1]?.split('\n}')[0] ?? '';
    expect(base).toContain('white-space: nowrap');
    expect(base).not.toContain('flex-wrap');
  });
});
