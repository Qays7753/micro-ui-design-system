import { useState, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import * as D from './index';
const { RecordTable, MetricSmall, Money, StatusBadge, SearchField, FilterChips, Section, Button, SegmentedControl, AmountVisibilityProvider } = D as any;
const f = () => {};
const L = (n: number) => <bdi dir="ltr">{n.toLocaleString('en-US')}</bdi>;
const ok = <StatusBadge tone="done" label="نشط" />, off = <StatusBadge tone="problem" label="موقوف" />;
const PCOLS = [
  { key: 'name', label: 'الاسم', sortable: true, phone: 'title' }, { key: 'role', label: 'الدور', phone: 'detail' }, { key: 'state', label: 'الحالة', phone: 'value' },
  { key: 'login', label: 'آخر تسجيل دخول', kind: 'date', sortable: true, phone: 'note' }, { key: 'since', label: 'سجّل في', kind: 'date', sortable: true },
];
const P = (id: string, name: string, role: string, state: ReactNode, login: string | null, since: string, x = {}) => ({ id, cells: { name, role, state, login, since }, ...x });
const PEOPLE = [
  P('1', 'سامر الحسن', 'صاحب مشروع ومورّد', ok, '30/12/2026', '14/09/2026'), P('2', 'هالة النعيمي', 'صاحبة مشروع', ok, '30/12/2026', '02/11/2026'),
  P('3', 'وليد الشريف', 'مورّد', off, '18/12/2026', '21/08/2026'), P('4', 'رغد الصالح', 'صاحبة مشروع', ok, null, '30/12/2026'),
  P('5', 'نزار البكري', 'مورّد', ok, '27/12/2026', '05/10/2026'), P('6', 'لارا المومني', 'صاحبة مشروع', ok, '25/12/2026', '19/10/2026'),
];
const ACOLS = [
  { key: 'title', label: 'الإعلان', phone: 'title' }, { key: 'cat', label: 'القسم', phone: 'detail' }, { key: 'price', label: 'السعر', kind: 'number', sortable: true, phone: 'value' },
  { key: 'views', label: 'المشاهدات', kind: 'number', sortable: true, phone: 'note', phoneLabel: true }, { key: 'taps', label: 'ضغطات التواصل', kind: 'number', sortable: true },
];
const A = (id: string, title: string, cat: string, price: any, views: any, taps: any, x = {}) => ({ id, cells: { title, cat, price: price === null ? null : typeof price === 'string' ? <Money value={price} size="md" /> : price, views, taps }, ...x });
const ADS = [
  A('1', 'كراتين شحن مقوّاة', 'التغليف', '0.420', L(1284), L(63)), A('2', 'أكواب ورقية بغطاء', 'التغليف', '0.045', L(912), L(41)),
  A('3', 'قوالب كيك ورقية', 'المطبخ', '2.750', L(388), L(12)), A('4', 'لفائف تغليف شفافة', 'التغليف', '6.900', L(204), L(9)),
];
const people = (p: any = {}) => <RecordTable label="الناس" columns={PCOLS} items={PEOPLE} onOpen={f} sort={{ key: 'login', direction: 'desc' }} onSort={f} emptyLabel="لا أحد هنا بعد." {...p} />;
const ads = (p: any = {}) => <RecordTable label="الإعلانات" columns={ACOLS} items={ADS} onOpen={f} sort={{ key: 'views', direction: 'desc' }} onSort={f} emptyLabel="لا إعلانات بعد." {...p} />;
const more = (state?: any) => ({ total: '100+', more: { onPress: f, state } });
const Cards = ({ children }: any) => <div className="spec-cards">{children}</div>;
const wk = (value: any, previous: any, x: any = {}) => ({ label: 'آخر 7 أيام', value, previousLabel: 'السبعة قبلها', previous, better: 'more', ...x });

function LiveTable() {
  const [q, setQ] = useState(''); const [role, setRole] = useState('all'); const [sort, setSort] = useState<any>({ key: 'login', direction: 'desc' }); const [n, setN] = useState(4); const [st, setSt] = useState<any>('idle'); const [open, setOpen] = useState('');
  const day = (s: any) => (s ? s.split('/').reverse().join('') : '');
  const rows = PEOPLE.filter((r: any) => r.cells.name.includes(q.trim()) && (role === 'all' || (role === 'off' ? r.id === '3' : r.cells.role.includes(role)))).sort((a: any, b: any) => {
    const x = a.cells[sort.key], y = b.cells[sort.key]; if (!x || !y) return x ? -1 : y ? 1 : 0;
    const c = sort.key === 'name' ? x.localeCompare(y, 'ar') : day(x).localeCompare(day(y)); return sort.direction === 'asc' ? c : -c; });
  const shown = rows.slice(0, n).map((r: any) => ({ ...r, selected: r.id === open }));
  return (
    <div className="spec-stack">
      <SearchField label="ابحث في الناس" placeholder="ابحث في الناس" value={q} onChange={setQ} />
      <FilterChips label="الفلتر" layout="links" leading={[{ value: 'all', label: 'الكل' }, { value: 'مشروع', label: 'أصحاب المشاريع' }, { value: 'مورّد', label: 'الموردون' }, { value: 'off', label: 'موقوف' }]} value={[role]} onChange={(v: string[]) => setRole(v.find((x) => x !== role) ?? role)} />
      <RecordTable label="الناس" columns={PCOLS} items={shown} onOpen={setOpen} sort={sort} onSort={setSort} total={String(rows.length)} more={rows.length > n ? { state: st, onPress: () => { setSt('loading'); setTimeout(() => { setN(99); setSt('idle'); }, 900); } } : undefined}
        emptyLabel="لا أحد يطابق هذا البحث." emptyAction={<Button variant="secondary" onPress={() => { setQ(''); setRole('all'); }}>امسح البحث والفلاتر</Button>} />
    </div>
  );
}
function LiveMetrics() {
  const [said, setSaid] = useState('');
  const T = [['مسجلون جدد', '6', 34, 26], ['إعلانات جديدة', '11', 58, 61], ['ضغطات تواصل', '143', 1204, 987], ['حجوزات', '4', 19, 19]] as const;
  return (
    <Section label="اليوم، وهل نكبر؟">
      <Cards>{T.map(([l, v, a, b]) => <MetricSmall key={l} label={l} value={v} onPress={() => setSaid(l)} compare={wk(a, b)} />)}</Cards>
      <p className="spec-note mds-type-caption" role="status">{said ? `يفتح قائمة: ${said}` : 'اضغط رقماً: يفتح القائمة التي حُسب منها.'}</p>
    </Section>
  );
}
const long = 'علب كرتون مقوّاة بطبقتين للشحن البعيد، بمقاسات متعددة، مع طباعة الاسم والشعار حسب الطلب';
const S: Record<string, () => ReactNode> = {
  't-normal': () => people(more()), 't-numbers': () => ads(), 't-asc': () => ads({ sort: { key: 'price', direction: 'asc' } }), 't-nosort': () => ads({ sort: undefined }),
  't-hover': () => people(), 't-press': () => people(), 't-focus': () => people(), 't-focus-head': () => people(), 't-sheet': () => people(),
  't-selected': () => people({ items: PEOPLE.map((r) => ({ ...r, selected: r.id === '2' })) }), 't-disabled': () => people({ items: PEOPLE.map((r) => ({ ...r, disabled: r.id === '3' })) }), 't-readonly': () => ads({ onOpen: undefined, onSort: undefined, sort: undefined }),
  't-loading': () => people({ items: [], state: 'loading' }), 't-reorder': () => people({ state: 'loading' }), 't-more-loading': () => people(more('loading')), 't-more-failed': () => people(more('error')), 't-end': () => people({ total: '6' }),
  't-empty': () => people({ items: [], emptyLabel: 'لا أحد يطابق هذه الفلاتر.', emptyAction: <Button variant="secondary" onPress={f}>امسح الفلاتر</Button> }), 't-error': () => people({ state: 'error', errorLabel: 'لم تُحمَّل القائمة.', onRetry: f }),
  't-long': () => ads({ items: [A('1', long, 'التغليف والطباعة والهدايا والمناسبات', '0.420', L(1284), L(63)), ...ADS.slice(1)] }),
  't-big': () => ads({ items: [A('1', 'خط إنتاج كامل', 'المعدات', '1234567.890', L(12345678), L(987654)), ...ADS.slice(1)] }),
  't-unknown': () => ads({ items: [A('1', 'كراتين شحن مقوّاة', 'التغليف', null, null, null), A('2', 'أكواب ورقية بغطاء', 'التغليف', <span className="spec-quiet">غير مسجَّل</span>, L(912), null), ...ADS.slice(2)] }),
  't-200': () => people(more()), 't-numbers-200': () => ads(), 't-long-200': () => ads({ items: [A('1', long, 'التغليف والطباعة', '1234567.890', L(12345678), L(63)), ...ADS.slice(1)] }),
  't-example': () => <LiveTable />,
  'm-press': () => <Cards><MetricSmall label="مسجلون جدد" value="6" onPress={f} /><MetricSmall label="إعلانات جديدة" value="11" onPress={f} /></Cards>,
  'm-compare': () => <Cards><MetricSmall label="مسجلون جدد" value="6" onPress={f} compare={wk(34, 26)} /><MetricSmall label="إعلانات جديدة" value="11" onPress={f} compare={wk(58, 61)} /><MetricSmall label="حجوزات" value="4" onPress={f} compare={wk(19, 19)} /><MetricSmall label="إعلانات موقوفة" value="2" onPress={f} compare={wk(9, 5, { better: undefined })} /></Cards>,
  'm-read': () => <Cards><MetricSmall label="مسجلون جدد" value="6" compare={wk(34, 26)} /></Cards>,
  'm-money': () => <Cards><MetricSmall label="مجموع أسعار الإعلانات الجديدة" value={<Money value="1284.750" size="lg" />} onPress={f} compare={wk('8420.500', '7965.250', { kind: 'money' })} /></Cards>,
  'm-hover': () => <Cards><MetricSmall label="مسجلون جدد" value="6" onPress={f} compare={wk(34, 26)} /></Cards>, 'm-pressed': () => <Cards><MetricSmall label="مسجلون جدد" value="6" onPress={f} compare={wk(34, 26)} /></Cards>, 'm-focus': () => <Cards><MetricSmall label="مسجلون جدد" value="6" onPress={f} compare={wk(34, 26)} /></Cards>,
  'm-disabled': () => <Cards><MetricSmall label="مسجلون جدد" value="0" onPress={f} disabled /><MetricSmall label="إعلانات جديدة" value="0" onPress={f} disabled compare={wk(3, 8)} /></Cards>,
  'm-loading': () => <Cards><MetricSmall label="مسجلون جدد" loading onPress={f} compare={wk(null, null)} /><MetricSmall label="إعلانات جديدة" loading onPress={f} /></Cards>,
  'm-zero': () => <Cards><MetricSmall label="مسجلون جدد" value="0" onPress={f} compare={wk(0, 0)} /><MetricSmall label="حجوزات" value="0" onPress={f} compare={wk(5, 0)} /></Cards>,
  'm-unknown': () => <Cards><MetricSmall label="مسجلون جدد" onPress={f} compare={wk(null, null)} /><MetricSmall label="ضغطات تواصل" value="143" onPress={f} compare={wk(1204, null)} /></Cards>,
  'm-failed': () => <Cards><MetricSmall label="مسجلون جدد" onRetry={f} /><MetricSmall label="إعلانات جديدة" value="11" onPress={f} compare={wk(58, 61)} /></Cards>,
  'm-long': () => <Cards><MetricSmall label="ضغطات التواصل على إعلانات الموردين الموثّقين في كل المدن" value="143" onPress={f} compare={{ ...wk(1204, 987), label: 'من 24/12/2026 إلى 30/12/2026', previousLabel: 'من 17/12/2026 إلى 23/12/2026' }} /></Cards>,
  'm-big': () => <Cards><MetricSmall label="مشاهدات" value="12,345,678" onPress={f} compare={wk(98765432, 87654321)} /><MetricSmall label="مجموع الأسعار" value={<Money value="1234567.890" size="lg" />} onPress={f} compare={wk('9876543.210', '8765432.100', { kind: 'money' })} /></Cards>,
  'm-200': () => <Cards><MetricSmall label="ضغطات تواصل" value="143" onPress={f} compare={wk(1204, 987)} /><MetricSmall label="مجموع الأسعار" value={<Money value="1234567.890" size="lg" />} onPress={f} compare={wk('9876543.210', '8765432.100', { kind: 'money' })} /></Cards>,
  'm-example': () => <LiveMetrics />,
};
(window as any).SHOW = (h: HTMLElement, id: string) => createRoot(h).render(<AmountVisibilityProvider hidden={false}><div className="spec">{S[id]!()}</div></AmountVisibilityProvider>);
document.querySelectorAll<HTMLElement>('[data-show]').forEach((h) => (window as any).SHOW(h, h.dataset.show!));
