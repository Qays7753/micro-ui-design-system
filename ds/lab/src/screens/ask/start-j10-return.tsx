/**
 * J10 — أهلاً بعودتك (المهمة 50): العائد بعد غياب — لوحة الترحيب
 * متقلصة والعنوان وزر الدخول والرابطان.
 */
import { StartArt, GoogleSignInSlot } from '@micro/ds';
import { StartScreen, WelcomeTitle, ScreenLine, LogoLockup, TextLinks, TermsLine } from './start-parts';

export const SCREEN_NAME = 'العودة بعد غياب';

export default function StartReturnScreen() {
  return (
    <StartScreen
      art={<StartArt scene="welcome" mode="shrink" label="مساعد ذكي، وموعد طلبك، وحركاتك المالية" />}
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
      <WelcomeTitle>أهلاً بعودتك</WelcomeTitle>
      <ScreenLine>ادخل بحسابك، وتكمل من حيث توقفت.</ScreenLine>
    </StartScreen>
  );
}
