/**
 * panel-pages.tsx — صفحات الحساب والإعدادات K04 إلى K10 (MICRO-PANEL-2.0،
 * design-kit/3-panel) مرسومة من المكتبة وحدها: SidePanel وObjectRow وSurface
 * (ومعها Toggle وIconButton وSheet وEntityMark وButton كما يعددها §8).
 *
 * ROUND-FIX §9، مهمة الثالث الخامسة (1/1/2027): عيّنة واحدة تُظهر كل نوع
 * من الصفوف والبطاقات في الصور المعتمدة، على عرض الهاتف 360، لتُقاس
 * بالنموذج (reports/panel-pages/compare.json). الكلمات حرفياً من رحلة
 * MICRO-PANEL-journey.html. لا شاشة محاكاة تُغيَّر هنا.
 *
 * كل مسرح صفحة = إطار 360 على أرضية canvas بحشوة 16، وفيه زر الرجوع
 * (سهم بذيل D9) ثم عنوان الصفحة title-screen، ثم البطاقات باستدارة xl.
 */
import { useState } from 'react';
import type { ReactNode } from 'react';
import {
  Button,
  EntityMark,
  IconButton,
  ObjectRow,
  SelectedIcon,
  Sheet,
  Surface,
  Switch,
  MicroLogo,
} from '@micro/ds';
import {
  AmountsHiddenIcon,
  ArrowNextIcon,
  CameraIcon,
  DeviceIcon,
  HelpFillIcon,
  ImagePickerIcon,
  InfoIcon,
  NotificationsIcon,
  PlusIcon,
  SafetyShieldIcon,
  SignOutIcon,
  DeliveryIcon,
  ListingsIcon,
  TrashIcon,
  UserSwitchIcon,
} from '@micro/ds';

const PHOTO =
  'data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 96 96%27%3E%3Crect width=%2796%27 height=%2796%27 fill=%27%234a8a7a%27/%3E%3Ccircle cx=%2748%27 cy=%2736%27 r=%2714%27 fill=%27%23f2e5c9%27/%3E%3Cpath d=%27M0 96h96V63c-16-8-32-8-48-4s-32-6-48-4z%27 fill=%27%232f5a4e%27/%3E%3C/svg%3E';

function PageStage({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <div className="lab-panel-page-stage" data-ds-check={`panel-page-${id}`}>
      <div className="lab-panel-page-header">
        <IconButton label="رجوع" onPress={() => undefined}>
          <ArrowNextIcon />
        </IconButton>
        <h1 className="mds-type-title-screen">{title}</h1>
      </div>
      {children}
    </div>
  );
}

function GroupLabel({ children }: { children: ReactNode }) {
  return <h2 className="mds-type-label-strong lab-panel-group-label">{children}</h2>;
}

function Note({ children }: { children: ReactNode }) {
  return <p className="mds-type-caption lab-panel-note">{children}</p>;
}

