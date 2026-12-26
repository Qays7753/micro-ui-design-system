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
 * شريط المحاكاة (data-sim-bar): زر «تجاوز» أسفل يسار من أول
 * شاشة إلى آخرها — يخرج فورًا إلى شاشة الأدوار (onExit)،
 * وفتح الرحلة من جديد يبدأ من أولها (state جديد).
 * نهايات الرحلة تدخل المحاكاة الموجودة (onEnter):
 * بطاقات J07 إلى حساب المالك، والمورد إلى حسابه، والزائر
 * («أتصفح وأسأل»/«تصفّح بلا حساب»/«تصفّح السوق») إلى الزائر.
 */
import { useState } from 'react';
import {
  Button,
  IconButton,
  InlineBanner,
  StartArt,
  StepList,
  TextField,
  ar,
} from '@micro/ds';
import './StartFlow.css';
import { START_TEXTS, type StartScreenId } from './startTexts';
import { GoogleSlotSim } from './GoogleSlotSim';
import microLogo from './art/micro-logo.svg';

/* ── عناصر مشتركة (قيم النموذج) ──────────────────────── */

/** شعار مايكرو مع الاسم (J01/J02/J10/J13/J14/J15): نافذة
 * 120×28 تقص من شعار 144×45 — MicroLogo lockup بلا motion
 * (الشعار بلا حركة: حركة الفتح عند الوكيل الخامس). */
function LogoLockup() {
  return (
    <div className="sim-start-logo">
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
      <IconButton label={ar['button.back'].text} onPress={onBack} />
    </div>
  );
}

/** عنوان الترحيب: سطران 32/42 وزن 600 (J01/J02/J13/J14/J15). */
function WelcomeTitle({ a, b }: { a: string; b: string }) {
  return (
    <h1 className="sim-start-title-welcome">
      {a}
      <br />
      {b}
    </h1>
  );
}

/** الروابط النصية أسفل الزر الأساسي: 48 لمسًا لكل رابط. */
function TextLinks({
  items,
}: {
  items: ReadonlyArray<{ label: string; onPress: () => void; disabled?: boolean }>;
}) {
  return (
    <div className="sim-start-links">
      {items.map((it) => (
        <Button
          key={it.label}
          variant="text"
          disabled={it.disabled}
          className="sim-start-linkrow"
          onPress={it.onPress}
        >
          {it.label}
        </Button>
      ))}
    </div>
  );
}

/** الشريط السفلي المثبت: الزر الأساسي 52 ثم الروابط. */
function FixedBottom({
  primary,
  links,
}: {
  primary?: { label: string; onPress: () => void; disabled?: boolean; busy?: boolean };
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
  children,
}: {
  onExit: () => void;
  scroll?: boolean;
  back?: React.ReactNode;
  fixed?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="sim-start" data-sim-role-screen="start">
      {back}
      {scroll ? (
        <div className="sim-start-scroll">
          <div className="sim-start-body">{children}</div>
        </div>
      ) : (
        <div className="sim-start-body">{children}</div>
      )}
      {fixed}
      {/* شريط المحاكاة: زر «تجاوز» أسفل اليسار تحت الشاشة
          (48 لمسًا) — لا يغطي زرًا ولا نصًا من التصميم. */}
      <div className="sim-start-simbar" data-sim-bar="">
        <button type="button" className="sim-start-skip" onClick={onExit}>
          تجاوز
        </button>
      </div>
    </div>
  );
}

