/**
 * J15 — بلا إنترنت (المهمة 50): الشريط offline والزر والرابطان معطّلان
 * («يعمل الزر حين يعود»).
 */
import { StartArt, GoogleSignInSlot, InlineBanner } from '@micro/ds';
import { StartScreen, WelcomeTitle, LogoLockup, TextLinks, TermsLine } from './start-parts';

export const SCREEN_NAME = 'بلا إنترنت';

export default function StartOfflineScreen() {
  return (
    <StartScreen
      art={<StartArt scene="welcome" mode="fill" space="banner" label="مساعد ذكي، وموعد طلبك، وحركاتك المالية" />}
      fixed={(
        <>
          <GoogleSignInSlot state="loading" />
          <TextLinks
            items={[
              { label: 'تصفّح بلا حساب', onPress: () => undefined, disabled: true },
              { label: 'ليس عندي حساب Google', onPress: () => undefined, disabled: true },
            ]}
          />
          <TermsLine />
        </>
      )}
    >
      <LogoLockup />
      <WelcomeTitle>مشروعك أوضح من أول يوم</WelcomeTitle>
      <InlineBanner size="sm" tone="offline" label="لا يوجد إنترنت. يعمل الزر حين يعود." />
    </StartScreen>
  );
}