export function PanelPagesSection() {
  const [photoSheet, setPhotoSheet] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [master, setMaster] = useState(true);
  const [kinds, setKinds] = useState({ orders: true, money: true, delivery: true, market: false });

  return (
    <section className="lab-section" id="panel-pages">
      <h2 className="lab-title">صفحات الحساب والإعدادات<span className="lab-tech">SidePanel · ObjectRow · Surface</span></h2>
      <p className="lab-note">
        MICRO-PANEL-2.0، الصور K04 إلى K10: كل صف وبطاقة فيها مرسوم من المكوّنات، على عرض الهاتف 360.
        القياس مقابل النموذج في reports/panel-pages/compare.json.
      </p>

      {/* K05 معلوماتي: صف الصورة (EntityMark md-lg = 56 من البند 280 بحرف
          «س» كما في الصورة، وعليها شارة كاميرا 26)، ثم بطاقة قيم — القيمة
          القابلة للتعديل بلون brand-text (editable) والبريد للقراءة. */}
      <div className="lab-row lab-row--full">
        <span className="lab-label">K05 — معلوماتي</span>
        <PageStage id="k05" title="معلوماتي">
          <Surface radius="xl" className="lab-panel-page-card">
            <ObjectRow
              label="صورتك"
              caption="اختيارية"
              density="tight"
              leading={
                <span className="lab-account-mark lab-account-mark--static">
                  <EntityMark size="md-lg" value="س" />
                  <span className="lab-account-camera" aria-hidden="true"><CameraIcon size={14} /></span>
                </span>
              }
            />
          </Surface>
          <Surface radius="xl" className="lab-panel-page-card">
            <ObjectRow label="الاسم" caption="سلمى الحوراني" density="tight" editable />
            <ObjectRow label="رقم الهاتف" caption="079 123 4567" density="tight" editable />
            <ObjectRow label="البريد" caption="sa•••@gmail.com" density="tight" />
          </Surface>
          <Note>البريد من حساب Google، ولا يتغير من هنا.</Note>
        </PageStage>
      </div>

      {/* K06 الدخول والأمان: صف حساب Google بقيمة «مرتبط»، ثم صفّا فعل
          بأيقونة Regular عارية 24، ثم الصف الهدّام بشرح تحته. */}
      <div className="lab-row lab-row--full">
        <span className="lab-label">K06 — الدخول والأمان</span>
        <PageStage id="k06" title="الدخول والأمان">
          <Surface radius="xl" className="lab-panel-page-card">
            <ObjectRow
              label="حساب Google"
              caption="sa•••@gmail.com"
              density="tight"
              leadingTone="account"
              leading={<SafetyShieldIcon size={20} />}
              trailing={<span className="mds-type-caption mds-type-caption-strong lab-panel-linked">مرتبط</span>}
            />
          </Surface>
          <Note>كلمة السر عند Google. لا يراها مايكرو.</Note>
          <Surface radius="xl" className="lab-panel-page-card">
            <ObjectRow label="بدّل الحساب" density="tight" leading={<UserSwitchIcon size={24} />} />
            <ObjectRow label="سجّل الخروج" density="tight" leading={<SignOutIcon size={24} />} />
          </Surface>
          <Surface radius="xl" className="lab-panel-page-card">
            <ObjectRow
              label="احذف الحساب"
              caption="يُحذف حسابك ومشاريعك نهائياً."
              density="tight"
              danger
              leading={<TrashIcon size={24} />}
            />
          </Surface>
        </PageStage>
      </div>

      {/* K07 مشاريعي وأدواري: صفوف مشاريع بصورة 44 (الحالي بخلفية brand-selected-bg
          و✓)، صف «أنشئ مشروعاً جديداً» بلون brand-text، ثم بطاقة الأدوار. */}
      <div className="lab-row lab-row--full">
        <span className="lab-label">K07 — مشاريعي وأدواري</span>
        <PageStage id="k07" title="مشاريعي وأدواري">
          <GroupLabel>مشاريعك</GroupLabel>
          <Surface radius="xl" className="lab-panel-page-card">
            <ObjectRow
              label="ورشة الياسمين"
              caption="مالك"
              density="tight"
              selected
              leading={<EntityMark size="md" src={PHOTO} value="و" />}
              trailing={<SelectedIcon size={20} />}
              trailingBeside
            />
            <ObjectRow label="مخبز الأصيل" caption="مالك" density="tight" leading={<EntityMark size="md" value="أ" />} />
            <ObjectRow label="أنشئ مشروعاً جديداً" density="tight" leading={<PlusIcon size={24} />} brandText />
          </Surface>
          <GroupLabel>أدوار أخرى</GroupLabel>
          <Surface radius="xl" className="lab-panel-page-card">
            <ObjectRow label="أبيع للمشاريع" caption="اعرض موادك وخدماتك في السوق." density="tight" leading={<ListingsIcon size={24} />} />
            <ObjectRow label="أوصّل الطلبات" caption="وثائق، ثم مراجعة الإدارة." density="tight" leading={<DeliveryIcon size={24} />} />
          </Surface>
        </PageStage>
      </div>

      {/* K08 إعدادات المشروع: بطاقة الصورة الكبيرة بزر نص، صف اسم المشروع
          بقيمة قابلة للتعديل، وبطاقة «هكذا يراه غيرك». */}
      <div className="lab-row lab-row--full">
        <span className="lab-label">K08 — إعدادات المشروع</span>
        <PageStage id="k08" title="إعدادات المشروع">
          <Surface radius="xl" className="lab-panel-page-card lab-panel-photo-card">
            <span className="lab-account-mark lab-account-mark--static">
              <EntityMark size="xl" src={PHOTO} value="و" />
              <span className="lab-account-camera" aria-hidden="true"><CameraIcon size={14} /></span>
            </span>
            <Button variant="text" onPress={() => setPhotoSheet(true)}>غيّر الصورة</Button>
          </Surface>
          <Surface radius="xl" className="lab-panel-page-card">
            <ObjectRow label="اسم المشروع" caption="ورشة الياسمين" density="tight" editable />
          </Surface>
          <GroupLabel>هكذا يراه غيرك</GroupLabel>
          <Surface radius="xl" className="lab-panel-page-card">
            <ObjectRow
              label="ورشة الياسمين"
              caption="في السوق، وعند السائق الذي تحجز معه."
              density="tight"
              leading={<EntityMark size="md" src={PHOTO} value="و" />}
            />
          </Surface>
        </PageStage>
      </div>

      {/* K04 ورقة الصورة: لوح choice بثلاثة صفوف بدائرة neutral. */}
      <div className="lab-row lab-row--full">
        <span className="lab-label">K04 — ورقة صورة المشروع</span>
        <div className="lab-bar-stage">
          <Button variant="secondary" onPress={() => setPhotoSheet(true)}>صورة المشروع</Button>
        </div>
        {photoSheet ? (
          <Sheet title="صورة المشروع" label="صورة المشروع" variant="choice" onDismiss={() => setPhotoSheet(false)}>
            <ObjectRow label="صوّر الآن" density="tight" leadingTone="neutral" leading={<CameraIcon size={20} />} onPress={() => setPhotoSheet(false)} />
            <ObjectRow label="اختر من الهاتف" density="tight" leadingTone="neutral" leading={<ImagePickerIcon size={20} />} onPress={() => setPhotoSheet(false)} />
            <ObjectRow label="احذف الصورة" density="tight" danger leadingTone="neutral" leading={<TrashIcon size={20} />} onPress={() => setPhotoSheet(false)} />
          </Sheet>
        ) : null}
      </div>

      {/* K09 الإشعارات: المفتاح الرئيسي في بطاقة brand-selected-bg، ثم أربعة
          صفوف مفتاح (المفتاح في البداية)، ثم صف «جرّب إشعاراً». */}
      <div className="lab-row lab-row--full">
        <span className="lab-label">K09 — الإشعارات</span>
        <PageStage id="k09" title="الإشعارات">
          <Surface radius="xl" className="lab-panel-page-card lab-panel-master">
            <Switch selected={master} onChange={setMaster} switchLabel="الإشعارات" />
            <span className="lab-panel-master-word">{master ? 'مفعّلة' : 'متوقفة'}</span>
          </Surface>
          <GroupLabel>ماذا يصلك؟</GroupLabel>
          <Surface radius="xl" className="lab-panel-page-card">
            {([
              ['orders', 'الطلبات', 'موعد تسليم قريب، أو متأخر.'],
              ['money', 'المالية', 'دفعة لك أو عليك اقترب موعدها.'],
              ['delivery', 'التوصيل', 'قبول الحجز، والاستلام، والتسليم.'],
              ['market', 'السوق', 'رد من مورّد، أو جديد في إعلانك.'],
            ] as const).map(([key, name, line]) => (
              /* النموذج (K09): المفتاح في بداية الصف ثم الاسم والشرح —
                 الصف من ObjectRow والمفتاح رسم Switch في خانة البداية. */
              <ObjectRow
                key={key}
                label={name}
                caption={line}
                density="tight"
                leading={<Switch selected={kinds[key]} disabled={!master} switchLabel={name} onChange={(next) => setKinds((k) => ({ ...k, [key]: next }))} />}
              />
            ))}
          </Surface>
          <Surface radius="xl" className="lab-panel-page-card">
            <ObjectRow label="جرّب إشعاراً" caption="يصلك الآن لتتأكد." density="tight" leading={<NotificationsIcon size={24} />} />
          </Surface>
        </PageStage>
      </div>

      {/* K10 حول مايكرو: بطاقة الشعار وسطر الإصدار، ثم بطاقة روابط بلا أيقونات. */}
      <div className="lab-row lab-row--full">
        <span className="lab-label">K10 — حول مايكرو</span>
        <PageStage id="k10" title="حول مايكرو">
          <Surface radius="xl" className="lab-panel-page-card lab-panel-about-card">
            <MicroLogo shape="lockup" size={120} paused />
            <span className="mds-type-label lab-panel-version">الإصدار 1.0، وهو الأحدث.</span>
          </Surface>
          <Surface radius="xl" className="lab-panel-page-card">
            <ObjectRow label="ما الجديد" density="tight" />
            <ObjectRow label="شروط الاستخدام" density="tight" />
            <ObjectRow label="سياسة الخصوصية" density="tight" />
          </Surface>
        </PageStage>
      </div>

      {/* اللسان نفسه (K01): صفوف تطبيق التطبيق بدوائر app وقيم في النهاية
          (مفتاح، وقيمة بلون waiting)، ثم صفّا الأسفل بأيقونة Regular عارية 24
          و«سجّل الخروج» بلون problem، وسطر الإصدار تحتها. */}
      <div className="lab-row lab-row--full">
        <span className="lab-label">K01 — صفوف اللسان</span>
        <PageStage id="k01-bottom" title="حسابي">
          <Surface radius="xl" className="lab-panel-page-card">
            <ObjectRow label="بدّل الحساب" density="tight" leading={<UserSwitchIcon size={24} />} />
            <ObjectRow label="سجّل الخروج" density="tight" danger leading={<SignOutIcon size={24} />} />
          </Surface>
          <p className="mds-type-caption lab-panel-version-line">مايكرو، الإصدار 1.0</p>
          <Surface radius="xl" className="lab-panel-page-card">
            <ObjectRow
              label="إخفاء المبالغ"
              caption={hidden ? 'المبالغ مخفية الآن' : 'المبالغ ظاهرة الآن'}
              density="tight"
              leadingTone="app"
              leading={<AmountsHiddenIcon size={20} />}
              trailing={<Switch selected={!hidden} onChange={(next) => setHidden(!next)} switchLabel="إخفاء المبالغ" />}
            />
            <ObjectRow
              label="الإشعارات"
              caption="الطلبات، والمالية، والتوصيل"
              density="tight"
              leadingTone="app"
              leading={<NotificationsIcon size={20} />}
              trailing={<span className="mds-type-caption lab-panel-value-waiting">مغلقة</span>}
            />
            <ObjectRow label="ثبّت مايكرو على هاتفك" caption="ليفتح مثل أي تطبيق" density="tight" leadingTone="app" leading={<DeviceIcon size={20} />} />
            <ObjectRow label="المساعدة" caption="أسئلة شائعة، وتواصل معنا" density="tight" leadingTone="app" leading={<HelpFillIcon size={20} />} />
            <ObjectRow label="حول مايكرو" caption="الإصدار، والشروط، والخصوصية" density="tight" leadingTone="app" leading={<InfoIcon size={20} />} />
          </Surface>
        </PageStage>
      </div>
    </section>
  );
}
