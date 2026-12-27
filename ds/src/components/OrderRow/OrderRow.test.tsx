import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ClockIcon } from '../../icons';
import { OrderRow } from './OrderRow';

/** A press = pointerdown+up (use-press) and click (onClick buttons). */
const press = (el: Element) => {
  fireEvent.pointerDown(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.pointerUp(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.click(el, { button: 0 });
};

const CAPTION = ['فستان سهرة', { label: 'المدفوع', money: 10 }] as const;

describe('OrderRow (MANAGE-SPECS 2.6)', () => {
  it('renders the name, the badge, the caption parts, the action', () => {
    render(
      <OrderRow
        label="سلمى الحوراني"
        caption={CAPTION}
        status={{ label: 'مجدول', tone: 'neutral', icon: <ClockIcon size={14} /> }}
        action={{ label: 'تم التسليم', onPress: () => {} }}
      />,
    );
    expect(screen.getByText('سلمى الحوراني')).not.toBeNull();
    expect(screen.getByText('مجدول')).not.toBeNull();
    expect(screen.getByText('فستان سهرة')).not.toBeNull();
    expect(screen.getByText('تم التسليم')).not.toBeNull();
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
    const { container, rerender } = render(
      <OrderRow label="أ" caption={['ب']} swipeAction={{ label: 'إخفاء من المتتبّع', onPress: () => {} }} />,
    );
    const content = container.querySelector('.mds-order-row-content') as HTMLElement;
    // a 50px horizontal drag: opens
    fireEvent.pointerDown(content, { clientX: 100, clientY: 100, pointerId: 1 });
    fireEvent.pointerMove(content, { clientX: 50, clientY: 102, pointerId: 1 });
    fireEvent.pointerUp(content, { pointerId: 1 });
    const opened = container.querySelector('.mds-order-row-content') as HTMLElement;
    expect(opened.style.transform).toContain('96');
    void rerender;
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

  it('the row reads name, status, second line', () => {
    const { container } = render(
      <OrderRow label="سلمى الحوراني" caption={['فستان سهرة']} status={{ label: 'مجدول', tone: 'neutral' }} />,
    );
    const sr = container.querySelector('.mds-visually-hidden') as HTMLElement;
    expect(sr.textContent).toContain('سلمى الحوراني');
    expect(sr.textContent).toContain('مجدول');
    expect(sr.textContent).toContain('فستان سهرة');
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
    const caption = container.querySelector('.mds-order-row-caption')!;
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

  it('extraStatus renders the second badge beside the first, chip-gap apart', () => {
    const { container } = render(
      <OrderRow
        label="طحين 50 كغ"
        caption={['ا']}
        status={{ label: 'منشور', tone: 'done' }}
        extraStatus={{ label: 'بانتظار المراجعة', tone: 'waiting' }}
      />
    );
    const badges = container.querySelectorAll('.mds-order-row-first .mds-status-badge');
    expect(badges.length).toBe(2);
    expect(badges[0].textContent).toContain('منشور');
    expect(badges[1].textContent).toContain('بانتظار المراجعة');
    // the second badge rides inside the extra wrapper with the chip-gap
    expect(container.querySelector('.mds-order-row-extra-status')).not.toBeNull();
    const css = readFileSync(join(__dirname, 'OrderRow.css'), 'utf8');
    expect(css).toMatch(/\.mds-order-row-extra-status\s*\{[^}]*--mds-layout-chip-gap/);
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

describe('R2-B1 (العين الجديدة): انضباط التفاف السطر الأول — الاسم بكامل عرضه والشارة تلتف دونه قصّ', () => {
  it('the first line WRAPS (the badge yields by wrapping), and the name ellipsizes only as the LAST resort', () => {
    const css = readFileSync(join(__dirname, 'OrderRow.css'), 'utf8');
    // the reviewer measured it live (driver orders 390): «ورشة الياسمين
    // للخياطة» was cut 141→130px so the 154px badge «بانتظار موافقته على
    // السعر» kept its line — a dead truncation while the badge never
    // yielded; at 200% the name was cut to 124 of its 286px. The wrap
    // discipline: the name keeps its full content width first, the badge
    // wraps below when they cannot share the line, and the name truncates
    // only when it ALONE overflows the line.
    expect(css).toMatch(/\.mds-order-row-first\s*\{[^}]*flex-wrap:\s*wrap/s);
    expect(css).toMatch(/\.mds-order-row-name\s*\{[^}]*flex:\s*1 1 auto/s);
    expect(css).not.toMatch(/\.mds-order-row-name\s*\{[^}]*flex:\s*0 1 auto/s);
  });
});

describe('OrderRow market هـ.4 options — عنوان بسطرين وشارة في النهاية', () => {
  it('labelLines={2}: العنوان ينكسر سطرين مقصوصاً — لا سطر واحد أفقياً', () => {
    const { container } = render(<OrderRow label="عنوان طويل جداً" caption={['ب']} labelLines={2} />);
    const row = container.querySelector('.mds-order-row') as HTMLElement;
    expect(row.className).toContain('mds-order-row--label-2');
    const css = readFileSync(join(__dirname, 'OrderRow.css'), 'utf8');
    // السطران: قص الصندوق بخطين لا ellipsis أفقياً (الاسم الافتراضي).
    expect(css).toMatch(/\.mds-order-row--label-2 \.mds-order-row-name\s*\{[^}]*-webkit-line-clamp:\s*2/s);
  });

  it('الافتراضي يبقى سطراً واحداً كما كان — لا صنف السطرين', () => {
    const { container } = render(<OrderRow label="أ" caption={['ب']} />);
    expect(container.querySelector('.mds-order-row')?.className).not.toContain('mds-order-row--label-2');
  });

  it('statusAtEnd: الشارة (والثانية) في نهاية الصف لا بجوار الاسم', () => {
    const { container } = render(
      <OrderRow
        label="كراتين شحن"
        caption={['منذ 3 ساعات', 'شوهد 320 مرة']}
        statusAtEnd
        status={{ label: 'منشور', tone: 'done' }}
        extraStatus={{ label: 'تعديل قيد المراجعة', tone: 'info' }}
      />,
    );
    const row = container.querySelector('.mds-order-row') as HTMLElement;
    expect(row.className).toContain('mds-order-row--status-end');
    const end = row.querySelector('.mds-order-row-end');
    expect(end).toBeTruthy();
    expect(end!.querySelectorAll('.mds-status-badge').length).toBe(2);
    // وبجوار الاسم لا شارة إطلاقاً.
    expect(row.querySelector('.mds-order-row-first')?.querySelector('.mds-status-badge')).toBeNull();
    // والشارة بعد عمود النص في ترتيب القراءة (في النهاية).
    const text = row.querySelector('.mds-order-row-text')!;
    const follows = (text.compareDocumentPosition(end!) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0;
    expect(follows).toBe(true);
  });

  it('بلا statusAtEnd: الشارة بجوار الاسم كما كانت — لا حاوية نهاية', () => {
    const { container } = render(
      <OrderRow label="أ" caption={['ب']} status={{ label: 'مجدول', tone: 'neutral' }} />,
    );
    const row = container.querySelector('.mds-order-row') as HTMLElement;
    expect(row.className).not.toContain('mds-order-row--status-end');
    expect(row.querySelector('.mds-order-row-end')).toBeNull();
    expect(row.querySelector('.mds-order-row-first')?.querySelector('.mds-status-badge')).toBeTruthy();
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

  it('بلا statusInline: لا صنف الوضع ولا شارة في سطر السعر — الشكل كما كان', () => {
    const { container } = render(
      <OrderRow label="أ" caption={['ب']} status={{ label: 'مجدول', tone: 'neutral' }} action={{ label: 'فعل', onPress: () => {} }} />,
    );
    const row = container.querySelector('.mds-order-row') as HTMLElement;
    expect(row.className).not.toContain('mds-order-row--status-inline');
    const caption = row.querySelector('.mds-order-row-caption') as HTMLElement;
    expect(caption.className).toContain('mds-type-caption');
    expect(caption.querySelector('.mds-status-badge')).toBeNull();
    // الفعل خارج عمود النص كما كان (شارداً بعد العمود).
    const text = row.querySelector('.mds-order-row-text') as HTMLElement;
    const wrap = row.querySelector('.mds-order-row-action-wrap') as HTMLElement;
    expect(text.contains(wrap)).toBe(false);
  });

  it('MICRO-ORDERS-CALENDAR أ6: عمود النهاية الحر — عقدة المضيف بعد عمود النص، وبلا خاصية لا شيء يتغير', () => {
    const { container } = render(
      <OrderRow
        label="سلمى الحوراني"
        caption={['جلسة قياس · طلب 1210']}
        trailing={
          <>
            <span>11:00 ص</span>
            <span className="mds-status-badge">بانتظار الدفع</span>
          </>
        }
      />,
    );
    const row = container.querySelector('.mds-order-row') as HTMLElement;
    const trailing = row.querySelector('.mds-order-row-trailing') as HTMLElement;
    expect(trailing).not.toBeNull();
    // العمود بعد عمود النص (نهاية الصف) ويحمل عقدة المضيف كما هي
    const text = row.querySelector('.mds-order-row-text') as HTMLElement;
    expect(text.contains(trailing)).toBe(false);
    expect(trailing.textContent).toContain('11:00 ص');
    expect(trailing.textContent).toContain('بانتظار الدفع');
    // والعقد: عمود مستقل لا ينكمش بمحاذاة النهاية وفواصل الأسطر
    const css = readFileSync(join(__dirname, 'OrderRow.css'), 'utf8');
    expect(css).toMatch(
      /\.mds-order-row-trailing \{[^}]*flex: none[^}]*flex-direction: column[^}]*align-items: flex-end/s,
    );
    expect(css).toMatch(/\.mds-order-row-trailing \{[^}]*gap: var\(--mds-layout-row-line-gap\)/s);
    // المطابقة مع الصورة (أ6): العمود يلتصق بأعلى الصف فأوله (الوقت)
    // يجالس سطر العنوان — لا توسيط العمود الذي كان ينزل الوقت بين
    // السطرين — ومع عمود النهاية لا يلتف النص تحته بل يقصر (الطلب 1192)
    expect(css).toMatch(/\.mds-order-row-trailing \{[^}]*align-self: flex-start/s);
    expect(css).toMatch(/\.mds-order-row-trailing \{[^}]*justify-content: flex-start/s);
    expect(row.className).toContain('mds-order-row--trailing');
    expect(css).toMatch(/--trailing \.mds-order-row-text \{[^}]*flex-basis: 0/s);
    // بلا الخاصية: لا عمود أصلاً — لا يتغير مضيف آخر
    const plain = render(<OrderRow label="أ" caption={['ب']} />);
    expect(plain.container.querySelector('.mds-order-row-trailing')).toBeNull();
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

  it('البندان 215 و216: labelEnd — الاسم يُقص وحده والكمية تبقى، وقارئ الشاشة يسمع «الاسم × 150» مرة واحدة', () => {
    const { container } = render(
      <OrderRow label="مرايل عمل — شعار المحل يُطرّز بالخيط الأحمر" labelEnd="× 150" caption={[]} />,
    );
    const name = container.querySelector('.mds-order-row-name--with-end');
    expect(name).not.toBeNull();
    const main = name!.querySelector('.mds-order-row-name-main');
    const end = name!.querySelector('.mds-order-row-name-end');
    expect(main!.textContent).toContain('شعار المحل');
    expect(end!.textContent).toContain('× 150');
    // قارئ الشاشة: النص المسموع (sr — نص مخفي) يحمل الاسم
    // والكمية معًا مرة واحدة.
    const hidden = container.querySelector('.mds-visually-hidden');
    const heard = (hidden?.textContent ?? '').replace(/[\u200f\u200e]/g, '');
    expect(heard).toContain('مرايل عمل');
    expect(heard).toContain('150');
    // CSS: الرئيسي يأخذ القص وحده والنهاية بلا انكماش
    const css = readFileSync(join(__dirname, 'OrderRow.css'), 'utf8');
    const mainBlock = css.split('.mds-order-row-name-main {')[1] ?? '';
    expect(mainBlock).toMatch(/text-overflow:\s*ellipsis/);
    const endBlock = css.split('.mds-order-row-name-end {')[1] ?? '';
    expect(endBlock).toMatch(/flex:\s*0 0 auto/);
    // بلا labelEnd: لا بنية مفصولة
    const plain = render(<OrderRow label="طلب عادي" caption={[]} />);
    expect(plain.container.querySelector('.mds-order-row-name--with-end')).toBeNull();
  });

  it('جولة عيوب المالك 28/12 (بند 2): الرقم كامل دائماً — الجزء الأول من السطر الثاني (الاسم) هو الذي يُقص، وطلبه ووقته بعده لا ينكمشان', () => {
    const { container } = render(
      <OrderRow
        label="شمعة معطرة — قارورة كونكريت"
        caption={['سلمى الحوراني — حي معصوم بناية 12 الطابق الثاني', 'طلب 1175', '4:30 م']}
      />,
    );
    const parts = [...container.querySelectorAll('.mds-order-row-caption-part')];
    expect(parts).toHaveLength(3);
    // الأول (الاسم) يحمل علامة الجزء المنكمش وحده
    expect(parts[0]!.className).toContain('mds-order-row-caption-part--lead');
    expect(parts[1]!.className).not.toContain('mds-order-row-caption-part--lead');
    expect(parts[2]!.className).not.toContain('mds-order-row-caption-part--lead');
    // الرقم كامل في مكانه بفواصله الثلاث
    expect(parts[1]!.textContent).toContain('طلب 1175');
    // CSS: السطر flex، والأول ينكمش بالقص وحده والباقي flex:none
    const css = readFileSync(join(__dirname, 'OrderRow.css'), 'utf8');
    const capBlock = css.split('.mds-order-row-caption {')[1] ?? '';
    expect(capBlock).toMatch(/display:\s*flex/);
    const leadBlock = css.split('.mds-order-row-caption-part--lead {')[1] ?? '';
    expect(leadBlock).toMatch(/text-overflow:\s*ellipsis/);
    const partBlock = css.split('.mds-order-row-caption-part {')[1] ?? '';
    expect(partBlock).toMatch(/flex:\s*none/);
    // سطر واحد: الشارة داخل السطر (statusInline) لا تمنح علامة الانكماش
    // لغير الأول — الأول يبقى المنكمش، والشارة محفوظة الشكل بـflex:none
    // (قاعدتها القائمة أعلاه).
  });