export function StartFlow({
  startScreen = 'welcome',
  onExit = () => undefined,
  onEnter = () => undefined,
}: {
  startScreen?: StartScreenId;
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
  const [picked, setPicked] = useState<readonly string[]>([]);
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [creating, setCreating] = useState(false);
  const [failed, setFailed] = useState(false);

  /** اسم المشروع: ما كتبه المستخدم في J06 (يظهر على بطاقة
   *  الصندوق في رسم J06 وشريط J07)، وقيمته الأولى
   *  Zman Greens (قرار المنسق conf98: بدل «ورشة الياسمين»). */
  const projectName = name.trim().length > 0 ? name : 'Zman Greens';

  return (
    <StartShell onExit={onExit}>
      {/* ── J01: الترحيب — من أول فتح ───────────────── */}
      {screen === 'welcome' && (
        <StartShell onExit={onExit}>
          <StartArt scene="welcome" label="مساعد ذكي، وموعد طلبك، وحركاتك المالية" />
          <LogoLockup />
          <WelcomeTitle a={START_TEXTS.welcome.titleA} b={START_TEXTS.welcome.titleB} />
          <p className="sim-start-sub">{START_TEXTS.welcome.line}</p>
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

      {/* ── J02: ننتظر Google… ──────────────────────── */}
      {screen === 'waiting' && (
        <StartShell onExit={onExit}>
          <StartArt scene="welcome" label="مساعد ذكي، وموعد طلبك، وحركاتك المالية" />
          <LogoLockup />
          <WelcomeTitle a={START_TEXTS.welcome.titleA} b={START_TEXTS.welcome.titleB} />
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
        <StartShell onExit={onExit}>
          <StartArt
            scene="welcome"
            space="banner"
            label="مساعد ذكي، وموعد طلبك، وحركاتك المالية"
          />
          <LogoLockup />
          <WelcomeTitle a={START_TEXTS.welcome.titleA} b={START_TEXTS.welcome.titleB} />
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
        <StartShell onExit={onExit}>
          <StartArt scene="welcome" label="مساعد ذكي، وموعد طلبك، وحركاتك المالية" />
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
        <StartShell onExit={onExit} back={<BackButton onBack={() => setScreen('welcome')} />}>
          <StartArt scene="browser" label="الانتقال من تطبيق آخر إلى المتصفح" />
          <h1 className="sim-start-title">{START_TEXTS.browser.title}</h1>
          <StepList label="خطوات فتح مايكرو" items={START_TEXTS.browser.steps} />
          <FixedBottom
            primary={{
              label: copied ? `✓ ${START_TEXTS.browser.copied}` : START_TEXTS.browser.copy,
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
        </StartShell>
      )}

      {/* ── J05: الأدوار — «اختر كل ما يناسبك» ────────── */}
      {screen === 'roles' && (
        <StartShell onExit={onExit}>
          <h1 className="sim-start-title">{START_TEXTS.roles.title}</h1>
          <p className="sim-start-sub">{START_TEXTS.roles.line}</p>
          <div className="sim-start-choices" role="group" aria-label={START_TEXTS.roles.title}>
            {START_TEXTS.roles.choices.map((c) => {
              const on = picked.includes(c.id);
              return (
                <button
                  key={c.id}
                  type="button"
                  className="sim-start-card"
                  data-selected={on}
                  aria-pressed={on}
                  onClick={() => {
                    /* «أتصفّح وأسأل» وحده يلغي ما قبله (منطق J05
                     * القائم — لا تغيير). */
                    if (c.id === 'visitor') setPicked(on ? [] : [c.id]);
                    else setPicked(on ? picked.filter((p) => p !== c.id) : [...picked, c.id]);
                  }}
                >
                  <span className="sim-start-card-icon" aria-hidden="true">
                    {c.label.slice(0, 1)}
                  </span>
                  <span className="sim-start-card-text">
                    <span className="sim-start-card-title">{c.label}</span>
                    <span className="sim-start-card-line">{c.line}</span>
                  </span>
                  <span className="sim-start-card-check" aria-hidden="true">
                    {on ? '✓' : ''}
                  </span>
                </button>
              );
            })}
          </div>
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
        </StartShell>
      )}

      {/* ── J06: ما اسم مشروعك؟ — الاسم على الصندوق ──── */}
      {screen === 'projectName' && (
        <StartShell
          onExit={onExit}
          scroll
          back={<BackButton onBack={() => setScreen('roles')} />}
        >
          <StartArt
            scene="project"
            label={`صندوق فيه منتجات متنوعة، وعليه اسم مشروعك: ${projectName}`}
          />
          {/* النموذج: الحقل بلا عنوان مكرر فوقه (placeholder
              وحده) — الاسم يظهر على بطاقة الصندوق في الرسم. */}
          <div className="sim-start-input">
            <TextField
              label={START_TEXTS.projectName.hint}
              value={name}
              maxLength={40}
              onChange={setName}
            />
          </div>
          {failed ? <InlineBanner tone="problem" label={START_TEXTS.projectName.failed} /> : null}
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
        </StartShell>
      )}
    </StartShell>
  );
}
