/**
 * J02 — ننتظر Google… (المهمة 50): خانة Google في حالة busy — الحارس
 * الشفاف فوق الزر يمنع طلبًا ثانيًا، والزر تحته معطّل حتى يرجع الجواب.
 */
import { StartArt, GoogleSignInSlot } from '@micro/ds';
import { StartScreen, WelcomeTitle, ScreenLine, LogoLockup, TextLinks, TermsLine } from './start-parts';

export const SCREEN_NAME = 'البداية: ننتظر Google';

export default function StartWaitingScreen() {
  return (
    <StartScreen
      art={<StartArt scene="welcome" mode="fill" label="مساعد ذكي، وموعد طلبك، وحركاتك المالية" />}
      fixed={(
        <>
          <GoogleSignInSlot state="busy" />
          <TextLinks items={[{ label: 'ألغِ', onPress: () => undefined }]} />
          <TermsLine />
        </>
      )}
    >
      <LogoLockup />
      <WelcomeTitle>مشروعك أوضح من أول يوم</WelcomeTitle>
      <ScreenLine>فلوسك، وطلباتك، وتوصيلك، ومورّدينك، في تطبيق واحد.</ScreenLine>
    </StartScreen>
  );
}
