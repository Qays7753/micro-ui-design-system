/**
 * J09 — نراجع طلبك الآن (المهمة 50): ثلاث محطات بعلامات لا أرقام —
 * ✓ خضراء ثم النقطة الحالية ثم دائرة فارغة — والزر «فعّل الإشعارات»
 * لأن القبول يصل بها.
 */
import { useState } from 'react';
import { StartArt, Button, StepList, NotificationsIcon } from '@micro/ds';
import { StartScreen, ScreenTitle, ScreenLine, TextLinks } from './start-parts';

export const SCREEN_NAME = 'السائق: طلبك قيد المراجعة';

export default function StartDriverWaitScreen() {
  const [notify, setNotify] = useState(false);
  return (
    <StartScreen
      art={<StartArt scene="review" mode="shrink" label="لوح مراجعة وساعة" />}
      fixed={(
        <>
          <Button leading={<NotificationsIcon />} onPress={() => setNotify((v) => !v)}>
            {notify ? 'الإشعارات مفعّلة' : 'فعّل الإشعارات'}
          </Button>
          <TextLinks items={[{ label: 'تصفّح السوق', onPress: () => setNotify(false) }]} />
        </>
      )}
    >
      <ScreenTitle>نراجع طلبك الآن</ScreenTitle>
      <ScreenLine>رقمك كسائق 1042. اذكره إن اتصلت بنا.</ScreenLine>
      <StepList
        size="lg"
        marks
        label="مراحل مراجعة الطلب"
        items={[
          { label: 'أرسلت طلبك', line: 'اليوم، 10:42 ص', state: 'done' },
          { label: 'نراجع أوراقك', line: 'نتصل بك على رقم حسابك.', state: 'now' },
          { label: 'تستقبل أول حجز', line: 'يصلك إشعار حين تُقبل.', state: 'next' },
        ]}
      />
    </StartScreen>
  );
}
