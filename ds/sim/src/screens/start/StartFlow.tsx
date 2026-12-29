/**
 * StartFlow.tsx — رحلة الدخول من أول فتح إلى أول شاشة.
 * جولة التطابق (conf98): كل شاشة نسخة من نموذجها في
 * design-kit/2-start (390×844) — البنية والقيم منسوخة كما
 * قِيست: الرسم من الحافة إلى الحافة من أعلى الشاشة (390×500)،
 * هامش المحتوى 24، المحاذاة إلى البداية، عنوان الترحيب 32/42
 * وزن 600 وباقي العناوين 28/36، زر الرجوع دائرة 48 فوق الرسم
 * (أعلى 52، جانب 16)، الزر الأساسي 342×52 مثبت أسفل والروابط
 * النصية 48 تحته. الكلمات من micro-r3-1/1-words عبر START_TEXTS.
 *
 * خلف START_FLOW_READY = false (featureFlags) لا مدخل من main.
 * لا دخول حقيقي ولا شبكة ولا تخزين — أزرار Google شكلية
 * (GoogleSlotSim) والدخول الشكلي يكمل محليًا.
 *
 * شريط المحاكاة (data-sim-bar): زر «تجاوز» عائم في زاوية الشاشة
 * الأولى وحدها (MICRO-R7 APPROVAL البند 2) — يخرج فورًا إلى شاشة
 * الأدوار (onExit)، وفتح الرحلة من جديد يبدأ من أولها (state جديد).
 * نهايات الرحلة تدخل المحاكاة الموجودة (onEnter):
 * بطاقات J07 إلى حساب المالك، والمورد إلى حسابه، والزائر
 * («أتصفح وأسأل»/«تصفّح بلا حساب»/«تصفّح السوق») إلى الزائر.
 */
import { useEffect, useRef, useState } from 'react';
import {
  AmountsHiddenIcon,
  AskSymbolIcon,
  Button,
  CarIcon,
  CopyIcon,
  ProfileIcon,
  DriverIcon,
  IdCardIcon,
  IconButton,
  InstallIcon,
  KeyIcon,
  InlineBanner,
  NavDeliveryIcon,
  NavFinanceIcon,
  ArrowBackIcon,
  ArrowSquareOutIcon,
  MicroLogoFirst,
  NavMarketIcon,
  NavOrdersIcon,
  NavTodayIcon,
  HelpIcon,
  MenuIcon,
  SettingsAppIcon,
  NotificationsIcon,
  SelectedIcon,
  Sheet,
  SignOutIcon,
  SlideName,
  UserPlusIcon,
  UserSwitchIcon,
  StartArt,
  StepList,
  SidePanel,
  TabBar,
  TabBarTab,
  TextField,
  ToneDoneIcon,
  ar,
} from '@micro/ds';
import './StartFlow.css';
import { START_TEXTS, type StartScreenId } from './startTexts';
import { GoogleSlotSim } from './GoogleSlotSim';

/** «نسيت كلمة السر» (MICRO-R7 4/03 §3): صفحة استرجاع حساب Google —
 *  الرابط يفتحه التطبيق المضيف لا المكتبة، والمحاكاة بنمط
 *  «تواصل معنا» في المساعدة. */
const GOOGLE_RECOVERY_URL = 'https://accounts.google.com/signin/recovery';
import { useStartFlowBack } from '../../motion/startFlowBack';
import microLogo from './art/micro-logo.svg';
import tileAsk from './art/tile-ask.svg?raw';
import tileDelivery from './art/tile-delivery.svg?raw';
import tileMarket from './art/tile-market.svg?raw';
import tileOrder from './art/tile-order.svg?raw';
import optionAsk from './art/option-ask.svg?raw';
import optionDriver from './art/option-driver.svg?raw';
import optionProject from './art/option-project.svg?raw';
import optionSupplier from './art/option-supplier.svg?raw';

/* رسوم بطاقات J07 الأربع من ملفات النموذج. */
const TILE_ART: Record<'orders' | 'market' | 'delivery' | 'ask', string> = {
  orders: tileOrder,
  market: tileMarket,
  delivery: tileDelivery,
  ask: tileAsk,
};

/* رسوم بطاقات الأدوار (J05) من ملفات النموذج. */
const ROLE_ART: Record<string, string> = {
  owner: optionProject,
  supplier: optionSupplier,
  driver: optionDriver,
  visitor: optionAsk,
};

/* ── عناصر مشتركة (قيم النموذج) ──────────────────────── */

/** شعار مايكرو مع الاسم (J01/J02/J10/J13/J14/J15): نافذة
 * 120×28 تقص من شعار 144×45 — MicroLogo lockup بلا motion
 * (الشعار بلا حركة: حركة الفتح عند الوكيل الخامس). */
function LogoLockup({
  ref,
  hidden = false,
}: {
  ref?: React.Ref<HTMLDivElement>;
  /* حركة «أول مرة»: الشعار الثابت مخفي حتى تصل الحركة. */
  hidden?: boolean;
}) {
  return (
    <div
      ref={ref}
      className="sim-start-logo"
      style={hidden ? { visibility: 'hidden' } : undefined}
    >
      {/* المحاكاة: اسم العلامة نص مباشر (ar بلا مفتاح
          للعلامة في هذا الإصدار). */}
      <img src={microLogo} alt="مايكرو" />
    </div>
  );
}

/** زر الرجوع: دائرة 48 فوق الرسم (أعلى 52، جانب 16)، لا يحجز
 *  صفًا — absolute فوق الرسم كما في النموذج. */
