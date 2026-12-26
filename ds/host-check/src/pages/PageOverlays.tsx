/* PageOverlays — الطبقات والأوراق. */
import { useRef, useState } from 'react';
import {
  Button,
  ConfirmSheet,
  type PhotoItem,
  Gallery,
  GoogleSignInSlot,
  GuestShell,
  LockedDetails,
  NotificationCenter,
  ObjectSheet,
  PhotoUploader,
  ReportSheet,
  Sheet,
  SidePanel,
  SlideToConfirm,
  VoiceInput,
  type SidePanelHandle,
  OrderIcon,
} from '@micro/ds';
import { Case } from '../harness';

const PHOTO = 'data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 96 96%27%3E%3Crect width=%2796%27 height=%2796%27 fill=%27%23c96f4a%27/%3E%3Ccircle cx=%2748%27 cy=%2748%27 r=%2720%27 fill=%27%23f2e5c9%27/%3E%3C/svg%3E';

export function PageOverlays() {
  const [sheet, setSheet] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [objectSheet, setObjectSheet] = useState(false);
  const [panel, setPanel] = useState(false);
  const [report, setReport] = useState(false);
  const [notif, setNotif] = useState(false);
  const [guest, setGuest] = useState(false);
  const [slide, setSlide] = useState(false);
  const panelHandle = useRef<SidePanelHandle>(null);
  const [photos, setPhotos] = useState<readonly PhotoItem[]>([
    { value: 'ph1', url: PHOTO },
    { value: 'ph2', url: PHOTO },
  ]);
  const [voice, setVoice] = useState('تفريغ صوتي');

  return (
    <>
      <Case
        id="Sheet"
        title="ورقة"
        trigger="افتح الورقة"
        closeTrigger="أغلق"
        onTrigger={() => setSheet(true)}
        onClose={() => setSheet(false)}
      >
        {sheet ? (
          <Sheet label="فستان سهرة" onDismiss={() => setSheet(false)}>
            <p>محتوى الورقة — بندان وقياس</p>
          </Sheet>
        ) : (
          <span data-hc-empty-sheet="hidden" />
        )}
      </Case>
      <Case
        id="ConfirmSheet"
        title="ورقة تأكيد"
        trigger="افتح التأكيد"
        closeTrigger="أغلق"
        onTrigger={() => setConfirm(true)}
        onClose={() => setConfirm(false)}
      >
        {confirm ? (
          <ConfirmSheet
            label="حذف الطلب؟"
            caption="لا يمكن التراجع"
            value="1,250.500"
            onPress={() => setConfirm(false)}
            onDismiss={() => setConfirm(false)}
          />
        ) : (
          <span data-hc-empty-confirm="hidden" />
        )}
      </Case>
      <Case
        id="ObjectSheet"
        title="ورقة كائن"
        trigger="افتح ورقة الكائن"
        closeTrigger="أغلق"
        onTrigger={() => setObjectSheet(true)}
        onClose={() => setObjectSheet(false)}
      >
        {objectSheet ? (
          <ObjectSheet
            label="طلب 1192"
            accessibilityLabel="فستان سهرة، طلب 1192"
            leading={<OrderIcon />}
            value={1250.5}
            state="idle"
            onDismiss={() => setObjectSheet(false)}
          >
            <p>بنود الطلب</p>
          </ObjectSheet>
        ) : (
          <span data-hc-empty-objectsheet="hidden" />
        )}
      </Case>
      <Case
        id="SidePanel"
        title="لوحة جانبية"
        trigger="افتح اللوحة"
        closeTrigger="أغلق"
        onTrigger={() => setPanel(true)}
        onClose={() => setPanel(false)}
      >
        <span data-hc-sidepanel-anchor />
        {panel ? (
          <SidePanel
            open={panel}
            ref={panelHandle}
            labelledBy="hc-sidepanel-title"
            onDismiss={() => setPanel(false)}
          >
            <h2 id="hc-sidepanel-title">الإعدادات</h2>
            <p>لوحة جانبية</p>
          </SidePanel>
        ) : null}
      </Case>
      <Case
        id="NotificationCenter"
        title="مركز الإشعارات"
        trigger="افتح المركز"
        closeTrigger="أغلق"
        onTrigger={() => setNotif(true)}
        onClose={() => setNotif(false)}
      >
        {notif ? (
          <NotificationCenter
            items={[
              {
                value: 'n1',
                label: 'وصل عرض سعر من عمر الزعبي',
                time: 'قبل ساعتين',
                unread: true,
              },
            ]}
            onDismiss={() => setNotif(false)}
          />
        ) : (
          <span data-hc-empty-notif="hidden" />
        )}
      </Case>
      <Case
        id="ReportSheet"
        title="ورقة تقرير"
        trigger="افتح التقرير"
        closeTrigger="أغلق"
        onTrigger={() => setReport(true)}
        onClose={() => setReport(false)}
      >
        {report ? (
          <ReportSheet
            items={['محتوى مسيء', 'سعر خاطئ']}
            caption="اختر سبباً"
            save={<span>أرسل</span>}
            onDismiss={() => setReport(false)}
          />
        ) : (
          <span data-hc-empty-report="hidden" />
        )}
      </Case>
      <Case
        id="GuestShell"
        title="هيكل الزائر"
        trigger="بدّل الزائر"
        onTrigger={() => setGuest((v) => !v)}
      >
        {guest ? (
          <GuestShell>
            <p>محتوى الزائر</p>
          </GuestShell>
        ) : (
          <p>بلا هيكل — اضغط التبديل</p>
        )}
      </Case>
      <Case id="Gallery" title="معرض صور">
        <Gallery items={[{ value: PHOTO, caption: 'قماش كتان' }]} />
      </Case>
      <Case id="PhotoUploader" title="رافع صور">
        <PhotoUploader label="صور العمل" items={photos} onChange={setPhotos} />
      </Case>
      <Case id="VoiceInput" title="مدخل صوتي">
        <VoiceInput value={voice} onChange={(v) => setVoice(v ?? '')} />
      </Case>
      <Case id="SlideToConfirm" title="اسحب للتأكيد" trigger="أكّد" onTrigger={() => setSlide(true)}>
        <SlideToConfirm label="اسحب للحذف" onChange={() => setSlide(true)} />
      </Case>
      <Case id="LockedDetails" title="تفاصيل مقفلة">
        <LockedDetails />
      </Case>
      <Case id="GoogleSignInSlot" title="خانة تسجيل جوجل">
        <GoogleSignInSlot />
      </Case>
    </>
  );
}
