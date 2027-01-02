/**
 * J14 — لم يكتمل الدخول (المهمة 50): الشاشة الأولى بشريط neutral وزر
 * الدخول يعمل (محاولة جديدة) والرابطان.
 */
import { StartArt, GoogleSignInSlot, InlineBanner } from '@micro/ds';
import { StartScreen, WelcomeTitle, LogoLockup, TextLinks, TermsLine } from './start-parts';

export const SCREEN_NAME = 'لم يكتمل الدخول';

export default function StartCancelledScreen() {
  return (
    <StartScreen
      art={<StartArt scene="welcome" mode="fill" space="banner" label="مساعد ذكي، وموعد طلبك، وحركاتك المالية" />}
      fixed={(
        <>
          <GoogleSignInSlot state="loading" />
          <TextLinks
            items={[
              { label: 'تصفّح بلا حساب', onPress: () => undefined },
              { label: 'ليس عندي حساب Google', onPress: () => undefined },
            ]}
          />
          <TermsLine />
        </>
      )}
    >
      <LogoLockup />
      <WelcomeTitle>مشروعك أوضح من أول يوم</WelcomeTitle>
      <InlineBanner size="sm" tone="neutral" label="لم يكتمل الدخول. جرّب متى شئت." />
    </StartScreen>
  );
}
