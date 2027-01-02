/**
 * J03 — «ليس عندك حساب Google؟» (المهمة 50): لوح قصير (Sheet choice)
 * فوق الشاشة الأولى كما هي خلفه — ثلاثة صفوف بدائرة neutral.
 */
import { useState } from 'react';
import { StartArt, Sheet, ObjectRow, SlideName, InstallIcon, UserPlusIcon, KeyIcon, GoogleSignInSlot } from '@micro/ds';
import { StartScreen, WelcomeTitle, ScreenLine, LogoLockup, TextLinks, TermsLine } from './start-parts';

export const SCREEN_NAME = 'البداية: بلا حساب Google';

export default function StartNoAccountScreen() {
  const [row, setRow] = useState<string | null>(null);
  return (
    <StartScreen
      art={<StartArt scene="welcome" mode="fill" label="مساعد ذكي، وموعد طلبك، وحركاتك المالية" />}
      fixed={(
        <>
          <GoogleSignInSlot state="loading" />
          <TextLinks
            items={[
              { label: 'تصفّح بلا حساب', onPress: () => setRow(null) },
              { label: 'ليس عندي حساب Google', onPress: () => setRow(null) },
            ]}
          />
          <TermsLine />
        </>
      )}
    >
      <LogoLockup />
      <WelcomeTitle>مشروعك أوضح من أول يوم</WelcomeTitle>
      <ScreenLine>فلوسك، وطلباتك، وتوصيلك، ومورّدينك، في تطبيق واحد.</ScreenLine>
      <Sheet variant="choice" label="ليس عندك حساب Google؟" onDismiss={() => setRow(null)}>
        <ObjectRow
          leadingTone="neutral"
          leading={<InstallIcon size={20} />}
          label={<SlideName>جرّب حساب هاتفك</SlideName>}
          caption="إن كنت تستعمل Gmail أو YouTube، فعندك حساب"
          selected={row === 'try'}
          onPress={() => setRow('try')}
        />
        <ObjectRow
          leadingTone="neutral"
          leading={<UserPlusIcon size={20} />}
          label={<SlideName>أنشئ حساب Google</SlideName>}
          caption="مجاني، ويأخذ دقائق"
          selected={row === 'create'}
          onPress={() => setRow('create')}
        />
        <ObjectRow
          leadingTone="neutral"
          leading={<KeyIcon size={20} />}
          label={<SlideName>نسيت كلمة السر</SlideName>}
          caption="استرجعها من صفحة Google"
          selected={row === 'forgot'}
          onPress={() => setRow('forgot')}
        />
      </Sheet>
    </StartScreen>
  );
}
