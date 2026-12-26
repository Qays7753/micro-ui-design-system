/**
 * StartFlow.tsx — رحلة الدخول من أول فتح إلى أول شاشة
 * (micro-final/2-start). conf98 الجزء 2: شاشات جديدة كاملة خلف
 * START_FLOW_READY في featureFlags.ts — لا مدخل يصل إليها على
 * main، ولا يتغير شيء يراه المستخدم. محاكاة فقط: لا دخول حقيقي
 * ولا شبكة ولا تخزين — أزرار Google تعمل بأزرار محاكاة.
 *
 * الشاشات: J01 الترحيب، J02 ننتظر، J14 الإلغاء، J15 بلا إنترنت،
 * J10 العائد، J11 الخروج (ورقة)، J16 المتصفح الداخلي (فيسبوك)،
 * J05 الأدوار، J06 اسم المشروع.
 */
import { useState } from 'react';
import {
  Button,
  GoogleSignInSlot,
  IconButton,
  InlineBanner,
  StartArt,
  StartCard,
  StepList,
  TextField,
  ar,
} from '@micro/ds';
import optionAsk from './art/option-ask.svg?raw';
import optionDriver from './art/option-driver.svg?raw';
import optionProject from './art/option-project.svg?raw';
import optionSupplier from './art/option-supplier.svg?raw';
import './StartFlow.css';
import { START_TEXTS, type StartScreenId } from './startTexts';
import {
  J03Screen,
  J04Screen,
  J07Screen,
  J08Screen,
  J09Screen,
  J12Screen,
  J13Screen,
} from './StartFlowScreens';

const ART: Record<(typeof START_TEXTS.roles.choices)[number]['art'], string> = {
  'option-ask': optionAsk,
  'option-driver': optionDriver,
  'option-project': optionProject,
  'option-supplier': optionSupplier,
};

function ArtOf({ raw }: { raw: string }) {
  return <span dangerouslySetInnerHTML={{ __html: raw }} />;
}

/* الرسومات من art/ كما هي (§1: تُستعمل كما هي). */

function BackButton({ onBack }: { onBack: () => void }) {
  return (
    <div className="sim-start-back">
      <IconButton label={ar['button.back'].text} onPress={onBack} />
    </div>
  );
}