function BackButton({ onBack }: { onBack: () => void }) {
  return (
    <div className="sim-start-back">
      <IconButton label={ar['button.back'].text} onPress={onBack}>
        {/* النموذج (2-start J04/J05): سهم كامل «→» من Phosphor
            (arrow-right خام — في RTL يشير يمينًا)، لا caret. */}
        <ArrowBackIcon />
      </IconButton>
    </div>
  );
}

/** عنوان الترحيب: سطر واحد 27/38 وزن 600 (MICRO-R7 4/02 §1:
 *  type.welcome-title الجديد — لا <br>). */
function WelcomeTitle({ text }: { text: string }) {
  return <h1 className="sim-start-title-welcome">{text}</h1>;
}

/** الروابط النصية أسفل الزر الأساسي: 48 لمسًا لكل رابط. */
function TextLinks({
  items,
}: {
  items: ReadonlyArray<{ label: string; onPress: () => void; disabled?: boolean }>;
}) {
  return (
    <div className="sim-start-links">
      {/* النموذج: رابط <a> مباشر flex:1 h48 — النص في العنصر
       * نفسه (لا span داخلي) كي يطابق القياس. */}
      {items.map((it) => (
        <a
          key={it.label}
          href="#"
          className="sim-start-linkrow"
          aria-disabled={it.disabled || undefined}
          onClick={(e) => {
            e.preventDefault();
            if (!it.disabled) it.onPress();
          }}
        >
          {it.label}
        </a>
      ))}
    </div>
  );
}

/** الشريط السفلي المثبت: الزر الأساسي 52 ثم الروابط. الأيقونة
 *  عبر leading في Button (فجوة 8 من رمز المكتبة بين الأيقونة
 *  والنص — نموذج J04/J09/J16)، لا span مخصوص. */
function FixedBottom({
  primary,
  links,
}: {
  primary?: {
    label: string;
    onPress: () => void;
    disabled?: boolean;
    busy?: boolean;
    /* أيقونة الزر الأساسي من المكتبة (J04/J09/J16 في النموذج). */
    leading?: React.ReactNode;
  };
  links?: ReadonlyArray<{ label: string; onPress: () => void; disabled?: boolean }>;
}) {
  return (
    <div className="sim-start-fixed">
      {primary ? (
        <Button
          variant="primary"
          disabled={primary.disabled}
          aria-busy={primary.busy || undefined}
          onPress={primary.onPress}
          leading={primary.leading}
        >
          {primary.label}
        </Button>
      ) : null}
      {links && links.length > 0 ? <TextLinks items={links} /> : null}
    </div>
  );
}

