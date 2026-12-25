/* PageFeedback — الحالات والرسائل. */
import { useState } from 'react';
import {
  Button,
  Disclosure,
  EmptyState,
  EntityMark,
  ErrorState,
  InlineBanner,
  PermissionNotice,
  SaveState,
  Skeleton,
  StatusBadge,
  StatusTrack,
  Toast,
  OrderIcon,
  type Tone,
} from '@micro/ds';
import { Case, useTimedShow } from '../harness';

const TONE_POS: Tone = 'done';
const TONE_WAIT: Tone = 'waiting';

export function PageFeedback() {
  const toastShow = useTimedShow();
  const [disc, setDisc] = useState(true);
  const [track, setTrack] = useState(1);
  const [save, setSave] = useState<'draft' | 'sending' | 'saved' | 'failed'>('saved');
  const [skeleton, setSkeleton] = useState(true);

  return (
    <>
      <Case
        id="Toast"
        title="توست"
        trigger="أظهر التوست"
        closeTrigger="أغلق"
        onTrigger={toastShow.trigger}
        onClose={toastShow.close}
      >
        {toastShow.show ? (
          <Toast label="حُفظ الطلب" trailing={<Button variant="text" size="sm">تراجع</Button>} onDismiss={toastShow.close} />
        ) : (
          <span data-hc-empty-toast="hidden" />
        )}
      </Case>
      <Case id="InlineBanner" title="شريط مضمّن">
        <InlineBanner tone="info" label="سجل اليوم يبدأ من 9:00 ص" placement="inline" />
      </Case>
      <Case id="EmptyState" title="حالة فارغة">
        <EmptyState label="لا طلبات اليوم" icon={<OrderIcon />} />
      </Case>
      <Case id="ErrorState" title="حالة خطأ">
        <ErrorState label="تعذّر التحميل" caption="تحقق من الاتصال" onRetry={() => undefined} />
      </Case>
      <Case id="PermissionNotice" title="إشعار إذن">
        <PermissionNotice label="الإذن بالوصول للموقع مرفوض" />
      </Case>
      <Case id="StatusBadge" title="شارة حالة">
        <StatusBadge tone={TONE_POS} label="مكتمل" />
      </Case>
      <Case id="EntityMark" title="علامة كيان">
        <EntityMark value="س" />
      </Case>
      <Case
        id="SaveState"
        title="حالة حفظ"
        trigger="دوّر الحالة"
        onTrigger={() => setSave(save === 'draft' ? 'sending' : save === 'sending' ? 'saved' : save === 'saved' ? 'failed' : 'draft')}
      >
        <SaveState saveState={save} />
      </Case>
      <Case
        id="Skeleton"
        title="هيكل"
        trigger="بدّل الهيكل/المحتوى"
        onTrigger={() => setSkeleton((v) => !v)}
      >
        {skeleton ? <Skeleton variant="body" /> : <p data-hc-content>محتوى بعد الهيكل</p>}
      </Case>
      <Case
        id="StatusTrack"
        title="مسار الحالة"
        trigger="قدّم الخطوة"
        onTrigger={() => setTrack((v) => Math.min(v + 1, 3))}
      >
        <StatusTrack
          items={[
            { label: 'قيد التنفيذ', tone: TONE_WAIT },
            { label: 'في الطريق' },
            { label: 'وصل' },
          ]}
          value={track}
        />
      </Case>
      <Case id="Disclosure" title="كشف" trigger="بدّل الكشف" onTrigger={() => setDisc((v) => !v)}>
        <Disclosure label="إظهار المزيد" selected={disc} onChange={setDisc}>
          <p>ملاحظة إضافية</p>
        </Disclosure>
      </Case>
    </>
  );
}