export function StartFlow({
  startScreen = 'welcome',
  onExit,
}: {
  startScreen?: StartScreenId;
  /** conf98 الجزء 2: زر خروج من الرحلة (زر «جرّب») يعيد
   * إلى شاشة الأدوار. بلا قيمة لا زر خروج. */
  onExit?: () => void;
}) {
  const [screen, setScreen] = useState<StartScreenId>(startScreen);
  const [picked, setPicked] = useState<readonly string[]>([]);
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [creating, setCreating] = useState(false);
  const [failed, setFailed] = useState(false);

  const back = () => setScreen('welcome');

  return (
    <div className="sim-start" data-sim-role-screen="start">
      {screen === 'welcome' && (
        <div className="sim-start-j01">
          <StartArt scene="welcome" label="مساعد ذكي، وموعد طلبك، وحركاتك المالية" />
          <h1 className="mds-type-welcome-title">{START_TEXTS.welcome.title}</h1>
          <p className="sim-start-line">{START_TEXTS.welcome.line}</p>
          <GoogleSignInSlot size="md" />
          <div className="sim-start-links">
            <Button variant="text" onPress={() => setScreen('browser')}>{START_TEXTS.welcome.browse}</Button>
            {/* رحلة الدخول (conf98 الجزء 2): «ليس عندي حساب»
                يفتح J03 — الشاشة الحقيقية للرحلة. */}
            <Button variant="text" onPress={() => setScreen('noAccount')}>{START_TEXTS.welcome.noAccount}</Button>
          </div>
          <p className="sim-start-terms">{START_TEXTS.welcome.terms}</p>
          {/* محاكاة الحالات: أزرار وصول لا تظهر إلا في المحاكاة */}
          <div className="sim-start-dev">
            {onExit ? (
              <Button variant="text" size="sm" onPress={onExit}>
                أغلق الرحلة
              </Button>
            ) : null}
            <Button variant="text" size="sm" onPress={() => setScreen('waiting')}>ننتظر Google (J02)</Button>
            <Button variant="text" size="sm" onPress={() => setScreen('offline')}>بلا إنترنت (J15)</Button>
            <Button variant="text" size="sm" onPress={() => setScreen('return')}>العائد (J10)</Button>
            <Button variant="text" size="sm" onPress={() => setScreen('expired')}>الخروج (J11)</Button>
          </div>
        </div>
      )}

      {screen === 'waiting' && (
        <div className="sim-start-j02">
          <StartArt scene="welcome" label="مساعد ذكي، وموعد طلبك، وحركاتك المالية" />
          <div className="sim-start-waiting">
            <span className="mds-type-title-section">{START_TEXTS.waiting.label}</span>
            <Button variant="text" onPress={() => setScreen('cancelled')}>{START_TEXTS.waiting.cancel}</Button>
          </div>
        </div>
      )}

      {(screen === 'cancelled' || screen === 'offline') && (
        <div className="sim-start-j14">
          <BackButton onBack={back} />
          <StartArt scene="welcome" space="banner" label="مساعد ذكي، وموعد طلبك، وحركاتك المالية" />
          {screen === 'cancelled' ? (
            <InlineBanner tone="neutral" label={START_TEXTS.cancelled.banner} />
          ) : (
            <InlineBanner tone="offline" label={START_TEXTS.offline.banner} />
          )}
          <div className="sim-start-links">
            <Button variant="text" onPress={back}>أكمل التصفّح هنا</Button>
            <Button variant="text" onPress={() => setScreen('return')}>أهلاً بعودتك</Button>
          </div>
        </div>
      )}

      {screen === 'return' && (
        <div className="sim-start-j10">
          <StartArt scene="welcome" label="مساعد ذكي، وموعد طلبك، وحركاتك المالية" />
          <h1 className="mds-type-welcome-title">{START_TEXTS.return.title}</h1>
          <p className="sim-start-line">{START_TEXTS.return.line}</p>
          <GoogleSignInSlot size="md" />
          <div className="sim-start-links">
            <Button variant="text" onPress={() => setScreen('roles')}>{START_TEXTS.welcome.noAccount}</Button>
          </div>
        </div>
      )}

      {screen === 'expired' && (
        <div className="sim-start-j11">
          {/* J11 خارج جدول 2.1 (شاشة انتهاء الجلسة) — browser
              لـJ16 وحدها؛ هذه شاشة عودة فتأخذ welcome. */}
          <StartArt scene="welcome" label="مساعد ذكي، وموعد طلبك، وحركاتك المالية" />
          <h1 className="mds-type-welcome-title">{START_TEXTS.expired.title}</h1>
          <p className="sim-start-line">{START_TEXTS.expired.line}</p>
          <GoogleSignInSlot size="md" />
          <div className="sim-start-links">
            <Button variant="text" onPress={() => setScreen('welcome')}>{START_TEXTS.expired.notMine}</Button>
          </div>
        </div>
      )}

      {screen === 'browser' && (
        <div className="sim-start-j16">
          <BackButton onBack={back} />
          <StartArt scene="browser" label="الانتقال من تطبيق آخر إلى المتصفح" />
          <h1 className="mds-type-title-section">{START_TEXTS.browser.title}</h1>
          <StepList
            label="خطوات فتح مايكرو"
            items={START_TEXTS.browser.steps.map((s, i) => ({ label: s.label, state: i === 0 && copied ? ('done' as const) : ('next' as const) }))}
          />
          <div className="sim-start-links">
            <Button
              variant="secondary"
              onPress={() => {
                setCopied(true);
                window.setTimeout(() => setCopied(false), 2000);
              }}
            >
              {copied ? `✓ ${START_TEXTS.browser.copied}` : START_TEXTS.browser.steps[0].label}
            </Button>
            <Button variant="text" onPress={back}>{START_TEXTS.browser.keepBrowsing}</Button>
          </div>
        </div>
      )}

      {screen === 'roles' && (
        <div className="sim-start-j05">
          <BackButton onBack={back} />
          <h1 className="mds-type-title-section">{START_TEXTS.roles.title}</h1>
          {/* 11.4: J05 مجموعة مربعات اختيار باسم العنوان */}
          <div className="sim-start-choices" role="group" aria-label={START_TEXTS.roles.title}>
            {START_TEXTS.roles.choices.map((c) => {
              const on = picked.includes(c.id);
              return (
                <StartCard
                  key={c.id}
                  label={c.label}
                  line={c.line}
                  art={<ArtOf raw={ART[c.art]} />}
                  selected={on}
                  onPress={() => {
                    // «أتصفّح وأسأل» وحده يلغي الباقي، واختيار غيره يلغيه
                    if (c.id === 'visitor') setPicked(on ? [] : ['visitor']);
                    else setPicked(on ? picked.filter((p) => p !== c.id) : [...picked.filter((p) => p !== 'visitor'), c.id]);
                  }}
                />
              );
            })}
          </div>
          <Button
            variant="primary"
            disabled={picked.length === 0}
            /* رحلة الدخول (conf98 الجزء 2): صاحب المشروع ينشئ
               مشروعه (J06) ثم أول شاشة (J07)، والسائق يفتح
               تجهيزاته (J08) ثم انتظار القبول (J09). */
            onPress={() =>
              setScreen(
                picked.includes('owner')
                  ? 'projectName'
                  : picked.includes('driver')
                    ? 'driverStart'
                    : 'browser',
              )
            }
          >
            {START_TEXTS.roles.continue}
          </Button>
        </div>
      )}

      {screen === 'projectName' && (
        <div className="sim-start-j06">
          <BackButton onBack={() => setScreen('roles')} />
          <StartArt scene="project" label="صندوق فيه منتجات متنوعة" />
          <h1 className="mds-type-title-section">{START_TEXTS.projectName.title}</h1>
          <TextField
            label={START_TEXTS.projectName.title}
            value={name}
            maxLength={40}
            onChange={setName}
          />
          <p className="sim-start-line">{START_TEXTS.projectName.hint}</p>
          {failed ? <InlineBanner tone="problem" label={START_TEXTS.projectName.failed} /> : null}
          <Button
            variant="primary"
            disabled={name.trim().length === 0 || creating}
            onPress={() => {
              setCreating(true);
              setFailed(false);
              // محاكاة: لا شبكة — نجاح فوري، ثم أول شاشة
              // (J07) تفتح الرحلة الحقيقية بعد إنشاء المشروع.
              window.setTimeout(() => {
                setCreating(false);
                setScreen('firstOpen');
              }, 600);
            }}
          >
            {creating ? START_TEXTS.projectName.creating : START_TEXTS.projectName.create}
          </Button>
        </div>
      )}
      {screen === 'noAccount' ? (
        <J03Screen
          onBack={back}
          onBrowse={() => setScreen('browser')}
          onCreate={() => setScreen('createAccount')}
        />
      ) : null}

      {screen === 'createAccount' ? (
        <J04Screen onBack={() => setScreen('noAccount')} />
      ) : null}

      {screen === 'firstOpen' ? (
        <J07Screen
          onFirstOrder={() => undefined}
          onAsk={() => undefined}
        />
      ) : null}

      {screen === 'driverStart' ? (
        <J08Screen
          onBack={() => setScreen('roles')}
          onApply={() => setScreen('driverWait')}
        />
      ) : null}

      {screen === 'driverWait' ? (
        <J09Screen onBack={() => setScreen('roles')} />
      ) : null}

      {screen === 'sharedPhone' ? (
        <J12Screen
          onBack={() => setScreen('welcome')}
          onSignedOut={() => setScreen('signedOut')}
        />
      ) : null}

      {screen === 'signedOut' ? (
        <J13Screen
          onSignedIn={() => setScreen('welcome')}
          onBrowse={() => setScreen('browser')}
          onNoAccount={() => setScreen('noAccount')}
        />
      ) : null}
    </div>
  );
}
