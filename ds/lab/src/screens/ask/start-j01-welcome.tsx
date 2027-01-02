/**
 * J01 — الترحيب: أول فتح (المهمة 50).
 * لوحة الترحيب تملأ ما فوق المحتوى، والشعار مع الاسم ثم العنوان، وخانة
 * Google (المكتبة ترسم حاملها وحده — زر Google يرسمه المضيف فيها)،
 * والرابطان وتحت الشروط. «ليس عندي حساب Google» يفتح لوح J03 نفسه.
 */
import { useState } from 'react';
import { StartArt, GoogleSignInSlot, Sheet, ObjectRow, SlideName, InstallIcon, UserPlusIcon, KeyIcon } from '@micro/ds';
import { StartScreen, WelcomeTitle, ScreenLine, LogoLockup, TextLinks, TermsLine } from './start-parts';

export const SCREEN_NAME = 'البداية: الترحيب';

export default function StartWelcomeScreen() {
  const [noAccount, setNoAccount] = useState(false);
  return (
    <StartScreen
      art={<StartArt scene="welcome" mode="fill" label="مساعد ذكي، وموعد طلبك، وحركاتك المالية" />}
      fixed={(
        <>
          <GoogleSignInSlot state="loading" />
          <TextLinks
            items={[
              { label: 'تصفّح بلا حساب', onPress: () => setNoAccount(false) },
              { label: 'ليس عندي حساب Google', onPress: () => setNoAccount(true) },
            ]}
          />
          <TermsLine />
        </>
      )}
    >
      <LogoLockup />
      <WelcomeTitle>مشروعك أوضح من أول يوم</WelcomeTitle>
      <ScreenLine>فلوسك، وطلباتك، وتوصيلك، ومورّدينك، في تطبيق واحد.</ScreenLine>
      {noAccount ? (
        <Sheet variant="choice" label="ليس عندك حساب Google؟" onDismiss={() => setNoAccount(false)}>
          <ObjectRow
            leadingTone="neutral"
            leading={<InstallIcon size={20} />}
            label={<SlideName>جرّب حساب هاتفك</SlideName>}
            caption="إن كنت تستعمل Gmail أو YouTube، فعندك حساب"
            onPress={() => setNoAccount(false)}
          />
          <ObjectRow
            leadingTone="neutral"
            leading={<UserPlusIcon size={20} />}
            label={<SlideName>أنشئ حساب Google</SlideName>}
            caption="مجاني، ويأخذ دقائق"
            onPress={() => setNoAccount(false)}
          />
          <ObjectRow
            leadingTone="neutral"
            leading={<KeyIcon size={20} />}
            label={<SlideName>نسيت كلمة السر</SlideName>}
            caption="استرجعها من صفحة Google"
            onPress={() => setNoAccount(false)}
          />
        </Sheet>
      ) : null}
    </StartScreen>
  );
}
