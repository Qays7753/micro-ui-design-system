import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ar } from '../../i18n/ar';
import { ChartCard } from './ChartCard';

describe('ChartCard (BATCH2-SPECS §8.0)', () => {
  it('ق-ر1: the summary sentence is present (title-card)', () => {
    render(
      <ChartCard label="مبيعات الأسبوع أعلى من الأسبوع الماضي">
        <span>الرسم</span>
      </ChartCard>,
    );
    expect(screen.getByText('مبيعات الأسبوع أعلى من الأسبوع الماضي')).not.toBeNull();
  });

  it('loading: the skeleton takes the chart height, no chart', () => {
    const { container } = render(
      <ChartCard label="ملخص" state="loading"><span>الرسم</span></ChartCard>,
    );
    expect(container.querySelector('.mds-chart-card-skeleton')).not.toBeNull();
    expect(screen.queryByText('الرسم')).toBeNull();
  });

  it('empty: the sentence with NO chart (§8.0 states)', () => {
    const { container } = render(
      <ChartCard label="ملخص" state="empty"><span>الرسم</span></ChartCard>,
    );
    expect(screen.getByText(ar['chart.empty'].text)).not.toBeNull();
    expect(screen.queryByText('الرسم')).toBeNull();
    expect(container.querySelector('.mds-chart-card-skeleton')).toBeNull();
  });

  it('the ask trigger rides the summary line when pressed (§8.0 الرأس)', () => {
    render(
      <ChartCard label="ملخص" caption="مبيعات الأسبوع" onPress={() => {}}>
        <span>الرسم</span>
      </ChartCard>,
    );
    expect(
      screen.getByRole('button', { name: ar['sr.askAbout'].text.replace('{label}', 'مبيعات الأسبوع') }),
    ).not.toBeNull();
  });
});
