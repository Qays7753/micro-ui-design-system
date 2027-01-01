import { useState, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import * as D from './index';
const { SegmentedControl, ChartLine, ChartCard, ChartBars, MetricSmall, Money, Section, Surface, PackageIcon } = D as any;
const f = () => {};
/* التواريخ: يوم كامل، الأقدم أولاً. */
const day = (back: number) => { const d = new Date(Date.UTC(2026, 11, 31 - back)); const p = (x: number) => String(x).padStart(2, '0'); return `${p(d.getUTCDate())}/${p(d.getUTCMonth() + 1)}/${d.getUTCFullYear()}`; };
const wave = (i: number, n: number) => Math.round(24 + 30 * (i / n) + 11 * Math.sin(i * 1.7) + 7 * Math.sin(i * 0.63 + 1));
const series = (n: number, v = (i: number) => wave(i, n) as number | null) => Array.from({ length: n }, (_, i) => ({ label: day(n - 1 - i), value: v(i) }));
const Card = ({ label, children, state }: any) => <ChartCard label={label} state={state}>{children}</ChartCard>;
const Line = ({ n = 30, v, label, ...p }: any) => <Card label={label ?? `مشاهدات الإعلان، آخر ${n} يوماً`}><ChartLine items={series(n, v)} {...p} /></Card>;
const S4 = ['الإعلانات', 'المورّدون', 'الأقسام', 'المدن'], S2 = ['الإعلانات', 'المورّدون'], LONG = ['إعلانات تنتظر المراجعة', 'إعلانات موقوفة بقرار', 'أقسام بلا إعلانات', 'مدن جديدة'];
function Seg({ names = S4, start = 0, label = 'أقسام السوق', off, ...p }: any) {
  const [v, setV] = useState(String(start));
  return <SegmentedControl label={label} layout="content" value={v} onChange={setV} leading={names.map((x: string, i: number) => ({ value: String(i), label: x, disabled: off === i }))} {...p} />;
}
const Under = () => <Surface><p className="mds-type-body spec-p">هنا محتوى القسم المختار.</p></Surface>;
const Wrap = (c: ReactNode) => <div className="spec-stack">{c}<Under /></div>;
const V: Record<string, () => ReactNode> = {
  's-two': () => Wrap(<Seg names={S2} />), 's-four': () => Wrap(<Seg />), 's-long': () => Wrap(<Seg names={LONG} />), 's-disabled': () => Wrap(<Seg disabled />), 's-one-off': () => Wrap(<Seg off={2} />),
  's-focus': () => Wrap(<Seg />), 's-hover': () => Wrap(<Seg />), 's-press': () => Wrap(<Seg />), 's-last': () => Wrap(<Seg start={3} />),
  's-default': () => Wrap(<Seg layout={undefined} />), 's-narrow': () => <div className="spec-narrow">{Wrap(<Seg names={LONG} />)}</div>, 's-200': () => Wrap(<Seg />), 's-long-200': () => Wrap(<Seg names={LONG} />),
  'c-7': () => <Card label="مشاهدات الإعلان، آخر 7 أيام"><ChartBars items={series(7).map((d) => ({ ...d, shortLabel: d.label.slice(0, 5) }))} /></Card>,
  'c-7line': () => <Line n={7} label="مشاهدات الإعلان، آخر 7 أيام" />,
  'c-30': () => <Line />, 'c-90': () => <Line n={90} />, 'c-1': () => <MetricSmall label="مشاهدات اليوم" value={<bdi dir="ltr">42</bdi>} />, 'c-zero': () => <Line v={() => 0} />,
  'c-gap': () => <Line v={(i: number) => (i >= 12 && i <= 15 ? null : wave(i, 30))} />, 'c-gaplast': () => <Line v={(i: number) => (i >= 28 || i === 9 || i === 11 ? null : wave(i, 30))} />,
  'c-hidden': () => <Line hidden label="مبيعات آخر 30 يوماً" />, 'c-loading': () => <Card label="مشاهدات الإعلان، آخر 30 يوماً" state="loading" />, 'c-empty': () => <Card label="مشاهدات الإعلان، آخر 30 يوماً" state="empty" />,
  'c-touch': () => <Line />, 'c-touchgap': () => <Line v={(i: number) => (i >= 12 && i <= 15 ? null : wave(i, 30))} />, 'c-200': () => <Line />, 'c-90-200': () => <Line n={90} />,
  'live-seg': () => <LiveSeg />, 'live-chart': () => <LiveChart />,
};
function LiveSeg() { const [l, setL] = useState('content'); return <div className="spec-stack"><div className="spec-stack"><Seg layout={l} /><Under /></div><Seg names={LONG} layout={l} label="أسماء طويلة" /><label className="mds-type-caption spec-check"><input type="checkbox" checked={l === 'content'} onChange={(e) => setL(e.target.checked ? 'content' : 'fill')} /> بعرض كلامه (الفرق على اللابتوب وحده)</label></div>; }
function LiveChart() { const [n, setN] = useState('30'); const [m, setM] = useState('normal'); const N = Number(n);
  return <div className="spec-stack"><SegmentedControl label="الفترة" layout="content" value={n} onChange={setN} leading={[['7', '7 أيام'], ['30', '30 يوماً'], ['90', '90 يوماً']].map(([value, label]) => ({ value, label }))} />
    <SegmentedControl label="الأرقام" layout="content" value={m} onChange={setM} leading={[['normal', 'عادي'], ['zero', 'أصفار'], ['gap', 'ناقص'], ['hidden', 'مخفي']].map(([value, label]) => ({ value, label }))} />
    {N === 7 ? V['c-7']!() : <Line n={N} v={m === 'zero' ? () => 0 : m === 'gap' ? (i: number) => (i > N * 0.4 && i < N * 0.55 ? null : wave(i, N)) : undefined} hidden={m === 'hidden'} />}</div>; }
document.querySelectorAll<HTMLElement>('[data-show]').forEach((el) => { const C = V[el.dataset.show!]; if (C) createRoot(el).render(<div className="spec"><C /></div>); });
