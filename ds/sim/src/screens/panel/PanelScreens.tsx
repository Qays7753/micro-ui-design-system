/**
 * PanelScreens.tsx — شاشات القائمة الجانبية (conf98 الجزء 3،
 * نماذج design-kit/3-panel) خلف PANEL_NEXT_READY = false.
 *
 * K01 «اللسان مفتوح»: شاشة اليوم (بنية J07 نفسها) خلفها، وفوقها
 * المعتم والقشرة الموحدة AccountPanel بمحتواها من النموذج:
 * رأس «حسابي» 22 والإغلاق عند 44، بطاقة الحساب (أفاتار 64 ورسم
 * المشروع وشارّة كاميرا 14 واسم 18/600 وسطر 13/400)، ثم بطاقات
 * بيضاء 24 بينها عناوين أقسام 14/600 رمادية، وصفوف 64 (أيقونة
 * 20 يمينًا ووصف 13 ونهاية الصف مفتاحًا أو «تعمل»)، وصفوف 56
 * بأيقونة 24 (بدّل الحساب وسجّل الخروج بالأحمر)، وسطر الإصدار
 * آخر المحتوى. المفتاح في نهاية الصف بديل محاكاة بصري (لا مكوّن
 * مكتبة — Switch في القائمة المغلقة عند الوكيل الأول، كالباب:
 * GoogleSlotSim).
 * الإدخال للقياس: ‎?panel=k01 (لا مدخل مستخدم).
 */
import {
  AmountsHiddenIcon,
  BackIcon,
  CameraIcon,
  CategoryOtherIcon,
  CloseIcon,
  HelpIcon,
  IdCardIcon,
  IconButton,
  InfoIcon,
  InstallIcon,
  NavMarketIcon,
  NotificationsIcon,
  SafetyIcon,
  SignOutIcon,
  ToolsIcon,
  UserSwitchIcon,
  ar,
} from '@micro/ds';
import { StartFlow } from '../start/StartFlow';
import { AccountPanel } from './AccountPanel';
import optionProject from '../start/art/option-project.svg?raw';
import './PanelScreens.css';

/** صف اللوحة: عنوان وسطر وأيقونة وعنصر نهاية اختياري. */
function PanelRow({
  title,
  line,
  icon,
  danger = false,
  end,
  small = false,
  onPress,
}: {
  title: string;
  line?: string;
  icon: React.ReactNode;
  danger?: boolean;
  end?: React.ReactNode;
  small?: boolean;
  onPress?: () => void;
}) {
  return (
    <button
      type="button"
      className={
        'sim-apanel-row' +
        (small ? ' sim-apanel-row--f24' : '') +
        (danger ? ' sim-apanel-row-danger' : '')
      }
      onClick={onPress}
    >
      <span className="sim-apanel-row-icon" aria-hidden="true">{icon}</span>
      <span className="sim-apanel-row-text">
        <span className="sim-apanel-row-title">{title}</span>
        {line ? <span className="sim-apanel-row-line">{line}</span> : null}
      </span>
      {end ? <span className="sim-apanel-row-end">{end}</span> : null}
    </button>
  );
}

/** عنوان قسم بين البطاقات (14/600 رمادي). */
function PanelSection({ title }: { title: string }) {
  return <h2 className="sim-apanel-section">{title}</h2>;
}

/** مفتاح بصري شكلي (بديل محاكاة — لا مكوّن مكتبة): مسار 44×24
 *  وقرصه عند بداية الاتجاه في الحالة المطفاة (النموذج K01). */
function SimSwitch() {
  return (
    <span className="sim-apanel-switch" aria-hidden="true">
      <span className="sim-apanel-switch-knob" />
    </span>
  );
}

