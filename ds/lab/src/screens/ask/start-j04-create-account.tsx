/**
 * J04 — أنشئ حساب Google (المهمة 50): ثلاث خطوات بسطر ثانٍ تحت كل
 * واحدة، والزر يفتح صفحة Google (المضيف) والرابط يرسل الخطوات لمن يساعدك.
 */
import { useState } from 'react';
import { StartArt, Button, StepList, ArrowSquareOutIcon } from '@micro/ds';
import { StartScreen, ScreenTitle, ScreenLine, BackOver, TextLinks } from './start-parts';

export const SCREEN_NAME = 'البداية: أنشئ حساب Google';

export default function StartCreateAccountScreen() {
  const [sent, setSent] = useState(false);
  return (
    <StartScreen
      art={<StartArt scene="account" mode="shrink" label="هاتف عليه حساب، وبجانبه مفتاح" />}
      back={<BackOver onBack={() => setSent(false)} />}
      fixed={(
        <>
          <Button leading={<ArrowSquareOutIcon />} onPress={() => setSent(false)}>افتح صفحة Google</Button>
          <TextLinks items={[{ label: 'أرسل الخطوات لمن يساعدك', onPress: () => setSent(true) }]} />
          {sent ? (
            <p className="mds-type-caption" style={{ margin: 0, color: 'var(--mds-color-text-secondary)', textAlign: 'center' }}>
              وصلت الخطوات إلى من يساعدك.
            </p>
          ) : null}
        </>
      )}
    >
      <ScreenTitle>أنشئ حساب Google</ScreenTitle>
      <ScreenLine>تفتح صفحة Google، ثم ترجع إلى هنا.</ScreenLine>
      <StepList
        size="lg"
        label="خطوات إنشاء الحساب"
        items={[
          { label: 'اكتب اسمك وتاريخ ميلادك' },
          { label: 'اختر بريداً جديداً', line: 'أو استعمل بريدك الحالي أو رقم هاتفك.' },
          { label: 'ضع كلمة سر، واحفظها عندك', line: 'لا يراها مايكرو أبداً.' },
        ]}
      />
    </StartScreen>
  );
}
