/**
 * InstallSheet — «نزّل مايكرو على هاتفك» (MICRO-HELP-PHOTO-INSTALL-1.0
 * §3 — H05 إلى H08، خلف PANEL_NEXT_READY): ورقة واحدة يعرف بها مايكرو
 * نوع الهاتف فيعرض خطواته وحدها — لا تبويبان.
 *
 * - أندرويد والمتصفح يسمح (H07): زر واحد «نزّله الآن» (الممتلئ الوحيد)
 *   يفتح نافذة الهاتف (beforeinstallprompt).
 * - أندرويد بلا ذلك (H08): ثلاث خطوات.
 * - iPhone، ‏iOS 26 فأحدث (H05): أربع خطوات تبدأ بنقاط سفاري الأفقية.
 * - iPhone أقدم (H06): ثلاث تبدأ بزر المشاركة.
 * - داخل فيسبوك أو إنستغرام: شاشة J16 أولاً (رحلة الدخول).
 * - التطبيق المثبّت (display-mode: standalone): الصف لا يظهر من الأساس.
 *
 * «فهمت» زر أبيض بحد في الشريط السفلي الأبيض — تغلق الورقة، لا نافذة
 * تلقائية ولا تذكير. الأشكال من النموذج حرفياً (.ap/.sp/.no/.ky/.act):
 * أيقونة مايكرو رمز الشعار في مربع أبيض 56، والخطوات في بطاقة بيضاء
 * بفواصل شعرية، والأرقام في دوائر داكنة 28، وأيقونة كل خطوة رسم
 * ملف النموذج نفسه على ميدالية 44.
 */
import { Button, MicroLogo, Sheet } from '@micro/ds';
import { useEffect, useState } from 'react';

/** خطوة واحدة: رقم، وما تضغطه، ورسم أيقونة الهاتف التي ستراها (§3). */
type InstallStep = { title: string; sub?: string; icon: StepIcon };
type StepIcon = 'ios-dots' | 'ios-share' | 'ios-add' | 'check' | 'android-dots' | 'android-add';

const IOS_NEW_STEPS: ReadonlyArray<InstallStep> = [
  { title: 'اضغط النقاط الثلاث', sub: 'بجانب العنوان، أسفل الشاشة', icon: 'ios-dots' },
  { title: 'اختر «مشاركة»', icon: 'ios-share' },
  { title: 'اختر «إضافة إلى الشاشة الرئيسية»', sub: 'انزل قليلاً إن لم ترها', icon: 'ios-add' },
  { title: 'اضغط «إضافة»', icon: 'check' },
];

const IOS_OLD_STEPS: ReadonlyArray<InstallStep> = [
  { title: 'اضغط زر المشاركة', sub: 'أسفل الشاشة', icon: 'ios-share' },
  { title: 'اختر «إضافة إلى الشاشة الرئيسية»', sub: 'انزل قليلاً إن لم ترها', icon: 'ios-add' },
  { title: 'اضغط «إضافة»', icon: 'check' },
];

const ANDROID_STEPS: ReadonlyArray<InstallStep> = [
  { title: 'اضغط النقاط الثلاث', sub: 'أعلى الشاشة، في Chrome', icon: 'android-dots' },
  { title: 'اختر «إضافة إلى الشاشة الرئيسية»', icon: 'android-add' },
  { title: 'اضغط «تثبيت»', icon: 'check' },
];

/** رسوم أيقونات الهاتف — من ملفات النموذج نفسها (H05/H06/H08) حرفياً. */
const STEP_ICONS: Record<StepIcon, string> = {
  /* نقاط سفاري الأفقية (شريط أدوات iOS أسفل الشاشة — H05 خطوة 1) */
  'ios-dots':
    'M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z',
  /* مشاركة iPhone: مربع يخرج منه سهم إلى أعلى (H05/H06) */
  'ios-share':
    'M216,112v96a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V112A16,16,0,0,1,56,96H80a8,8,0,0,1,0,16H56v96H200V112H176a8,8,0,0,1,0-16h24A16,16,0,0,1,216,112ZM93.66,69.66,120,43.31V136a8,8,0,0,0,16,0V43.31l26.34,26.35a8,8,0,0,0,11.32-11.32l-40-40a8,8,0,0,0-11.32,0l-40,40A8,8,0,0,0,93.66,69.66Z',
  /* «إضافة إلى الشاشة الرئيسية» في iPhone: مربع دائري الزوايا وفيه + (H05/H06) */
  'ios-add':
    'M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32Zm0,176H48V48H208V208Zm-32-80a8,8,0,0,1-8,8H136v32a8,8,0,0,1-16,0V136H88a8,8,0,0,1,0-16h32V88a8,8,0,0,1,16,0v32h32A8,8,0,0,1,176,128Z',
  /* ✓ الخطوة الأخيرة: «اضغط إضافة»/«تثبيت» (H05/H06/H08) */
  check:
    'M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z',
  /* نقاط Chrome العمودية (أعلى الشاشة — H08 خطوة 1) */
  'android-dots':
    'M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128ZM128,72a12,12,0,1,0-12-12A12,12,0,0,0,128,72Zm0,112a12,12,0,1,0,12,12A12,12,0,0,0,128,184Z',
  /* «إضافة إلى الشاشة الرئيسية» في أندرويد: هاتف بشاشته (H08 خطوة 2) */
  'android-add':
    'M176,16H80A24,24,0,0,0,56,40V216a24,24,0,0,0,24,24h96a24,24,0,0,0,24-24V40A24,24,0,0,0,176,16ZM72,64H184V192H72Zm8-32h96a8,8,0,0,1,8,8v8H72V40A8,8,0,0,1,80,32Zm96,192H80a8,8,0,0,1-8-8v-8H184v8A8,8,0,0,1,176,224Z',
};