/** K01: اللسان مفتوح على شاشة اليوم. */
function K01() {
  return (
    <div className="sim-pscreen">
      {/* الخلفية: شاشة اليوم (النموذج: بنية J07 نفسها). */}
      <StartFlow startScreen="firstOpen" />
      <AccountPanel label="حسابي">
        <div className="sim-apanel-pad">
          {/* الرأس: «حسابي» 22 بداية الاتجاه والإغلاق نهايته. */}
          <div className="sim-apanel-head">
            <h1 className="sim-apanel-title">حسابي</h1>
            <IconButton label={ar['button.back'].text} onPress={() => undefined}>
              <CloseIcon size={24} />
            </IconButton>
          </div>

          {/* بطاقة الحساب وإعدادات المشروع (100..317). */}
          <div className="sim-apanel-card sim-apanel-card--first">
            <button type="button" className="sim-apanel-account">
              <span className="sim-apanel-avatar" aria-hidden="true">
                <span
                  className="sim-apanel-avatar-art"
                  dangerouslySetInnerHTML={{ __html: optionProject }}
                />
                <span className="sim-apanel-avatar-badge">
                  <CameraIcon size={14} />
                </span>
              </span>
              <span className="sim-apanel-account-text">
                <span className="sim-apanel-account-name">Zman Greens</span>
                <span className="sim-apanel-account-sub">سلمى الحوراني، مالك</span>
              </span>
              <span className="sim-apanel-account-arrow" aria-hidden="true">
                <BackIcon size={16} />
              </span>
            </button>
            <PanelRow
              title="إعدادات المشروع"
              line="الاسم والصورة"
              icon={<NavMarketIcon size={20} />}
            />
            <PanelRow title="أدواتي" icon={<ToolsIcon size={20} />} />
          </div>

          <PanelSection title="إعدادات الحساب" />
          <div className="sim-apanel-card">
            <PanelRow
              title="معلوماتي"
              line="الاسم، ورقم الهاتف، وصورتك"
              icon={<IdCardIcon size={20} />}
            />
            <PanelRow
              title="مشاريعي وأعمالي"
              line="مشروع جديد، ومورّد، وسائق"
              icon={<CategoryOtherIcon size={20} />}
            />
            <PanelRow
              title="الدخول والأمان"
              line="حساب Google، وحذف الحساب"
              icon={<SafetyIcon size={20} />}
            />
          </div>

          <PanelSection title="إعدادات التطبيق" />
          <div className="sim-apanel-card">
            <PanelRow
              title="إخفاء المبالغ"
              line="المبالغ ظاهرة الآن"
              icon={<AmountsHiddenIcon size={20} />}
              end={<SimSwitch />}
            />
            <PanelRow
              title="الإشعارات"
              line="الطلبات، والمالية، والتوصيل"
              icon={<NotificationsIcon size={20} />}
              end={<span className="sim-apanel-badge">تعمل</span>}
            />
            <PanelRow
              title="نزّل مايكرو على هاتفك"
              line="ليفتح مثل أي تطبيق"
              icon={<InstallIcon size={20} />}
            />
            <PanelRow
              title="المساعدة"
              line="أسئلة شائعة، وتواصل معنا"
              icon={<HelpIcon size={20} />}
            />
            <PanelRow
              title="عن مايكرو"
              line="الإصدار، والشروط، والخصوصية"
              icon={<InfoIcon size={20} />}
            />
          </div>

          <div className="sim-apanel-card sim-apanel-card--last">
            <PanelRow title="بدّل الحساب" icon={<UserSwitchIcon size={24} />} small />
            <PanelRow title="سجّل الخروج" icon={<SignOutIcon size={24} />} small danger />
          </div>

          <p className="sim-apanel-version">مايكرو، الإصدار 1.0</p>
        </div>
      </AccountPanel>
    </div>
  );
}

const SCREENS: Record<string, () => React.ReactElement> = {
  k01: K01,
};

export function PanelScreen({ id }: { id: string }) {
  const Screen = SCREENS[id];
  if (!Screen) return null;
  return <Screen />;
}
