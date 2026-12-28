/**
 * SearchFilters — «حدّد بحثك» (MICRO-R7، النقطة 10). ثلاث قطع:
 * FilterBar فوق النتائج، وFilterGroup وFilterRow داخل صفحة الخيارات.
 * الصفحة نفسها Sheet size="full". المكوّن لا يفلتر: القيم والعدد من المضيف.
 */
import { SaveIcon, CloseIcon, FiltersIcon, ForwardIcon } from '../../icons';
import type { FilterBarProps, FilterGroupProps, FilterRowProps } from './SearchFilters.types';
import './SearchFilters.css';

export function FilterBar({ label, count, onOpen, saved, quick, quickLabel }: FilterBarProps) {
  return (
    <div className="mds-filter-bar" data-ds-check="filter-bar">
      <div className="mds-filter-bar-main">
        <button type="button" className="mds-filter-bar-open" onClick={onOpen}>
          <FiltersIcon size={20} />
          {label}
          {count > 0 ? <span className="mds-filter-bar-count">{count}</span> : null}
        </button>
        {saved ? (
          <button type="button" className="mds-filter-bar-saved" aria-label={saved.label} aria-pressed={saved.selected} onClick={saved.onPress}>
            <SaveIcon size={24} weight={saved.selected ? 'fill' : 'regular'} />
          </button>
        ) : null}
      </div>
      <div className="mds-filter-bar-quick" role="group" aria-label={quickLabel}>
        {quick.map((q) => (
          /* الحبة 40 في لمس 48 (::before النطاق) — عقد FilterChips نفسه
             (23.16): الصندوق أصغر من touch-min بتصميم، فتُعفى من فحص
             الـ48 للصندوق (ds-small-screen)؛ الضغط يبقى مفحوصاً
             (ds-states) — العفاء المجرد لا يخرجه من فحص الضغط. */
          <button
            key={q.id}
            type="button"
            className="mds-filter-bar-chip"
            aria-pressed={q.selected}
            data-ds-exempt=""
            onClick={q.onPress}
          >
            {q.label}
            {q.selected ? <CloseIcon size={14} /> : null}
          </button>
        ))}
      </div>
    </div>
  );
}

export function FilterGroup({ title, children }: FilterGroupProps) {
  return (
    <section className="mds-filter-group">
      {title ? <h3 className="mds-filter-group-title mds-type-body-strong">{title}</h3> : null}
      {children}
    </section>
  );
}

export function FilterRow({ label, value, chosen, onPress }: FilterRowProps) {
  return (
    <button type="button" className="mds-filter-row" onClick={onPress}>
      <span>{label}</span>
      <span className={`mds-filter-row-value${chosen ? ' mds-filter-row-value--chosen' : ''}`}>{value}</span>
      <ForwardIcon size={16} />
    </button>
  );
}

/**
 * مقبض العائلة — قطع «حدّد بحثك» الثلاث في اسم واحد (عقد البنية:
 * ملف المجلد الرئيسي يصدّر اسم المجلد). القطع تُستورد بأسمائها؛
 * المقبض مرجع واحد للعائلة لا مكوّن يُرسم.
 */
export const SearchFilters = { FilterBar, FilterGroup, FilterRow };
