/**
 * J13 — بعد الخروج (المهمة 50): الشاشة الأولى نفسها بشريط أخضر نغمة
 * done («خرجت. لا يظهر شيء من حسابك هنا.») وزر الدخول والرابطان.
 */
import { StartArt, GoogleSignInSlot, InlineBanner } from '@micro/ds';
import { StartScreen, WelcomeTitle, LogoLockup, TextLinks, TermsLine } from './start-parts';

export const SCREEN_NAME = 'بعد الخروج';

export default function StartSignedOutScreen() {
  return (
    <StartScreen
      art={<StartArt scene="welcome" mode="shrink" space="banner" label="مساعد ذكي، وموعد طلبك، وحركاتك المالية" />}
      fixed={(
        <>
          <GoogleSignInSlot state="loading" />
          <TextLinks
            items={[
              { label: 'تصفّح بلا حساب', onPress: () => undefined },
              { label: 'ليس عندي حساب', onPress: () => undefined },
            ]}
          />
          <TermsLine />
        </>
      )}
    >
      <LogoLockup />
      <WelcomeTitle>مشروعك أوضح من أول يوم</WelcomeTitle>
      <InlineBanner size="sm" tone="done" label="خرجت. لا يظهر شيء من حسابك هنا." />
    </StartScreen>
  );
}
