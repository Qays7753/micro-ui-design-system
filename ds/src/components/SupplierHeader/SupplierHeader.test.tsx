import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ar } from '../../i18n/ar';
import { offersCountWord, SupplierHeader } from './SupplierHeader';

describe('SupplierHeader (BATCH2-SPECS §5.4)', () => {
  it('125(ب)/#106: the caption isolates its date run — «عضو منذ 03/2025» keeps 03/2025 in one bdi dir=ltr', () => {
    const { container } = render(<SupplierHeader label="مخبز الأصيل" caption="منتج محلي · عضو منذ 03/2025" />);
    const cap = container.querySelector('.mds-supplier-header-caption') as HTMLElement;
    expect(cap).not.toBeNull();
    const bdi = cap.querySelector('bdi.mds-isolated-value') as HTMLElement;
    expect(bdi).not.toBeNull();
    expect(bdi.getAttribute('dir')).toBe('ltr');
    expect(bdi.textContent).toBe('03/2025');
    expect(cap.textContent).toContain('منتج محلي');
  });

  it('renders the name (NOT a heading — السوق 2.1.6/L7) and the area/count caption', () => {
    const { container } = render(<SupplierHeader label="مخبز الأصيل للجملة" caption="إربد" items={12} />);
    // الاسم ليس heading (السوق 2.1.6 قارئ الشاشة؛ وL7: مربع الشريط هو h1 الوحيد)
    expect(container.querySelector('h1, h2, h3, h4, h5, h6')).toBeNull();
    expect(container.querySelector('.mds-supplier-header-name')?.textContent).toBe('مخبز الأصيل للجملة');
    expect(screen.getByText(/إربد/).textContent).toContain('12');
  });

  it('the count wording follows 24.1(8) (ق1)', () => {
    expect(offersCountWord(0)).toContain('0');
    expect(offersCountWord(1)).toBe('عرض واحد');
    expect(offersCountWord(2)).toBe('عرضان');
    expect(offersCountWord(3)).toBe('3 عروض');
    expect(offersCountWord(11)).toBe('11 عرضاً');
  });

  it('approved: the aria reads «معتمد» (§5.4 item 7)', () => {
    render(<SupplierHeader label="مخبز" approved caption="إربد" items={12} />);
    expect(screen.getByText(/مخبز/).closest('div')?.getAttribute('aria-label')).toContain('معتمد');
  });

  it('loading: skeletons, no name', () => {
    const { container } = render(<SupplierHeader label="مخبز" state="loading" />);
    expect(container.querySelector('h1')).toBeNull();
    expect(container.querySelector('.mds-skeleton')).not.toBeNull();
  });
});


describe('SupplierHeader market options (A9 — السوق 2.1.6)', () => {
  it('size="sm": سطر المورد — الاسم body-strong والرابط وحده يُضغط', () => {
    const { container } = render(
      <SupplierHeader
        size="sm"
        label="مخبز الأصيل للجملة"
        caption="جملة · عضو منذ 03/2024"
        items={12}
        approved
        link={{ label: 'إعلانات أخرى من مخبز الأصيل للجملة (12)', href: '#m04' }}
      />,
    );
    expect(container.querySelector('.mds-supplier-header--sm')).toBeTruthy();
    expect(container.querySelector('.mds-supplier-header-name')?.className).toContain('mds-type-body-strong');
    // FIX-LIBRARY 84 (13-market S12 .rw): «موثّق · 12 إعلانًا آخر» is ONE secondary line under the name
    const caption = container.querySelector('.mds-supplier-header-caption');
    expect(caption?.textContent).toContain(`${ar['supplier.verified'].text}\u00A0·\u00A012 إعلانًا آخر`);
    expect(container.querySelector('.mds-supplier-header-verified')).toBeNull();
    const link = container.querySelector('.mds-supplier-header-link');
    expect(link?.getAttribute('href')).toBe('#m04');
    expect(link?.querySelector('svg')).toBeTruthy();
  });

  it('الافتراضي md كما كان: الاسم بنمط title-section وليس heading، ولا شارة موثّق ولا سطر رابط', () => {
    const { container } = render(
      <SupplierHeader label="مخبز الأصيل للجملة" caption="إربد" items={12} approved />,
    );
    expect(container.querySelector('.mds-supplier-header--sm')).toBeNull();
    expect(container.querySelector('h1')).toBeNull();
    // النمط المرئي title-section يطبقه صنف الاسم نفسه في CSS (5.4)
    expect(container.querySelector('p.mds-supplier-header-name')).toBeTruthy();
    expect(container.querySelector('.mds-supplier-header-verified')).toBeNull();
    expect(container.querySelector('.mds-supplier-header-link')).toBeNull();
  });
});