export type DeviceKind = 'ios-new' | 'ios-old' | 'android-prompt' | 'android-steps' | 'in-app-browser';

/** نوع الهاتف — يقرأه مايكرو فيعرض خطواته وحدها (§3). */
export function deviceKindOf(ua: string, iosMajor: number | null, hasPrompt: boolean): DeviceKind {
  /* داخل فيسبوك أو إنستغرام: شاشة J16 أولاً — نمط متصفح التطبيق. */
  if (/FBAN|FBAV|Instagram/i.test(ua)) return 'in-app-browser';
  const isIOS = /iPhone|iPad|iPod/i.test(ua);
  if (isIOS) return iosMajor !== null && iosMajor >= 26 ? 'ios-new' : 'ios-old';
  return hasPrompt ? 'android-prompt' : 'android-steps';
}

/** إصدار iOS الحقيقي. سفاري 26 يكتب «iPhone OS 18_6» في هوية النظام
 *  كذباً (توافق)، والإصدار الحقيقي في «Version/26» — تُقرأ Version
 *  أولاً، فإن غابت (أو كان المتصفح غير سفاري) فمن رقم النظام. */
export function iosMajorOf(ua: string): number | null {
  const version = /Version\/(\d+)(?:\.\d+)* /.exec(ua);
  if (version) return Number.parseInt(version[1]!, 10);
  const os = /CPU iPhone OS (\d+)[_-]/.exec(ua);
  return os ? Number.parseInt(os[1]!, 10) : null;
}

/** عرض التطبيق المنصّب (display-mode: standalone) — الصف لا يظهر له. */
export function isAppInstalled(): boolean {
  return typeof window.matchMedia === 'function'
    && window.matchMedia('(display-mode: standalone)').matches;
}

export function InstallSheet({ onDismiss, onOpenBrowser }: { onDismiss: () => void; onOpenBrowser?: () => void }) {
  /* beforeinstallprompt: يصل مرة من المتصفح فنحفظه (زر H07 الواحد). */
  const [prompt, setPrompt] = useState<{ prompt: () => void } | null>(null);
  useEffect(() => {
    const handler = (e: Event) => {
      /* نوقف السلوك الافتراضي (شريط المتصفح الصغير) ونحتفظ بالنافذة —
          §3: زر واحد «نزّله الآن» يفتح نافذة الهاتف. */
      e.preventDefault();
      const install = e as Event & { prompt: () => Promise<unknown> };
      setPrompt({ prompt: () => install.prompt() });
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
  const kind = deviceKindOf(ua, iosMajorOf(ua), prompt !== null);
  const steps =
    kind === 'ios-new' ? IOS_NEW_STEPS
    : kind === 'ios-old' ? IOS_OLD_STEPS
    : ANDROID_STEPS;

  if (kind === 'in-app-browser') {
    /* §3: داخل فيسبوك أو إنستغرام — شاشة J16 أولاً (رحلة الدخول
        عند صاحبها)؛ المدخل يوصلها حين تُبنى، وهنا نغلق الورقة. */
    onOpenBrowser?.();
    return null;
  }

  return (
    <Sheet label="نزّل مايكرو على هاتفك" onDismiss={onDismiss}>
      {/* .ap في النموذج: رمز الشعار في مربع أبيض 56، والاسم وسطره */}
      <div className="sim-install-app">
        <span className="sim-install-app__icon" aria-hidden="true">
          <MicroLogo size={32} />
        </span>
        <span className="sim-install-app__text">
          <b>مايكرو</b>
          <small>يفتح مثل أي تطبيق</small>
        </span>
      </div>
      {kind === 'android-prompt' ? (
        /* H07: زر واحد ممتلئ — يفتح نافذة الهاتف، ورفضها يغلق الورقة
            ويبقى الصف. */
        <div className="sim-install-act sim-install-act--white">
          <Button
            variant="primary"
            onPress={() => {
              prompt?.prompt();
              onDismiss();
            }}
          >
            نزّله الآن
          </Button>
        </div>
      ) : (
        <>
          {/* .sp: الخطوات في بطاقة بيضاء بفواصل شعرية، ارتفاع السطر 68
              والرقم في دائرة داكنة 28 وأيقونة الهاتف على ميدالية 44. */}
          <ol className="sim-install-steps">
            {steps.map((step, i) => (
              <li key={step.title}>
                <span className="sim-install-steps__no">{i + 1}</span>
                <span className="sim-install-steps__text">
                  <b>{step.title}</b>
                  {step.sub ? <small>{step.sub}</small> : null}
                </span>
                <span className="sim-install-steps__key" aria-hidden="true">
                  <svg width="24" height="24" viewBox="0 0 256 256" fill="var(--mds-color-brand-anchor)">
                    <path d={STEP_ICONS[step.icon]} />
                  </svg>
                </span>
              </li>
            ))}
          </ol>
          {/* .act + .bt.s: «فهمت» زر أبيض بحد في الشريط السفلي الأبيض —
              الممتلئ الوحيد في الورقة كلها هو «نزّله الآن». */}
          <div className="sim-install-act sim-install-act--white">
            <Button variant="secondary" mode="canvas" onPress={onDismiss}>
              فهمت
            </Button>
          </div>
        </>
      )}
    </Sheet>
  );
}
