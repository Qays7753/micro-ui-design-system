/**
 * tools/ToolsScreen.tsx — شاشة «أدواتي» (MICRO-TOOLS-1.0 §2.2/2.3 بالاسم
 * المعتمد «أدواتي» في كل مكان — قرارات المالك بدل «أدوات المشروع»):
 * خمسة صفوف في Surface واحد density="list"، بترتيب تكرار الاستعمال
 * (2.3): التسعير يومي ومراجعة الفكرة مرة. الصف ObjectRow بأيقونته 24
 * بلون text-secondary بلا دائرة ولا مربع خلفها، والسطر الثاني شرح
 * قصير، والنهاية forward 16، والفاصل الرفيع من المكتبة. ليست بلاطات
 * (الأسماء طويلة وتحتاج سطراً يشرحها) ولا حالات فارغة ولا تحميل: القائمة
 * ثابتة. الرجوع يعيد إلى الشاشة التي فُتحت منها: لوحة الحساب (يعود إلى
 * الشاشة التي فُتحت منها اللوحة — ACCOUNT-PANEL §5) أو بطاقة «مبيعات
 * اليوم» — ui/back يخرج سلسلة الدخول نفسها.
 */
import { ForwardIcon, ObjectRow, Surface, ToolHourIcon, ToolIdeaIcon, ToolPricingIcon, ToolShareIcon, ToolTargetIcon } from '@micro/ds';
import { ContextBarShell } from '../parts';
import { useSim, useSimDispatch } from '../../state/store';
import { SCREEN_NAMES } from '../../texts';

/** الترتيب والنصوص والأيقونات حرفياً كما في 2.3. */
const TOOLS = [
  { key: 'pricingTool', name: 'التكلفة والسعر', caption: 'كم يكلفك، وبكم تبيعه', Icon: ToolPricingIcon },
  { key: 'quantityTool', name: 'كم أحتاج أن أبيع؟', caption: 'العدد الذي يغطي مصاريفك', Icon: ToolTargetIcon },
  { key: 'hourTool', name: 'قيمة ساعة عملك', caption: 'مقابل وقتك في الساعة', Icon: ToolHourIcon },
  { key: 'shareTool', name: 'نصيب المشروع من فاتورة', caption: 'حين تكون الفاتورة مشتركة', Icon: ToolShareIcon },
  { key: 'ideaTool', name: 'راجع فكرتك', caption: 'خمسة أسئلة قبل البدء', Icon: ToolIdeaIcon },
] as const;

export function ToolsScreen() {
  const dispatch = useSimDispatch();
  const { prevScreen } = useSim().ui;
  /** الرجوع إلى الشاشة التي فُتحت منها «أدواتي» — لا الاسم المفتاح
   *  الاحتياطي (القرار 73و). */
  const backName = (prevScreen && SCREEN_NAMES[prevScreen as keyof typeof SCREEN_NAMES]) || 'مشروعي الآن';
  return (
    <div className="sim-screen sim-screen--sub" data-sim-screen-body="tools">
      <ContextBarShell backTo={backName} title="أدواتي" />
      <div className="sim-screen__body">
        <Surface density="list" data-sim-tools-list="">
          {TOOLS.map(({ key, name, caption, Icon }) => (
            <ObjectRow
              key={key}
              label={name}
              caption={caption}
              leading={<Icon size={24} />}
              trailing={<ForwardIcon size={16} />}
              onPress={() => dispatch({ type: 'ui/navigate', screen: key, kind: 'forward' })}
            />
          ))}
        </Surface>
      </div>
    </div>
  );
}
