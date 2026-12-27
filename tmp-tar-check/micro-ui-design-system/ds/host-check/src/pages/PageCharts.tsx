/* PageCharts — الرسوم. */
import {
  ChartBars,
  ChartCard,
  ChartCompare,
  ChartLine,
  ChartRanked,
  ChartStacked,
} from '@micro/ds';
import { Case } from '../harness';

const BARS = [
  { label: '09/02', value: 870 },
  { label: '10/02', value: 1240 },
  { label: '11/02', value: 640 },
  { label: '12/02', value: 980 },
];

export function PageCharts() {
  return (
    <>
      <Case id="ChartBars" title="أعمدة">
        <ChartBars items={BARS} />
      </Case>
      <Case id="ChartLine" title="خط">
        <ChartLine items={BARS.map((b) => ({ label: b.label, value: b.value }))} />
      </Case>
      <Case id="ChartStacked" title="مكدس">
        <ChartStacked
          items={[
            { label: 'مواد', value: 640, percent: 52 },
            { label: 'توصيل', value: 340, percent: 28 },
            { label: 'غير ذلك', value: 240, percent: 20 },
          ]}
        />
      </Case>
      <Case id="ChartCard" title="بطاقة رسم">
        <ChartCard label="مبيعات الأسبوع">
          <ChartBars items={BARS} />
        </ChartCard>
      </Case>
      <Case id="ChartCompare" title="مقارنة">
        <ChartCompare items={[{ label: 'هذا الأسبوع', value: 1240, previous: 980 }]} />
      </Case>
      <Case id="ChartRanked" title="مرتّب">
        <ChartRanked
          items={[
            { label: 'فستان سهرة', value: 6400 },
            { label: 'عباءة مطرزة', value: 3200 },
          ]}
        />
      </Case>
    </>
  );
}
