/**
 * InstallSheet — «نزّل مايكرو على هاتفك» (MICRO-HELP-PHOTO-INSTALL-1.0
 * §3 — H05 إلى H08، خلف PANEL_NEXT_READY): ورقة واحدة يعرف بها مايكرو
 * نوع الهاتف فيعرض خطواته وحدها — لا تبويبان.
 *
 * - أندرويد والمتصفح يسمح (H07): زر واحد «نزّله الآن» يفتح نافذة الهاتف
 *   (beforeinstallprompt) — ورُفضت النافذة تُغلق الورقة ويبقى الصف.
 * - أندرويد بلا ذلك (H08): ثلاث خطوات.
 * - iPhone ‏iOS 26 فأحدث (H05): أربع خطوات تبدأ بالنقاط الثلاث.
 * - iPhone أقدم (H06): ثلاث تبدأ بزر المشاركة.
 * - داخل فيسبوك أو إنستغرام: شاشة J16 أولاً (رحلة الدخول).
 * - التطبيق المثبّت (display-mode: standalone): الصف لا يظهر من الأساس
 *   (المدخل عند صاحب اللوحة يقرأ isAppInstalled).
 *
 * «فهمت» تغلق الورقة — لا نافذة تلقائية ولا تذكير.
 */
import { Button, Sheet } from '@micro/ds';
import { useEffect, useState } from 'react';

/** خطوة واحدة: رقم، وما تضغطه، وصورة الأيقونة التي ستراها (§3). */
type InstallStep = { title: string; sub?: string; icon: 'dots' | 'share' | 'add' | 'plus' };

const IOS_NEW_STEPS: ReadonlyArray<InstallStep> = [
  { title: 'اضغط النقاط الثلاث', sub: 'بجانب العنوان، أسفل الشاشة', icon: 'dots' },
  { title: 'اختر «مشاركة»', icon: 'share' },
  { title: 'اختر «إضافة إلى الشاشة الرئيسية»', sub: 'انزل قليلاً إن لم ترها', icon: 'add' },
  { title: 'اضغط «إضافة»', icon: 'plus' },
];

const IOS_OLD_STEPS: ReadonlyArray<InstallStep> = [
  { title: 'اضغط زر المشاركة', sub: 'أسفل الشاشة', icon: 'share' },
  { title: 'اختر «إضافة إلى الشاشة الرئيسية»', sub: 'انزل قليلاً إن لم ترها', icon: 'add' },
  { title: 'اضغط «إضافة»', icon: 'plus' },
];

const ANDROID_STEPS: ReadonlyArray<InstallStep> = [
  { title: 'اضغط النقاط الثلاث', sub: 'أعلى الشاشة، في Chrome', icon: 'dots' },
  { title: 'اختر «إضافة إلى الشاشة الرئيسية»', icon: 'add' },
  { title: 'اضغط «تثبيت»', icon: 'plus' },
];

/** أيقونات الهاتف التي سيراها (رسم ملف النموذج نفسه — 24 بلون
 *  الإرساء على ميدالية بيضاء). */
const STEP_ICONS: Record<InstallStep['icon'], string> = {
  dots: 'M144,128a16,16,0,1,1-16-16A16,16,0,0,1,144,128ZM64,112a16,16,0,1,0,16,16A16,16,0,0,0,64,112Zm128,0a16,16,0,1,0,16,16A16,16,0,0,0,192,112Z',
  share: 'M182,176a22,22,0,0,0-15.28,6.17L104,137.7V118.3l62.72-44.47A22,22,0,1,0,158.4,56.8L92,103.77a22,22,0,1,0,0,48.46l66.4,47A22,22,0,1,0,182,176Z',
  add: 'M208,104H152V48a8,8,0,0,0-8-8H112a8,8,0,0,0-8,8v56H48a8,8,0,0,0-8,8v32a8,8,0,0,0,8,8h56v56a8,8,0,0,0,8,8h32a8,8,0,0,0,8-8V152h56a8,8,0,0,0,8-8V112A8,8,0,0,0,208,104Zm-8,32H144a8,8,0,0,0-8,8v56H120V144a8,8,0,0,0-8-8H56V120h56a8,8,0,0,0,8-8V56h16v56a8,8,0,0,0,8,8h56Z',
  plus: 'M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM184,136H136v48a8,8,0,0,1-16,0V136H72a8,8,0,0,1,0-16h48V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z',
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

/** إصدار iOS من UA (null لغيره) — «iPhone; CPU iPhone OS 26_0». */
export function iosMajorOf(ua: string): number | null {
  const m = /CPU iPhone OS (\d+)[_-]/.exec(ua);
  return m ? Number.parseInt(m[1]!, 10) : null;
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
      {/* .ap في النموذج: أيقونة مايكرو واسمه وسطره */}
      <div className="sim-install-app">
        <span className="sim-install-app__icon" aria-hidden="true">
          <svg width="24" height="24" viewBox="0 0 256 256" fill="currentColor">
            <path d="M227.31,187.69,180.63,141A96.07,96.07,0,1,0,141,180.63l46.69,46.68a16,16,0,0,0,22.63,0l16.99-17a16,16,0,0,0,0-22.63ZM112,112a32,32,0,1,1,32-32A32,32,0,0,1,112,112Z" />
          </svg>
        </span>
        <span className="sim-install-app__text">
          <b>مايكرو</b>
          <small>يفتح مثل أي تطبيق</small>
        </span>
      </div>
      {kind === 'android-prompt' ? (
        /* H07: زر واحد — يفتح نافذة الهاتف، ورفضها يغلق الورقة ويبقى الصف */
        <div className="sim-install-act">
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
          {/* «فهمت» تغلق الورقة — لا نافذة تلقائية ولا تذكير */}
          <div className="sim-install-act">
            <Button variant="primary" onPress={onDismiss}>فهمت</Button>
          </div>
        </>
      )}
    </Sheet>
  );
}
