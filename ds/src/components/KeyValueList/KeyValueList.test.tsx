import { render, cleanup } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Money } from '../Money/index';
import { Well } from '../Well/index';
import { KeyValueList } from './KeyValueList';
import { KeyValueListStates } from './KeyValueList.states';

const ITEMS = [
  { label: 'الهاتف', value: '079 123 4567' },
  { label: 'المنطقة', value: 'طبربور' },
  { label: 'أطول اسم للعميل المسجل في النظام اليوم' },
];

describe('KeyValueList (BATCH2-SPECS §1.15)', () => {
  afterEach(() => cleanup());

  it('renders a real description list: dl > pair > dt + dd (criterion 1, §1.15-7)', () => {
    const { container } = render(<KeyValueList items={ITEMS} />);
    const dl = container.querySelector('dl');
    expect(dl).not.toBeNull();
    expect(dl?.querySelectorAll('dt').length).toBe(3);
    expect(dl?.querySelectorAll('dd').length).toBe(3);
    expect(dl?.querySelector('dt')?.textContent).toBe('الهاتف');
    expect(KeyValueListStates).toContain('default');
  });

  it('string values isolate their direction in a bdi; the block keeps the column alignment (§1.15-2)', () => {
    const { container } = render(<KeyValueList items={ITEMS} />);
    const values = container.querySelectorAll('dd');
    // The dd itself takes NO dir — the block inherits the container's
    // direction (the column stays start-aligned); the TEXT rides bdi.
    expect(values[0].getAttribute('dir')).toBeNull();
    const phone = values[0].querySelector('bdi');
    expect(phone?.getAttribute('dir')).toBe('auto');
    expect(phone?.textContent).toBe('079 123 4567');
    const region = values[1].querySelector('bdi');
    expect(region?.getAttribute('dir')).toBe('auto');
    expect(region?.textContent).toBe('طبربور');
  });

  it('a missing value renders «—», never a zero (§1.15-4 + BRIEF 8)', () => {
    const { container } = render(<KeyValueList items={ITEMS} />);
    expect(container.querySelectorAll('dd')[2].textContent).toBe('—');
    expect(container.querySelectorAll('dd')[2].className).toContain('mds-key-value-value--missing');
  });

  it('node values render composed — Money for amounts (§1.15-2)', () => {
    const { container } = render(
      <KeyValueList items={[{ label: 'المبلغ', value: <Money value="25" /> }]} />,
    );
    expect(container.querySelector('dd .mds-money')).not.toBeNull();
    // A composed node takes no dir attribute (the app owns direction).
    expect(container.querySelector('dd')?.getAttribute('dir')).toBeNull();
  });

  it('loading rests the pairs on skeletons with aria-busy (§1.15-4)', () => {
    const { container } = render(<KeyValueList items={ITEMS} state="loading" />);
    expect(container.querySelectorAll('.mds-skeleton').length).toBe(6);
    expect(container.querySelectorAll('dt[aria-hidden="true"]').length).toBe(3);
    expect(container.querySelector('dl')?.getAttribute('aria-busy')).toBe('true');
    // The real pairs are gone while loading.
    expect(container.querySelectorAll('dt').length).toBe(3);
    expect(container.textContent).not.toContain('طبربور');
  });

  it('the pair rhythm rides the two layout tokens (criterion 2)', () => {
    const css = readFileSync(join(__dirname, 'KeyValueList.css'), 'utf8');
    expect(css).toContain('gap: var(--mds-layout-row-gap)');
    expect(css).toContain('gap: var(--mds-layout-row-line-gap)');
    // No vertical borders, no line ceiling on the value (§1.15-6).
    expect(css).not.toContain('border-left');
    expect(css).not.toContain('border-right');
    expect(css).toContain('white-space: normal');
  });

  it('sits inside a Well as the app composes it (23.21 allow-list)', () => {
    const { container } = render(
      <Well>
        <KeyValueList items={ITEMS} />
      </Well>,
    );
    expect(container.querySelector('.mds-well dl')).not.toBeNull();
  });
});

describe('KeyValueList market variant (A9 — السوق 2.1.5)', () => {
  it('variant="icon": الأيقونة مكان المفتاح المرئي والمفتاح كلمة القارئ', () => {
    const { container } = render(
      <KeyValueList
        variant="icon"
        items={[{ label: 'الموقع', value: 'خلدا، عمان', icon: <span className="i" /> }]}
      />,
    );
    expect(container.querySelector('.mds-key-value--icon')).toBeTruthy();
    const term = container.querySelector('dt');
    expect(term?.className).toContain('mds-visually-hidden');
    expect(term?.textContent).toBe('الموقع');
    const icon = container.querySelector('.mds-key-value-icon');
    expect(icon?.getAttribute('aria-hidden')).toBe('true');
  });

  it('items[].trailing: شارة بعد القيمة تنكسر سطراً عند الضيق', () => {
    const { container } = render(
      <KeyValueList
        items={[{ label: 'الدفع', value: 'نقداً', trailing: <span className="badge" /> }]}
      />,
    );
    expect(container.querySelector('.mds-key-value-trailing .badge')).toBeTruthy();
  });

  it('الافتراضي كما كان بلا أيقونة ولا variant', () => {
    const { container } = render(
      <KeyValueList items={[{ label: 'الهاتف', value: '079' }]} />,
    );
    expect(container.querySelector('.mds-key-value--icon')).toBeNull();
    expect(container.querySelector('.mds-key-value-icon')).toBeNull();
    expect(container.querySelector('dt')?.textContent).toBe('الهاتف');
  });
});

