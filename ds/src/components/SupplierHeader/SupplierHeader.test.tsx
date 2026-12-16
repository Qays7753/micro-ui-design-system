import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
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
    expect(container.querySelector('.mds-supplier-header-verified')?.textContent).toBe(ar['supplier.verified'].text);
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