describe('SupplierHeader pressable row (هـ.3 — MICRO-VISUAL-POLISH-1.0)', () => {
  it('FIX-LIBRARY 84 (S12 .rw): card draws the white card and the arrow alone; the md page header keeps «عرضاً»', () => {
    const { container, unmount } = render(
      <SupplierHeader size="sm" card label="مؤسسة الخطيب للتغليف" approved items={6} onPress={() => {}} />,
    );
    const root = container.querySelector('.mds-supplier-header') as HTMLElement;
    expect(root.className).toContain('mds-supplier-header--card');
    expect(container.querySelector('.mds-supplier-header-action-label')).toBeNull();
    expect(container.querySelector('.mds-supplier-header-action svg')).toBeTruthy();
    expect(container.querySelector('.mds-supplier-header-caption')?.textContent).toBe(`${ar['supplier.verified'].text}\u00A0·\u00A06 إعلانات أخرى`);
    const css = readFileSync(join(__dirname, 'SupplierHeader.css'), 'utf8');
    expect(css).toMatch(/\.mds-supplier-header--card\s*\{[^}]*--mds-radius-lg/);
    unmount();
    const md = render(<SupplierHeader label="مخبز الأصيل" items={12} />);
    expect(md.container.querySelector('.mds-supplier-header-caption')?.textContent).toContain('12 عرضاً');
  });

  it('onPress: الصف كله زر واحد — role=button ومساس لوحة المفاتيح Enter وSpace وذيل الفعل بالتسمية والسهم', async () => {
    const pressed: string[] = [];
    const { container } = render(
      <SupplierHeader
        size="sm"
        label="مؤسسة الخطيب للتغليف"
        caption="الزرقاء"
        approved
        actionLabel="إعلانات أخرى"
        onPress={() => pressed.push('open')}
      />,
    );
    const row = container.querySelector('.mds-supplier-header') as HTMLElement;
    expect(row.getAttribute('role')).toBe('button');
    expect(row.getAttribute('tabIndex')).toBe('0');
    expect(row.className).toContain('mds-supplier-header--pressable');
    // قارئ الشاشة: الاسم ثم التوثيق ثم المدينة ثم الفعل — جملة واحدة.
    expect(row.getAttribute('aria-label')).toContain('مؤسسة الخطيب للتغليف');
    expect(row.getAttribute('aria-label')).toContain(ar['quote.approved'].text);
    expect(row.getAttribute('aria-label')).toContain('الزرقاء');
    expect(row.getAttribute('aria-label')).toContain('إعلانات أخرى');
    // ذيل الفعل: التسمية والسهم معاً في نهاية الصف.
    const action = row.querySelector('.mds-supplier-header-action');
    expect(action?.textContent).toContain('إعلانات أخرى');
    expect(action?.querySelector('svg')).toBeTruthy();
    // المساس: أحداث المؤشر (نمط usePress) وEnter وSpace — كلاهما يفتح،
    // ومرة واحدة لكل ضغطة.
    row.focus();
    fireEvent.keyDown(row, { key: 'Enter' });
    fireEvent.keyDown(row, { key: ' ' });
    await waitFor(() => expect(pressed).toEqual(['open', 'open']));
    // وضغطة المؤشر (لمس) تفتح أيضاً.
    fireEvent.pointerDown(row, { pointerId: 1 });
    fireEvent.pointerUp(row, { pointerId: 1 });
    await waitFor(() => expect(pressed).toHaveLength(3));
  });

  it('بلا onPress: الصف كما كان — ليس زراً ولا مساساً ولا ذيل فعل', () => {
    const { container } = render(
      <SupplierHeader size="sm" label="مخبز" caption="عمان" actionLabel="إعلانات أخرى" />,
    );
    const row = container.querySelector('.mds-supplier-header') as HTMLElement;
    expect(row.getAttribute('role')).toBeNull();
    expect(row.getAttribute('tabIndex')).toBeNull();
    expect(row.className).not.toContain('mds-supplier-header--pressable');
    expect(row.querySelector('.mds-supplier-header-action')).toBeNull();
  });
});
