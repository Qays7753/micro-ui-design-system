import { useState } from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { FilterBar, FilterGroup, FilterRow } from './index';
import { ActionBar } from '../ActionBar/index';
import { Button } from '../Button/index';
import { FilterChips } from '../FilterChips/index';
import { Sheet } from '../Sheet/index';

const quick = [
  { id: 'a', label: 'من عمّان', selected: true, onPress: vi.fn() },
  { id: 'b', label: 'بكب', selected: false, onPress: vi.fn() },
];

describe('SearchFilters (MICRO-R7)', () => {
  it('العدد يظهر فوق الصفر فقط، والمختار aria-pressed', () => {
    const open = vi.fn();
    const { container, rerender } = render(<FilterBar label="حدّد بحثك" count={0} onOpen={open} quick={quick} quickLabel="بحث سريع" />);
    expect(container.querySelector('.mds-filter-bar-count')).toBeNull();
    rerender(<FilterBar label="حدّد بحثك" count={2} onOpen={open} quick={quick} quickLabel="بحث سريع" />);
    expect(container.querySelector('.mds-filter-bar-count')?.textContent).toBe('2');
    expect(screen.getByRole('button', { name: 'من عمّان' }).getAttribute('aria-pressed')).toBe('true');
    fireEvent.click(screen.getByRole('button', { name: 'بكب' }));
    expect(quick[1].onPress).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole('button', { name: /حدّد بحثك/ }));
    expect(open).toHaveBeenCalledTimes(1);
  });

  it('زر المحفوظين يظهر حين يُمرر وحده', () => {
    const { rerender } = render(<FilterBar label="حدّد بحثك" count={0} onOpen={() => {}} quick={[]} quickLabel="بحث سريع" />);
    expect(screen.queryByRole('button', { name: 'المحفوظون' })).toBeNull();
    rerender(<FilterBar label="حدّد بحثك" count={0} onOpen={() => {}} saved={{ label: 'المحفوظون', selected: true, onPress: () => {} }} quick={[]} quickLabel="بحث سريع" />);
    expect(screen.getByRole('button', { name: 'المحفوظون' }).getAttribute('aria-pressed')).toBe('true');
  });

  it('صف الاختيار يقول الاسم والقيمة', () => {
    const press = vi.fn();
    render(<FilterRow label="من أين؟" value="عمّان" chosen onPress={press} />);
    fireEvent.click(screen.getByRole('button', { name: /من أين؟\s*عمّان/ }));
    expect(press).toHaveBeenCalledTimes(1);
  });

  /* ── القسم 4 من README النقطة 10: كل قاعدة لها اختبار ── */

  it('الصف السريع (ق1 وق6): الضغط ينعكس فوراً والثاني يزيله — والمختار أولاً بترتيب المضيف', () => {
    /* مضيف مصغّر كالشاشة: الضغط يقلب الحالة في الحال (النتائج تتغير
       فوراً)، والمضيف يعيد ترتيب الصف: المختار أولاً ثم الباقي (ق6). */
    function QuickHost() {
      const [sel, setSel] = useState<string[]>([]);
      const row = [
        { id: 'amman', label: 'من عمّان' },
        { id: 'zarqa', label: 'إلى الزرقاء' },
        { id: 'works', label: 'يعمل اليوم' },
      ]
        .map((q) => ({ ...q, selected: sel.includes(q.id), onPress: () => setSel((s) => (s.includes(q.id) ? s.filter((x) => x !== q.id) : [...s, q.id])) }))
        // ق6: المختار أولاً (ترتيب المضيف)، ثم السريعة غير المختارة.
        .sort((x, y) => Number(y.selected) - Number(x.selected));
      return <FilterBar label="حدّد بحثك" count={sel.length} onOpen={() => {}} quick={row} quickLabel="بحث سريع" />;
    }
    const { container } = render(<QuickHost />);
    // ق6: البكر يُرسم بترتيب المضيف — «من عمّان» (المختار) أول الصف.
    const chips = container.querySelectorAll('.mds-filter-bar-chip');
    expect(chips[0]?.textContent).toBe('من عمّان');
    expect(chips[0]?.textContent).not.toBe('يعمل اليوم');
    // ق1: الضغطة الأولى تختار — يظهر ✕ على الرقاقة ويرتفع العدد.
    const works = screen.getByRole('button', { name: 'يعمل اليوم' });
    fireEvent.click(works);
    expect(screen.getByRole('button', { name: 'يعمل اليوم' }).getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByRole('button', { name: 'يعمل اليوم' }).querySelector('svg')).not.toBeNull();
    expect(container.querySelector('.mds-filter-bar-count')?.textContent).toBe('1');
    // ق6: المضيف يعيد الترتيب — المختار الآن أول الصف كترتيب المضيف.
    expect(container.querySelectorAll('.mds-filter-bar-chip')[0]?.textContent).toBe('يعمل اليوم');
    // ق1: الضغطة الثانية تزيله — يختفي ✕ ويعود العدد صفراً.
    fireEvent.click(screen.getByRole('button', { name: 'يعمل اليوم' }));
    expect(screen.getByRole('button', { name: 'يعمل اليوم' }).getAttribute('aria-pressed')).toBe('false');
    expect(screen.getByRole('button', { name: 'يعمل اليوم' }).querySelector('svg')).toBeNull();
    expect(container.querySelector('.mds-filter-bar-count')).toBeNull();
  });

  it('العدد على الزر (ق2 وق5): يتغير مع كل ضغطة — كل قسم واحد ولو فيه اختياران، وبين الأقسام معاً', () => {
    /* المضيف يحسب العدد كما يقول ق5: كل قسم فيه اختيار يُحسب واحداً
       ولو فيه اختياران، وكل مفتاح واحد، والبحث المكتوب لا يُحسب. */
    const SECTIONS: Record<string, string[]> = { route: ['amman', 'zarqa'], rating: ['r45'] };
    function CountHost() {
      const [sel, setSel] = useState<string[]>([]);
      const count = Object.values(SECTIONS).filter((ids) => ids.some((i) => sel.includes(i))).length;
      const row = [
        { id: 'amman', label: 'من عمّان' },
        { id: 'zarqa', label: 'إلى الزرقاء' },
        { id: 'r45', label: '4.5 وأعلى' },
      ].map((q) => ({ ...q, selected: sel.includes(q.id), onPress: () => setSel((s) => (s.includes(q.id) ? s.filter((x) => x !== q.id) : [...s, q.id])) }));
      return <FilterBar label="حدّد بحثك" count={count} onOpen={() => {}} quick={row} quickLabel="بحث سريع" />;
    }
    const { container } = render(<CountHost />);
    expect(container.querySelector('.mds-filter-bar-count')).toBeNull();
    // اختيار واحد في «الطريق» → العدد 1.
    fireEvent.click(screen.getByRole('button', { name: 'من عمّان' }));
    expect(container.querySelector('.mds-filter-bar-count')?.textContent).toBe('1');
    // الثاني في القسم نفسه → القسم يُحسب واحداً (ق5: ولو فيه اختياران).
    fireEvent.click(screen.getByRole('button', { name: 'إلى الزرقاء' }));
    expect(container.querySelector('.mds-filter-bar-count')?.textContent).toBe('1');
    // اختيار في «التقييم» (قسم آخر) → بين الأقسام: كلها معاً → 2.
    fireEvent.click(screen.getByRole('button', { name: '4.5 وأعلى' }));
    expect(container.querySelector('.mds-filter-bar-count')?.textContent).toBe('2');
  });

  it('الرجوع بلا تغيير (ق2 وق3 وق4): داخل الصفحة لا يتغير خلفها شيء، والرجوع يخرج بلا تغيير، والزر الثابت يطبّق ويغلق، و«امسح الكل» داخل الصفحة فقط', async () => {
    /* صفحة الخيارات كامل تركيبها عند المضيف: Sheet size="full" تحمل
       FilterGroup/FilterRow وFilterChips و«امسح الكل» وActionBar الثابت.
       المسودة (draft) داخل الصفحة وحدها؛ المطبَّق (applied) لا يتغير
       إلا بالزر الثابت. */
    function FiltersPageHost() {
      const [open, setOpen] = useState(true);
      const [applied, setApplied] = useState<string[]>([]);
      const [draft, setDraft] = useState<string[]>([]);
      const toggle = (id: string) => setDraft((d) => (d.includes(id) ? d.filter((x) => x !== id) : [...d, id]));
      return (
        <div>
          <FilterBar
            label="حدّد بحثك"
            count={applied.length}
            onOpen={() => setOpen(true)}
            quick={[{ id: 'amman', label: 'من عمّان', selected: applied.includes('amman'), onPress: () => { setApplied((a) => (a.includes('amman') ? a.filter((x) => x !== 'amman') : [...a, 'amman'])); setDraft((d) => (d.includes('amman') ? d.filter((x) => x !== 'amman') : [...d, 'amman'])); } }]}
            quickLabel="بحث سريع"
          />
          <span data-testid="applied">{applied.join('|')}</span>
          {open ? (
            <Sheet size="full" label="حدّد بحثك" onDismiss={() => setOpen(false)}>
              <FilterGroup title="الطريق">
                <FilterRow label="من أين؟" value={draft.includes('amman') ? 'عمّان' : 'أي مكان'} chosen={draft.includes('amman')} onPress={() => toggle('amman')} />
                <FilterRow label="إلى أين؟" value="أي مكان" chosen={false} onPress={() => {}} />
              </FilterGroup>
              <FilterGroup title="اليوم">
                <FilterChips
                  label="اختيارات"
                  leading={[
                    { value: 'today', label: 'اليوم' },
                    { value: 'tomorrow', label: 'غداً' },
                    { value: 'saturday', label: 'السبت' },
                  ]}
                  value={draft}
                  onChange={setDraft}
                />
              </FilterGroup>
              <Button variant="text" onPress={() => setDraft([])}>امسح الكل</Button>
              <ActionBar label="اعرض 8 سائقين" onPress={() => { setApplied(draft); setOpen(false); }} />
            </Sheet>
          ) : null}
        </div>
      );
    }
    const { container } = render(<FiltersPageHost />);
    // ق2: داخل الصفحة لا يتغير شيء خلفها — نغيّر المسودة والعدد لا يظهر.
    const tomorrow = screen.getByRole('button', { name: 'غداً' });
    fireEvent.pointerDown(tomorrow);
    fireEvent.pointerUp(tomorrow);
    await waitFor(() => expect(screen.getByTestId('applied').textContent).toBe(''));
    expect(container.querySelector('.mds-filter-bar-count')).toBeNull();
    // ق3: الرجوع يخرج بلا تغيير — المسودة ضاعت والمطبَّق كما كان.
    // MICRO-R7 12 §2 (TEXTS): زر أول شاشة الكتابة صار ✕ واسمه للقارئ
    // «أغلق» — الصفحة Sheet size="full" فيلبس العقد الجديد، وبيت الاختبار
    // واحد: الخروج بلا تغيير.
    const back = screen.getByRole('button', { name: 'أغلق' });
    fireEvent.pointerDown(back);
    fireEvent.pointerUp(back);
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    expect(screen.getByTestId('applied').textContent).toBe('');
    // نفتح الصفحة ثانية — الرجوع بلا تغيير، والزر الثابت يطبّق ويغلق.
    fireEvent.click(screen.getByRole('button', { name: /حدّد بحثك/ }));
    await waitFor(() => expect(screen.getByRole('dialog')).not.toBeNull());
    // ق4: «امسح الكل» تمسح داخل الصفحة فقط — المطبَّق لا يُمسّ.
    fireEvent.click(screen.getByRole('button', { name: 'امسح الكل' }));
    expect(screen.getByRole('button', { name: 'غداً' }).getAttribute('aria-pressed')).toBe('false');
    expect(screen.getByTestId('applied').textContent).toBe('');
    // نعيد اختياراً في المسودة ثم ق3: الزر الثابت يطبّق ويغلق.
    const today = screen.getByRole('button', { name: 'اليوم' });
    fireEvent.pointerDown(today);
    fireEvent.pointerUp(today);
    expect(screen.getByRole('button', { name: 'اليوم' }).getAttribute('aria-pressed')).toBe('true');
    const apply = screen.getByRole('button', { name: 'اعرض 8 سائقين' });
    fireEvent.pointerDown(apply);
    fireEvent.pointerUp(apply);
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    expect(screen.getByTestId('applied').textContent).toBe('today');
    expect(container.querySelector('.mds-filter-bar-count')?.textContent).toBe('1');
  });

  it('«لا نتيجة» (ق8): السبب في سطر الشريط وزره يزيله فتعود النتائج', () => {
    /* لا نتيجة: جرّب إزالة كل اختيار وحده — الذي يعيد أكثر نتائج هو
       السبب. الشريط يقوله ويقدم زر إزالته (mds-filter-none في الشريط). */
    const CARS = [
      { value: 'pickup', label: 'بكب' },
      { value: 'smalltruck', label: 'شاحنة صغيرة' },
    ];
    function NoResultHost() {
      const [sel, setSel] = useState<string[]>(['smalltruck']);
      const results = sel.length === 0 ? 8 : 0;
      return (
        <div>
          <FilterChips label="السيارة" leading={CARS} value={sel} onChange={setSel} />
          <ActionBar
            label={results > 0 ? 'اعرض 8 سائقين' : 'أزل «شاحنة صغيرة»'}
            emphasis={results > 0 ? 'primary' : 'secondary'}
            leadingContent={results > 0 ? undefined : <p className="mds-filter-none">لا سائق بهذا التحديد. السبب: شاحنة صغيرة</p>}
            onPress={() => setSel((s) => (s.includes('smalltruck') ? s.filter((x) => x !== 'smalltruck') : s))}
          />
          <span data-testid="results">{String(results)}</span>
        </div>
      );
    }
    const { container } = render(<NoResultHost />);
    // ق8: صفر نتائج → سطر السبب في الشريط فوق زر يصلحه.
    const none = container.querySelector('.mds-filter-none');
    expect(none?.textContent).toBe('لا سائق بهذا التحديد. السبب: شاحنة صغيرة');
    expect(screen.getByTestId('results').textContent).toBe('0');
    // الزر يزيل الاختيار السبب فتعود النتائج ويختفي سطر «لا نتيجة».
    const remove = screen.getByRole('button', { name: 'أزل «شاحنة صغيرة»' });
    fireEvent.pointerDown(remove);
    fireEvent.pointerUp(remove);
    expect(screen.getByTestId('results').textContent).toBe('8');
    expect(container.querySelector('.mds-filter-none')).toBeNull();
    expect(screen.getByRole('button', { name: 'اعرض 8 سائقين' })).not.toBeNull();
  });
});
