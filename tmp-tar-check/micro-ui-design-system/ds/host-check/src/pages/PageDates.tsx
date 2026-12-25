/* PageDates — التاريخ والوقت والمواعيد. */
import { useState } from 'react';
import {
  DateLine,
  DatePicker,
  DayTimeline,
  DurationPicker,
  FundPicker,
  MonthGrid,
  PartyPicker,
  SlotPicker,
  TimePicker,
  WeekStrip,
  type PartyOption,
} from '@micro/ds';
import { Case } from '../harness';

const PARTIES = [
  { value: 'p1', label: 'سامي الخطيب', hint: 'عميل' },
  { value: 'p2', label: 'مخبز الأصيل', hint: 'مورد' },
];

const FUNDS = [
  { value: 'cash', label: 'الصندوق' },
  { value: 'bank', label: 'المصرف' },
];

const SLOTS = ['09:00', '10:30', '13:00', '16:30'];

export function PageDates() {
  const [date, setDate] = useState<string | null>('2026-02-10');
  const [party, setParty] = useState<PartyOption | undefined>(PARTIES[0]);
  const [fund, setFund] = useState<string | undefined>('cash');
  const [time, setTime] = useState<number>(630);
  const [dur, setDur] = useState<number | undefined>(90);
  const [slot, setSlot] = useState<string | undefined>('10:30');
  const [line, setLine] = useState('2026-02-11');
  const [strip, setStrip] = useState('2026-02-10');

  return (
    <>
      <Case id="MonthGrid" title="شبكة الشهر">
        <MonthGrid month="2026-02" value="2026-02-10" today="2026-02-10" />
      </Case>
      <Case id="DatePicker" title="منتقي التاريخ">
        <DatePicker label="التاريخ" value={date ?? undefined} onChange={(v) => setDate(v ?? null)} />
      </Case>
      <Case id="PartyPicker" title="منتقي الطرف">
        <PartyPicker label="العميل" value={party} items={PARTIES} onChange={setParty} />
      </Case>
      <Case id="FundPicker" title="منتقي الصندوق">
        <FundPicker
          label="الصندوق"
          items={FUNDS}
          value={fund ?? undefined}
          onChange={(v) => setFund(v ?? null)}
        />
      </Case>
      <Case id="TimePicker" title="منتقي الوقت">
        <TimePicker label="الوقت" value={time} onChange={(v) => setTime(v ?? 630)} />
      </Case>
      <Case id="DurationPicker" title="منتقي المدة">
        <DurationPicker label="المدة" value={dur} onChange={(v) => setDur(v)} />
      </Case>
      <Case id="SlotPicker" title="منتقي الفترة">
        <SlotPicker items={[{ label: 'صباحاً', slots: SLOTS }]} value={slot} onChange={setSlot} />
      </Case>
      <Case id="DateLine" title="سطر التاريخ">
        <DateLine value={line} today="2026-02-10" onChange={setLine} />
      </Case>
      <Case id="WeekStrip" title="شريط الأسبوع">
        <WeekStrip
          items={[
            { date: '2026-02-08', items: 2 },
            { date: '2026-02-09', items: 1 },
            { date: '2026-02-10', items: 4 },
            { date: '2026-02-11', items: 0 },
            { date: '2026-02-12', items: 3 },
          ]}
          value={strip}
          today="2026-02-10"
          onChange={setStrip}
        />
      </Case>
      <Case id="DayTimeline" title="خط اليوم">
        <DayTimeline
          items={[
            { hour: 9, label: 'تلبية طلب' },
            { hour: 13, label: 'قياس' },
          ]}
          now={11}
        />
      </Case>
    </>
  );
}