describe('KeyValueList columns (هـ.3 — MICRO-VISUAL-POLISH-1.0)', () => {
  it('columns={2}: خلايا بعمودين — قواعد الشبكة على الجذر نفسه وعدد الأعمدة 2', () => {
    const { container } = render(
      <KeyValueList
        variant="icon"
        columns={2}
        items={[
          { label: 'التوصيل', value: 'كل الأردن', icon: <span className="i" /> },
          { label: 'طرق الدفع', value: 'نقداً · CliQ', icon: <span className="i" /> },
          { label: 'أقل طلب', value: '10 كراتين', icon: <span className="i" /> },
        ]}
      />,
    );
    const dl = container.querySelector('dl');
    expect(dl?.className).toContain('mds-key-value--cols-2');
  });

  it('الافتراضي يبقى عموداً واحداً كما كان — لا صنف عمودين', () => {
    const { container } = render(<KeyValueList items={[{ label: 'الهاتف', value: '079' }]} />);
    expect(container.querySelector('dl')?.className).not.toContain('mds-key-value--cols-2');
  });
});


describe('KeyValueList القرار 85 (§2.5)', () => {
  it('a direction declares a STRING value an amount — Money owns it in the meaning color', () => {
    const { container } = render(
      <KeyValueList
        items={[
          { label: 'المدفوع', value: '35.000', direction: 'in' },
          { label: 'الباقي', value: '45.000', direction: 'out' },
          { label: 'الهاتف', value: '0790000000' },
        ]}
      />,
    );
    const values = container.querySelectorAll('.mds-key-value-value');
    expect(values[0]?.querySelector('.mds-money--in')).not.toBeNull();
    expect(values[1]?.querySelector('.mds-money--out')).not.toBeNull();
    expect(values[2]?.querySelector('.mds-money')).toBeNull();
  });
});

describe('KeyValueList layout="inline" (R3/5 — design-kit/8-edit-movement V01)', () => {
  it('layout="inline": صنف الصف الواحد على الجذر؛ الافتراضي دونه', () => {
    const { container, rerender } = render(<KeyValueList layout="inline" items={ITEMS} />);
    expect(container.querySelector('dl')?.className).toContain('mds-key-value--inline');
    rerender(<KeyValueList items={ITEMS} />);
    expect(container.querySelector('dl')?.className).not.toContain('mds-key-value--inline');
  });

  it('الصف الواحد مقيد برموزه: أرضية 44 وخط شعري line-table بين الصفوف والاسم 14 على سطر 24', () => {
    const css = readFileSync(join(__dirname, 'KeyValueList.css'), 'utf8');
    const block = css.slice(css.indexOf('.mds-key-value--inline {'), css.indexOf('/* A9 (market'));
    expect(block).toContain('gap: var(--mds-space-12)');
    expect(block).toContain('min-block-size: var(--mds-size-movement-detail-row)');
    expect(block).toContain('border-block-start: var(--mds-border-hairline) solid var(--mds-color-line-table)');
    expect(block).toContain('font-size: var(--mds-type-label-size)');
    expect(block).toContain('line-height: var(--mds-type-body-strong-line)');
    expect(block).toContain('font-weight: var(--mds-type-body-weight)');
    expect(block).toContain('font-weight: var(--mds-type-body-strong-weight)');
    expect(block).toContain('text-align: end');
    // The vertical default is untouched: the row floor and the hairline live
    // under the inline root alone.
    expect(css.match(/min-block-size/g)?.length).toBe(1);
    expect(css.match(/mds-color-line-table/g)?.length).toBe(1);
    // قاعدة الأيقونة (شبكة سطر واحد أصلًا) بعدها فتغلبها إن اجتمعتا.
    expect(css.indexOf('.mds-key-value--inline .mds-key-value-pair')).toBeLessThan(css.indexOf('.mds-key-value--icon .mds-key-value-pair'));
  });

  it('البند في الصف الواحد يبقى dt ثم dd: القيمة الناقصة «—» والمبلغ عبر Money كما كانا', () => {
    const { container } = render(
      <KeyValueList
        layout="inline"
        items={[
          { label: 'النوع', value: 'مصروف، مواد خام' },
          { label: 'ملاحظة' },
          { label: 'المبلغ', value: '9.500', direction: 'out' },
        ]}
      />,
    );
    const pairs = container.querySelectorAll('.mds-key-value-pair');
    expect(pairs.length).toBe(3);
    for (const pair of pairs) {
      expect(pair.children[0]?.tagName).toBe('DT');
      expect(pair.children[1]?.tagName).toBe('DD');
    }
    expect(container.querySelectorAll('dd')[1]?.textContent).toBe('—');
    expect(container.querySelectorAll('dd')[2]?.querySelector('.mds-money--out')).not.toBeNull();
  });
});
