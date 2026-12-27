/* PageControls — الحقول والأزرار والاختيارات. */
import { useState } from 'react';
import {
  AmountField,
  Button,
  Checkbox,
  DateQuickChips,
  FilterChips,
  IconButton,
  PeriodSwitcher,
  ProjectSwitcher,
  Radio,
  SearchField,
  SegmentedControl,
  TextArea,
  TextField,
  Toggle,
  BackIcon,
  PlusIcon,
} from '@micro/ds';
import { Case } from '../harness';

const GOVS = [
  { value: 'amman', label: 'عمّان' },
  { value: 'irbid', label: 'إربد' },
  { value: 'zarqa', label: 'الزرقاء' },
];

export function PageControls() {
  const [text, setText] = useState('عباءة مطرزة');
  const [search, setSearch] = useState('');
  const [area, setArea] = useState('');
  const [amount, setAmount] = useState('1250.000');
  const [check, setCheck] = useState(true);
  const [radio, setRadio] = useState('amman');
  const [toggle, setToggle] = useState(false);
  const [seg, setSeg] = useState('today');
  const [chips, setChips] = useState<string[]>(['food']);
  const [quick, setQuick] = useState<string | null>(null);

  return (
    <>
      <Case id="Button" title="زر — أساسي">
        <Button onPress={() => undefined}>حفظ</Button>
      </Case>
      <Case id="ButtonLoading" title="زر — انتظار">
        <Button loading>حفظ</Button>
      </Case>
      <Case id="IconButton" title="زر أيقونة">
        <IconButton label="رجوع" onPress={() => undefined}>
          <BackIcon />
        </IconButton>
      </Case>
      <Case id="TextField" title="حقل نص">
        <TextField label="اسم العمل" value={text} onChange={setText} />
      </Case>
      <Case id="TextFieldError" title="حقل نص — خطأ">
        <TextField label="اسم العمل" value="" onChange={setText} state="error" caption="الاسم مطلوب" />
      </Case>
      <Case id="SearchField" title="حقل بحث">
        <SearchField label="بحث" placeholder="ابحث في الطلبات" value={search} onChange={setSearch} />
      </Case>
      <Case id="TextArea" title="حقل مساحة نص">
        <TextArea label="ملاحظة" value={area} onChange={setArea} placeholder="اكتب ملاحظة" />
      </Case>
      <Case id="AmountField" title="حقل مبلغ">
        <AmountField label="المبلغ" value={amount} onChange={setAmount} caption="دينار أردني" />
      </Case>
      <Case id="Checkbox" title="مربع اختيار" trigger="بدّل" onTrigger={() => setCheck((v) => !v)}>
        <Checkbox label="تلبية الطلب" selected={check} onChange={setCheck} />
      </Case>
      <Case id="Radio" title="اختيار واحد">
        <Radio label="المحافظة" items={GOVS} value={radio} onChange={setRadio} />
      </Case>
      <Case id="Toggle" title="مفتاح تبديل" trigger="بدّل" onTrigger={() => setToggle((v) => !v)}>
        <Toggle label="إخفاء المبالغ" selected={toggle} onChange={setToggle} />
      </Case>
      <Case id="SegmentedControl" title="تحكم مقسّم">
        <SegmentedControl
          label="الفترة"
          leading={[
            { value: 'today', label: 'اليوم' },
            { value: 'week', label: 'الأسبوع' },
            { value: 'month', label: 'الشهر' },
          ]}
          value={seg}
          onChange={setSeg}
        />
      </Case>
      <Case id="FilterChips" title="رقائق الفلترة">
        <FilterChips
          label="الأصناف"
          value={chips}
          onChange={setChips}
          leading={[{ value: 'chips', label: 'الأصناف' }]}
          cells={[
            { value: 'food', label: 'مأكولات' },
            { value: 'cleaning', label: 'تنظيف' },
          ]}
        />
      </Case>
      <Case id="DateQuickChips" title="رقائق التاريخ">
        <DateQuickChips
          label="التاريخ"
          value={quick ?? undefined}
          onChange={(v) => setQuick(v ?? null)}
          items={[
            { value: 'today', label: 'اليوم' },
            { value: 'tomorrow', label: 'غداً' },
          ]}
        />
      </Case>
      <Case id="PeriodSwitcher" title="مبدّل الفترة">
        <PeriodSwitcher
          value={{ size: 'month', start: '01/02/2026' }}
          onChange={() => undefined}
          today="2026-02-10"
        />
      </Case>
      <Case id="ProjectSwitcher" title="مبدّل المشروع">
        <ProjectSwitcher label="ورشة الياسمين للديكور" caption="مشروع" onPress={() => undefined} />
      </Case>
    </>
  );
}