/** الشاشة كاملة: المحتوى + الشريط المثبت + شريط «تجاوز». */
function StartShell({
  onExit,
  scroll = false,
  back,
  fixed,
  art,
  inFlowBack = false,
  terms = false,
  bare = false,
  screen,
  children,
}: {
  onExit: () => void;
  scroll?: boolean;
  /** J13/J14/J15: سطر الشروط تحت الروابط — يقصر الرسم 12px. */
  terms?: boolean;
  /** J07 وحدها: بلا حشوة على الجسم — الرسم الرمادي والشريط
   *  السفلي بعرض الشاشة كله ومن أعلاها (النموذج). */
  bare?: boolean;
  /** معرّف الشاشة (J0x) — يستهدفه CSS لقيم النموذج الخاصة
   *  (فجوات StepList في J04/J16/J09). */
  screen?: string;
  back?: React.ReactNode;
  fixed?: React.ReactNode;
  /** الرسم من الحافة إلى الحافة من أعلى الشاشة — خارج هامش
   *  المحتوى 24 (البنية المشتركة لكل نماذج 2-start). */
  art?: React.ReactNode;
  /** J05 وحدها: زر الرجوع في التدفق فوق المحتوى (النموذج). */
  inFlowBack?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className={[
        'sim-start',
        inFlowBack ? 'sim-start--inflow-back' : '',
        terms ? 'sim-start--with-terms' : '',
        fixed ? 'sim-start--has-fixed' : '',
        bare ? 'sim-start--bare' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      data-sim-role-screen="start"
      data-start-screen={screen}
    >
      {back}
      {art}
      {scroll ? (
        <div className="sim-start-scroll">
          <div className="sim-start-body">{children}</div>
        </div>
      ) : (
        <div className="sim-start-body">{children}</div>
      )}
      {fixed}
      {/* MICRO-R7 APPROVAL البند 2 (27/12): «تجاوز» في المحاكاة وحدها
          للتجربة، صغيراً في زاوية الشاشة الأولى وحدها — ولا يُنقل إلى
          التطبيق (يتقدم على 4/02 §2 الذي حذفه). زر عائم أعلى الشاشة
          لا يأخذ أي مساحة: لمس 44 وبعده عن اليمين 16 ويحترم safe-area. */}
      {screen === 'welcome' ? (
        <button type="button" className="sim-start-skip" onClick={onExit}>
          تجاوز
        </button>
      ) : null}
    </div>
  );
}

export function StartFlow({
  startScreen = 'welcome',
  /** الجولة 4 البند 3: «ادخل» من شريط الزائر — الشاشة الأولى بلا
   *  حركة الشعار (لا طبقة MicroLogoFirst ولا صوت البدء). */
  skipFlight = false,
  onExit = () => undefined,
  onEnter = () => undefined,
}: {
  startScreen?: StartScreenId;
  skipFlight?: boolean;
  /** زر «تجاوز» يعود إلى شاشة الأدوار فورًا. */
  onExit?: () => void;
  /** نهايات الرحلة تدخل المحاكاة الموجودة (قرار المالك،
   *  conf98 جولة التطابق): البطاقات الأربع في J07 تفتح حساب
   *  المالك في مكانها («سجّل أول طلب» الطلبات، «ابحث عن مورّد»
   *  السوق، «احجز توصيلاً» التوصيل، «اسأل مايكرو» اسأل)،
   *  وonEnter('supplier') حساب المورد، وonEnter('visitor')
   *  الزائر. لا زر بلا نتيجة. */
  onEnter?: (
    role: 'owner' | 'supplier' | 'visitor',
    at?: 'orders' | 'market' | 'delivery' | 'ask',
  ) => void;
}) {
  const [screen, setScreen] = useState<StartScreenId>(startScreen);

  /* الدخول شكلي (عيب المالك 1): J02 «ننتظر Google…» لا تبقى — بعد
     انتظار قصير تنتقل وحدها إلى الشاشة التالية في الرحلة (اختيار
     الدور). لا ربط حقيقي ولا شبكة. و«ألغِ» يزيل الشاشة فتنظَّف
     المؤقت قبل انقضائه ولا انتقال بعد الإلغاء. */
  useEffect(() => {
    if (screen !== 'waiting') return undefined;
    const t = window.setTimeout(() => setScreen('roles'), 2200);
    return () => window.clearTimeout(t);
  }, [screen]);
  /* ت6 (سطر الربط وحده): رجوع النظام في الرحلة — الخطاف في
     motion/startFlowBack.ts (صاحب مدخلات التاريخ مكان السلسلة المحلية). */
  useStartFlowBack(screen, setScreen);

  /* قرار المالك 27/12 — حركة الشعار «أول مرة» (القرار 93):
     open-first من المكتبة كما هي بلا حركة جديدة، وهدفها رمز
     الشعار في J01، والشعار الثابت مخفي حتى تصل الحركة. تعمل عند
     فتح الرحلة من أولها فقط (لا عند الرجوع إلى J01)، و«تقليل
     الحركة» يعني شعارًا ساكنًا من أول إطار. splash على iPhone
     وحده كما في القرار 93. */
  const [logoFlight, setLogoFlight] = useState(
    !skipFlight &&
      startScreen === 'welcome' &&
      !(typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches),
  );
  const j01LogoRef = useRef<HTMLDivElement>(null);
  /* النموذج J05: «أدير مشروعي» مختارة عند الفتح — حد وخلفية
   * ومربع بعلامة، و«تابع» مفعّل. */
  const [picked, setPicked] = useState<readonly string[]>(['owner']);
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [creating, setCreating] = useState(false);
  const [failed, setFailed] = useState(false);

  /** اسم المشروع: ما كتبه المستخدم في J06 (يظهر على بطاقة
   *  الصندوق في رسم J06 وشريط J07)، وقيمته الأولى
   *  Zman Greens (قرار المنسق conf98: بدل «ورشة الياسمين»). */
  const projectName = name.trim().length > 0 ? name : 'Zman Greens';

  /* MICRO-R7 4/03: «جرّب حساب هاتفك» يضيء إطار الخانة (S02) حتى
   * أول لمسة — واللمسة نفسها تمضي في عملها (الالتقاط يمسح الإطار
   * فحسب). */
  const [gHere, setGHere] = useState(false);
  useEffect(() => {
    if (!gHere) return undefined;
    const clear = () => setGHere(false);
    document.addEventListener('pointerdown', clear, { capture: true });
    document.addEventListener('keydown', clear, { capture: true });
    return () => {
      document.removeEventListener('pointerdown', clear, { capture: true });
      document.removeEventListener('keydown', clear, { capture: true });
    };
  }, [gHere]);

  return (
    <>
      {/* ── J01: الترحيب — من أول فتح، وJ03: لوح «ليس عندي حساب
          Google؟» فوقها (MICRO-R7 4/03: لوح قصير بدل الشاشة
          الكاملة — الشاشة الأولى خلفه كما هي) ─────────────── */}
      {(screen === 'welcome' || screen === 'noAccount') && (
        <StartShell onExit={onExit} screen={screen} art={(
            /* 4/02 §6: في أول فتح تسبقه حركة 01 — الرسم متوقف حتى
               تنتهي (paused يجمّد كل جزء في مكانه). */
            <StartArt scene="welcome" paused={logoFlight} label="مساعد ذكي، وموعد طلبك، وحركاتك المالية" />
          )}>
          <LogoLockup ref={j01LogoRef} hidden={logoFlight} />
          <WelcomeTitle text={START_TEXTS.welcome.title} />
          <p className="sim-start-sub">{START_TEXTS.welcome.line}</p>
          <GoogleSlotSim here={gHere} onPress={() => setScreen('waiting')} />
          <TextLinks
            items={[
              { label: START_TEXTS.welcome.browse, onPress: () => setScreen('browser') },
              { label: START_TEXTS.welcome.noAccount, onPress: () => setScreen('noAccount') },
            ]}
          />
          <p className="sim-start-terms">{START_TEXTS.welcome.terms}</p>
          {logoFlight ? (
            <MicroLogoFirst
              to={j01LogoRef}
              splash={
                typeof navigator !== 'undefined' &&
                (/iPhone|iPad|iPod/i.test(navigator.userAgent) ||
                  (navigator.platform === 'MacIntel' &&
                    navigator.maxTouchPoints > 1))
              }
              onEnd={() => setLogoFlight(false)}
            />
          ) : null}
        </StartShell>
      )}

      {/* ── J03: لوح «ليس عندي حساب Google؟» فوق الشاشة الأولى
          (MICRO-R7 4/03 §2: Sheet variant="choice" وثلاثة صفوف
          بدائرة neutral — كلمات TEXTS الجديدة) ───────────── */}
      {screen === 'noAccount' ? (
        <div className="sim-no-google">
          <Sheet
            variant="choice"
            label={START_TEXTS.noAccount.title}
            onDismiss={() => setScreen('welcome')}
          >
            {/* النموذج S01: صفوف mds-object-row--circle بدائرة
                neutral والأيقونة 20 — العنوان SlideName والشرح
                كاملاً بلا قصّ (قاعدة component.css في StartFlow.css). */}
            <button
              type="button"
              className="mds-object-row mds-object-row--circle"
              data-ds-row=""
              onClick={() => { setScreen('welcome'); setGHere(true); }}
            >
              <span className="mds-row-circle mds-row-circle--neutral" aria-hidden="true">
                <InstallIcon size={20} />
              </span>
              <span className="mds-object-row-text">
                <span className="mds-object-row-title mds-type-body-strong">
                  <SlideName>{START_TEXTS.noAccount.rows[0].title}</SlideName>
                </span>
                <span className="mds-object-row-caption mds-type-caption">
                  {START_TEXTS.noAccount.rows[0].line}
                </span>
              </span>
            </button>
            <button
              type="button"
              className="mds-object-row mds-object-row--circle"
              data-ds-row=""
              onClick={() => setScreen('createAccount')}
            >
              <span className="mds-row-circle mds-row-circle--neutral" aria-hidden="true">
                <UserPlusIcon size={20} />
              </span>
              <span className="mds-object-row-text">
                <span className="mds-object-row-title mds-type-body-strong">
                  <SlideName>{START_TEXTS.noAccount.rows[1].title}</SlideName>
                </span>
                <span className="mds-object-row-caption mds-type-caption">
                  {START_TEXTS.noAccount.rows[1].line}
                </span>
              </span>
            </button>
            <button
              type="button"
              className="mds-object-row mds-object-row--circle"
              data-ds-row=""
              onClick={() => {
                /* «نسيت كلمة السر»: صفحة Google لاسترجاع الحساب في
                   نافذة جديدة — الرابط يفتحه التطبيق لا المكتبة
                   (4/03 §3)، والمحاكاة بنمط «تواصل معنا». */
                if (typeof window !== 'undefined') {
                  window.open(GOOGLE_RECOVERY_URL, '_blank', 'noopener');
                }
              }}
            >
              <span className="mds-row-circle mds-row-circle--neutral" aria-hidden="true">
                <KeyIcon size={20} />
              </span>
              <span className="mds-object-row-text">
                <span className="mds-object-row-title mds-type-body-strong">
                  <SlideName>{START_TEXTS.noAccount.rows[2].title}</SlideName>
                </span>
                <span className="mds-object-row-caption mds-type-caption">
                  {START_TEXTS.noAccount.rows[2].line}
                </span>
              </span>
            </button>
          </Sheet>
        </div>
      ) : null}

      {/* ── J02: ننتظر Google… ──────────────────────── */}
      {screen === 'waiting' && (
        <StartShell onExit={onExit} screen="waiting" art={(
            <StartArt scene="welcome" label="مساعد ذكي، وموعد طلبك، وحركاتك المالية" />
          )}>
          <LogoLockup />
          <WelcomeTitle text={START_TEXTS.welcome.title} />
          <p className="sim-start-sub">{START_TEXTS.welcome.line}</p>
          {/* النموذج J02: مؤشر الانتظار مكان زر Google — حاوية
              52 بحشو status-neutral-bg ونص 600 ومؤشر 20. */}
          <div className="sim-start-waiting-pill" role="status">
            <span className="sim-start-gspinner" aria-hidden="true" />
            <span>{START_TEXTS.waiting.title}</span>
          </div>
          <TextLinks
            items={[{ label: START_TEXTS.waiting.cancel, onPress: () => setScreen('cancelled') }]}
          />
          <p className="sim-start-terms">{START_TEXTS.welcome.terms}</p>
        </StartShell>
      )}

      {/* ── J14: أُلغي الدخول / J15: بلا إنترنت ─────── */}
      {(screen === 'cancelled' || screen === 'offline') && (
        <StartShell
          onExit={onExit}
          terms
          screen={screen === 'cancelled' ? 'cancelled' : 'offline'}
          art={(
            <StartArt
              scene="welcome"
              space="banner"
              label="مساعد ذكي، وموعد طلبك، وحركاتك المالية"
            />
          )}
        >
          <LogoLockup />
          <WelcomeTitle text={START_TEXTS.welcome.title} />
          {screen === 'cancelled' ? (
            <InlineBanner tone="neutral" label={START_TEXTS.cancelled.banner} />
          ) : (
            <InlineBanner tone="offline" label={START_TEXTS.offline.banner} />
          )}
          {/* J15: الزر معطل والرابطان معطلان؛ J14: محاولة جديدة. */}
          {screen === 'cancelled' ? (
            <GoogleSlotSim onPress={() => setScreen('waiting')} />
          ) : (
            <GoogleSlotSim state="disabled" />
          )}
          <TextLinks
            items={[
              {
                label: START_TEXTS.welcome.browse,
                onPress: () => setScreen('browser'),
                disabled: screen === 'offline',
              },
              {
                label: START_TEXTS.welcome.noAccount,
                onPress: () => setScreen('noAccount'),
                disabled: screen === 'offline',
              },
            ]}
          />
          <p className="sim-start-terms">{START_TEXTS.welcome.terms}</p>
        </StartShell>
      )}

      {/* ── J10: أهلاً بعودتك (العائد بعد خروج) ──────── */}
      {screen === 'return' && (
        <StartShell
          onExit={onExit}
          terms
          screen="return"
          art={<StartArt scene="welcome" label="مساعد ذكي، وموعد طلبك، وحركاتك المالية" />}
        >
          <LogoLockup />
          <h1 className="sim-start-title-welcome">{START_TEXTS.return.title}</h1>
          <p className="sim-start-sub">{START_TEXTS.return.line}</p>
          <GoogleSlotSim onPress={() => setScreen('waiting')} />
          <TextLinks
            items={[
              { label: START_TEXTS.welcome.browse, onPress: () => setScreen('browser') },
              { label: START_TEXTS.welcome.noAccount, onPress: () => setScreen('noAccount') },
            ]}
          />
          <p className="sim-start-terms">{START_TEXTS.welcome.terms}</p>
        </StartShell>
      )}

      {/* ── J16: المتصفح الداخلي (فيسبوك) ─────────────── */}
      {screen === 'browser' && (
        <StartShell
          onExit={onExit}
          screen="browser"
          back={<BackButton onBack={() => setScreen('welcome')} />}
          art={<StartArt scene="browser" label="الانتقال من تطبيق آخر إلى المتصفح" />}
          fixed={
            <FixedBottom
            primary={{
              label: copied ? START_TEXTS.browser.copied : START_TEXTS.browser.copy,
              leading: copied ? <ToneDoneIcon /> : <CopyIcon />,
              onPress: () => {
                setCopied(true);
                window.setTimeout(() => setCopied(false), 2000);
              },
            }}
            links={[
              {
                label: START_TEXTS.browser.keepBrowsing,
                onPress: () => onEnter('visitor'),
              },
            ]}
          />
          }
        >
          <h1 className="sim-start-title">{START_TEXTS.browser.title}</h1>
          <p className="sim-start-sub">{START_TEXTS.browser.line}</p>
          <StepList label="خطوات فتح مايكرو" items={START_TEXTS.browser.steps} />
        </StartShell>
      )}

      {/* ── J05: الأدوار — «اختر كل ما يناسبك» ────────── */}
      {screen === 'roles' && (
        /* النموذج J05: زر الرجوع في التدفق فوق المحتوى (لا
         * absolute) — شاشة الأدوار وحدها هكذا. */
        <StartShell
          onExit={onExit}
          screen="roles"
          inFlowBack
          scroll
          back={
            <div className="sim-start-backflow">
              <IconButton label={ar['button.back'].text} onPress={() => setScreen('welcome')}>
                {/* النموذج J05: سهم الرجوع نفسه «→». */}
                <ArrowBackIcon />
              </IconButton>
            </div>
          }
          fixed={
            <FixedBottom
            primary={{
              label: START_TEXTS.roles.continue,
              disabled: picked.length === 0,
              onPress: () =>
                setScreen(
                  picked.includes('owner')
                    ? 'projectName'
                    : picked.includes('driver')
                      ? 'driverStart'
                      : picked.includes('supplier')
                        ? 'supplierStart'
                        : 'browser',
                ),
            }}
          />
          }
        >
          <h1 className="sim-start-title">{START_TEXTS.roles.title}</h1>
          <p className="sim-start-sub">{START_TEXTS.roles.line}</p>
          <div className="sim-start-choices" role="group" aria-label={START_TEXTS.roles.title}>
            {START_TEXTS.roles.choices.map((c) => {
              const on = picked.includes(c.id);
              return (
                <button
                  key={c.id}
                  type="button"
                  className="sim-start-card sim-start-role"
                  data-selected={on}
                  aria-pressed={on}
                  onClick={() => {
                    /* «أتصفّح وأسأل» وحده يلغي ما قبله (منطق J05
                     * القائم — لا تغيير). */
                    if (c.id === 'visitor') setPicked(on ? [] : [c.id]);
                    else setPicked(on ? picked.filter((p) => p !== c.id) : [...picked, c.id]);
                  }}
                >
                  {/* رسم كل بطاقة من ملفات النموذج (60×60) —
                   * لا حروف مكان الرسوم. */}
                  {/* رسم svg inline كما في النموذج — svg
                   * قابل للقياس لا صورة. */}
                  <span
                    className="sim-start-role-art"
                    aria-hidden="true"
                    dangerouslySetInnerHTML={{ __html: ROLE_ART[c.id] }}
                  />
                  <span className="sim-start-card-text">
                    <span className="sim-start-card-title">{c.label}</span>
                    <span className="sim-start-card-line">{c.line}</span>
                  </span>
                  {/* مربع الاختيار: داكن بعلامة SelectedIcon حين
                   * تُختار، وفارغ بحد وحدها حين لا (النموذج). */}
                  <span
                    className={on ? 'sim-start-check sim-start-check--on' : 'sim-start-check'}
                    aria-hidden="true"
                  >
                    {on ? <SelectedIcon /> : null}
                  </span>
                </button>
              );
            })}
          </div>
        </StartShell>
      )}

      {/* ── J06: ما اسم مشروعك؟ — الاسم على الصندوق ──── */}
      {screen === 'projectName' && (
        <StartShell
          onExit={onExit}
          screen="projectName"
          back={<BackButton onBack={() => setScreen('roles')} />}
          art={
            <StartArt
              scene="project"
              label={`صندوق فيه منتجات متنوعة، وعليه اسم مشروعك: ${projectName}`}
              projectName={projectName}
            />
          }
          fixed={
            <FixedBottom
            primary={{
              label: creating ? START_TEXTS.projectName.creating : START_TEXTS.projectName.create,
              disabled: name.trim().length === 0 || creating,
              busy: creating,
              onPress: () => {
                setCreating(true);
                setFailed(false);
                /* محاكاة: لا شبكة — نجاح فوري ثم أول شاشة
                 * (J07) لصاحب المشروع. */
                window.setTimeout(() => {
                  setCreating(false);
                  setScreen('firstOpen');
                }, 600);
              },
            }}
          />
          }
        >
          <h1 className="sim-start-title">{START_TEXTS.projectName.title}</h1>
          <div className="sim-start-input">
            {/* الحقل بلا عنوان مكرر فوقه (النموذج J06): العنوان
             * في h1 وحده، والحقل placeholder وحده. */}
            <TextField
              label=" "
              placeholder="اسم مشروعك"
              value={name}
              maxLength={40}
              onChange={setName}
              /* النموذج J06: الحقل مفتوح وعليه التركيز. */
              autoFocus
            />
          </div>
          <p className="sim-start-hint">{START_TEXTS.projectName.hint}</p>
          {failed ? <InlineBanner tone="problem" label={START_TEXTS.projectName.failed} /> : null}
        </StartShell>
      )}

      {/* ── J04: أنشئ حساب Google — خطوات بخط ثانٍ ──── */}
      {screen === 'createAccount' && (
        <StartShell
          onExit={onExit}
          screen="createAccount"
          scroll
          /* MICRO-R7 4/03 §3: ورجوعها إلى الشاشة الأولى. */
          back={<BackButton onBack={() => setScreen('welcome')} />}
          art={<StartArt scene="account" label="هاتف عليه حساب، وبجانبه مفتاح" />}
          fixed={
            <FixedBottom
            primary={{
              /* النموذج J04: أيقونة سهم صاعد يمين على الزر. */
              label: START_TEXTS.createAccount.open,
              /* النموذج J04: مربع يخرج منه سهم (ArrowSquareOut). */
              leading: <ArrowSquareOutIcon />,
              onPress: () => undefined,
            }}
            links={[
              { label: START_TEXTS.createAccount.send, onPress: () => undefined },
            ]}
          />
          }
        >
          <h1 className="sim-start-title">{START_TEXTS.createAccount.title}</h1>
          <p className="sim-start-sub">{START_TEXTS.createAccount.line}</p>
          {/* النموذج J04: سطر ثانٍ تحت كل خطوة (line في StepList). */}
          <StepList
            label={START_TEXTS.createAccount.title}
            items={START_TEXTS.createAccount.steps}
          />
        </StartShell>
      )}

      {/* ── J07: أول شاشة صاحب مشروع — نهاية الرحلة ── */}
      {screen === 'firstOpen' && (
        /* النموذج J07: بلا حشوة على الجسم — الرمادي من أعلى
         * الشاشة وبعرضها كله، والشريط السفلي بعرضها. */
        <StartShell
          onExit={onExit}
          screen="firstOpen"
          bare
          scroll
        >
          <div className="sim-start-j07">
            {/* الشريط العلوي: 44 فوق (safe-area) ثم صف 56:
                قائمة (44) + «مشروعي الآن» (600) + اسأل (44) +
                إشعارات (44). */}
            <div className="sim-start-j07-bar">
              {/* الشريط بمكوّناته كما في النموذج: قائمة (MenuIcon)
               * والاسم وشعار مايكرو في المنتصف واسأل (Sparkle)
               * وإشعارات (NotificationsIcon). */}
              <span className="sim-start-j07-icon" aria-hidden="true">
                <MenuIcon />
              </span>
              <span className="sim-start-j07-bar-title">مشروعي الآن</span>
              <span className="sim-start-j07-icon" role="img" aria-label="اسأل مايكرو">
                <AskSymbolIcon />
              </span>
              <span className="sim-start-j07-icon" aria-hidden="true">
                <NotificationsIcon />
              </span>
            </div>
            <div className="sim-start-body">
              <h1 className="sim-start-title">{projectName}</h1>
              <p className="sim-start-sub">{START_TEXTS.firstOpen.line}</p>
              {/* أربع بطاقات 172 في صفين برسوماتها، بلا مربعات
                  اختيار — كل واحدة تفتح مكانها في المحاكاة. */}
              <div className="sim-start-j07-tiles">
                {START_TEXTS.firstOpen.tiles.map((t) => (
                  <button
                    key={t.label}
                    type="button"
                    className="sim-start-j07-tile"
                    onClick={() => onEnter('owner', t.at)}
                  >
                    {/* رسوم البطاقة من ملفات النموذج (60px) —
                     * لا emoji. */}
                    <span
                      className="sim-start-j07-tile-art"
                      aria-hidden="true"
                      dangerouslySetInnerHTML={{ __html: TILE_ART[t.at] }}
                    />
                    {/* عنوان البطاقة في سطر واحد ثم سطرها. */}
                    <span>
                      <span className="sim-start-j07-tile-title">{t.label}</span>
                      <span className="sim-start-card-line">{t.line}</span>
                    </span>
                  </button>
                ))}
              </div>
              {/* بطاقة «كم معك الآن؟» مع زر «اكتبه». */}
              <div className="sim-start-j07-amount">
                <span>
                  <span className="sim-start-j07-amount-title">
                    {START_TEXTS.firstOpen.amountTitle}
                  </span>
                  <span className="sim-start-j07-amount-line">
                    {START_TEXTS.firstOpen.amountLine}
                  </span>
                </span>
                <Button variant="text" onPress={() => onEnter('owner', 'orders')}>
                  {START_TEXTS.firstOpen.amountAction}
                </Button>
              </div>
            </div>
            {/* التبويب المختار «مشروعي الآن» (الأول في الترتيب
                البديل للمالية). */}
            <TabBar value={2} onChange={() => undefined}>
              <TabBarTab label="المالية" icon={NavFinanceIcon} onPress={() => onEnter('owner', 'orders')} />
              <TabBarTab label="الطلبات" icon={NavOrdersIcon} onPress={() => onEnter('owner', 'orders')} />
              <TabBarTab label="مشروعي الآن" icon={NavTodayIcon} selected onPress={() => undefined} />
              <TabBarTab label="التوصيل" icon={NavDeliveryIcon} onPress={() => onEnter('owner', 'delivery')} />
              <TabBarTab label="السوق" icon={NavMarketIcon} onPress={() => onEnter('owner', 'market')} />
            </TabBar>
          </div>
        </StartShell>
      )}

      {/* ── J08: السائق قبل أن يبدأ — قائمة بأيقونات ── */}
      {screen === 'driverStart' && (
        <StartShell
          onExit={onExit}
          screen="driverStart"
          scroll
          back={<BackButton onBack={() => setScreen('roles')} />}
          art={<StartArt scene="driver" label="سيارة توصيل وبطاقة سائق" />}
          fixed={
            <FixedBottom
            primary={{ label: START_TEXTS.driverStart.apply, onPress: () => setScreen('driverWait') }}
            links={[
              { label: START_TEXTS.driverStart.later, onPress: () => setScreen('roles') },
            ]}
          />
          }
        >
          <h1 className="sim-start-title">{START_TEXTS.driverStart.title}</h1>
          <p className="sim-start-sub">{START_TEXTS.driverStart.line}</p>
          {/* النموذج J08: قائمة صفوف بأيقونات 24، بلا بطاقة. */}
          <div className="sim-start-section">{START_TEXTS.driverStart.gearTitle}</div>
          <ul className="sim-start-gear">
            {START_TEXTS.driverStart.gear.map((g, gi) => (
              <li key={g} className="sim-start-gear-row">
                {/* أيقونة كل بند من المكتبة كما في النموذج:
                 * صورة شخصية، هوية، نقطة، تقويم. */}
                <span className="sim-start-gear-icon" aria-hidden="true">
                  {gi === 0 ? (
                    <ProfileIcon />
                  ) : gi === 1 ? (
                    <IdCardIcon />
                  ) : gi === 2 ? (
                    <DriverIcon />
                  ) : (
                    <CarIcon />
                  )}
                </span>
                <span>{g}</span>
              </li>
            ))}
          </ul>
          {/* النموذج J08: سطر الوقت 14/20 تحت البنود بمسافة 14. */}
          <p className="sim-start-time">{START_TEXTS.driverStart.time}</p>
        </StartShell>
      )}

      {/* ── J09: السائق ينتظر القبول — علامات الخطوات ── */}
      {screen === 'driverWait' && (
        <StartShell
          onExit={onExit}
          screen="driverWait"
          art={<StartArt scene="review" label="لوح مراجعة وساعة" />}
          fixed={
            <FixedBottom
              primary={{
                label: START_TEXTS.driverWait.notify,
                /* النموذج J09: أيقونة الجرس على الزر (22 وفجوة 8). */
                leading: <NotificationsIcon />,
                onPress: () => undefined,
              }}
              links={[
                { label: START_TEXTS.driverWait.browse, onPress: () => onEnter('visitor', 'market') },
              ]}
            />
          }
        >
          <h1 className="sim-start-title">{START_TEXTS.driverWait.title}</h1>
          <p className="sim-start-sub">{START_TEXTS.driverWait.line}</p>
          {/* النموذج J09: علامات لا أرقام — ✓ خضراء ثم
           * نقطة تراكوتا ثم دائرة فارغة. */}
          <StepList
            marks
            label={START_TEXTS.driverWait.title}
            items={START_TEXTS.driverWait.steps}
          />
        </StartShell>
      )}

      {/* ── J11: انتهت الجلسة — ورقة فوق شاشة معتمة ──── */}
      {screen === 'expired' && (
        <StartShell onExit={onExit} screen="expired">
          {/* الشاشة الخلفية: canvas معتمة 40% تحتها صفوف الطلب
              (طلب جديد). */}
          <div className="sim-start-j11-backdrop" aria-hidden="true">
            <div className="sim-start-j11-backtitle">طلب جديد</div>
            <div className="sim-start-j11-backrow">علبة معمول، 24 حبة</div>
            <div className="sim-start-j11-backrow">رنا العبادي</div>
            <div className="sim-start-j11-backrow">التسليم الخميس، 5:00 م</div>
          </div>
          <div className="sim-start-j11-dim" aria-hidden="true" />
          {/* الورقة: handle 4 ثم العنوان وبطاقة الحساب وزر Google
              ورابط «هذا ليس حسابي». */}
          <div className="sim-start-j11-sheet" role="dialog" aria-modal="true">
            <span className="sim-start-j11-handle" aria-hidden="true" />
            <h1 className="sim-start-title">{START_TEXTS.expired.title}</h1>
            <p className="sim-start-sub">{START_TEXTS.expired.line}</p>
            <div className="sim-start-account-card">
              <span className="sim-start-account-avatar" aria-hidden="true">س</span>
              <span>
                <span className="sim-start-account-name">سلمى الحوراني</span>
                <span className="sim-start-account-email" dir="ltr">sa•••@gmail.com</span>
              </span>
            </div>
            <GoogleSlotSim onPress={() => setScreen('return')} />
            <TextLinks
              items={[{ label: START_TEXTS.expired.notMine, onPress: () => setScreen('noAccount') }]}
            />
          </div>
        </StartShell>
      )}

      {/* ── J12: هاتف مشترك — لوحة جانبية بمجموعات ── */}
      {screen === 'sharedPhone' && (
        /* النموذج J12: SidePanel يمين الشاشة (RTL) فوق خلفية
         * معتمة rgba(16,23,25,.4) — اللوحة بكامل الارتفاع. اللوحة
         * من المكتبة وحدها (لا قشرة .sim-apanel: لا نسختان) على
         * وضع العرض presentation — نموذج ساكن في رحلة الدخول بلا
         * ستارة تُغلق ولا سحب ولا Escape ولا حبس تركيز ولا معطّل
         * للخلفية، والمحتوى نصه وأيقوناته كما هي. */
        <StartShell onExit={onExit} screen="sharedPhone">
          <div className="sim-start-j12-shell">
          <SidePanel open presentation labelledBy="sim-j12-title">
          <div className="sim-start-j12" id="sim-j12-title">
            {/* بطاقة الحساب أولًا */}
            <div className="sim-start-account-card">
              <span className="sim-start-account-avatar" aria-hidden="true">س</span>
              <span>
                <span className="sim-start-account-name">سلمى الحوراني</span>
                <span className="sim-start-account-email" dir="ltr">sa•••@gmail.com</span>
              </span>
            </div>
            {/* المجموعة الأولى (مشروع/إخفاء/إعدادات/مساعدة) —
             * أيقونات المكتبة كما في النموذج. */}
            <div className="sim-start-j12-group">
              <button type="button" className="sim-start-j12-row">
                <span className="sim-start-j12-icon" aria-hidden="true">
                  <NavTodayIcon />
                </span>
                <span>Zman Greens</span>
              </button>
              <button type="button" className="sim-start-j12-row">
                <span className="sim-start-j12-icon" aria-hidden="true">
                  <AmountsHiddenIcon />
                </span>
                <span>أخفِ المبالغ</span>
              </button>
              <button type="button" className="sim-start-j12-row">
                <span className="sim-start-j12-icon" aria-hidden="true">
                  <SettingsAppIcon />
                </span>
                <span>إعدادات الحساب</span>
              </button>
              <button type="button" className="sim-start-j12-row">
                <span className="sim-start-j12-icon" aria-hidden="true">
                  <HelpIcon />
                </span>
                <span>المساعدة</span>
              </button>
            </div>
            <div className="sim-start-j12-spacer" />
            {/* المجموعة الأخيرة أسفل اللوحة: التبديل والخروج
             * بلون الخطر. */}
            <div className="sim-start-j12-group">
              <button type="button" className="sim-start-j12-row" onClick={() => setScreen('noAccount')}>
                <span className="sim-start-j12-icon" aria-hidden="true">
                  <UserSwitchIcon />
                </span>
                <span>بدّل الحساب</span>
              </button>
              <button type="button" className="sim-start-j12-row" onClick={() => setScreen('signedOut')}>
                <span className="sim-start-j12-icon sim-start-j12-danger" aria-hidden="true">
                  <SignOutIcon />
                </span>
                <span className="sim-start-j12-danger">سجّل الخروج</span>
              </button>
            </div>
            <p className="sim-start-terms">هاتف مشترك؟ سجّل الخروج حين تنتهي.</p>
          </div>
          </SidePanel>
          </div>
        </StartShell>
      )}

      {/* ── J13: بعد الخروج — الشريط الأخضر done ───── */}
      {screen === 'signedOut' && (
        <StartShell
          onExit={onExit}
          screen="signedOut"
          terms
          art={(
            <StartArt
              scene="welcome"
              space="banner"
              label="مساعد ذكي، وموعد طلب، وصندوق فيه منتجات مشاريع متنوعة، وطرد في طريقه إلى الزبون، ومواد خام على رفوف، وتطريز، ونقود"
            />
          )}
        >
          <LogoLockup />
          <WelcomeTitle text={START_TEXTS.signedOut.title} />
          {/* النموذج J13: الشريط أخضر نغمة done. */}
          <InlineBanner tone="done" label={START_TEXTS.signedOut.banner} />
          <GoogleSlotSim onPress={() => setScreen('waiting')} />
          <TextLinks
            items={[
              { label: START_TEXTS.signedOut.browse, onPress: () => setScreen('browser') },
              { label: START_TEXTS.signedOut.noAccount, onPress: () => setScreen('noAccount') },
            ]}
          />
          <p className="sim-start-terms">{START_TEXTS.signedOut.terms}</p>
        </StartShell>
      )}

      {/* ── المورد: حسابه في المحاكاة (نهاية الرحلة) ── */}
      {screen === 'supplierStart' && (
        <StartShell
          onExit={onExit}
          screen="supplierStart"
          art={(
            <StartArt scene="welcome" label="مساعد ذكي، وموعد طلبك، وحركاتك المالية" />
          )}
          fixed={
            <FixedBottom
              primary={{ label: START_TEXTS.supplierStart.enter, onPress: () => onEnter('supplier', 'market') }}
              links={[
                { label: START_TEXTS.roles.continue, onPress: () => setScreen('roles') },
              ]}
            />
          }
        >
          <h1 className="sim-start-title">{START_TEXTS.supplierStart.title}</h1>
          <p className="sim-start-sub">{START_TEXTS.supplierStart.line}</p>
        </StartShell>
      )}
    </>
  );
}
